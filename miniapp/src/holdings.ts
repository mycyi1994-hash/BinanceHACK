// What an account holds at the prices of now: the figures behind the balance on the home screen.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, exactUnits, numberOf, tokenCalled, tradableTokens } from '../../src/core/config';
import type { Market } from '../../src/core/market';
import type { Balances } from './purse';

/** A coin and what one of it costs, whether or not the account has any. */
export interface Quoted extends Partial<Market> {
  symbol: string;
  token: TokenInfo;
}

export interface Holding extends Quoted {
  units: bigint;
  amount: number;
  /** How much of it can be used now. A step on its way has the rest tied up. */
  free: number;
  /** Both in cash. Missing when no price came in, or when the cost is not known for certain. */
  value?: number;
  cost?: number;
}

/** Whether it can be sold, or more of it bought. A coin that AnomaPay does not trade right now can only be kept or sent. */
export const isTraded = ({ symbol, token }: Quoted): boolean => symbol !== CASH_SYMBOL && token.swapProviders.length > 0;

/** The coins on offer whose price has moved most in 24 hours, up or down. */
export const moversOf = (chain: ChainSettings, market: Record<string, Market>, most: number): Quoted[] =>
  tradableTokens(chain)
    .flatMap((token) => (token.symbol !== CASH_SYMBOL && market[token.symbol]?.day !== undefined ? [{ symbol: token.symbol, token, ...market[token.symbol] }] : []))
    .sort((a, b) => Math.abs(b.day!) - Math.abs(a.day!))
    .slice(0, most);

/** What so much of a coin has cost, the fee for buying it included. Nothing where that is not known for certain. */
export function costOf({ costs, owned }: Pick<Balances, 'owned' | 'costs'>, token: TokenInfo, much: number): number | undefined {
  const all = costs.get(token.symbol);
  return all && all * Math.min(1, much / numberOf(owned.get(token.symbol) ?? 0n, token));
}

export interface Picture {
  /** Cash first, then the most valuable. */
  holdings: Holding[];
  total: number;
  /** What of that total a step on its way has tied up, as far as there are prices. */
  tied: number;
  /** Some coin has no price right now and is not in the total. */
  unpriced: boolean;
  /** Over the holdings whose cost is known. */
  profit?: { money: number; pct: number };
}

/** `usable`: what of it can be used now. */
export function pictureOf(chain: ChainSettings, { owned, costs }: Pick<Balances, 'owned' | 'costs'>, market: Record<string, Market>, usable = owned): Picture {
  const holdings = [...owned].flatMap(([symbol, units]): Holding[] => {
    const token = tokenCalled(chain, symbol);
    if (!token || units <= 0n) return [];
    const amount = Number(exactUnits(units, token.decimals));
    const has = { symbol, token, units, amount, free: Math.min(amount, Number(exactUnits(usable.get(symbol) ?? 0n, token.decimals))) };
    if (symbol === CASH_SYMBOL) return [{ ...has, price: 1, value: amount }];
    const m = market[symbol];
    return [{ ...has, ...m, value: m && amount * m.price, cost: costs.get(symbol) }];
  });
  holdings.sort((a, b) => Number(b.symbol === CASH_SYMBOL) - Number(a.symbol === CASH_SYMBOL) || (b.value ?? -1) - (a.value ?? -1));
  const told = holdings.filter((h) => h.cost && h.value !== undefined);
  const cost = told.reduce((sum, h) => sum + h.cost!, 0);
  const money = told.reduce((sum, h) => sum + h.value!, 0) - cost;
  return {
    holdings,
    total: holdings.reduce((sum, h) => sum + (h.value ?? 0), 0),
    tied: holdings.reduce((sum, h) => sum + (h.value ?? 0) * (1 - h.free / h.amount), 0),
    unpriced: holdings.some((h) => h.value === undefined),
    profit: cost > 0 ? { money, pct: (money / cost) * 100 } : undefined,
  };
}
