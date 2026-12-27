// The bot stays up and keeps its word: odd requests, slow answers, chats that cannot be reached,
// and two orders at once.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readlinkSync, rmSync, writeFileSync } from 'node:fs';
import { request } from 'node:http';
import { type AddressInfo, connect } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { brotliDecompressSync, gunzipSync } from 'node:zlib';
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { Post } from '../src/bot/post.js';
import { ORDER_LIFETIME_MS } from '../src/bot/records.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { phoneServer, webServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Lines } from '../src/bot/turns.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { plain, tailOf } from '../src/core/format.js';
import { PRACTICE_FEE } from '../src/core/practice.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import { type Position, DEFAULT_RULES, recovered } from '../src/core/rules.js';
import { asksAt } from '../src/core/schedule.js';
import { bought } from './bought.js';
import { PlayedAccount } from './played-account.js';
import { phoneOf, signed } from './played-phone.js';
import { signInitData } from './telegram-signs.js';
import { receipt, told } from './told.js';

const chain = chainOf(SNAPSHOT);
const text = told;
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
  const prices = new MadeUpPrices();
  const engine = new Engine({ store, sealer, chain, prices, mode: 'live', appUrl: 'https://example.test', now: () => now, ...extra });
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
  return { engine, store, sealer, prices, phone: phoneOf(engine, store, 1), newAccount, person, look, order, wait: (ms: number) => (now += ms), at: () => now };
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
  mkdirSync(join(dir, 'assets'));
  writeFileSync(join(dir, 'assets', 'app-1a2b.js'), script);
  const post = new Post(store, async () => Promise.reject(new Error('the chat cannot be reached')), (e) => void trouble.push((e as Error).message));
  const server = webServer(phoneServer({
    engine, store, botToken: BOT_TOKEN, mode: 'live', staticDir: dir,
    tell: (id, replies) => post.tell(id, replies),
    onChanged: (id) => void changed.push(id),
    onTrouble: (what) => void trouble.push(what),
  }));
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

  it('does not let the first visitor wait for the smallest packing, and has it for all who come later', async () => {
    const words = 'the account the balance a trade its price what others see of it hidden among ten who have put in as much'.split(' ');
    const long = Array.from({ length: 6_000 }, (_, i) => `${words[(i * i) % words.length]}${i % 97}`).join(' ');
    writeFileSync(join(dir, 'long.js'), long);
    const ask = async () => (await get('/long.js', { 'accept-encoding': 'br' })).body;
    const first = await ask();
    await vi.waitFor(async () => expect((await ask()).length).toBeLessThan(first.length), { timeout: 20_000 });
    for (const body of [first, await ask()]) expect(brotliDecompressSync(body).toString()).toBe(long);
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
    // Only what comes in several packings is told apart by them. And only a file whose name changes with what is in it may be kept for good.
    expect([picture.headers.vary, page.headers['cache-control'], picture.headers['cache-control']]).toEqual([undefined, 'no-cache', 'no-cache']);
    expect((await get('/assets/app-1a2b.js')).headers['cache-control']).toContain('immutable');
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
    const word = { id: 'try', ago: 0, of: tailOf(store.user(7).account!.payAddress), state: 'going', ...signed(store.order(id)!) } as const;
    const headers = { 'x-telegram-init-data': signInitData({ id: 7 }, BOT_TOKEN) };
    expect(engine.takeOrder(7, id, { ...word, state: 'handed' })).toBeUndefined();
    const res = await fetch(`http://127.0.0.1:${port}/api/order/${id}/result`, { method: 'POST', headers, body: JSON.stringify(word) });
    expect(res.status).toBe(200);
    expect(store.order(id)!.status).toBe('sent');
    expect(changed).toEqual([7]);
    // What it had to say is not lost.
    expect(trouble).toContain('the chat cannot be reached');
    expect(store.user(7).unsaid!.map((n) => n.reply.text).join()).toContain('is on its way');
  });

  it('stops watching when the phone says so: the keys and what was read with them are gone', async () => {
    const headers = { 'x-telegram-init-data': signInitData({ id: 8 }, BOT_TOKEN) };
    await person(8, { USDT: 100, PEPE: 5 });
    const id = await order(8, 'buy 10 pepe');
    phoneOf(engine, store, 8).send(id);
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
    const { engine, store, phone, person, order } = setup();
    await person(1, { USDT: 500 });
    store.update(1, (u) => (u.rules.maxPerDay = 100));
    const [first, second] = [await order(1, 'buy 60 pepe'), await order(1, 'buy 60 tesla')];
    expect(engine.openOrder(1, first)).toMatchObject({ order: { id: first }, left: ORDER_LIFETIME_MS });
    phone.send(first);
    const opened = engine.openOrder(1, second) as { refused: Reply };
    expect(opened.refused.text).toMatch(/^No order was made\. Your limit is 100 USDT per day\. You have spent 60 USDT today/);
    expect(store.order(second)!.status).toBe('cancelled');
    expect(engine.openOrder(2, first)).toBeUndefined();
  });

  it('says how long an order is still good for, whatever the phone thinks the time is', async () => {
    const { engine, person, order, wait } = setup();
    await person(1, { USDT: 100 });
    const id = await order(1, 'buy 10 pepe');
    wait(45_000);
    expect(engine.openOrder(1, id)).toMatchObject({ left: ORDER_LIFETIME_MS - 45_000 });
    wait(ORDER_LIFETIME_MS);
    expect(engine.openOrder(1, id)).toMatchObject({ left: 0 });
  });

  it('fills a practice order once, even when Approve is pressed twice while the price is being read', async () => {
    const { engine, store } = setup({ appUrl: undefined, mode: 'practice' });
    engine.see(1, 'en');
    await engine.onStart(1, 'practice');
    const [card] = await engine.onText(1, 'buy 10 pepe');
    const approve = card.buttons![0][0].data!;
    const both = await Promise.all([engine.onButton(1, approve), engine.onButton(1, approve)]);
    expect(both.map(text).filter((t) => t.includes('Your purchase is done'))).toHaveLength(1);
    expect(store.user(1).practice!.cash).toBeCloseTo(90 - PRACTICE_FEE, 9);
    expect(bought(store.user(1).practice!)).toBe(10);
  });

  it('gives everybody the order of their own scheduled buy, also when two are pressed at the same moment', async () => {
    const { engine, store, person } = setup();
    const planned = async (id: number, said: string) => {
      await engine.onText(id, said);
      return store.user(id).plans!.at(-1)!.id;
    };
    for (const id of [1, 2]) await person(id, { USDT: 100 });
    const [mine, other, theirs] = [await planned(1, 'buy 5 pepe every day at 9'), await planned(1, 'buy 6 bnb every day at 9'), await planned(2, 'buy 7 pepe every day at 9')];
    const offers = await Promise.all([engine.offer(1, { plan: mine }), engine.offer(1, { plan: other }), engine.offer(2, { plan: theirs }), engine.offer(1, { plan: mine })]);
    expect(offers.map(({ order: o }) => o && [o.userId, o.symbol, Number(o.sellAmount)])).toEqual([[1, 'PEPE', 5], [1, 'WBNB', 6], [2, 'PEPE', 7], [1, 'PEPE', 5]]);
    // Pressed twice it is one order all the same.
    expect(offers[3]!.order!.id).toBe(offers[0]!.order!.id);
  });

  it('asks for a scheduled buy with the money it was planned with, and says which one that is', async () => {
    for (const practice of [true, false]) {
      const { engine, store, person, wait, at } = setup();
      await person(1, { USDT: 100 });
      if (practice) await engine.onStart(1, 'practice');
      const [{ text: set }] = await engine.onText(1, 'buy 5 pepe every day at 9');
      expect([/Practice/.test(set), /every day/.test(set)]).toEqual([practice, true]);
      // Pretend money is what is looked at when it is due, either way.
      if (!practice) await engine.onStart(1, 'practice');
      wait(asksAt(store.user(1).plans![0]) - at());
      const [{ reply }] = await engine.tick();
      expect(reply.text).toContain('Time for your scheduled buy');
      expect([/Practice/.test(reply.text), new URL(reply.buttons![0][0].webApp!).searchParams.get('practice')], String(practice)).toEqual([practice, practice ? '1' : null]);
      // What it was planned with stands in the file, and only where it is not the usual kind.
      expect(store.user(1).plans![0].practice).toBe(practice ? true : undefined);
    }
  });

  it('names the line that a coin has crossed: the one for a loss, or the one for a gain', async () => {
    for (const [times, says] of [[0.5, 'A coin is down 10% or more'], [2, 'A coin is up 50% or more']] as const) {
      const { engine, prices, person, look } = setup();
      const account = await person(1, { USDT: 100 });
      account.trade(['USDT', 20], ['PEPE', 20 / MADE_UP_PRICES.PEPE!]);
      await look(1);
      prices.set('PEPE', MADE_UP_PRICES.PEPE! * times);
      expect((await engine.tick()).map((w) => told([w.reply])).join(), String(times)).toContain(says);
    }
  });

  it('asks again with the same kind of money the expired order was made with', async () => {
    const { engine, store, person, wait } = setup({ appUrl: undefined });
    await person(1, { USDT: 100 });
    const [card] = await engine.onText(1, 'buy 10 pepe');
    await engine.onStart(1, 'practice');
    wait(ORDER_LIFETIME_MS + 1);
    const [late] = await engine.onButton(1, `no:${card.card}`);
    expect(late.text).toContain('The 10 minutes are over');
    expect(store.order(card.card!)!.status).toBe('expired');
    const [again] = await engine.onButton(1, late.buttons![0][0].data!);
    expect(again.text).not.toContain('Practice');
    expect(store.order(again.card!)!.practice).toBeUndefined();
  });

  it('asks again for the same share of a holding, however much it is by now', async () => {
    const { engine, store, person, look, wait } = setup({ appUrl: undefined });
    const account = await person(1, { USDT: 100, PEPE: 3_000_000 });
    const [card] = await engine.onText(1, 'sell 30% pepe');
    expect(Number(store.order(card.card!)!.sellAmount)).toBeCloseTo(900_000, 0);
    wait(ORDER_LIFETIME_MS + 1);
    const [late] = await engine.onButton(1, `no:${card.card}`);
    expect(late.buttons![0][0].data).toBe('sell:f:PEPE:30:r');
    account.receive('PEPE', 1_000_000);
    await look(1);
    const [again] = await engine.onButton(1, late.buttons![0][0].data!);
    expect(Number(store.order(again.card!)!.sellAmount)).toBeCloseTo(1_200_000, 0);
  });

  it('keeps the newest fifty orders of a person, and none for longer than a week', async () => {
    const { store, person, order, wait, at } = setup();
    await person(1, { USDT: 100 });
    await person(2, { USDT: 100 });
    const theirs = await order(2, 'buy 5 pepe');
    const first = await order(1, 'buy 5 pepe');
    for (let i = 0; i < 50; i++) {
      wait(1000);
      await order(1, 'buy 5 pepe');
    }
    expect(store.order(first)).toBeUndefined();
    expect(store.pending(1)).toHaveLength(50);
    expect(store.order(theirs)).toBeDefined();
    // Also when nobody comes back to make another one.
    wait(7 * 86_400_000 - 1000);
    const newest = await order(1, 'buy 5 pepe');
    store.dropOldOrders(at());
    expect([store.pending(1).length, store.order(theirs)]).toEqual([3, undefined]);
    wait(7 * 86_400_000);
    store.dropOldOrders(at());
    expect(store.pending(1).map((o) => o.id)).toEqual([newest]);
    wait(1);
    store.dropOldOrders(at());
    expect(store.pending(1)).toEqual([]);
  });

  it('does not offer "add money" when it is the day’s own limit that is used up', async () => {
    const { engine, store, person } = setup();
    await person(1, { USDT: 500 });
    store.update(1, (u) => {
      u.rules.maxPerDay = 100;
      u.spent = [{ at: Date.UTC(2026, 11, 22, 2), amount: 100 }];
    });
    const [reply] = await engine.onButton(1, 'buy:c:PEPE');
    expect(reply.text).toContain('have spent 100 USDT today');
    expect(reply.buttons!.flat().map((b) => b.data)).toContain('rules');
    expect(reply.buttons!.flat().map((b) => b.data)).not.toContain('dep');
  });
});

describe('two orders at once', () => {
  it('does not count one trade on the chain for both', async () => {
    const { engine, store, prices, phone, person, look, order, wait } = setup();
    prices.set('PEPE', 0.00001);
    const account = await person(1, { USDT: 500 });
    const [a, b] = [await order(1, 'buy 50 pepe'), await order(1, 'buy 50 pepe')];
    // The same coin and the same money. Only what comes in tells them apart.
    phone.send(a, { brings: 5_000_000 });
    phone.send(b, { brings: 4_900_000 });
    wait(50_000);
    account.trade(...phone.trade(a));
    const news = await look(1);
    expect(news).toHaveLength(1);
    expect(text(news)).toContain(receipt('purchase', '50 USDT', '5,000,000 PEPE'));
    expect([a, b].map((id) => store.order(id)!.status)).toEqual(['filled', 'sent']);
    account.trade(...phone.trade(b));
    const rest = await look(1);
    expect(rest).toHaveLength(1);
    expect(text(rest)).toContain(receipt('purchase', '50 USDT', '4,900,000 PEPE'));
    expect(store.awaits(1)).toBe(false);
    expect(store.user(1).trail!.filter((s) => s.kind === 'trade')).toHaveLength(2);
    expect(bought(store.user(1))).toBe(100);
    expect(engine.totals().trades).toBe(2);
  });

  it('tells a buy and a sell apart that show up in the same reading', async () => {
    const { store, phone, person, look, order, wait } = setup();
    const account = await person(1, { USDT: 100, TSLAB: 1 });
    const [buy, sell] = [await order(1, 'buy 20 pepe'), await order(1, 'sell all tesla')];
    phone.send(buy, { brings: 2_000_000 });
    phone.send(sell);
    wait(50_000);
    account.trade(...phone.trade(sell));
    account.trade(...phone.trade(buy));
    const news = text(await look(1));
    expect(news).toContain(receipt('purchase', '20 USDT', '2,000,000 PEPE'));
    expect(news).toContain(receipt('sale', '1 TSLAB', `${MADE_UP_PRICES.TSLAB} USDT`));
    // Only what is bought uses up the day's limit.
    expect(bought(store.user(1))).toBe(20);
  });

  it('is not closed by a trade on the chain unless that very order was approved', async () => {
    const { store, phone, person, look, order, wait } = setup();
    const account = await person(1, { USDT: 500 });
    wait(5 * 60_000);
    // Two cards in the chat, and only the second is approved.
    const [ten, twelve] = [await order(1, 'buy 10 pepe'), await order(1, 'buy 12 pepe')];
    phone.send(twelve);
    wait(60_000);
    account.trade(...phone.trade(twelve));
    expect(text(await look(1))).toMatch(/Your purchase is done<\/b>\n12 USDT → /);
    expect([ten, twelve].map((id) => store.order(id)!.status)).toEqual(['pending', 'filled']);
    // Somebody buys just what the open card says, with another program.
    const { sellAmount, expected } = store.order(ten)!;
    account.trade(['USDT', Number(sellAmount)], ['PEPE', Number(expected)], 0.05);
    wait(2 * 60_000);
    expect(text(await look(1))).toContain('not through me');
    expect(store.order(ten)!.status).toBe('pending');
    // Neither is one that has run out, or was cancelled.
    const old = await order(1, 'buy 20 pepe');
    wait(ORDER_LIFETIME_MS + 1);
    expect(phone.take(old)).toBe('order-old');
    account.trade(['USDT', 20], ['PEPE', Number(store.order(old)!.expected)], 0.05);
    wait(2 * 60_000);
    expect(text(await look(1))).toContain('not through me');
    expect(store.order(old)!.status).toBe('expired');
  });

  it('cannot be cancelled any more once a phone has been given it, and nobody is told that nothing was traded', async () => {
    for (const state of ['handed', 'going', 'unknown'] as const) {
      const { engine, store, phone, person, order } = setup();
      await person(1, { USDT: 500 });
      const [out, open] = [await order(1, 'buy 10 pepe'), await order(1, 'buy 12 pepe')];
      phone.take(out);
      if (state !== 'handed') phone.say(out, { state });
      const { status } = store.order(out)!;
      for (const data of [`no:${out}`, `less:${out}`, `ok:${out}`]) expect(text(await engine.onButton(1, data)), `${state} ${data}`).toContain('It is already on its way and cannot be stopped');
      // "Cancel", typed, still stops the other one, and says what it could not stop.
      expect(text(await engine.onText(1, 'cancel'))).toContain('Cancelled. What you approved before that is already on its way, though');
      expect([store.order(out)!.status, store.order(open)!.status]).toEqual([status, 'cancelled']);
      expect(text(await engine.onText(1, 'cancel'))).toContain('It is already on its way and cannot be stopped');
      expect(text(await engine.onButton(1, `no:${open}`))).toContain('That order is already closed.');
    }
  });

  it('is given away once, and to nobody else than the person it was made for', async () => {
    const { engine, store, phone, person, order } = setup();
    await person(1, { USDT: 500 });
    await person(2, { USDT: 500 });
    const id = await order(1, 'buy 10 pepe');
    const thief = phoneOf(engine, store, 2);
    expect(thief.take(id)).toBe('order-closed');
    expect(phone.take(id, { id: 'one' })).toBeUndefined();
    // The same try asks again, because the answer got lost: yes, still. Any other: no.
    expect([phone.take(id, { id: 'one' }), phone.take(id, { id: 'two' })]).toEqual([undefined, 'order-taken']);
    // Nor can another one say anything of it, or give it back.
    for (const state of ['going', 'done', 'failed'] as const) expect([phone.say(id, { id: 'two', state }), thief.say(id, { id: 'one', state })]).toEqual([[], []]);
    phone.back(id, 'two');
    thief.back(id, 'one');
    expect(store.order(id)!.status).toBe('handed');
    // Or of another order by its own name for this one.
    const other = await order(1, 'buy 20 pepe');
    expect(phone.say(other, { id: 'one', state: 'going' })).toEqual([]);
    phone.back(other, 'one');
    expect([id, other].map((x) => store.order(x)!.status)).toEqual(['handed', 'pending']);
    phone.back(id, 'one');
    expect([store.order(id)!.status, bought(store.user(1)), store.user(1).going!.some((g) => g.order === id)]).toEqual(['pending', 0, false]);
    // Once it has failed, or was given up, it is closed for good. A new one is a tap away.
    phone.take(id, { id: 'three' });
    phone.say(id, { id: 'three', state: 'failed' });
    expect(phone.take(id, { id: 'four' })).toBe('order-closed');
    expect(phone.take(id, { id: 'three' })).toBe('order-closed');
  });

  it('forgets what the old account was waiting for when the account is changed', async () => {
    const { engine, store, phone, person, order, newAccount, wait } = setup();
    await person(1, { USDT: 100, PEPE: 3_000_000 });
    const [open, id] = [await order(1, 'buy 5 pepe'), await order(1, 'sell all pepe')];
    phone.send(id);
    const old = store.user(1).account!.payAddress;
    expect(engine.onAccount(1, newAccount())).toEqual({ other: old });
    expect(store.awaits(1)).toBe(true);
    expect(engine.onAccount(1, newAccount(), { swap: true })).toMatchObject({ say: [{ text: expect.stringContaining('Did you switch accounts?') }] });
    expect(store.awaits(1)).toBe(false);
    // An order that was made for the old account cannot be approved with the new one.
    expect([store.order(open), store.order(id), engine.openOrder(1, open)]).toEqual([undefined, undefined, undefined]);
    // The new account is empty: that is no sale, and later nothing is missing on the chain.
    expect(await engine.onBalances(1, {}, [])).toEqual([]);
    wait(11 * 60_000);
    expect(await engine.onBalances(1, {}, [])).toEqual([]);
  });

  it('closes an order quietly when the chain had shown the trade before the phone could say "sent"', async () => {
    const { store, phone, person, look, order, wait } = setup();
    const account = await person(1, { USDT: 100 });
    const id = await order(1, 'buy 10 pepe');
    phone.take(id, { brings: 1_000_000 });
    wait(50_000);
    account.trade(...phone.trade(id));
    expect(text(await look(1))).toContain(receipt('purchase', '10 USDT', '1,000,000 PEPE'));
    expect(phone.say(id, { state: 'going' })).toEqual([]);
    expect(store.order(id)!.status).toBe('filled');
    wait(11 * 60_000);
    expect(await look(1)).toEqual([]);
  });
});

describe('steps under way', () => {
  const buying = { id: 's1', ago: 0, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 }, leaves: 10.05 };
  const paying = { id: 'p1', ago: 0, paid: { symbol: 'USDT', amount: 10 }, leaves: 10.05, open: true };
  const MINUTE = 60_000;
  /** Somebody with 500 USDT, and what the bot has written down of the step with this name. */
  const somebody = async () => {
    const all = setup();
    const account = await all.person(1, { USDT: 500 });
    all.wait(5 * MINUTE);
    const u = () => all.store.user(1);
    return { ...all, account, u, entry: (id: string) => u().going?.find((g) => g.id === id), said: async () => text(await all.look(1)) };
  };
  type State = 'handed' | 'going' | 'unknown' | 'lost' | 'done' | 'failed' | 'seen';

  it('are moved on by a word of the phone only from where that makes sense, and are counted once', async () => {
    /** Read: said to be `going`, a step that was `lost` is `going` again. Whatever is not named here changes nothing. */
    const moves: Record<State, Partial<Record<'handed' | 'going' | 'unknown' | 'done' | 'failed', State>>> = {
      handed: { going: 'going', unknown: 'unknown', done: 'done', failed: 'failed' },
      going: { unknown: 'unknown', done: 'done', failed: 'failed' },
      unknown: { done: 'done', failed: 'failed' },
      lost: { going: 'going', done: 'done' },
      failed: { done: 'done' },
      done: {},
      seen: {},
    };
    for (const from of Object.keys(moves) as State[]) {
      for (const word of ['handed', 'going', 'unknown', 'done', 'failed'] as const) {
        const { engine, account, look, wait, u, entry } = await somebody();
        const booked = () => [entry('s1')!.state, bought(u()), engine.totals().trades];
        const like = (state: State) => [state, state === 'lost' || state === 'failed' ? 0 : 10, state === 'done' || state === 'seen' ? 1 : 0];
        engine.onStep(1, { ...buying, state: 'handed' });
        if (from === 'lost') wait(11 * MINUTE);
        else if (from === 'seen') account.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
        else if (from !== 'handed') engine.onStep(1, { ...buying, state: from });
        if (from === 'seen') wait(MINUTE);
        await look(1);
        expect(booked(), from).toEqual(like(from));
        engine.onStep(1, { ...buying, state: word });
        expect(booked(), `${from}, and then the phone says ${word}`).toEqual(like(moves[from][word] ?? from));
      }
    }
  });

  it('are waited for as long as it makes sense, and missing ones are told of once', async () => {
    const { engine, wait, said, entry, u } = await somebody();
    for (const [id, state] of [['a', 'handed'], ['b', 'going'], ['c', 'unknown'], ['d', 'done']] as const) {
      engine.onStep(1, { ...paying, id, state: 'handed' });
      if (state !== 'handed') engine.onStep(1, { ...paying, id, state });
    }
    const states = () => ['a', 'b', 'c', 'd'].map((id) => entry(id)!.state);
    wait(10 * MINUTE);
    expect([await said(), states()]).toEqual(['', ['handed', 'going', 'unknown', 'done']]);
    wait(1000);
    expect((await said()).match(/No sign of it after 10 minutes<\/b>\nSending 10 USDT\n/g)).toHaveLength(2);
    expect(states()).toEqual(['lost', 'lost', 'unknown', 'done']);
    wait(20 * MINUTE);
    // Of the one that the phone called done, nothing is said: the phone has seen it, and the chain has the last word on the balance.
    expect((await said()).match(/No sign of it after/g)).toHaveLength(1);
    expect(states()).toEqual(['lost', 'lost', 'lost', 'lost']);
    // The phone is opened again and asks AnomaPay, which still does not know. That is no news.
    engine.onStep(1, { ...paying, id: 'a', state: 'going' });
    expect(entry('a')!.state).toBe('going');
    wait(11 * MINUTE);
    expect([await said(), entry('a')!.state]).toEqual(['', 'lost']);
    expect(bought(u())).toBe(0);
  });

  it('are told in the chat only when the phone does not come to say it first', async () => {
    for (const [state, waits] of [['handed', true], ['going', true], ['unknown', false]] as const) {
      const { engine, account, wait, said } = await somebody();
      engine.onStep(1, { ...paying, state: 'handed' });
      if (state !== 'handed') engine.onStep(1, { ...paying, state });
      wait(MINUTE);
      account.pay('USDT', 10, 0.05);
      wait(5000);
      expect(await said(), state).toEqual(waits ? '' : expect.stringContaining('Your payment went through</b>\n10 USDT\n'));
      wait(10_000);
      expect(await said(), state).toEqual(waits ? expect.stringContaining('Your payment went through</b>\n10 USDT\n') : '');
    }
    // Money that has come in is worth a word at once.
    const { engine, account, wait, said } = await somebody();
    engine.onStep(1, { id: 'add', ago: 0, got: { symbol: 'USDT', amount: 20 }, state: 'going' });
    wait(MINUTE);
    account.receive('USDT', 20);
    expect(await said()).toContain('in your hidden account</b>\n20 USDT. ');
  });

  it('from before the bot looked after the account are taken over without a word, but not one that is on its way just then', async () => {
    const { engine, store, newAccount, at, wait } = setup();
    engine.see(1, 'en');
    const account = new PlayedAccount(at);
    account.receive('USDT', 500);
    account.trade(['USDT', 20], ['PEPE', 2_000_000], 0.05);
    const mine = account.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
    wait(5 * MINUTE);
    engine.onAccount(1, newAccount());
    // The phone is still waiting for this one, and says so before the bot has read the account.
    engine.onStep(1, { ...buying, ago: 6 * MINUTE, state: 'going' });
    // The clock of the chain may be a little behind.
    account.receive('USDT', 7, at() - 40_000);
    const said = text(await engine.onBalances(1, ...account.look()));
    expect(said).toContain(receipt('purchase', '10 USDT', '1,063,000 PEPE'));
    expect(said).toContain('in your hidden account</b>\n7 USDT. ');
    expect(said).not.toMatch(/2,000,000 PEPE|\b500 USDT/);
    expect(store.user(1).trail).toMatchObject([{ kind: 'in' }, { kind: 'trade' }, { kind: 'trade', hash: mine }, { kind: 'in' }]);
    wait(11 * MINUTE);
    expect(await engine.onBalances(1, ...account.look())).toEqual([]);
  });

  it('are recognised by what leaves the account and what comes in, not only by the coin', async () => {
    const { engine, account, wait, said, entry, u, at } = await somebody();
    engine.onStep(1, { ...buying, state: 'going' });
    wait(3 * MINUTE);
    // The same coin for almost the same money, and for the same money but at another price.
    account.trade(['USDT', 10.2], ['PEPE', 1_063_000], 0.05);
    account.trade(['USDT', 10], ['PEPE', 1_066_000], 0.05);
    account.pay('USDT', 10, 0.05);
    wait(3 * MINUTE);
    const others = await said();
    expect([others.match(/not through me/g)!.length, others.match(/<\/b>\n\n10.05 USDT left your hidden account/g)!.length]).toEqual([2, 1]);
    expect(entry('s1')!.state).toBe('going');
    // This is the one. The last figure of a sum may be rounded on the way. What is kept is what the chain shows.
    const hash = account.trade(['USDT', 10], ['PEPE', 1_063_000.004], 0.0500001);
    wait(MINUTE);
    expect(await said()).toContain(receipt('purchase', '10 USDT', '1,063,000 PEPE'));
    expect(entry('s1')).toMatchObject({ state: 'seen', hash });
    expect(u().trail!.at(-1)).toMatchObject({ hash, at: at() - MINUTE, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000.004 } });
  });

  it('are recognised only from about when they began until a day later', async () => {
    for (const [from, mine] of [[-3 * MINUTE, false], [-MINUTE / 2, true], [23 * 60 * MINUTE, true], [25 * 60 * MINUTE, false]] as const) {
      const { engine, account, wait, said, entry, at } = await somebody();
      engine.onStep(1, { ...buying, state: 'going' });
      const began = at();
      wait(5 * MINUTE);
      account.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05, began + from);
      if (from > 0) wait(from);
      expect(await said(), String(from)).toContain(mine ? 'is done</b>\n10 USDT → ' : 'not through me');
      expect(entry('s1')!.state === 'seen', String(from)).toBe(mine);
    }
  });

  it('that are the same in everything are told apart by their transactions, and by what the phone says of each', async () => {
    const { engine, account, wait, said, entry, look, u } = await somebody();
    const say = (id: string, state: State, hash?: string) => engine.onStep(1, { ...paying, id, state: state as 'going', hash });
    say('a', 'going');
    wait(5000);
    say('b', 'going');
    wait(MINUTE);
    // One of them goes through. As long as nobody says which, it counts as the later one.
    const one = account.pay('USDT', 10, 0.05);
    // The phone has the first word on its own steps.
    expect(await said()).toBe('');
    wait(20_000);
    expect((await said()).match(/Your payment went through<\/b>\n10 USDT\n/g)).toHaveLength(1);
    expect([entry('a')!.state, entry('b')!.state]).toEqual(['going', 'seen']);
    const shown = u().trail!.at(-1);
    // The phone knows better: it was the first. So the second is still open, and nothing is told twice.
    say('a', 'done', one);
    expect(entry('a')).toMatchObject({ state: 'seen', hash: one });
    expect(entry('b')).toMatchObject({ state: 'unknown', hash: undefined });
    expect(u().trail!.at(-1)).toEqual(shown);
    expect(shown).toMatchObject({ hash: one, open: true, paid: { symbol: 'USDT', amount: 10 } });
    expect(await look(1)).toEqual([]);
    const two = account.pay('USDT', 10, 0.05);
    wait(20_000);
    expect((await said()).match(/Your payment went through<\/b>\n10 USDT\n/g)).toHaveLength(1);
    expect(entry('b')).toMatchObject({ state: 'seen', hash: two });
    expect(u().trail!.filter((s) => s.kind === 'out').map((s) => s.hash)).toEqual([one, two]);

    // Again two. The phone has seen the later one through, and the chain shows another transaction first.
    say('f', 'going');
    say('g', 'going');
    account.pay('USDT', 10, 0.05);
    say('g', 'done', `0x${'9'.repeat(64)}`);
    wait(20_000);
    await look(1);
    expect([entry('f')!.state, entry('g')!.state]).toEqual(['seen', 'done']);
    wait(31 * MINUTE);
    await look(1);

    // And two more. This time the phone says that the later one failed: then it was the first that went through.
    say('c', 'going');
    wait(5000);
    say('d', 'going');
    wait(MINUTE);
    const three = account.pay('USDT', 10, 0.05);
    wait(20_000);
    await look(1);
    expect(entry('d')).toMatchObject({ state: 'seen', hash: three });
    say('d', 'failed');
    expect([entry('c'), entry('d')]).toMatchObject([{ state: 'seen', hash: three }, { state: 'failed', hash: undefined }]);
    wait(11 * MINUTE);
    expect(await look(1)).toEqual([]);
    expect(u().trail!.filter((s) => s.kind === 'out')).toHaveLength(4);
    // The chain has the last word on one that has no double, or only one that failed as well.
    say('e', 'going');
    wait(MINUTE);
    account.pay('USDT', 10, 0.05);
    wait(20_000);
    await look(1);
    say('e', 'failed');
    expect(entry('e')!.state).toBe('seen');
  });

  it('that are the same in everything are told of once each, also when they are orders', async () => {
    const { store, phone, person, look, order, wait } = setup();
    const account = await person(1, { USDT: 500 });
    const [a, b] = [await order(1, 'buy 10 pepe'), await order(1, 'buy 10 pepe')];
    phone.send(a, { brings: 1_000_000 });
    wait(1000);
    phone.send(b, { brings: 1_000_000 });
    wait(MINUTE);
    const hash = account.trade(...phone.trade(a));
    expect(text(await look(1))).toContain(receipt('purchase', '10 USDT', '1,000,000 PEPE'));
    expect([a, b].map((id) => store.order(id)!.status)).toEqual(['sent', 'filled']);
    expect(phone.say(a, { state: 'done', hash })).toEqual([]);
    expect([a, b].map((id) => store.order(id)!.status)).toEqual(['filled', 'unknown']);
    expect(store.order(a)!.txHash).toBe(hash);
    account.trade(...phone.trade(b));
    expect(text(await look(1))).toContain(receipt('purchase', '10 USDT', '1,000,000 PEPE'));
    expect(store.order(b)!.status).toBe('filled');
  });

  it('that were given up or failed are looked at last when the chain shows one like them', async () => {
    const { engine, account, wait, said, entry } = await somebody();
    const say = (id: string, state: 'handed' | 'going' | 'failed') => engine.onStep(1, { ...paying, id, state });
    say('a', 'handed');
    wait(5000);
    say('b', 'handed');
    say('b', 'failed');
    const pay = () => {
      wait(MINUTE);
      account.pay('USDT', 10, 0.05);
      wait(3 * MINUTE);
      return said();
    };
    expect(await pay()).toContain('Your payment went through</b>\n10 USDT\n');
    expect([entry('a')!.state, entry('b')!.state]).toEqual(['seen', 'failed']);
    // There is none but the failed one left. So the word that it failed was wrong.
    expect(await pay()).toContain('Your payment went through</b>\n10 USDT\n');
    expect(entry('b')!.state).toBe('seen');
    expect(await pay()).toContain('Did you send this money?</b>\n\n10.05 USDT left your hidden account');
  });

  it('are not taken for something just like them that the phone did not do', async () => {
    const { engine, account, wait, said, entry, u } = await somebody();
    // 20 USDT come in from somebody, and seconds later the phone puts in 20 USDT itself.
    const theirs = account.receive('USDT', 20);
    expect(await said()).toContain('in your hidden account</b>\n20 USDT. ');
    wait(5000);
    const adding = { id: 'add', ago: 0, got: { symbol: 'USDT', amount: 20 } };
    engine.onStep(1, { ...adding, state: 'handed' });
    engine.onStep(1, { ...adding, state: 'going' });
    expect(entry('add')!.state).toBe('going');
    const mine = account.receive('USDT', 20);
    engine.onStep(1, { ...adding, id: 'add2', state: 'done', hash: mine });
    expect(await said()).toContain('in your hidden account</b>\n20 USDT. ');
    expect([entry(theirs)!.unasked, entry('add2')!.hash]).toEqual([true, mine]);

    // Two payments that the bot heard nothing of, two hours apart. The phone speaks of the first: that is the one from back then.
    const first = account.pay('USDT', 10, 0.05);
    wait(120 * MINUTE);
    const second = account.pay('USDT', 10, 0.05);
    wait(3 * MINUTE);
    await said();
    engine.onStep(1, { ...paying, ago: 123 * MINUTE, state: 'going' });
    expect([entry('p1'), entry(first), entry(second)]).toMatchObject([{ state: 'seen', hash: first }, undefined, { unasked: true }]);
    // And of one that the chain has not shown yet, whatever is like it.
    engine.onStep(1, { ...paying, id: 'p2', ago: 4 * MINUTE, state: 'done', hash: `0x${'8'.repeat(64)}` });
    expect([entry('p2'), entry(second)]).toMatchObject([{ state: 'done' }, { unasked: true }]);
    expect(u().trail!.filter((s) => s.kind === 'out').map((s) => s.hash)).toEqual([first, second]);
  });

  it('that the bot was not told of in time become the phone’s own once it speaks of them', async () => {
    for (const word of [{ state: 'going' }, { state: 'unknown' }, { state: 'done' }, { state: 'done', hashed: true }] as const) {
      const { engine, account, wait, said, u, entry } = await somebody();
      const hash = account.trade(['USDT', 10], ['PEPE', 1_063_000], 0.05);
      wait(3 * MINUTE);
      expect(await said()).toMatch(/Was that you\?<\/b>\n10\.05 USDT → [^\n]* \(fee included\)/);
      // A phone that only hands something over now cannot mean this one: its own is still to come.
      engine.onStep(1, { ...buying, id: 'later', ago: 1000, state: 'handed' });
      engine.onStep(1, { ...buying, id: 'later', ago: 1000, state: 'failed' });
      expect(u().going).toMatchObject([{ got: { symbol: 'USDT' } }, { unasked: true, state: 'seen', hash }, { id: 'later', state: 'failed' }]);
      engine.onStep(1, { ...buying, ago: 3 * MINUTE, state: word.state, hash: 'hashed' in word ? hash : undefined });
      expect(entry('s1'), JSON.stringify(word)).toMatchObject({ state: 'seen', hash });
      expect(u().going!.some((g) => g.unasked && g.paid)).toBe(false);
      expect([bought(u()), engine.totals().trades, u().trail!.length]).toEqual([10, 1, 2]);
      expect(u().trail!.at(-1)).toMatchObject({ hash, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1_063_000 } });
      wait(40 * MINUTE);
      expect(await said()).toBe('');
    }
  });

  it('give the limit back to the day they were counted on, not to the next one', async () => {
    const { engine, store, person, wait } = setup();
    await person(1, { USDT: 500 });
    const spent = () => store.user(1).spent;
    // 03:00 UTC, and this person has told no other clock. Shortly before midnight:
    wait(20 * 3_600_000 + 58 * 60_000);
    engine.onStep(1, { ...buying, state: 'going' });
    const evening = { at: Date.UTC(2026, 11, 22, 23, 45), amount: 10 };
    expect(spent()).toEqual([evening]);
    wait(5 * 60_000);
    const next = { ...buying, id: 's2', paid: { symbol: 'USDT', amount: 25 }, leaves: 25.05 };
    engine.onStep(1, { ...next, state: 'going' });
    const morning = { at: Date.UTC(2026, 11, 23), amount: 25 };
    expect(spent()).toEqual([evening, morning]);
    store.update(1, (u) => (u.rules.maxPerDay = 40));
    expect(text(await engine.onText(1, 'buy 20 pepe'))).toContain('You have spent 25 USDT today');
    // Yesterday's comes to nothing. That makes nothing free today, whatever the phone's clock says by now.
    engine.onStep(1, { ...buying, ago: 0, state: 'failed' });
    expect(spent()).toEqual([morning]);
    engine.onStep(1, { ...next, state: 'failed' });
    expect(spent()).toEqual([]);
  });

  it('count towards today by when they were made, whichever device tells the time zone', async () => {
    const { engine, store, person, wait } = setup();
    await person(1, { USDT: 500 });
    store.update(1, (u) => (u.rules.maxPerDay = 100));
    const buy = (id: string, amount: number) => engine.onStep(1, { ...buying, id, paid: { symbol: 'USDT', amount }, leaves: amount + 0.05, state: 'going' });
    const told = async () => /You have spent (\d+) USDT today/.exec(text(await engine.onText(1, 'buy 90 pepe')))?.[1];
    engine.setZone(1, 'Asia/Seoul');
    // Half past eleven at night in Seoul, the afternoon in London.
    wait(11.5 * 3_600_000);
    buy('s1', 90);
    // The laptop says London, then the phone says Seoul. Neither makes a new day.
    for (const zone of ['Europe/London', 'Asia/Seoul', 'Europe/London']) {
      engine.setZone(1, zone);
      expect(await told()).toBe('90');
    }
    wait(3_600_000);
    // In London it is still the same day. In Seoul a new one has begun, and what is bought in it counts in both places.
    expect(await told()).toBe('90');
    engine.setZone(1, 'Asia/Seoul');
    expect(await told()).toBeUndefined();
    buy('s2', 40);
    expect(await told()).toBe('40');
    engine.setZone(1, 'Europe/London');
    expect(await told()).toBe('130');
    engine.setZone(1, 'Asia/Seoul');
    // Nothing is kept for longer than it can matter.
    wait(3 * 86_400_000);
    expect(await told()).toBeUndefined();
    expect(store.user(1).spent).toHaveLength(2);
    buy('s3', 5);
    expect(store.user(1).spent).toHaveLength(1);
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
    const spent = () => bought(store.user(1));
    expect(spent()).toBeCloseTo(10.05, 9);
    // Had it said "done", it would have been that very trade, only told late. Now the fee is known.
    engine.onStep(1, { ...buying, id: 's2', ago: 3 * 60_000, state: 'done' });
    expect(shown()).toMatchObject({ id: 's2', state: 'seen' });
    expect(shown().unasked).toBeUndefined();
    expect(spent()).toBeCloseTo(10, 9);
    expect(store.user(1).trail!.at(-1)).toMatchObject({ hash, paid: { amount: 10 } });
    expect(store.user(1).trail!.at(-1)!.withFee).toBeUndefined();
    expect(engine.totals().trades).toBe(1);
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
    expect(store.user(1)).toMatchObject({ spent: [], trail: [{ kind: 'in' }, { kind: 'trade', hash }] });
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
    // Not delivered, and by now the price has turned. It was reached all the same, but that is not the price of now.
    prices.set('PEPE', 0.00001);
    const [again] = await engine.tick();
    expect(again.reply.text).toMatch(/PEPE reached 0\.00002 USDT[^]*Now 0\.00001 USDT/);
    expect(again.reply.happened).toBe(store.user(1).alerts![0].hitAt);
    expect(again.reply.happened).toBeGreaterThan(0);
    again.told();
    expect(await engine.tick()).toEqual([]);
    expect(store.user(1).alerts).toEqual([]);
  });

  it('makes one purchase of one scheduled question, however often and wherever it is answered', async () => {
    const { engine, store, person, phone, account, at, wait } = await (async () => {
      const all = setup();
      return { ...all, account: await all.person(1, { USDT: 500 }) };
    })();
    await engine.onText(1, 'buy 5 bnb every day at 9');
    const ask = async () => {
      wait(asksAt(store.user(1).plans![0]) - at());
      const [word] = await engine.tick();
      word.told();
      return new URL(word.reply.buttons![0][0].webApp!).searchParams.get('plan')!;
    };
    const plan = await ask();
    // Pressed on two devices at the same moment, and once more a little later.
    const [one, two] = await Promise.all([engine.offer(1, { plan }), engine.offer(1, { plan })]);
    wait(60_000);
    const three = await engine.offer(1, { plan });
    expect(new Set([one, two, three].map((o) => o.order!.id)).size).toBe(1);
    expect(three.reply.text).toBe(one.reply.text);
    const id = one.order!.id;
    // Left to run out: the question can still be answered, at a new price.
    wait(ORDER_LIFETIME_MS);
    const again = (await engine.offer(1, { plan })).order!.id;
    expect(again).not.toBe(id);
    phone.take(again);
    for (const state of ['handed', 'going', 'unknown'] as const) {
      if (state !== 'handed') phone.say(again, { state });
      const late = await engine.offer(1, { plan });
      expect([late.order, late.reply.text], state).toEqual([undefined, 'This scheduled buy is already on its way. I will tell you here when it is done.']);
    }
    account.trade(...phone.trade(again));
    wait(60_000);
    await engine.onBalances(1, ...account.look());
    const when = new Date(store.order(again)!.createdAt).toISOString().slice(11, 16);
    wait(2 * 3600_000);
    const done = await engine.offer(1, { plan });
    expect(done.order).toBeUndefined();
    // It says when it was, not what time it is now.
    expect(done.reply.text).toMatch(new RegExp(`This scheduled buy is already done: .*${when}`));
    // Who does want it twice has a button for that, and it is an order like any other.
    expect(text(await engine.onButton(1, done.reply.buttons![0][0].data!))).toContain('5 USDT');
    // The next day's question is a new one, and one that came to nothing may be answered again.
    expect(await ask()).toBe(plan);
    const next = (await engine.offer(1, { plan })).order!.id;
    expect([id, again]).not.toContain(next);
    phone.take(next);
    phone.say(next, { state: 'failed' });
    const last = (await engine.offer(1, { plan })).order!.id;
    expect(store.order(last)!.status).toBe('pending');
    phone.take(last);
    account.trade(...phone.trade(last));
    await engine.onBalances(1, ...account.look());
    // The bot was off when the next one was due. Nobody was asked again, so the old question stays answered.
    wait(asksAt(store.user(1).plans![0]) - at() + 7 * 3600_000);
    const [missed] = await engine.tick();
    missed.told();
    expect(missed.reply.text).toContain('A scheduled buy was missed');
    expect((await engine.offer(1, { plan })).reply.text).toContain('This scheduled buy is already done:');
    // Somebody else's question is none, not even in the very moment in which its owner answers it.
    await person(2, { USDT: 500 });
    await ask();
    const [mine, theirs] = await Promise.all([engine.offer(1, { plan }), engine.offer(2, { plan })]);
    expect([mine.order!.userId, theirs.order]).toEqual([1, undefined]);
  });

  it('asks for a scheduled buy until the message got through, then waits for the next time', async () => {
    const { engine, store, person, at, wait } = setup();
    await person(1, { USDT: 100 });
    await engine.onText(1, 'buy 5 bnb every day at 9');
    const first = store.user(1).plans![0].nextAt;
    wait(asksAt(store.user(1).plans![0]) - at());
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
    const px = MADE_UP_PRICES.PEPE;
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

describe('the watcher', () => {
  afterEach(() => vi.useRealTimers());
  const HOUR = 3600_000;

  it('reads every account closely for two hours after its owner was here, then each in its turn', async () => {
    let now = 0;
    const { engine, store, sealer, person } = setup();
    for (const id of [1, 2, 3]) await person(id, { USDT: 1 });
    const read: number[] = [];
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: {} as never, post: {} as never, now: () => now });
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
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: {} as never, post: {} as never });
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
    // Whoever comes while others are still at it stands behind all of them.
    log.length = 0;
    const first = lines.run(1, () => slow('a1', 0));
    void lines.run(1, () => slow('a2', 40));
    await first;
    await new Promise((ok) => setTimeout(ok, 5));
    await lines.run(1, () => slow('a3', 0));
    expect(log).toEqual(['a1', 'a2', 'a3']);
    // And it keeps nobody in mind for whom there is nothing left to do.
    await new Promise((ok) => setTimeout(ok, 5));
    expect((lines as unknown as { open: Map<number, unknown> }).open.size).toBe(0);
  });
});
