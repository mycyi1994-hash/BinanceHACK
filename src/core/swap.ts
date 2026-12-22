// Builds and signs a private swap: sell token A from the hidden balance, receive token B back
// into the same hidden balance, in one transaction. Mirrors what the official web app does
// (read from its code on 2026-12-22), using the same toolkit classes.
//
// This runs on the phone only, because it signs with the authority key.
// Status: builds and signs offline (see test/core.test.ts) and runs against stand-in servers
// (test/wallet.test.ts); not yet submitted to AnomaPay.
import {
  type AppResource,
  type Parameters,
  type TokenRegistry,
  type UserKeyring,
  PayloadBuilder,
  SwapResolver,
  TransferBuilder,
  buildSwapCalls,
} from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { toChainConfig } from './account.js';
import type { SwapQuote } from './anomapay.js';
import type { ChainSettings, TokenInfo } from './config.js';

export interface SwapPlan {
  chain: ChainSettings;
  sell: TokenInfo;
  buy: TokenInfo;
  /** Amount of the sell token, in its smallest unit, not counting the fee. */
  sellAmount: bigint;
  quote: SwapQuote;
  /** The account's unspent records of the sell token. */
  resources: AppResource[];
  keyring: UserKeyring;
}

/** Picks the quote that gives the most, ignoring quotes that carry no transaction. */
export function bestQuote(quotes: SwapQuote[]): SwapQuote | undefined {
  return quotes
    .filter((q) => q.tx && !q.error)
    .sort((a, b) => (BigInt(b.minBuyAmount) > BigInt(a.minBuyAmount) ? 1 : -1))[0];
}

/** When a quote stops being valid, in milliseconds since 1970, if the provider says. Providers answer in seconds or milliseconds. */
export function quoteExpiresAt(quote: SwapQuote): number | undefined {
  if (!quote.expiry) return undefined;
  return quote.expiry > 1e12 ? quote.expiry : quote.expiry * 1000;
}

/**
 * Whether a quote received at `receivedAt` can still be signed and sent. AnomaPay needs a while
 * to prove and submit, so a quote about to run out is fetched again first. The official app
 * refreshes a price when it has 5 seconds left; this is stricter (15 seconds, and never older
 * than 25 seconds).
 */
export function quoteIsFresh(quote: SwapQuote, receivedAt: number, now = Date.now()): boolean {
  const expires = quoteExpiresAt(quote);
  return now - receivedAt <= 25_000 && (expires === undefined || expires - now >= 15_000);
}

const registry = (t: TokenInfo, network: string): TokenRegistry => ({ ...t, address: t.address as Hex, network, swapProviders: t.swapProviders as never });

/**
 * Returns a function that builds the signed request for a given fee. AnomaPay's fee depends on
 * the request and the request depends on the fee, so the caller repeats: build with fee 0,
 * ask the server for the fee, build again, until the fee stops rising (see `settleFee`).
 */
export async function swapRequestBuilder(plan: SwapPlan): Promise<(fee: bigint) => Parameters> {
  const { chain, sell, buy, sellAmount, quote, resources, keyring } = plan;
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
  return (fee) =>
    new PayloadBuilder(
      resolver.resolve({
        senderResources: resources,
        tokenA: registry(sell, chain.chain),
        tokenB: registry(buy, chain.chain),
        swapAmount: sellAmount,
        minBuyAmount,
        calls,
        fee,
      }),
    )
      .withAuthorization(keyring.authorityKeyPair.privateKey)
      .build();
}

/**
 * The official app's fee loop: stop once the fee used is within 5% of what the server asks.
 * `startFee`: a fee the server named a moment ago for the same request (for example when the
 * price was shown). Starting from it usually saves one round trip before sending.
 */
export async function settleFee(
  build: (fee: bigint) => Parameters,
  estimate: (parameters: Parameters) => Promise<bigint>,
  maxRounds = 6,
  startFee = 0n,
): Promise<{ parameters: Parameters; fee: bigint }> {
  let fee = startFee;
  let parameters = build(fee);
  for (let i = 0; i < maxRounds; i++) {
    const asked = await estimate(parameters);
    // A starting fee that turns out clearly too high is not paid: build again with what is asked.
    const startedTooHigh = i === 0 && startFee > 0n && fee * 100n > asked * 105n;
    if (fee * 100n >= asked * 95n && !startedTooHigh) return { parameters, fee };
    fee = asked;
    parameters = build(fee);
  }
  throw new Error('Fee did not settle');
}
