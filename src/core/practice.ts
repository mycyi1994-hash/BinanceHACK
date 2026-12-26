// The account behind "try it with pretend money": real prices, no real money, nothing on the
// chain. The bot server keeps one per person; the stand-alone web page keeps one in the browser.
// It behaves like the real one, the fee included, so that nothing has to be learned twice.
import { company } from './company.js';
import { CASH_SYMBOL } from './config.js';
import type { Mark } from './crowd.js';
import { FEW, SOME } from './hiding.js';
import { type Position, applyFill } from './rules.js';
import { type Step, type Verdict, inTime, remember } from './trail.js';

/** There is less in the account than the step needs. */
export class NotEnough extends Error {}

export const PRACTICE_GRANT = 100;
/** Kept from every practice trade and payment, in cash: about what AnomaPay keeps from a real one. */
export const PRACTICE_FEE = 0.026;

const WEEK_MS = 7 * 86_400_000;

export interface Book {
  cash: number;
  positions: readonly Position[];
  trail?: readonly Step[];
  /** All the pretend money that was ever handed out. The trail forgets what is long past. */
  given?: number;
}

/** Whether what was read from somewhere can be such an account. */
export function isBook(x: unknown): x is Book {
  const { cash, positions, trail = [] } = (x ?? {}) as Partial<Book>;
  return Number.isFinite(cash) && Array.isArray(positions) && Array.isArray(trail);
}

export const newBook = (at: number): Book => topUp({ cash: 0, positions: [], trail: [] }, at);

export function topUp(book: Book, at: number): Book {
  return { ...book, cash: book.cash + PRACTICE_GRANT, given: (book.given ?? 0) + PRACTICE_GRANT, trail: remember(book.trail, { kind: 'in', at, got: { symbol: CASH_SYMBOL, amount: PRACTICE_GRANT } }) };
}

/**
 * Lets some weeks go by, which only pretend money can do: everything in this account was so much
 * earlier then. So whoever tries it out sees at once what waiting changes, and need not take it on trust.
 */
export const weeksLater = <B extends Book>(book: B, weeks: number): B => ({ ...book, trail: book.trail?.map((s) => ({ ...s, at: s.at - weeks * WEEK_MS })) });

/** No mark is older than so many weeks. */
export const MOST_WEEKS = 5;
/**
 * So many weeks have to go by until a step would be hidden, going by what others really did in the
 * last ones, or at least hidden better. Nothing where waiting changes nothing.
 */
export function weeksFor(verdict: Verdict, marks?: Mark[]): number | undefined {
  const at = inTime(verdict);
  if (!at) return undefined;
  const passed = at.minutes / (WEEK_MS / 60_000);
  if (!marks?.length) return passed < 1 ? 1 : undefined;
  const now = marks.at(-1)!.at;
  // An hour less: the newest mark may be a little older than the moment that is asked about.
  const shown = Array.from({ length: MOST_WEEKS }, (_, i) => company(marks, now - (i + 1) * WEEK_MS + 3_600_000, now, at.leg, []) ?? 0);
  const enough = [FEW, SOME, 1].find((n) => shown.some((times) => times >= n));
  const weeks = enough === undefined ? 0 : shown.findIndex((times) => times >= enough) + 1;
  return weeks > passed ? Math.ceil(weeks - passed) : undefined;
}

const held = (book: Book, symbol: string) => (symbol === CASH_SYMBOL ? book.cash : (book.positions.find((p) => p.symbol === symbol)?.amount ?? 0));

/** The fee in the coin that is given. `price`: of that coin, so 1 for cash. */
export const practiceFee = (price: number): number => PRACTICE_FEE / price;

/**
 * How much of what was asked for really goes out: like in a real account the fee comes on top, in
 * the same coin, and only "all of it" has to make room for it. Throws when there is not enough.
 */
function practiceFit(have: number, wanted: number, fee: number): number {
  // "All of it" may differ from what is there in the last digit.
  if (!(wanted > 0) || !(fee >= 0) || wanted > have * (1 + 1e-9)) throw new NotEnough('not-enough');
  const goes = Math.min(wanted, have - fee);
  if (!(goes > 0)) throw new NotEnough('not-enough');
  return goes;
}

/** Books a practice trade. `amount` is cash for a buy and coins for a sell; the fee comes on top. */
export function practiceTrade<B extends Book>(book: B, side: 'buy' | 'sell', symbol: string, amount: number, price: number, at: number): { book: B; paid: number; fee: number; received: number } {
  const giving = side === 'buy' ? CASH_SYMBOL : symbol;
  const fee = practiceFee(side === 'buy' ? 1 : price);
  const paid = practiceFit(held(book, giving), amount, fee);
  const received = side === 'buy' ? paid / price : paid * price;
  const gone = paid + fee;
  const sold = side === 'sell' ? book.positions.find((p) => p.symbol === symbol) : undefined;
  return {
    paid,
    fee,
    received,
    book: {
      ...book,
      cash: side === 'buy' ? Math.max(0, book.cash - gone) : book.cash + received,
      // What a coin cost is everything that was spent on it, the fee included.
      positions: applyFill(book.positions, side === 'buy' ? { side, symbol, amount: received, cash: gone } : { side, symbol, amount: gone, cash: received }),
      trail: remember(book.trail, { kind: 'trade', at, paid: { symbol: giving, amount: paid }, got: { symbol: side === 'buy' ? symbol : CASH_SYMBOL, amount: received }, ...(sold && { cost: sold.cost * Math.min(1, gone / sold.amount) }) }),
    },
  };
}

/** Sends pretend money away. `open`: to an ordinary address, which a stranger could see. `price`: of the coin that is sent. */
export function practiceSend<B extends Book>(book: B, symbol: string, amount: number, open: boolean, at: number, price = 1): B {
  const fee = practiceFee(price);
  const sent = practiceFit(held(book, symbol), amount, fee);
  const gone = sent + fee;
  return {
    ...book,
    cash: symbol === CASH_SYMBOL ? Math.max(0, book.cash - gone) : book.cash,
    positions: symbol === CASH_SYMBOL ? book.positions : applyFill(book.positions, { side: 'sell', symbol, amount: gone, cash: 0 }),
    trail: remember(book.trail, { kind: 'out', at, paid: { symbol, amount: sent }, open }),
  };
}
