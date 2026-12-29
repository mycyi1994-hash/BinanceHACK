// Lets a month go by for the bot, in minutes: `npm run months`. The real program lives through it, is stopped
// and killed in between, and everything outside of it, played by this folder, goes wrong once. Twenty people
// practise, trade, sleep and come back meanwhile. Afterwards what was said is held against what happened.
//   npm run months -- --days=42 --people=50 --seed=2
//   npm run months -- --keep          leaves what happened in a folder, and names it. So it does when something has failed
//   npm run months -- --look=<folder> reckons once more
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { deserialize } from 'node:v8';
import { type Mark, FEES } from '../../src/core/crowd.js';
import { asTheReadmeSays, check, conclude, hasFailed } from '../walk/report.js';
import type { Who, World } from './world.js';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const given = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1];
const [days, many, seed] = [Number(given('days') ?? 30), given('people') ?? '20', given('seed') ?? '1'];
const kept = given('look');
const folder = kept ?? mkdtempSync(join(tmpdir(), 'months-'));
/** The chat of whoever runs the bot, see telegram.ts. */
const OPERATOR = 1;

// ---------- the month ----------
interface Note {
  t: number;
  what: string;
  chat: number;
  [more: string]: any;
}
const notes = (): Note[] => readFileSync(join(folder, 'notes.jsonl'), 'utf8').trimEnd().split('\n').map((line) => JSON.parse(line));
const FROM = Date.parse('2026-12-28T00:00:00Z');
const END = FROM + days * DAY;
/** How each life ends, one after the other. */
const ENDS = ['term', 'kill', 'term', 'save', 'term', 'taken'];
for (let [life, t] = [0, FROM]; t < END && !kept; life++) {
  const until = Math.min(END, t + (3.2 + (life % 3)) * DAY);
  const how = until === END ? 'term' : ENDS[life % ENDS.length];
  const run = spawnSync(process.execPath, ['--disable-warning=DEP0151', '--expose-gc', '--import', 'tsx', fileURLToPath(new URL('./life.ts', import.meta.url))], {
    env: { PATH: process.env.PATH, MONTHS_DIR: folder, MONTHS_NOW: String(t), MONTHS_UNTIL: String(until), MONTHS_END: how, MONTHS_PEOPLE: many, MONTHS_SEED: seed },
    stdio: ['ignore', 'inherit', 'inherit'],
  });
  const at = notes().at(-1)!.t;
  console.log(`     ${new Date(t).toISOString().slice(0, 16)} to ${new Date(at).toISOString().slice(0, 16)}: ${how}, ended with ${run.signal ?? run.status}`);
  if (at <= t) throw new Error('it did not live');
  // The host needs some seconds to start it again.
  t = at + 8_000;
}

// ---------- what was said, held against what happened ----------
const all = notes();
const of = (what: string) => all.filter((n) => n.what === what);
const { trouble } = deserialize(readFileSync(join(folder, 'world.bin'))) as World;
/** The trouble that one of these had between two moments. */
const troubleOf = (who: Who[], from: number, to = from) => trouble.find((t) => t.who.some((x) => who.includes(x)) && from < t.to && to > t.from);
const kills = of('ended').filter((n) => n.how === 'killed').map((n) => n.t);
/** Killed not long before this. What the bot had no time to write down it may say again, and so it may what a slow Telegram has taken without a word. */
const killedBefore = (t: number, ms = 10 * MINUTE) => kills.some((k) => t >= k && t - k < ms);
/** Whoever has blocked the bot, asked to be forgotten or taken another phone was not there from then on, until they were back. */
const away = (chat: number, from: number, to: number) => of('left').some((n) => n.chat === chat && n.t < to && (of('back').find((b) => b.chat === chat && b.t >= n.t)?.t ?? Infinity) > from);
const said = all.filter((n) => n.what === 'sent' || n.what === 'edited');
const people = said.filter((n) => n.chat !== OPERATOR);
const when = (t: number) => new Date(t).toISOString().slice(5, 16);
const some = (found: Note[], tell: (n: Note) => string = (n) => n.text ?? '') => found.slice(0, 4).map((n) => `${when(n.t)} ${n.chat} ${tell(n)}`).join(' | ');
const half = (all: number[]) => [...all].sort((a, b) => a - b)[Math.floor(all.length / 2)];
/** What had to be told at `t` is told by then: a while after it happened, or after the trouble that kept the bot from it. */
const latest = (who: Who[], t: number, ms: number) => Math.max(t, troubleOf(who, t, t + ms)?.to ?? 0) + ms;

/** So long the bot goes on bringing an answer to a Telegram that is away. What was asked right before a longer trouble is lost. */
const GIVEN_UP = 15 * MINUTE;
const lost = (n: Note) => (troubleOf(['telegram'], n.asked, n.asked + MINUTE)?.to ?? 0) - n.asked > GIVEN_UP;
const waited = of('answered').filter((n) => !troubleOf(['telegram'], n.asked, n.t)).map((n) => n.after as number);
const unanswered = of('no answer').filter((n) => !lost(n) && !people.some((m) => m.chat === n.chat && m.t > n.asked && m.t < latest(['telegram'], n.asked, 5 * MINUTE)) && !away(n.chat, n.asked, latest(['telegram'], n.asked, 5 * MINUTE)));
check(`every question is answered, ${of('asked').length} of them, half within ${half(waited)} ms and none later than ten seconds, unless Telegram itself was in trouble`, waited.length > 100 && !unanswered.length && Math.max(...waited) < 10_000, some(unanswered, (n) => `“${n.text}”`) || `the slowest ${Math.max(...waited)} ms`);
check('no phone was left without an answer of the server', !of('phone without an answer').length, some(of('phone without an answer'), (n) => `${n.path} ${n.status} ${n.error}`));
check('Telegram has refused none of the messages', !of('refused').length && people.length > 100, some(of('refused'), (n) => `${n.wrong}: ${n.text}`));

/** What was written about this transaction. */
const telling = ({ chat, hash }: Note) => people.filter((n) => n.chat === chat && n.buttons.some((b: string) => b.endsWith(`/tx/${hash}`)));
const seen = new Set(of('seen on the phone').map((n) => n.hash));
const trades = of('landed').filter((n) => n.gives && n.gets);
const byThen = (n: Note) => latest(['telegram', 'accounts'], n.t, 10 * MINUTE);
const untold = trades.filter((n) => !telling(n).length && !seen.has(n.hash) && !away(n.chat, n.t, byThen(n)) && byThen(n) < END);
const twice = trades.filter((n) => new Set(telling(n).map((m) => m.id)).size > 1 && !telling(n).slice(1).some((m) => killedBefore(m.t) || troubleOf(['telegram'], m.t)));
check(`every trade is told in the chat, ${trades.length} of them, unless it was watched on the phone to its end`, trades.length > 100 && !untold.length, some(untold, (n) => n.id));
check('and no trade is told twice', !twice.length, some(twice, (n) => telling(n).map((m) => when(m.t)).join(' and ')));
const alarm = (n: Note) => n.buttons.includes('+notme');
const alone = trades.filter((n) => n.id.startsWith('alone'));
const falseAlarms = trades.filter((n) => !alone.includes(n) && telling(n).some((m) => alarm(m) && !killedBefore(m.t)));
const silent = alone.filter((n) => telling(n).length && !telling(n).some(alarm));
check(`what was traded without the bot is asked about, ${alone.length} times, and nobody is asked about a trade that the bot was told of`, alone.length > 0 && !falseAlarms.length && !silent.length, some([...falseAlarms, ...silent], (n) => n.id));

const PAID = /Your payment went through|보내기가 끝났습니다/;
for (const [what, landed, words] of [
  ['deposit', of('landed').filter((n) => !n.gives), people.filter((n) => n.what === 'sent' && n.buttons.includes('+wait'))],
  ['payment', of('landed').filter((n) => !n.gets), people.filter((n) => n.what === 'sent' && PAID.test(n.text))],
] as const) {
  const wrong: string[] = [];
  let counted = 0;
  for (const chat of new Set(landed.map((n) => n.chat))) {
    // When they came and went, in turn. What had landed shortly before they went, or while they were away, may be told later, or not at all.
    const moves = [FROM, ...all.filter((n) => n.chat === chat && (n.what === 'left' || n.what === 'back')).map((n) => n.t), END];
    for (let i = 0; i + 1 < moves.length; i += 2) {
      const [away, came, went] = [moves[i - 1] ?? FROM, moves[i], moves[i + 1]];
      const told = words.filter((n) => n.chat === chat && n.t >= came && n.t < went);
      const inTime = (n: Note) => latest(['telegram', 'accounts'], n.t, 10 * MINUTE);
      const there = landed.filter((n) => n.chat === chat && n.t < went && inTime(n) >= away);
      const sure = there.filter((n) => (!i || n.t > came + 10 * MINUTE) && inTime(n) < went).length;
      counted += told.length;
      const most = there.length + told.filter((n) => killedBefore(n.t) || troubleOf(['telegram'], n.t)).length;
      if (told.length < sure || told.length > most) wrong.push(`${chat} until ${when(went)}: ${sure} to ${most}, at ${there.map((n) => when(n.t)).join()}, and told at ${told.map((n) => when(n.t)).join()}`);
    }
  }
  check(`every ${what} is told once, ${counted} of them`, counted > 10 && !wrong.length, wrong.join());
}

/** The moments at which somebody's clock shows this time, worked out without the bot's own code. */
function dueTimes([every, hour, minute, weekday, monthday, zone = 'UTC']: [string, number, number, number?, number?, string?], from: number, to: number): number[] {
  const shows = new Intl.DateTimeFormat('en-US', { timeZone: zone, hourCycle: 'h23', weekday: 'short', day: 'numeric', hour: 'numeric', minute: 'numeric' });
  const due: number[] = [];
  for (let t = Math.ceil(from / MINUTE) * MINUTE; t < to; t += 15 * MINUTE - ((t / MINUTE) % 15) * MINUTE) {
    const part = Object.fromEntries(shows.formatToParts(t).map((p) => [p.type, p.value]));
    if (Number(part.hour) !== hour || Number(part.minute) !== minute) continue;
    if (every === 'week' && ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(part.weekday) !== weekday) continue;
    if (every === 'month' && Number(part.day) !== monthday) continue;
    due.push(t);
  }
  return due;
}
const wrongly: Note[] = [];
let asked = 0;
for (const id of new Set(of('plan').map((n) => n.id as string))) {
  const versions = of('plan').filter((n) => n.id === id);
  // Somebody has moved to another time zone meanwhile.
  if (new Set(versions.map((n) => JSON.stringify(n.is))).size > 1) continue;
  const [chat, to] = [Number(id.split(' ')[0]), of('plan gone').find((n) => n.id === id)?.t ?? END];
  const asks = of('plan asked').filter((n) => n.id === id).map((n) => n.t);
  /** When it began to rest, or went on. That is looked at once a minute. */
  const turns = versions.filter((n, i) => i > 0 && n.on !== versions[i - 1].on).map((n) => n.t);
  const rests = (t: number) => !versions.findLast((n) => n.t <= t)?.on;
  for (const t of asks) if (rests(t) && !turns.some((at) => Math.abs(at - t) < 2 * MINUTE)) wrongly.push({ t, what: 'plan', chat, text: 'asked while it rests' });
  for (const t of dueTimes(versions[0].is, versions[0].t, to - HOUR - MINUTE)) {
    // An hour is how late it may be. Without prices or without Telegram it is not asked, but told of as missed.
    if (troubleOf(['telegram', 'prices'], t, t + HOUR) || away(chat, t, t + HOUR)) continue;
    if (rests(t) || turns.some((at) => at > t - 2 * MINUTE && at < t + HOUR)) continue;
    asked++;
    const mine = asks.filter((a) => a >= t && a < t + HOUR + MINUTE);
    if (mine.length !== 1 && !(mine.length && killedBefore(mine.at(-1)!))) wrongly.push({ t, what: 'plan', chat, text: `asked ${mine.length} times: ${versions[0].is}` });
  }
}
check(`every scheduled buy that was due is asked about once, within the hour, ${asked} times`, asked > 20 && !wrongly.length, some(wrongly));
const alerts = of('alert told');
/** After a trouble the bot may rest for up to ten minutes before it tries again. Whoever had it blocked hears of it once they are back. */
const inTime = (n: Note) => away(n.chat, n.at, n.t) || n.t <= (troubleOf(['telegram', 'prices'], n.at, n.at + MINUTE)?.to ?? n.at - 10 * MINUTE) + 11 * MINUTE;
const late = [...alerts, ...of('alert waits')].filter((n) => !inTime(n));
/** Told so late, "now" is another price, and it says when the one they waited for was there. */
const undated = alerts.filter((n) => n.t - n.at > 11 * MINUTE && !/That was on|에 있었던 일입니다/.test(n.text));
check(`every price that somebody waited for is told within a minute, ${alerts.length} of them, and what comes later says when it was`, alerts.length > 20 && !late.length && !undated.length, some([...late, ...undated], (n) => `${n.what} ${Math.round((n.t - n.at) / 1000)} s`));

const again = people.filter((n) => {
  if (n.what !== 'sent' || killedBefore(n.t)) return false;
  const from = n.t - 30 * MINUTE;
  const copies = people.filter((m) => m.what === 'sent' && m.chat === n.chat && m.text === n.text && m.t > from && m.t <= n.t).length;
  // What was asked while Telegram was away is answered after it.
  const since = Math.min(from, troubleOf(['telegram'], from, n.t)?.from ?? from);
  // So is what happened while no account could be read: two payments in one minute then read the same.
  const landed = of('landed').filter((q) => q.chat === n.chat && q.t > (troubleOf(['accounts'], from, n.t)?.from ?? n.t) && q.t <= n.t).length;
  return copies > Math.max(1, landed) && [...of('asked'), ...of('did')].filter((q) => q.chat === n.chat && q.t > since && q.t <= n.t).length < copies;
});
// A Telegram that is slow has taken the message, and the bot cannot know that. From then on it gives it more time. After it the bot may rest for up to ten minutes before it tries again.
const slowly = again.filter((n) => troubleOf(['telegram'], n.t - 11 * MINUTE, n.t));
check(`nothing is said again to somebody who has not asked for anything or done anything since, but for ${slowly.length} messages while Telegram was slow`, again.length === slowly.length && slowly.length < 6, some(again.filter((n) => !slowly.includes(n))));

const told = said.filter((n) => n.chat === OPERATOR);
const [warnings, ends] = ['⚠️', '✅'].map((sign) => told.filter((n) => n.text.startsWith(sign)));
const greetings = told.filter((n) => /The bot is running/.test(n.text));
const lives = of('ended');
const rightly = lives.slice(0, -1).filter((n, i) => /cut off/.test(greetings[i + 1]?.text ?? '') === (n.how === 'killed')).length;
check(`whoever runs the bot hears at each of its ${lives.length} starts whether it had been cut off`, greetings.length === lives.length && rightly === lives.length - 1, `${rightly + 1} of ${lives.length}`);
const heard = [warnings, ends].map((list) => list.filter((n) => !greetings.includes(n)).length);
const should = [0, 1].map((i) => trouble.filter((t) => t.to < END).reduce((n, t) => n + t.told[i], 0));
check(`and of ${trouble.length} troubles outside only what keeps the bot from its work, once when it begins and once when it is over`, heard.join() === should.join() && told.length === greetings.length + heard[0] + heard[1], `${heard} told, and it should be ${should}`);
// These name nobody, and say best what was one too many or too few.
if (heard.join() !== should.join()) for (const n of told) console.log(`     ${when(n.t)} ${(n.text as string).split('\n')[0]}`);

// Each time of which nobody tells would count as one more person, and everybody would seem better hidden than they are.
const { known } = JSON.parse(readFileSync(join(folder, 'data/store.json.counts'), 'utf8')) as { known: Array<{ mark: Mark }> };
const came = known.map(({ mark }, i) => ({ by: mark.by ?? [], grown: i ? mark.there!.USDT! - known[i - 1]!.mark.there!.USDT! : 0 })).filter(({ grown }) => grown >= FEES);
const named = came.filter(({ by, grown }) => by.reduce((n, [, sum]) => n + sum, 0) > grown - 0.01).length;
check(`of ${came.length} times that others have put cash in, the bot knows who it was`, came.length > 60 && named >= came.length - 1, `${named} of them`);

const heap = of('hour').map((n) => [n.t, n.heap / 2 ** 20] as const);
const [first, last] = [heap.filter(([t]) => t < FROM + 5 * DAY), heap.filter(([t]) => t > END - DAY)].map((h) => Math.round(Math.max(...h.map(([, mb]) => mb))));
check(`the memory it needs goes from ${first} to ${last} MB`, last < first + 15 && last < 100);
const log = readFileSync(join(folder, 'log.txt'), 'utf8');
const names = log.split('\n').filter((line) => /0x[\da-f]{6}|\b700\d{6}\b|USDT|payAddress/i.test(line));
check(`its log is ${log.split('\n').length} lines long and names nobody: no person, no address, no amount`, log.length > 1000 && !names.length, names[0] ?? '');
check('nobody in this month has stumbled over the stage itself', !of('stumbled').length && !of('not landed').length && !of('did not start').length && !of('stand-in').length, [...of('stumbled'), ...of('not landed'), ...of('did not start'), ...of('stand-in')].slice(0, 2).map((n) => n.why).join(' | '));

if (!process.argv.some((a) => a.startsWith('--'))) asTheReadmeSays('months');
// Whoever finds something red wants to look at what happened.
if (process.argv.includes('--keep') || (hasFailed() && !kept)) console.log(`\nWhat happened stands in ${folder}`);
else if (!kept) rmSync(folder, { recursive: true, force: true });
conclude();
