// How easily could a stranger tell that a step was yours? The public record of an AnomaPay trade
// carries no name, but it does carry the time and the amounts. A trade minutes after your deposit,
// a sale of exactly what was bought, or more money than all others have there: anybody who looks can
// put that together. Here two steps are held against each other the way a stranger would do it;
// trail.ts goes on from step to step. It is a rule of thumb, not a proof, and every place that shows
// it says so.

/** "Nearly all" of a holding is this share, made a round number that leaves enough for the fee. */
export const MOST = 0.97;

/**
 * Fewer others than this who could have done it are too few: one of a handful of guesses is right. From this many on, who
 * have put in as much since the money came in (see company.ts), the time gives nothing away.
 */
export const FEW = 10;
/** From this many on, the bot says that it is better than before: then a stranger is wrong more often than right. */
export const SOME = 3;
/**
 * The public record shows how many hidden records a step has used up, though not whose. So many are rare: whoever has as many
 * has put money in, or traded, about as often. In a week of December 2026 a step used one 45 times, two 6 times and three once.
 */
export const MANY_PIECES = 3;
/** So many earlier trades of the same coin for the same amount look like one person, whoever that is. */
export const HABIT = 3;
/** Two steps within so many minutes are easy to put together, whoever else was there. */
export const SOON = 30;
/** And a step so many minutes after a deposit is, when nobody knows whether anybody else was there. */
const SOON_ALONE = 360;
/** The sums of cash for which it is said how well a trade of them would be hidden: small ones are hidden sooner. */
export const SCALE = [1, 2, 5, 10, 25, 50, 100] as const;

export type Level = 'easy' | 'possible' | 'hard';

/** What ties two steps together, the most telling first. The last two say what stands between them. */
export const CLUES = ['most', 'number', 'soon', 'alone', 'size', 'pieces', 'habit', 'coin', 'few', 'crowd'] as const;
/**
 * `most`: hardly anybody else has so much of it there, and no waiting changes that. `number`: the
 * same odd number stands in both, or a `Part` of it. `soon`: minutes apart. `alone`: nobody else has
 * put in as much in between. `size`: about the same amount. `pieces`: it used up as many hidden
 * records as few people have. `habit`: the same coin for the same amount as several times before.
 * `coin`: only the same coin.
 * `few`: not many others have, or nobody could count them. `crowd`: enough others have.
 */
export type Clue = (typeof CLUES)[number];

/** How much of what came in a step gives away again. `rest`: all that was left of it after other steps. */
type Part = 1 | 0.75 | 0.5 | 0.25 | 'rest';

export interface Tie {
  level: Level;
  clue: Clue;
  /** Minutes between the two steps. */
  minutes: number;
  /** So many others have put in as much in that time, as far as it could be counted. Of a payment: so many times it was taken out, where that is more. */
  others?: number;
  /** For `number`. */
  part?: Part;
  /** For `most`: so many others can have had that much, at most. */
  able?: number;
  /** For `pieces`: so many hidden records were used up. */
  pieces?: number;
  /** For `habit`: so many earlier trades were the same. */
  times?: number;
}

/**
 * All money in AnomaPay lies at one address, where everybody sees how much there is of each coin. So
 * no more than so many others can have given `amount`, if all of them together have `rest`.
 */
export const ableToGive = (amount: number, rest: number): number => Math.floor(rest / amount + 1e-9);
export function mostTie(able: number): Omit<Tie, 'minutes'> | undefined {
  return able < FEW ? { level: able ? 'possible' : 'easy', clue: 'most', able } : undefined;
}

/** What the time between a step and one with an address gives away. `others`: so many others have put in as much in it, if known. */
export function timeTie(minutes: number, others?: number): Tie {
  const tie = (level: Level, clue: Clue): Tie => ({ level, clue, minutes, others });
  if (minutes < (others === undefined ? SOON_ALONE : SOON)) return tie('easy', 'soon');
  if (others === 0) return tie('easy', 'alone');
  return others === undefined || others < FEW ? tie('possible', 'few') : tie('hard', 'crowd');
}

/** What leaves the account in a step, in a coin of its own. */
export interface Given {
  amount: number;
  /** What that was worth in cash, if known. */
  cash?: number;
  /** It is a coin and not cash. */
  coin?: boolean;
  /** AnomaPay's fee is still in the amount. The public record shows what was traded without it, and not how much the fee was. */
  withFee?: boolean;
}

/** AnomaPay's fee is a few cents, so it is a larger share of a small step. At most this much, and that. */
const FEE = 0.1;
const feeShare = (cash: number | undefined) => (cash ? Math.min(0.06, FEE / cash) : 0.01);
/** And it is never nothing, but at least this part of the most. */
const LEAST = 1 / 20;
/** A share this close to the whole is the whole to anybody, whatever the fee. */
const LOOSE = 0.005;

/** Whether a share is as good as `part` to somebody who looks closely. `less`, `more`: what a fee may take off or add. */
const meets = (share: number, part: number, less: number, more: number) => {
  const loose = part === 1 ? LOOSE : 0.001;
  return share / part >= 1 - Math.max(loose, less) && share / part <= 1 + Math.max(loose, more);
};

/** What the amount of a step gives away, held against `whole` of the same coin that had come in before. */
export function amountTie({ amount, cash, coin, withFee }: Given, whole: number): Omit<Tie, 'minutes'> | undefined {
  const share = amount / whole;
  const fee = feeShare(cash);
  // Whoever gives all has the fee taken off it. With a part of it the fee comes on top.
  const part = ([1, 0.75, 0.5, 0.25] as const).find((p) => meets(share, p, p === 1 && !withFee ? fee : 0, p < 1 && withFee ? fee : 0));
  const onTop = withFee ? fee : 0;
  if (part && !isRound(amount, onTop)) {
    const typed = coin && Math.abs(share - 1) > LOOSE && isShort(amount, onTop);
    if (!typed) return { level: 'easy', clue: 'number', part };
    // Without the fee it is one of the numbers that the buttons make, or it is the exact share. Nobody can tell from here.
    if (withFee) return { level: 'possible', clue: 'number', part };
  }
  return Math.abs(share - 1) <= 0.1 ? { level: 'possible', clue: 'size' } : undefined;
}

/** Whether two trades are for the same amount. AnomaPay's fee may still be in one of them, and nobody has written down how much it was. */
export const isAsMuch = (a: Given, b: Given): boolean => meets(a.amount / b.amount, 1, b.withFee ? feeShare(b.cash) : 0, a.withFee ? feeShare(a.cash) : 0);

/** The same for what was `left` after `times` earlier steps. Each of them may have cost a fee that nobody wrote down. */
export function restTie({ amount, cash, coin, withFee }: Given, left: number, times: number): Omit<Tie, 'minutes'> | undefined {
  const fee = feeShare(cash);
  const all = meets(amount / left, 1, Math.min(0.06, fee * (times + 1)), 0);
  const typed = isRound(amount, withFee ? fee : 0) || (coin && !withFee && isShort(amount));
  return all && !typed ? { level: 'easy', clue: 'number', part: 'rest' } : undefined;
}

// ---------- numbers that people type ----------

/** How such a number begins: 10, 12, 15, 20, 25 and so on. */
const ROUND = [10, 12, ...Array.from({ length: 18 }, (_, i) => 15 + 5 * i)];
/** The place of the second digit: 100,000 for 1,083,127, of which the first two digits then are 10.83 times that. */
const secondPlace = (n: number) => 10 ** (Math.floor(Math.log10(n)) - 1);
/** Whether it is one of these, with a fee on top that may be up to such a share. Where there has to be one and none is, the fee was taken off, and what stands in the public record is no such number. */
const begins = (n: number, with_: number, fee: number) => {
  const first = n / secondPlace(n);
  return first >= with_ * (1 + fee * LEAST - 1e-9) && first <= with_ * (1 + fee + 1e-9);
};

/** A number that many people type, such as 5, 15, 250 or 1,000,000: it says little about anybody. `fee`: up to this share on top of it is AnomaPay's. */
export const isRound = (n: number, fee = 0): boolean => ROUND.some((r) => begins(n, r, fee));
/** Of a coin, where nobody thinks in tens and hundreds, any number of two digits and nothing but zeros is as good. */
const isShort = (n: number, fee = 0) => begins(n, Math.floor(n / secondPlace(n) / (1 + fee * LEAST) + 1e-6), fee);

/**
 * The closest number that somebody could have typed. Exactly half of what was bought can be found
 * again in the public record, 1,100,000 cannot. `down`: never more than `n`.
 */
export function asTyped(n: number, coin: boolean, down = false): number {
  if (!(n > 0)) return 0;
  const place = secondPlace(n);
  const first = n / place + 1e-9;
  const typed = coin ? (down ? Math.floor(first) : Math.round(first)) : down ? ROUND.findLast((r) => r <= first)! : ROUND.reduce((a, b) => (Math.abs(b - first) < Math.abs(a - first) ? b : a));
  return Number((typed * place).toPrecision(2));
}

/** Nearly all of it, as somebody could have typed it, with enough left over for AnomaPay's fee. `cash`: what all of it is worth, if known. */
export const nearlyAll = (n: number, coin: boolean, cash?: number): number => asTyped(n * Math.min(MOST, 1 - (cash ? FEE / cash : 0)), coin, true);
/** Whether anybody would call it that. Of coins worth a few cents the fee leaves half of them, or less. */
export const isNearlyAll = (some: number, all: number): boolean => some >= all * 0.85;

/** What the buttons offer for a buy: a trade of 10 says less about you than one of 13.37. */
export const ROUND_AMOUNTS = [5, 10, 25, 50] as const;
