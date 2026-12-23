// What an account holds at the prices of now: the figures behind the balance on the home screen.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, exactUnits, tokenCalled } from '../../src/core/config';
import type { Market } from '../../src/core/market';
import type { Balances } from './purse';

export interface Holding {
  symbol: string;
  token: TokenInfo;
  units: bigint;
  amount: number;
  /** All in cash. Missing when no price came in, or when the cost is not known for certain. */
  price?: number;
  value?: number;
  cost?: number;
  /** Change of the price over the last 24 hours, in percent. */
  day?: number;
}

/** Whether it can be sold, or more of it bought. A coin that AnomaPay does not trade right now can only be kept or sent. */
export const isTraded = ({ symbol, token }: Holding): boolean => symbol !== CASH_SYMBOL && token.swapProviders.length > 0;

export interface Picture {
  /** Cash first, then the most valuable. */
  holdings: Holding[];
  total: number;
  /** Some coin has no price right now and is not in the total. */
  unpriced: boolean;
  /** Over the holdings whose cost is known. */
  profit?: { money: number; pct: number };
}

export function pictureOf(chain: ChainSettings, bal: Balances, market: Record<string, Market>): Picture {
  const holdings = [...bal.bySymbol].flatMap(([symbol, units]): Holding[] => {
    const token = tokenCalled(chain, symbol);
    if (!token || units <= 0n) return [];
    const amount = Number(exactUnits(units, token.decimals));
    if (symbol === CASH_SYMBOL) return [{ symbol, token, units, amount, price: 1, value: amount }];
    const m = market[symbol];
    return [{ symbol, token, units, amount, price: m?.price, day: m?.day, value: m && amount * m.price, cost: bal.costs.get(symbol) }];
  });
  holdings.sort((a, b) => Number(b.symbol === CASH_SYMBOL) - Number(a.symbol === CASH_SYMBOL) || (b.value ?? -1) - (a.value ?? -1));
  const told = holdings.filter((h) => h.cost && h.value !== undefined);
  const cost = told.reduce((sum, h) => sum + h.cost!, 0);
  const money = told.reduce((sum, h) => sum + h.value!, 0) - cost;
  return {
    holdings,
    total: holdings.reduce((sum, h) => sum + (h.value ?? 0), 0),
    unpriced: holdings.some((h) => h.value === undefined),
    profit: cost > 0 ? { money, pct: (money / cost) * 100 } : undefined,
  };
}
