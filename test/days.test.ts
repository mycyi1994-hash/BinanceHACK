// Random days of one person: orders in the chat, approved, cancelled or left alone, buys and
// payments on the phone, on two phones or with another program. Words get lost or come late, the app
// is closed in the middle, the bot is started anew. The chain is the truth. What the bot has told
// and booked is held against it at the end of each day. Of two payments that are the same in
// everything nobody can tell which one it was. There the numbers have to be right.
//
// A day that goes wrong is printed. To play one again: DAY="twelve" npx vitest run test/days.test.ts
import { beforeAll, describe, expect, it } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import type { StepWord } from '../src/bot/phone-news.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { cash, amount as shown } from '../src/core/format.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { bought } from './bought.js';
import { PlayedAccount } from './played-account.js';

const SECOND = 1000;
const MINUTE = 60_000;
const FEE = 0.055;

/** How a day goes: how likely it is that … */
interface Rules {
  /** a word between phone and bot gets lost, on the way there or on the way back */
  lost: number;
  /** a word is on its way for up to a quarter of a minute */
  late: number;
  /** the app is closed in the middle of a step, and then whether it is ever opened again */
  closed: number;
  opened: number;
  /** AnomaPay turns a step down at once, or fails to do it */
  refused: number;
  failed: number;
  /** a step takes many minutes */
  slow: number;
  /** the same is done on a second phone too, at nearly the same time */
  twoPhones: number;
  /** the bot is started anew from its file */
  restarted: number;
  /** another program with the same 24 words buys or pays something */
  elsewhere: number;
  /** what is done on the phone is a payment and not a buy */
  pays: number;
  amounts: number[];
  /** What the person lets orders spend in a day. */
  limit?: number;
}
const USUAL: Rules = { lost: 0, late: 0, closed: 0.4, opened: 0.6, refused: 0.07, failed: 0.07, slow: 0.05, twoPhones: 0.2, restarted: 0.1, elsewhere: 0, pays: 0.25, amounts: [10, 12, 20] };

/** A money step of the person, as it really was. */
interface Deed {
  id: string;
  order?: string;
  kind: 'buy' | 'pay';
  amount: number;
  /** Different for every step, so that a message tells which one it speaks of. */
  brings: number;
  /** When the bot heard of it first. */
  heard?: number;
  /** From when on it could no longer be stopped. */
  out?: number;
  /** Nothing has come of it, and nothing will. */
  over?: true;
  hash?: string;
  /** When the chain had it. */
  at?: number;
  elsewhere?: true;
}

const chain = chainOf(SNAPSHOT);
let account: { payAddress: string; depositAddress: string; viewKeys: ReturnType<typeof viewKeysOf> };
beforeAll(async () => {
  await initSdkNode();
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  account = { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) };
});

/** Chance that can be had again. */
const chances = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

async function day(seed: number, rules: Rules): Promise<{ faults: string[]; diary: string[] }> {
  const chance = chances(seed);
  const happens = (p: number) => chance() < p;
  const between = (a: number, b: number) => a + chance() * (b - a);
  const oneOf = <T>(all: T[]) => all[Math.floor(chance() * all.length)];

  const morning = Date.UTC(2026, 11, 22, 3);
  let now = morning;
  const diary: string[] = [];
  const faults: string[] = [];
  const time = (at = now) => new Date(at - morning).toISOString().slice(11, 19);
  const note = (who: string, what: string) => diary.push(`${time()} ${who.padEnd(6)} ${what}`);

  // What happens, one after the other.
  const ahead: Array<{ at: number; run: () => unknown }> = [];
  const later = (ms: number, run: () => unknown): void => void ahead.push({ at: now + ms, run });

  // ---------- the bot ----------
  let store = new Store();
  const sealer = new Sealer();
  const started = () => new Engine({ store, sealer, chain, prices: new MadeUpPrices(), mode: 'live', miniAppUrl: 'https://example.test', now: () => now });
  let engine = started();
  engine.see(1, 'en');
  engine.onAccount(1, account);
  store.update(1, (u) => Object.assign(u.rules, { maxPerTrade: null, maxPerDay: rules.limit ?? null }));
  const real = new PlayedAccount(() => now);
  real.receive('USDT', 100_000);
  await engine.onBalances(1, ...real.look());

  const deeds: Deed[] = [];
  /** How often money has left the account. A step uses up the very pieces it was signed with, so only one of two at a time goes through. */
  let turns = 0;
  const goesThrough = (d: Deed) => {
    turns++;
    d.at = now;
    d.hash = d.kind === 'buy' ? real.trade(['USDT', d.amount], ['PEPE', d.brings], FEE) : real.pay('USDT', d.amount, FEE);
  };
  /** What the chat was told, of which orders, and which order's card it took the place of. */
  const chat: Array<{ at: number; text: string; of: string[]; replaces?: string }> = [];
  const hear = (replies: Reply[], of: string[] = []) => {
    for (const { text, replaces } of replies) {
      const said = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');
      chat.push({ at: now, text: said, of, replaces });
      note('BOT', `${replaces ? `(card ${replaces.slice(0, 4)}) ` : ''}${said.slice(0, 100)}`);
    }
  };
  const look = async () => {
    const [holds, steps] = real.look();
    // AnomaPay's list of records is a few seconds behind the chain.
    const behind = between(0, 8) * SECOND;
    hear(await engine.onBalances(1, holds, steps.filter((s) => s.at <= now - behind)));
  };

  // ---------- the phone ----------
  /** A question to the bot. It may not arrive, or the answer may not come back. */
  function ask<T>(what: string, work: () => T): { answer: T } | undefined {
    const luck = chance();
    if (luck < rules.lost / 2) return void note('phone', `${what} (never arrives)`);
    const answer = work();
    note('phone', `${what}${luck < rules.lost ? ' (the answer gets lost)' : ''}`);
    return luck < rules.lost ? undefined : { answer };
  }

  function begin(kind: Deed['kind'], amount: number, order?: string, instead: string[] = []): Deed {
    const pressed = now;
    const d: Deed = { id: `step-${deeds.length + 1}`, order, kind, amount, brings: amount * 100_000 + 1_000 * (deeds.length + 1) };
    deeds.push(d);
    let signedAt = 0;
    const name = `${d.id}${order ? ` of order ${order.slice(0, 4)}` : ''}`;
    const word = (): Omit<StepWord, 'state'> => ({ id: d.id, ago: now - pressed, paid: { symbol: 'USDT', amount }, ...(kind === 'buy' ? { got: { symbol: 'PEPE', amount: d.brings } } : { open: true }), leaves: amount + FEE });
    /** Says how it goes. The bot may hear it a little later, and what was meant to come after it first. */
    const say = (state: StepWord['state'], more: Partial<StepWord> = {}) => {
      const said = { ...word(), state, ...more };
      const tell = () =>
        ask(`says of ${name}: ${state}`, () => {
          const ago = now - pressed;
          d.heard ??= now;
          if (order) hear(engine.onOrder(1, order, { ...said, ago }), [order]);
          else engine.onStep(1, { ...said, ago });
          for (const s of [4, 20, 50]) later(s * SECOND, look);
        });
      if (happens(rules.late)) later(between(1, 15) * SECOND, tell);
      else tell();
    };
    const stop = (why: string) => {
      note('phone', `${name} is not handed over: ${why}`);
      const again = why !== 'no' && happens(0.7);
      // Tried once more on the same page, which still knows what became of the first try.
      if (order && again) later(between(5, 60) * SECOND, () => (store.order(order)?.status === 'pending' || why === 'silent') && begin(kind, amount, order, [...instead, d.id]));
    };

    note('phone', `${name}: ${kind} ${amount}, yes`);
    const signed = between(1, 5) * SECOND;
    if (!order) {
      later(signed, () => {
        signedAt = turns;
        say('handed');
        handOver();
      });
    } else {
      const claim = (n: number): void => {
        const got = ask(`asks for ${name}`, () => {
          d.heard ??= now;
          instead.forEach((id) => engine.giveBack(1, order, id));
          return engine.takeOrder(1, order, { ...word(), state: 'handed' });
        });
        if (got) return got.answer ? stop('no') : handOver();
        if (n < 3) return later(600 * 2 ** n, () => claim(n + 1));
        ask(`gives ${name} back`, () => engine.giveBack(1, order, d.id));
        return stop('silent');
      };
      later(signed, () => {
        signedAt = turns;
        if (happens(rules.closed / 8)) note('person', `closes the app before ${name} is handed over`);
        else claim(0);
      });
    }

    function handOver(): void {
      d.out = now;
      const luck = chance();
      if (luck < rules.refused) {
        d.out = undefined;
        d.over = true;
        if (!order) return say('failed');
        ask(`gives ${name} back`, () => engine.giveBack(1, order, d.id));
        return stop('refused');
      }
      let fails = luck < rules.refused + rules.failed;
      const takes = happens(rules.slow) ? between(3, 15) * MINUTE : between(20, 90) * SECOND;
      let over = false;
      later(takes, () => {
        over = true;
        fails ||= turns > signedAt;
        note('chain', `${name} ${fails ? (turns > signedAt ? 'fails, another step has used up its money' : 'fails') : 'goes through'}`);
        if (fails) d.over = true;
        else goesThrough(d);
      });
      const tellEnd = () => (fails ? say('failed') : say('done', { hash: d.hash }));
      /** The phone asks AnomaPay until it is over, five minutes at most, and then reads the account now and then. */
      const follow = (from: number) => {
        const check = () => {
          if (over) return tellEnd();
          if (now - from < 5 * MINUTE) return later(2 * SECOND, check);
          say('unknown');
          const find = () => (over ? tellEnd() : later(15 * SECOND, find));
          find();
        };
        check();
      };
      const closes = happens(rules.closed) ? between(0, 60) * SECOND : Infinity;
      later(300, () => {
        if (closes < 300) return;
        say('going');
        if (closes === Infinity) return follow(now);
      });
      if (closes === Infinity) return;
      later(closes, () => note('person', 'closes the app'));
      if (!happens(rules.opened)) return;
      later(closes + between(0.2, 25) * MINUTE, () => {
        note('person', 'opens the app');
        say('going');
        follow(now);
      });
    }
    return d;
  }

  // ---------- the person ----------
  const cards = new Map<string, number>();
  for (let i = 0, at = 10 * SECOND; i < 8; i++, at += between(10, 150) * SECOND) {
    later(at, async () => {
      const waiting = store.pending(1).filter((o) => o.expiresAt > now + SECOND);
      // One step at a time, on one phone.
      const busy = deeds.some((d) => !d.elsewhere && !d.at && !d.over && d.out !== undefined && now - d.out < 5 * MINUTE);
      const what = chance();
      if (what < 0.4 || (!waiting.length && what < 0.6)) {
        const amount = oneOf(rules.amounts);
        const [card] = await engine.onText(1, `buy ${amount} pepe`);
        note('person', `"buy ${amount} pepe": ${card.card ? `order ${card.card.slice(0, 4)}` : card.text.slice(0, 60)}`);
        if (card.card) cards.set(card.card, amount);
      } else if (what < 0.78 && waiting.length) {
        const order = oneOf(waiting);
        const opened = engine.openOrder(1, order.id);
        if (busy || !opened || !('order' in opened)) return;
        begin('buy', Number(order.sellAmount), order.id);
        if (happens(rules.twoPhones)) later(between(0, 6) * SECOND, () => begin('buy', Number(order.sellAmount), order.id));
      } else if (what < 0.83 && waiting.length) {
        const answer = await engine.onText(1, 'cancel');
        note('person', '"cancel"');
        hear(answer, waiting.map((o) => o.id));
      } else if (!busy) {
        const own = begin(happens(rules.pays) ? 'pay' : 'buy', oneOf(rules.amounts));
        if (happens(rules.twoPhones)) later(between(0, 60) * SECOND, () => begin(own.kind, own.amount));
      }
      if (happens(rules.restarted)) {
        later(between(0, 2) * MINUTE, () => {
          const file = JSON.parse(JSON.stringify((store as unknown as { data: object }).data));
          store = new Store();
          Object.assign(store, { data: file });
          engine = started();
          note('bot', 'is started anew');
        });
      }
      if (happens(rules.elsewhere)) {
        later(between(0, 1) * MINUTE, () => {
          const amount = oneOf(rules.amounts);
          const d: Deed = { id: `other-${deeds.length + 1}`, kind: happens(rules.pays) ? 'pay' : 'buy', amount, brings: amount * 100_000 + 1_000 * (deeds.length + 1), elsewhere: true };
          deeds.push(d);
          goesThrough(d);
          note('other', `another program: ${d.kind} ${amount}`);
        });
      }
    });
  }

  // ---------- the day ----------
  for (let round = now + 30 * SECOND; ahead.length; ) {
    ahead.sort((a, b) => a.at - b.at);
    if (round < ahead[0].at) {
      now = round;
      round += 30 * SECOND;
      await look();
      continue;
    }
    const next = ahead.shift()!;
    now = Math.max(now, next.at);
    await next.run();
  }
  for (let i = 0; i < 90; i++) {
    now += 30 * SECOND;
    await look();
  }

  // ---------- the evening ----------
  const fault = (yes: boolean, what: string) => yes && faults.push(what);
  const near = (a: number, b: number) => Math.abs(a - b) < 1e-6;
  const u = store.user(1);
  const through = deeds.filter((d) => d.hash);
  const buys = through.filter((d) => d.kind === 'buy');

  // What is booked.
  const booked = (u.trail ?? []).filter((s) => s.kind !== 'in');
  fault(booked.length !== through.length || through.some((d) => !booked.some((s) => s.hash === d.hash)), `${booked.length} steps are in the account's past, there were ${through.length}`);
  for (const s of booked) {
    const d = through.find((x) => x.hash === s.hash)!;
    // The fee is still in what a step has cost that nobody has told of.
    fault(!near(s.paid!.amount, d.amount + (s.withFee ? FEE : 0)), `${d.id} of ${d.amount} USDT is remembered as one of ${s.paid!.amount}`);
    if (d.kind === 'buy') fault(Boolean(s.withFee) !== (d.heard === undefined), `${d.id} is remembered as ${s.withFee ? 'not ' : ''}the person's own, and the bot ${d.heard === undefined ? 'never heard of it' : 'heard of it'}`);
  }
  const spent = booked.reduce((sum, s) => sum + (s.kind === 'trade' ? s.paid!.amount : 0), 0);
  fault(!near(bought(u), spent), `${bought(u)} USDT are booked as spent, it was ${spent}`);
  fault(store.counted('trades') !== buys.length, `${store.counted('trades')} trades are counted, there were ${buys.length}`);
  const open = (u.going ?? []).filter((g) => ['handed', 'going', 'unknown', 'done'].includes(g.state));
  fault(open.length > 0, `still waits for ${open.map((g) => `${g.id} (${g.state})`).join(', ')}`);

  // What has become of the orders.
  for (const [order, amount] of cards) {
    const name = `order ${order.slice(0, 4)}`;
    const mine = through.filter((d) => d.order === order);
    const status = store.order(order)?.status;
    fault(mine.length > 1, `${name} was traded ${mine.length} times`);
    fault(mine.length > 0 && status !== 'filled', `${name} went through and is "${status}"`);
    fault(mine.length === 0 && status === 'filled', `${name} did not go through and is "filled"`);
    const tried = deeds.some((d) => d.order === order);
    fault(!tried && status === 'failed', `${name} was never approved and is "failed"`);
    const replaced = chat.filter((m) => m.replaces === order).length;
    fault(replaced > 1, `the card of ${name} (${amount}) was replaced ${replaced} times`);
    fault(['sent', 'filled', 'failed', 'unknown'].includes(status!) && replaced === 0, `the card of ${name} still asks for a yes, and it is "${status}"`);
  }
  if (rules.limit !== undefined) {
    const ordered = buys.filter((d) => d.order).reduce((sum, d) => sum + d.amount, 0);
    fault(ordered > rules.limit, `orders took ${ordered} USDT, the limit is ${rules.limit}`);
  }

  // What was said, and when.
  const said = (m: { at: number; text: string }) => `${time(m.at)} "${m.text.slice(0, 50)}"`;
  for (const d of buys) {
    const times = chat.filter((m) => m.text.includes(`→ ${shown(d.brings)} PEPE`));
    // Of a step that the phone has shown to its end the chat may stay silent. An order's end is always told there.
    fault(times.length > 1 || (!times.length && (d.order !== undefined || d.elsewhere === true)), `that ${d.id} went through was said ${times.length} times`);
    for (const m of times) fault(/^❓ .* Was that you\?/.test(m.text) !== (d.heard === undefined || d.heard > m.at), `${said(m)}, and it was ${d.id}`);
  }
  /** Each of these messages speaks of another step than the others, and it has to be one of these. */
  const eachOf = (what: RegExp, may: (d: Deed, at: number) => boolean) => {
    const left = [...deeds];
    for (const m of chat.filter((x) => what.test(x.text))) {
      const d = left.find((x) => may(x, m.at) && (x.kind === 'buy' ? !/Sending|left/.test(m.text) : [x.amount, x.amount + FEE].some((n) => m.text.includes(` ${cash(n)} USDT`))));
      if (d) left.splice(left.indexOf(d), 1);
      else faults.push(`${said(m)}, and there was no such step`);
    }
  };
  eachOf(/^(✅ Your purchase is done|❓ A purchase was made)/, (d, at) => d.at! <= at && d.kind === 'buy');
  // Nothing that has gone through by then is said to be missing.
  eachOf(/No sign of it after/, (d, at) => d.heard! <= at && (d.at === undefined || d.at > at - 10 * SECOND));
  // The alarm that money has left the account is only for what the bot had not heard of.
  eachOf(/left your hidden account/, (d, at) => d.kind === 'pay' && d.at! <= at && (d.heard === undefined || d.heard > at));
  for (const m of chat) {
    if (/^Cancelled|did not go through/.test(m.text)) {
      const wrong = through.find((d) => m.of.includes(d.order!));
      fault(wrong !== undefined, `${said(m)}, but ${wrong?.id} went through`);
    }
    if (/Nothing was traded/.test(m.text)) {
      const wrong = through.find((d) => d.order && d.out! < m.at && d.at! > m.at);
      fault(wrong !== undefined, `${said(m)}, but ${wrong?.id} was on its way`);
    }
  }
  return { faults, diary };
}

/** Plays many days and shows the shortest one that goes wrong. */
async function days(many: number, rules: Partial<Rules> = {}): Promise<void> {
  const wrong: Array<{ seed: number; faults: string[]; diary: string[] }> = [];
  const only = process.env.DAY?.split(',').map(Number);
  for (const seed of only ?? Array.from({ length: many * Number(process.env.DAYS ?? 1) }, (_, i) => i + 1)) {
    const played = await day(seed, { ...USUAL, ...rules });
    if (played.faults.length || only) wrong.push({ seed, ...played });
  }
  if (!wrong.length) return;
  const [{ seed, faults, diary }] = wrong.sort((a, b) => a.diary.length - b.diary.length);
  const kinds = new Map<string, number>();
  for (const f of new Set(wrong.flatMap((w) => w.faults.map((x) => x.replace(/[\d.:]+|order \w+/g, '#'))))) kinds.set(f, wrong.filter((w) => w.faults.some((x) => x.replace(/[\d.:]+|order \w+/g, '#') === f)).length);
  const summary = [...kinds].sort((a, b) => b[1] - a[1]).map(([f, n]) => `${String(n).padStart(5)}  ${f}`);
  expect.fail([`${wrong.length} days went wrong:`, ...summary, '', `day ${seed}:`, ...diary, '', ...faults].join('\n'));
}

describe('what the bot tells and books is what happened', () => {
  it('on days when every word arrives', () => days(120));
  it('on days when words are late', () => days(120, { late: 0.3 }));
  it('on days when words get lost', () => days(200, { lost: 0.3, late: 0.1 }));
  it('on days when AnomaPay is slow and fails often', () => days(120, { lost: 0.1, slow: 0.4, failed: 0.25, refused: 0.2 }));
  it('on days when another program uses the same account', () => days(120, { lost: 0.1, late: 0.1, elsewhere: 0.3 }));
  it('on days when the same is paid again and again', () => days(200, { lost: 0.2, late: 0.1, twoPhones: 0.5, elsewhere: 0.1, pays: 0.8, amounts: [10] }));
  it('and orders never take more than the person’s limit', () => days(120, { lost: 0.2, limit: 40, slow: 0 }));
});
