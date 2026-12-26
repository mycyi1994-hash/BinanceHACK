// What a button of the bot opens the app with, as it stands in the address: the bot writes it, the app
// reads it. In the phone's browser Telegram adds fields of its own there and signs them, so the app
// has to know which ones are ours (`OURS`). All of that is told here and nowhere else.
import { plain } from './format.js';

const SCREENS = ['create', 'practice', 'eye', 'deposit', 'withdraw', 'trade', 'records', 'backup'] as const;
export type Place = (typeof SCREENS)[number];

export interface Opening {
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

const NAMES = ['screen', 'order', 'plan', 'buy', 'amount', 'sell', 'share', 'practice'] as const;
type Fields = Partial<Record<(typeof NAMES)[number], string>>;
/** Everything that the bot may write into an address. All other fields are Telegram's. */
export const OURS: ReadonlySet<string> = new Set(NAMES);

/** What stands behind the address of the app for this: nothing, or a question mark and the fields. */
export function linkTo({ place, order, offer, practice }: Partial<Omit<Opening, 'broken'>> = {}): string {
  const { amount, share, ...what }: { plan?: string; buy?: string; sell?: string; amount?: number; share?: number } = offer ?? {};
  const fields: Fields = { screen: place, order, ...what, amount: amount === undefined ? undefined : plain(amount), share: share?.toString(), practice: practice ? '1' : undefined };
  const query = String(new URLSearchParams(NAMES.flatMap((name) => (fields[name] === undefined ? [] : [[name, fields[name]]]))));
  return query && `?${query}`;
}

export function openingOf(query: string): Opening {
  const q = new URLSearchParams(query);
  const field = (name: (typeof NAMES)[number]) => q.get(name);
  const practice = field('practice') === '1';
  const [order, plan, buy, sell] = [field('order'), field('plan'), field('buy'), field('sell')];
  if (order) return { practice, order };
  if (plan) return { practice, offer: { plan } };
  if (buy) {
    const amount = Number(field('amount'));
    return amount > 0 && amount < 1e15 ? { practice, offer: { buy, amount } } : { practice, broken: true };
  }
  if (sell) {
    const share = Number(field('share') ?? 100);
    return share > 0 && share <= 100 ? { practice, offer: { sell, share } } : { practice, broken: true };
  }
  return { practice, place: SCREENS.find((x) => x === field('screen')) };
}
