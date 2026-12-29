// How many others could have done it? That is what hides a step, and not how many hidden records there
// are: a record says nothing of an amount, and one program that moves a grain of dust every day leaves
// hundreds of them. But all money in AnomaPay lies at one address, and everybody can see it grow when
// somebody puts money in. So this counts how many others have put in as much as a trade spends, between
// one's own deposit and that trade: the deposits after one's own, as they say of such systems.
//
// Whoever takes money out has shown how much they had there, too. But they have it there no longer, and
// so they hide no trade. In the four weeks before December 28, 2026, that made all the difference: ten
// dollars or more were taken out 20 times, and only four people put in as much. Only of a payment to an
// ordinary address do they make one of many: there the question is which of all these payments is one's own.
//
// Each deposit names the address that it came from. So every address counts once, however often it puts
// something in: whoever does so ten times hides others no better than once. That one person may have
// several addresses is the only thing that nobody can see.
//
// It goes by the marks of crowd.ts, so it is a rule of thumb. What comes in and leaves again between two
// marks does not count. And as long as no node has told who put something in, it may have been the same
// person every time, or a sale in AnomaPay. So it counts for nobody. And where it would change the answer
// if it did, the number is not known: money without a name must never make anybody look hidden.
import { type Leg, CASH_SYMBOL } from './config.js';
import { FEES, type Mark, grownIn } from './crowd.js';
import { FEW, SOME } from './hiding.js';
import type { Step } from './trail.js';

/** By how much a step changed what the account has of a coin. */
const change = (s: Step, symbol: string) => (s.got?.symbol === symbol ? s.got.amount : 0) - (s.paid?.symbol === symbol ? s.paid.amount : 0);
/** Of every coin: what the steps add up to. */
export const addedUp = (steps: readonly Step[]) => (symbol: string): number => steps.reduce((n, s) => n + change(s, symbol), 0);

/** The time that stands with a step may be the moment the bot heard of it, a little after the chain. */
const LAG = 120_000;

/** Who moves nearly as much counts, too: AnomaPay's fee stays there, and so it shrinks by a little less than somebody has paid. */
const ABOUT = 0.97;

/** From one mark to the next, as far as both say how much there was of a coin. */
interface Stretch {
  from: number;
  to: number;
  /** What others put in and what they took out in it, at the least. */
  came: number;
  left: number;
  /** Who put cash in, and how much, where that is known. */
  by?: Mark['by'];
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
  let by = symbol === CASH_SYMBOL ? b.by : undefined;
  own.forEach((s, i) => {
    // Nobody knows any more what the own steps have moved that the list has forgotten. But who has put cash in is known all the same, and cash without a name makes nobody certain.
    if (s.gone && b.at > s.at && a.at < (own[i + 1]?.at ?? Infinity)) [came, left] = [symbol === CASH_SYMBOL ? came : -Infinity, -Infinity];
    if (s.at < a.at - LAG || s.at > b.at + LAG) return;
    const mine = change(s, symbol);
    if (mine > 0) came -= mine;
    else left += mine;
    if (s.kind === 'in' && mine > 0) by = without(by, mine);
  });
  return { from: a.at, to: b.at, came, left, by, quiet };
}
/** What was put in, but for one's own payment of this much: the one from an own address, or else the smallest that it may have been. */
function without(by: Mark['by'], mine: number): Mark['by'] {
  const fit = by?.filter(([, amount]) => amount >= mine * ABOUT).sort((a, b) => a[1] - b[1]) ?? [];
  const own = fit.find(isMine) ?? fit[0];
  return by?.filter((p) => p !== own);
}

/** Stands in the marks for every address of one's own. None begins like that. */
const ME = '';
const isMine = ([who]: [string, number]) => who === ME;
/**
 * The marks as only the owner of these addresses can read them. What was put in from there is no company, also as long as
 * the account does not show it yet, or once the list of steps has forgotten it.
 */
export function knowing(marks: Mark[], addresses: readonly string[]): Mark[] {
  const own = new Set(addresses.map((a) => a.slice(2, 10).toLowerCase()));
  return marks.map((m) => (m.by?.some(([who]) => own.has(who)) ? { ...m, by: m.by.map(([who, amount]): [string, number] => [own.has(who) ? ME : who, amount]) } : m));
}

/** What others must have done to count: put as much in, or, where a payment is to be one of many, put it in or taken it out. */
export type Way = 'in' | 'either';

/** So many others for certain, and so many if each time of which no node has told who it was were one more. */
type Range = [sure: number, perhaps: number];
/** From so many others on the answer is another one, see hiding.ts. */
const TURNS = [1, SOME, FEW];

/**
 * Counts how many others have put this much in between two moments, going by the marks. With `either` it
 * is how many times others have taken as much out, where that is more. Nothing where the marks do not
 * tell. `own`: the own steps that are on the chain, in order of time. Of each coin the marks are gone
 * through once, however often this is asked.
 */
function rangeOf(marks: Mark[], own: readonly Step[]) {
  const known = new Map<string, Stretch[]>();
  const stretches = (symbol: string): Stretch[] => {
    const told = marks.filter((m) => m.there?.[symbol] !== undefined);
    return told.slice(1).map((m, i) => stretch(told[i]!, m, symbol, own));
  };
  return (from: number, to: number, { symbol, amount }: Leg, way: Way = 'in'): Range | undefined => {
    const all = known.get(symbol) ?? stretches(symbol);
    known.set(symbol, all);
    const enough = Math.max(amount * ABOUT, symbol === CASH_SYMBOL ? FEES : 0);
    const countIn = (some: Stretch[]): Range => {
      const named = new Set(some.flatMap((s) => s.by?.flatMap((p) => (p[1] >= enough && !isMine(p) ? [p[0]] : [])) ?? [])).size;
      const untold = some.filter((s) => !s.by && s.came >= enough).length;
      // Who puts money in and pays it out later has shown the same money twice. So only the larger number counts.
      const left = way === 'in' ? 0 : some.filter((s) => s.left >= enough).length;
      const perhaps = Math.max(named + untold, left);
      // Who has put cash in will be told. Of any other coin nobody can say who bought it, so there each time counts.
      return [symbol === CASH_SYMBOL ? Math.max(named, left) : perhaps, perhaps];
    };
    // Nothing is known of the time since the newest mark.
    const end = Math.min(to, marks.at(-1)?.at ?? 0);
    const around = all.filter((s) => s.from < end && s.to > from);
    // Where nobody did anything in a stretch, nobody did in a part of it either.
    const within = around.filter((s) => (s.from >= from && s.to <= end) || s.quiet);
    if (within.length) return countIn(within);
    // Too short a time to hold two marks. Those who did such a thing around it may have done so within it.
    return around.length && around[0]!.from <= from && around.at(-1)!.to >= end ? [0, countIn(around)[1]] : undefined;
  };
}
/** The same as one number: those that are certain. Nothing where the answer hangs on somebody of whom no node has told yet, unless it is asked how many there are `atLeast`. */
export function counterOf(marks: Mark[], own: readonly Step[], atLeast = false) {
  const count = rangeOf(marks, own);
  return (...question: Parameters<typeof count>): number | undefined => {
    const [sure, perhaps] = count(...question) ?? [undefined, 0];
    return sure === undefined || (!atLeast && TURNS.some((n) => sure < n && n <= perhaps)) ? undefined : sure;
  };
}
/** The same for one question. */
export const company = (marks: Mark[], from: number, to: number, leg: Leg, own: readonly Step[], way?: Way): number | undefined => counterOf(marks, own)(from, to, leg, way);

const DAY = 86_400_000;
/** The pace at which others do so is taken from so many days. */
const PACE = 28 * DAY;
/** What is further away than this many days cannot be foretold: the marks do not go back any further either. */
export const FORESEEN = 35;
/** With all of whom no node has told yet it may take less. More than this many times as long is not said then. */
const LONGER = 1.5;
/**
 * About how many days it takes until `enough` others have done it. Those count who have since the moment `begun`, or from now
 * on. For so many more it takes as long as the last times took, or as long as at the pace of the last weeks, whichever is
 * longer. Held against the first five weeks of AnomaPay V2 on BNB Chain nothing foretold it well, for they were not alike.
 * But this was too short least often, so it is told as a guess. Endless where as many are not known
 * of. Nothing where the marks do not tell, or where that hangs on somebody of whom no node has told yet.
 */
export function daysFor(enough: number, marks: Mark[], leg: Leg, own: readonly Step[], way?: Way, begun?: number): number | undefined {
  const [first, last] = [marks[0], marks.at(-1)];
  if (!first || !last) return undefined;
  const count = rangeOf(marks, own);
  const since = (at: number) => count(at, last.at, leg, way);
  const from = Math.max(first.at, last.at - PACE);
  const lately = since(from);
  const sofar = begun === undefined ? [0, 0] : since(begun);
  if (!lately || !sofar) return undefined;
  const days = (which: 0 | 1) => {
    const more = enough - sofar[which]!;
    if (more <= 0) return 0;
    // The newest mark since which it was so many times. The further back, the more there were.
    let [far, near] = [-1, marks.length];
    while (near - far > 1) {
      const mid = (far + near) >> 1;
      if ((since(marks[mid]!.at)?.[which] ?? 0) >= more) far = mid;
      else near = mid;
    }
    return far < 0 ? Infinity : Math.max(last.at - marks[far]!.at, (more * (last.at - from)) / lately[which]) / DAY;
  };
  const [sure, perhaps] = [days(0), days(1)];
  // What cannot be foretold is all the same.
  return perhaps < FORESEEN && perhaps * LONGER < sure ? undefined : sure;
}

/** How large a part of the money may be without a name when the others are told as numbers: of 39 deposits in four weeks, three. */
const NAMELESS = 0.1;
/**
 * How many people have put in each of these sums, or more, in the four weeks before the newest mark. Nothing as long as it
 * is not known of nearly all of that money who put it in: until then the numbers would be too small.
 */
export function inFourWeeks(marks: Mark[], sums: readonly number[], own: readonly Step[]): number[] | undefined {
  const last = marks.at(-1);
  if (!last) return undefined;
  const from = last.at - PACE;
  const count = counterOf(marks, own);
  const people = sums.flatMap((amount) => count(from, last.at, { symbol: CASH_SYMBOL, amount }) ?? []);
  const grown = grownIn(marks).filter((m) => m.at > from);
  return people.length < sums.length || grown.filter((m) => !m.by).length > grown.length * NAMELESS ? undefined : people;
}

/**
 * How much of a coin all others together had in AnomaPay at a moment, going by the marks: what lay
 * there without one's own. `own`: the own steps that are on the chain. `have`: what is one's own now.
 * Of each coin the marks are gone through once, however often this is asked.
 */
export function othersHad(marks: Mark[], own: readonly Step[], have: (symbol: string) => number) {
  const known = new Map<string, Array<{ at: number; rest?: number }>>();
  const restsOf = (symbol: string) => {
    const now = have(symbol);
    const moves = own.map((s) => ({ at: s.at, by: change(s, symbol) })).filter((s) => s.by);
    return marks.flatMap(({ at, there }) => {
      const all = there?.[symbol];
      if (all === undefined) return [];
      // A step that may lie just before or just after the mark is counted the way that leaves less to the others.
      const mine = moves.reduce((n, s) => (s.at - LAG > at || (s.at > at && s.by < 0) ? n - s.by : n), now);
      const rest = all - mine;
      // There cannot lie less than one's own. Whoever says so is mistaken, and then nothing is known.
      return [{ at, rest: rest < -0.01 * mine ? undefined : Math.max(0, rest) }];
    });
  };
  return (symbol: string, at: number): number | undefined => {
    const told = known.get(symbol) ?? restsOf(symbol);
    known.set(symbol, told);
    // The mark before and the one after know it best, and the one that says less is believed.
    const rests = [told.findLast((m) => m.at <= at), told.find((m) => m.at >= at)].flatMap((m) => m?.rest ?? []);
    return rests.length ? Math.min(...rests) : undefined;
  };
}
