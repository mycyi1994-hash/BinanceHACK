// How easily could a stranger guess that a trade was yours? The public record of an AnomaPay
// trade carries no name, but it does carry the time and the amount. Money that comes in from
// your address and a trade that follows a minute later are easy to put together, above all when
// nobody else used AnomaPay in between. This file turns that into an honest, plain answer.
// It is a rule of thumb, not a proof, and every place that shows it says so.

/** Hidden records an own deposit and an own trade add. Measured on BNB Chain: 1 and 4. */
export const RECORDS_PER_DEPOSIT = 1;
export const RECORDS_PER_TRADE = 4;
/** About how many trades leave that many records. People understand trades. */
export const tradesIn = (records: number): number => Math.round(records / RECORDS_PER_TRADE);
/** From this many records by other people in between, the bot calls it a good moment. */
export const GOOD_COMPANY = 20;
/** Fewer than this many are as good as none: hardly more than one trade. */
export const ALONE = 5;
/** A trade within so many minutes is easy to put together, whoever else was there. */
const SOON = 30;
/** And within so many when nobody knows whether anybody else was there. */
const SOON_ALONE = 360;

/** Amounts that many people use: a trade of 10 says less about you than one of 13.37. */
export const ROUND_AMOUNTS = [5, 10, 25, 50];

export type Level = 'easy' | 'possible' | 'hard';

export interface Hiding {
  level: Level;
  /** What decides it, most telling first. */
  why: 'minutes-after' | 'nobody-else' | 'few-others' | 'same-amount' | 'mixed-in' | 'no-deposit';
  /** Minutes from the last deposit to the trade. */
  minutes?: number;
  /** Hidden records other people added in that time, as far as they could be counted: never more than there were. */
  others?: number;
}

export interface Arrival {
  at: number;
  /** Cash that came in. */
  amount: number;
}

/**
 * `trade`: when it happened (or now, for a trade being considered) and its cash value.
 * `others`: records other people added between the last deposit and the trade, if known.
 */
export function howHidden(trade: { at: number; cash: number }, arrivals: Arrival[], others?: number): Hiding {
  const last = arrivals.filter((a) => a.at <= trade.at).sort((a, b) => b.at - a.at)[0];
  if (!last) return { level: 'possible', why: 'no-deposit', others };
  const minutes = Math.max(0, Math.round((trade.at - last.at) / 60_000));
  if (others !== undefined && others < ALONE) return { level: 'easy', why: 'nobody-else', minutes, others };
  if (minutes < (others === undefined ? SOON_ALONE : SOON)) return { level: 'easy', why: 'minutes-after', minutes, others };
  if (trade.cash >= last.amount * 0.9 && trade.cash <= last.amount * 1.1) return { level: 'possible', why: 'same-amount', minutes, others };
  if (others === undefined || others < GOOD_COMPANY * 5) return { level: 'possible', why: 'few-others', minutes, others };
  return { level: 'hard', why: 'mixed-in', minutes, others };
}
