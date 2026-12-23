// What an account has done, written down the way the public record would show it: what was paid
// and what came back, never whose it was. The stranger's view and the list of past trades are
// both made from this, in the bot and on the phone.
import { CASH_SYMBOL } from './config.js';
import { type Mark, type Stretch, around } from './crowd.js';
import { ALONE, type Arrival, type Hiding, RECORDS_PER_DEPOSIT, RECORDS_PER_TRADE, howHidden } from './hiding.js';
import type { Leg } from './outside.js';

export interface Step {
  /**
   * `in`: money came in. `out`: money left. With an ordinary address at the other end both are in
   * the open; with another AnomaPay account neither is. The account's own records do not tell
   * which it was, so a screen has to say "may be in the open" where it does not know better.
   */
  kind: 'in' | 'trade' | 'out';
  at: number;
  paid?: Leg;
  got?: Leg;
  /** The transaction on BNB Chain, when it is known. */
  hash?: string;
  /** For `out`, when it is known: whether it went to an ordinary address, in the open. */
  open?: boolean;
}

/** How many steps are kept. Older ones are forgotten. */
const KEEP = 30;

/** The newest steps, in order of time. */
export function recent(steps: Step[]): Step[] {
  const all = [...steps].sort((a, b) => a.at - b.at);
  const kept = all.slice(-KEEP);
  // How well a trade is hidden is judged from the last money that came in, however long ago that was.
  const came = kept.some((s) => s.kind === 'in') ? undefined : all.findLast((s) => s.kind === 'in');
  return came ? [came, ...kept.slice(1)] : kept;
}

export const remember = (trail: Step[] | undefined, step: Step): Step[] => recent([...(trail ?? []), step]);

/** What the account did, by its own records, that its trail does not know yet. A full trail has dropped what is older than it. */
export function missingIn(trail: Step[], steps: Step[]): Step[] {
  const known = new Set(trail.map((s) => s.hash));
  const since = trail.length < KEEP ? -Infinity : trail[1].at;
  return steps.filter((s) => s.at >= since && !known.has(s.hash));
}

export const sideOf = (s: Step): 'buy' | 'sell' => (s.paid?.symbol === CASH_SYMBOL ? 'buy' : 'sell');
export const lastTrade = (trail: Step[]): Step | undefined => trail.filter((s) => s.kind === 'trade').at(-1);
const cashOf = (s: Step): number => (sideOf(s) === 'buy' ? s.paid?.amount : s.got?.amount) ?? 0;
const arrivals = (trail: Step[]): Arrival[] => trail.flatMap((s) => (s.kind === 'in' && s.got?.symbol === CASH_SYMBOL ? [{ at: s.at, amount: s.got.amount }] : []));

export interface Verdict {
  /** `trade`: about the last trade. `now`: money came in and nothing was traded since, so about a trade right now. */
  about: 'trade' | 'now';
  hiding: Hiding;
}

/** The time that stands with a step may be the moment the bot heard of it, a little after the chain. */
const LAG = 120_000;

/**
 * Hidden records that other people added between two moments, going by the marks: never more than
 * there were, and nothing where the marks do not tell. `own`: the own steps that are on the chain.
 */
export function company(marks: Mark[], from: number, to: number, own: Step[]): number | undefined {
  /** The own ones among them are taken off. `wide`: also those that may lie just outside. */
  const others = ([a, b]: Stretch, wide: number) =>
    Math.max(0, own.reduce((rest, s) => (s.at > a.at - wide && s.at <= b.at + wide ? rest - (s.kind === 'in' ? RECORDS_PER_DEPOSIT : RECORDS_PER_TRADE) : rest), b.total - a.total));
  // Nothing is known of the time since the newest mark.
  const { inner, outer } = around(marks, from, Math.min(to, marks.at(-1)!.at));
  if (inner) return others(inner, LAG);
  // Too short a time to hold two marks. But where next to nothing was added around it, next to nothing was within it.
  return outer && others(outer, -LAG) < ALONE ? 0 : undefined;
}

export interface Circumstances {
  /** How many hidden records there were at certain moments. */
  marks?: Mark[];
  /** The trail is one of practice: nothing of it is among the records that were counted. */
  practice?: boolean;
  /** Ask about a trade right now, whatever was traded before. */
  forNow?: boolean;
}

/** How easily could a stranger put the last trade together with the last money that came in? */
export function assess(trail: Step[], now: number, { marks, practice, forNow }: Circumstances = {}): Verdict | undefined {
  const came = arrivals(trail);
  const trade = lastTrade(trail);
  if (!trade && came.length === 0) return undefined;
  const newest = came.at(-1);
  const about = !forNow && trade && !(newest && newest.at > trade.at) ? 'trade' : 'now';
  const at = about === 'trade' ? trade!.at : now;
  const from = came.filter((a) => a.at <= at).at(-1)?.at;
  const others = marks && from !== undefined ? company(marks, from, at, practice ? [] : trail) : undefined;
  return { about, hiding: howHidden({ at, cash: about === 'trade' ? cashOf(trade!) : 0 }, came, others) };
}
