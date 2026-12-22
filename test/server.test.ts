import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { Limiter } from '../src/bot/limiter.js';
import { createMiniAppServer } from '../src/bot/server.js';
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
  const crowd = { read: async () => ({ total: 11_659, day: 18, week: 280, at: Date.now() }), between: async () => 5 };
  const engine = new Engine({ store, sealer, chain: chainOf(SNAPSHOT), prices: new PracticePrices(), mode: 'live', miniAppUrl: 'https://example.test', crowd });
  const changed: number[] = [];
  const awaited: number[] = [];
  const gasAsked: number[] = [];
  const server = createMiniAppServer({
    engine,
    store,
    botToken: BOT_TOKEN,
    mode: 'live',
    staticDir: new URL('../miniapp', import.meta.url).pathname,
    send: async (userId, replies) => void (replies.length && sent.push({ userId, replies })),
    onChanged: (userId, awaiting) => void (changed.push(userId), awaiting && awaited.push(userId)),
    onGasAsked: async (userId) => {
      gasAsked.push(userId);
      return true;
    },
    limiter: new Limiter(40, 3_600_000),
  });
  let base = '';
  const as = (userId: number, language_code = 'en') => ({ 'x-telegram-init-data': signInitData({ id: userId, language_code }, BOT_TOKEN), 'content-type': 'application/json' });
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

    const done = { ok: true, received: 3_000_000, txHash: '0xabc' };
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(9), body: JSON.stringify(done) })).status).toBe(404);
    changed.length = 0;
    const chats = sent.length;
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify(done) })).status).toBe(200);
    expect(sent.at(-1)!.replies[0].text).toContain('You bought');
    expect(store.order(id)!.status).toBe('filled');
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
    const res = await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ ok: false, pending: true, error: 'no answer in time' }) });
    expect(res.status).toBe(200);
    expect(store.order(id)!.status).toBe('unknown');
    expect(sent.at(-1)!.replies[0].text).toContain('do not order it again');
    expect(sent.at(-1)!.replies[0].text).not.toContain('did not go through');
    expect(changed).toEqual([7]);
    // A plain failure is still a failure.
    const again = await engine.onText(7, 'buy 20 pepe');
    const id2 = new URL(again[0].buttons![0][0].webApp!).searchParams.get('order')!;
    await fetch(`${base}/api/order/${id2}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ ok: false, error: 'slippage' }) });
    expect(store.order(id2)!.status).toBe('failed');
  });

  it('hears from the phone that AnomaPay took an order: the chat is told at once and the chain is watched closely', async () => {
    const offer = await engine.onText(7, 'buy 10 pepe');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(9), body: JSON.stringify({ sent: true }) })).status).toBe(404);
    expect(store.order(id)!.status).toBe('pending');
    changed.length = 0;
    awaited.length = 0;
    const chats = sent.length;
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ sent: true }) })).status).toBe(200);
    expect(store.order(id)!.status).toBe('sent');
    expect(sent.at(-1)!.replies[0].text).toContain('is on its way');
    expect(awaited).toEqual([7]);
    // The same word twice changes nothing; the phone's result then closes the order as usual.
    await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ sent: true }) });
    expect(sent.length).toBe(chats + 1);
    await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ ok: true, received: 1_000_000, txHash: `0x${'12'.repeat(32)}` }) });
    expect(store.order(id)!.status).toBe('filled');
    expect(sent.at(-1)!.replies[0].text).toContain('You bought');
  });

  it('tells the phone about its account: language, limits, what holdings cost, but no key', async () => {
    const { body } = await call(7, 'me', undefined, { 'x-time-zone': 'Asia/Seoul' });
    expect(body).toMatchObject({ mode: 'live', lang: 'en', practising: false, hasAccount: true, rules: { maxPerTrade: 100 }, practice: null });
    expect(body.trail.length).toBeGreaterThan(0);
    expect(store.user(7).tz).toBe('Asia/Seoul');
    expect(JSON.stringify(body)).not.toContain(store.user(7).account!.sealedViewKeys);
    // Someone the bot has never seen gets the language of their Telegram.
    expect(await (await fetch(`${base}/api/me`, { headers: as(71, 'ko') })).json()).toMatchObject({ lang: 'ko', hasAccount: false, trail: [], practice: null });
  });

  it('changes language and limits for the caller only, and refuses limits that make no sense', async () => {
    expect((await call(72, 'settings', { lang: 'ko', rules: { maxPerTrade: 30, stopLossPct: null } })).body).toMatchObject({ lang: 'ko', rules: { maxPerTrade: 30, stopLossPct: null, maxPerDay: 300 } });
    for (const rules of [{ maxPerTrade: -5 }, { maxPerTrade: 'lots' }, { cash: 5 }, { constructor: 5 }]) expect((await call(72, 'settings', { rules })).status).toBe(400);
    expect(store.user(72).rules).toMatchObject({ maxPerTrade: 30 });
    expect(store.user(7).lang).toBe('en');
  });

  it('runs a whole practice trade from the phone, without a hidden account or a key', async () => {
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 })).status).toBe(409);
    const on = (await call(73, 'practice', { do: 'on' })).body;
    expect(on).toMatchObject({ practising: true, hasAccount: false, practice: { cash: 100, positions: [] } });
    const bought = (await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 })).body;
    expect(bought.received).toBeCloseTo((10 - PRACTICE_FEE) / PRACTICE_PRICES.PEPE, 6);
    expect(bought.practice).toMatchObject({ cash: 90, positions: [{ symbol: 'PEPE', cost: 10 }] });
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 1000 })).body).toEqual({ error: 'not-enough' });
    expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'DOGE', amount: 1 })).status).toBe(409);
    for (const amount of [-1, 0, null, '5', 1e400]) expect((await call(73, 'practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount })).status).toBe(409);
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 40, open: true })).body.practice.cash).toBe(50);
    expect((await call(73, 'practice', { do: 'send', symbol: 'USDT', amount: 60 })).status).toBe(409);
    expect((await call(73, 'practice', { do: 'steal' })).status).toBe(400);
    const eye = (await call(73, 'eye')).body;
    expect(eye).toMatchObject({ practice: true, crowd: { total: 11_659 }, verdict: { about: 'trade', hiding: { level: 'easy' } } });
    expect(eye.steps.map((s: any) => s.kind)).toEqual(['out', 'trade', 'in']);
  });

  it('approves a practice order from the phone and changes the chat’s message, but never a real one', async () => {
    const offer = await engine.onText(73, 'buy 5 tesla');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await call(73, `order/${id}`)).body).toMatchObject({ practice: true, symbol: 'TSLAB' });
    expect((await call(73, `order/${id}/result`, { ok: true, received: 1 })).status).toBe(409);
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
    expect(store.order(body.id)).toMatchObject({ side: 'sell', sellAmount: '500000', reason: 'stop', userId: 7 });
    expect((await call(7, 'offer', { sell: 'TSLAB' })).body).toEqual({ error: 'refused', text: 'You have no Tesla (TSLAB).' });
    expect((await call(7, 'offer', { plan: 'nope' })).status).toBe(409);
    await engine.onText(73, 'buy 5 bnb every day at 9');
    const plan = store.user(73).plans![0].id;
    expect(store.order((await call(73, 'offer', { plan, practice: true })).body.id)).toMatchObject({ practice: true, reason: 'plan', symbol: 'WBNB' });
    // Another person's plan means nothing to me.
    expect((await call(7, 'offer', { plan })).status).toBe(409);
  });

  it('writes down what a stranger can find of a trade or a payment made on the phone’s own screens', async () => {
    const hash = `0x${'ef'.repeat(32)}`;
    const before = store.user(7).trail!.length;
    await call(7, 'sync', { moved: true, trade: { paid: { symbol: 'USDT', amount: 5 }, got: { symbol: 'PEPE', amount: 500_000 }, hash } });
    await call(7, 'sync', { moved: true, out: { symbol: 'USDT', amount: 3 } });
    // Nonsense is ignored, not stored.
    await call(7, 'sync', { moved: true, out: { symbol: 'USDT', amount: 'x' }, trade: { paid: 5 } });
    expect(store.user(7).trail!.slice(before)).toMatchObject([{ kind: 'trade', hash }, { kind: 'out', paid: { amount: 3 } }]);
  });

  it('slows down a phone that asks far too often', async () => {
    const codes = [];
    for (let i = 0; i < 45; i++) codes.push((await fetch(`${base}/api/me`, { headers: as(74) })).status);
    expect(codes.filter((c) => c === 200)).toHaveLength(40);
    expect(codes.at(-1)).toBe(429);
    expect((await call(75, 'me')).status).toBe(200);
  });

  it('answers the host\'s "is it up" check without a signature', async () => {
    const res = await fetch(`${base}/health`);
    expect(res.status).toBe(200);
    expect(await res.text()).toBe('ok');
  });

  it('notes when the phone says it traded or sent money out, so arriving cash is not announced as a deposit', async () => {
    store.update(7, (u) => (u.movedAt = undefined));
    await fetch(`${base}/api/sync`, { method: 'POST', headers: as(7), body: '{}' });
    expect(store.user(7).movedAt).toBeUndefined();
    await fetch(`${base}/api/sync`, { method: 'POST', headers: as(7), body: JSON.stringify({ moved: true }) });
    expect(store.user(7).movedAt).toBeGreaterThan(0);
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
});
