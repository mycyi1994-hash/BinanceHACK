// What a link into this app asks for. Every button of the bot that opens the app carries one.

const SCREENS = ['create', 'practice', 'eye', 'deposit', 'withdraw', 'trade', 'records', 'backup'] as const;
export type Place = (typeof SCREENS)[number];

export interface Wish {
  place?: Place;
  /** An order that was made in the chat. */
  order?: string;
  /** An order that is only made now: a scheduled buy, one for so much cash, or selling a share of a coin (in percent). */
  offer?: { plan: string } | { buy: string; amount: number } | { sell: string; share: number };
  /** It names an order, but not one that could be made out. Better none than another one. */
  broken?: boolean;
  /** Which money it is about: real, unless the link says otherwise. */
  practice: boolean;
}

export function wishOf(query: string): Wish {
  const q = new URLSearchParams(query);
  const practice = q.get('practice') === '1';
  const [order, plan, buy, sell] = ['order', 'plan', 'buy', 'sell'].map((name) => q.get(name));
  if (order) return { practice, order };
  if (plan) return { practice, offer: { plan } };
  if (buy) {
    const amount = Number(q.get('amount'));
    return amount > 0 && amount < 1e15 ? { practice, offer: { buy, amount } } : { practice, broken: true };
  }
  if (sell) {
    const share = q.has('share') ? Number(q.get('share')) : 100;
    return share > 0 && share <= 100 ? { practice, offer: { sell, share } } : { practice, broken: true };
  }
  return { practice, place: SCREENS.find((x) => x === q.get('screen')) };
}
