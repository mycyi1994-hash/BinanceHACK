// A phone, as far as the bot hears of it: what it says of an order from the chat. Like the real one
// it knows, once an order is signed, exactly what will leave the account and what will come in.
import { expect } from 'vitest';
import type { Engine, Reply } from '../src/bot/engine.js';
import type { OrderWord } from '../src/bot/phone-news.js';
import type { Order, Records } from '../src/bot/records.js';

/** What the person has said yes to on the phone. Without a word it is just what the card in the chat said. */
export interface Yes {
  /** From everything there is, the fee is taken out of what is given. */
  gives?: number;
  /** The price has moved since the card was written. */
  brings?: number;
  /** In the coin that is given. */
  fee?: number;
}
type Shown = Required<Pick<OrderWord, 'paid' | 'got' | 'leaves'>>;
type Word = Partial<Omit<OrderWord, 'state' | keyof Shown>>;

/** What the chain will show of an order. */
export function signed({ side, symbol, sellAmount, expected }: Order, { gives = Number(sellAmount), brings = Number(expected), fee = side === 'buy' ? 0.05 : 0 }: Yes = {}): Shown {
  const [given, coming] = side === 'buy' ? ['USDT', symbol] : [symbol, 'USDT'];
  return { paid: { symbol: given, amount: gives }, got: { symbol: coming, amount: brings }, leaves: gives + fee };
}

/** `yeses`: what the person has said yes to so far, where the phone goes on with another run of the bot. */
export function phoneOf(engine: Engine, store: Records, user: number, yeses = new Map<string, Yes>()) {
  /** Every try has a name of its own. Here that is one per order, unless another one is given. */
  const named = (order: string, word: Word) => {
    const o = store.order(order);
    return { id: `try-${order}`, ago: 0, ...(o && signed(o, yeses.get(order))), ...word };
  };
  /** Approve was pressed and the order is signed. May it go out? */
  const take = (order: string, { gives, brings, fee, ...word }: Yes & Word = {}) => {
    yeses.set(order, { gives, brings, fee });
    return engine.takeOrder(user, order, { state: 'handed', ...named(order, word) });
  };
  const say = (order: string, { state, ...word }: Word & Pick<OrderWord, 'state'>): Reply[] => engine.onOrder(user, order, { state, ...named(order, word) });
  return {
    take,
    say,
    back: (order: string, id = `try-${order}`) => engine.giveBack(user, order, id),
    /** As it usually goes: it may, and AnomaPay has it. */
    send: (order: string, yes: Yes & Word = {}): Reply[] => {
      expect(take(order, yes)).toBeUndefined();
      return say(order, { state: 'going' });
    },
    /** The order as it stands on the chain, for `PlayedAccount.trade`. */
    trade: (order: string): [paid: [string, number], got: [string, number], fee: number] => {
      const { paid, got, leaves } = signed(store.order(order)!, yeses.get(order));
      return [[paid.symbol, paid.amount], [got.symbol, got.amount], leaves - paid.amount];
    },
  };
}
