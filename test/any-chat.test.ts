// Somebody says and presses whatever comes to their mind, while the prices, the phone and the money that
// comes in do what they like. Whatever the bot answers has to be a message that Telegram takes and a
// person can read, and what it knows of their money has to stay true. And the same life is lived a second
// time with a bot that is started again now and then: nobody must be able to tell the two apart.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import type { UserRecord } from '../src/bot/records.js';
import { textOf, uncover } from '../src/core/html.js';
import { MADE_UP_PRICES } from '../src/core/prices.js';
import { type Chance, chanceOf, seeds } from './chance.js';
import { type World, chatOf } from './played-chat.js';
import { refusedBy } from './telegram-rules.js';

/** The names that are given out by chance otherwise are the same in both lives here. */
const names = vi.hoisted(() => ({ next: 0 }));
vi.mock('../src/core/format.js', async (original) => ({ ...(await original<object>()), randomName: (bytes: number) => (++names.next).toString(16).padStart(2 * bytes, '0') }));

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const WORDS =
  `buy sell alert me if when at above below up down all half everything 10 25 0.5 1,000 $5 5% 10% -3 +50% 2x pepe PEPE tesla bnb gold usdt btc floki every day week monday 9am 21:30 stop cancel no yes not my the of for in and then balance history who can see me
   what is how much does it cost safe 페페 10달러 사줘 팔아 전부 절반 테슬라 비앤비 매일 아침 9시 알려줘 오르면 내리면 이하 이상 되면 25% 만원 취소 아니 네 잔고 남이 보는 것 얼마나 안전해 ? ! … 🐸 💰 <b> & " 0x55d398326f99059ff775485246999027b3197955 /start /help /balance 1e9 NaN null undefined __proto__ constructor`.split(/\s+/);
const SENTENCES = ['buy $10 pepe', 'sell half pepe', 'buy 20 tesla every day at 9am', 'tell me when pepe is up 10%', 'sell all bnb', 'buy $5 of bnb when it falls below 700', '페페 10달러 사줘', '테슬라 전부 팔아', '매주 월요일 비앤비 5달러 사줘', '페페 10% 내리면 알려줘', 'practice', 'leave practice', '연습', 'what others see', 'menu', 'settings', 'cancel', 'yes', '네', 'history'];

/** One thing that happens. It is written down so that it can happen again. */
type Deed =
  | { does: 'say' | 'press'; what: string }
  | { does: 'phone'; what: 'open' | 'take' | 'going' | 'done' | 'failed' | 'unknown' | 'back' | 'chain' | 'practice'; order: string }
  | { does: 'comes'; symbol: string; amount: number; read: boolean }
  | { does: 'time'; ms: number }
  | { does: 'price'; symbol: string; times: number }
  /** The bot is started again in the second life. What it had asked last it does not know any more then, so the person goes back to the menu in both. */
  | { does: 'restart' };

async function perform(w: World, d: Deed, second = false): Promise<Reply[]> {
  switch (d.does) {
    case 'restart':
      if (second) w.restart();
      return w.press('menu');
    case 'say': return w.say(d.what);
    case 'press': return w.press(d.what);
    case 'comes':
      w.account.receive(d.symbol, d.amount);
      if (d.read) await w.read();
      return [];
    case 'time':
      w.wait(d.ms);
      await w.round();
      return [];
    case 'price':
      w.prices.set(d.symbol, MADE_UP_PRICES[d.symbol]! * d.times);
      return [];
    case 'phone': {
      const order = w.store.order(d.order);
      if (!order) return [];
      if (d.what === 'open') w.engine.openOrder(7, d.order);
      else if (d.what === 'practice') return [(await w.engine.approvePractice(7, d.order)).reply];
      else if (order.practice) return [];
      else if (d.what === 'take') w.phone.take(d.order);
      else if (d.what === 'back') w.phone.back(d.order);
      else if (d.what === 'chain') {
        try {
          w.account.trade(...w.phone.trade(d.order));
        } catch {
          // It does not hold that much.
        }
        await w.read();
      } else return w.phone.say(d.order, { state: d.what });
      return [];
    }
  }
}

/** What comes next. Mostly something that the last messages offer. */
function idea(c: Chance, seen: Reply[], orders: string[]): Deed {
  const p = c.next();
  if (p < 0.16) return { does: 'say', what: Array.from({ length: c.whole(1, 7) }, () => c.pick(WORDS)).join(c.some(0.9) ? ' ' : '') };
  if (p < 0.3) return { does: 'say', what: c.pick(SENTENCES) };
  if (p < 0.6) {
    const all = seen.flatMap((r) => (r.buttons ?? []).flat()).flatMap((b) => b.data ?? []);
    const data = all.length ? c.pick(all.slice(-24)) : 'menu';
    // A button of an older version, or one that somebody has made themselves.
    const odd = () => data.split(':').map((x) => (c.some(0.4) ? c.pick(['', '0', '-1', '1e400', 'PEPE', 'USDT', 'GONE', 'p', 'r', 'yes', '7:7', x + x, '__proto__', '99999999999']) : x)).join(':').slice(0, 64);
    return { does: 'press', what: c.some(0.1) ? odd() : data };
  }
  if (p < 0.72 && orders.length) return { does: 'phone', order: c.pick(orders.slice(-5)), what: c.pick(['open', 'take', 'take', 'going', 'done', 'failed', 'unknown', 'back', 'chain', 'practice']) };
  if (p < 0.78) return { does: 'comes', symbol: c.pick(['USDT', 'PEPE', 'TSLAB', 'WBNB']), amount: c.pick([0.001, 1, 10, 50, 1234.5]), read: c.some(0.8) };
  if (p < 0.82) return { does: 'restart' };
  if (p < 0.93) return { does: 'time', ms: c.pick([1_000, MINUTE, 11 * MINUTE, HOUR, 6 * HOUR, 24 * HOUR, 8 * 24 * HOUR]) };
  return { does: 'price', symbol: c.pick(['PEPE', 'TSLAB', 'WBNB', 'FLOKI', 'XAUM']), times: c.pick([0.3, 0.85, 0.95, 1, 1.05, 1.6, 4]) };
}

const ordersIn = (replies: Reply[]): string[] => replies.flatMap((r) => [...(r.card ? [r.card] : []), ...(r.buttons ?? []).flat().flatMap((b) => /[?&]order=([\w-]+)/.exec(b.webApp ?? '')?.[1] ?? [])]);

/** What is wrong with a message, or with what the bot holds for true after it. */
function faultIn(replies: Reply[], u: UserRecord | undefined, deed: Deed): string | undefined {
  for (const r of replies) {
    const why = refusedBy(r);
    if (why) return why;
    const said = `${textOf(uncover(r.text))}\n${(r.buttons ?? []).flat().map((b) => b.text).join(' | ')}`;
    const odd = /\bundefined\b|\bNaN\b|\bInfinity\b|\[object|\bnull\b/.exec(said)?.[0];
    // Unless it says back what somebody has typed.
    if (odd && !JSON.stringify(deed).includes(odd)) return `${odd} in: ${said}`;
  }
  for (const [name, money] of Object.entries({ real: u, pretend: u?.practice })) {
    if (!money) continue;
    if (!(money.cash >= -1e-9)) return `${name}: ${money.cash} USDT`;
    const bad = money.positions.find((p) => !(p.amount > 0) || !(p.cost >= -1e-9) || !Number.isFinite(p.amount + p.cost));
    if (bad) return `${name}: ${JSON.stringify(bad)}`;
    if (new Set(money.positions.map((p) => p.symbol)).size !== money.positions.length) return `${name}: a coin twice`;
  }
  return undefined;
}

/** The names of transactions are given out by chance. */
const asRead = (said: unknown): string => JSON.stringify(said).replace(/0x[\da-f]{64}/g, 'HASH');

let folder: string | undefined;
afterEach(() => folder && rmSync(folder, { recursive: true, force: true }));
const newFile = () => join((folder = mkdtempSync(join(tmpdir(), 'any-chat-'))), 'store.json');

describe.each(['en', 'ko'] as const)('whatever somebody says and presses (%s)', (lang) => {
  it.each(seeds(8))('the bot stays right, and one that was started again in between says the same (%i)', { timeout: 120_000 }, async (seed) => {
    const steps = Number(process.env.STEPS) || 150;
    const c = chanceOf(seed * 2 + (lang === 'ko' ? 1 : 0));
    const luck = () => chanceOf(seed).next;
    names.next = 0;
    const w = await chatOf(lang, { random: luck() });
    const [deeds, answers, seen, orders]: [Deed[], string[], Reply[], string[]] = [[], [], [], []];
    const over = new Map<string, string>();
    const story = () => `after\n${deeds.slice(-12).map((d) => JSON.stringify(d)).join('\n')}`;
    for (let i = 0; i < steps; i++) {
      const deed = idea(c, seen, orders);
      deeds.push(deed);
      const replies = await perform(w, deed);
      const came = w.came();
      const u = w.store.has(7) ? w.store.user(7) : undefined;
      expect(faultIn([...replies, ...came], u, deed), story()).toBeUndefined();
      answers.push(asRead([replies, came]));
      seen.push(...replies, ...came);
      seen.splice(0, seen.length - 40);
      orders.push(...ordersIn([...replies, ...came]).filter((id) => !orders.includes(id)));
      // An order that has ended stays so.
      for (const id of orders) {
        const status = w.store.order(id)?.status;
        if (over.has(id) && status) expect(status, `${id} ${story()}`).toBe(over.get(id));
        if (status && ['cancelled', 'expired'].includes(status)) over.set(id, status);
      }
    }

    // The same life once more, and the bot is started again every now and then.
    names.next = 0;
    const again = await chatOf(lang, { random: luck() }, newFile());
    // What has changed is written down a moment later, and by then the folder must not be gone.
    onTestFinished(() => again.store.settle());
    for (const [i, deed] of deeds.entries()) {
      const said = asRead([await perform(again, deed, true), again.came()]);
      const at = [...said].findIndex((x, k) => x !== answers[i]![k]);
      expect(said === answers[i], `${i}: …${said.slice(Math.max(0, at - 40), at + 160)}\nin place of …${answers[i]!.slice(Math.max(0, at - 40), at + 160)}\nafter\n${deeds.slice(Math.max(0, i - 6), i + 1).map((d) => JSON.stringify(d)).join('\n')}`).toBe(true);
    }
  });
});
