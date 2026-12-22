// Keeps the bot's picture of an account in step with what the chain shows.
// Amounts always come from the chain (read with the see-only keys). What the chain cannot tell
// is what a holding cost, so that is worked out from how the balances moved between two looks:
// cash went down while a token went up = a buy at that cash price, and so on.
import type { Position } from './rules.js';

export interface Ledger {
  cash: number;
  positions: Position[];
}

export interface Reconciled extends Ledger {
  /** Cash that arrived while no holding changed: a deposit or a payment from someone. 0 if none. */
  cashIn: number;
}

const same = (a: number, b: number) => Math.abs(a - b) <= Math.max(Math.abs(a), Math.abs(b)) * 1e-9;

export function reconcile(prev: Ledger, seen: Record<string, number>, cashSymbol: string, priceOf: (symbol: string) => number | undefined): Reconciled {
  const cash = seen[cashSymbol] ?? 0;
  const cashDelta = cash - prev.cash;
  const symbols = new Set([...prev.positions.map((p) => p.symbol), ...Object.keys(seen)]);
  symbols.delete(cashSymbol);

  const positions: Position[] = [];
  const grown: Array<{ position: Position; delta: number }> = [];
  let anySold = false;
  for (const symbol of symbols) {
    const old = prev.positions.find((p) => p.symbol === symbol);
    const before = old?.amount ?? 0;
    const now = seen[symbol] ?? 0;
    if (now <= 0) {
      anySold ||= before > 0;
    } else if (old && same(now, before)) {
      positions.push({ ...old, amount: now });
    } else if (old && now < before) {
      // Part of it left: the same share of its cost leaves with it.
      anySold = true;
      positions.push({ ...old, amount: now, cost: old.cost * (now / before) });
    } else {
      // More than before: a new buy re-arms both alerts.
      const position: Position = { symbol, amount: now, cost: old?.cost ?? 0, alerted: false, cheered: false };
      positions.push(position);
      grown.push({ position, delta: now - before });
    }
  }

  const spent = cashDelta < 0 ? -cashDelta : 0;
  const values = grown.map((g) => {
    const price = priceOf(g.position.symbol);
    return price === undefined ? undefined : g.delta * price;
  });
  const total = values.reduce<number>((sum, v) => sum + (v ?? 0), 0);
  grown.forEach((g, i) => {
    const value = values[i];
    // Normally the cash that left is the cost. When that is far from the market value (a withdrawal
    // and a gift in the same minute, say), or no cash left at all, the market value is used.
    const share = grown.length === 1 ? spent : total > 0 && value !== undefined ? spent * (value / total) : spent / grown.length;
    const plausible = value === undefined || (share <= value * 2 && share >= value / 2);
    g.position.cost += spent > 0 && plausible ? share : (value ?? 0);
  });

  // Cash that rises together with a holding is change coming back from a trade, not a deposit.
  return { cash, positions, cashIn: cashDelta > 0.005 && !anySold && grown.length === 0 ? cashDelta : 0 };
}
