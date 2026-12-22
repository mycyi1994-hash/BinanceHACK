// What the app knows while it is open.
import type { Lang } from '../../src/core/lang';
import type { Book } from '../../src/core/practice';
import type { Rules } from '../../src/core/rules';
import type { PracticeWallet } from './practice';
import type { Purse } from './purse';
import type { Kept } from './telegram';
import { PHONE, type PhoneWords } from './texts';
import type { Wallet } from './wallet';

/** What the bot knows about the person. Only inside Telegram. */
export interface Me {
  mode: 'practice' | 'live';
  lang: Lang;
  practising: boolean;
  hasAccount: boolean;
  payAddress: string | null;
  rules: Rules;
  practice: Book | null;
}

export const state = {
  lang: 'en' as Lang,
  me: null as Me | null,
  /** The real account on this phone. */
  wallet: null as Wallet | null,
  kept: 'browser' as Kept,
  /** Set while the person is trying things with pretend money. */
  practice: null as PracticeWallet | null,
};

export const t = (): PhoneWords => PHONE[state.lang];
/** The money the screens work with now: pretend or real. */
export const purse = (): Purse => (state.practice ?? state.wallet)!;
