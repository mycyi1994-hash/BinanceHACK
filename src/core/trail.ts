// What an account has done, written down the way the public record would show it: what was paid
// and what came back, never whose it was. The stranger's view and the list of past trades are
// both made from this, in the bot and on the phone.
import { CASH_SYMBOL } from './config.js';
import { type Arrival, type Hiding, RECORDS_PER_DEPOSIT, RECORDS_PER_TRADE, howHidden } from './hiding.js';
import type { Leg } from './outside.js';

export interface Step {
  /** `in`: money came in from an ordinary address. `out`: money left to one. Both are in the open. */
  kind: 'in' | 'trade' | 'out';
  at: number;
  paid?: Leg;
  got?: Leg;
  /** The transaction on BNB Chain, when it is known. */
  hash?: string;
  /** The chain itself showed this, not only the phone's word. */
  seen?: boolean;
}

/** How many steps are kept. Older ones are forgotten. */
const KEEP = 30;

/** Adds a step in order of time and drops the oldest ones. */
export function remember(trail: Step[] | undefined, step: Step): Step[] {
  return [...(trail ?? []), step].sort((a, b) => a.at - b.at).slice(-KEEP);
}

export const sideOf = (s: Step): 'buy' | 'sell' => (s.paid?.symbol === CASH_SYMBOL ? 'buy' : 'sell');
export const lastTrade = (trail: Step[]): Step | undefined => trail.filter((s) => s.kind === 'trade').at(-1);
const cashOf = (s: Step): number => (sideOf(s) === 'buy' ? s.paid?.amount : s.got?.amount) ?? 0;
const arrivals = (trail: Step[]): Arrival[] => trail.filter((s) => s.kind === 'in').map((s) => ({ at: s.at, amount: s.got?.amount ?? 0 }));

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
  if (from !== undefined && between) {
    const own = RECORDS_PER_DEPOSIT + trail.filter((s) => s.kind !== 'in' && s.at >= from && s.at <= at).length * RECORDS_PER_TRADE;
    others = await between(from, at).then((n) => Math.max(0, n - own)).catch(() => undefined);
  }
  return { about, hiding: howHidden({ at, cash: about === 'trade' ? cashOf(trade!) : 0 }, came, others) };
}
