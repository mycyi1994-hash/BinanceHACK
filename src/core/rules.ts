// The limits a person sets for themselves, and the check that runs before every order.

export interface Rules {
  /** Most cash one buy may spend. null = no limit. */
  maxPerTrade: number | null;
  /** Most cash all buys of one day may spend. null = no limit. */
  maxPerDay: number | null;
  /** Ask to sell when a holding is this many percent below its cost. null = no alert. */
  stopLossPct: number | null;
}

export const DEFAULT_RULES: Rules = { maxPerTrade: 100, maxPerDay: 300, stopLossPct: 10 };

export type RuleCheck = { ok: true } | { ok: false; rule: 'maxPerTrade' | 'maxPerDay' | 'balance'; limit: number; wanted: number };

export function checkBuy(rules: Rules, spend: number, spentToday: number, cashBalance: number): RuleCheck {
  if (rules.maxPerTrade !== null && spend > rules.maxPerTrade) {
    return { ok: false, rule: 'maxPerTrade', limit: rules.maxPerTrade, wanted: spend };
  }
  if (rules.maxPerDay !== null && spentToday + spend > rules.maxPerDay) {
    return { ok: false, rule: 'maxPerDay', limit: rules.maxPerDay, wanted: spentToday + spend };
  }
  if (spend > cashBalance) return { ok: false, rule: 'balance', limit: cashBalance, wanted: spend };
  return { ok: true };
}

/** One holding as the bot tracks it: how much, and what was paid for it in cash. */
export interface Position {
  symbol: string;
  amount: number;
  cost: number;
  /** True once the stop alert was sent, so it is not sent again every minute. */
  alerted?: boolean;
}

export interface StopHit {
  symbol: string;
  amount: number;
  cost: number;
  value: number;
  changePct: number;
}

/** Holdings whose value fell to the stop line and that were not alerted yet. */
export function stopHits(rules: Rules, positions: Position[], priceOf: (symbol: string) => number | undefined): StopHit[] {
  if (rules.stopLossPct === null) return [];
  const hits: StopHit[] = [];
  for (const p of positions) {
    const price = priceOf(p.symbol);
    if (price === undefined || p.amount <= 0 || p.cost <= 0 || p.alerted) continue;
    const value = p.amount * price;
    const changePct = (value / p.cost - 1) * 100;
    if (changePct <= -rules.stopLossPct) hits.push({ symbol: p.symbol, amount: p.amount, cost: p.cost, value, changePct });
  }
  return hits;
}

/** Updates a holding after a buy (adds amount and cost) or a sell (removes the same share of both). */
export function applyFill(positions: Position[], fill: { side: 'buy' | 'sell'; symbol: string; amount: number; cash: number }): Position[] {
  const rest = positions.filter((p) => p.symbol !== fill.symbol);
  const cur = positions.find((p) => p.symbol === fill.symbol) ?? { symbol: fill.symbol, amount: 0, cost: 0 };
  if (fill.side === 'buy') {
    return [...rest, { symbol: fill.symbol, amount: cur.amount + fill.amount, cost: cur.cost + fill.cash, alerted: false }];
  }
  const left = Math.max(0, cur.amount - fill.amount);
  if (left <= cur.amount * 1e-9) return rest;
  return [...rest, { ...cur, amount: left, cost: cur.cost * (left / cur.amount) }];
}
