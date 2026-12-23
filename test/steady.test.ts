// The bot stays up and keeps its word: odd requests, slow answers, chats that cannot be reached,
// a disk that fails, two orders at once, and people who want to be forgotten.
import { existsSync, mkdtempSync, readFileSync, readdirSync, readlinkSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { type AddressInfo, connect } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliDecompressSync, gunzipSync } from 'node:zlib';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { createMiniAppServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Lines } from '../src/bot/telegram.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { plain } from '../src/core/format.js';
import { PRACTICE_FEE } from '../src/core/practice.js';
import { PRACTICE_PRICES, PracticePrices } from '../src/core/prices.js';
import { type Position, DEFAULT_RULES, recovered } from '../src/core/rules.js';
import { initSdkNode } from '../src/core/sdk-node.js';
import { signInitData } from '../src/core/telegram-auth.js';
import { PlayedAccount } from './played-account.js';

const chain = chainOf(SNAPSHOT);
const text = (r: Reply[]) => r.map((x) => x.text).join('\n---\n');
const folders: string[] = [];
const folder = () => {
  const dir = mkdtempSync(join(tmpdir(), 'anomaeasy-'));
  folders.push(dir);
  return dir;
};
afterAll(() => folders.forEach((d) => rmSync(d, { recursive: true, force: true })));

function setup(extra: Partial<EngineOptions> = {}) {
  let now = Date.UTC(2026, 11, 22, 3);
  const store = new Store();
  const sealer = new Sealer();
  const prices = new PracticePrices();
  const engine = new Engine({ store, sealer, chain, prices, mode: 'live', miniAppUrl: 'https://example.test', now: () => now, ...extra });
  const newAccount = () => {
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    return { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) };
  };
  /** The accounts as the chain has them. */
  const played = new Map<number, PlayedAccount>();
  /** The bot reads this person's account. */
  const look = (id: number) => engine.onBalances(id, ...played.get(id)!.look());
  /** A person with a real account and this much in it. */
  const person = async (id: number, holds: Record<string, number>) => {
    engine.see(id, 'en');
    engine.onAccount(id, newAccount());
    const account = new PlayedAccount(() => now);
    for (const [symbol, amount] of Object.entries(holds)) account.receive(symbol, amount);
    played.set(id, account);
    await look(id);
    return account;
  };
  const order = async (id: number, said: string) => {
    const [card] = await engine.onText(id, said);
    const url = card.buttons?.[0][0].webApp;
    if (!url) throw new Error(card.text);
    return new URL(url).searchParams.get('order')!;
  };
  return { engine, store, sealer, prices, newAccount, person, look, order, wait: (ms: number) => (now += ms), at: () => now };
}

beforeAll(() => initSdkNode());

describe('the web server', () => {
  const BOT_TOKEN = '1:TEST';
  const { engine, store, person, order } = setup();
  const trouble: string[] = [];
  const changed: number[] = [];
  const dir = folder();
  const script = 'const a = 1;\n'.repeat(500);
  writeFileSync(join(dir, 'index.html'), '<p>hello</p>'.repeat(200));
  writeFileSync(join(dir, 'app.js'), script);
  writeFileSync(join(dir, 'pic.png'), 'not packed');
  const server = createMiniAppServer({
    engine, store, botToken: BOT_TOKEN, mode: 'live', staticDir: dir,
    send: async () => Promise.reject(new Error('the chat cannot be reached')),
    onChanged: (id) => void changed.push(id),
    onTrouble: (what) => void trouble.push(what),
  });
  let port = 0;
  beforeAll(async () => {
    await new Promise<void>((ok) => server.listen(0, ok));
    port = (server.address() as AddressInfo).port;
  });
  afterAll(() => void server.close());

  /** Sends the line as it is. A browser, or fetch, would tidy the address first. */
  const raw = (line: string) =>
    new Promise<string>((done) => {
      const s = connect(port, '127.0.0.1', () => s.write(`${line}\r\nHost: x\r\nConnection: close\r\n\r\n`));
      let got = '';
      s.on('data', (d) => (got += d)).on('close', () => done(got.split('\r\n')[0])).on('error', (e) => done(String(e)));
    });
  const get = (path: string, headers: Record<string, string> = {}, method = 'GET') =>
    new Promise<{ status: number; headers: Record<string, unknown>; body: Buffer }>((done, fail) => {
      const parts: Buffer[] = [];
      request({ port, path, method, headers }, (res) => void res.on('data', (d) => parts.push(d)).on('end', () => done({ status: res.statusCode!, headers: res.headers, body: Buffer.concat(parts) }))).on('error', fail).end();
    });

  it('answers requests that make no sense, and stays up', async () => {
    // One "GET //" from anybody used to end the whole bot.
    for (const path of ['//', '///', 'http://[', '/%', '/%00', '/..%2f..%2fetc/passwd', '/../../etc/passwd', '*', '/api/order/%']) expect(await raw(`GET ${path} HTTP/1.1`), path).toMatch(/^HTTP\/1\.1 4\d\d /);
    expect(await raw('GET /health HTTP/1.1')).toContain('200');
  });

  it('packs what gets smaller, lets nobody but Telegram frame the wallet, and takes only GET', async () => {
    const page = await get('/', { 'accept-encoding': 'gzip, br' });
    expect(page.headers).toMatchObject({ 'content-encoding': 'br', 'content-type': 'text/html; charset=utf-8', 'x-content-type-options': 'nosniff', vary: 'accept-encoding' });
    expect(page.headers['content-security-policy']).toBe("frame-ancestors 'self' https://*.telegram.org");
    expect(brotliDecompressSync(page.body).toString()).toBe('<p>hello</p>'.repeat(200));
    const js = await get('/app.js', { 'accept-encoding': 'gzip' });
    expect(gunzipSync(js.body).toString()).toBe(script);
    expect(js.body.length).toBeLessThan(script.length / 10);
    expect((await get('/app.js')).body.toString()).toBe(script);
    const picture = await get('/pic.png', { 'accept-encoding': 'gzip, br' });
    expect(picture.headers['content-encoding']).toBeUndefined();
    expect(picture.body.toString()).toBe('not packed');
    const head = await get('/app.js', {}, 'HEAD');
    expect(head).toMatchObject({ status: 200, body: Buffer.alloc(0) });
    expect(head.headers['content-length']).toBe(String(script.length));
    expect((await get('/app.js', {}, 'POST')).status).toBe(405);
  });

  // Every file that stays open is one less that can be opened, until the bot can open none at all.
  it.runIf(existsSync('/proc/self/fd'))('closes a file when somebody leaves in the middle of it', async () => {
    const large = join(dir, 'large.png');
    writeFileSync(large, Buffer.alloc(30_000_000));
    const open = () =>
      readdirSync('/proc/self/fd').filter((n) => {
        try {
          return readlinkSync(`/proc/self/fd/${n}`) === large;
        } catch {
          return false;
        }
      }).length;
    await Promise.all(
      Array.from({ length: 5 }, () => new Promise<void>((done, fail) => {
        const asked = request({ port, path: '/large.png' }, (res) => void res.once('data', () => {
          expect(open()).toBeGreaterThan(0);
          res.destroy();
          done();
        }));
        asked.on('error', fail).end();
      })),
    );
    await vi.waitFor(() => expect(open()).toBe(0), { timeout: 3000 });
    expect(await raw('GET /health HTTP/1.1')).toContain('200');
  });

  it('tells the phone that its work was done even when the chat cannot be reached', async () => {
    await person(7, { USDT: 100 });
    const id = await order(7, 'buy 10 pepe');
    changed.length = 0;
    const res = await fetch(`http://127.0.0.1:${port}/api/order/${id}/result`, { method: 'POST', headers: { 'x-telegram-init-data': signInitData({ id: 7 }, BOT_TOKEN) }, body: JSON.stringify({ state: 'going' }) });
    expect(res.status).toBe(200);
    expect(store.order(id)!.status).toBe('sent');
    expect(changed).toEqual([7]);
    expect(trouble).toContain('A message could not be delivered');
  });

  it('stops watching when the phone says so: the keys and what was read with them are gone', async () => {
    const headers = { 'x-telegram-init-data': signInitData({ id: 8 }, BOT_TOKEN) };
    await person(8, { USDT: 100, PEPE: 5 });
    const id = await order(8, 'buy 10 pepe');
    engine.onOrder(8, id, { state: 'going' });
    const me = await (await fetch(`http://127.0.0.1:${port}/api/unwatch`, { method: 'POST', headers, body: '{}' })).json();
    expect(me).toMatchObject({ hasAccount: false, payAddress: null });
    expect(store.user(8)).toMatchObject({ cash: 0, positions: [] });
    expect([store.user(8).account, store.user(8).trail, store.user(8).going]).toEqual([undefined, undefined, undefined]);
    expect(store.awaits(8)).toBe(false);
    expect(store.order(id)).toBeUndefined();
  });
});

describe('orders', () => {
  it('writes amounts so that the phone can read them, however small', async () => {
    expect([5e-7, 1e-18, 0.1, 1234567.25, 1e21].map(plain)).toEqual(['0.0000005', '0.000000000000000001', '0.1', '1234567.25', '1000000000000000000000']);
    const { engine, store, person, order } = setup();
    await person(1, { USDT: 1, WBNB: 5e-7 });
    expect(store.order(await order(1, 'sell all bnb'))!.sellAmount).toBe('0.0000005');
    expect(text(await engine.onText(1, 'balance'))).not.toMatch(/e-7/);
  });

  it('checks the limits again when the phone opens an order: another one may have gone out since', async () => {
    const { engine, store, person, order } = setup();
    await person(1, { USDT: 500 });
    store.update(1, (u) => (u.rules.maxPerDay = 100));
    const [first, second] = [await order(1, 'buy 60 pepe'), await order(1, 'buy 60 tesla')];
    expect(engine.openOrder(1, first)).toMatchObject({ order: { id: first }, left: 180_000 });
    engine.onOrder(1, first, { state: 'going' });
    const opened = engine.openOrder(1, second) as { refused: Reply };
    expect(opened.refused.text).toContain('You set a limit of 100 USDT per day. You have spent 60 USDT today');
    expect(store.order(second)!.status).toBe('cancelled');
    expect(engine.openOrder(2, first)).toBeUndefined();
  });

  it('says how long an order is still good for, whatever the phone thinks the time is', async () => {
    const { engine, person, order, wait } = setup();
    await person(1, { USDT: 100 });
    const id = await order(1, 'buy 10 pepe');
    wait(45_000);
    expect(engine.openOrder(1, id)).toMatchObject({ left: 135_000 });
    wait(3 * 60_000);
    expect(engine.openOrder(1, id)).toMatchObject({ left: 0 });
  });

  it('fills a practice order once, even when Approve is pressed twice while the price is being read', async () => {
    const { engine, store } = setup({ miniAppUrl: undefined, mode: 'practice' });
    engine.see(1, 'en');
    await engine.onStart(1, 'practice');
    const [card] = await engine.onText(1, 'buy 10 pepe');
    const approve = card.buttons![0][0].data!;
    const both = await Promise.all([engine.onButton(1, approve), engine.onButton(1, approve)]);
    expect(both.map(text).filter((t) => t.includes('You bought'))).toHaveLength(1);
    expect(store.user(1).practice!.cash).toBeCloseTo(90 - PRACTICE_FEE, 9);
    expect(store.user(1).practice!.spent.amount).toBe(10);
  });

  it('asks again with the same kind of money the expired order was made with', async () => {
    const { engine, store, person, wait } = setup({ miniAppUrl: undefined });
    await person(1, { USDT: 100 });
    const [card] = await engine.onText(1, 'buy 10 pepe');
    await engine.onStart(1, 'practice');
    wait(3 * 60_000 + 1);
    const [late] = await engine.onButton(1, card.buttons![1][0].data!);
    expect(late.text).toContain('The 3 minutes are over');
    const [again] = await engine.onButton(1, late.buttons![0][0].data!);
    expect(again.text).not.toContain('Practice');
    expect(store.order(again.card!)!.practice).toBeUndefined();
  });

  it('asks again for the same share of a holding, however much it is by now', async () => {
    const { engine, store, person, look, wait } = setup({ miniAppUrl: undefined });
    const account = await person(1, { USDT: 100, PEPE: 3_000_000 });
    const [card] = await engine.onText(1, 'sell 30% pepe');
    expect(Number(store.order(card.card!)!.sellAmount)).toBeCloseTo(900_000, 0);
    wait(3 * 60_000 + 1);
    const [late] = await engine.onButton(1, card.buttons![1][0].data!);
    expect(late.buttons![0][0].data).toBe('sell:f:PEPE:30:r');
    account.receive('PEPE', 1_000_000);
    await look(1);
    const [again] = await engine.onButton(1, late.buttons![0][0].data!);
    expect(Number(store.order(again.card!)!.sellAmount)).toBeCloseTo(1_200_000, 0);
  });

  it('keeps the newest fifty orders of a person, and none for longer than a week', async () => {
    const { store, person, order, wait } = setup();
    await person(1, { USDT: 100 });
    await person(2, { USDT: 100 });
    const theirs = await order(2, 'buy 5 pepe');
    const first = await order(1, 'buy 5 pepe');
    for (let i = 0; i < 50; i++) {
      wait(1000);
      await order(1, 'buy 5 pepe');
    }
    expect(store.order(first)).toBeUndefined();
    expect(store.openOrders(1)).toHaveLength(50);
    expect(store.order(theirs)).toBeDefined();
    wait(8 * 86_400_000);
    const newest = await order(1, 'buy 5 pepe');
    expect(store.openOrders(1).map((o) => o.id)).toEqual([newest]);
  });

  it('does not offer "add money" when it is the day’s own limit that is used up', async () => {
    const { engine, store, person } = setup();
    await person(1, { USDT: 500 });
    store.update(1, (u) => {
      u.rules.maxPerDay = 100;
      u.spent = { day: '2026-12-22', amount: 100 };
    });
    const [reply] = await engine.onButton(1, 'buy:c:PEPE');
    expect(reply.text).toContain('have spent 100 USDT today');
    expect(reply.buttons!.flat().map((b) => b.data)).toContain('rules');
    expect(reply.buttons!.flat().map((b) => b.data)).not.toContain('dep');
  });
});

describe('two orders at once', () => {
  it('does not count one trade on the chain for both', async () => {
    const { engine, store, prices, person, look, order, wait } = setup();
    prices.set('PEPE', 0.00001);
    const account = await person(1, { USDT: 500 });
    const [a, b] = [await order(1, 'buy 50 pepe'), await order(1, 'buy 50 pepe')];
    engine.onOrder(1, a, { state: 'going', leaves: 50.05 });
    engine.onOrder(1, b, { state: 'going', leaves: 50.05 });
    wait(50_000);
    account.trade(['USDT', 50], ['PEPE', 5_000_000], 0.05);
    const news = await look(1);
    expect(news).toHaveLength(1);
    expect(news[0].text).toContain('You bought 5,000,000 PEPE');
    expect([a, b].map((id) => store.order(id)!.status).sort()).toEqual(['filled', 'sent']);
    account.trade(['USDT', 50], ['PEPE', 4_900_000], 0.05);
    const rest = await look(1);
    expect(rest).toHaveLength(1);
    expect(rest[0].text).toContain('You bought 4,900,000 PEPE');
    expect(store.awaits(1)).toBe(false);
    expect(store.user(1).trail!.filter((s) => s.kind === 'trade')).toHaveLength(2);
    expect(store.user(1).spent.amount).toBe(100);
    expect(engine.totals().trades).toBe(2);
  });

  it('tells a buy and a sell apart that show up in the same reading', async () => {
    const { engine, person, look, order, wait } = setup();
    const account = await person(1, { USDT: 100, TSLAB: 1 });
    const [buy, sell] = [await order(1, 'buy 20 pepe'), await order(1, 'sell all tesla')];
    engine.onOrder(1, buy, { state: 'going' });
    engine.onOrder(1, sell, { state: 'going' });
    wait(50_000);
    account.trade(['TSLAB', 1], ['USDT', PRACTICE_PRICES.TSLAB]);
    account.trade(['USDT', 20], ['PEPE', 2_000_000], 0.05);
    const news = text(await look(1));
    expect(news).toContain('You bought 2,000,000 PEPE</b> for 20 USDT');
    expect(news).toContain(`You sold 1 TSLAB</b> for ${PRACTICE_PRICES.TSLAB} USDT`);
  });

  it('forgets what the old account was waiting for when the account is changed', async () => {
    const { engine, store, person, order, newAccount, wait } = setup();
    await person(1, { USDT: 100, PEPE: 3_000_000 });
    const [open, id] = [await order(1, 'buy 5 pepe'), await order(1, 'sell all pepe')];
    engine.onOrder(1, id, { state: 'going' });
    const old = store.user(1).account!.payAddress;
    expect(engine.onAccount(1, newAccount())).toEqual({ other: old });
    expect(store.awaits(1)).toBe(true);
    expect(engine.onAccount(1, newAccount(), true)).toMatchObject({ say: [{ text: expect.stringContaining('was changed') }] });
    expect(store.awaits(1)).toBe(false);
    // An order that was made for the old account cannot be approved with the new one.
    expect([store.order(open), store.order(id), engine.openOrder(1, open)]).toEqual([undefined, undefined, undefined]);
    // The new account is empty: that is not "you sold", and later not "nothing of it on the chain".
    expect(await engine.onBalances(1, {}, [])).toEqual([]);
    wait(11 * 60_000);
    expect(await engine.onBalances(1, {}, [])).toEqual([]);
  });

  it('closes an order quietly when the chain had shown the trade before the phone could say "sent"', async () => {
    const { engine, store, person, look, order, wait } = setup();
    const account = await person(1, { USDT: 100 });
    const id = await order(1, 'buy 10 pepe');
    wait(50_000);
    account.trade(['USDT', 10], ['PEPE', 1_000_000], 0.05);
    expect(text(await look(1))).toContain('You bought 1,000,000 PEPE');
    expect(engine.onOrder(1, id, { state: 'going' })).toEqual([]);
    expect(store.order(id)!.status).toBe('filled');
    wait(11 * 60_000);
    expect(await look(1)).toEqual([]);
  });
});

describe('steps under way', () => {
  const buying = { id: 's1', ago: 0, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 }, leaves: 10.05 };

  it('give the limit back to the day they were counted on, not to the next one', async () => {
    const { engine, store, person, wait } = setup();
    await person(1, { USDT: 500 });
    const spent = () => store.user(1).spent;
    // 03:00 UTC, and this person has told no other clock. Shortly before midnight:
    wait(20 * 3_600_000 + 58 * 60_000);
    engine.onStep(1, { ...buying, state: 'going' });
    expect(spent()).toEqual({ day: '2026-12-22', amount: 10 });
    wait(5 * 60_000);
    const next = { ...buying, id: 's2', paid: { symbol: 'USDT', amount: 25 }, leaves: 25.05 };
    engine.onStep(1, { ...next, state: 'going' });
    expect(spent()).toEqual({ day: '2026-12-23', amount: 25 });
    // Yesterday's comes to nothing. That makes nothing free today.
    engine.onStep(1, { ...buying, ago: 5 * 60_000, state: 'failed' });
    expect(spent()).toEqual({ day: '2026-12-23', amount: 25 });
    engine.onStep(1, { ...next, state: 'failed' });
    expect(spent().amount).toBe(0);
  });

  it('that failed are not mistaken for a trade the chain shows', async () => {
    const { engine, store, person, look, wait } = setup();
    const account = await person(1, { USDT: 500 });
    // A trade nobody announced, made with the same account elsewhere.
    const hash = account.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    wait(3 * 60_000);
    expect(text(await look(1))).toContain('not through me');
    const shown = () => store.user(1).going!.find((g) => g.hash === hash)!;
    expect(shown().unasked).toBe(true);
    // The phone's own try, just like it, came to nothing. The other one stays what it is.
    engine.onStep(1, { ...buying, ago: 3 * 60_000, state: 'failed' });
    expect(shown()).toMatchObject({ unasked: true, state: 'seen' });
    // Counted as it left the account, fee included: nobody had said what the fee was.
    const spent = store.user(1).spent.amount;
    expect(spent).toBeCloseTo(10.05, 9);
    // Had it said "done", it would have been that very trade, only told late.
    engine.onStep(1, { ...buying, id: 's2', ago: 3 * 60_000, state: 'done' });
    expect(shown()).toMatchObject({ id: 's2', state: 'seen' });
    expect(shown().unasked).toBeUndefined();
    expect(store.user(1).spent.amount).toBe(spent);
  });

  it('that the chain had shown before the bot looked after the account are not counted when the phone speaks of them', async () => {
    const { engine, store, newAccount, at, wait } = setup();
    engine.see(1, 'en');
    const account = new PlayedAccount(at);
    account.receive('USDT', 500);
    const hash = account.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    wait(5 * 60_000);
    engine.onAccount(1, newAccount());
    expect(await engine.onBalances(1, ...account.look())).toEqual([]);
    engine.onStep(1, { ...buying, ago: 5 * 60_000, state: 'done', hash });
    expect(store.user(1)).toMatchObject({ spent: { amount: 0 }, trail: [{ kind: 'in' }, { kind: 'trade', hash }] });
    expect(engine.totals().trades).toBe(0);
  });

  it('are kept as long as there are not too many', async () => {
    const { engine, store, person } = setup();
    await person(1, { USDT: 500 });
    for (let i = 0; i < 25; i++) engine.onStep(1, { ...buying, id: `s${i}`, paid: { symbol: 'USDT', amount: 1 }, state: i < 24 ? 'failed' : 'going' });
    const { going } = store.user(1);
    expect([going!.length, going![0].id, going!.at(-1)]).toEqual([20, 's5', expect.objectContaining({ id: 's24', state: 'going' })]);
  });
});

describe('what the bot says by itself', () => {
  it('says it again when Telegram did not take the message, and only then', async () => {
    const { engine, store, prices, person } = setup();
    await person(1, { USDT: 100 });
    await engine.onText(1, 'alert pepe above 0.00002');
    prices.set('PEPE', 0.000021);
    expect(await engine.tick()).toHaveLength(1);
    // Not delivered, and by now the price has turned. It was reached all the same.
    prices.set('PEPE', 0.00001);
    const [again] = await engine.tick();
    expect(again.reply.text).toContain('Now 0.000021 USDT');
    again.told();
    expect(await engine.tick()).toEqual([]);
    expect(store.user(1).alerts).toEqual([]);
  });

  it('asks for a scheduled buy until the message got through, then waits for the next time', async () => {
    const { engine, store, person, at, wait } = setup();
    await person(1, { USDT: 100 });
    await engine.onText(1, 'buy 5 bnb every day at 9');
    const first = store.user(1).plans![0].nextAt;
    wait(first - at());
    expect(await engine.tick()).toHaveLength(1);
    const [word] = await engine.tick();
    word.told();
    expect(await engine.tick()).toEqual([]);
    expect(store.user(1).plans![0].nextAt).toBe(first + 86_400_000);
  });

  it('warns at the stop line a second time once the coin has recovered in between', async () => {
    const at = (alerted: boolean, cheered: boolean): Position[] => [{ symbol: 'PEPE', amount: 100, cost: 100, alerted, cheered }];
    expect(recovered(DEFAULT_RULES, at(true, false), () => 0.94)).toEqual([]);
    expect(recovered(DEFAULT_RULES, at(true, false), () => 0.96)).toEqual([{ symbol: 'PEPE', line: 'stop' }]);
    expect(recovered(DEFAULT_RULES, at(false, true), () => 1.3)).toEqual([]);
    expect(recovered(DEFAULT_RULES, at(false, true), () => 1.2)).toEqual([{ symbol: 'PEPE', line: 'profit' }]);

    const { engine, prices, person } = setup();
    await person(1, { USDT: 100, PEPE: 1_000_000 });
    const round = async (price: number) => {
      prices.set('PEPE', price);
      const words = await engine.tick();
      words.forEach((x) => x.told());
      return words.length;
    };
    const px = PRACTICE_PRICES.PEPE;
    expect([await round(px * 0.88), await round(px * 0.85), await round(px * 0.97), await round(px * 0.88)]).toEqual([1, 0, 0, 1]);
    // A new line is a new wish.
    await engine.onButton(1, 'set:stopLossPct:5');
    expect(await round(px * 0.88)).toBe(1);
  });

  it('takes no alert or plan that can never come true', async () => {
    const { engine, store, person } = setup();
    await person(1, { USDT: 100 });
    for (const data of ['alert:p:PEPE:-100', 'alert:p:PEPE:-250', 'plan:e:PEPE:0:day', 'plan:e:PEPE:-5:day', 'rule:constructor', 'rule:__proto__']) expect(text(await engine.onButton(1, data)), data).not.toMatch(/I will/);
    expect(store.user(1).alerts ?? []).toEqual([]);
    expect(store.user(1).plans ?? []).toEqual([]);
  });
});

describe('being forgotten', () => {
  it('deletes everything after asking once, and has nothing left to say', async () => {
    const { engine, store, person, order } = setup();
    await person(1, { USDT: 100, PEPE: 5_000_000 });
    await person(2, { USDT: 50 });
    const id = await order(1, 'buy 10 pepe');
    const [ask] = await engine.onText(1, '/forget');
    expect(ask.text).toContain('Your money is not touched');
    expect(store.user(1).account).toBeDefined();
    const [word] = await engine.tick();
    const [done] = await engine.onButton(1, ask.buttons![0][0].data!);
    expect(done.text).toContain('I know nothing about you any more');
    expect(store.has(1)).toBe(false);
    expect(store.order(id)).toBeUndefined();
    // A message that was on its way at that moment does not bring the record back.
    word?.told();
    expect(store.has(1)).toBe(false);
    expect(store.user(2).cash).toBe(50);
  });

  it('understands the wish in both languages', async () => {
    const { engine } = setup();
    for (const said of ['forget me', 'delete my data', '내 정보 모두 지우기', '내 정보 지워줘', '탈퇴']) expect((await engine.onText(9, said))[0].buttons![0][0].data, said).toBe('forget:yes');
  });
});

describe('the file on the disk', () => {
  it('is complete, readable by this program only, and survives a damaged copy', () => {
    const file = join(folder(), 'deep', 'store.json');
    const store = new Store(file);
    store.update(1, (u) => (u.lang = 'ko'));
    store.flush();
    expect(statSync(file).mode & 0o777).toBe(0o600);
    expect(new Store(file).user(1).lang).toBe('ko');
    writeFileSync(file, '{"users":{"1":{"id"');
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const again = new Store(file);
    expect(again.user(1).lang).toBe('ko');
    expect(readFileSync(`${file}.damaged`, 'utf8')).toBe('{"users":{"1":{"id"');
    // With no usable copy it does not start with an empty memory, which would then be written over it.
    writeFileSync(file, 'x');
    writeFileSync(`${file}.bak`, 'y');
    expect(() => new Store(file)).toThrow(/is damaged/);
    quiet.mockRestore();
  });

  it('is encrypted as a whole once there is a key, also one that was written without', () => {
    const file = join(folder(), 'store.json');
    const [key, other] = ['a phrase of twenty characters', 'another phrase, just as long'].map((x) => new Sealer(x));
    const plainly = new Store(file);
    plainly.update(77001, (u) => (u.positions = [{ symbol: 'PEPE', amount: 5, cost: 1 }]));
    plainly.flush();
    expect(readFileSync(file, 'utf8')).toContain('77001');

    new Store(file, key);
    for (const f of [file, `${file}.bak`]) expect(Buffer.from(readFileSync(f, 'utf8'), 'base64').toString('latin1') + readFileSync(f, 'utf8')).not.toMatch(/77001|PEPE|users/);
    expect(new Store(file, key).user(77001).positions[0].symbol).toBe('PEPE');

    // Neither without the key nor with another one is anything written over it.
    const kept = readFileSync(file, 'utf8');
    expect(() => new Store(file)).toThrow(/is encrypted, and DATA_KEY is missing/);
    expect(() => new Store(file, other)).toThrow(/DATA_KEY does not open/);
    expect(readFileSync(file, 'utf8')).toBe(kept);

    // A damaged one is told apart from a wrong key by the copy from the last start.
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    writeFileSync(file, `${kept.slice(0, 40)}AAAA${kept.slice(44)}`);
    expect(new Store(file, key).user(77001).positions[0].amount).toBe(5);
    expect(quiet.mock.calls.flat().join()).toMatch(/is damaged/);
    quiet.mockRestore();
  });

  it('stays as it is when its accounts were sealed with another key', () => {
    const file = join(folder(), 'store.json');
    const saved = JSON.stringify({ users: { 7: { id: 7, account: { payAddress: 'x', depositAddress: '0x', sealedViewKeys: new Sealer('the phrase that was used at first').seal('{}'), createdAt: 1 } } }, orders: {} });
    writeFileSync(file, saved);
    expect(() => new Store(file, new Sealer('another phrase, just as long'))).toThrow(/DATA_KEY does not open what is kept in .* Use the key it was saved with/);
    expect(readFileSync(file, 'utf8')).toBe(saved);
  });

  it('can be one from an earlier version, which knew less about a person', async () => {
    const file = join(folder(), 'store.json');
    const now = Date.UTC(2026, 11, 22, 3);
    // As the first version wrote it: no language, no clock, no profit line, no past, no alerts.
    const person = { id: 5, rules: { maxPerTrade: 50, maxPerDay: 300, stopLossPct: 10 }, cash: 20, positions: [{ symbol: 'PEPE', amount: 1_000_000, cost: 12 }], spent: { day: '', amount: 0 } };
    const account = { payAddress: 'x', depositAddress: `0x${'a'.repeat(40)}`, sealedViewKeys: 'x', createdAt: 1 };
    writeFileSync(file, JSON.stringify({ users: { 5: { ...person, account }, 6: person }, orders: { a: { id: 'a', userId: 5, side: 'buy', symbol: 'PEPE', sellAmount: '10', expected: '1', status: 'pending', createdAt: now, expiresAt: now + 60_000 } } }));
    const store = new Store(file);
    const engine = new Engine({ store, sealer: new Sealer(), chain, prices: new PracticePrices(), mode: 'live', miniAppUrl: 'https://example.test', now: () => now });
    engine.see(5, 'en');
    for (const said of ['menu', 'balance', 'limits', 'alerts', 'plans', 'eye', 'deposit', 'withdraw', 'sell', 'buy 10 pepe', 'cancel', 'practice']) expect(text(await engine.onText(5, said)), said).not.toMatch(/undefined|NaN|null/);
    expect(text(await engine.onText(5, 'limits'))).toContain('Tell me when a coin rises: +50%');
    // PEPE is worth 9.4 now, which is more than ten percent below the 12 that were paid.
    expect((await engine.tick()).map((w) => [w.userId, /is down/.test(w.reply.text)])).toEqual([[5, true]]);
    expect(text(await engine.onText(6, 'balance'))).toContain('You have no account here yet');
  });

  it('is written by itself a moment after a change, and says when it cannot be', async () => {
    const dir = folder();
    const file = join(dir, 'store.json');
    const store = new Store(file);
    store.update(1, (u) => (u.lang = 'ko'));
    await vi.waitFor(() => expect(JSON.parse(readFileSync(file, 'utf8')).users['1'].lang).toBe('ko'));
    const told: unknown[] = [];
    store.onTrouble = (e) => void told.push(e);
    rmSync(dir, { recursive: true });
    store.update(1, (u) => (u.lang = 'en'));
    await vi.waitFor(() => expect(told).toHaveLength(1));
  });

  it('knows whether the key is the one the accounts were sealed with', () => {
    const phrase = 'a phrase of twenty characters';
    const sealed = new Sealer(phrase).seal('secret');
    expect(new Sealer(phrase).fits(sealed)).toBe(true);
    expect(new Sealer(`${phrase}!`).fits(sealed)).toBe(false);
    expect(new Sealer(phrase).fits('nonsense')).toBe(false);
  });
});

describe('the watcher', () => {
  afterEach(() => vi.useRealTimers());
  const HOUR = 3600_000;

  it('reads every account closely for two hours after its owner was here, then each in its turn', async () => {
    let now = 0;
    const { engine, store, sealer, person } = setup();
    for (const id of [1, 2, 3]) await person(id, { USDT: 1 });
    const read: number[] = [];
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: {} as never, send: async () => undefined, readDeposit: async () => ({ tokenBalance: 0n, gasBalance: 0n, allowance: 0n, approvalCost: 0n }) as never, now: () => now });
    watcher.syncUser = async (id: number) => (read.push(id), true);
    await watcher.tick();
    expect(read).toEqual([1, 2, 3]);
    now = 3 * HOUR;
    watcher.here(2);
    read.length = 0;
    for (let i = 0; i < 10; i++) await watcher.tick();
    expect(read.filter((id) => id === 2)).toHaveLength(10);
    expect(read.filter((id) => id === 1)).toHaveLength(1);
    expect(read.filter((id) => id === 3)).toHaveLength(1);
  });

  it('plans one row of looks per person, however often the phone reports', async () => {
    vi.useFakeTimers();
    const { engine, store, sealer, person } = setup();
    await person(1, { USDT: 1 });
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: {} as never, send: async () => undefined });
    let looks = 0;
    watcher.syncUser = async () => (looks++, true);
    for (let i = 0; i < 20; i++) watcher.soon(1);
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(looks).toBe(3);
  });
});

describe('one line per chat', () => {
  it('keeps the order inside a chat and lets nobody wait for anybody else', async () => {
    const lines = new Lines();
    const log: string[] = [];
    const slow = async (name: string, ms: number) => {
      await new Promise((ok) => setTimeout(ok, ms));
      log.push(name);
    };
    void lines.run(1, () => slow('a1', 40));
    void lines.run(1, async () => Promise.reject(new Error('lost'))).catch(() => log.push('a2 failed'));
    void lines.run(1, () => slow('a3', 0));
    void lines.run(2, () => slow('b1', 0));
    await lines.idle();
    expect(log).toEqual(['b1', 'a1', 'a2 failed', 'a3']);
  });
});
