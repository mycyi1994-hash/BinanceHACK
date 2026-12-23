// The bot as a host starts and stops it: its own process, its settings, its data file, and a
// Telegram played by a small server on this machine.
import { type ChildProcess, spawn } from 'node:child_process';
import { once } from 'node:events';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { type Server, createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Sealer } from '../src/bot/store.js';

const TOKEN = '123456:played';
let folder: string;
let telegram: Server;
/** What the bot asked of Telegram, in order. */
let calls: Array<{ method: string; body: any }>;
/** What people wrote and the bot has not fetched yet. */
let waiting: any[];
/** Refusals that come before the next answer to this method. */
let refusals: Record<string, Array<[status: number, description: string]>>;
let running: ChildProcess[];

beforeEach(async () => {
  folder = mkdtempSync(join(tmpdir(), 'start-'));
  [calls, waiting, refusals, running] = [[], [], {}, []];
  telegram = createServer(async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    const method = req.url!.split('/').at(-1)!;
    const body = text ? JSON.parse(text) : {};
    calls.push({ method, body });
    const say = (status: number, answer: object) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(answer));
    const no = refusals[method]?.shift();
    if (no) return say(no[0], { ok: false, error_code: no[0], description: no[1] });
    if (method === 'getMe') return say(200, { ok: true, result: { id: 1, is_bot: true, first_name: 'Played', username: 'played_bot' } });
    if (method === 'getUpdates') {
      // Telegram keeps the line open until there is something to tell, for as long as it is asked to.
      for (const end = Date.now() + (body.timeout ?? 0) * 1000; Date.now() < end && !waiting.length && !res.destroyed; ) await new Promise((ok) => setTimeout(ok, 25));
      return say(200, { ok: true, result: waiting.splice(0) });
    }
    if (method === 'sendMessage') return say(200, { ok: true, result: { message_id: calls.length, date: 0, chat: { id: body.chat_id, type: 'private' }, text: body.text } });
    return say(200, { ok: true, result: true });
  });
  await new Promise<void>((ok) => telegram.listen(0, '127.0.0.1', ok));
});
afterEach(async () => {
  for (const p of running) p.kill('SIGKILL');
  telegram.closeAllConnections();
  await new Promise((ok) => telegram.close(ok));
  rmSync(folder, { recursive: true, force: true });
});

const until = async (is: () => unknown, ms = 15_000) => {
  for (const end = Date.now() + ms; Date.now() < end; await new Promise((ok) => setTimeout(ok, 25))) if (await is()) return true;
  return false;
};

/** Starts the bot with these settings and nothing of this machine's own. */
function start(settings: Record<string, string>) {
  const env = { PATH: process.env.PATH!, PORT: '0', DATA_FILE: join(folder, 'store.json'), TELEGRAM_API_ROOT: `http://127.0.0.1:${(telegram.address() as AddressInfo).port}`, ...settings };
  const run = spawn(process.execPath, ['--import', 'tsx', 'src/bot/main.ts'], { env, stdio: ['ignore', 'pipe', 'pipe'] });
  running.push(run);
  const bot = { run, out: '', over: once(run, 'exit').then(([code]) => code as number | null) };
  for (const from of [run.stdout, run.stderr]) from.on('data', (x) => (bot.out += x));
  return bot;
}

describe('settings that cannot be right stop the start, with a word on what is missing', { timeout: 30_000 }, () => {
  it.each([
    ['no token', {}, /BOT_TOKEN is missing/],
    ['a slip in MODE', { BOT_TOKEN: TOKEN, MODE: 'pratice' }, /MODE is "pratice"/],
    ['real money without a key for the data', { BOT_TOKEN: TOKEN, MODE: 'live', MINIAPP_URL: 'https://bot.example' }, /Missing: DATA_KEY/],
    ['real money without a public address', { BOT_TOKEN: TOKEN, MODE: 'Live', DATA_KEY: 'a phrase of twenty characters and more' }, /Missing: MINIAPP_URL/],
  ])('%s', async (_, settings, said) => {
    const bot = start(settings as unknown as Record<string, string>);
    expect(await bot.over).toBe(1);
    expect(bot.out).toMatch(said);
    expect(calls).toEqual([]);
  });

  it('another DATA_KEY than the accounts were saved with: the file stays as it is', async () => {
    const file = join(folder, 'store.json');
    const sealedViewKeys = new Sealer('the phrase that was used at first').seal('{}');
    const saved = JSON.stringify({ users: { 7: { id: 7, account: { payAddress: 'x', depositAddress: '0x', sealedViewKeys, createdAt: 1 } } }, orders: {} });
    writeFileSync(file, saved);
    const bot = start({ BOT_TOKEN: TOKEN, DATA_KEY: 'another phrase, just as long' });
    expect(await bot.over).toBe(1);
    expect(bot.out).toMatch(/DATA_KEY does not open the accounts/);
    expect(readFileSync(file, 'utf8')).toBe(saved);
  });
});

describe('a day in its life', { timeout: 30_000 }, () => {
  it('starts, says that it is well, answers, and stops when the host asks, with everything written down', async () => {
    const bot = start({ BOT_TOKEN: TOKEN });
    expect(await until(() => /mini app server on :\d+/.test(bot.out)), bot.out).toBe(true);
    const port = /mini app server on :(\d+)/.exec(bot.out)![1];
    expect((await fetch(`http://127.0.0.1:${port}/health`)).status).toBe(200);
    waiting.push({ update_id: 1, message: { message_id: 1, date: 0, chat: { id: 42, type: 'private' }, from: { id: 42, is_bot: false, first_name: 'M', language_code: 'en' }, text: '/start', entities: [{ type: 'bot_command', offset: 0, length: 6 }] } });
    expect(await until(() => calls.some((c) => c.method === 'sendMessage' && String(c.body.chat_id) === '42')), bot.out).toBe(true);
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
    expect(Object.keys(JSON.parse(readFileSync(join(folder, 'store.json'), 'utf8')).users)).toEqual(['42']);
  });

  it('waits while an older copy of it is still running', async () => {
    refusals.getUpdates = [[409, 'Conflict: terminated by other getUpdates request']];
    const bot = start({ BOT_TOKEN: TOKEN });
    expect(await until(() => calls.filter((c) => c.method === 'getUpdates').length > 1), bot.out).toBe(true);
    expect(bot.out).toMatch(/Another copy of this bot is still running/);
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
  });

  it('a token that Telegram does not know ends it, and it says so', async () => {
    refusals.getMe = Array(9).fill([401, 'Unauthorized']);
    const bot = start({ BOT_TOKEN: TOKEN });
    expect(await bot.over).toBe(1);
    expect(bot.out).toMatch(/Telegram rejected BOT_TOKEN/);
  });

  it('can be stopped in order also while Telegram is out of reach', async () => {
    const bot = start({ BOT_TOKEN: TOKEN, TELEGRAM_API_ROOT: 'http://127.0.0.1:9' });
    expect(await until(() => /bot starting in practice mode/.test(bot.out)), bot.out).toBe(true);
    await new Promise((ok) => setTimeout(ok, 300));
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
    expect(existsSync(join(folder, 'store.json'))).toBe(true);
  });
});
