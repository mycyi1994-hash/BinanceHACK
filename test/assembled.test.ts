// All parts of the bot put together the way main.ts does it, in this very process: with a Telegram played
// by a small server on this machine, and a price list that the test decides.
import { mkdtempSync, rmSync } from 'node:fs';
import { type Server, createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { assemble } from '../src/bot/assemble.js';
import { readSettings } from '../src/bot/settings.js';
import { Sealer, Store } from '../src/bot/store.js';
import { SNAPSHOT, chainOf, findToken } from '../src/core/config.js';

const OPERATOR = 99;
const pepe = findToken(chainOf(SNAPSHOT), 'PEPE')!;
let folder: string;
let telegram: Server;
/** `down`: the line breaks. Otherwise what was said to whom stands in `sent`. */
const world = { down: false, tried: 0, sent: [] as Array<{ to: number; text: string }>, price: 0.0000025 };
let stop: () => void;

beforeEach(async () => {
  folder = mkdtempSync(join(tmpdir(), 'assembled-'));
  Object.assign(world, { down: false, tried: 0, sent: [], price: 0.0000025 });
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
  // What the bot does every half minute comes twenty times a second, and the half minute in which it leaves a chat alone
  // after a message did not get there is over in a quarter of a second.
  const every = setInterval;
  const [clock, began] = [performance.now.bind(performance), performance.now()];
  vi.spyOn(performance, 'now').mockImplementation(() => began + (clock() - began) * 100);
  vi.stubGlobal('setInterval', (job: () => void, ms: number) => every(job, ms === 30_000 ? 50 : ms));
  vi.stubGlobal('fetch', async (to: string) => {
    if (!String(to).includes('dexscreener')) throw new Error('no way out');
    return new Response(JSON.stringify([{ chainId: 'bsc', pairAddress: `0x${'1'.repeat(40)}`, baseToken: { address: pepe.address, symbol: 'PEPE' }, priceUsd: String(world.price), priceChange: { h1: 1, h24: 2 }, liquidity: { usd: 1e6 } }]));
  });
  for (const say of ['log', 'warn', 'error'] as const) vi.spyOn(console, say).mockImplementation(() => undefined);
});
afterEach(async () => {
  stop();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  telegram.closeAllConnections();
  await new Promise((ok) => telegram.close(ok));
  rmSync(folder, { recursive: true, force: true });
});

function bot() {
  const settings = readSettings({ BOT_TOKEN: '123456:played', DATA_FILE: join(folder, 'store.json'), OPERATOR_CHAT_ID: String(OPERATOR), TELEGRAM_API_ROOT: `http://127.0.0.1:${(telegram.address() as AddressInfo).port}` });
  const store = new Store(settings.dataFile);
  const parts = assemble(settings, { store, sealer: new Sealer(), inBuild: (path) => join(folder, path) });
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
});
