// A trade before it is signed: the exact amounts, AnomaPay's real price and the fee. The trade
// screen and an order from the chat both end up here, with real or with pretend money.
import type { SwapQuote } from '../../src/core/anomapay';
import { type TokenInfo, CASH_SYMBOL, cashToken, fromUnits, numberOf, toUnits } from '../../src/core/config';
import type { OrderStatus } from '../../src/core/stages';
import { type Balances, type Done, type Progress, type Purse, type SendOptions, type Wanted, isTied } from './purse';
import { Trouble, isTrouble } from './trouble';

export interface OrderView {
  id: string;
  side: 'buy' | 'sell';
  symbol: string;
  sellAmount: string;
  expected: string;
  status: OrderStatus;
  /** How long it may still be approved (milliseconds), counted from the bot's answer: this phone's clock may be wrong. */
  left: number;
  practice?: boolean;
}

export interface Prepared {
  sell: TokenInfo;
  buy: TokenInfo;
  sellAmount: bigint;
  quote: SwapQuote;
  /** On top of `sellAmount`, in the token that is sold. */
  fee: bigint;
  /** For these three see Priced in purse.ts. */
  rest: bigint;
  early?: boolean;
  pieces?: number;
  balances: Balances;
  /** The same as plain numbers: what goes to the market, what AnomaPay keeps, and what the account will receive. */
  given: number;
  feeGiven: number;
  received: number;
  /** When this price came in. */
  at: number;
}

/** The two tokens of a trade of `symbol` against cash. The balance has to be read before: in practice, the bot names with it the coins that are new to this app. */
async function pairOf(purse: Purse, side: 'buy' | 'sell', symbol: string): Promise<{ sell: TokenInfo; buy: TokenInfo }> {
  const chain = await purse.chain();
  const cash = cashToken(chain);
  const coin = chain.tokens.find((t) => t.symbol === symbol);
  // Gone from the list, or still on it while nobody trades it there.
  if (!coin?.swapProviders.length) throw new Trouble({ code: 'listed', coin: symbol });
  return side === 'buy' ? { sell: cash, buy: coin } : { sell: coin, buy: cash };
}

/** Works out a trade with the price of now. `wanted` is in the token that is sold. */
export async function prepareTrade(purse: Purse, side: 'buy' | 'sell', symbol: string, wanted: Wanted, balances?: Balances): Promise<Prepared> {
  const bal = balances ?? (await purse.balances());
  const { sell, buy } = await pairOf(purse, side, symbol);
  const { amount, quote, fee, rest, early, pieces, at } = await purse.prepareSwap(sell, buy, wanted, bal);
  return { sell, buy, sellAmount: amount, quote, fee, rest, early, pieces, balances: bal, given: numberOf(amount, sell), feeGiven: numberOf(fee, sell), received: numberOf(BigInt(quote.minBuyAmount), buy), at };
}

/** The same for an order from the chat, which works with rounded numbers. */
export async function prepareOrder(purse: Purse, order: OrderView): Promise<Prepared> {
  const balances = await purse.balances();
  const { sell } = await pairOf(purse, order.side, order.symbol);
  const have = balances.bySymbol.get(sell.symbol) ?? 0n;
  const asked = toUnits(order.sellAmount, sell.decimals);
  // A sell of clearly more than the account holds is not quietly turned into "all": the chat's
  // picture was out of date, and "half" of an old number could be everything there is now.
  if (order.side === 'sell' && asked * 1000n > have * 1001n) {
    if (isTied(balances, sell.symbol, asked)) throw new Trouble({ code: 'tied' });
    throw new Trouble({ code: 'orderOutdated', coin: sell.symbol, have: fromUnits(have, sell.decimals, 6), wanted: fromUnits(asked, sell.decimals, 6) });
  }
  const prepared = (wanted: Wanted) => prepareTrade(purse, order.side, order.symbol, wanted, balances);
  // The chat writes sums with fifteen digits, and shows them with fewer. Within 0.1% of everything there is may
  // mean "all" (for a buy: all the cash, fee included), and does for certain where only the last digits differ.
  if (!have || asked * 1000n < have * 999n || asked * 1000n > have * 1001n) return prepared(asked);
  if (asked * 1_000_000_001n >= have * 1_000_000_000n) return prepared('all');
  // In between it is just as much as was ordered, if what is left over is enough for the fee.
  return prepared(asked).catch((e: unknown) => (isTrouble(e, 'feeShort', 'notEnough') ? prepared('all') : Promise.reject(e)));
}

/** What the person has seen and said yes to, at a new price: the same amount, and about the same fee. */
export const renew = (purse: Purse, p: Prepared): Promise<Prepared> =>
  prepareTrade(purse, p.sell.symbol === CASH_SYMBOL ? 'buy' : 'sell', p.sell.symbol === CASH_SYMBOL ? p.buy.symbol : p.sell.symbol, { amount: p.sellAmount, fee: p.fee });

/**
 * How much worse a trade is than the market price, as a share: 0.02 means 2% less comes back.
 * `price`: of the coin, in cash, from a source that has nothing to do with AnomaPay's quote.
 */
export function gapOf(p: Prepared, price: number): number {
  const fair = p.sell.symbol === CASH_SYMBOL ? p.given / price : p.given * price;
  return 1 - p.received / fair;
}

/** Signs and sends. `options.accepted` is called once AnomaPay has taken it; the rest happens on AnomaPay's side. */
export async function executeTrade(purse: Purse, p: Prepared, step: Progress, options: SendOptions = {}): Promise<Done & { received: number }> {
  const done = await purse.swap(p.sell, p.buy, p.sellAmount, p.quote, p.balances.unspent, step, { shownFee: p.fee, ...options });
  return { ...done, received: done.received ?? p.received };
}
