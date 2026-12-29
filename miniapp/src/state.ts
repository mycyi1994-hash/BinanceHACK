// What the app knows while it is open.
import type { Lang } from '../../src/core/lang';
import type { Book } from '../../src/core/practice';
import type { Rules } from '../../src/core/rules';
import type { Later, Plan, PriceAlert } from '../../src/core/schedule';
import type { Kept } from './keys';
import type { PracticeWallet } from './practice';
import type { Purse } from './purse';
import { type PhoneWords, wordsIn } from './texts';
import type { Wallet } from './wallet';

/** What the bot knows about the person, where there is one behind this page. */
export interface Me {
  mode: 'practice' | 'live';
  /** Nothing as long as the bot does not know this person. */
  lang: Lang | null;
  practising: boolean;
  /** How long ago that was asked for (milliseconds), here or in the chat. */
  practisingFor?: number;
  hasAccount: boolean;
  payAddress: string | null;
  rules: Rules;
  /** In what the bot says by itself, coins and amounts are covered until they are tapped. */
  covered: boolean;
  /** The bot is going to say when it is a better moment to trade. */
  waiting: boolean;
  /** For how much, and the order from the chat that is to come back then. */
  waitingFor?: { sum: number; order?: Later & { symbol: string } };
  /** What was asked for in the chat: buys that the bot proposes when their time comes, and prices at which it writes. */
  plans?: Array<Omit<Plan, 'late' | 'askedAt' | 'order'>>;
  alerts?: Array<Pick<PriceAlert, 'id' | 'symbol' | 'when' | 'price' | 'then' | 'practice'>>;
  /** Coins that AnomaPay does not trade, by name or contract, and that the bot will tell of once it does. No word: whichever comes next. */
  wanted?: Array<{ id: string; word: string }>;
  /** Whether the bot hears of a new coin at all. */
  hearsOfCoins?: boolean;
  /** The bot can pay the one network fee of a deposit address, if the person wants that. */
  paysGas: boolean;
  /** Coins that AnomaPay has put on its list, or taken off it, since this version was made. See `withCoins`. */
  coins?: unknown;
  practice: Book | null;
}

/**
 * Why no account is open although this phone may hold one. `asleep`: an earlier installation left
 * its key, and Telegram can bring it back. `silent`: the place for keys does not answer.
 * `notLoaded`: the key is there, but the calculating part of the app is not. `locked`: the person has
 * put a lock on it, see lock.ts.
 */
type Missing = 'asleep' | 'silent' | 'notLoaded' | 'locked';

export const state = {
  lang: 'en' as Lang,
  /** Empty in an ordinary browser, and as long as the bot does not answer. */
  me: null as Me | null,
  /** The real account on this phone. */
  wallet: null as Wallet | null,
  /** Where its key lies. `locked`: in the browser, and open only as long as this window. */
  kept: 'browser' as Kept | 'locked',
  missing: undefined as Missing | undefined,
  /** Set while the person is trying things with pretend money. */
  practice: null as PracticeWallet | null,
};

/** Whether the key lies in a browser, and not in a place that Telegram has for it. */
export const inBrowser = (): boolean => state.kept === 'browser' || state.kept === 'locked';

export const t = (): PhoneWords => wordsIn(state.lang);
/** The money the screens work with now: pretend or real. */
export const purse = (): Purse => (state.practice ?? state.wallet)!;
