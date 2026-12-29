// What has to be true of "could a stranger tell that it was you?" whatever somebody has done, and
// whatever everybody else has. The pasts are made up by chance (see chance.ts), and what is right is
// worked out here from everything that happened, which is more than the marks of the chain show.
import { describe, expect, it } from 'vitest';
import { company, daysFor } from '../src/core/company.js';
import { FEES, type Mark } from '../src/core/crowd.js';
import { FEW, type Level } from '../src/core/hiding.js';
import { type Circumstances, type Step, type Verdict, assess, daysUntil } from '../src/core/trail.js';
import { type Chance, chanceOf, seeds } from './chance.js';
import { looksAt } from './counted.js';

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 26, 7);
const PEPE = 250_000;

interface Moved {
  at: number;
  usdt: number;
  pepe: number;
  /** Whoever has put money in, as the chain names them. */
  who?: string;
}
/** What everybody else does in five weeks and what one person does among them. */
function past(chance: Chance) {
  const often = chance.pick([0.05, 0.3, 1, 3, 8]);
  const size = () => chance.pick([0.05, 1, 5, 10, 25, 100, 400]) * (0.8 + 0.4 * chance.next());
  /** Where they are few, the same ones come again and again. */
  const people = chance.pick([1, 5, 40, 10_000]);
  const others: Moved[] = [];
  for (let at = T0 - 40 * DAY; at < T0; at += (-Math.log(1 - chance.next()) * DAY) / often) {
    const sum = size();
    others.push(chance.pick([
      { at, usdt: sum, pepe: 0, who: `${chance.whole(1, people)}` }, { at, usdt: -sum, pepe: 0 },
      { at, usdt: -sum, pepe: sum * PEPE }, { at, usdt: sum, pepe: -sum * PEPE },
    ]));
  }
  const own: Array<{ step: Step; moved: Moved }> = [];
  const has = { USDT: 0, PEPE: 0 };
  const began = T0 - Math.max(6 * MIN, chance.next() * 38 * DAY);
  for (let i = 0, at = began; i < chance.whole(1, 9) && at < T0 - 5 * MIN; i++, at += chance.pick([2 * MIN, 40 * MIN, 6 * HOUR, 2 * DAY, 9 * DAY]) * (0.5 + chance.next())) {
    const heard = at + (chance.some(0.5) ? 0 : chance.next() * 110_000);
    const way = i === 0 || has.USDT < 3 ? 'in' : chance.pick(['in', 'buy', 'buy', 'sell', 'out'] as const);
    const fee = 0.05;
    if (way === 'in') {
      const amount = chance.pick([10, 20, 33.7, 100, 250]);
      has.USDT += amount;
      own.push({ step: { kind: 'in', at: heard, got: { symbol: 'USDT', amount }, open: true }, moved: { at, usdt: amount, pepe: 0, who: 'me' } });
    } else if (way === 'buy') {
      const net = Math.min(chance.pick([1, 5, 10, 25]), has.USDT - fee);
      has.USDT -= net + fee;
      has.PEPE += net * PEPE;
      own.push({ step: { kind: 'trade', at: heard, paid: { symbol: 'USDT', amount: net + fee }, withFee: true, got: { symbol: 'PEPE', amount: net * PEPE } }, moved: { at, usdt: -net, pepe: net * PEPE } });
    } else if (way === 'sell' && has.PEPE > 0) {
      const amount = has.PEPE * chance.pick([1, 0.5, 0.31]);
      const cash = amount / PEPE;
      has.PEPE -= amount;
      has.USDT += cash;
      own.push({ step: { kind: 'trade', at: heard, paid: { symbol: 'PEPE', amount }, withFee: true, got: { symbol: 'USDT', amount: cash } }, moved: { at, usdt: cash, pepe: -(amount - fee * PEPE) } });
    } else if (way === 'out') {
      const amount = Math.min(chance.pick([1, 5, 20]), has.USDT);
      has.USDT -= amount;
      own.push({ step: { kind: 'out', at: heard, paid: { symbol: 'USDT', amount }, open: true }, moved: { at, usdt: -amount, pepe: 0 } });
    }
  }
  const lay = { usdt: chance.pick([50, 2_000]), pepe: chance.pick([0, 5e6, 1e9]) };
  /** What there is at a moment, and where there is more cash than at the one before, who has put some in since. */
  const markAt = (at: number, before: number, all: Moved[]): Mark => {
    const sum = (what: 'usdt' | 'pepe') => all.reduce((n, m) => n + (m.at <= at ? m[what] : 0), lay[what]);
    const since = all.filter((m) => m.at > before && m.at <= at);
    const by = since.reduce((n, m) => n + m.usdt, 0) >= FEES ? since.flatMap((m): Array<[string, number]> => (m.who ? [[m.who, m.usdt]] : [])) : undefined;
    return { at, total: 11_000 + 8 * all.filter((m) => m.at <= at).length, there: { USDT: 10_000 + sum('usdt'), PEPE: 5e9 + sum('pepe') }, by };
  };
  const moved = own.map((o) => o.moved);
  /** What the reader has at hand at a moment, with what has just been done. */
  const marksOf = (to = T0, more: Moved[] = []) => {
    const all = [...others, ...moved, ...more];
    return looksAt(to, all.map((m) => m.at)).map((at, i, looks) => markAt(at, looks[i - 1] ?? Infinity, all));
  };
  /** The same while the node that knows who it was has left some of it open, or all. */
  const partly = (): Mark[] => {
    const open = chance.pick([0, 0.1, 0.5, 1]);
    return marksOf().map((m) => (chance.some(open) ? { ...m, by: undefined } : m));
  };
  /**
   * All that can come out once that is told: what is so, or that those who have no name yet were nobody, or that each of them was
   * somebody new. What one has put in oneself has one's own name on it, whatever comes out.
   */
  const comesOut = (marks: Mark[]): Mark[][] => {
    const all = marksOf();
    const as = (name: (m: Mark, i: number) => Mark['by']) => marks.map((m, i) => (m.by || !all[i]!.by ? m : { ...m, by: name(all[i]!, i) }));
    const own = (m: Mark) => m.by!.filter(([who]) => who === 'me');
    const rest = (m: Mark, i: number) => m.there!.USDT! - all[i - 1]!.there!.USDT! - own(m).reduce((n, [, sum]) => n + sum, 0);
    return [all, as(own), as((m, i) => [...own(m), ...(rest(m, i) >= FEES ? [[`new ${i}`, rest(m, i)] as [string, number]] : [])])];
  };
  return { others, has, trail: own.map((o) => o.step), marksOf, partly, comesOut };
}

/** How many others have put in as much, or with `either` how many times they took it out, if that is more, by all that has happened: what the marks can tell of it is no more than that. */
function shown(others: Moved[], marks: Mark[], from: number, to: number, amount: number, way?: 'in' | 'either'): number {
  const enough = amount * 0.97 - 1e-6;
  const spans = marks.slice(1).map((b, i) => others.filter((m) => marks[i]!.at >= from && b.at <= to && m.at > marks[i]!.at && m.at <= b.at));
  const came = new Set(spans.flat().flatMap((m) => (m.who && m.usdt >= enough ? [m.who] : []))).size;
  const left = spans.filter((all) => -all.reduce((n, m) => n + m.usdt, 0) >= enough).length;
  return way === 'either' ? Math.max(came, left) : came;
}

const RANK: Record<Level, number> = { easy: 0, possible: 1, hard: 2 };
/** Something that this person could do now: what will stand in the public record of it, and what their own records will say of it, in which the fee is part of what was paid. */
function idea(chance: Chance, has: { USDT: number; PEPE: number }): { plan: NonNullable<Circumstances['plan']>; own: Omit<Step, 'at'>; moved: Omit<Moved, 'at'>; all: boolean } {
  const pieces = chance.pick([undefined, undefined, 2, 3, 5]);
  const fee = 0.05;
  // With all there is the fee is taken off, with a part of it the fee comes on top.
  if (has.PEPE > 4 * PEPE && chance.some(0.4)) {
    const most = has.PEPE - fee * PEPE;
    const net = Math.min(has.PEPE * chance.pick([1, 0.75, 0.5, 0.31]), most);
    const step = { kind: 'trade' as const, got: { symbol: 'USDT', amount: net / PEPE }, pieces };
    return { plan: { ...step, paid: { symbol: 'PEPE', amount: net } }, own: { ...step, paid: { symbol: 'PEPE', amount: net + fee * PEPE }, withFee: true }, moved: { usdt: net / PEPE, pepe: -net }, all: net === most };
  }
  const most = Math.max(1, has.USDT - fee);
  const net = Math.min(chance.pick([1, 5, 9.41, 10, 25, 100]), most);
  const step = chance.some(0.2) ? { kind: 'out' as const, pieces } : { kind: 'trade' as const, got: { symbol: 'PEPE', amount: net * PEPE }, pieces };
  return { plan: { ...step, paid: { symbol: 'USDT', amount: net } }, own: { ...step, paid: { symbol: 'USDT', amount: net + fee }, withFee: true }, moved: { usdt: -net, pepe: step.got?.amount ?? 0 }, all: net === has.USDT - fee };
}

describe('whatever somebody has done, and everybody else', () => {
  it.each(seeds(60))('past %i: never more others are counted than there are, however much is still open, and never oneself', (seed) => {
    const chance = chanceOf(seed);
    const p = past(chance);
    const marks = p.partly();
    for (let i = 0; i < 40; i++) {
      const [from, to] = [T0 - chance.next() * 36 * DAY, T0 - chance.next() * 20 * DAY].sort((a, b) => a - b) as [number, number];
      const amount = chance.pick([0.3, 1, 5, 10, 25, 100]);
      const way = chance.pick(['in', 'either'] as const);
      const n = company(marks, from, to, { symbol: 'USDT', amount }, p.trail, way);
      const most = shown(p.others, marks, from, to, amount, way);
      if (n !== undefined) expect(n, `${amount} from ${(from - T0) / DAY} to ${(to - T0) / DAY}`).toBeLessThanOrEqual(most);
      // A longer time never holds fewer, and a larger amount never more.
      const longer = company(marks, from - 3 * DAY, to, { symbol: 'USDT', amount }, p.trail, way);
      const larger = company(marks, from, to, { symbol: 'USDT', amount: amount * 2 }, p.trail, way);
      if (n !== undefined && longer !== undefined) expect(longer).toBeGreaterThanOrEqual(n);
      if (n !== undefined && larger !== undefined) expect(larger).toBeLessThanOrEqual(n);
    }
  });

  it.each(seeds(200))('past %i: what is said of a step before it is made is said of it afterwards, too', (seed) => {
    const chance = chanceOf(seed);
    const p = past(chance);
    const { plan, own, moved, all } = idea(chance, p.has);
    const before = assess(p.trail, T0, { marks: p.marksOf(), plan })!;
    const at = T0 + 20_000;
    const marks = p.marksOf(T0 + HOUR, [{ at, ...moved }]);
    // On the phone that has made it, which knows what stands in the public record, and on any other one, which knows only the records of the account.
    const [here, elsewhere] = [{ ...plan, at }, { ...own, at }].map((step) => assess([...p.trail, step], T0 + HOUR, { marks })!) as [typeof before, typeof before];
    // Of a payment after a trade nothing is said: the trade is what matters.
    if (here.asked.at !== at) return;
    const tell = (v: typeof before) => `${v.level} ${v.way.map((l) => `${l.tie.clue}/${l.tie.level}/${l.tie.minutes}/${l.tie.others}/${l.tie.able}`).join(' > ')} twin ${v.twin?.tie.clue}`;
    const what = `${JSON.stringify(plan)}\nbefore: ${tell(before)}\nafter:  ${tell(here)}\nelsewhere: ${tell(elsewhere)}\n${p.trail.map((s) => JSON.stringify({ ...s, at: (s.at - T0) / HOUR })).join('\n')}`;
    expect(here.level, what).toBe(before.level);
    // Whoever has given all that came in gives an odd number away, for the fee was taken off. That much can be told from the records, too.
    if (all && !p.trail.some((s) => s.paid?.symbol === plan.paid!.symbol)) expect(RANK[elsewhere.level], what).toBeLessThanOrEqual(RANK[here.level]);
  });

  it.each(seeds(100))('past %i: "hard to tell" is only said where ten others have put in as much, or of a payment, have moved it', (seed) => {
    const chance = chanceOf(seed);
    const p = past(chance);
    const marks = p.partly();
    const { plan } = idea(chance, p.has);
    for (const v of [assess(p.trail, T0, { marks, plan })!, assess(p.trail, T0, { marks, plan: { kind: 'trade' } })!, assess(p.trail, T0, { marks })!]) {
      const came = p.trail.findLast((s) => s.kind === 'in' && s.at <= v.asked.at)!;
      const cash = [v.asked.paid, v.asked.got].find((l) => l?.symbol === 'USDT')!.amount;
      const others = shown(p.others, marks, came.at, v.asked.at, cash, v.asked.kind === 'out' ? 'either' : 'in');
      if (v.level === 'hard') expect(others).toBeGreaterThanOrEqual(FEW);
      if (v.asked !== came && v.asked.at - came.at < 29 * MIN) expect(v.level).toBe('easy');
    }
  });

  it.each(seeds(300))('past %i: as long as somebody has no name yet, nothing better is said than what can come out, or that nobody can say', (seed) => {
    const chance = chanceOf(seed);
    const p = past(chance);
    const marks = p.partly();
    const { plan } = idea(chance, p.has);
    const sums = [1, 5, 10, 25, 100].map((amount) => ({ kind: 'trade' as const, paid: { symbol: 'USDT', amount } }));
    const coin = p.has.PEPE > 0 ? [1, 0.31].map((part) => ({ kind: 'trade' as const, paid: { symbol: 'PEPE', amount: p.has.PEPE * part }, got: { symbol: 'USDT', amount: (p.has.PEPE * part) / PEPE } })) : [];
    for (const asked of [undefined, plan, ...sums, ...coin]) {
      const [now, ...then] = [marks, ...p.comesOut(marks)].map((m) => assess(p.trail, T0, { marks: m, plan: asked })!) as [Verdict, ...Verdict[]];
      const tell = (v: Verdict) => `${v.level} ${v.uncounted ? '(open) ' : ''}${v.way.map((l) => `${l.tie.clue}/${l.tie.level}/${l.tie.others}`).join(' > ')}`;
      if (!now.uncounted) expect(RANK[now.level], `${JSON.stringify(asked)}\nnow:  ${tell(now)}\nthen: ${then.map(tell).join('\n      ')}`).toBeLessThanOrEqual(Math.min(...then.map((v) => RANK[v.level])));
    }
  });

  it.each(seeds(100))('past %i: waiting never makes it worse, unless the others take their money away', (seed) => {
    const chance = chanceOf(seed);
    const p = past(chance);
    const { plan } = idea(chance, p.has);
    const came = p.trail.findLast((s) => s.kind === 'in')!;
    let last: ReturnType<typeof assess>;
    // The marks go back five weeks. What was between two steps before that nobody knows any more, and then nothing good is said of it.
    for (let at = p.trail.at(-1)!.at + 5 * MIN; at < Math.min(T0, p.trail[0]!.at + 34 * DAY); at += 5.3 * HOUR) {
      const v = assess(p.trail, at, { marks: p.marksOf(at), plan })!;
      if (last && !v.way.some((l) => l.tie.clue === 'most')) expect(RANK[v.level], `${(at - came.at) / DAY} days: ${last.level} ${last.way[0]?.tie.clue} -> ${v.level} ${v.way[0]?.tie.clue}`).toBeGreaterThanOrEqual(RANK[last.level]);
      last = v;
    }
  });
});

describe('how long it is said to take', () => {
  it.each(seeds(60))('past %i: is as long as ten times took the last time, or longer, and nobody is told a shorter one for a larger amount', (seed) => {
    const chance = chanceOf(seed);
    const p = past(chance);
    const marks = p.marksOf();
    const days = [1, 5, 10, 25, 100].map((amount) => daysFor(FEW, marks, { symbol: 'USDT', amount }, p.trail)!);
    days.forEach((d, i) => {
      if (i) expect(d, days.join()).toBeGreaterThanOrEqual(days[i - 1]!);
      if (d === Infinity) return;
      // Whoever has put money in that long ago has ten others by now.
      expect(company(marks, T0 - d * DAY - HOUR, T0, { symbol: 'USDT', amount: [1, 5, 10, 25, 100][i]! }, p.trail)).toBeGreaterThanOrEqual(FEW);
    });
    // The more have shown it already, the shorter it still takes. With pretend money nothing of one's own is among it.
    const { plan } = idea(chance, p.has);
    const v = assess(p.trail, T0, { marks, plan })!;
    const [some, enough] = [daysUntil(v, marks, p.trail, 3), daysUntil(v, marks, p.trail)];
    if (some !== undefined && enough !== undefined) expect(some).toBeLessThanOrEqual(enough);
  });
});
