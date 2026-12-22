// What the screens need from the money behind them. There are two: the real hidden account
// (wallet.ts) and the practice account (practice.ts). Every screen works with either.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import type { SwapQuote } from '../../src/core/anomapay';
import type { ChainSettings, TokenInfo } from '../../src/core/config';
import type { Step as Past } from '../../src/core/trail';
import type { Destination } from '../../src/core/transfer';

/** What is happening right now. The ones from `pending` on are AnomaPay's own words for its stages. */
export type Stage = 'checking' | 'allowing' | 'allow-seen' | 'signing' | 'fee' | 'sending' | 'pending' | 'validating' | 'proofGeneration' | 'broadcast';

/** `expectSeconds`: from this moment the screen counts the seconds and shows this estimate next to them. */
export type Step = (stage: Stage, expectSeconds?: number) => void;

/** What a caller may want to hear while a request is on its way. */
export interface SendOptions {
  /** AnomaPay has taken the request. From here the phone is no longer needed for it to finish. */
  accepted?: (requestId: string) => void;
  /** The fee named when the numbers were shown; starting from it saves one round trip. */
  feeHint?: bigint;
}

export interface Balances {
  bySymbol: Map<string, bigint>;
  unspent: AppResource[];
  /** False while AnomaPay's indexer is still catching up for this account. */
  synced: boolean;
  /** True while a transaction this phone just made is not yet in what the indexer shows. */
  settling: boolean;
  /** Everything the account did, oldest first. */
  past: Past[];
  /** What each holding cost in cash. A coin is missing here when that is not known for certain. */
  costs: Map<string, number>;
}

export interface Done {
  txHash?: string;
  /** Practice only: what came back, at the price of that moment. A real trade brings what the quote said. */
  received?: number;
}

export interface Purse {
  readonly practice: boolean;
  chain(): Promise<ChainSettings>;
  token(chain: ChainSettings, symbol: string): TokenInfo;
  balances(): Promise<Balances>;
  /** The fee is in the token that is sold. */
  prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: bigint | 'all', bal: Balances): Promise<{ sellAmount: bigint; quote: SwapQuote; fee: bigint }>;
  swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, unspent: AppResource[], step: Step, options?: SendOptions): Promise<Done>;
  prepareSend(token: TokenInfo, wanted: bigint | 'all', to: Destination, bal: Balances): Promise<{ amount: bigint; fee: bigint }>;
  sendOut(token: TokenInfo, amount: bigint, to: Destination, unspent: AppResource[], step: Step, options?: SendOptions): Promise<Done>;
}
