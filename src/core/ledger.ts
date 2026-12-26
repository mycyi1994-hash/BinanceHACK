// What an account holds and what that cost. The amounts are the chain's, read with the view-only
// keys. The costs are replayed from the account's own past, as long as that adds up to what is there.
import { CASH_SYMBOL } from './config.js';
import { costsOf } from './history.js';
import type { Position } from './rules.js';
import type { Step } from './trail.js';

const same = (a: number, b: number) => Math.abs(a - b) <= Math.max(Math.abs(a), Math.abs(b)) * 1e-6;

/** What a holding cost, guessed from the last picture of it. 0: nobody can say. */
function guessedCost(old: Position | undefined, amount: number, grew: boolean, price: number | undefined): number {
  const { amount: before, cost } = old ?? { amount: 0, cost: 0 };
  // What has gone took its share of the cost with it.
  if (!grew) return cost * Math.min(1, amount / before);
  // For a part of them nobody knows what it was worth.
  if (price === undefined || old?.cost === 0) return 0;
  return cost + (amount - before) * price;
}

/**
 * `prev`: the picture before this one. It knows which lines were told already. Coins that somebody
 * sent have no cost of their own: they count with what they were worth when they came. Where even
 * that is not known, for a part of them or for all, the cost is 0, and then nothing is said about gain or loss.
 */
export function holdingsOf(prev: readonly Position[], seen: Record<string, number>, steps: readonly Step[], priceOf: (symbol: string) => number | undefined): Position[] {
  const replayed = new Map(costsOf(steps).map((p) => [p.symbol, p]));
  return Object.entries(seen).flatMap(([symbol, amount]): Position[] => {
    if (symbol === CASH_SYMBOL || !(amount > 0)) return [];
    const old = prev.find((p) => p.symbol === symbol);
    const known = replayed.get(symbol);
    const before = old?.amount ?? 0;
    const grew = amount > before && !same(amount, before);
    // More than before: a new buy arms both lines again.
    return [{ symbol, amount, cost: known && same(known.amount, amount) ? known.cost : guessedCost(old, amount, grew, priceOf(symbol)), alerted: !grew && old?.alerted === true, cheered: !grew && old?.cheered === true }];
  });
}
