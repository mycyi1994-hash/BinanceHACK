// What an account holds and what that cost. The amounts are the chain's, read with the view-only
// keys. The costs are replayed from the account's own past, as long as that adds up to what is there.
import { CASH_SYMBOL } from './config.js';
import { costsOf } from './history.js';
import type { Position } from './rules.js';
import type { Step } from './trail.js';

const same = (a: number, b: number) => Math.abs(a - b) <= Math.max(Math.abs(a), Math.abs(b)) * 1e-6;

/**
 * `prev`: the picture before this one. It knows which lines were told already. Coins that somebody
 * sent have no cost of their own: they count with what they were worth when they came. Where even
 * that is not known, for a part of them or for all, the cost is 0, and then nothing is said about gain or loss.
 */
export function holdingsOf(prev: Position[], seen: Record<string, number>, steps: Step[], priceOf: (symbol: string) => number | undefined): Position[] {
  const replayed = new Map(costsOf(steps).map((p) => [p.symbol, p]));
  return Object.entries(seen).flatMap(([symbol, amount]): Position[] => {
    if (symbol === CASH_SYMBOL || !(amount > 0)) return [];
    const old = prev.find((p) => p.symbol === symbol);
    const known = replayed.get(symbol);
    const before = old?.amount ?? 0;
    const grew = amount > before && !same(amount, before);
    const price = priceOf(symbol);
    const guessed = !grew ? (old?.cost ?? 0) * Math.min(1, amount / before) : price === undefined || old?.cost === 0 ? 0 : (old?.cost ?? 0) + (amount - before) * price;
    // More than before: a new buy arms both lines again.
    return [{ symbol, amount, cost: known && same(known.amount, amount) ? known.cost : guessed, alerted: !grew && old?.alerted === true, cheered: !grew && old?.cheered === true }];
  });
}
