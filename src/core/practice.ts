// The account behind "try it with pretend money": real prices, no real money, nothing on the
// chain. The bot server keeps one per person; the stand-alone web page keeps one in the browser.
import { CASH_SYMBOL } from './config.js';
import { type Position, applyFill } from './rules.js';
import { type Step, remember } from './trail.js';

export const PRACTICE_GRANT = 100;
/** Taken from every practice trade: about what AnomaPay kept from a real one on 2026-12-22. */
export const PRACTICE_FEE = 0.026;

export interface Book {
  cash: number;
  positions: Position[];
  trail?: Step[];
}

export function newBook(at: number): Book {
  return topUp({ cash: 0, positions: [], trail: [] }, at);
}

export function topUp(book: Book, at: number): Book {
  return { ...book, cash: book.cash + PRACTICE_GRANT, trail: remember(book.trail, { kind: 'in', at, got: { symbol: CASH_SYMBOL, amount: PRACTICE_GRANT } }) };
}

const held = (book: Book, symbol: string) => (symbol === CASH_SYMBOL ? book.cash : (book.positions.find((p) => p.symbol === symbol)?.amount ?? 0));

/** What a practice trade would bring at this price. `amount` is cash for a buy and coins for a sell. */
export const practiceQuote = (side: 'buy' | 'sell', amount: number, price: number): number =>
  side === 'buy' ? Math.max(0, amount - PRACTICE_FEE) / price : Math.max(0, amount * price - PRACTICE_FEE);

/** Books a practice trade. Throws when there is not enough to give. */
export function practiceTrade<B extends Book>(book: B, side: 'buy' | 'sell', symbol: string, amount: number, price: number, at: number): { book: B; received: number } {
  const giving = side === 'buy' ? CASH_SYMBOL : symbol;
  const have = held(book, giving);
  // "All of it" may differ from what is there in the last digit.
  const spend = amount > have && amount <= have * (1 + 1e-9) ? have : amount;
  if (!(spend > 0) || spend > have) throw new Error('not-enough');
  const received = practiceQuote(side, spend, price);
  const coins = side === 'buy' ? received : spend;
  const cash = side === 'buy' ? spend : received;
  return {
    received,
    book: {
      ...book,
      cash: book.cash + (side === 'buy' ? -spend : received),
      positions: applyFill(book.positions, { side, symbol, amount: coins, cash }),
      trail: remember(book.trail, { kind: 'trade', at, paid: { symbol: giving, amount: spend }, got: { symbol: side === 'buy' ? symbol : CASH_SYMBOL, amount: received } }),
    },
  };
}

/**
 * Sends pretend money away, with a fee on top in the same coin. `open`: to an ordinary address,
 * which a stranger could see.
 */
export function practiceSend<B extends Book>(book: B, symbol: string, amount: number, open: boolean, at: number, fee = 0): B {
  const have = held(book, symbol);
  const gone = amount + fee;
  if (!(amount > 0) || fee < 0 || gone > have * (1 + 1e-9)) throw new Error('not-enough');
  return {
    ...book,
    cash: symbol === CASH_SYMBOL ? Math.max(0, book.cash - gone) : book.cash,
    positions: symbol === CASH_SYMBOL ? book.positions : applyFill(book.positions, { side: 'sell', symbol, amount: gone, cash: 0 }),
    trail: open ? remember(book.trail, { kind: 'out', at, paid: { symbol, amount } }) : book.trail,
  };
}
