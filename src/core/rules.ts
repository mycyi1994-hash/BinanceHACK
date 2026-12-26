// The limits a person sets for themselves, the check that runs before every order, and the
// moments at which the bot speaks first. Nothing here trades.

export interface Rules {
  /** Most cash one buy may spend. null = no limit. */
  maxPerTrade: number | null;
  /** Most cash all buys of one day may spend. null = no limit. */
  maxPerDay: number | null;
  /** Ask to sell when a holding is this many percent below its cost. null = no alert. */
  stopLossPct: number | null;
  /** Ask to sell when a holding is this many percent above its cost. null = no alert. */
  takeProfitPct: number | null;
}

export const DEFAULT_RULES: Rules = { maxPerTrade: 100, maxPerDay: 300, stopLossPct: 10, takeProfitPct: 50 };

/** What the chat and the phone offer to choose from. "No limit" and "off" come on top. */
export const RULE_CHOICES: Record<keyof Rules, number[]> = { maxPerTrade: [30, 50, 100, 300], maxPerDay: [100, 300, 500, 1000], stopLossPct: [5, 10, 20, 30], takeProfitPct: [20, 50, 100, 200] };

export const isRuleName = (x: string | undefined): x is keyof Rules => x !== undefined && Object.hasOwn(RULE_CHOICES, x);

/** Whether this can be set: a limit that exists, and a sensible number for it or none at all. No coin falls by more than all of it. */
export const isRule = (rule: string, value: unknown): rule is keyof Rules =>
  Object.hasOwn(RULE_CHOICES, rule) && (value === null || (typeof value === 'number' && value > 0 && (rule === 'stopLossPct' ? value < 100 : value <= 1_000_000)));

/** A number of one's own for a limit, the way people type it: "200", "$75", "-15%". Percent are no money, and money is no percent. */
export function ruleIn(rule: keyof Rules, text: string): number | undefined {
  const tidy = text.normalize('NFKC').trim().toLowerCase().replace(/(?<=\d),(?=\d{3}(?!\d))/g, '');
  const [, dollar, n, unit] = /^(?:[-+−]\s?)?(\$?)\s?(\d+(?:\.\d+)?)\s?(%|\$|usdt|usd|dollars?|bucks?|percent|pct|달러|불|퍼센트|프로)?$/.exec(tidy) ?? [];
  if (n === undefined) return undefined;
  const percent = unit !== undefined && /^(?:%|percent|pct|퍼센트|프로)$/.test(unit);
  const money = dollar !== '' || (unit !== undefined && !percent);
  return (rule === 'maxPerTrade' || rule === 'maxPerDay' ? percent : money) ? undefined : Number(n);
}

/** The limit that a buy of this size would go over, if there is one. */
export function limitBroken(rules: Rules, spend: number, spentToday: number): { rule: 'maxPerTrade' | 'maxPerDay'; limit: number } | undefined {
  // Added up by a computer, 4.40, 64.40 and 31.20 are a hair more than 100.
  const over = (sum: number, limit: number | null): limit is number => limit !== null && sum - limit > 0.001;
  if (over(spend, rules.maxPerTrade)) return { rule: 'maxPerTrade', limit: rules.maxPerTrade };
  if (over(spentToday + spend, rules.maxPerDay)) return { rule: 'maxPerDay', limit: rules.maxPerDay };
  return undefined;
}

/** One holding as the bot tracks it: how much, and what was paid for it in cash. */
export interface Position {
  symbol: string;
  amount: number;
  cost: number;
  /** True once the stop alert was sent, so it is not sent again every minute. Cleared when the holding recovers. */
  alerted?: boolean;
  /** The same for the profit alert. */
  cheered?: boolean;
}

export interface LineHit {
  line: 'stop' | 'profit';
  symbol: string;
  cost: number;
  value: number;
  changePct: number;
}

/** A tenth less than 10 is 9, but to a computer that is a hair less than a tenth. */
const HAIR = 1e-9;
/** A holding that has cost less than this is a crumb that a sale has left: worth less than the fee for selling it, so nobody can act on news of it. */
const CRUMB = 0.05;

/** Holdings whose value reached the stop line or the profit line and that were not told yet. */
export function lineHits(rules: Rules, positions: readonly Position[], priceOf: (symbol: string) => number | undefined): LineHit[] {
  const hits: LineHit[] = [];
  for (const p of positions) {
    const price = priceOf(p.symbol);
    if (price === undefined || p.amount <= 0 || p.cost < CRUMB) continue;
    const value = p.amount * price;
    const changePct = (value / p.cost - 1) * 100;
    const at = { symbol: p.symbol, cost: p.cost, value, changePct };
    if (rules.stopLossPct !== null && !p.alerted && changePct <= HAIR - rules.stopLossPct) hits.push({ line: 'stop', ...at });
    else if (rules.takeProfitPct !== null && !p.cheered && changePct >= rules.takeProfitPct - HAIR) hits.push({ line: 'profit', ...at });
  }
  return hits;
}

/**
 * Lines that were told and may be told again: the holding has come halfway back to what it cost.
 * Without this the bot would warn once and then stay silent through every later fall.
 */
export function recovered(rules: Rules, positions: readonly Position[], priceOf: (symbol: string) => number | undefined): Array<{ symbol: string; line: LineHit['line'] }> {
  return positions.flatMap((p): Array<{ symbol: string; line: LineHit['line'] }> => {
    const price = priceOf(p.symbol);
    if (price === undefined || p.cost <= 0) return [];
    const changePct = ((p.amount * price) / p.cost - 1) * 100;
    if (p.alerted && changePct > -(rules.stopLossPct ?? 0) / 2) return [{ symbol: p.symbol, line: 'stop' as const }];
    if (p.cheered && changePct < (rules.takeProfitPct ?? 0) / 2) return [{ symbol: p.symbol, line: 'profit' as const }];
    return [];
  });
}

/**
 * Updates a holding after a buy (adds amount and cost) or a sell (removes the same share of both). A
 * cost of NaN stands for one that nobody knows. It stays unknown until none of the holding is left.
 */
export function applyFill(positions: readonly Position[], fill: { side: 'buy' | 'sell'; symbol: string; amount: number; cash: number }): Position[] {
  const rest = positions.filter((p) => p.symbol !== fill.symbol);
  const cur = positions.find((p) => p.symbol === fill.symbol) ?? { symbol: fill.symbol, amount: 0, cost: 0 };
  if (fill.side === 'buy') {
    return [...rest, { symbol: fill.symbol, amount: cur.amount + fill.amount, cost: cur.cost + fill.cash, alerted: false, cheered: false }];
  }
  const left = Math.max(0, cur.amount - fill.amount);
  if (left <= cur.amount * 1e-9) return rest;
  return [...rest, { ...cur, amount: left, cost: cur.cost * (left / cur.amount) }];
}
