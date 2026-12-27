// The bot as a host starts and stops it: its own process, its settings, its data file, and a
// Telegram played by a small server on this machine.
import { TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { type ChildProcess, spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { chmodSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from 'node:fs';
import { type Server, createServer } from 'node:http';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { Hex } from 'viem';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { sealed, slipOf } from '../scripts/walk/seal.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { keyringFromSeed, newSeed, payAddressOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, cashToken, chainOf, toUnits } from '../src/core/config.js';
import { RECORD_NODES } from '../src/core/nodes.js';
import { signInitData } from './telegram-signs.js';

const TOKEN = '123456:played';
const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const TSX = pathToFileURL(createRequire(import.meta.url).resolve('tsx')).href;
/** What `npm run bot` tells Node to be silent about. */
const SILENT = (JSON.parse(readFileSync(here('../package.json'), 'utf8')) as { scripts: { bot: string } }).scripts.bot.match(/--disable-warning=\w+/g)!;
let folder: string;
let telegram: Server;
/** What the bot asked of Telegram, in order. */
let calls: Array<{ method: string; body: any }>;
/** What people wrote. Telegram hands it out again and again until the bot has confirmed it. */
let waiting: any[];
/** Refusals that come before the next answer to this method, or to this method for one chat: `sendMessage 42`. */
let refusals: Record<string, Array<[status: number, description: string]>>;
/** How long Telegram takes for a message. */
let slow: number;
const COUNTED = pathToFileURL(here('./counted.ts')).href;
let running: ChildProcess[];

beforeEach(async () => {
  folder = mkdtempSync(join(tmpdir(), 'start-'));
  [calls, waiting, refusals, running, slow] = [[], [], {}, [], 0];
  telegram = createServer(async (req, res) => {
    let text = '';
    for await (const chunk of req) text += chunk;
    const method = req.url!.split('/').at(-1)!;
    const body = text ? JSON.parse(text) : {};
    calls.push({ method, body });
    const say = (status: number, answer: object) => res.writeHead(status, { 'content-type': 'application/json' }).end(JSON.stringify(answer));
    const no = (refusals[`${method} ${body.chat_id}`] ?? refusals[method])?.shift();
    if (no) return say(no[0], { ok: false, error_code: no[0], description: no[1] });
    if (method === 'getMe') return say(200, { ok: true, result: { id: 1, is_bot: true, first_name: 'Played', username: 'played_bot' } });
    if (method === 'getUpdates') {
      const mine = waiting;
      while (mine[0]?.update_id < body.offset) mine.shift();
      // The line stays open until there is something to tell, for as long as it is asked to.
      for (const end = Date.now() + (body.timeout ?? 0) * 1000; Date.now() < end && !mine.length && !res.destroyed; ) await new Promise((ok) => setTimeout(ok, 25));
      return say(200, { ok: true, result: mine });
    }
    if (method === 'sendMessage') await new Promise((ok) => setTimeout(ok, slow));
    if (method === 'sendMessage') return say(200, { ok: true, result: { message_id: calls.length, date: Math.floor(Date.now() / 1000), chat: { id: body.chat_id, type: 'private' }, text: body.text } });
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

/** Somebody writes this to the bot. */
const write = (from: number, text: string, language_code = 'ko') =>
  waiting.push({ update_id: ++updates, message: { message_id: updates, date: 0, chat: { id: from, type: 'private' }, from: { id: from, is_bot: false, first_name: 'M', language_code }, text, ...(text.startsWith('/') && { entities: [{ type: 'bot_command', offset: 0, length: text.length }] }) } });
let updates = 0;
/** What was said to this person so far. */
const heard = (id: number): string[] => calls.filter((c) => c.method === 'sendMessage' && String(c.body.chat_id) === String(id)).map((c) => c.body.text);
const addressOf = async (bot: { out: string }) => {
  expect(await until(() => /web server on :\d+/.test(bot.out)), bot.out).toBe(true);
  return `http://127.0.0.1:${/web server on :(\d+)/.exec(bot.out)![1]}`;
};

/** Runs this code before the bot's own. */
const ahead = (code: string) => `--import=data:text/javascript,${encodeURIComponent(code)}`;
/** Nothing that a test does reaches a price list or a public node. */
const ALONE = ahead("const go = fetch; globalThis.fetch = (to, how) => (new URL(to.url ?? to).hostname === '127.0.0.1' ? go(to, how) : Promise.reject(new Error('no way out')))");
/** AnomaPay's reading server has caught up, and lists for everybody what stands in the file `listed`. AnomaPay's own node has the receipt in the file `slip`. What anybody else is asked is noted. */
const LISTED = ahead(`import { appendFileSync, readFileSync } from 'node:fs'; const ask = fetch; const say = (x) => Promise.resolve(new Response(x));
  globalThis.fetch = (to, how) => (/heliax|127\\.0\\.0\\.1/.test(String(to)) || appendFileSync('public', JSON.stringify([String(to), how?.body ?? '']) + '\\n'), String(to).endsWith('/tags') ? say(readFileSync('listed')) : String(to).endsWith('/sync-status') ? say('[{"chain_id":56,"synced":true}]') : String(to).endsWith('/nullifying-transactions') ? say('[]') : String(to).includes('/transactions/receipt/') ? say(readFileSync('slip')) : ask(to, how))`);
/** What the bot does every half minute comes ten times a second. */
const QUICK = ahead('const every = setInterval; globalThis.setInterval = (job, ms, ...more) => every(job, ms === 30_000 ? 100 : ms, ...more)');

/** Starts the bot with these settings and nothing of this machine's own. */
function start({ NODE_OPTIONS = '', ...settings }: Record<string, string>) {
  const env = {
    PATH: process.env.PATH!, PORT: '0', DATA_FILE: join(folder, 'store.json'), NODE_OPTIONS: `${ALONE} ${NODE_OPTIONS}`,
    TELEGRAM_API_ROOT: `http://127.0.0.1:${(telegram.address() as AddressInfo).port}`, ...settings,
  };
  const run = spawn(process.execPath, [...SILENT, '--import', TSX, here('../src/bot/main.ts')], { cwd: folder, env, stdio: ['ignore', 'pipe', 'pipe'] });
  running.push(run);
  const bot = { run, out: '', over: once(run, 'exit').then(([code]) => code as number | null) };
  for (const from of [run.stdout, run.stderr]) from.on('data', (x) => (bot.out += x));
  return bot;
}

describe('what cannot work ends the start, with one sentence on what is wrong and no page of program code', { timeout: 30_000 }, () => {
  const ended = async (settings: Record<string, string>) => {
    const bot = start({ BOT_TOKEN: TOKEN, ...settings });
    expect(await bot.over).toBe(1);
    expect(calls).toEqual([]);
    return bot.out.trim().split('\n').filter((line) => !line.startsWith('web server on'));
  };

  it.each<[string, Record<string, string>, RegExp]>([
    ['no token', { BOT_TOKEN: '' }, /^BOT_TOKEN is missing/],
    ['a key for the data that is too easy', { DATA_KEY: 'short' }, /^DATA_KEY must be 32 random bytes in base64, or any phrase of 20 characters or more/],
    ['a folder where the data file should be', { DATA_FILE: '.' }, /\(DATA_FILE\): E/],
    ['a data file in a place that is none', { DATA_FILE: '/dev/null/store.json' }, /^Nothing can be kept in \/dev\/null\/store\.json \(DATA_FILE\): E/],
  ])('%s', async (_, settings, said) => {
    const lines = await ended(settings);
    expect(lines).toHaveLength(1);
    expect(lines[0]).toMatch(said);
  });

  it('a port that is in use', async () => {
    const { port } = telegram.address() as AddressInfo;
    expect(await ended({ PORT: String(port) })).toEqual([`PORT ${port} is in use by another program.`]);
  });

  it('another DATA_KEY than the file was saved with: it stays as it is', async () => {
    const file = join(folder, 'store.json');
    new Store(file, new Sealer('the phrase that was used at first'));
    const saved = readFileSync(file, 'utf8');
    expect(await ended({ DATA_KEY: 'another phrase, just as long' })).toEqual([expect.stringMatching(/DATA_KEY does not open it, or a part of it is missing\. .* Set the DATA_KEY they were saved with/)]);
    expect(readFileSync(file, 'utf8')).toBe(saved);
    // Nor does it keep the next start waiting.
    expect(existsSync(`${file}.lock`)).toBe(false);
    // Whoever runs the bot reads it in the chat, too, in both languages: which one is theirs stands in that file.
    const told = start({ BOT_TOKEN: TOKEN, DATA_KEY: 'another phrase, just as long', OPERATOR_CHAT_ID: '77' });
    expect(await told.over).toBe(1);
    expect(heard(77)).toEqual([expect.stringMatching(/^❌ 봇이 멈췄습니다\. [^]*DATA_KEY가 저장할 때 쓴 것과 다르면[^]*\n\nThe bot has stopped\. [^]*Set the DATA_KEY they were saved with/)]);
    // The host starts it again and again. They have read it already.
    for (let i = 0; i < 2; i++) expect(await start({ BOT_TOKEN: TOKEN, DATA_KEY: 'another phrase, just as long', OPERATOR_CHAT_ID: '77' }).over).toBe(1);
    expect(heard(77)).toHaveLength(1);
    // Another reason is told at once.
    expect(await start({ BOT_TOKEN: TOKEN, DATA_KEY: 'another phrase, just as long', OPERATOR_CHAT_ID: '77', PORT: String((telegram.address() as AddressInfo).port) }).over).toBe(1);
    expect(heard(77)).toHaveLength(2);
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

  it('does not follow a link to a file of somebody else', () => {
    chmodSync(folder, 0o755);
    const [mine, theirs] = [join(folder, 'data', 'store.json'), join(folder, 'theirs')];
    writeFileSync(theirs, 'x');
    go(mine);
    symlinkSync(theirs, `${mine}.x`);
    expect(go(mine).stdout).toBe('nobody\n');
    expect(statSync(theirs).uid).toBe(0);
  });

  it('does not let the data lie in the image itself, where each new version would forget everybody', () => {
    for (const file of ['./data/store.json', 'store.json', '/app/data/store.json']) {
      const run = go(file);
      expect([file, run.status, run.stdout, run.stderr]).toEqual([file, 1, '', `DATA_FILE is ${file}. In this image it has to be a full path on the volume, for example /data/store.json.\n`]);
    }
    // Whoever hands over all that .env.example has keeps the image's own place.
    const example = readFileSync(here('../.env.example'), 'utf8').split('\n').filter((l) => /^\w+=/.test(l)).map((l) => l.split('=', 2) as [string, string]);
    expect(Object.fromEntries(example).DATA_FILE).toBe('');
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
    const bot = start({ BOT_TOKEN: ` ${TOKEN} `, MODE: '', DATA_FILE: '', DATA_KEY: 'a phrase of twenty characters', PUBLIC_URL: 'https://bot.example/', GAS_FUNDER_KEY: '11'.repeat(32), OPERATOR_CHAT_ID: '' });
    const at = await addressOf(bot);
    expect((await fetch(`${at}/health`)).status).toBe(200);
    expect(bot.out).not.toContain('is not encrypted');
    write(42, '/start');
    expect(await until(() => heard(42).length), bot.out).toBe(true);
    // The phone of the same person is known by Telegram's signature.
    const me = await fetch(`${at}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 42, language_code: 'en' }, TOKEN) } });
    expect(await me.json()).toMatchObject({ mode: 'practice', lang: 'ko', hasAccount: false });
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
    const file = join(folder, 'data', 'store.json');
    expect(readFileSync(file, 'utf8')).not.toContain('42"');
    expect(new Store(file, new Sealer('a phrase of twenty characters')).users().map((u) => [u.id, u.lang])).toEqual([[42, 'ko']]);
  });

  it('waits for an older copy of it with the same data file, tells the host meanwhile that it is well, and then knows what that one learned', async () => {
    const settings = { BOT_TOKEN: TOKEN, DATA_KEY: 'a phrase of twenty characters' };
    const old = start(settings);
    write(42, '/start');
    expect(await until(() => heard(42).length), old.out).toBe(true);

    const next = start(settings);
    const at = await addressOf(next);
    expect(await until(() => /Another copy of this bot is still running/.test(next.out)), next.out).toBe(true);
    const status = async (path: string) => (await fetch(`${at}${path}`)).status;
    expect([await status('/health'), await status('/api/me')]).toEqual([200, 503]);
    // What the old one hears in its last moments is not lost either.
    write(43, '/start');
    expect(await until(() => heard(43).length), old.out).toBe(true);
    expect(next.out).not.toMatch(/bot starting/);

    old.run.kill('SIGTERM');
    expect(await old.over).toBe(0);
    expect(await until(() => /bot starting/.test(next.out)), next.out).toBe(true);
    const me = await fetch(`${at}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 43, language_code: 'en' }, TOKEN) } });
    expect(await me.json()).toMatchObject({ lang: 'ko' });
    // And it is not answered a second time.
    write(44, '/start');
    expect(await until(() => heard(44).length), next.out).toBe(true);
    expect([heard(42).length, heard(43).length]).toEqual([1, 1]);
    next.run.kill('SIGTERM');
    expect(await next.over).toBe(0);
  });

  it('ends when another copy has taken over, writes nothing into its file from then on, and does not say that the bot has stopped', async () => {
    const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '77' });
    expect(await until(() => heard(77).length), bot.out).toBe(true);
    const file = join(folder, 'store.json');
    const knows = (id: number) => existsSync(file) && readFileSync(file, 'utf8').includes(`"${id}"`);
    write(42, '/start');
    expect(await until(() => knows(42)), bot.out).toBe(true);
    writeFileSync(`${file}.lock`, 'another copy');
    // It takes a moment to notice, and somebody writes to it meanwhile.
    write(43, '/start');
    expect(await bot.over).toBe(1);
    expect([knows(42), knows(43)]).toEqual([true, false]);
    expect(bot.out).toContain('Another copy of this bot has taken over');
    expect(heard(77)).toHaveLength(1);
  });

  it('can be told to stop while it waits for another copy', async () => {
    const [one, two] = [start({ BOT_TOKEN: TOKEN }), start({ BOT_TOKEN: TOKEN })];
    expect(await until(() => [one, two].some((b) => /still running/.test(b.out)))).toBe(true);
    const waits = [one, two].find((b) => /still running/.test(b.out))!;
    waits.run.kill('SIGTERM');
    expect(await waits.over).toBe(0);
    expect(existsSync(join(folder, 'store.json.lock'))).toBe(true);
  });

  it('stays, and serves its pages, while a second program listens with its token', async () => {
    refusals.getUpdates = Array(2).fill([409, 'Conflict: terminated by other getUpdates request']);
    const bot = start({ BOT_TOKEN: TOKEN });
    const at = await addressOf(bot);
    expect(await until(() => /Another program is listening with this BOT_TOKEN/.test(bot.out)), bot.out).toBe(true);
    expect((await fetch(`${at}/health`)).status).toBe(200);
    write(42, '/start');
    expect(await until(() => heard(42).length), bot.out).toBe(true);
  });

  it('says where it is once Telegram has answered, and that the phone screens are missing when nobody has built them', async () => {
    refusals.getMe = [[502, 'Bad Gateway']];
    const bot = start({ BOT_TOKEN: TOKEN, PUBLIC_URL: 'https://example.test' });
    expect(await until(() => /https:\/\/t\.me\/played_bot$/m.test(bot.out)), bot.out).toBe(true);
    const lines = bot.out.trim().split('\n');
    const at = (part: RegExp) => lines.findIndex((x) => part.test(x));
    expect(at(/^Telegram answers\. The bot is here: /)).toBeGreaterThan(at(/^Telegram does not answer: /));
    // Whether this machine has them depends on what was run here before.
    expect(at(/^The phone screens are not built yet, .*npm run miniapp:build$/) >= 0).toBe(!existsSync(here('../miniapp/dist/index.html')));
  });

  it('listens at once, although Telegram does not let it set its own page yet, and greets whoever runs it', async () => {
    refusals.setMyDescription = [[429, 'Too Many Requests: retry after 3600']];
    refusals.setMyCommands = [[500, 'Internal Server Error']];
    const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '77' });
    write(42, '/start');
    expect(await until(() => heard(42).length && heard(77).length > 1), bot.out).toBe(true);
    expect(heard(77)[0]).toContain('The bot is running');
    expect(heard(77)[1]).toContain('page in Telegram is not set in full yet');
    // The rest of the page is set all the same.
    expect(calls.filter((c) => /^setMy/.test(c.method))).toHaveLength(6);
  });

  it('says once that something of its page in Telegram is still missing, and once that all of it is there', async () => {
    refusals.setMyDescription = Array.from({ length: 6 }, () => [429, 'Too Many Requests: retry after 3600']);
    // An hour is over after a twentieth of a second.
    const NODE_OPTIONS = ahead('const later = setTimeout; globalThis.setTimeout = (job, ms, ...x) => later(job, ms === 3_600_000 ? 50 : ms, ...x)');
    const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '77', NODE_OPTIONS });
    expect(await until(() => heard(77).some((said) => /page in Telegram is set in full now/.test(said))), bot.out).toBe(true);
    expect(refusals.setMyDescription).toEqual([]);
    expect(heard(77).filter((said) => /page in Telegram/.test(said))).toEqual([expect.stringMatching(/^⚠️ .*not set in full yet/s), expect.stringMatching(/^✅ .*set in full now/s)]);
  });

  it('knows people again after a restart also without a DATA_KEY, and goes on after a mishap that nobody caught', async () => {
    // It comes as soon as the bot is prepared for it. Before that nothing would hold it.
    const code = "const t = setInterval(() => process.listenerCount('unhandledRejection') && (clearInterval(t), Promise.reject(new Error('nobody caught this'))), 20)";
    const mishap = { NODE_OPTIONS: ahead(code) };
    for (const [n, settings] of [mishap, {}].entries()) {
      const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '1', ...settings });
      if (n === 0) {
        write(42, '/start');
        expect(await until(() => heard(1).some((said) => said.includes('nobody caught this'))), bot.out).toBe(true);
      }
      write(42, 'menu');
      expect(await until(() => heard(42).length === (n === 0 ? 2 : 3)), bot.out).toBe(true);
      expect(bot.out).toContain('is not encrypted: whoever can read this disk sees');
      bot.run.kill('SIGTERM');
      expect(await bot.over).toBe(0);
      expect(Object.keys(JSON.parse(readFileSync(join(folder, 'store.json'), 'utf8')).users)).toEqual(['42']);
    }
  });

  it('still knows after a restart which coins AnomaPay has named to it, also when AnomaPay does not answer then', async () => {
    const [bsc] = SNAPSHOT.configurations;
    const mooner = { ...bsc.tokens.find((t) => t.symbol === 'PEPE')!, symbol: 'MOONER', name: 'Mooner', address: `0x${'5a'.repeat(20)}` };
    writeFileSync(join(folder, 'settings.json'), JSON.stringify({ configurations: [{ ...bsc, tokens: [...bsc.tokens, mooner] }] }));
    const named = ahead("import { readFileSync } from 'node:fs'; const ask = fetch; globalThis.fetch = (to, how) => (String(to.url ?? to).endsWith('/configuration/all') ? Promise.resolve(new Response(readFileSync('settings.json'))) : ask(to, how))");
    for (const NODE_OPTIONS of [named, '']) {
      const bot = start({ BOT_TOKEN: TOKEN, DATA_KEY: 'a phrase of twenty characters', MODE: 'live', PUBLIC_URL: 'https://bot.example', NODE_OPTIONS });
      const at = await addressOf(bot);
      const coins = async () => ((await (await fetch(`${at}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 42 }, TOKEN) } })).json()) as { coins?: unknown }).coins;
      expect(await until(async () => JSON.stringify(await coins())?.includes('MOONER')), bot.out).toBe(true);
      expect(await coins()).toEqual([mooner]);
      bot.run.kill('SIGTERM');
      expect(await bot.over).toBe(0);
    }
  });

  it('looks after an account: a phone brings its view-only keys, and the bot opens with them what AnomaPay lists, as soon as it is asked', async () => {
    await initSdkNode();
    const [chain, keyring] = [chainOf(SNAPSHOT), keyringFromSeed(newSeed())];
    const [{ forwarderAddress }, usdt, to] = [toChainConfig(chain), cashToken(chain), getUserPublicKeysFromKeyring(keyring)];
    const { client } = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const token = usdt.address as Hex;
    const record = client.createTransferResource({ forwarderAddress, quantity: toUnits('50', usdt.decimals), receiverPublicKeys: to, token });
    const blob = sealed(record.encode(), { forwarder: forwarderAddress, token }, to.encryptionPublicKey);
    writeFileSync(join(folder, 'slip'), JSON.stringify(slipOf(chain.protocolAdapterAddress, [record.commitment().toHex()])));
    writeFileSync(join(folder, 'listed'), JSON.stringify({ resources: [{ chain: 56, resources: [{ resource_payload: { blob }, transaction_hash: 'ab'.repeat(32), transaction_timestamp: 1_780_000_000 }] }] }));
    const bot = start({ BOT_TOKEN: TOKEN, DATA_KEY: 'a phrase of twenty characters', MODE: 'live', PUBLIC_URL: 'https://bot.example', NODE_OPTIONS: LISTED });
    const brings = { payAddress: payAddressOf(keyring), depositAddress: `0x${'1'.repeat(40)}`, viewKeys: viewKeysOf(keyring) };
    const answer = await fetch(`${await addressOf(bot)}/api/account`, { method: 'POST', headers: { 'x-telegram-init-data': signInitData({ id: 42 }, TOKEN) }, body: JSON.stringify(brings) });
    expect([answer.status, await answer.json()]).toEqual([200, { ok: true }]);
    expect(await until(() => heard(42).length), bot.out).toBe(true);
    write(42, 'balance', 'en');
    expect(await until(() => heard(42).length > 1), bot.out).toBe(true);
    expect(heard(42)[1]).toMatch(/^💰 <b>50 USDT<\/b>/);
    // The toolkit complains when its program does not come as what it is, and then starts more slowly.
    expect(bot.out).not.toMatch(/wasm/i);

    // Nobody has pressed "search the public record". So no public node has heard of the transaction that this money came in with:
    // whoever is asked for all transactions of one person, the deposit among them, knows which trades are theirs.
    const asked = readFileSync(join(folder, 'public'), 'utf8').trim().split('\n').map((line) => JSON.parse(line) as [string, string]);
    expect(asked.filter(([, body]) => /getTransaction|abababab/.test(body))).toEqual([]);
    expect(asked.some(([to]) => RECORD_NODES.some((node) => to.startsWith(node))), 'they are asked how much lies in AnomaPay').toBe(true);
  });

  it('notices within minutes that AnomaPay has switched BNB Chain on again', async () => {
    const [bsc] = SNAPSHOT.configurations;
    const says = (enabled: boolean) => writeFileSync(join(folder, 'settings.json'), JSON.stringify({ configurations: [{ ...bsc, enabled }] }));
    says(false);
    // What comes every ten minutes comes ten times a second, and it is noted when the settings are asked for.
    const NODE_OPTIONS = ahead("import { appendFileSync, readFileSync } from 'node:fs'; const [ask, every] = [fetch, setInterval]; globalThis.fetch = (to, how) => (String(to.url ?? to).endsWith('/configuration/all') ? (appendFileSync('asked', '1'), Promise.resolve(new Response(readFileSync('settings.json')))) : ask(to, how)); globalThis.setInterval = (job, ms, ...x) => every(job, ms === 600_000 ? 100 : ms, ...x)");
    const bot = start({ BOT_TOKEN: TOKEN, DATA_KEY: 'a phrase of twenty characters', MODE: 'live', PUBLIC_URL: 'https://bot.example', OPERATOR_CHAT_ID: '77', NODE_OPTIONS });
    const asked = () => readFileSync(join(folder, 'asked'), 'utf8').length;
    expect(await until(() => heard(77).some((said) => /switched BNB Chain off/.test(said))), bot.out).toBe(true);
    expect(await until(() => asked() > 3)).toBe(true);
    says(true);
    // Then it is content with asking every few hours again.
    await new Promise((ok) => setTimeout(ok, 500));
    const by = asked();
    await new Promise((ok) => setTimeout(ok, 500));
    expect(asked()).toBe(by);
    expect(heard(77).filter((said) => /switched BNB Chain off/.test(said))).toHaveLength(1);
  });

  describe('what it has to say by itself', () => {
    const DATA_KEY = 'a phrase of twenty characters';
    const live = { BOT_TOKEN: TOKEN, DATA_KEY, MODE: 'live', PUBLIC_URL: 'https://bot.example' };
    const file = () => join(folder, 'store.json');
    const kept = () => new Store(file(), new Sealer(DATA_KEY)).user(42);
    /** Somebody the bot looks after, from an earlier run. */
    const known = (part: object) => {
      const store = new Store(file(), new Sealer(DATA_KEY));
      store.meet(42);
      store.update(42, (u) => Object.assign(u, { lang: 'en' }, part));
      store.flush();
    };
    const unwatch = async (at: string) => {
      const ask = () => fetch(`${at}/api/unwatch`, { method: 'POST', headers: { 'x-telegram-init-data': signInitData({ id: 42 }, TOKEN) }, body: '{}' });
      expect(await until(async () => (await ask()).status === 200)).toBe(true);
    };
    const account = { payAddress: 'p', depositAddress: `0x${'1'.repeat(40)}`, keys: 'k', createdAt: 0 };

    it('comes later when Telegram did not take it, also after a restart', async () => {
      known({ account });
      refusals.sendMessage = [[502, 'Bad Gateway']];
      const bot = start(live);
      await unwatch(await addressOf(bot));
      expect(await until(() => /could not be delivered yet/.test(bot.out)), bot.out).toBe(true);
      bot.run.kill('SIGTERM');
      expect(await bot.over).toBe(0);
      const [news, ...more] = kept().unsaid!;
      expect([news.reply.text, more]).toEqual([expect.stringMatching(/no longer/i), []]);

      calls.length = 0;
      const next = start(live);
      // Somebody who writes hears it at once.
      write(42, 'menu', 'en');
      expect(await until(() => heard(42).length === 2), next.out).toBe(true);
      expect(heard(42)).toContain(news.reply.text);
      next.run.kill('SIGTERM');
      expect(await next.over).toBe(0);
      expect(kept().unsaid).toBeUndefined();
    });

    it('is no matter for whoever runs it when Telegram does not take it at first', async () => {
      known({ account });
      refusals['sendMessage 42'] = [[502, 'Bad Gateway']];
      const bot = start({ ...live, OPERATOR_CHAT_ID: '77' });
      await unwatch(await addressOf(bot));
      expect(await until(() => /could not be delivered yet/.test(bot.out)), bot.out).toBe(true);
      await new Promise((ok) => setTimeout(ok, 300));
      expect(heard(77).filter((said) => /could not be delivered/.test(said))).toEqual([]);
    });

    it('comes without anybody asking for it, once', async () => {
      const hour = 3600_000;
      // The bot was off when somebody was to be asked about a scheduled buy.
      known({ unsaid: [{ at: Date.now(), reply: { text: 'news' } }], practice: { cash: 100, positions: [], practising: true }, plans: [{ id: 'one', symbol: 'PEPE', amount: 10, every: 'day', hour: 9, minute: 0, nextAt: Date.now() - 7 * hour, practice: true }] });
      const bot = start({ BOT_TOKEN: TOKEN, DATA_KEY, NODE_OPTIONS: QUICK });
      expect(await until(() => heard(42).length > 1), bot.out).toBe(true);
      await new Promise((ok) => setTimeout(ok, 500));
      expect([heard(42).length, heard(42).includes('news'), heard(42).some((said) => /missed[^]*PEPE/.test(said))]).toEqual([2, true, true]);
      bot.run.kill('SIGTERM');
      expect(await bot.over).toBe(0);
      expect([kept().unsaid, kept().plans![0].nextAt > Date.now()]).toEqual([undefined, true]);
    });

    it('includes that nobody can count the hidden records, once somebody has waited for that for a day', async () => {
      known({ account, waitForCrowd: true });
      // What comes every ten minutes comes ten times a second, and a second after that begins the day is over.
      const LATER = ahead(`const [now, every] = [Date.now, setInterval]; let more = 0; Date.now = () => now() + more;
        globalThis.setInterval = (job, ms, ...x) => (ms === 600_000 && setTimeout(() => (more = 86_400_000), 1_000), every(job, ms === 600_000 ? 100 : ms, ...x))`);
      const bot = start({ ...live, NODE_OPTIONS: LATER });
      expect(await until(() => heard(42).length), bot.out).toBe(true);
      await new Promise((ok) => setTimeout(ok, 500));
      expect(heard(42)).toEqual([expect.stringMatching(/I cannot tell yet when you will be better hidden/)]);
      bot.run.kill('SIGTERM');
      expect(await bot.over).toBe(0);
      expect(kept().waitForCrowd).toBe(true);
    });

    it('goes to whoever runs it, too, when something is odd about one person’s record or money', async () => {
      await initSdkNode();
      const keyring = keyringFromSeed(newSeed());
      const sealedViewKeys = new Sealer(DATA_KEY).seal(JSON.stringify(viewKeysOf(keyring)));
      known({
        alerts: [null],
        account: { ...account, payAddress: payAddressOf(keyring), sealedViewKeys },
        // So much there was to read, until more than ten minutes ago. Now there is nothing.
        extent: { made: 4, used: 2, less: [0, 0], lessSince: Date.now() - 11 * 60_000 },
      });
      writeFileSync(join(folder, 'listed'), '{"resources":[]}');
      const bot = start({ ...live, OPERATOR_CHAT_ID: '77', NODE_OPTIONS: `${LISTED} ${QUICK}` });
      for (const what of [/alerts and schedules of one person could not be checked/, /reading server does not show all of an account/]) expect(await until(() => heard(77).some((said) => what.test(said))), bot.out).toBe(true);
    });

    it.each<[string, object, string[]]>([
      ['nobody, while there is nobody to ask them for', {}, []],
      ['all of them, while somebody needs them', {
        account: { ...account, sealedViewKeys: 'x' }, alerts: [{ id: 'a', symbol: 'PEPE', price: 1, from: 0.5, when: 'above' }],
      }, ['AnomaPay', 'the price list', 'the public nodes']],
    ])('names those who have not answered for ten minutes to whoever runs it: %s', async (_, part, silent) => {
      known(part);
      // Time runs 300 times as fast, so ten minutes are over after two seconds. Nobody outside answers (see ALONE).
      const FAST = ahead('const now = performance.now.bind(performance); const began = now(); performance.now = () => now() + Math.max(0, now() - began - 1_000) * 300;');
      const bot = start({ ...live, OPERATOR_CHAT_ID: '77', NODE_OPTIONS: `${FAST} ${QUICK}` });
      const named = () => heard(77).flatMap((said) => /No answer from (AnomaPay|the public nodes|the price list)/.exec(said)?.[1] ?? []).sort();
      if (silent.length) await until(() => named().length >= silent.length);
      else await until(() => calls.some((c) => c.method === 'getUpdates')).then(() => new Promise((ok) => setTimeout(ok, 4_000)));
      expect(named(), bot.out).toEqual(silent);
    });

    it('is brought to its end before the bot stops, so that nobody hears it twice', async () => {
      known({ account });
      slow = 1000;
      const bot = start(live);
      await unwatch(await addressOf(bot));
      expect(await until(() => heard(42).length)).toBe(true);
      bot.run.kill('SIGTERM');
      expect(await bot.over).toBe(0);
      expect(kept().unsaid).toBeUndefined();
    });
  });

  describe('its clock', () => {
    /** The nodes that count hidden records are so many minutes behind, and this server is so many ahead. They answer after two seconds: by then Telegram has said what time it is. */
    const running = async (behind: number, ahead_: number) => {
      const CHAIN = ahead(`import { writeFileSync } from 'node:fs'; const [ask, now] = [fetch, Date.now]; Date.now = () => now() + ${ahead_ * 60_000}; let there;
        globalThis.fetch = async (to, how) => {
          if (!/sentio|pocket/.test(String(to.url ?? to))) return ask(to, how);
          await new Promise((ok) => setTimeout(ok, there ? 0 : 2000));
          there ??= (await import('${COUNTED}')).nodes({ head: () => 1.4e8, at: (b) => now() - ${behind * 60_000} + (b - 1.4e8) * 450, total: (b) => Math.floor(b / 100_000) }).fetchFn;
          return there(to, how).finally(() => writeFileSync('counted', ''));
        };`);
      const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '77', NODE_OPTIONS: CHAIN });
      expect(await until(() => existsSync(join(folder, 'counted'))), bot.out).toBe(true);
      await new Promise((ok) => setTimeout(ok, 500));
      return heard(77).filter((said) => /clock/.test(said));
    };

    it('is called wrong when the chain and Telegram both say so', async () => {
      expect(await running(0, 10)).toEqual([expect.stringMatching(/The clock of this server is wrong\nIt is about 10 minutes ahead\./)]);
    });
    it('is not, when only the nodes are behind', async () => {
      expect(await running(15, 0)).toEqual([]);
    });
  });

  it('says so to whoever runs it when it had to go on with the copy of its data file', async () => {
    const file = join(folder, 'store.json');
    new Store(file);
    writeFileSync(file, 'x');
    const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '77' });
    expect(await until(() => heard(77).some((said) => /could not be read[^]*went on with the copy/.test(said))), bot.out).toBe(true);
  });

  it('tells whoever runs it when what it knows cannot be saved any more, and goes on', async () => {
    // It tries again every minute, which is over in a moment here.
    const NODE_OPTIONS = ahead('const later = setTimeout; globalThis.setTimeout = (job, ms, ...more) => later(job, ms === 60_000 ? 200 : ms, ...more)');
    const bot = start({ BOT_TOKEN: TOKEN, OPERATOR_CHAT_ID: '77', DATA_FILE: join(folder, 'data', 'store.json'), NODE_OPTIONS });
    expect(await until(() => /bot starting/.test(bot.out)), bot.out).toBe(true);
    rmSync(join(folder, 'data'), { recursive: true });
    write(42, '/start');
    expect(await until(() => heard(77).some((said) => /could not be saved/.test(said))), bot.out).toBe(true);
    expect(heard(42).length).toBeGreaterThan(0);
    mkdirSync(join(folder, 'data'));
    expect(await until(() => heard(77).some((said) => /is saved again/.test(said))), bot.out).toBe(true);
    expect(readFileSync(join(folder, 'data', 'store.json'), 'utf8')).toContain('"42"');
  });

  it('writes down from time to time that it is still there, also when nothing happens', async () => {
    const bot = start({ BOT_TOKEN: TOKEN, NODE_OPTIONS: ahead('const every = setInterval; globalThis.setInterval = (job, ms, ...more) => every(job, ms === 600_000 ? 100 : ms, ...more)') });
    expect(await until(() => /bot starting/.test(bot.out)), bot.out).toBe(true);
    const savedAt = () => JSON.parse(readFileSync(join(folder, 'store.json'), 'utf8')).savedAt as number;
    const first = savedAt();
    expect(await until(() => savedAt() > first + 1000), bot.out).toBe(true);
  });

  it('tells the phone that it pays the first fee with a key for that and with real money, and not otherwise', async () => {
    const [GAS_FUNDER_KEY, live] = ['11'.repeat(32), { BOT_TOKEN: TOKEN, DATA_KEY: 'a phrase of twenty characters', MODE: 'live', PUBLIC_URL: 'https://bot.example' }];
    for (const [settings, pays] of [[{ ...live, GAS_FUNDER_KEY }, true], [live, false], [{ ...live, GAS_FUNDER_KEY, MODE: 'practice' }, false]] as const) {
      const bot = start(settings);
      const at = await addressOf(bot);
      const me = async () => (await fetch(`${at}/api/me`, { headers: { 'x-telegram-init-data': signInitData({ id: 42 }, TOKEN) } })).json();
      expect(await until(async () => 'paysGas' in (await me())), bot.out).toBe(true);
      expect((await me()).paysGas, bot.out).toBe(pays);
      bot.run.kill('SIGTERM');
      await bot.over;
    }
  });

  it('stops when it is told to although its disk takes nothing, and does not call that a good end', async () => {
    const bot = start({ BOT_TOKEN: TOKEN, DATA_FILE: join(folder, 'data', 'store.json') });
    expect(await until(() => /bot starting/.test(bot.out)), bot.out).toBe(true);
    rmSync(join(folder, 'data'), { recursive: true });
    const began = Date.now();
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(1);
    expect(Date.now() - began).toBeLessThan(5_000);
    expect(bot.out).toMatch(/could not be saved/);
  });

  it('a token that Telegram does not know ends it, and it says so', async () => {
    refusals.getMe = Array(9).fill([401, 'Unauthorized']);
    const bot = start({ BOT_TOKEN: TOKEN });
    expect(await bot.over).toBe(1);
    expect(bot.out).toMatch(/Telegram rejected BOT_TOKEN/);
  });

  it('one word of Telegram’s that it does not know the token does not end a bot that it has answered', async () => {
    const bot = start({ BOT_TOKEN: TOKEN });
    write(42, '/start');
    // It has answered and holds the line again. What is written now it still hears, and then nothing more.
    expect(await until(() => heard(42).length && calls.some((c) => c.method === 'getUpdates' && c.body.offset > updates)), bot.out).toBe(true);
    refusals.getUpdates = [[401, 'Unauthorized']];
    write(43, '/start');
    expect(await until(() => /Telegram does not answer.*Unauthorized/.test(bot.out)), bot.out).toBe(true);
    write(44, '/start');
    expect(await until(() => heard(44).length), bot.out).toBe(true);
    expect(bot.out).toMatch(/Telegram answers again/);
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
    expect(Object.keys(JSON.parse(readFileSync(join(folder, 'store.json'), 'utf8')).users)).toEqual(['42', '43', '44']);
  });

  it('can be stopped in order also while Telegram is out of reach', async () => {
    const bot = start({ BOT_TOKEN: TOKEN, TELEGRAM_API_ROOT: 'http://127.0.0.1:9' });
    expect(await until(() => /Telegram does not answer/.test(bot.out)), bot.out).toBe(true);
    expect(bot.out).toMatch(/bot starting in practice mode/);
    bot.run.kill('SIGTERM');
    expect(await bot.over).toBe(0);
    expect(existsSync(join(folder, 'store.json'))).toBe(true);
  });
});
