// The whole program as a host runs it, from start to stop: src/bot/main.ts in a process of its own,
// with a stand-in for Telegram next to it.
import { type ChildProcess, spawn } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { Sealer, Store } from '../src/bot/store.js';
import { signInitData } from '../src/core/telegram-auth.js';

const TOKEN = '123456:TEST';
const root = new URL('..', import.meta.url);
const dir = mkdtempSync(join(tmpdir(), 'anomaeasy-whole-'));
const running: ChildProcess[] = [];

/** Telegram as far as the bot can tell: it takes calls, and hands out what people wrote. */
const calls: Array<{ method: string; body: any }> = [];
const waiting: unknown[] = [];
let refusals = 1;
const telegram = createServer((req, res) => {
  let raw = '';
  req.on('data', (d) => (raw += d));
  req.on('end', () => {
    const method = req.url!.split('/').at(-1)!;
    const body = raw ? JSON.parse(raw) : {};
    calls.push({ method, body });
    const answer = (result: unknown) => res.setHeader('content-type', 'application/json').end(JSON.stringify({ ok: true, result }));
    if (method === 'getMe') return answer({ id: 99, is_bot: true, first_name: 'bot', username: 'test_bot' });
    if (method === 'sendMessage') return answer({ message_id: calls.length, date: 0, chat: { id: body.chat_id, type: 'private' } });
    if (method !== 'getUpdates') return answer(true);
    // At first the old copy of the bot is still listening, as in every new release on a host.
    if (refusals-- > 0) return void res.writeHead(409, { 'content-type': 'application/json' }).end(JSON.stringify({ ok: false, error_code: 409, description: 'Conflict: terminated by other getUpdates request' }));
    setTimeout(() => answer(waiting.splice(0)), 50);
  });
});
let api = '';
beforeAll(async () => {
  await new Promise<void>((ok) => telegram.listen(0, '127.0.0.1', ok));
  api = `http://127.0.0.1:${(telegram.address() as AddressInfo).port}`;
});
afterAll(() => {
  for (const p of running) p.kill('SIGKILL');
  telegram.close();
  telegram.closeAllConnections();
  rmSync(dir, { recursive: true, force: true });
});

function start(extra: Record<string, string>) {
  const p = spawn(process.execPath, ['--import', 'tsx', 'src/bot/main.ts'], { cwd: root, env: { PATH: process.env.PATH, HOME: dir, NODE_NO_WARNINGS: '1', BOT_TOKEN: TOKEN, TELEGRAM_API_ROOT: api, PORT: '0', ...extra } });
  running.push(p);
  let log = '';
  for (const out of [p.stdout, p.stderr]) out.on('data', (d) => (log += d));
  return { p, log: () => log, end: new Promise<number | null>((ok) => p.on('exit', ok)) };
}

describe('the program from start to stop', () => {
  it('waits for the old copy to go, answers people, and writes everything down when it is told to stop', async () => {
    const file = join(dir, 'store.json');
    const bot = start({ DATA_FILE: file, MINIAPP_URL: 'https://bot.example/' });
    const at = await vi.waitFor(() => /mini app server on :(\d+)/.exec(bot.log())![1], { timeout: 20_000, interval: 50 });
    expect(await (await fetch(`http://127.0.0.1:${at}/health`)).text()).toBe('ok');

    waiting.push({ update_id: 1, message: { message_id: 1, date: 0, text: '/start', from: { id: 5, is_bot: false, first_name: 'U', language_code: 'ko' }, chat: { id: 5, type: 'private', first_name: 'U' }, entities: [{ type: 'bot_command', offset: 0, length: 6 }] } });
    const answered = await vi.waitFor(() => calls.find((c) => c.method === 'sendMessage') ?? expect.unreachable(bot.log()), { timeout: 20_000, interval: 50 });
    expect(answered.body).toMatchObject({ chat_id: 5, text: expect.stringMatching(/[가-힣]/) });
    expect(bot.log()).toContain('Another copy of this bot is still running');
    // The phone of the same person is known by Telegram's signature.
    const me = await fetch(`http://127.0.0.1:${at}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 5, language_code: 'ko' }, TOKEN) } });
    expect(await me.json()).toMatchObject({ mode: 'practice', lang: 'ko', hasAccount: false });

    bot.p.kill('SIGTERM');
    expect(await bot.end, bot.log()).toBe(0);
    expect(JSON.parse(readFileSync(file, 'utf8')).users['5'].lang).toBe('ko');
  }, 40_000);

  it('does not start with a key that opens none of the accounts it keeps', async () => {
    const file = join(dir, 'sealed.json');
    const store = new Store(file);
    store.update(5, (u) => (u.account = { payAddress: 'x', depositAddress: `0x${'a'.repeat(40)}`, sealedViewKeys: new Sealer('the key it was saved with').seal('{}'), createdAt: 0 }));
    store.flush();
    const bot = start({ DATA_FILE: file, MODE: 'live', MINIAPP_URL: 'https://bot.example', DATA_KEY: 'another key, just as long' });
    expect(await bot.end).toBe(1);
    expect(bot.log()).toContain('Use the key they were saved with');
  }, 40_000);
});
