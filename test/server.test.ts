import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { fileServer } from '../src/bot/files.js';
import { Limiter } from '../src/bot/limiter.js';
import { type ServerOptions, createMiniAppServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PRACTICE_FEE } from '../src/core/practice.js';
import { PRACTICE_PRICES, PracticePrices } from '../src/core/prices.js';
import { initSdkNode } from '../src/core/sdk-node.js';
import { signInitData } from '../src/core/telegram-auth.js';

const BOT_TOKEN = '123456:TEST-TOKEN';

describe('mini app server', () => {
  const store = new Store();
  const sealer = new Sealer();
  const sent: Array<{ userId: number; replies: Reply[] }> = [];
  const marks = [{ at: Date.now() - 60_000, total: 11_650 }, { at: Date.now(), total: 11_659 }];
  const looked: string[][] = [];
  const engine = new Engine({
    store, sealer, chain: chainOf(SNAPSHOT), prices: new PracticePrices(), mode: 'live', miniAppUrl: 'https://example.test', crowd: { marks },
    lookUp: async (hash, mine) => (looked.push([hash, ...mine]), { at: 1, sentBy: `0x${'9'.repeat(40)}`, mineFound: false }),
  });
  const changed: number[] = [];
  const gasAsked: number[] = [];
  const trouble: string[] = [];
  const options: ServerOptions = {
    engine,
    store,
    botToken: BOT_TOKEN,
    mode: 'live',
    staticDir: fileURLToPath(new URL('../miniapp', import.meta.url)),
    send: async (userId, replies) => void (replies.length && sent.push({ userId, replies })),
    onChanged: (userId) => void changed.push(userId),
    onTrouble: (what) => void trouble.push(what),
    onGasAsked: async (userId) => {
      gasAsked.push(userId);
      return true;
    },
    limiter: new Limiter(40, 3_600_000),
  };
  const server = createMiniAppServer(options);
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

  beforeAll(async () => {
    await initSdkNode();
    await new Promise<void>((ok) => server.listen(0, ok));
    base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  });
  afterAll(() => void server.close());

  it('refuses callers that Telegram did not sign', async () => {
    expect((await fetch(`${base}/api/me`)).status).toBe(401);
    expect((await fetch(`${base}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 7 }, 'other:TOKEN') } })).status).toBe(401);
    expect((await fetch(`${base}/api/me`, { headers: as(7) })).status).toBe(200);
  });

  it('registers an account made on the phone: address and see-only keys, sealed at rest, and tells the chat', async () => {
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
    expect(sent.at(-1)!.replies[0].text).toContain('Step 1 of 3 done: your account is open');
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
    const noKeys = { ...account().body, viewKeys: {} };
    expect((await fetch(`${base}/api/account`, { method: 'POST', headers: as(8), body: JSON.stringify(noKeys) })).status).toBe(400);
    expect(store.user(8).account).toBeUndefined();
  });

  it('shows an order only to its owner, books the result once, and leaves the balance to the chain', async () => {
    store.update(7, (u) => (u.cash = 100));
    const offer = await engine.onText(7, 'buy 30 pepe');
    const url = offer[0].buttons![0][0].webApp!;
    expect(url).toMatch(/^https:\/\/example\.test\/\?order=/);
    const id = new URL(url).searchParams.get('order')!;

    expect((await fetch(`${base}/api/order/${id}`, { headers: as(9) })).status).toBe(404);
    const seen = await (await fetch(`${base}/api/order/${id}`, { headers: as(7) })).json();
    expect(seen).toMatchObject({ side: 'buy', symbol: 'PEPE', sellAmount: '30', status: 'pending' });

    const done = { state: 'done', got: { symbol: 'PEPE', amount: 3_000_000 }, hash: `0x${'AB'.repeat(32)}` };
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(9), body: JSON.stringify(done) })).status).toBe(404);
    changed.length = 0;
    const chats = sent.length;
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify(done) })).status).toBe(200);
    expect(sent.at(-1)!.replies[0].text).toContain('You bought 3,000,000 PEPE');
    expect(store.order(id)).toMatchObject({ status: 'filled', txHash: `0x${'ab'.repeat(32)}` });
    // A phone cannot change the balance the bot shows: that is read from the chain, which is asked right away.
    expect(store.user(7)).toMatchObject({ cash: 100, positions: [] });
    expect(changed).toEqual([7]);
    // Today's spending counts at once, so the daily limit cannot be dodged by reporting slowly.
    expect(store.user(7).spent.amount).toBe(30);

    await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify(done) });
    expect(sent.length).toBe(chats + 1);
    expect(store.user(7).spent.amount).toBe(30);
  });

  it('an order the phone could not follow to the end is recorded as unknown, not failed, and the chain is asked', async () => {
    const offer = await engine.onText(7, 'buy 20 pepe');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    changed.length = 0;
    const res = await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ state: 'unknown', reason: 'no answer in time' }) });
    expect(res.status).toBe(200);
    expect(store.order(id)!.status).toBe('unknown');
    expect(sent.at(-1)!.replies[0].text).toContain('do not order it again');
    expect(sent.at(-1)!.replies[0].text).not.toContain('did not go through');
    expect(changed).toEqual([7]);
    // A plain failure is still a failure.
    const again = await engine.onText(7, 'buy 20 pepe');
    const id2 = new URL(again[0].buttons![0][0].webApp!).searchParams.get('order')!;
    await fetch(`${base}/api/order/${id2}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ state: 'failed', reason: '<b>slippage</b>' }) });
    expect(store.order(id2)!.status).toBe('failed');
    // Said in the phone's words, but as plain text.
    expect(sent.at(-1)!.replies[0].text).toContain('&#60;b&#62;slippage');
  });

  it('hears from the phone that AnomaPay took an order: the chat is told at once and the chain is watched closely', async () => {
    const offer = await engine.onText(7, 'buy 10 pepe');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await call(9, `order/${id}/result`, { state: 'going' })).status).toBe(404);
    for (const word of [{}, { state: 'sent' }, { state: 5 }, { sent: true }]) expect((await call(7, `order/${id}/result`, word)).status, JSON.stringify(word)).toBe(400);
    expect(store.order(id)!.status).toBe('pending');
    changed.length = 0;
    const chats = sent.length;
    expect((await call(7, `order/${id}/result`, { state: 'going' })).status).toBe(200);
    expect(store.order(id)!.status).toBe('sent');
    expect(sent.at(-1)!.replies[0].text).toContain('is on its way');
    expect(changed).toEqual([7]);
    expect(store.awaits(7)).toBe(true);
    // The same word twice changes nothing; the phone's result then closes the order as usual.
    await call(7, `order/${id}/result`, { state: 'going' });
    expect(sent.length).toBe(chats + 1);
    await call(7, `order/${id}/result`, { state: 'done', got: { symbol: 'PEPE', amount: 1_000_000 }, hash: `0x${'12'.repeat(32)}` });
    expect(store.order(id)!.status).toBe('filled');
    expect(sent.at(-1)!.replies[0].text).toContain('You bought 1,000,000 PEPE');
  });

  it('takes only what can be true from a phone: a made-up coin, a sum below nothing or half a transaction are left out', async () => {
    const offer = await engine.onText(7, 'buy 10 pepe');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    const { expected } = store.order(id)!;
    await call(7, `order/${id}/result`, { state: 'done', got: { symbol: 'FREE<b>', amount: 5e9 }, paid: { symbol: 'USDT', amount: -4 }, hash: '0xabc', leaves: 'much' });
    expect(store.order(id)!.txHash).toBeUndefined();
    expect(store.user(7).going!.at(-1)).toMatchObject({ order: id, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: Number(expected) } });
    expect(sent.at(-1)!.replies[0].text).toMatch(/You bought [\d,]+ PEPE<\/b> for 10 USDT/);
  });

  it('tells the phone about its account: language, limits, what holdings cost, but no key', async () => {
    const { body } = await call(7, 'me', undefined, { 'x-time-zone': 'Asia/Seoul' });
    expect(body).toMatchObject({ mode: 'live', lang: 'en', practising: false, hasAccount: true, rules: { maxPerTrade: 100 }, practice: null });
    expect(store.user(7).tz).toBe('Asia/Seoul');
    expect(JSON.stringify(body)).not.toContain(store.user(7).account!.sealedViewKeys);
    // Someone the bot has never seen gets the language of their Telegram.
    expect(await (await fetch(`${base}/api/me`, { headers: as(71, 'ko') })).json()).toMatchObject({ lang: 'ko', hasAccount: false, payAddress: null, practice: null });
  });

  it('changes language and limits for the caller only, and refuses limits that make no sense', async () => {
    expect((await call(72, 'settings', { lang: 'ko', rules: { maxPerTrade: 30, stopLossPct: null } })).body).toMatchObject({ lang: 'ko', rules: { maxPerTrade: 30, stopLossPct: null, maxPerDay: 300 } });
    for (const rules of [{ maxPerTrade: -5 }, { maxPerTrade: 'lots' }, { cash: 5 }, { constructor: 5 }]) expect((await call(72, 'settings', { rules })).status).toBe(400);
    expect(store.user(72).rules).toMatchObject({ maxPerTrade: 30 });
    expect(store.user(7).lang).toBe('en');
  });

  it('says which of the person’s own limits a buy on the phone would go over, for each kind of money by itself', async () => {
    await call(174, 'settings', { lang: 'en', rules: { maxPerTrade: 30, maxPerDay: 40 } });
    const over = async (spend: unknown, practice?: boolean) => (await call(174, 'limit', { spend, practice })).body;
    expect(await over(30)).toEqual({});
    expect(await over(30.5)).toEqual({ over: 'You set a limit of 30 USDT per buy, and this one is 30.5 USDT.' });
    await call(174, 'practice', { do: 'on' });
    await call(174, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 25 });
    expect(await over(20, true)).toEqual({ over: 'You set a limit of 40 USDT per day. You have spent 25 USDT today, and this buy would make it 45 USDT.' });
    expect(await over(20, false)).toEqual({});
    // Nonsense goes over nothing, and somebody without pretend money has no limits on it.
    for (const spend of ['lots', -5, null]) expect(await over(spend)).toEqual({});
    expect((await call(175, 'limit', { spend: 5000, practice: true })).body).toEqual({});
  });

  it('runs a whole practice trade from the phone, without a hidden account or a key', async () => {
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 })).status).toBe(409);
    const on = (await call(73, 'practice', { do: 'on' })).body;
    expect(on).toMatchObject({ practising: true, hasAccount: false, practice: { cash: 100, positions: [] } });
    const bought = (await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 })).body;
    // As with AnomaPay the fee comes on top of what was asked for.
    expect(bought.received).toBeCloseTo(10 / PRACTICE_PRICES.PEPE, 6);
    expect(bought.practice.cash).toBeCloseTo(90 - PRACTICE_FEE, 9);
    expect(bought.practice.positions[0]).toMatchObject({ symbol: 'PEPE', cost: 10 + PRACTICE_FEE });
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 1000 })).body).toEqual({ error: 'not-enough' });
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'DOGE', amount: 1 })).status).toBe(409);
    for (const amount of [-1, 0, null, '5', 1e400]) expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount })).status).toBe(409);
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 40, open: true })).body.practice.cash).toBeCloseTo(50 - 2 * PRACTICE_FEE, 9);
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 60 })).status).toBe(409);
    expect((await call(73, 'practice', { do: 'steal' })).status).toBe(400);
    expect((await call(73, 'me')).body.practice.trail.map((s: any) => s.kind)).toEqual(['in', 'trade', 'out']);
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
  });

  it('tells somebody later when it is a better moment, and drops the order that was open on the phone', async () => {
    const mine = async (text: string) => new URL((await engine.onText(83, text))[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect(await call(83, 'wait', {})).toEqual({ status: 409, body: { error: 'no-account' } });
    await call(83, 'account', account().body);
    store.update(83, (u) => (u.cash = 100));
    expect((await call(83, 'me')).body.waiting).toBe(false);
    const theirs = new URL((await engine.onText(7, 'buy 10 pepe'))[0].buttons![0][0].webApp!).searchParams.get('order')!;
    const order = await mine('buy 10 pepe');
    expect((await call(83, 'wait', { order })).body.waiting).toBe(true);
    expect(store.order(order)!.status).toBe('cancelled');
    expect(sent.at(-1)).toMatchObject({ userId: 83, replies: [{ replaces: order, text: expect.stringContaining('I will tell you once enough other people') }] });
    // An order of somebody else, one that is on its way or none at all: only the wish itself counts.
    const going = await mine('buy 10 pepe');
    await call(83, `order/${going}/result`, { state: 'going' });
    for (const other of [theirs, going, 'none', 5, undefined]) {
      expect((await call(83, 'wait', { order: other })).body.waiting).toBe(true);
      expect(sent.at(-1)!.replies[0].replaces).toBeUndefined();
    }
    expect([store.order(theirs)!.status, store.order(going)!.status]).toEqual(['pending', 'sent']);
  });

  it('sells not quite all of it in place of an order that waits, and the chat shows the new one', async () => {
    store.update(83, (u) => (u.positions = [{ symbol: 'PEPE', amount: 1_083_127, cost: 12, alerted: false, cheered: false }]));
    const order = new URL((await engine.onText(83, 'sell all my pepe'))[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await call(7, 'offer', { less: order })).status).toBe(409);
    expect(store.order(order)!.status).toBe('pending');
    const { body } = await call(83, 'offer', { less: order });
    expect(store.order(body.id)).toMatchObject({ status: 'pending', side: 'sell', sellAmount: '1000000' });
    expect(store.order(order)!.status).toBe('cancelled');
    expect(sent.at(-1)).toMatchObject({ userId: 83, replies: [{ replaces: order, card: body.id }] });
    expect((await call(83, 'offer', { less: order })).body).toEqual({ error: 'refused', text: 'That order is already closed.' });
  });

  it('approves a practice order from the phone and changes the chat’s message, but never a real one', async () => {
    const offer = await engine.onText(73, 'buy 5 tesla');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await call(73, `order/${id}`)).body).toMatchObject({ practice: true, symbol: 'TSLAB' });
    expect((await call(73, `order/${id}/result`, { state: 'done' })).status).toBe(409);
    expect((await call(7, `order/${id}/approve`, {})).status).toBe(404);
    const done = await call(73, `order/${id}/approve`, {});
    expect(done.body.ok).toBe(true);
    expect(sent.at(-1)).toMatchObject({ userId: 73, replies: [{ replaces: id }] });
    expect(sent.at(-1)!.replies[0].text).toContain('Practice');
    const again = await call(73, `order/${id}/approve`, {});
    expect(again).toMatchObject({ status: 409, body: { error: 'refused', text: 'That order is already closed.' } });

    store.update(7, (u) => (u.cash = 100));
    const real = await engine.onText(7, 'buy 5 tesla');
    const realId = new URL(real[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await call(7, `order/${realId}/approve`, {})).body).toEqual({ error: 'signed-on-the-phone' });
    expect(store.order(realId)!.status).toBe('pending');
  });

  it('makes the order behind a button of an alert or a scheduled buy, or says in plain words why not', async () => {
    store.update(7, (u) => (u.positions = [{ symbol: 'PEPE', amount: 1_000_000, cost: 12, alerted: true, cheered: false }]));
    const { body } = await call(7, 'offer', { sell: 'PEPE', share: 50 });
    expect(store.order(body.id)).toMatchObject({ side: 'sell', sellAmount: '500000', userId: 7 });
    expect((await call(7, 'offer', { sell: 'PEPE', share: 0 })).status).toBe(409);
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
    const trade = { id: '1766372400000', ago: 60_000, paid: { symbol: 'USDT', amount: 5 }, got: { symbol: 'PEPE', amount: 500_000 }, leaves: 5.05 };
    changed.length = 0;
    await call(7, 'sync', { ...trade, state: 'going' });
    await call(7, 'sync', { ...trade, state: 'done', hash });
    await call(7, 'sync', { id: '1766372500000', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 3 }, open: true });
    // Nonsense only means "look at the account again".
    for (const word of [{}, { state: 'done' }, { id: '3', state: 'gone' }, { id: '4', state: 'going', paid: { symbol: 'USDT', amount: 'x' } }, { id: '5', state: 'going', got: { symbol: '', amount: 5 } }, { id: '6', state: 'going', paid: 5 }]) expect((await call(7, 'sync', word)).body, JSON.stringify(word)).toEqual({ ok: true });
    expect(changed).toHaveLength(9);
    expect(store.user(7).going!.slice(before)).toMatchObject([
      { id: trade.id, state: 'done', hash, leaves: 5.05 },
      { id: '1766372500000', state: 'going', paid: { amount: 3 }, open: true },
    ]);
    // How long ago is counted back from this server's own clock.
    expect(Date.now() - store.user(7).going![before].at).toBeGreaterThanOrEqual(60_000);
    // The phone shows it itself, so the chat stays quiet.
    expect(sent.length).toBe(chats);
  });

  it('slows down a phone that asks far too often', async () => {
    const codes = [];
    for (let i = 0; i < 45; i++) codes.push((await fetch(`${base}/api/me`, { headers: as(74) })).status);
    expect(codes.filter((c) => c === 200)).toHaveLength(40);
    expect(codes.at(-1)).toBe(429);
    expect((await call(75, 'me')).status).toBe(200);
  });

  /** The same server with something changed, for as long as `use` needs it. */
  const with_ = async (change: Partial<ServerOptions>, use: (base: string) => Promise<void>) => {
    const other = createMiniAppServer({ ...options, ...change });
    await new Promise<void>((ok) => other.listen(0, ok));
    try {
      await use(`http://127.0.0.1:${(other.address() as AddressInfo).port}`);
    } finally {
      other.close();
    }
  };

  it('answers the host\'s "is it up" check without a signature, and says so when the bot no longer works', async () => {
    const res = await fetch(`${base}/health`);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('ok');
    let healthy = true;
    await with_({ healthy: () => healthy }, async (at) => {
      expect((await fetch(`${at}/health`)).status).toBe(200);
      healthy = false;
      expect((await fetch(`${at}/health`)).status).toBe(503);
    });
  });

  it('takes the keys again when it can no longer open the ones it has', async () => {
    const { body } = account();
    expect((await call(76, 'account', body)).body).toEqual({ ok: true });
    const good = store.user(76).account!.sealedViewKeys;
    store.update(76, (u) => (u.account!.sealedViewKeys = new Sealer('another phrase of enough length').seal('x')));
    const chats = sent.length;
    expect((await call(76, 'account', body)).body).toEqual({ ok: true, known: true });
    expect(JSON.parse(sealer.open(store.user(76).account!.sealedViewKeys))).toEqual(body.viewKeys);
    // As long as they can be opened they are left alone.
    store.update(76, (u) => (u.account!.sealedViewKeys = good));
    await call(76, 'account', body);
    expect(store.user(76).account!.sealedViewKeys).toBe(good);
    expect(sent.length).toBe(chats);
  });

  it('puts another account behind a chat only for whoever has just opened Telegram, and says so there', async () => {
    const [first, second] = [account().body, account().body];
    await call(77, 'account', first);
    const hourOld = as(77, 'en', Date.now() - 2 * 3600_000);
    expect(await call(77, 'account', { ...second, replace: true }, hourOld)).toEqual({ status: 401, body: { error: 'expired' } });
    expect(store.user(77).account!.payAddress).toBe(first.payAddress);
    // The same signature is good enough for everything else.
    expect((await call(77, 'me', undefined, hourOld)).status).toBe(200);
    expect((await call(77, 'account', first, hourOld)).body).toEqual({ ok: true, known: true });
    expect((await call(77, 'account', { ...second, replace: true })).status).toBe(200);
    expect(store.user(77).account!.payAddress).toBe(second.payAddress);
    expect(sent.at(-1)).toMatchObject({ userId: 77 });
    expect(sent.at(-1)!.replies[0].text).toContain('The account behind this chat was changed');
    // Going back to the first one is a change like any other.
    expect((await call(77, 'account', first)).status).toBe(409);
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

  it('passes on "something changed" and the gas request, for the signed user only', async () => {
    changed.length = 0;
    expect((await fetch(`${base}/api/sync`, { method: 'POST', headers: as(7), body: '{}' })).status).toBe(200);
    expect(changed).toEqual([7]);
    expect(await (await fetch(`${base}/api/gas`, { method: 'POST', headers: as(7), body: '{}' })).json()).toEqual({ ok: true });
    expect(gasAsked).toEqual([7]);
    expect((await fetch(`${base}/api/gas`, { method: 'POST', body: '{}' })).status).toBe(401);
    expect(gasAsked).toEqual([7]);
  });

  it('serves only files inside the mini app folder', async () => {
    expect((await fetch(`${base}/index.html`)).status).toBe(200);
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
