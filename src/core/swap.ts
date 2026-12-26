// Builds a private swap: sell token A from the hidden balance, receive token B back into the same
// hidden balance, in one transaction. Mirrors what the official web app does (read from its code
// on 2026-12-22), using the same toolkit classes. The phone signs it (miniapp/src/wallet.ts).
//
// Status: builds and signs offline (see test/core.test.ts) and runs against stand-in servers
// (test/wallet.test.ts).
import {
  type AppResource,
  type TokenRegistry,
  type UserKeyring,
  PayloadBuilder,
  SwapResolver,
  TransferBuilder,
  buildSwapCalls,
} from '@anomaorg/anoma-app-sdk';
import { type Hex, isAddress, isHex } from 'viem';
import { toChainConfig } from './account.js';
import type { SwapQuote } from './anomapay.js';
import type { ChainSettings, TokenInfo } from './config.js';
import { choosePieces, mostPieces } from './pieces.js';
import type { Draft } from './request.js';

interface SwapPlan {
  chain: ChainSettings;
  sell: TokenInfo;
  buy: TokenInfo;
  /** Amount of the sell token, in its smallest unit, not counting the fee. */
  sellAmount: bigint;
  quote: SwapQuote;
  /** The account's unspent records of the sell token. */
  resources: AppResource[];
  keyring: UserKeyring;
  /** The true time in milliseconds, where the clock of this device may be wrong. */
  now?: () => number;
}

/** So long (seconds) a trade is good for once it is made. The official app gives it just as much. */
const GOOD_FOR = 60;

const address = (x?: string) => isAddress(x ?? '', { strict: false });
/** Whether a trading house has said which contract is to be called, and with what. */
const callable = ({ tx, approvalTarget }: SwapQuote) =>
  !!tx && address(tx.to) && isHex(tx.data) && /^(0x[\da-f]+|\d*)$/i.test(tx.value ?? '') && (!approvalTarget || address(approvalTarget));

/** Picks the quote that gives the most. One without a transaction or without a plain amount above zero is no offer. */
export function bestQuote(quotes: SwapQuote[]): SwapQuote | undefined {
  const offers = quotes.filter((q) => callable(q) && !q.error && /^0*[1-9]\d*$/.test(q.minBuyAmount));
  return offers.reduce<SwapQuote | undefined>((best, q) => (best && BigInt(best.minBuyAmount) >= BigInt(q.minBuyAmount) ? best : q), undefined);
}

/** When a quote stops being valid, in milliseconds since 1970, if the provider says so in a number. Providers answer in seconds or milliseconds. */
export function quoteExpiresAt({ expiry }: SwapQuote): number | undefined {
  const at = Number(expiry);
  if (!(at > 0)) return undefined;
  return at > 1e12 ? at : at * 1000;
}

/**
 * A price has to hold until the trade is on the chain. AnomaPay has needed up to 35 seconds to prove
 * and send one, and turns down what cannot last that long. Before that lie a question for the fee
 * and a word with the bot, for which 10 more are left.
 */
const HOLDS_MS = 45_000;
/** Whether a quote received at `receivedAt` can still be signed and sent. One that is about to run out, or older than 25 seconds, is fetched again first. */
export function quoteIsFresh(quote: SwapQuote, receivedAt: number, now = Date.now()): boolean {
  const expires = quoteExpiresAt(quote);
  return now - receivedAt <= 25_000 && (expires === undefined || expires - now >= HOLDS_MS);
}

const registry = (t: TokenInfo, network: string): TokenRegistry => ({ ...t, address: t.address as Hex, network, swapProviders: t.swapProviders as never });

/**
 * Returns a function that builds the request for a given fee, not yet signed (see request.ts). The
 * time that the request is good for counts from the moment at which it is built.
 */
export async function swapRequestBuilder(plan: SwapPlan): Promise<(fee: bigint) => Draft> {
  const { chain, sell, buy, sellAmount, quote, resources, keyring, now = Date.now } = plan;
  if (!quote.tx) throw new Error('Quote carries no transaction');
  const minBuyAmount = BigInt(quote.minBuyAmount);
  const calls = buildSwapCalls({
    tokenA: sell.address as Hex,
    tokenB: buy.address as Hex,
    sellAmount,
    minBuyAmount,
    txData: quote.tx.data as Hex,
    destinationAddress: quote.tx.to as Hex,
    txAmount: BigInt(quote.tx.value || '0'),
    approvalTarget: quote.approvalTarget as Hex | undefined,
  });
  const resolver = new SwapResolver(await TransferBuilder.init(chain.transferLogicVerifyingKey), keyring, toChainConfig(chain));
  const most = mostPieces(chain, 'trade');
  // The toolkit counts from the clock of this device, and the chain turns down what is past its time.
  const goodFor = () => GOOD_FOR + Math.round((now() - Date.now()) / 1000);
  return (fee) =>
    new PayloadBuilder(
      resolver.resolve(
        {
          senderResources: choosePieces(resources, sellAmount + fee, most),
          tokenA: registry(sell, chain.chain),
          tokenB: registry(buy, chain.chain),
          swapAmount: sellAmount,
          minBuyAmount,
          calls,
          fee,
        },
        goodFor(),
      ),
    );
}
