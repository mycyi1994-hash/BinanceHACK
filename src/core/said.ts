// One typed sentence, taken apart: which coins and which numbers it names, whether its words make an order, and
// where the words begin that make a condition of it. What it all comes to is worked out in wishes.ts and intent.ts.
import { type TokenInfo, CASH_SYMBOL } from './config.js';
import type { Part } from './sentence.js';
import type { Question } from './wishes.js';

/** The parts of this kind. */
export type Kind<K extends Part['is'], P = Part> = P extends { is: infer S } ? (K extends S ? P : never) : never;


export class Said {
  readonly parts: readonly Part[];
  /** A number in it cannot be read. */
  readonly broken: boolean;
  /** Every coin that is named, each time that it is. */
  readonly named: readonly TokenInfo[];
  /** The coins in it, and of these none is money. */
  readonly coins: readonly TokenInfo[];
  /** The coin, if there is one and no other. */
  readonly only: TokenInfo | undefined;
  /** The words that were not understood. */
  readonly odd: string[];
  readonly trade: boolean;
  readonly rhythm: boolean;
  readonly amounts: boolean;
  readonly negative: boolean;
  /** Where the words that make a condition of the sentence begin: "if", "above", "at 800". */
  readonly condition: number | undefined;
  /** It waits for a price. */
  readonly level: boolean;
  /** It wants to know what something is worth right now: "how much is", "얼마인지". A number in it is one of coins. */
  readonly worth: boolean;

  /** `asked`: what the bot asked last, if it did. */
  constructor(readonly raw: string, { parts, broken }: { parts: Part[]; broken: boolean }, readonly asked?: Question) {
    this.parts = parts;
    this.broken = broken;
    this.named = this.every('coin').map((p) => p.token);
    this.coins = [...new Set(this.named)].filter((t) => t.symbol !== CASH_SYMBOL);
    this.only = this.coins.length === 1 ? this.coins[0] : undefined;
    this.odd = this.every('odd').map((p) => p.text);
    this.trade = this.has('buy', 'sell', 'swap');
    this.rhythm = this.has('every');
    this.amounts = this.has('cash', 'number', 'percent');
    this.negative = parts.some((p) => 'sign' in p && p.sign === '-');
    [this.condition] = [['if'], ['up', 'down', 'above', 'below', 'hit'], ['at']]
      .map((signs) => parts.findIndex((p, i) => signs.includes(p.is) && (p.is !== 'at' || this.priced(i))))
      .filter((i) => i >= 0);
    this.level = this.condition !== undefined || this.has('limit');
    this.worth = this.has('price') && !this.trade && !this.level && /\bhow (?:much|many)\b|\bworth\b|얼마|얼만/i.test(raw);
  }

  has(...signs: Part['is'][]): boolean {
    return this.parts.some((p) => signs.includes(p.is));
  }
  every<K extends Part['is']>(is: K): Array<Kind<K>> {
    return this.parts.filter((p) => p.is === is) as Array<Kind<K>>;
  }
  /** The numbers of this kind, each of them once. */
  values(is: 'cash' | 'number' | 'percent'): number[] {
    return [...new Set(this.every(is).map((p) => Number(p.n)))];
  }
  /** Whether that word is Korean: there what belongs to it stands before it, and not behind it. */
  korean(i: number): boolean {
    const part = this.parts[i];
    return !!part && 'text' in part && /[가-힣]/.test(part.text);
  }
  /** "At 800", "800에", "sell at +50%": a number belongs to this word, and it is no share of what is there. "Buy 10 and alert me at +5%" is two wishes. */
  private priced(i: number): boolean {
    const by = this.parts[this.korean(i) ? i - 1 : i + 1];
    return by?.is === 'cash' || by?.is === 'number' || (by?.is === 'percent' && by.sign !== '' && !this.has('alert'));
  }
}
