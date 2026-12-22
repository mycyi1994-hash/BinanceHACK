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
  const server = createMiniAppServer({ engine, store, botToken: BOT_TOKEN, mode: 'live', staticDir: new URL('../miniapp', import.meta.url).pathname, send: async (userId, replies) => void sent.push({ userId, replies }) });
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

  it('never replaces an existing account, and rejects malformed ones', async () => {
    const again = await fetch(`${base}/api/account`, { method: 'POST', headers: as(7), body: JSON.stringify(account().body) });
    expect(again.status).toBe(409);
    const bad = account().body;
    bad.payAddress = bad.payAddress.slice(0, -1) + (bad.payAddress.endsWith('1') ? '2' : '1');
    expect((await fetch(`${base}/api/account`, { method: 'POST', headers: as(8), body: JSON.stringify(bad) })).status).toBe(400);
    expect(store.user(8).account).toBeUndefined();
  });

  it('shows an order only to its owner, and books the phone\'s result once', async () => {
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
    expect((await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify(done) })).status).toBe(200);
    expect(store.user(7).cash).toBe(70);
    expect(sent.at(-1)!.replies[0].text).toContain('샀습니다');
    await fetch(`${base}/api/order/${id}/result`, { method: 'POST', headers: as(7), body: JSON.stringify(done) });
    expect(store.user(7).cash).toBe(70);
    expect(store.user(7).positions[0].amount).toBe(3_000_000);
  });

  it('serves only files inside the mini app folder', async () => {
    expect((await fetch(`${base}/index.html`)).status).toBe(200);
    expect((await fetch(`${base}/..%2Fpackage.json`)).status).toBe(404);
    expect((await fetch(`${base}/%2e%2e/package.json`)).status).toBe(404);
  });
});
