// One life of the bot: the real program (src/bot/main.ts), with a stand-in for everything outside of it, from
// the moment in which the world was left until it is told to stop, or is killed.
import * as clock from './clock.js';
clock.install();
import fs from 'node:fs';
import { createRequire, syncBuiltinESMExports } from 'node:module';
import type { AddressInfo } from 'node:net';
import { type Trouble, DIR, dice, flushNotes, fresh, keep, load, note } from './world.js';

const env = process.env;
const HOUR = 3600_000;
const DAY = 24 * HOUR;
const UNTIL = Number(env.MONTHS_UNTIL);
/** `term`: the host stops it. `kill`: killed at once, `save`: in the middle of the next save, `taken`: when Telegram has taken the next message and the bot has not heard so yet. */
const END = env.MONTHS_END as 'term' | 'kill' | 'save' | 'taken';
/** What goes wrong outside, on which day and for how many hours. `told`: how often whoever runs the bot should hear that something has begun, and that it is over. */
const TROUBLES: Array<Omit<Trouble, 'from' | 'to'> & { day: number; hours: number }> = [
  // That Telegram is away can only be told once it is back.
  { day: 3, hours: 3, who: ['telegram'], how: 'down', told: [0, 1] },
  { day: 6, hours: 0.25, who: ['prices'], how: 'times', n: 10, told: [1, 1] },
  { day: 8, hours: 30, who: ['accounts'], how: 'empty', told: [1, 1] },
  // Nobody says then what a transaction has made. The bot asks three times, and believes the record.
  { day: 10, hours: 8, who: ['settings'], how: 'gone', told: [1, 1] },
  // Not the clock of this server.
  { day: 12, hours: 24, who: ['nodes'], how: 'behind', n: 900, told: [0, 0] },
  { day: 15, hours: 1, who: ['telegram'], how: 'slow', n: 25, told: [0, 0] },
  { day: 18, hours: 0.05, who: ['telegram'], how: 'unknown', told: [0, 0] },
  // Besides these four nobody counts the hidden records then.
  { day: 20, hours: 24, who: ['prices', 'accounts', 'settings', 'nodes'], how: 'down', told: [5, 5] },
  { day: 24, hours: 0.2, who: ['telegram'], how: 'flood', n: 35, told: [0, 1] },
];

let w = load();
if (!w) {
  w = fresh(Number(env.MONTHS_SEED));
  for (const { day, hours, ...t } of TROUBLES) w.trouble.push({ ...t, from: w.started + day * DAY + 11 * HOUR, to: w.started + day * DAY + (11 + hours) * HOUR });
}
const world = w;
world.life++;
const rnd = dice(world.seed * 1000 + world.life);

const log = (...a: unknown[]) => fs.appendFileSync(`${DIR}/log.txt`, `${new Date(clock.now()).toISOString()} ${a.map(String).join(' ')}\n`);
Object.assign(console, { log, warn: log, error: log });
/** The end that this life was given may come from now on. */
let ending = false;
function ended(how: string): void {
  keep(world);
  note('ended', { how });
  flushNotes();
}
function die(): never {
  ended('killed');
  process.kill(process.pid, 'SIGKILL');
  for (;;);
}
process.on('exit', (code) => ended(`exit ${code}`));
if (END === 'save') {
  const own = createRequire(import.meta.url)('node:fs') as typeof fs;
  const { writeFileSync } = own;
  own.writeFileSync = ((file: number | string, data: string, ...more: []) => {
    if (ending && typeof file === 'number') (writeFileSync(file, data.slice(0, data.length / 2)), die());
    return writeFileSync(file, data, ...more);
  }) as typeof writeFileSync;
  syncBuiltinESMExports();
}

const { OPERATOR, telegram } = await import('./telegram.js');
const { outside } = await import('./outside.js');
const { people } = await import('./people.js');
const { Store } = await import('../../src/bot/store.js');
const { price } = await import('../../src/core/format.js');

// The bot's own memory, to know what it should have said and when.
let store: InstanceType<typeof Store> | undefined;
const { flush } = Store.prototype;
Store.prototype.flush = function (this: InstanceType<typeof Store>) {
  store = this;
  flush.call(this);
};
/** Price alerts that are reached and not told yet: since when, and by which words one knows that they are. The bot looks every half minute, so a price that has turned back by then counts for nothing. Whoever has blocked the bot cannot be told. */
const due = new Map<string, { user: number; at: number; says: string }>();
const out = await outside(world, rnd, (prices) => {
  for (const u of store?.users() ?? []) for (const a of u.alerts ?? []) {
    const px = prices[a.symbol];
    if (px === undefined || a.hitAt !== undefined) continue;
    if (u.blocked || (a.when === 'above' ? px < a.price : px > a.price)) due.delete(a.id);
    else if (!due.has(a.id)) due.set(a.id, { user: u.id, at: clock.now(), says: `${price(a.price)} USDT` });
  }
});
globalThis.fetch = out.fetchFn;
const tg = telegram(world, (chat, method) => {
  if (ending && END === 'taken') die();
  const buttons = tg.chatOf(chat).has.at(-1)!.buttons;
  const plan = method === 'sendMessage' && buttons.map((b) => /\?plan=(\w+)/.exec(b)?.[1]).find(Boolean);
  if (plan) note('plan asked', { id: `${chat} ${plan}` });
  if (method === 'sendMessage' && buttons.some((b) => /\?(plan|sell)=/.test(b))) folk.hear(chat);
  // Told is what stands in the chat. When the bot hears that it does is another matter.
  const { text } = tg.chatOf(chat).has.at(-1)!;
  if (method === 'sendMessage' && / reached |에 닿았습니다/.test(text)) for (const [id, d] of due) if (d.user === chat && text.includes(d.says)) (note('alert told', { chat, at: d.at, text }), due.delete(id));
});
await new Promise<void>((ok) => tg.server.listen(0, '127.0.0.1', ok));

const token = '123456:made-up-token-for-the-months';
Object.assign(env, {
  BOT_TOKEN: token, MODE: 'live', PORT: '0', DATA_FILE: `${DIR}/data/store.json`, DATA_KEY: 'a made-up key for the months', PUBLIC_URL: 'https://bot.example.test',
  OPERATOR_CHAT_ID: String(OPERATOR), TELEGRAM_API_ROOT: `http://127.0.0.1:${(tg.server.address() as AddressInfo).port}`,
});
/** The bot says in its log which port it was given. */
let port = 0;
console.log = (...a: unknown[]) => {
  port ||= Number(/web server on :(\d+)/.exec(String(a[0]))?.[1] ?? 0);
  log(...a);
};
const folk = people(world, rnd, tg, out, () => port, token);
note('life', { no: world.life });

const planned = new Map<string, string>();
/** Looks what is planned, and what has become of it. What is planned in practice rests while its owner does not practise. */
function look(): void {
  const now = new Map<string, string>((store?.users() ?? []).flatMap((u) => (u.plans ?? []).map((p) => [`${u.id} ${p.id}`, JSON.stringify({ is: [p.every, p.hour, p.minute, p.weekday, p.monthday, u.tz], on: Boolean(p.practice ? u.practice && u.practising : u.account) })] as const)));
  for (const [id, how] of now) if (planned.get(id) !== how) (planned.set(id, how), note('plan', { id, ...JSON.parse(how) }));
  for (const id of planned.keys()) if (!now.has(id)) (planned.delete(id), note('plan gone', { id }));
  // Whoever has taken an alert back in that half minute does not wait for it.
  for (const [id, { user, at }] of due)
    if (!store?.user(user).alerts?.some((a) => a.id === id)) due.delete(id);
    else if (Math.floor((clock.now() - at) / 60_000) % 15 === 2) note('alert waits', { chat: user, at });
}
function measure(): void {
  (globalThis as { gc?: () => void }).gc?.();
  note('hour', { heap: process.memoryUsage().heapUsed });
}
const again = (ms: number, job: () => void): void => clock.after(ms, () => (job(), again(ms, job)));
clock.after(1, function up() {
  // It is up once it has asked for news.
  if (!store || !tg.asked()) return clock.after(200, up);
  clock.settled();
  if (!world.people.length) folk.invite(Number(env.MONTHS_PEOPLE));
  folk.start();
  again(60_000, look);
  again(HOUR, measure);
});
clock.at(UNTIL, () => {
  look();
  measure();
  if (END === 'kill') die();
  ending = true;
  if (END === 'term') process.emit('SIGTERM', 'SIGTERM');
});
void import('../../src/bot/main.js').catch((e) => (note('did not start', { why: String(e?.stack ?? e).slice(0, 600) }), process.exit(1)));
await clock.run();
