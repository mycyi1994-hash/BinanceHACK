import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { createMiniAppServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PracticePrices } from '../src/core/prices.js';
import { initSdkNode } from '../src/core/sdk-node.js';
import { signInitData } from '../src/core/telegram-auth.js';

const BOT_TOKEN = '123456:TEST-TOKEN';

describe('mini app server', () => {
  const store = new Store();
  const sealer = new Sealer();
  const sent: Array<{ userId: number; replies: Reply[] }> = [];
  const engine = new Engine({ store, sealer, chain: chainOf(SNAPSHOT), prices: new PracticePrices(), mode: 'live', miniAppUrl: 'https://example.test' });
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
  });
  let base = '';
  const as = (userId: number) => ({ 'x-telegram-init-data': signInitData({ id: userId }, BOT_TOKEN), 'content-type': 'application/json' });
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
    expect(sent.at(-1)!.replies[0].text).toContain('계좌가 만들어졌습니다');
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
    const offer = await engine.onText(7, '페페 30달러어치 사');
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
    expect(sent.at(-1)!.replies[0].text).toContain('샀습니다');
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
    const offer = await engine.onText(7, '페페 20달러어치 사');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    changed.length = 0;
    const res = await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ ok: false, pending: true, error: 'no answer in time' }) });
    expect(res.status).toBe(200);
    expect(store.order(id)!.status).toBe('unknown');
    expect(sent.at(-1)!.replies[0].text).toContain('다시 주문하지 마세요');
    expect(sent.at(-1)!.replies[0].text).not.toContain('실패');
    expect(changed).toEqual([7]);
    // A plain failure is still a failure.
    const again = await engine.onText(7, '페페 20달러어치 사');
    const id2 = new URL(again[0].buttons![0][0].webApp!).searchParams.get('order')!;
    await fetch(`${base}/api/order/${id2}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ ok: false, error: 'slippage' }) });
    expect(store.order(id2)!.status).toBe('failed');
  });

  it('hears from the phone that AnomaPay took an order: the chat is told at once and the chain is watched closely', async () => {
    const offer = await engine.onText(7, '페페 10달러어치 사');
    const id = new URL(offer[0].buttons![0][0].webApp!).searchParams.get('order')!;
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(9), body: JSON.stringify({ sent: true }) })).status).toBe(404);
    expect(store.order(id)!.status).toBe('pending');
    changed.length = 0;
    awaited.length = 0;
    const chats = sent.length;
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ sent: true }) })).status).toBe(200);
    expect(store.order(id)!.status).toBe('sent');
    expect(sent.at(-1)!.replies[0].text).toContain('AnomaPay로 보냈습니다');
    expect(awaited).toEqual([7]);
    // The same word twice changes nothing; the phone's result then closes the order as usual.
    await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ sent: true }) });
    expect(sent.length).toBe(chats + 1);
    await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify({ ok: true, received: 1_000_000, txHash: `0x${'12'.repeat(32)}` }) });
    expect(store.order(id)!.status).toBe('filled');
    expect(sent.at(-1)!.replies[0].text).toContain('샀습니다');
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
