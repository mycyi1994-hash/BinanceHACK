// A real order, start to finish, on the phone: price, sign, send to AnomaPay, wait.
// The signing key is used here and nowhere else.
//
// Status: written from the official app's steps, not yet run against AnomaPay with real money.
import { getResourcesForToken } from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { keyringFromSeed, viewKeysOf } from '../../src/core/account';
import { ApiError, AnomaPayBackend, AnomaPayIndexer } from '../../src/core/anomapay';
import { balancesOf, loadUnspent } from '../../src/core/balance';
import { NETWORK, cashToken, chainOf, fromUnits, toUnits } from '../../src/core/config';
import { bestQuote, settleFee, swapRequestBuilder } from '../../src/core/swap';

export interface OrderView {
  id: string;
  side: 'buy' | 'sell';
  symbol: string;
  sellAmount: string;
  expected: string;
  status: string;
  expiresAt: number;
}

export type Step = '계좌 읽는 중' | '가격 받는 중' | '서명하는 중' | 'AnomaPay로 보내는 중' | '체인에 올라가는 중';

export async function executeOrder(seed: Uint8Array<ArrayBuffer>, order: OrderView, onStep: (s: Step) => void): Promise<{ received: number; txHash?: string }> {
  const backend = new AnomaPayBackend();
  const indexer = new AnomaPayIndexer();
  const keyring = keyringFromSeed(seed);
  try {
    onStep('계좌 읽는 중');
    const chain = chainOf(await backend.settings(), NETWORK);
    const cash = cashToken(chain);
    const other = chain.tokens.find((t) => t.symbol === order.symbol);
    if (!other) throw new Error(`${order.symbol}: 지금 AnomaPay 목록에 없습니다`);
    const [sell, buy] = order.side === 'buy' ? [cash, other] : [other, cash];

    const unspent = await loadUnspent(indexer, viewKeysOf(keyring), chain);
    const have = balancesOf(unspent, chain).get(sell.symbol) ?? 0n;
    let sellAmount = toUnits(Number(order.sellAmount).toFixed(Math.min(sell.decimals, 12)), sell.decimals);
    // "Sell all" was computed from a rounded number: within 0.1% of the balance means the whole balance.
    if (order.side === 'sell' && have > 0n && (have - sellAmount) * 1000n < have && sellAmount * 1000n > have * 999n) sellAmount = have;
    if (sellAmount > have) throw new Error(`${sell.symbol} 잔고가 모자랍니다 (있는 양 ${fromUnits(have, sell.decimals)})`);

    onStep('가격 받는 중');
    const { quotes } = await backend.swapQuote(chain.chain, { sellToken: sell.address, buyToken: buy.address, sellAmount, taker: chain.genericCallForwarderAddress });
    const quote = bestQuote(quotes);
    if (!quote) throw new Error('지금은 이 거래를 받아 줄 곳이 없습니다');

    onStep('서명하는 중');
    const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources: getResourcesForToken(sell.address as Hex, unspent), keyring });
    const { parameters } = await settleFee(build, (p) => backend.estimateFee(chain.chain, sell.address, p));

    onStep('AnomaPay로 보내는 중');
    const { requestId } = await backend.submit(chain.chain, parameters);

    onStep('체인에 올라가는 중');
    const result = await backend.waitFor(requestId);
    if (result.status !== 'completed') throw new Error(result.error ?? '거래가 실패했습니다');
    // The account receives exactly the promised minimum; anything above it does not come back.
    return { received: Number(fromUnits(BigInt(quote.minBuyAmount), buy.decimals, 12).replace(/,/g, '')), txHash: result.transactionHash };
  } catch (e) {
    if (e instanceof ApiError && e.regionBlocked) throw new Error('AnomaPay가 이 지역에서는 열리지 않습니다');
    throw e;
  }
}
