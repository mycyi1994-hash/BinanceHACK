// All parts of the bot put together the way main.ts does it, in this very process: with a Telegram played
// by a small server on this machine, and a price list that the test decides.
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { type Server, createServer, request } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { assemble } from '../src/bot/assemble.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { readSettings } from '../src/bot/settings.js';
import { Sealer, Store } from '../src/bot/store.js';
import { keyringFromSeed, newSeed, payAddressOf, proofOf, viewKeysOf } from '../src/core/account.js';
import { BACKEND_URL } from '../src/core/anomapay.js';
import { type Settings, SNAPSHOT, chainOf, findToken } from '../src/core/config.js';
import { RECORD_NODES } from '../src/core/nodes.js';
import { nodes } from './counted.js';
import { signInitData } from './telegram-signs.js';

const OPERATOR = 99;
const pepe = findToken(chainOf(SNAPSHOT), 'PEPE')!;
let folder: string;
let telegram: Server;
/** `down`: the line breaks. Otherwise what was said to whom stands in `sent`. */
const world = { down: false, noPrices: false, tried: 0, sent: [] as Array<{ to: number; text: string }>, price: 0.0000025 };
let stop: () => void;

beforeEach(async () => {
  folder = mkdtempSync(join(tmpdir(), 'assembled-'));
  Object.assign(world, { down: false, noPrices: false, tried: 0, sent: [], price: 0.0000025 });
  telegram = createServer(async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    const { chat_id, text: said } = text ? JSON.parse(text) : ({} as any);
    if (chat_id) world.tried++;
    if (world.down) return void res.destroy();
    if (chat_id) world.sent.push({ to: Number(chat_id), text: said });
    res.writeHead(200, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: true, result: { message_id: world.sent.length, date: Math.floor(Date.now() / 1000), chat: { id: chat_id }, text: said } }));
  });
  await new Promise<void>((ok) => telegram.listen(0, '127.0.0.1', ok));
  // What the bot does every half minute, or every 15 seconds, comes twenty times a second, what it does every ten minutes comes twice a second, and
  // the half minute in which it leaves a chat alone after a message did not get there is over in a quarter of a second. What it does once an hour or once a day comes after a second.
  const every = setInterval;
  const [clock, began] = [performance.now.bind(performance), performance.now()];
  vi.spyOn(performance, 'now').mockImplementation(() => began + (clock() - began) * 100);
  vi.stubGlobal('setInterval', (job: () => void, ms: number) => every(job, { 15_000: 50, 30_000: 50, 600_000: 500, 3_600_000: 1000, 86_400_000: 1000 }[ms] ?? ms));
  vi.stubGlobal('fetch', async (to: string) => {
    if (world.noPrices || !String(to).includes('dexscreener')) throw new Error('no way out');
    return new Response(JSON.stringify([{ chainId: 'bsc', pairAddress: `0x${'1'.repeat(40)}`, baseToken: { address: pepe.address, symbol: 'PEPE' }, priceUsd: String(world.price), priceChange: { h1: 1, h24: 2 }, liquidity: { usd: 1e6 } }]));
  });
  for (const say of ['log', 'warn', 'error'] as const) vi.spyOn(console, say).mockImplementation(() => undefined);
});
afterEach(async () => {
  stop();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  telegram.closeAllConnections();
  await new Promise((ok) => telegram.close(ok));
  rmSync(folder, { recursive: true, force: true });
});

function bot(counts?: Parameters<typeof assemble>[1]['counts'], more: Record<string, string> = {}) {
  const settings = readSettings({ ...more, BOT_TOKEN: '123456:played', DATA_FILE: join(folder, 'store.json'), OPERATOR_CHAT_ID: String(OPERATOR), TELEGRAM_API_ROOT: `http://127.0.0.1:${(telegram.address() as AddressInfo).port}` });
  const store = new Store(settings.dataFile);
  const parts = assemble(settings, { store, sealer: new Sealer(), counts, inBuild: (path) => join(folder, path) });
  stop = () => parts.pulse.stop();
  return { store, ...parts };
}
const until = async (is: () => unknown, ms = 8_000) => {
  for (const end = Date.now() + ms; Date.now() < end; await new Promise((ok) => setTimeout(ok, 20))) if (is()) return true;
  return false;
};
const heard = (id: number) => world.sent.filter((m) => m.to === id).map((m) => m.text);

describe('the bot, all of it together', () => {
  it('tells of an alert that was reached while Telegram was away, once it is back, and then no more', { timeout: 20_000 }, async () => {
    const { store } = bot();
    store.meet(7);
    store.update(7, (u) => (u.alerts = [{ id: 'a', symbol: 'PEPE', when: 'above', price: 0.000003, from: 0.0000025 }]));
    world.down = true;
    world.price = 0.0000031;
    expect(await until(() => world.tried >= 2), 'it is tried again by itself').toBe(true);
    // Not ticked off as long as it does not stand in the chat.
    expect([heard(7), store.user(7).alerts!.length]).toEqual([[], 1]);
    world.down = false;
    expect(await until(() => heard(7).length > 0)).toBe(true);
    expect(await until(() => store.user(7).alerts!.length === 0)).toBe(true);
    await new Promise((ok) => setTimeout(ok, 400));
    expect(heard(7)).toEqual([expect.stringMatching(/PEPE/)]);
  });

  it('knows right after a new start what it had counted on the chain before, and asks for the newest block alone', async () => {
    const [head, began] = [140_980_500, Date.now()];
    const headNow = () => head + Math.floor((Date.now() - began) / 450);
    const chain = nodes({ head: headNow, at: (block) => began + (block - head) * 450, total: (block) => 8 * Math.floor(block / 300_000) });
    const others = fetch;
    vi.stubGlobal('fetch', async (to: string, init: { body: string }) => ((RECORD_NODES as readonly string[]).includes(to) ? chain.fetchFn(to, init) : others(to)));
    let kept: unknown;
    const counts = { read: () => kept, write: (what: unknown) => (kept = JSON.parse(JSON.stringify(what))) };
    const first = bot(counts);
    expect(await until(() => first.engine.marks().length)).toBe(true);
    expect(chain.asked.flatMap((a) => a.blocks).length).toBeGreaterThan(140);
    stop();
    chain.asked.length = 0;
    const again = bot(counts);
    expect(await until(() => again.engine.marks().length)).toBe(true);
    expect(again.engine.marks().slice(0, 100)).toEqual(first.engine.marks().slice(0, 100));
    expect(chain.asked.flatMap((a) => a.blocks)).toEqual(['latest']);
  });

  it('tells whoever runs it who has fallen silent, once, and that they answer again', { timeout: 30_000 }, async () => {
    const { store } = bot();
    // Prices are only asked for where somebody waits for one.
    store.meet(7);
    store.update(7, (u) => (u.alerts = [{ id: 'a', symbol: 'PEPE', when: 'above', price: 1, from: 0.0000025 }]));
    world.noPrices = true;
    const begins = () => heard(OPERATOR).filter((text) => /No answer from the price list \(DexScreener\) for ten minutes\nAlerts, stop lines and orders wait for it\./.test(text));
    expect(await until(() => begins().length, 15_000)).toBe(true);
    // Nor does any node tell how much lies in AnomaPay.
    expect(await until(() => heard(OPERATOR).some((text) => /How many others put money in cannot be counted\nNo public node tells/.test(text)), 15_000)).toBe(true);
    world.noPrices = false;
    const ends = () => heard(OPERATOR).filter((text) => /There are answers again from the price list \(DexScreener\)\nIt was silent for \d+ minutes\./.test(text));
    expect(await until(() => ends().length)).toBe(true);
    expect([begins().length, ends().length]).toEqual([1, 1]);
  });

  it('tells whoever runs it when no node has said for an hour who put money in, and that it is known again', { timeout: 30_000 }, async () => {
    const clock = Date.now.bind(Date);
    let [later, isSilent] = [0, true];
    vi.spyOn(Date, 'now').mockImplementation(() => clock() + later);
    const [head, began] = [140_980_500, Date.now()];
    // A day ago somebody has put five dollars in.
    const then = head - 192_500;
    const chain = nodes({
      head: () => head + Math.floor((Date.now() - began) / 450), at: (block) => began + (block - head) * 450, total: (block) => 100 + Number(block >= then), there: (_, block) => 1_000 + 5 * Number(block >= then),
      paid: (from, to) => (isSilent ? undefined : then >= from && then <= to ? [{ from: 'ab'.repeat(20), amount: 5 }] : []),
    });
    const others = fetch;
    vi.stubGlobal('fetch', async (to: string, init: { body: string }) => ((RECORD_NODES as readonly string[]).includes(to) ? chain.fetchFn(to, init) : others(to)));
    const { engine } = bot();
    const said = () => heard(OPERATOR).filter((text) => /who put money in/.test(text));
    expect(await until(() => engine.marks().length)).toBe(true);
    // It is asked again and again, and now and then a node is silent for some minutes. That is no news.
    later = 50 * 60_000;
    await new Promise((ok) => setTimeout(ok, 3_000));
    expect(said()).toEqual([]);
    later = 61 * 60_000;
    expect(await until(() => said().length)).toBe(true);
    expect(said()).toEqual([expect.stringMatching(/No public node tells who put money in\nOnly one public node knows that of the last weeks, and it does not say it\./)]);
    isSilent = false;
    later = 71 * 60_000;
    expect(await until(() => said().length > 1)).toBe(true);
    expect(said()[1]).toMatch(/It is known again who put money in/);
  });

  it('with real money leads to the phone, and also names AnomaPay’s reading server and the public nodes when they are silent', { timeout: 30_000 }, async () => {
    await initSdkNode();
    const { store, engine } = bot(undefined, { MODE: 'live', DATA_KEY: 'a phrase of more than twenty characters', PUBLIC_URL: 'https://bot.example.test' });
    const keyring = keyringFromSeed(newSeed());
    store.meet(7);
    engine.setLang(7, 'en');
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: `0x${'11'.repeat(20)}`, viewKeys: viewKeysOf(keyring) });
    // Nobody answers, so nothing was read yet. The way to the money leads to the phone all the same.
    expect((await engine.onText(7, 'deposit'))[0]!.buttons![0]![0]!.webApp).toBe('https://bot.example.test/?screen=deposit');
    for (const [who, waits] of [['AnomaPay\'s reading server', 'What comes in and goes out is told once it answers again.'], ['the public nodes of BNB Chain', 'Money at a deposit address is told once they answer again.']]) {
      expect(await until(() => heard(OPERATOR).some((text) => text.includes(`No answer from ${who} for ten minutes\n${waits}`)), 15_000), who).toBe(true);
    }
  });

  it('says to the phone that holds an account, and to nobody else, what it has seen at its deposit addresses', async () => {
    await initSdkNode();
    const { answer, engine, store } = bot(undefined, { MODE: 'live', DATA_KEY: 'a phrase of more than twenty characters', PUBLIC_URL: 'https://bot.example.test' });
    const keyring = keyringFromSeed(newSeed());
    const depositAddress = `0x${'11'.repeat(20)}`;
    store.meet(7);
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress, viewKeys: viewKeysOf(keyring) });
    const server = createServer(answer);
    await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
    onTestFinished(() => void server.close());
    const ask = (userId: number, proof: string) =>
      new Promise((ok, no) => {
        const headers = { 'x-telegram-init-data': signInitData({ id: userId }, '123456:played'), 'content-type': 'application/json' };
        const { port } = server.address() as AddressInfo;
        request({ host: '127.0.0.1', port, path: '/api/arrived', method: 'POST', headers }, (res) => { let text = ''; res.on('data', (x) => (text += x)).on('end', () => ok(JSON.parse(text))); }).on('error', no).end(JSON.stringify({ proof }));
      });
    // No node answers here, so nobody has looked yet.
    expect([await ask(7, proofOf(viewKeysOf(keyring))), await ask(7, 'x'), await ask(8, proofOf(viewKeysOf(keyring)))]).toEqual([{ known: [depositAddress], seen: [], holding: [] }, {}, {}]);
  });

  it('offers nobody to wait for a coin while AnomaPay’s list cannot be read, and looks again in ten minutes instead of six hours', { timeout: 20_000 }, async () => {
    await initSdkNode();
    const others = fetch;
    let reads = false;
    let asked = 0;
    vi.stubGlobal('fetch', async (to: string, init: object) => (String(to) === `${BACKEND_URL}/configuration/all` ? (asked++, reads ? Response.json(SNAPSHOT) : new Response('', { status: 503 })) : others(to, init)));
    const { answer, store, engine } = bot(undefined, { MODE: 'live', DATA_KEY: 'a phrase of more than twenty characters', PUBLIC_URL: 'https://bot.example.test' });
    store.meet(7);
    engine.setLang(7, 'en');
    const server = createServer(answer);
    await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
    onTestFinished(() => void server.close());
    const hears = () =>
      new Promise<boolean>((ok, no) => {
        const { port } = server.address() as AddressInfo;
        request({ host: '127.0.0.1', port, path: '/api/me', headers: { 'x-telegram-init-data': signInitData({ id: 7 }, '123456:played') } }, (res) => { let text = ''; res.on('data', (x) => (text += x)).on('end', () => ok((JSON.parse(text) as { hearsOfCoins: boolean }).hearsOfCoins)); }).on('error', no).end();
      });
    const waits = async () => (await engine.onText(7, 'tell me when WIF is listed'))[0]!.text;
    // Somebody who practises asks for a coin that is on no list.
    store.meet(8);
    await engine.onStart(8, 'practice');
    await engine.onButton(8, 'menu');
    const list = async () => /AnomaPay’s list[^.]*/.exec((await engine.onText(8, 'wumbology'))[0]!.text)?.[0];
    expect(await until(() => asked === 1)).toBe(true);
    expect([await waits(), await hears(), store.user(7).wanted]).toEqual([expect.stringMatching(/^I cannot read AnomaPay’s list from here right now/), false, undefined]);
    expect(await list()).toBe('AnomaPay’s list of December 22, 2026, the newest I have, and not a word I know');
    // Nobody waits, and still it is asked again soon.
    reads = true;
    expect(await until(() => asked >= 2)).toBe(true);
    expect(await until(() => engine.hearsOfCoins())).toBe(true);
    expect([await hears(), await waits()]).toEqual([true, expect.stringMatching(/I will tell you when you can buy it/)]);
    expect(await list()).toBe('AnomaPay’s list, and not a word I know');
    // And when it falls silent later on, that is noticed as well.
    reads = false;
    expect(await until(() => !engine.hearsOfCoins())).toBe(true);
    expect(await hears()).toBe(false);
  });

  it('looks at AnomaPay’s list every ten minutes for as long as somebody waits for a coin, and tells them once it is there', { timeout: 20_000 }, async () => {
    await initSdkNode();
    const others = fetch;
    const lists: Settings = structuredClone(SNAPSHOT);
    let asked = 0;
    vi.stubGlobal('fetch', async (to: string, init: object) => (String(to) === `${BACKEND_URL}/configuration/all` ? (asked++, Response.json(lists)) : others(to, init)));
    const { store, engine } = bot(undefined, { MODE: 'live', DATA_KEY: 'a phrase of more than twenty characters', PUBLIC_URL: 'https://bot.example.test' });
    // Once at the start, and then every six hours: that is not for this test to wait for.
    expect(await until(() => asked === 1)).toBe(true);
    await new Promise((ok) => setTimeout(ok, 1300));
    expect(asked).toBe(1);
    // Somebody without an account may wait as well.
    store.meet(7);
    engine.setLang(7, 'en');
    await engine.onText(7, 'tell me when WIF is listed');
    expect(await until(() => asked >= 3)).toBe(true);
    expect(heard(7)).toEqual([]);
    const bsc = lists.configurations.find((c) => c.chainId === 56)!;
    bsc.tokens.push({ ...bsc.tokens[0]!, symbol: 'WIF', name: 'dogwifhat', address: `0x${'3c'.repeat(20)}` });
    expect(await until(() => heard(7).length > 0)).toBe(true);
    expect(heard(7)).toEqual([expect.stringMatching(/You can buy dogwifhat \(WIF\) now/)]);
    expect(await until(() => store.user(7).wanted!.length === 0)).toBe(true);
    // Nobody waits any more, so nobody asks.
    await new Promise((ok) => setTimeout(ok, 700));
    const then = asked;
    await new Promise((ok) => setTimeout(ok, 1300));
    expect([asked - then, heard(7).length]).toEqual([0, 1]);
  });

  it('asks Claude about a sentence only where that is switched on, and only once the person has said yes', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', 'played');
    const [others, asked] = [fetch, [] as string[]];
    const said = { action: 'buy', symbol: 'PEPE', spend_usdt: 10, sell_percent: null, topic: null };
    vi.stubGlobal('fetch', async (to: string | URL | Request, init?: RequestInit) => {
      const url = String(to instanceof Request ? to.url : to);
      if (!url.includes('api.anthropic.com')) return others(url, init);
      asked.push(JSON.parse(String(init!.body)).messages[0].content);
      return Response.json({ id: 'msg_1', type: 'message', role: 'assistant', content: [{ type: 'text', text: JSON.stringify(said) }], stop_reason: 'end_turn', usage: { input_tokens: 1, output_tokens: 1 } });
    });
    const odd = 'that green frog thing, ten bucks worth, if you would be so kind';
    const without = bot();
    await without.engine.onStart(7, 'practice');
    expect((await without.engine.onText(7, odd))[0]!.text).not.toContain('Claude');
    stop();
    const { engine } = bot(undefined, { AI_ORDERS: 'on' });
    await engine.onStart(7, 'practice');
    expect((await engine.onText(7, odd))[0]!.text).toContain('Claude');
    expect(asked).toEqual([]);
    const [read] = await engine.onButton(7, 'claude:now');
    expect(asked).toEqual([odd]);
    expect(read!.text).toMatch(/Buy Pepe \(PEPE\) for 10 USDT[^]*Claude/);
    expect(read!.text).not.toContain('Words I do not know');
  });

  it('answers a phone, a button and a word in one and the same person’s matters, whoever of its parts is asked', async () => {
    const { store, engine, post } = bot();
    await engine.onStart(7, 'practice');
    const [card] = await engine.onText(7, 'buy $10 PEPE');
    const order = store.pending(7)[0]!;
    expect([card.card, order.practice]).toEqual([order.id, true]);
    const done = await engine.approvePractice(7, order.id);
    expect(done.ok && store.user(7).practice!.positions.map((p) => p.symbol)).toEqual(['PEPE']);
    // What the phone has made happen is told in the chat by way of the post.
    post.tell(7, [done.reply]);
    expect(await until(() => heard(7).some((text) => /PEPE/.test(text)))).toBe(true);
    expect(engine.totals()).toMatchObject({ practising: 1, practiceTrades: 1 });
  });

  it('makes a copy of its data file once a day, and writes one line about it that names nobody', async () => {
    const { store, engine } = bot();
    await engine.onStart(4711, 'practice');
    store.settle();
    const copy = join(folder, 'store.json.bak');
    expect(await until(() => existsSync(copy) && readFileSync(copy, 'utf8').includes('"4711"'))).toBe(true);
    const daily = vi.mocked(console.log).mock.calls.map(([line]) => String(line)).filter((line) => /people/.test(line));
    expect(daily[0]).toMatch(/^\d{4}-\d\d-\d\d: 1 people, 0 accounts, \d+ MB of memory$/);
  });

  it('takes old orders out of its file by itself, and leaves those that are still open', async () => {
    const { store } = bot();
    store.meet(7);
    const order = (id: string, days: number) => {
      const at = Date.now() - days * 86_400_000;
      store.putOrder({ id, userId: 7, side: 'buy', symbol: 'PEPE', sellAmount: '5', expected: '1', status: 'pending', createdAt: at, expiresAt: at + 600_000 });
    };
    order('of a month ago', 30);
    order('of just now', 0);
    expect(store.order('of a month ago')).toBeDefined();
    expect(await until(() => !store.order('of a month ago'))).toBe(true);
    expect(store.order('of just now')).toBeDefined();
  });

  it('knows whether Telegram answers, whatever it was that it asked', async () => {
    const { bot: chat, pulse } = bot();
    const later = performance.now() + 11 * 60_000;
    vi.mocked(performance.now).mockImplementation(() => later);
    expect(pulse.silent()).toContain('Telegram');
    world.down = true;
    await expect(chat.api.getMe()).rejects.toThrow();
    expect(pulse.silent()).toContain('Telegram');
    world.down = false;
    await chat.api.getMe();
    expect(pulse.silent()).not.toContain('Telegram');
  });
});
