// Four digits that the bot writes into somebody's chat, for the page that wants to show it an account.
// Where the phone screens open in the phone's browser, Telegram's sign-in comes with the address, and
// anybody can send somebody else an address that carries their own. Whoever opened an account there
// would show it to the sender's chat for good. The digits stand in that chat and nowhere else: whoever
// is asked for them and finds none in their own chat has not opened this page from it.
import { randomInt } from 'node:crypto';
import { Lately } from './lately.js';
import { Limiter } from './limiter.js';

/** So long a number is good. */
const GOOD_MS = 10 * 60_000;
/** After so many wrong ones it is good no more. */
const TRIES = 3;
/** So many numbers one person gets in an hour. */
const AN_HOUR = 5;

export class Codes {
  private open: Lately<{ digits: string; tries: number }>;
  private asked: Limiter;

  constructor(
    now: () => number = Date.now,
    private roll: () => number = () => randomInt(10_000),
  ) {
    this.open = new Lately(GOOD_MS, now);
    this.asked = new Limiter(AN_HOUR, 3600_000, now);
  }

  /** A new number for this person's chat, in place of the last one. Nothing when they have asked too often. */
  make(userId: number): string | undefined {
    if (!this.asked.take(userId)) return undefined;
    const digits = String(this.roll()).padStart(4, '0');
    this.open.note(userId, { digits, tries: 0 });
    return digits;
  }

  /** `none`: there is no number that these digits could be. It was never asked for, is too old, was used, or guessed at too often. */
  check(userId: number, digits: string | undefined): 'right' | 'wrong' | 'none' {
    const one = this.open.of(userId);
    if (!one || digits === undefined) return 'none';
    if (one.digits === digits) return 'right';
    if (++one.tries < TRIES) return 'wrong';
    this.drop(userId);
    return 'none';
  }

  /** It has done what it is for, or its person has asked to be forgotten. */
  drop(userId: number): void {
    this.open.drop(userId);
  }
}
