// The bot as a host starts and stops it: its own process, its settings, its data file, and a
// Telegram played by a small server on this machine.
import { type ChildProcess, spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { type Server, createServer } from 'node:http';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { Sealer, Store } from '../src/bot/store.js';
import { signInitData } from '../src/core/telegram-auth.js';

const TOKEN = '123456:played';
const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const TSX = pathToFileURL(createRequire(import.meta.url).resolve('tsx')).href;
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
  const run = spawn(process.execPath, ['--import', TSX, here('../src/bot/main.ts')], { cwd: folder, env, stdio: ['ignore', 'pipe', 'pipe'] });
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
    ['a key for the data that is too easy', { BOT_TOKEN: TOKEN, DATA_KEY: 'short' }, /DATA_KEY must be 32 random bytes in base64, or any phrase of 20 characters or more/],
    ['a gas helper with half a key, which is not repeated', { BOT_TOKEN: TOKEN, GAS_FUNDER_KEY: '0x12ab34cd' }, /^GAS_FUNDER_KEY is not a private key(?![^]*12ab34cd)/],
  ])('%s', async (_, settings, said) => {
    const bot = start(settings as unknown as Record<string, string>);
    expect(await bot.over).toBe(1);
    expect(bot.out).toMatch(said);
    // One sentence, and no page of program code.
    expect(bot.out.trim().split('\n')).toHaveLength(1);
    expect(calls).toEqual([]);
  });

  it('another DATA_KEY than the file was saved with: it stays as it is', async () => {
    const file = join(folder, 'store.json');
    new Store(file, new Sealer('the phrase that was used at first'));
    const saved = readFileSync(file, 'utf8');
    const bot = start({ BOT_TOKEN: TOKEN, DATA_KEY: 'another phrase, just as long' });
    expect(await bot.over).toBe(1);
    expect(bot.out).toMatch(/DATA_KEY does not open what is kept in .* Use the key it was saved with/);
    expect(readFileSync(file, 'utf8')).toBe(saved);
  });
});

/** The start script of the image. It only has something to do as root, as in a container. */
describe.runIf(process.getuid?.() === 0 && existsSync('/usr/bin/setpriv'))('the image’s start script', () => {
  const go = (file: string) => spawnSync('sh', [here('../scripts/docker-start.sh'), 'id', '-un'], { env: { PATH: process.env.PATH, RUN_AS: 'nobody', DATA_FILE: file }, encoding: 'utf8' });

  it('hands the bot its folder and its files, nothing else, and gives up being root', () => {
    chmodSync(folder, 0o755);
    const [mine, foreign] = [join(folder, 'data', 'store.json'), join(folder, 'data', 'foreign')];
    expect(go(mine).stdout).toBe('nobody\n');
    for (const f of [mine, `${mine}.bak`, foreign]) writeFileSync(f, 'x');
    expect(go(mine).stdout).toBe('nobody\n');
    const nobody = statSync(join(folder, 'data')).uid;
    expect(nobody).not.toBe(0);
    expect([mine, `${mine}.bak`, foreign].map((f) => statSync(f).uid)).toEqual([nobody, nobody, 0]);
  });

  it('does not give away a folder that others use too', () => {
    const before = statSync('/').uid;
    for (const file of ['/store.json', '/tmp/store.json', '/usr/../etc/store.json']) {
      const run = go(file);
      expect([run.status, run.stdout]).toEqual([1, '']);
      expect(run.stderr).toMatch(/has to lie in a folder of its own/);
    }
    expect(statSync('/').uid).toBe(before);
  });
});

describe('a day in its life', { timeout: 30_000 }, () => {
  it('starts, says that it is well, answers chat and phone, and stops when the host asks, with everything written down', async () => {
    // Settings left empty count as not set, and a key may come without 0x in front.
    const bot = start({ BOT_TOKEN: ` ${TOKEN} `, MODE: '', DATA_FILE: '', DATA_KEY: 'a phrase of twenty characters', MINIAPP_URL: 'https://bot.example/', GAS_FUNDER_KEY: '11'.repeat(32), OPERATOR_CHAT_ID: '' });
    expect(await until(() => /mini app server on :\d+/.test(bot.out)), bot.out).toBe(true);
    const at = `http://127.0.0.1:${/mini app server on :(\d+)/.exec(bot.out)![1]}`;
    expect((await fetch(`${at}/health`)).status).toBe(200);
    waiting.push({ update_id: 1, message: { message_id: 1, date: 0, chat: { id: 42, type: 'private' }, from: { id: 42, is_bot: false, first_name: 'M', language_code: 'ko' }, text: '/start', entities: [{ type: 'bot_command', offset: 0, length: 6 }] } });
    expect(await until(() => calls.some((c) => c.method === 'sendMessage' && String(c.body.chat_id) === '42')), bot.out).toBe(true);
    // The phone of the same person is known by Telegram's signature.
    const me = await fetch(`${at}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 42, language_code: 'en' }, TOKEN) } });
    expect(await me.json()).toMatchObject({ mode: 'practice', lang: 'ko', hasAccount: false });
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
    const file = join(folder, 'data', 'store.json');
    expect(readFileSync(file, 'utf8')).not.toContain('42"');
    expect(new Store(file, new Sealer('a phrase of twenty characters')).users().map((u) => [u.id, u.lang])).toEqual([[42, 'ko']]);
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
