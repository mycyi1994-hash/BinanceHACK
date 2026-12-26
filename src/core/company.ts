// How many others could have done it? That is what hides a step, and not how many hidden records there
// are: a record says nothing of an amount, and one program that moves a grain of dust every day leaves
// hundreds of them. But all money in AnomaPay lies at one address. It grows when somebody puts money
// in and shrinks when somebody spends some, in front of everybody. Whoever does either has shown how
// much they have there. So this counts how many times others have shown, between one's deposit and
// one's trade, that they have as much as is spent in it.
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

/** Who puts in or spends nearly as much counts, too: AnomaPay's fee stays there, and so it shrinks by a little less than somebody has spent. */
const ABOUT = 0.97;
/** Smaller moves of cash than this are fees. */
const FEES = 0.2;

type Stretch = [from: Mark, to: Mark];
/** From one mark to the next, as far as both say how much there was of a coin. */
const stretches = (marks: Mark[], symbol: string): Stretch[] => {
  const told = marks.filter((m) => m.there?.[symbol] !== undefined);
  return told.slice(1).map((m, i) => [told[i]!, m]);
};

/**
 * What others put in and what they took out in a stretch, at the least. Whatever may have been an own
 * step in it, or just outside, is taken off, and nothing is ever added for one: it might have come at
 * another time than was written down. `own`: in order of time.
 */
function moved([a, b]: Stretch, symbol: string, own: readonly Step[]): [came: number, left: number] {
  // Nobody knows any more what the own steps have moved that the list has forgotten.
  if (own.some((s, i) => s.gone && b.at > s.at && a.at < (own[i + 1]?.at ?? Infinity))) return [0, 0];
  const more = b.there![symbol]! - a.there![symbol]!;
  const mine = own.filter((s) => s.at >= a.at - LAG && s.at <= b.at + LAG).map((s) => change(s, symbol));
  const sum = (some: number[]) => some.reduce((n, x) => n + x, 0);
  return [more - sum(mine.filter((n) => n > 0)), -more + sum(mine.filter((n) => n < 0))];
}

/**
 * So many times others have shown between two moments that they have this much there, going by the
 * marks: by putting it in, or by spending it. Nothing where the marks do not tell. `own`: the own
 * steps that are on the chain, in order of time.
 */
export function company(marks: Mark[], from: number, to: number, { symbol, amount }: Leg, own: readonly Step[]): number | undefined {
  const enough = Math.max(amount * ABOUT, symbol === CASH_SYMBOL ? FEES : 0);
  const times = (some: Stretch[]) => {
    const each = some.map((s) => moved(s, symbol, own));
    // Who puts money in and spends it later has shown the same money twice. So only the larger number counts.
    return Math.max(...[0, 1].map((way) => each.filter((m) => m[way]! >= enough).length));
  };
  // Nothing is known of the time since the newest mark.
  const end = Math.min(to, marks.at(-1)?.at ?? 0);
  const all = stretches(marks, symbol);
  const within = all.filter(([a, b]) => a.at >= from && b.at <= end);
  if (within.length) return times(within);
  // Too short a time to hold two marks. But where nobody did such a thing around it, nobody did within it.
  const around = all.filter(([a, b]) => a.at < end && b.at > from);
  return around.length && around[0]![0].at <= from && around.at(-1)![1].at >= end && !times(around) ? 0 : undefined;
}

const DAY = 86_400_000;
/** The pace at which others do so is taken from so many days. */
const PACE = 28 * DAY;
/** What is further away than this many days cannot be foretold: the marks do not go back any further either. */
export const FORESEEN = 35;
/**
 * About how many days it takes until others have shown it `more` times again, if they go on as they
 * did in the last weeks. Held against the first five weeks of AnomaPay V2 on BNB Chain that was right
 * to within a factor of two about three times out of five, so it is told as a guess. Endless as long
 * as nobody does so at all. Nothing where the marks do not tell.
 */
export function daysFor(more: number, marks: Mark[], leg: Leg, own: readonly Step[]): number | undefined {
  const [first, last] = [marks[0], marks.at(-1)];
  if (!first || !last) return undefined;
  const since = Math.max(first.at, last.at - PACE);
  const times = company(marks, since, last.at, leg, own);
  if (times === undefined) return undefined;
  return more > 0 ? (more * (last.at - since)) / DAY / times : 0;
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
