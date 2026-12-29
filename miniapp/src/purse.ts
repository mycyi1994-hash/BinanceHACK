// What the screens need from the money behind them. There are two: the real hidden account
// (wallet.ts) and the practice account (practice.ts). Every screen works with either.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import type { SwapQuote } from '../../src/core/anomapay';
import type { Trace } from '../../src/core/balance';
import type { ChainSettings, Leg, TokenInfo } from '../../src/core/config';
import type { Market } from '../../src/core/market';
import type { Guests, Step } from '../../src/core/trail';
import type { Destination } from '../../src/core/transfer';

/** What is happening right now. The ones from `pending` on are AnomaPay's own words for its stages. */
export type Stage = 'checking' | 'allowing' | 'allow-seen' | 'signing' | 'sending' | 'pending' | 'validating' | 'proofGeneration' | 'broadcast';

/** Hears how far a money step has come. `expectSeconds`: from this moment the screen counts the seconds and shows this estimate next to them. */
export type Progress = (stage: Stage, expectSeconds?: number) => void;

/** What this phone has to know of a signed request to find out later how it ended: the records it uses up and the ones it makes for this account. */
export interface Signed {
  used: string[];
  made: string[];
  /** What AnomaPay is paid, in the token that is given. */
  fee?: number;
}

/**
 * How much is to be given: an exact amount in the token's smallest unit, everything there is, or
 * what the person said yes to a while ago and that now only needs a new price.
 */
export type Wanted = bigint | 'all' | { amount: bigint; fee: bigint };

/** What a caller may want to hear while a request is on its way. */
export interface SendOptions {
  /** Signed, and handed over once this has let it through. If it fails, nothing is handed over. */
  handing?: (request: Signed) => Promise<void>;
  /** AnomaPay has taken the request. From here the phone is no longer needed for it to finish. */
  accepted?: (requestId: string) => void;
  /** The fee the person saw and said yes to. Clearly more than this is not paid without asking again. */
  shownFee?: bigint;
  /** It repeats an open payment, and is to use up records that this one has taken: their names. */
  again?: string[];
}

/** What is there cannot all be named yet: the last step is still changing it, or the account is being read for the first time. */
export const isUnsettled = ({ settling, synced }: Balances): boolean => settling || !synced;
/** There is as much of it, but the last step still ties it up: it will be free by itself. */
export const isTied = ({ settling, torn, owned }: Balances, symbol: string, units: bigint): boolean => settling && (torn || (owned.get(symbol) ?? 0n) >= units);

export interface Balances {
  /** AnomaPay's settings this was read with: which coins there are, and which contracts count. */
  chain: ChainSettings;
  /** AnomaPay's server for settings and payments does not answer: this is why not. What there is can be seen, but nothing can be moved. */
  silent?: unknown;
  /** The account's address: whoever compares this with something has to know whose it is. Practice has none. */
  of?: string;
  /** What can be used now. */
  bySymbol: Map<string, bigint>;
  /** The same and what a step on its way has tied up: all that is theirs. */
  owned: Map<string, bigint>;
  /** The records that can be used now. */
  unspent: AppResource[];
  /** Those that a step on its way has taken, as long as nobody knows that they are used up. */
  tied?: AppResource[];
  /** Every record that is or ever was the account's, by its name. */
  own: ReadonlyMap<string, Trace>;
  /** What somebody has written for this account so that it reads like money, though AnomaPay's contract has never made it. It is in none of the sums here. */
  invented?: Leg[];
  /** False while AnomaPay's indexer is still catching up for this account. */
  synced: boolean;
  /** True while a transaction this phone just made is not yet in what the indexer shows. */
  settling: boolean;
  /** Of a transaction that is through, what it made is not there yet, or what it used up is still there. So this shows neither how it was before nor how it is now. */
  torn: boolean;
  /** Everything the account did, oldest first. */
  past: Step[];
  /** In practice: others that came at a press. */
  guests?: readonly Guests[];
  /** What each holding cost in cash. A coin is missing here when that is not known for certain. */
  costs: Map<string, number>;
}

/** An amount and AnomaPay's fee on top of it, both in the same token and in its smallest unit. */
export interface Priced {
  amount: bigint;
  fee: bigint;
  /** What stays behind when "all" is more than one request can carry. */
  rest: bigint;
  /** So many hidden records it uses up. Pretend money has none. */
  pieces?: number;
  /** AnomaPay named the fee only for a request signed by the account, so it already holds one that it could carry out. */
  early?: boolean;
  /** Of a payment that repeats an open one: the records that both use up. The chain takes a record once, so only one of the two can go out. */
  shared?: AppResource[];
}

export interface PricedSwap extends Priced {
  quote: SwapQuote;
  /** When the quote came in (milliseconds). It is only good for seconds. */
  at: number;
}

export interface Done {
  txHash?: string;
  /** What AnomaPay was really paid, in the token that was given. */
  fee?: number;
  /** Practice only: what came back, at the price of that moment. A real trade brings what the quote said. */
  received?: number;
}

export interface Purse {
  readonly practice: boolean;
  /** What coins cost, where this money has prices of its own. Real money has none. */
  market?(symbols: string[]): Promise<Record<string, Market>>;
  /** The settings that `chain` will most likely come back with. Nobody has to wait for these. */
  readonly likely?: ChainSettings;
  chain(): Promise<ChainSettings>;
  balances(): Promise<Balances>;
  prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: Wanted, bal: Balances): Promise<PricedSwap>;
  swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, unspent: AppResource[], step: Progress, options?: SendOptions): Promise<Done>;
  prepareSend(token: TokenInfo, wanted: Wanted, to: Destination, bal: Balances, again?: string[]): Promise<Priced>;
  sendOut(token: TokenInfo, amount: bigint, to: Destination, unspent: AppResource[], step: Progress, options?: SendOptions): Promise<Done>;
}
