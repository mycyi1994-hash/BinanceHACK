// A trade before it is signed: the exact amounts, AnomaPay's real price and the fee. The trade
// screen and an order from the chat both end up here, with real or with pretend money.
import { CASH_SYMBOL, exactUnits, fromUnits, toUnits } from '../../src/core/config';
import type { SwapQuote } from '../../src/core/anomapay';
import type { TokenInfo } from '../../src/core/config';
import type { Balances, Done, Purse, SendOptions, Step } from './purse';
import { Trouble } from './trouble';

export interface OrderView {
  id: string;
  side: 'buy' | 'sell';
  symbol: string;
  sellAmount: string;
  expected: string;
  status: string;
  expiresAt: number;
  practice?: boolean;
}

export interface Prepared {
  sell: TokenInfo;
  buy: TokenInfo;
  sellAmount: bigint;
  quote: SwapQuote;
  /** In the token that is sold. */
  fee: bigint;
  balances: Balances;
  /** What the account will receive, as a plain number for the chat. */
  received: number;
  /** When this price came in. */
  at: number;
}

const numberOf = (units: bigint, token: TokenInfo) => Number(exactUnits(units, token.decimals));

/** The two tokens of a trade of `symbol` against cash. */
async function pairOf(purse: Purse, side: 'buy' | 'sell', symbol: string): Promise<{ sell: TokenInfo; buy: TokenInfo }> {
  const chain = await purse.chain();
  const cash = purse.token(chain, CASH_SYMBOL);
  const coin = purse.token(chain, symbol);
  return side === 'buy' ? { sell: cash, buy: coin } : { sell: coin, buy: cash };
}

/** Works out a trade with the price of now. Nothing is signed yet. `wanted` is in the token that is sold. */
export async function prepareTrade(purse: Purse, side: 'buy' | 'sell', symbol: string, wanted: bigint | 'all', balances?: Balances): Promise<Prepared> {
  const { sell, buy } = await pairOf(purse, side, symbol);
  const bal = balances ?? (await purse.balances());
  const { sellAmount, quote, fee } = await purse.prepareSwap(sell, buy, wanted, bal);
  return { sell, buy, sellAmount, quote, fee, balances: bal, received: numberOf(BigInt(quote.minBuyAmount), buy), at: Date.now() };
}

/** The same for an order from the chat, which works with rounded numbers. */
export async function prepareOrder(purse: Purse, order: OrderView): Promise<Prepared> {
  const { sell } = await pairOf(purse, order.side, order.symbol);
  const balances = await purse.balances();
  const have = balances.bySymbol.get(sell.symbol) ?? 0n;
  const asked = toUnits(Number(order.sellAmount).toFixed(Math.min(sell.decimals, 12)), sell.decimals);
  // A sell of clearly more than the account holds is not quietly turned into "all": the chat's
  // picture was out of date, and "half" of an old number could be everything there is now.
  if (order.side === 'sell' && asked * 1000n > have * 1001n) {
    throw new Trouble({ code: 'orderOutdated', coin: sell.symbol, have: fromUnits(have, sell.decimals, 6), wanted: fromUnits(asked, sell.decimals, 6) });
  }
  // Within 0.1% of everything there is means "all" (for a buy: all the cash, fee included).
  const all = have > 0n && asked * 1000n >= have * 999n && asked * 1000n <= have * 1001n;
  return prepareTrade(purse, order.side, order.symbol, all ? 'all' : asked, balances);
}

/** Signs and sends. `options.accepted` is called once AnomaPay has taken it; the rest happens on AnomaPay's side. */
export async function executeTrade(purse: Purse, p: Prepared, step: Step, options: SendOptions = {}): Promise<Done & { received: number }> {
  const done = await purse.swap(p.sell, p.buy, p.sellAmount, p.quote, p.balances.unspent, step, { feeHint: p.fee, ...options });
  return { received: done.received ?? p.received, txHash: done.txHash };
}
