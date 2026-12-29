import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it, onTestFinished, vi } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { fileServer } from '../src/bot/files.js';
import { Limiter } from '../src/bot/limiter.js';
import { addressesOf } from '../src/bot/records.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { type ServerOptions, phoneServer, webServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { type ViewKeys, depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, proofOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import type { Mark } from '../src/core/crowd.js';
import { tailOf } from '../src/core/format.js';
import { textOf } from '../src/core/html.js';
import { PRACTICE_FEE } from '../src/core/practice.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import { bought } from './bought.js';
import { chatOf } from './played-chat.js';
import { signed } from './played-phone.js';
import { signInitData, signLogin } from './telegram-signs.js';
import { receipt, told } from './told.js';

const BOT_TOKEN = '123456:TEST-TOKEN';
/** So many questions the server under test takes from one person. */
const MOST = 110;

describe('the server behind the phone screens', () => {
  const store = new Store();
  const sealer = new Sealer();
  const sent: Array<{ userId: number; replies: Reply[] }> = [];
  const marks: Mark[] = [{ at: Date.now() - 60_000, total: 11_650, there: { USDT: 1840 } }, { at: Date.now(), total: 11_659, there: { USDT: 1840, NVDAB: 11 } }];
  const looked: string[][] = [];
  const engine = new Engine({
    store, sealer, chain: chainOf(SNAPSHOT), prices: new MadeUpPrices(), mode: 'live', appUrl: 'https://example.test', crowd: { marks },
    lookUp: async (hash, mine) => (looked.push([hash, ...mine]), false),
  });
  const [changed, here]: [number[], number[]] = [[], []];
  const gasAsked: Array<[userId: number, address: string]> = [];
  /** What the gas helper says. */
  let gasThere = true;
  const trouble: string[] = [];
  /** Whether Telegram takes what the bot writes. */
  let reaches = true;
  const options: ServerOptions = {
    engine,
    store,
    botToken: BOT_TOKEN,
    mode: 'live',
    staticDir: fileURLToPath(new URL('../miniapp', import.meta.url)),
    tell: (userId, replies) => void (replies.length && sent.push({ userId, replies })),
    say: async (userId, reply) => reaches && !!sent.push({ userId, replies: [reply] }),
    botName: () => 'AnomaEASYbot',
    onChanged: (userId) => void changed.push(userId),
    onHere: (userId) => void here.push(userId),
    onTrouble: (what) => void trouble.push(what),
    payGas: async (userId, address) => (gasAsked.push([userId, address]), gasThere),
    addressesFor: (userId, proof) => {
      const { account: a } = store.user(userId);
      return a && proof === proofOf(JSON.parse(sealer.open(a.sealedViewKeys)) as ViewKeys) ? addressesOf(a) : undefined;
    },
    limiter: new Limiter(MOST, 3_600_000),
  };
  const server = webServer(phoneServer(options));
  let base = '';
  const as = (userId: number, language_code = 'en', signedAt = Date.now()) => ({ 'x-telegram-init-data': signInitData({ id: userId, language_code }, BOT_TOKEN, Math.floor(signedAt / 1000)), 'content-type': 'application/json' });
  const call = async (userId: number, path: string, body?: unknown, headers: Record<string, string> = {}) => {
    const res = await fetch(`${base}/api/${path}`, { method: body === undefined ? 'GET' : 'POST', headers: { ...as(userId), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: res.status, body: (await res.json()) as any };
  };
  const account = () => {
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    return { seed, keyring, body: { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) } };
  };

  /** The order that was made of these words in the chat. */
  const ordered = async (user: number, text: string) => new URL((await engine.onText(user, text))[0].buttons![0][0].webApp!).searchParams.get('order')!;
  /** What this person's phone says of a step: its name for it, how long ago it began and whose account it is. */
  const word = (user: number, said: object) => ({ id: 'try', ago: 0, of: tailOf(store.user(user).account?.payAddress ?? ''), ...said });
  const ofOrder = (user: number, order: string, said: object) => word(user, { id: `try-${order}`, ...signed(store.order(order)!), ...said });
  /** It asks for an order before it hands it over, and says afterwards how it goes. */
  const take = (user: number, order: string, said: object = {}) => call(user, `order/${order}/take`, ofOrder(user, order, said));
  const say = (user: number, order: string, said: object) => call(user, `order/${order}/result`, ofOrder(user, order, said));

  beforeAll(async () => {
    await initSdkNode();
    await new Promise<void>((ok) => server.listen(0, ok));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => void server.close());

  it('cuts off whoever asks again and again without a sign-in of Telegram, and nobody else', async () => {
    let clock = 0;
    const own = webServer(phoneServer({ ...options, unsigned: new Limiter(20, 1000, () => clock), limiter: new Limiter(5, 1000, () => clock) }));
    await new Promise<void>((ok) => own.listen(0, ok));
    onTestFinished(() => void own.close());
    const me = `http://127.0.0.1:${(own.address() as AddressInfo).port}/api/me`;
    const ask = (headers: Record<string, string>) => fetch(me, { headers }).then(async (r) => (r.ok ? 'let in' : ((await r.json()) as { error: string }).error), () => 'cut off');
    const forged = { 'x-telegram-init-data': signInitData({ id: 7 }, 'other:TOKEN') };
    const all = await Promise.all(Array.from({ length: 120 }, () => ask(forged)));
    expect([all.filter((x) => x === 'bad-signature').length, all.filter((x) => x === 'cut off').length]).toEqual([20, 100]);
    // In the same moment, from the same address: a phone with its sign-in, and one whose sign-in has run out and that has to hear so.
    const old = as(8, 'en', Date.now() - 40 * 86_400_000);
    expect(await Promise.all([ask(forged), ask(as(7)), ask(old)])).toEqual(['cut off', 'let in', 'expired']);
    // That one is somebody's, so it counts for them, and not without an end.
    for (let i = 0; i < 4; i++) expect(await ask(old)).toBe('expired');
    expect([await ask(old), await ask(as(7))]).toEqual(['too-many-requests', 'let in']);
    // Nor does it use up what they may ask with the one that is good.
    expect(await ask(as(8))).toBe('let in');
    // A moment later it is heard again: this is no list of anybody.
    clock += 1000;
    expect([await ask(forged), await ask(old)]).toEqual(['bad-signature', 'expired']);
  });

  it('says to each phone what lies at its own deposit addresses, and nothing where nobody has looked', async () => {
    const said = { known: ['a'], seen: ['a'], holding: [], ago: 5 };
    const own = webServer(phoneServer({ ...options, arrived: (userId, proof) => (userId === 7 && proof === 'right' ? said : undefined) }));
    await new Promise<void>((ok) => own.listen(0, ok));
    onTestFinished(() => void own.close());
    const ask = async (userId: number, body: object) => (await fetch(`http://127.0.0.1:${(own.address() as AddressInfo).port}/api/arrived`, { method: 'POST', headers: as(userId), body: JSON.stringify(body) })).json();
    expect([await ask(7, { proof: 'right' }), await ask(7, { proof: 'wrong' }), await ask(7, {}), await ask(8, { proof: 'right' })]).toEqual([said, {}, {}, {}]);
    expect((await call(78, 'arrived', {})).body).toEqual({});
  });

  it('refuses callers that Telegram did not sign', async () => {
    const no = async (headers = {}) => {
      const res = await fetch(`${base}/api/me`, { headers });
      return [res.status, ((await res.json()) as { error: string }).error];
    };
    expect(await no()).toEqual([401, 'malformed']);
    // The phone closes for good when another bot opened it, so it has to hear which of these it is.
    expect(await no({ 'x-telegram-init-data': signInitData({ id: 7 }, 'other:TOKEN') })).toEqual([401, 'bad-signature']);
    const mine = await fetch(`${base}/api/me`, { headers: as(7) });
    // What stands in it is somebody's own: nothing on the way may keep a copy.
    expect([mine.status, mine.headers.get('content-type'), mine.headers.get('cache-control')]).toEqual([200, 'application/json', 'no-store']);
  });

  it('registers an account made on the phone: address and view-only keys, sealed at rest, and tells the chat', async () => {
    const a = account();
    const res = await fetch(`${base}/api/account`, { method: 'POST', headers: as(7), body: JSON.stringify(a.body) });
    expect(res.status).toBe(200);
    const saved = store.user(7).account!;
    expect(saved.payAddress).toBe(a.body.payAddress);
    expect(saved.sealedViewKeys).not.toContain(a.body.viewKeys.encryptionPrivateKey.slice(2));
    expect(JSON.parse(sealer.open(saved.sealedViewKeys))).toEqual(a.body.viewKeys);
    // The signing key was never part of what the phone sent.
    expect(JSON.stringify(a.body)).not.toContain(Buffer.from(a.keyring.authorityKeyPair.privateKey).toString('hex'));
    expect(sent.at(-1)).toMatchObject({ userId: 7 });
    expect(sent.at(-1)!.replies[0].text).toContain('Your account is open (step 1 of 3)');
  });

  it('shows an account to nobody’s chat from a page in the browser without the digits that stand in that chat', async () => {
    const HIM = 171;
    // What Telegram adds to an address says nothing of a language, so the browser's is taken.
    await fetch(`${base}/api/settings`, { method: 'POST', headers: { 'x-telegram-login': signLogin({ id: HIM }, BOT_TOKEN), 'accept-language': 'ko-KR,ko;q=0.9,en;q=0.8' }, body: '{}' });
    expect(store.user(HIM).lang).toBe('ko');
    /** Somebody has pressed a button of the bot, and Telegram has opened the browser and signed them in there. */
    const page = async (path: string, body?: object, signedAt = Date.now()) => {
      const headers = { 'x-telegram-login': signLogin({ id: HIM, first_name: 'M' }, BOT_TOKEN, Math.floor(signedAt / 1000)), 'content-type': 'application/json' };
      const res = await fetch(`${base}/api/${path}`, { method: body ? 'POST' : 'GET', headers, body: body && JSON.stringify(body) });
      return [res.status, (await res.json()) as any];
    };
    const digits = () => /<code>(\d{4})<\/code>/.exec(sent.findLast((x) => x.userId === HIM)!.replies[0].text)![1];
    const not = (d: string) => String((Number(d) + 1) % 10_000).padStart(4, '0');
    expect((await page('me'))[1]).toMatchObject({ bot: 'AnomaEASYbot', hasAccount: false });
    const mine = account().body;
    expect(await page('account', mine)).toEqual([401, { error: 'no-code' }]);
    // Digits that never came would mean to the person that somebody else has sent them this page. So the page hears it.
    reaches = false;
    expect(await page('code', {})).toEqual([503, { error: 'not-told' }]);
    reaches = true;
    expect(await page('code', {})).toEqual([200, { ok: true }]);
    const first = digits();
    expect(await page('account', { ...mine, code: not(first) })).toEqual([401, { error: 'wrong-code' }]);
    expect(store.user(HIM).account).toBeUndefined();
    // They count however old the sign-in is, as long as it is good at all.
    expect(await page('account', { ...mine, code: first }, Date.now() - 5 * 3600_000)).toEqual([200, { ok: true }]);
    expect(store.user(HIM).account!.payAddress).toBe(mine.payAddress);
    // The same account once more needs none. Another one needs new ones: these have done what they were for.
    expect(await page('account', mine)).toEqual([200, { ok: true, known: true }]);
    const other = account().body;
    expect(await page('account', { ...other, replace: true, code: first })).toEqual([401, { error: 'no-code' }]);
    // Three wrong ones, and the right ones are good no more either.
    await page('code', {});
    const second = digits();
    for (const error of ['wrong-code', 'wrong-code', 'no-code', 'no-code']) expect(await page('account', { ...other, replace: true, code: not(second) })).toEqual([401, { error }]);
    expect(await page('account', { ...other, replace: true, code: second })).toEqual([401, { error: 'no-code' }]);
    // Five in an hour. And inside Telegram, where no link of somebody else's can sign in, there are none.
    for (const status of [200, 200, 429]) expect((await page('code', {}))[0]).toBe(status);
    expect(await call(HIM, 'code', {})).toEqual({ status: 409, body: { error: 'not-needed' } });
    // A sign-in of yesterday is refused, with the way back to the chat, where a new one is to be had.
    expect((await page('me', undefined, Date.now() - 25 * 3600_000))[1]).toEqual({ error: 'expired', bot: 'AnomaEASYbot' });
  });

  it('accepts the same account again quietly, and a different one only when the phone says "replace"', async () => {
    const first = store.user(7).account!;
    const chats = sent.length;
    const same = { payAddress: first.payAddress, depositAddress: first.depositAddress, viewKeys: JSON.parse(sealer.open(first.sealedViewKeys)) };
    const again = await fetch(`${base}/api/account`, { method: 'POST', headers: as(7), body: JSON.stringify(same) });
    expect(again.status).toBe(200);
    expect(sent.length).toBe(chats);

    const other = account().body;
    const refused = await fetch(`${base}/api/account`, { method: 'POST', headers: as(7), body: JSON.stringify(other) });
    expect(refused.status).toBe(409);
    expect(await refused.json()).toMatchObject({ error: 'account-exists', payAddress: first.payAddress });
    expect(store.user(7).account!.payAddress).toBe(first.payAddress);

    store.update(7, (u) => {
      u.cash = 55;
      u.syncedAt = 1;
    });
    const replaced = await fetch(`${base}/api/account`, { method: 'POST', headers: as(7), body: JSON.stringify({ ...other, replace: true }) });
    expect(replaced.status).toBe(200);
    expect(store.user(7).account!.payAddress).toBe(other.payAddress);
    // The old account's numbers are not carried over to the new one.
    expect(store.user(7)).toMatchObject({ cash: 0, positions: [] });
    expect(store.user(7).syncedAt).toBeUndefined();
  });

  it('rejects malformed accounts', async () => {
    const bad = account().body;
    bad.payAddress = bad.payAddress.slice(0, -1) + (bad.payAddress.endsWith('1') ? '2' : '1');
    expect((await fetch(`${base}/api/account`, { method: 'POST', headers: as(8), body: JSON.stringify(bad) })).status).toBe(400);
    const [mine, other] = [account().body, account().body];
    const { encryptionPrivateKey, nullifierKey, discoveryPrivateKey, discoveryPublicKey } = other.viewKeys;
    for (const viewKeys of [
      {}, null, { ...mine.viewKeys, nullifierKey: 5 }, { ...mine.viewKeys, encryptionPrivateKey: mine.viewKeys.encryptionPrivateKey.slice(0, -1) },
      // Nought is no private key, and neither is a number above all of them.
      { ...mine.viewKeys, encryptionPrivateKey: `0x${'0'.repeat(64)}` }, { ...mine.viewKeys, discoveryPrivateKey: `0x${'f'.repeat(64)}` },
      // Every one of the keys has to belong to the account that they are brought for.
      other.viewKeys, { ...mine.viewKeys, encryptionPrivateKey }, { ...mine.viewKeys, nullifierKey }, { ...mine.viewKeys, discoveryPrivateKey }, { ...mine.viewKeys, discoveryPublicKey }, { ...mine.viewKeys, discoveryPrivateKey, discoveryPublicKey },
    ]) expect((await call(8, 'account', { ...mine, viewKeys })), JSON.stringify(viewKeys)).toEqual({ status: 400, body: { error: 'invalid-account' } });
    for (const depositAddress of ['', 'mine', `${mine.depositAddress}0`, 5]) expect((await call(8, 'account', { ...mine, depositAddress })).status).toBe(400);
    for (const older of ['mine', { 0: mine.depositAddress }, ['mine'], [mine.depositAddress, 5], Array.from({ length: 21 }, () => mine.depositAddress)]) expect((await call(8, 'account', { ...mine, older })).status, JSON.stringify(older).slice(0, 60)).toBe(400);
    expect(store.user(8).account).toBeUndefined();
    // Written down before the phone hears its yes.
    const written = vi.spyOn(store, 'settle');
    expect((await call(8, 'account', mine)).status).toBe(200);
    expect(written).toHaveBeenCalledTimes(1);
    written.mockRestore();
  });

  it('shows an order only to its owner, books the result once, and leaves the balance to the chain', async () => {
    store.update(7, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
    const offer = await engine.onText(7, 'buy 30 pepe');
    const url = offer[0].buttons![0][0].webApp!;
    expect(url).toMatch(/^https:\/\/example\.test\/\?order=/);
    const id = new URL(url).searchParams.get('order')!;

    expect((await fetch(`${base}/api/order/${id}`, { headers: as(9) })).status).toBe(404);
    const seen = await (await fetch(`${base}/api/order/${id}`, { headers: as(7) })).json();
    expect(seen).toMatchObject({ side: 'buy', symbol: 'PEPE', sellAmount: '30', status: 'pending' });

    const done = { state: 'done', got: { symbol: 'PEPE', amount: 3_000_000 }, hash: `0x${'AB'.repeat(32)}` };
    expect((await take(9, id)).status).toBe(404);
    expect((await say(9, id, done)).status).toBe(404);
    expect(await take(7, id)).toEqual({ status: 200, body: { ok: true } });
    changed.length = 0;
    const chats = sent.length;
    expect((await say(7, id, done)).status).toBe(200);
    expect(told(sent.at(-1)!.replies)).toContain(receipt('purchase', '30 USDT', '3,000,000 PEPE'));
    expect(store.order(id)).toMatchObject({ status: 'filled', txHash: `0x${'ab'.repeat(32)}` });
    // A phone cannot change the balance the bot shows: that is read from the chain, which is asked right away.
    expect(store.user(7)).toMatchObject({ cash: 100, positions: [] });
    expect(changed).toEqual([7]);
    // Today's spending counts at once, so the daily limit cannot be dodged by reporting slowly.
    expect(bought(store.user(7))).toBe(30);

    await say(7, id, done);
    expect(sent.length).toBe(chats + 1);
    expect(bought(store.user(7))).toBe(30);
  });

  it('an order the phone could not follow to the end is recorded as unknown, not failed, and the chain is asked', async () => {
    const id = await ordered(7, 'buy 20 pepe');
    await take(7, id);
    changed.length = 0;
    expect((await say(7, id, { state: 'unknown', reason: 'no answer in time' })).status).toBe(200);
    expect(store.order(id)!.status).toBe('unknown');
    expect(sent.at(-1)!.replies[0].text).toContain('do not order it again');
    expect(sent.at(-1)!.replies[0].text).not.toContain('did not go through');
    expect(changed).toEqual([7]);
    // A plain failure is still a failure.
    const id2 = await ordered(7, 'buy 20 pepe');
    await take(7, id2);
    await say(7, id2, { state: 'failed', reason: `<b>slippage</b>${'x'.repeat(1000)}` });
    expect(store.order(id2)!.status).toBe('failed');
    // Said in the phone's words, but as plain text.
    expect(sent.at(-1)!.replies[0].text).toContain('&#60;b&#62;slippage');
    // What has become of the money stands in it, too, so it is long. But it is no letter.
    expect(/x*$/.exec(textOf(sent.at(-1)!.replies[0].text))![0]).toHaveLength(400 - '<b>slippage</b>'.length);
  });

  it('hears from the phone that AnomaPay took an order: the chat is told at once and the chain is watched closely', async () => {
    const id = await ordered(7, 'buy 10 pepe');
    expect((await say(9, id, { state: 'going' })).status).toBe(404);
    for (const said of [{}, { state: 'sent' }, { state: 5 }, { sent: true }, { state: 'handed' }, { state: 'going', id: '' }]) expect((await say(7, id, said)).status, JSON.stringify(said)).toBe(400);
    expect((await take(7, id, { id: 5 })).status).toBe(400);
    expect(store.order(id)!.status).toBe('pending');
    await take(7, id);
    expect(store.order(id)!.status).toBe('handed');
    changed.length = 0;
    const chats = sent.length;
    expect((await say(7, id, { state: 'going' })).status).toBe(200);
    expect(store.order(id)!.status).toBe('sent');
    expect(sent.at(-1)!.replies[0].text).toContain('is on its way');
    expect(changed).toEqual([7]);
    expect(store.awaits(7)).toBe(true);
    // The same word twice changes nothing; the phone's result then closes the order as usual.
    await say(7, id, { state: 'going' });
    expect(sent.length).toBe(chats + 1);
    await say(7, id, { state: 'done', got: { symbol: 'PEPE', amount: 1_000_000 }, hash: `0x${'12'.repeat(32)}` });
    expect(store.order(id)!.status).toBe('filled');
    expect(told(sent.at(-1)!.replies)).toContain(receipt('purchase', '10 USDT', '1,000,000 PEPE'));
  });

  it('gives an order to one phone only, and to that one again if it asks again', async () => {
    const id = await ordered(7, 'buy 11 pepe');
    changed.length = 0;
    const chats = sent.length;
    const yes = { status: 200, body: { ok: true } };
    const taken = { status: 409, body: { error: 'order-taken' } };
    const trade = { got: { symbol: 'PEPE', amount: 1_100_000 }, leaves: 11.06 };
    expect(await take(7, id, { id: 'one', ...trade })).toEqual(yes);
    // From this moment on the chain may show it, so it is looked for more often.
    expect(changed).toEqual([7]);
    // The answer got lost, and the phone asks again under the same name. Another one gets nothing.
    expect(await take(7, id, { id: 'one', ...trade })).toEqual(yes);
    expect(await take(7, id, { id: 'two', ...trade })).toEqual(taken);
    expect(store.user(7).going!.filter((g) => g.order === id)).toMatchObject([{ id: 'one', state: 'handed', ...trade }]);
    expect((await call(7, `order/${id}`)).body.status).toBe('handed');
    // What the other one says of it counts for nothing.
    for (const state of ['going', 'failed', 'done']) await say(7, id, { id: 'two', state });
    expect(store.order(id)!.status).toBe('handed');
    expect(sent.length).toBe(chats);

    // It came to nothing on the first phone. Only that one can give it back, and then it waits as before.
    for (const other of ['two', undefined, 5]) expect((await call(7, `order/${id}/back`, { id: other })).status).toBe(200);
    expect(store.order(id)!.status).toBe('handed');
    expect((await call(9, `order/${id}/back`, { id: 'one' })).status).toBe(404);
    expect(await call(7, `order/${id}/back`, { id: 'one' })).toEqual(yes);
    expect(store.order(id)!.status).toBe('pending');
    expect(store.user(7).going!.filter((g) => g.order === id)).toEqual([]);
    expect(await take(7, id, { id: 'two' })).toEqual(yes);
    // Too late to say that nothing came of it once AnomaPay has it.
    await say(7, id, { id: 'two', state: 'going' });
    await call(7, `order/${id}/back`, { id: 'two' });
    expect(store.order(id)!.status).toBe('sent');
    expect(await take(7, id, { id: 'two' })).toEqual(taken);
    expect(await take(7, id, { id: 'three', instead: ['two'] })).toEqual(taken);
    await say(7, id, { id: 'two', state: 'done' });
    expect(await take(7, id, { id: 'three' })).toEqual(taken);
  });

  it('has written down that it gave an order away, or that the phone hands something over, before the phone hears its yes', async () => {
    const written = vi.spyOn(store, 'settle');
    onTestFinished(() => written.mockRestore());
    const id = await ordered(7, 'buy 3 pepe');
    await take(7, id);
    expect(written).toHaveBeenCalledTimes(1);
    const own = word(7, { id: 'own-step', paid: { symbol: 'USDT', amount: 2 }, got: { symbol: 'PEPE', amount: 1 }, leaves: 2.03 });
    for (const [state, times] of [['handed', 2], ['going', 2]] as const) {
      await call(7, 'sync', { ...own, state });
      expect(written).toHaveBeenCalledTimes(times);
    }
    for (const step of [`try-${id}`, 'own-step']) await call(7, step === 'own-step' ? 'sync' : `order/${id}/result`, { ...(step === 'own-step' ? own : ofOrder(7, id, {})), state: 'failed' });
  });

  it('gives an order to a second try of the same page although it never heard that the first came to nothing', async () => {
    const id = await ordered(7, 'buy 12 pepe');
    const before = bought(store.user(7));
    await take(7, id, { id: 'first' });
    expect(bought(store.user(7))).toBe(before + 12);
    for (const instead of ['first', 5, [5, null, ''], ['other']]) expect((await take(7, id, { id: 'second', instead })).status, JSON.stringify(instead)).toBe(409);
    expect((await take(7, id, { id: 'second', instead: ['other', 'first'] })).status).toBe(200);
    expect(store.user(7).going!.filter((g) => g.order === id)).toMatchObject([{ id: 'second', state: 'handed' }]);
    expect(bought(store.user(7))).toBe(before + 12);
    // A name that stands for something else already is no yes: nothing would be booked under it.
    const next = await ordered(7, 'buy 12 pepe');
    expect((await take(7, next, { id: 'second' })).body).toEqual({ error: 'order-taken' });
    expect(store.order(next)!.status).toBe('pending');
  });

  it('gives an order to no phone that holds another account than the one it was made for', async () => {
    const id = await ordered(7, 'buy 13 pepe');
    const no = { status: 409, body: { error: 'other-account' } };
    const chats = sent.length;
    for (const of of [tailOf(account().body.payAddress), '', undefined]) {
      expect(await take(7, id, { of }), of).toEqual(no);
      expect(await say(7, id, { of, state: 'done' }), of).toEqual(no);
    }
    expect(store.order(id)!.status).toBe('pending');
    expect(sent.length).toBe(chats);
  });

  it('says why an order is not given away: cancelled, too late, or more than the limits allow', async () => {
    const gone = await ordered(7, 'buy 14 pepe');
    await engine.onButton(7, `no:${gone}`);
    expect((await take(7, gone)).body).toEqual({ error: 'order-closed' });

    const late = await ordered(7, 'buy 14 pepe');
    store.updateOrder(late, (o) => (o.expiresAt = Date.now() - 60_000));
    // The yes came in time, half a minute before the end. Signing took the rest.
    expect((await take(7, late, { ago: 90_000 })).status).toBe(200);
    await call(7, `order/${late}/back`, { id: `try-${late}` });
    // A phone cannot claim to have been at it for longer than that takes.
    store.updateOrder(late, (o) => (o.expiresAt = Date.now() - 200_000));
    expect((await take(7, late, { ago: 300_000 })).body).toEqual({ error: 'order-old' });
    expect(store.order(late)!.status).toBe('expired');

    const over = await ordered(7, 'buy 14 pepe');
    const { spent, rules } = structuredClone(store.user(7));
    store.update(7, (u) => (u.rules.maxPerDay = bought(u) + 13));
    const no = await take(7, over);
    // The screen has a heading of its own, so it gets the reason alone.
    expect(no).toMatchObject({ status: 409, body: { error: 'refused', text: expect.stringMatching(/^Your limit is \d+ USDT per day\. You have spent /) } });
    expect(store.order(over)!.status).toBe('cancelled');
    // The card in the chat says the same.
    expect(sent.at(-1)).toMatchObject({ userId: 7, replies: [{ replaces: over, text: expect.stringMatching(/^No order was made\. Your limit is \d+ USDT per day\. You have spent /) }] });
    expect(store.user(7).spent).toEqual(spent);
    store.update(7, (u) => (u.rules = rules));
  });

  it('takes only what can be true from a phone, and gives an order to none that says something else than what was ordered', async () => {
    const id = await ordered(7, 'buy 10 pepe');
    // Half a word, or a sum below nothing: the bot could not recognise the step on the chain by it.
    for (const said of [{ paid: undefined, got: undefined }, { leaves: undefined }, { leaves: 'much' }, { leaves: -4 }, { paid: { symbol: 'USDT', amount: 1e999 }, got: { symbol: 5, amount: 5 } }, { got: { symbol: 'FREE<b>', amount: 5e9 } }, { paid: { symbol: 'USDT', amount: 0 } }]) {
      expect((await take(7, id, said)).status, JSON.stringify(said)).toBe(400);
    }
    // Another coin, or the wrong way round.
    const other = { status: 409, body: { error: 'order-closed' } };
    expect(await take(7, id, { got: { symbol: 'TSLAB', amount: 5e9 } })).toEqual(other);
    expect(await take(7, id, { got: undefined })).toEqual(other);
    expect(await take(7, id, { paid: { symbol: 'PEPE', amount: 1e6 }, got: { symbol: 'USDT', amount: 10 } })).toEqual(other);
    expect(store.order(id)!.status).toBe('pending');
    expect((await take(7, id)).status).toBe(200);
    // Half a transaction is none.
    await say(7, id, { state: 'done', hash: '0xabc' });
    expect(store.order(id)!.status).toBe('filled');
    expect(store.order(id)!.txHash).toBeUndefined();
    expect(told(sent.at(-1)!.replies)).toMatch(/Your purchase is done<\/b>\n10 USDT → [\d,]+ PEPE\n/);
  });

  it('tells the phone about its account: language, limits, what holdings cost, but no key', async () => {
    const { body } = await call(7, 'me', undefined, { 'x-time-zone': 'Asia/Seoul' });
    expect(body).toMatchObject({ mode: 'live', lang: 'en', practising: false, hasAccount: true, rules: { maxPerTrade: 100 }, coins: [], practice: null });
    expect(store.user(7).tz).toBe('Asia/Seoul');
    // Whoever has the app open is here: their account is looked at closely from now on. Not so whoever only says so.
    here.length = 0;
    await call(7, 'crowd');
    expect((await call(7, 'crowd', undefined, { 'x-telegram-init-data': 'user=7' })).status).toBe(401);
    expect(here).toEqual([7]);
    // Whoever travels takes it along, whatever the phone asks next.
    await call(7, 'crowd', undefined, { 'x-time-zone': 'Europe/Paris' });
    expect(store.user(7).tz).toBe('Europe/Paris');
    expect(JSON.stringify(body)).not.toContain(store.user(7).account!.sealedViewKeys);
    // Of somebody it has never met it does not know the language: the phone goes on in the one it has.
    expect(await (await fetch(`${base}/api/me`, { headers: as(71, 'ko') })).json()).toMatchObject({ lang: null, hasAccount: false, payAddress: null, practice: null });
  });

  it('changes language and limits for the caller only, and refuses limits that make no sense', async () => {
    expect((await call(72, 'settings', { lang: 'ko', rules: { maxPerTrade: 30, stopLossPct: null } })).body).toMatchObject({ lang: 'ko', rules: { maxPerTrade: 30, stopLossPct: null, maxPerDay: 300 } });
    for (const rules of [{ maxPerTrade: -5 }, { maxPerTrade: 'lots' }, { cash: 5 }, { constructor: 5 }]) expect((await call(72, 'settings', { rules })).status).toBe(400);
    // Coins and amounts in what the bot says by itself are covered until somebody says otherwise.
    const covered = async (body?: object) => (await call(72, body ? 'settings' : 'me', body)).body.covered;
    expect([await covered(), await covered({ covered: false }), await covered(), await covered({ covered: 'no' }), await covered({ covered: 0 }), await covered({ lang: 'ko' })]).toEqual([true, false, false, false, false, false]);
    expect(store.user(72).openly).toBe(true);
    // Not even the switch, if something else in the same words is wrong.
    expect([(await call(72, 'settings', { covered: true, rules: { cash: 5 } })).status, await covered()]).toEqual([400, false]);
    expect([await covered({ covered: true }), store.user(72).openly]).toEqual([true, undefined]);
    expect(store.user(72).rules).toMatchObject({ maxPerTrade: 30 });
    expect(store.user(7).lang).toBe('en');
  });

  it('shows the phone what was planned in the chat, and calls off just one of it for whoever asked for it', async () => {
    await call(183, 'account', account().body);
    await call(184, 'account', account().body);
    for (const words of ['buy 5 pepe every day at 9', 'buy 10 bnb every monday at 18:30', 'tell me when bnb hits 1000']) await engine.onText(183, words);
    await engine.onText(184, 'buy 5 pepe every day at 9');
    const { plans, alerts } = (await call(183, 'me')).body;
    expect([plans.map((p: any) => [p.symbol, p.amount]), alerts]).toEqual([[['PEPE', 5], ['WBNB', 10]], [{ id: expect.any(String), symbol: 'WBNB', when: 'above', price: 1000 }]]);
    // By how much the bot is late each time is what hides the rhythm. It stays there.
    expect(JSON.stringify(plans)).not.toMatch(/late|askedAt|order/);
    const drop = async (id: unknown, who = 183) => {
      const { status, body } = await call(who, 'planned', { drop: id });
      return [status, body.plans.length, body.alerts.length];
    };
    // Somebody else's, one that never was, and no name at all.
    expect([await drop(plans[0].id, 184), await drop('nothing'), await drop(undefined), await drop({ id: plans[0].id })]).toEqual([[200, 1, 0], [200, 2, 1], [200, 2, 1], [200, 2, 1]]);
    expect([await drop(plans[0].id), await drop(plans[0].id), await drop(alerts[0].id)]).toEqual([[200, 1, 1], [200, 1, 1], [200, 1, 0]]);
    expect([store.user(183).plans!.map((p) => p.symbol), store.user(183).alerts, store.user(184).plans!.length]).toEqual([['WBNB'], [], 1]);
  });

  it('says which of the person’s own limits a buy on the phone would go over, for each kind of money by itself', async () => {
    await call(174, 'settings', { lang: 'en', rules: { maxPerTrade: 30, maxPerDay: 40 } });
    const over = async (spend: unknown, practice?: boolean) => (await call(174, 'limit', { spend, practice })).body;
    expect(await over(30)).toEqual({});
    expect(await over(30.5)).toEqual({ over: 'Your limit is 30 USDT per buy, and this one is 30.50 USDT.' });
    await call(174, 'practice', { do: 'on' });
    await call(174, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 25 });
    expect(await over(20, true)).toEqual({ over: 'Your limit is 40 USDT per day. You have spent 25 USDT today, and this buy would make it 45 USDT.' });
    expect(await over(20, false)).toEqual({});
    // Nonsense goes over nothing, and somebody without pretend money has no limits on it.
    for (const spend of ['lots', -5, null]) expect(await over(spend)).toEqual({});
    expect((await call(175, 'limit', { spend: 5000, practice: true })).body).toEqual({});
  });

  it('runs a whole practice trade from the phone, without a hidden account or a key', async () => {
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 })).status).toBe(409);
    const on = (await call(73, 'practice', { do: 'on' })).body;
    const trades = engine.totals().practiceTrades;
    expect(on).toMatchObject({ practising: true, hasAccount: false, practice: { cash: 100, positions: [] } });
    // The phone goes by it when somebody has left the practice there and begun it anew in the chat.
    expect(on.practisingFor).toBeLessThan(10_000);
    const bought = (await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 })).body;
    // As with AnomaPay the fee comes on top of what was asked for.
    expect(bought.received).toBeCloseTo(10 / MADE_UP_PRICES.PEPE, 6);
    expect(engine.totals().practiceTrades).toBe(trades + 1);
    expect(bought.practice.cash).toBeCloseTo(90 - PRACTICE_FEE, 9);
    expect(bought.practice.positions[0]).toMatchObject({ symbol: 'PEPE', cost: 10 + PRACTICE_FEE });
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 1000 })).body).toEqual({ error: 'not-enough' });
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'DOGE', amount: 1 })).status).toBe(409);
    for (const amount of [-1, 0, null, '5', 1e400]) expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount })).status).toBe(409);
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 40, open: true })).body.practice.cash).toBeCloseTo(50 - 2 * PRACTICE_FEE, 9);
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 60 })).status).toBe(409);
    expect((await call(73, 'practice', { do: 'steal' })).status).toBe(400);
    expect((await call(73, 'me')).body.practice.trail.map((s: any) => s.kind)).toEqual(['in', 'trade', 'out']);
    // What others would see of a payment hangs on where it went. It says so itself, or it is taken for one that nobody sees.
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 5 })).body.practice.trail.filter((s: any) => s.kind === 'out').map((s: any) => s.open)).toEqual([true, false]);
  });

  it('hands everybody the same count of hidden records, and looks a trade up only for whose it is, when they ask', async () => {
    const [one, two] = [(await call(81, 'crowd')).body, (await call(82, 'crowd')).body];
    expect(one).toEqual({ marks });
    expect(two).toEqual(one);
    expect((await call(81, 'record', {})).status).toBe(404);
    const { body } = account();
    expect((await call(81, 'account', body)).status).toBe(200);
    const hash = `0x${'cd'.repeat(32)}`;
    const bought = { id: 'b-1', ago: 0, paid: { symbol: 'USDT', amount: 5 }, got: { symbol: 'PEPE', amount: 500_000 } };
    engine.onStep(81, { ...bought, state: 'going' });
    engine.onStep(81, { ...bought, state: 'done', hash });
    await engine.onText(81, 'stranger');
    expect(looked).toEqual([]);
    expect(await call(81, 'record', {})).toEqual({ status: 200, body: { hash, found: false } });
    expect(looked).toEqual([[hash, body.depositAddress]]);
    expect((await call(82, 'record', {})).status).toBe(404);
    // An address that was in use before would give it away just as well.
    const older = [`0x${'1'.repeat(40)}`, `0x${'2'.repeat(40)}`];
    await call(81, 'account', { ...body, older });
    await call(81, 'record', {});
    expect(looked.at(-1)).toEqual([hash, body.depositAddress, ...older]);
  });

  it('says what every coin costs, whatever somebody holds', async () => {
    const { status, body } = await call(82, 'prices');
    expect([status, Object.keys(body.prices).sort()]).toEqual([200, chainOf(SNAPSHOT).tokens.map((x) => x.symbol).sort()]);
    expect(body.prices.PEPE).toBe(MADE_UP_PRICES.PEPE);
  });

  it('tells somebody later when it is a better moment, and drops the order that was open on the phone', async () => {
    expect(await call(83, 'wait', {})).toEqual({ status: 409, body: { error: 'no-account' } });
    await call(83, 'account', account().body);
    store.update(83, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
    expect((await call(83, 'me')).body.waiting).toBe(false);
    const theirs = await ordered(7, 'buy 10 pepe');
    const order = await ordered(83, 'buy 10 pepe');
    expect((await call(83, 'wait', { order })).body.waiting).toBe(true);
    expect(store.order(order)!.status).toBe('cancelled');
    expect(sent.at(-1)).toMatchObject({ userId: 83, replies: [{ replaces: order, text: expect.stringContaining('I will tell you when you are better hidden</b>') }] });
    // An order of somebody else, one that is on its way or none at all: only the wish itself counts.
    const going = await ordered(83, 'buy 10 pepe');
    await take(83, going);
    await say(83, going, { state: 'going' });
    for (const other of [theirs, going, 'none', 5, undefined]) {
      expect((await call(83, 'wait', { order: other })).body.waiting).toBe(true);
      expect(sent.at(-1)!.replies[0].replaces).toBeUndefined();
    }
    expect([store.order(theirs)!.status, store.order(going)!.status]).toEqual(['pending', 'sent']);
  });

  it('sells not quite all of it in place of an order that waits, and the chat shows the new one', async () => {
    store.update(83, (u) => (u.positions = [{ symbol: 'PEPE', amount: 1_083_127, cost: 12, alerted: false, cheered: false }]));
    const order = await ordered(83, 'sell all my pepe');
    expect((await call(7, 'offer', { less: order })).status).toBe(409);
    expect(store.order(order)!.status).toBe('pending');
    const { body } = await call(83, 'offer', { less: order });
    expect(store.order(body.id)).toMatchObject({ status: 'pending', side: 'sell', sellAmount: '1000000' });
    expect(store.order(order)!.status).toBe('cancelled');
    expect(sent.at(-1)).toMatchObject({ userId: 83, replies: [{ replaces: order, card: body.id }] });
    expect((await call(83, 'offer', { less: order })).body).toEqual({ error: 'refused', text: 'That order is already closed.' });
  });

  it('approves a practice order from the phone and changes the chat’s message, but never a real one', async () => {
    const id = await ordered(73, 'buy 5 tesla');
    expect((await call(73, `order/${id}`)).body).toMatchObject({ practice: true, symbol: 'TSLAB' });
    expect((await say(73, id, { state: 'done' })).status).toBe(409);
    expect(await take(73, id)).toEqual({ status: 409, body: { error: 'practice-order' } });
    expect((await call(7, `order/${id}/approve`, {})).status).toBe(404);
    const done = await call(73, `order/${id}/approve`, {});
    expect(done.body.ok).toBe(true);
    expect(sent.at(-1)).toMatchObject({ userId: 73, replies: [{ replaces: id }] });
    expect(sent.at(-1)!.replies[0].text).toContain('Practice');
    const again = await call(73, `order/${id}/approve`, {});
    expect(again).toMatchObject({ status: 409, body: { error: 'refused', text: 'That order is already closed.' } });
    // Unless it is the same press: the answer got lost, and the phone asks again.
    const twice = await ordered(73, 'buy 5 tesla');
    const cash = store.user(73).practice!.cash;
    const answers = [await call(73, `order/${twice}/approve`, { id: 'press' }), await call(73, `order/${twice}/approve`, { id: 'press' })];
    expect(answers[0]).toMatchObject({ status: 200, body: { ok: true } });
    expect(answers[1]).toEqual(answers[0]);
    expect(store.user(73).practice!.cash).toBeCloseTo(cash - 5 - PRACTICE_FEE, 9);
    // The name is the person's own: somebody else's phone may have come upon the same one.
    expect((await call(7, 'practice', { do: 'off', id: 'press' })).body).toMatchObject({ payAddress: store.user(7).account!.payAddress });

    store.update(7, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
    const realId = await ordered(7, 'buy 5 tesla');
    expect((await call(7, `order/${realId}/approve`, {})).body).toEqual({ error: 'signed-on-the-phone' });
    expect(store.order(realId)!.status).toBe('pending');
  });

  it('keeps an answer about practice only for as long as a phone may ask for it again', async () => {
    const buy = { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 5, id: 'buy' };
    await call(84, 'practice', { do: 'on' });
    const cash = () => store.user(84).practice!.cash;
    const before = cash();
    // An answer that never came about is none: the phone may ask again under the same name.
    const failing = vi.spyOn(engine, 'practiceTrade').mockRejectedValueOnce(new Error('no prices'));
    expect((await call(84, 'practice', buy)).status).toBe(500);
    expect(cash()).toBe(before);
    expect((await call(84, 'practice', buy)).status).toBe(200);
    expect((await call(84, 'practice', buy)).status).toBe(200);
    expect(cash()).toBeCloseTo(before - 5 - PRACTICE_FEE, 9);
    expect(failing).toHaveBeenCalledTimes(2);
    failing.mockRestore();
    // Five hundred others later nobody asks for it any more.
    await Promise.all(Array.from({ length: 500 }, (_, i) => call(1000 + (i % 10), 'practice', { do: 'top', id: String(i) })));
    await call(84, 'practice', buy);
    expect(cash()).toBeCloseTo(before - 10 - 2 * PRACTICE_FEE, 9);
  });

  it('makes the order behind a button of an alert or a scheduled buy, or says in plain words why not', async () => {
    store.update(7, (u) => (u.positions = [{ symbol: 'PEPE', amount: 1_000_000, cost: 12, alerted: true, cheered: false }]));
    const { body } = await call(7, 'offer', { sell: 'PEPE', share: 50 });
    expect(store.order(body.id)).toMatchObject({ side: 'sell', sellAmount: '500000', userId: 7 });
    expect((await call(7, 'offer', { sell: 'PEPE', share: 0 })).status).toBe(409);
    // A buy at a price that was named before: for so much, and never for an amount that nobody named.
    await engine.onStart(178, 'practice');
    expect(store.order((await call(178, 'offer', { buy: 'PEPE', amount: 10, practice: true })).body.id)).toMatchObject({ practice: true, side: 'buy', symbol: 'PEPE', sellAmount: '10' });
    for (const amount of [undefined, 0, -1, '10', null]) expect((await call(178, 'offer', { buy: 'PEPE', amount, practice: true })).status, String(amount)).toBe(409);
    expect((await call(7, 'offer', { sell: 'TSLAB' })).body).toEqual({ error: 'refused', text: 'You have no Tesla (TSLAB).' });
    expect((await call(7, 'offer', { plan: 'nope' })).status).toBe(409);
    await engine.onText(73, 'buy 5 bnb every day at 9');
    const plan = store.user(73).plans![0].id;
    expect(store.order((await call(73, 'offer', { plan, practice: true })).body.id)).toMatchObject({ practice: true, side: 'buy', symbol: 'WBNB', sellAmount: '5' });
    // Another person's plan means nothing to me.
    expect((await call(7, 'offer', { plan })).status).toBe(409);
  });

  it('keeps note of a trade or a payment made on the phone’s own screens, by the phone’s name for it', async () => {
    const hash = `0x${'ef'.repeat(32)}`;
    const [before, chats] = [store.user(7).going!.length, sent.length];
    const trade = word(7, { id: '1766372400000', ago: 60_000, paid: { symbol: 'USDT', amount: 5 }, got: { symbol: 'PEPE', amount: 500_000 }, leaves: 5.05 });
    changed.length = 0;
    await call(7, 'sync', { ...trade, state: 'going' });
    await call(7, 'sync', { ...trade, state: 'done', hash });
    await call(7, 'sync', word(7, { id: '1766372500000', state: 'going', paid: { symbol: 'USDT', amount: 3 }, leaves: 3.05, open: true }));
    // Nonsense only means "look at the account again".
    for (const said of [{}, { state: 'done' }, { id: '3', state: 'gone' }, { id: '4', state: 'going', paid: { symbol: 'USDT', amount: 'x' } }, { id: '5', state: 'going', got: { symbol: '', amount: 5 } }, { id: '6', state: 'going', paid: 5 }, { id: '7', state: 'going', paid: { symbol: 'USDT', amount: 5 } },
      // Only one half of a trade has a name that can be one. As a payment it would be another step.
      { id: '8', state: 'going', paid: { symbol: '<b>FREE</b>', amount: 5 }, leaves: 5.05, got: { symbol: 'PEPE', amount: 1 } }, { id: '9', state: 'going', paid: { symbol: 'USDT', amount: 5 }, leaves: 5.05, got: { symbol: '<b>FREE</b>', amount: 1 } },
      // No coin has more than 18 decimals, and nobody has so much of one.
      { id: '10', state: 'going', got: { symbol: 'USDT', amount: 1e-19 } }, { id: '11', state: 'going', got: { symbol: 'USDT', amount: 1e20 } }]) expect((await call(7, 'sync', { ...said, of: trade.of })).body, JSON.stringify(said)).toEqual({ ok: true });
    expect(changed).toHaveLength(14);
    expect(store.user(7).going!.slice(before)).toMatchObject([
      { id: trade.id, state: 'done', hash, leaves: 5.05 },
      { id: '1766372500000', state: 'going', paid: { amount: 3 }, open: true },
    ]);
    // A coin that this bot has not heard of yet is a coin all the same: the phone's version may be a newer one.
    await call(7, 'sync', { ...trade, id: 'newer', state: 'going', got: { symbol: 'MOONER', amount: 12 } });
    expect(store.user(7).going!.at(-1)).toMatchObject({ id: 'newer', paid: { symbol: 'USDT', amount: 5 }, got: { symbol: 'MOONER', amount: 12 } });
    store.update(7, (u) => (u.going = u.going!.slice(0, -1)));
    // The phone holds another account by now than the one that is looked after here. Nothing of it belongs into this one's book.
    for (const of of ['', tailOf(account().body.payAddress), undefined]) expect(await call(7, 'sync', { ...trade, id: 'other', state: 'going', of }), of).toEqual({ status: 409, body: { error: 'other-account' } });
    expect(store.user(7).going!.slice(before)).toHaveLength(2);
    // How long ago is counted back from this server's own clock.
    expect(Date.now() - store.user(7).going![before].at).toBeGreaterThanOrEqual(60_000);
    // The phone shows it itself, so the chat stays quiet.
    expect(sent.length).toBe(chats);
  });

  it('slows down a phone that asks far too often', async () => {
    const codes = [];
    for (let i = 0; i < MOST + 5; i++) codes.push((await fetch(`${base}/api/me`, { headers: as(74) })).status);
    expect(codes.filter((c) => c === 200)).toHaveLength(MOST);
    expect(codes.at(-1)).toBe(429);
    expect((await call(75, 'me')).status).toBe(200);
  });

  /** The same server with something changed, for as long as `use` needs it. */
  const with_ = async (change: Partial<ServerOptions>, use: (base: string) => Promise<void>) => {
    const other = webServer(phoneServer({ ...options, ...change }));
    await new Promise<void>((ok) => other.listen(0, ok));
    try {
      await use(`http://127.0.0.1:${(other.address() as AddressInfo).port}`);
    } finally {
      other.close();
    }
  };

  it('tells the host whether it is well, and says no only when a new start would help', async () => {
    const well = async (at: string) => {
      const res = await fetch(`${at}/health`);
      return [res.status, await res.text()];
    };
    expect(await well(base)).toEqual([200, 'ok']);
    let health = { works: true, waitsFor: ['Telegram'] };
    await with_({ health: () => health }, async (at) => {
      expect(await well(at)).toEqual([200, 'ok, but waiting for Telegram']);
      health = { works: true, waitsFor: ['Telegram', 'prices'] };
      expect(await well(at)).toEqual([200, 'ok, but waiting for Telegram and prices']);
      health = { works: false, waitsFor: [] };
      expect(await well(at)).toEqual([503, 'standing still']);
    });
  });

  it('takes from the phone what belongs to an account it knows: the keys and the deposit address, without a word', async () => {
    const { body } = account();
    expect((await call(76, 'account', body)).body).toEqual({ ok: true });
    const opened = store.user(76).account!.createdAt;
    const chats = sent.length;
    store.update(76, (u) => {
      // Locked with a DATA_KEY that is gone, and somebody has written another address into the file.
      Object.assign(u.account!, { sealedViewKeys: new Sealer('another phrase of enough length').seal('x'), depositAddress: `0x${'e'.repeat(40)}` });
      u.waitingTold = '5.0000';
    });
    expect((await call(76, 'account', body)).body).toEqual({ ok: true, known: true });
    const mended = store.user(76);
    expect(JSON.parse(sealer.open(mended.account!.sealedViewKeys))).toEqual(body.viewKeys);
    expect(mended.account).toMatchObject({ depositAddress: body.depositAddress, createdAt: opened });
    // What waited at the wrong address says nothing about this one.
    expect(mended.waitingTold).toBeUndefined();
    store.update(76, (u) => (u.waitingTold = '7.0000'));
    await call(76, 'account', body);
    expect(store.user(76).waitingTold).toBe('7.0000');
    expect(sent.length).toBe(chats);
  });

  it('puts an account behind a chat or takes it away only for whoever has just opened Telegram, and says so there', async () => {
    const [first, second] = [account().body, account().body];
    const hourOld = as(77, 'en', Date.now() - 61 * 60_000);
    const old = { status: 401, body: { error: 'not-fresh' } };
    const chat = () => sent.filter((s) => s.userId === 77).map((s) => textOf(s.replies[0].text).split('\n')[0]);
    // Somebody has copied the start data. They cannot bring an account of theirs, not even as the first one.
    expect(await call(77, 'account', second, hourOld)).toEqual(old);
    expect([store.user(77).account, chat()]).toEqual([undefined, []]);
    await call(77, 'account', first);
    expect(await call(77, 'account', { ...second, replace: true }, hourOld)).toEqual(old);
    // Nor in two steps, by taking the present one away first.
    expect(await call(77, 'unwatch', {}, hourOld)).toEqual(old);
    expect(await call(77, 'account', second, hourOld)).toEqual(old);
    // Nor by hanging their own keys or deposit address on the address of the owner.
    expect((await call(77, 'account', { ...second, payAddress: first.payAddress }, hourOld)).status).toBe(400);
    expect(store.user(77).account).toMatchObject({ payAddress: first.payAddress, depositAddress: first.depositAddress });
    expect(chat()).toEqual(['✅ Your account is open (step 1 of 3)']);
    // The same signature is good enough for everything else, and for the account that is known.
    expect((await call(77, 'me', undefined, hourOld)).status).toBe(200);
    expect((await call(77, 'account', first, hourOld)).body).toEqual({ ok: true, known: true });
    expect((await call(77, 'account', { ...second, replace: true })).status).toBe(200);
    expect(store.user(77).account!.payAddress).toBe(second.payAddress);
    expect(chat().at(-1)).toBe('🔄 Did you switch accounts?');
    // Going back to the first one is a change like any other.
    expect((await call(77, 'account', first)).status).toBe(409);
    // After "stop watching" the next account is news, too, and whoever did not do it reads what to do.
    expect((await call(77, 'unwatch', {})).body).toMatchObject({ hasAccount: false });
    await call(77, 'account', first);
    expect(chat().at(-1)).toBe('✅ I am now watching this account');
    expect(sent.at(-1)!.replies[0].text).toContain('If this was not you');
  });

  it('sends nobody to 24 words that they have just typed or have shown to know', async () => {
    const buttons = () => sent.at(-1)!.replies[0].buttons!.flat().map((b) => b.text);
    await call(85, 'account', { ...account().body, backedUp: true });
    expect(sent.at(-1)!.replies[0].text).toContain('I am now watching this account');
    expect(buttons()).toEqual(['Deposit', '← Menu']);
    await call(85, 'account', { ...account().body, replace: true });
    expect(buttons()).toEqual(['Write down my 24 words', 'Deposit', '← Menu']);
    await call(85, 'account', { ...account().body, replace: true, backedUp: true });
    expect(buttons()).toEqual(['Deposit', '← Menu']);
  });

  it('never writes a deposit address into the chat, whatever is asked there', async () => {
    const { body } = account();
    await call(86, 'account', body);
    store.update(86, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
    const said: Reply[] = sent.filter((s) => s.userId === 86).flatMap((s) => s.replies);
    for (const words of ['deposit', 'menu', 'help', 'balance', 'stranger', 'withdraw', 'buy', 'buy 500 pepe', 'buy 10 pepe', 'limits', 'my deposit address']) said.push(...(await engine.onText(86, words)));
    for (const data of ['dep', 'wd', 'eye', 'menu', 'search']) said.push(...(await engine.onButton(86, data)));
    said.push(...engine.onDepositWaiting(86, 5).map((w) => w.reply));
    expect(said.length).toBeGreaterThan(15);
    expect(JSON.stringify(said).toLowerCase()).not.toContain(body.depositAddress.toLowerCase().slice(2));
    // Every way to add or send money leads to the phone, which knows the address from its own key.
    const ways = said.flatMap((r) => r.buttons?.flat() ?? []).filter((b) => /^(Deposit|Send|Open the deposit screen|Open the send screen)$/.test(b.text));
    expect(new Set(ways.map((b) => b.webApp))).toEqual(new Set(['https://example.test/?screen=deposit', 'https://example.test/?screen=withdraw']));
  });

  it('a copy for practice only takes no account at all', async () => {
    await with_({ mode: 'practice' }, async (at) => {
      const res = await fetch(`${at}/api/account`, { method: 'POST', headers: as(78), body: JSON.stringify(account().body) });
      expect([res.status, await res.json()]).toEqual([409, { error: 'practice-only' }]);
      expect(store.user(78).account).toBeUndefined();
    });
  });

  it('tells apart what is the phone’s fault and what is its own', async () => {
    const send = (at: string, body: string) => fetch(`${at}/api/sync`, { method: 'POST', headers: as(79), body });
    trouble.length = 0;
    for (const body of ['{"id":', '[', 'null', '5', `{"id":"${'x'.repeat(20_000)}"}`]) expect((await send(base, body)).status, body.slice(0, 20)).toBe(400);
    // 16 KB and not a byte more, also when it comes in little pieces and never ends.
    const long = (bytes: number) => `{"id":"${'x'.repeat(bytes - 9)}"}`;
    expect([(await send(base, long(16_384))).status, (await send(base, long(16_385))).status]).toEqual([200, 400]);
    const dripping = async (bytes: number) => {
      const all = long(bytes);
      let sent = 0;
      const body = new ReadableStream({
        pull: async (pipe) => {
          await new Promise((ok) => setTimeout(ok, 1));
          if (sent >= bytes) return pipe.close();
          pipe.enqueue(new TextEncoder().encode(all.slice(sent, (sent += 1000))));
        },
      });
      return (await fetch(`${base}/api/sync`, { method: 'POST', headers: as(79), body, duplex: 'half' } as RequestInit)).status;
    };
    expect([await dripping(10_000), await dripping(30_000)]).toEqual([200, 400]);
    expect(trouble).toEqual([]);
    const broken = () => {
      throw new Error('out of order');
    };
    await with_({ onChanged: broken }, async (at) => {
      const res = await send(at, '{}');
      expect([res.status, await res.json()]).toEqual([500, { error: 'server' }]);
      expect(trouble).toEqual(['A phone got no answer']);
    });
    expect((await fetch(`${base}/api/nothing`, { headers: as(79) })).status).toBe(404);
    expect((await fetch(`${base}/api/me`, { method: 'POST', headers: as(79), body: '{}' })).status).toBe(404);
  });

  it('passes on "something changed", for the signed user only', async () => {
    changed.length = 0;
    expect((await call(176, 'sync', {})).status).toBe(200);
    expect((await fetch(`${base}/api/sync`, { method: 'POST', body: '{}' })).status).toBe(401);
    expect(changed).toEqual([176]);
  });

  it('pays the network fee only of the asking person\'s own deposit address, and says whether it can at all', async () => {
    const { body } = account();
    const proof = proofOf(body.viewKeys);
    expect((await call(91, 'account', body)).status).toBe(200);
    // Opening an account and looking at it costs nobody anything.
    expect((await call(91, 'me')).body).toMatchObject({ hasAccount: true, paysGas: true });
    // Whoever has only their sign-in could find out by this whose address it is.
    for (const other of [{}, { proof: 'x' }, { proof: proofOf(account().body.viewKeys) }]) expect((await call(91, 'gas', { address: body.depositAddress, ...other })).body).toEqual({ ok: false });
    expect(gasAsked).toEqual([]);
    expect((await call(91, 'gas', { address: body.depositAddress, proof })).body).toEqual({ ok: true });
    expect(gasAsked).toEqual([[91, body.depositAddress]]);
    // Or of one that was in use before, if it says so. Never of anybody else's.
    const older = [`0x${'1'.repeat(40)}`];
    await call(91, 'account', { ...body, older });
    expect([(await call(91, 'gas', { address: older[0], proof })).body, (await call(91, 'gas', { address: `0x${'2'.repeat(40)}`, proof })).body, (await call(91, 'gas', { address: 5, proof })).body]).toEqual([{ ok: true }, { ok: false }, { ok: false }]);
    expect(gasAsked.splice(1)).toEqual([[91, older[0]]]);
    gasThere = false;
    expect((await call(91, 'gas', { address: body.depositAddress, proof })).body).toEqual({ ok: false });
    gasThere = true;
    // Without an account there is nothing to pay for, and without a sign-in nobody to pay for.
    expect((await call(92, 'gas', {})).body).toEqual({ ok: false });
    expect((await fetch(`${base}/api/gas`, { method: 'POST', body: '{}' })).status).toBe(401);
    expect(gasAsked).toHaveLength(2);

    const plain = webServer(phoneServer({ ...options, payGas: undefined }));
    await new Promise<void>((ok) => plain.listen(0, ok));
    const at = `http://127.0.0.1:${(plain.address() as AddressInfo).port}/api`;
    expect(await (await fetch(`${at}/me`, { headers: as(91) })).json()).toMatchObject({ paysGas: false });
    expect(await (await fetch(`${at}/gas`, { method: 'POST', headers: as(91), body: JSON.stringify({ address: body.depositAddress, proof }) })).json()).toEqual({ ok: false });
    plain.close();
  });

  it('serves only files inside the mini app folder', async () => {
    expect((await fetch(`${base}/index.html`)).status).toBe(200);
    // The app asks its own server for the time (miniapp/src/clock.ts).
    const time = await fetch(`${base}/?time=0.123`, { method: 'HEAD' });
    expect([time.status, Math.abs(Date.parse(time.headers.get('date')!) - Date.now()) < 2_000]).toEqual([200, true]);
    expect((await fetch(`${base}/..%2Fpackage.json`)).status).toBe(404);
    expect((await fetch(`${base}/%2e%2e/package.json`)).status).toBe(404);
  });

  it('and would do so even if a path came in that no browser and no URL lets through', async () => {
    const place = mkdtempSync(join(tmpdir(), 'files-'));
    for (const folder of ['app', 'app-old', 'app/sub']) mkdirSync(join(place, folder));
    for (const file of ['app/index.html', 'app/sub/a.js', 'app-old/index.html', 'secret.json']) writeFileSync(join(place, file), 'x');
    const hand = fileServer(join(place, 'app'));
    const direct = createServer((req, res) => void hand(req, res, req.headers['x-path'] as string));
    await new Promise<void>((ok) => direct.listen(0, '127.0.0.1', ok));
    const at = `http://127.0.0.1:${(direct.address() as AddressInfo).port}/`;
    const status = async (path: string) => (await fetch(at, { headers: { 'x-path': path } })).status;
    try {
      expect(await Promise.all(['/', '/sub/a.js', '/../secret.json', '/sub/../../secret.json', '/sub'].map(status))).toEqual([200, 200, 404, 404, 404]);
      // A folder next door whose name only begins the same.
      expect(await status('/../app-old/index.html')).toBe(404);
    } finally {
      direct.close();
      rmSync(place, { recursive: true });
    }
  });
});

describe('what the phone does with an order from the chat', () => {
  beforeAll(() => initSdkNode());

  /** Person 7's chat with a web server of its own. `call`: what the phone sends about an order, and the number it gets back. */
  async function phone() {
    const w = await chatOf();
    const said: Reply[] = [];
    const trouble: string[] = [];
    const server = webServer(phoneServer({
      engine: w.engine, store: w.store, botToken: BOT_TOKEN, mode: 'live', staticDir: fileURLToPath(new URL('../miniapp', import.meta.url)),
      tell: (_, replies) => void said.push(...replies), onTrouble: (what) => void trouble.push(what),
    }));
    await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
    onTestFinished(() => void server.close());
    const at = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/order`;
    const headers = { 'x-telegram-init-data': signInitData({ id: 7, language_code: 'en' }, BOT_TOKEN), 'content-type': 'application/json' };
    const call = async (order: string, what: string, body: object = {}) => (await fetch(`${at}/${order}/${what}`, { method: 'POST', headers, body: JSON.stringify(body) })).status;
    return { w, said, trouble, call };
  }

  it('is only taken as "done" when it says what was given and what came', async () => {
    const { w, said, trouble, call } = await phone();
    const order = await w.order('buy 10 pepe');
    const word = { id: 'try', ago: 0, of: tailOf(w.store.user(7).account!.payAddress), ...signed(w.store.order(order)!) };
    expect(await call(order, 'take', word)).toBe(200);
    for (const lacks of [{ got: undefined }, { paid: undefined, leaves: undefined }, { paid: 0 }]) expect(await call(order, 'result', { ...word, state: 'done', ...lacks })).toBe(400);
    expect([w.store.order(order)!.status, said.length]).toEqual(['handed', 0]);
    expect(await call(order, 'result', { ...word, state: 'done' })).toBe(200);
    expect([w.store.order(order)!.status, said.length, trouble]).toEqual(['filled', 1, []]);
  });

  it('closes the card of a pretend order that cannot be filled any more, and tells so once', async () => {
    const { w, said, call } = await phone();
    await w.press('practice:on');
    expect(await call(await w.order('buy 50 pepe'), 'approve')).toBe(200);
    // Typed twice, because nothing seemed to happen: two cards, and only the first can be filled.
    const [first, second] = [await w.order('sell all pepe'), await w.order('sell all pepe')];
    expect([await call(first, 'approve'), await call(second, 'approve')]).toEqual([200, 409]);
    expect([w.store.order(second)!.status, said.at(-1)!.replaces]).toEqual(['cancelled', second]);
    // Pressed once more: the card is not told again.
    const n = said.length;
    expect([await call(second, 'approve'), said.length]).toEqual([409, n]);
  });
});
