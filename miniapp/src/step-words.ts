// What a money step is called: while it goes on, when it is done, and when it came to nothing.
import type { Leg } from '../../src/core/config';
import { shortAddress } from '../../src/core/format';
import { WRAPPED_SYMBOL } from '../../src/core/transfer';
import type { Job, What } from './job';
import { t } from './state';
import { isTrouble } from './trouble';
import { coin, figure, label, leg, small } from './ui';

const nameOf = (l: Leg) => label(coin(l.symbol));

type Payment = Extract<What, { kind: 'send' }>;
/** What the coin of a payment is called where it arrives. BNB that was sent as what it is inside AnomaPay is WBNB there, which is another coin to everybody. */
export const sentAs = ({ sent, to }: Payment): string => (sent.symbol === WRAPPED_SYMBOL && to.kind === 'wallet' && !to.plain ? sent.symbol : nameOf(sent));
/** The same with how much it is. */
export const sentLeg = (w: Payment): string => `${figure(w.sent.amount, w.sent.symbol)} ${sentAs(w)}`;

/** What is given in a step, and so also the coin its fee is paid in. */
export const givenOf = (w: What): Leg => ('paid' in w ? w.paid : w.kind === 'send' ? w.sent : w.amount);

/** "10 USDT → 0.0114 BNB": what is given, and what comes of it. The arrow never stands alone at the end of a line. */
export const dealOf = (w: What): string => {
  if (w.kind === 'send') return `${sentLeg(w)} →\u00a0${shortAddress(w.to.kind === 'wallet' ? w.to.address : w.to.payAddress)}`;
  const given = leg(givenOf(w).amount, givenOf(w).symbol);
  return 'paid' in w ? `${given} →\u00a0${leg(w.got.amount, w.got.symbol)}` : given;
};

/** "Buying PEPE" */
export function doingOf(w: What): string {
  const p = t().progress;
  switch (w.kind) {
    case 'buy': return p.buying(nameOf(w.got));
    case 'sell': return p.selling(nameOf(w.paid));
    case 'add': return p.adding;
    case 'send': return p.sending(sentAs(w));
  }
}

/** It may have gone out all the same, or may still do so. */
export const isUnclear = (error: unknown): boolean => isTrouble(error, 'lateMaybe', 'oneOfTwo');
/** Whether the same is offered once more. An order that AnomaPay had and turned down is over for the chat too. And what may have gone out must not go out twice. */
export const mayRepeat = ({ order, accepted, end }: Job): boolean => !(order && accepted) && !(end && !end.ok && isUnclear(end.error));

/** "PEPE was not bought" */
export function failedOf(w: What, error?: unknown): string {
  const f = t().failed;
  if (isUnclear(error)) return f.unclear(w.kind === 'send' ? sentAs(w) : nameOf(givenOf(w)));
  switch (w.kind) {
    case 'buy': return f.buy(nameOf(w.got));
    case 'sell': return f.sell(nameOf(w.paid));
    case 'add': return f.add;
    case 'send': return f.send(sentAs(w));
  }
}

/** "Bought PEPE", for one line at the top of the screen. How much it was is not said there: the person may have covered their amounts. */
export function saidOf(w: What): string {
  const r = t().records;
  switch (w.kind) {
    case 'buy': return r.bought(nameOf(w.got));
    case 'sell': return r.sold(nameOf(w.paid));
    case 'add': return r.came(nameOf(w.amount));
    case 'send': return r.went(sentAs(w));
  }
}

/** The fee as people read it. Adding money costs nothing. */
export const feeOf = ({ what: w, fee }: Pick<Job, 'what' | 'fee'>): string | undefined => (fee === undefined || w.kind === 'add' ? undefined : small(fee, givenOf(w).symbol, w.kind === 'send' ? sentAs(w) : undefined));
