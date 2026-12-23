// What an account has done, written down the way the public record would show it: what was paid
// and what came back, never whose it was. The stranger's view and the list of past trades are
// both made from this, in the bot and on the phone.
import { CASH_SYMBOL } from './config.js';
import { marksBetween } from './crowd.js';
import { type Arrival, type Hiding, RECORDS_PER_DEPOSIT, RECORDS_PER_TRADE, howHidden } from './hiding.js';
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

/**
 * How easily could a stranger put the last trade together with the last money that came in?
 * `between` counts all hidden records added between two moments; the account's own are taken off.
 * `forNow`: ask about a trade right now, whatever was traded before.
 */
export async function assess(trail: Step[], now: number, between?: (from: number, to: number) => Promise<number>, forNow = false): Promise<Verdict | undefined> {
  const came = arrivals(trail);
  const trade = lastTrade(trail);
  if (!trade && came.length === 0) return undefined;
  const newest = came.at(-1);
  const about = !forNow && trade && !(newest && newest.at > trade.at) ? 'trade' : 'now';
  const at = about === 'trade' ? trade!.at : now;
  const from = came.filter((a) => a.at <= at).at(-1)?.at;
  let others: number | undefined;
  // Records are only counted between full ten minutes, so the own ones are taken off for the same stretch.
  const marks = from === undefined ? undefined : marksBetween(from, at);
  if (marks && between) {
    const own = trail.filter((s) => s.at > marks.from && s.at <= marks.to).reduce((sum, s) => sum + (s.kind === 'in' ? RECORDS_PER_DEPOSIT : RECORDS_PER_TRADE), 0);
    others = await between(marks.from, marks.to).then((n) => Math.max(0, n - own)).catch(() => undefined);
  }
  return { about, hiding: howHidden({ at, cash: about === 'trade' ? cashOf(trade!) : 0 }, came, others) };
}
