// Pretend money that is traded and sent on the phone's own screens. The bot keeps the books of it, so the phone asks for each step here.
import { CASH_SYMBOL } from '../core/config.js';
import { NotEnough, practiceSend as sendPretend, practiceTrade as tradePretend } from '../core/practice.js';
import type { Desk } from './desk.js';

/** Why a step with pretend money, made on the phone's own screens, is not carried out. */
type NoPractice = 'not-practising' | 'not-traded' | 'no-price' | 'not-enough';

/** What a step with pretend money books, or nothing when there is too little of it. Any other error is a fault of ours and goes on up. */
export function ifEnough<T>(book: () => T): T | undefined {
  try {
    return book();
  } catch (e) {
    if (e instanceof NotEnough) return undefined;
    throw e;
  }
}

export function pretend(desk: Desk) {
  const { clock, countBuy, practising, priceOf, store, tokenOf } = desk;

  /** A practice trade made on the phone's own trade screen. */
  async function practiceTrade(userId: number, side: 'buy' | 'sell', symbol: string, units: number): Promise<{ received: number } | { error: NoPractice }> {
    const px = tokenOf(symbol) && (await priceOf(symbol));
    // Looked up after the wait: the person may have left practice, or been forgotten, by now.
    const u = store.user(userId);
    if (!u.practice || !practising(u)) return { error: 'not-practising' };
    if (!tokenOf(symbol)) return { error: 'not-traded' };
    if (px === undefined) return { error: 'no-price' };
    const { practice } = u;
    const deal = ifEnough(() => tradePretend(practice, side, symbol, units, px, clock()));
    if (!deal) return { error: 'not-enough' };
    store.count('practiceTrades');
    store.update(userId, (x) => {
      x.practice = deal.book;
      if (side === 'buy') countBuy(x.practice, units);
    });
    return { received: deal.received };
  }

  async function practiceSend(userId: number, symbol: string, units: number, open: boolean): Promise<{ ok: true } | { error: NoPractice }> {
    // A coin that cannot be traded at the moment can still be sent. The fee is worked out from its price.
    const px = symbol === CASH_SYMBOL ? 1 : await priceOf(symbol);
    const u = store.user(userId);
    if (!u.practice || !practising(u)) return { error: 'not-practising' };
    if (px === undefined) return { error: 'no-price' };
    const { practice } = u;
    const book = ifEnough(() => sendPretend(practice, symbol, units, open, clock(), px));
    if (!book) return { error: 'not-enough' };
    store.update(userId, (x) => (x.practice = book));
    return { ok: true };
  }

  return { practiceTrade, practiceSend };
}
export type Pretend = ReturnType<typeof pretend>;
