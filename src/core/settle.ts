// Orders on their way, and a balance that has just changed: which of them does the change stand for?

/**
 * The set of waiting orders whose amounts come nearest to what moved. With one order waiting that
 * is this order or none. With several of the same coin, one change is never counted twice.
 */
export function settledBy<T extends { units: number }>(waiting: T[], moved: number): T[] {
  // More than a handful of orders for one coin at the same moment does not happen; what is left out
  // here is looked at again with the next picture.
  const few = waiting.slice(0, 8);
  let best: T[] = [];
  let off = Infinity;
  for (let set = 1; set < 1 << few.length; set++) {
    const chosen = few.filter((_, i) => set & (1 << i));
    const sum = total(chosen);
    // Prices move while an order is on its way. Half of what was expected is not the same trade any more.
    if (moved < sum * 0.5) continue;
    const miss = Math.abs(moved - sum);
    if (miss < off) [best, off] = [chosen, miss];
  }
  return best;
}

export const total = (list: Array<{ units: number }>): number => list.reduce((sum, x) => sum + x.units, 0);

/** Shares out what moved among the orders it stands for, by size. When far more moved than they explain, each gets what it expected. */
export function shareOut<T extends { units: number }>(settled: T[], moved: number): Array<T & { got: number }> {
  const sum = total(settled);
  const factor = moved > sum * 1.5 || moved < sum * 0.5 ? 1 : moved / sum;
  return settled.map((x) => ({ ...x, got: x.units * factor }));
}
