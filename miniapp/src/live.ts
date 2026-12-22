// A chat order, carried out on the phone: work out the real price, show it, sign, send.
import { CASH_SYMBOL, fromUnits, toUnits } from '../../src/core/config';
import type { SwapQuote } from '../../src/core/anomapay';
import type { TokenInfo } from '../../src/core/config';
import type { Balances, Step, Wallet } from './wallet';

export interface OrderView {
  id: string;
  side: 'buy' | 'sell';
  symbol: string;
  sellAmount: string;
  expected: string;
  status: string;
  expiresAt: number;
}

export interface Prepared {
  sell: TokenInfo;
  buy: TokenInfo;
  sellAmount: bigint;
  quote: SwapQuote;
  fee: bigint;
  balances: Balances;
  /** What the account will receive, as a plain number for the chat. */
  received: number;
}

/** Turns the chat order into an exact swap with AnomaPay's real price. Nothing is signed yet. */
export async function prepareOrder(wallet: Wallet, order: OrderView): Promise<Prepared> {
  const chain = await wallet.chain();
  const cash = wallet.token(chain, CASH_SYMBOL);
  const other = wallet.token(chain, order.symbol);
  const [sell, buy] = order.side === 'buy' ? [cash, other] : [other, cash];
  const balances = await wallet.balances();
  const have = balances.bySymbol.get(sell.symbol) ?? 0n;
  const asked = toUnits(Number(order.sellAmount).toFixed(Math.min(sell.decimals, 12)), sell.decimals);
  // The chat works with rounded numbers: a sell within 0.1% of the whole balance means "all".
  // A sell of clearly more than the account holds is not quietly turned into "all": the chat's
  // picture was out of date, and "half" of an old number could be everything there is now.
  if (order.side === 'sell' && asked * 1000n > have * 1001n) {
    throw new Error(`계좌에 있는 ${sell.symbol}(${fromUnits(have, sell.decimals, 6)})이 주문한 양(${fromUnits(asked, sell.decimals, 6)})보다 적습니다. 채팅에서 "잔고"를 확인하고 다시 주문해 주세요.`);
  }
  const wanted = order.side === 'sell' && have > 0n && asked * 1000n >= have * 999n ? 'all' : asked;
  const { sellAmount, quote, fee } = await wallet.prepareSwap(sell, buy, wanted, balances);
  return { sell, buy, sellAmount, quote, fee, balances, received: Number(fromUnits(BigInt(quote.minBuyAmount), buy.decimals, 12).replace(/,/g, '')) };
}

/** `accepted` is called once AnomaPay has taken the order; the rest happens on AnomaPay's side. */
export async function executeOrder(wallet: Wallet, p: Prepared, step: Step, accepted?: (requestId: string) => void): Promise<{ received: number; txHash?: string }> {
  const done = await wallet.swap(p.sell, p.buy, p.sellAmount, p.quote, p.balances.unspent, step, { feeHint: p.fee, accepted });
  return { received: p.received, txHash: done.txHash };
}
