// What there is to say about the price of a trade before somebody approves it: how it stands next to the
// market's, what gets lost on the way, and what else speaks against it. The last look shows it. And what
// any step costs, how long it takes and what it brings at the least.
import { CASH_SYMBOL } from '../../../src/core/config';
import { type Prepared, gapOf } from '../live';
import { isExample } from '../practice';
import { t } from '../state';
import { dotted, esc, figure, group, kv, remark, share, small, wait } from '../ui';
import { HIGH_FEE, handedEarly, openBefore, staysBehind } from './answers';

interface Deal {
  /** Missing as long as there is no price. */
  p?: Prepared;
  /** The coin's price in cash from another source, to hold AnomaPay's against. */
  market?: number;
  /** What the chat has shown for an order. 0: it is none from there. */
  promised: number;
  side: 'buy' | 'sell';
  practice: boolean;
  /** The person's own limit that it goes over, in words. */
  over: string;
  /** It has become worse since it was approved, and has to be approved again. */
  moved: boolean;
}

/** The share of the trade from which a fee is small. */
const FINE_FEE = 0.03;
/** Worse than the market price by this share: a word of warning, and from the second one on a second yes. */
const WORSE = 0.03;
const MUCH_WORSE = 0.1;
/** Closer to the market price than this is the same to people. */
const SAME = 0.001;

/** How much less comes back than at the market's price, as a share. */
const gap = ({ p, market }: Deal): number => (p && market ? gapOf(p, market) : 0);
/** How much less comes back than the chat has shown. */
const less = ({ p, promised }: Deal): number => (p && promised > 0 ? 1 - p.received / promised : 0);
/** So bad that one yes is not enough. */
export const isBad = (deal: Deal): boolean => Math.max(gap(deal), less(deal)) >= MUCH_WORSE;

/** What comes back, next to what the market's price would bring. With pretend money the two are the same. */
export function against(deal: Deal): string {
  if (!deal.p || !deal.market) return '';
  const w = t().review;
  const g = gap(deal);
  return `<span class="num${g >= MUCH_WORSE ? ' down' : g >= WORSE ? ' mid' : ''}">${Math.abs(g) < SAME ? w.asMarket : w.vs(`${g > 0 ? '−' : '+'}${share(Math.abs(g))}`)}</span>`;
}

/** What a step costs and how long it takes. Numbers are what one looks for here, so they stand in rows, each where it is found at a glance. */
interface SmallPrint {
  /** What AnomaPay takes. It may take nothing one day. Missing as long as nobody knows it. */
  fee: number | undefined;
  given: number;
  symbol: string;
  /** Where the coin is called something else than usual, see `small`. */
  named?: string;
  /** What the network takes on top of it, in words. */
  network?: string;
  /** With pretend money nobody has to wait. */
  practice?: boolean;
  /** What a sale has brought, before the fee. */
  first?: string;
  /** What comes back at the least, behind the time. */
  last?: string;
}
export function smallPrint({ fee, given, symbol, named, network, practice, first = '', last = '' }: SmallPrint): string {
  const w = t().review;
  // It is as much for a large trade as for a small one. How large a part of it that is only matters where it is one.
  const part = (fee ?? 0) / given;
  const takes = fee === undefined ? wait(8) : fee > 0 ? dotted(small(fee, symbol, named), part >= 0.01 ? share(part) : '') : w.noFee;
  return group([first, kv(w.fee, takes), network ? kv(w.network, network) : '', practice ? '' : kv(w.takes, w.aMinute), last], 'print');
}
/** The sum with the fee in it, where there is one. */
export const withFee = (fee: number, given: number, symbol: string): string => (fee > 0 ? t().review.withFee(figure(given + fee, symbol)) : '');

export function warnings(deal: Deal): string[] {
  const { p, market, side, practice, over, moved } = deal;
  if (!p) return [];
  const w = t().review;
  const [price, much] = gap(deal) >= WORSE ? [w.gap(share(gap(deal))), gap(deal) >= MUCH_WORSE] : less(deal) >= WORSE ? [w.worse(share(less(deal))), true] : ['', false];
  const part = p.feeGiven / p.given;
  const fine = Math.ceil(((side === 'buy' ? p.given : p.received) * part) / FINE_FEE);
  const fee = part > HIGH_FEE ? w.feeHigh(share(part), `${fine} ${CASH_SYMBOL}`, share(FINE_FEE)) : '';
  // All of them say what gets lost on the way, so they stand in one box, and that stands first if it is much, or new.
  const says = [moved ? w.moved : '', price, fee, moved ? w.lookAgain : ''].filter(Boolean);
  const lost = says.length ? remark('alert', says.join(' '), much ? 'bad' : 'warn') : '';
  const first = much || moved;
  const blind = isExample(p.quote) ? remark('alert', w.example) : !price && !practice && !market ? remark('alert', w.noMarket) : '';
  return [first ? lost : '', ...openBefore(practice), over ? remark('alert', `${esc(over)} ${w.over}`, 'warn') : '', first ? '' : lost, blind, handedEarly(p.early), ...staysBehind(p.rest, p.sell)];
}
