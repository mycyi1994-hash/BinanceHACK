// How many others could have done it? That is what hides a step, and not how many hidden records there
// are: a record says nothing of an amount, and one program that moves a grain of dust every day leaves
// hundreds of them. But all money in AnomaPay lies at one address, and everybody can see it grow when
// somebody puts money in. So this counts how many times others have put in as much as a trade spends,
// between one's own deposit and that trade: the deposits after one's own, as they say of such systems.
//
// Whoever takes money out has shown how much they had there, too. But they have it there no longer, and
// so they hide no trade. In December 2026 that made all the difference: in four weeks ten dollars or
// more were taken out 22 times, and not put in once. Only of a payment to an ordinary address do they
// make one of many: there the question is which of all these payments is one's own.
//
// It goes by the marks of crowd.ts, so it is a rule of thumb. What happens between two marks counts
// once, what comes in and leaves again between them not at all, and a few small steps in a row can look
// like a large one. Nor can anybody see whether it was the same person twice.
import { type Leg, CASH_SYMBOL } from './config.js';
import type { Mark } from './crowd.js';
import type { Step } from './trail.js';

/** By how much a step changed what the account has of a coin. */
const change = (s: Step, symbol: string) => (s.got?.symbol === symbol ? s.got.amount : 0) - (s.paid?.symbol === symbol ? s.paid.amount : 0);
/** Of every coin: what the steps add up to. */
export const addedUp = (steps: readonly Step[]) => (symbol: string): number => steps.reduce((n, s) => n + change(s, symbol), 0);

/** The time that stands with a step may be the moment the bot heard of it, a little after the chain. */
const LAG = 120_000;

/** Who moves nearly as much counts, too: AnomaPay's fee stays there, and so it shrinks by a little less than somebody has paid. */
const ABOUT = 0.97;
/** Smaller moves of cash than this are fees. */
const FEES = 0.2;

/** From one mark to the next, as far as both say how much there was of a coin. */
interface Stretch {
  from: number;
  to: number;
  /** What others put in and what they took out in it, at the least. */
  came: number;
  left: number;
  /** No record was added in it, and nothing moved. */
  quiet: boolean;
}
/**
 * Whatever may have been an own step in a stretch, or just outside, is taken off, and nothing is ever
 * added for one: it might have come at another time than was written down.
 */
function stretch(a: Mark, b: Mark, symbol: string, own: readonly Step[]): Stretch {
  const more = b.there![symbol]! - a.there![symbol]!;
  const quiet = a.total === b.total && more === 0;
  let [came, left] = [more, -more];
  own.forEach((s, i) => {
    // Nobody knows any more what the own steps have moved that the list has forgotten.
    if (s.gone && b.at > s.at && a.at < (own[i + 1]?.at ?? Infinity)) [came, left] = [-Infinity, -Infinity];
    if (s.at < a.at - LAG || s.at > b.at + LAG) return;
    const mine = change(s, symbol);
    if (mine > 0) came -= mine;
    else left += mine;
  });
  return { from: a.at, to: b.at, came, left, quiet };
}

/** What others must have done to count: put as much in, or, where a payment is to be one of many, put it in or taken it out. */
export type Way = 'in' | 'either';

/**
 * Counts so many times others have put this much in between two moments, going by the marks, or with
 * `either` moved it at all. Nothing where the marks do not tell. `own`: the own steps that are on the
 * chain, in order of time. Of each coin the marks are gone through once, however often this is asked.
 */
export function counterOf(marks: Mark[], own: readonly Step[]) {
  const known = new Map<string, Stretch[]>();
  const stretches = (symbol: string): Stretch[] => {
    const told = marks.filter((m) => m.there?.[symbol] !== undefined);
    return told.slice(1).map((m, i) => stretch(told[i]!, m, symbol, own));
  };
  return (from: number, to: number, { symbol, amount }: Leg, way: Way = 'in'): number | undefined => {
    const all = known.get(symbol) ?? stretches(symbol);
    known.set(symbol, all);
    const enough = Math.max(amount * ABOUT, symbol === CASH_SYMBOL ? FEES : 0);
    const times = (some: Stretch[]) => {
      const [came, left] = [some.filter((s) => s.came >= enough).length, some.filter((s) => s.left >= enough).length];
      // Who puts money in and pays it out later has shown the same money twice. So only the larger number counts.
      return way === 'in' ? came : Math.max(came, left);
    };
    // Nothing is known of the time since the newest mark.
    const end = Math.min(to, marks.at(-1)?.at ?? 0);
    const around = all.filter((s) => s.from < end && s.to > from);
    // Where nobody did anything in a stretch, nobody did in a part of it either.
    const within = around.filter((s) => (s.from >= from && s.to <= end) || s.quiet);
    if (within.length) return times(within);
    // Too short a time to hold two marks. But where nobody did such a thing around it, nobody did within it.
    return around.length && around[0]!.from <= from && around.at(-1)!.to >= end && !times(around) ? 0 : undefined;
  };
}
/** The same for one question. */
export const company = (marks: Mark[], from: number, to: number, leg: Leg, own: readonly Step[], way?: Way): number | undefined => counterOf(marks, own)(from, to, leg, way);

const DAY = 86_400_000;
/** The pace at which others do so is taken from so many days. */
const PACE = 28 * DAY;
/** What is further away than this many days cannot be foretold: the marks do not go back any further either. */
export const FORESEEN = 35;
/**
 * About how many days it takes until others have done it `more` times again: as many as the last
 * `more` times took, or as many as at the pace of the last weeks, whichever is longer. Held against
 * the first five weeks of AnomaPay V2 on BNB Chain nothing foretold it well, for they were not alike.
 * But this was too short least often, so it is told as a guess. Endless where as many are not known
 * of. Nothing where the marks do not tell.
 */
export function daysFor(more: number, marks: Mark[], leg: Leg, own: readonly Step[], way?: Way): number | undefined {
  const [first, last] = [marks[0], marks.at(-1)];
  if (!first || !last) return undefined;
  const count = counterOf(marks, own);
  const since = (at: number) => count(at, last.at, leg, way);
  const from = Math.max(first.at, last.at - PACE);
  const times = since(from);
  if (times === undefined) return undefined;
  if (more <= 0) return 0;
  // The newest mark since which it was so many times. The further back, the more there were.
  let [far, near] = [-1, marks.length];
  while (near - far > 1) {
    const mid = (far + near) >> 1;
    if ((since(marks[mid]!.at) ?? 0) >= more) far = mid;
    else near = mid;
  }
  return far < 0 ? Infinity : Math.max(last.at - marks[far]!.at, (more * (last.at - from)) / times) / DAY;
}

/**
 * How much of a coin all others together had in AnomaPay at a moment, going by the marks: what lay
 * there without one's own. `have`: what is one's own now. `own`: the own steps that are on the chain.
 */
export function othersHad(marks: Mark[], symbol: string, at: number, own: readonly Step[], have: number): number | undefined {
  const told = marks.filter((m) => m.there?.[symbol] !== undefined);
  // The one before and the one after know it best, and the one that says less is believed.
  const rests = [told.findLast((m) => m.at <= at), told.find((m) => m.at >= at)].flatMap((m) => {
    const all = m?.there?.[symbol];
    if (!m || all === undefined) return [];
    // A step that may lie just before or just after the mark is counted the way that leaves less to the others.
    const since = own.filter((s) => s.at - LAG > m.at || (s.at > m.at && change(s, symbol) < 0));
    const mine = have - addedUp(since)(symbol);
    const rest = all - mine;
    // There cannot lie less than one's own. Whoever says so is mistaken, and then nothing is known.
    return rest < -0.01 * mine ? [] : [Math.max(0, rest)];
  });
  return rests.length ? Math.min(...rests) : undefined;
}
