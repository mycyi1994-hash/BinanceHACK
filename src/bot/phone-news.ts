// What the phone tells the bot: which account to watch, and how the steps it signed are going. The
// phone's word is good for a message in the chat. The balance itself is only ever taken from the
// chain, so a phone cannot make the bot show money that is not there.
import type { ViewKeys } from '../core/account.js';
import { CASH_SYMBOL } from '../core/config.js';
import { tailOf } from '../core/format.js';
import { lastTrade } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { Done } from './done.js';
import { type Ordering, sameAgain } from './ordering.js';
import { below, press } from './presses.js';
import { type Account, MOST_OLDER, type Order, addressesOf } from './records.js';
import type { Button, Reply } from './reply.js';
import { type UnderWay, type PhoneWord, pastOf } from './under-way.js';

/** What the phone says of a step it has the person's yes for. */
export interface StepWord extends Omit<PhoneWord, 'at' | 'order'> {
  /** How long ago it began, in milliseconds. The phone's own clock may be wrong. */
  ago: number;
}

/** What it says of an order that was made in the chat. */
export interface OrderWord extends StepWord {
  /** Why it failed, in the person's language. */
  reason?: string;
  /** Of `unknown`: whether AnomaPay said at all that it has the order. */
  arrived?: boolean;
}

/** From the yes on the phone until the order is ready to be handed over: the fee is asked for once more, and it is signed. */
const SIGNING_MS = 2 * 60_000;

export function phoneNews(desk: Desk, { overLimit }: Ordering, { done }: Done, way: UnderWay) {
  const { clock, coin, hasAccount, screen, sealer, store, toDeposit, toMenu, words } = desk;

  /**
   * The phone brings the account it holds: the addresses and the view-only keys, never the signing
   * key. `swap`: the person wants this one looked after instead of the one so far. `backedUp`: they
   * have its 24 words already.
   */
  function onAccount(userId: number, { viewKeys, ...addresses }: { payAddress: string; depositAddress: string; older?: readonly string[]; viewKeys: ViewKeys }, { swap = false, backedUp = false } = {}): { known: true } | { other: string } | { say: Reply[] } {
    const { account: old, hadAccount } = store.meet(userId);
    const kept: Account = { ...addresses, sealedViewKeys: sealer.seal(JSON.stringify(viewKeys)), createdAt: clock() };
    if (old?.payAddress === kept.payAddress) {
      // Whoever has the keys knows best which deposit address is in use. But a phone that has the account from its 24 words may not know all of
      // them, and money may still be sent to each.
      const others = [...new Set([...(kept.older ?? []), ...addressesOf(old)])].filter((a) => a !== kept.depositAddress).slice(0, MOST_OLDER);
      store.update(userId, (x) => {
        if (old.depositAddress !== kept.depositAddress) x.waitingTold = undefined;
        x.account = { ...kept, older: others.length ? others : undefined, createdAt: old.createdAt };
      });
      return { known: true };
    }
    if (old && !swap) return { other: old.payAddress };
    // A different account starts with an empty picture; the chain fills it in. And what the old one
    // was waiting for would be looked for in the new one.
    if (old) store.dropAccount(userId);
    const u = store.update(userId, (x) => {
      x.account = kept;
      x.apart = undefined;
      x.practising = false;
    });
    const w = words(u);
    const backup = backedUp ? undefined : screen({ place: 'backup' });
    const isNew = !old && !hadAccount && !backedUp;
    return {
      say: [{
        // Any but a first new account comes with a warning: it may have been somebody else.
        text: old ? w.accountChanged : isNew ? w.accountOpen : w.accountHere,
        ...(isNew && { quiet: true }),
        buttons: [...(backup ? [[{ text: w.b.words, webApp: backup, style: 'primary' as const }]] : []), [toDeposit(u), ...toMenu(u)]],
      }],
    };
  }

  /** What stands in the chat while a page in the phone's browser asks for it, see codes.ts. */
  const codeFor = (userId: number, digits: string): Reply => ({ text: words(store.user(userId)).code(digits) });

  /** Whether this is the account that is looked after here. The phone may hold another one by now, or this chat may. */
  function isWatched(userId: number, tail: string | undefined): boolean {
    const u = store.user(userId);
    return hasAccount(u) && tailOf(u.account!.payAddress) === tail;
  }

  /**
   * What the phone says of an order, in the terms of a step. The amounts are the phone's: it knows
   * what was signed. Where everything is sold, the fee is taken out of it, and the price may have
   * moved since the card was written.
   */
  const ofOrder = ({ id }: Order, { ago, ...word }: StepWord): PhoneWord => ({ ...word, order: id, at: clock() - ago });
  const isFor = ({ side, symbol }: Order, { paid, got }: StepWord) => (side === 'buy' ? paid?.symbol === CASH_SYMBOL && got?.symbol === symbol : paid?.symbol === symbol && got?.symbol === CASH_SYMBOL);

  /**
   * A phone has the yes for an order, has signed it, and asks for it right before it is handed over
   * to AnomaPay. Only one gets it, once: so an order is not traded twice, by two devices or two
   * presses, nor after it was cancelled here, and from this moment on it cannot be cancelled any
   * more. The same try gets the same answer again, because the first one may have got lost on the
   * way. Returns why not, or nothing.
   */
  function takeOrder(userId: number, orderId: string, word: StepWord): 'order-closed' | 'order-old' | 'order-taken' | { refused: Reply } | undefined {
    const order = store.order(orderId);
    if (!order || order.userId !== userId || order.practice || !isFor(order, word)) return 'order-closed';
    const u = store.user(userId);
    const holder = u.going?.find((g) => g.order === orderId);
    if (holder?.state === 'handed' && holder.id === word.id) return undefined;
    const close = (status: Order['status']) => store.updateOrder(orderId, (o) => (o.status = status));
    // What had to come in time is the yes, and the phone knows when that was.
    if (order.status === 'pending' && clock() - Math.min(word.ago, SIGNING_MS) > order.expiresAt) close('expired');
    if (order.status !== 'pending') return order.status === 'expired' ? 'order-old' : holder && holder.state !== 'failed' && holder.state !== 'lost' ? 'order-taken' : 'order-closed';
    const over = order.side === 'buy' ? overLimit(u, Number(order.sellAmount), false) : undefined;
    if (over) {
      close('cancelled');
      return { refused: { text: words(u).noOrder + over, why: over, buttons: [[{ text: words(u).b.changeLimit, data: press.rules }, ...desk.toMenu(u)]] } };
    }
    return way.hear(u, { ...ofOrder(order, word), state: 'handed' }) ? undefined : 'order-taken';
  }

  /** The phone did not hand it over after all. The order waits for a yes as before. */
  function giveBack(userId: number, orderId: string, id: string): void {
    const u = store.user(userId);
    if (u.going?.find((g) => g.id === id)?.order === orderId && way.drop(u, id)) store.updateOrder(orderId, (o) => (o.status = 'pending'));
  }

  /**
   * How an order goes that a phone has taken. AnomaPay needs about a minute to make the proof and
   * put the trade on the chain. The phone is not needed for that: the person may close it, and
   * the bot tells the outcome when the chain shows it.
   */
  function onOrder(userId: number, orderId: string, { reason = '', arrived = true, ...word }: OrderWord): Reply[] {
    const order = store.order(orderId);
    const u = store.user(userId);
    // It was given to one try only. Nothing of it can become of any other.
    if (!order || !u.going?.some((g) => g.id === word.id && g.order === orderId)) return [];
    const w = words(u);
    const c = coin(u, order.symbol);
    const first = !lastTrade(pastOf(u));
    const said = ofOrder(order, word);
    const from = way.hear(u, said);
    if (!from) return [];
    // The card in the chat still asks for an approval until something takes its place.
    const open = from === 'handed';
    const card = open ? { replaces: orderId } : {};
    const onwards: Button[] = [{ text: w.b.balance, data: below(press.balance) }, { text: w.b.menu, data: below(press.menu) }];
    switch (word.state) {
      case 'unknown':
        return [{ text: w.unknownOutcome(c, order.side, arrived), buttons: [onwards], ...card }];
      case 'failed':
        return [{ text: w.failed(c, order.side, reason), buttons: [[{ text: w.b.again, data: sameAgain(u, order), style: 'primary' }], onwards], ...card }];
      case 'done':
        // Also what went for the fee had cost something.
        return [{ ...done(u, order.side, order.symbol, said.paid!.amount, said.got!.amount, { first, hash: word.hash, cost: order.cost && (order.cost * (said.leaves ?? said.paid!.amount)) / Number(order.sellAmount) }), ...card }];
      default:
        // Found again after a long silence: the chat has been told before that it is on its way.
        return open ? [{ text: w.sent(c, order.side), ...card }] : [];
    }
  }

  /**
   * The phone hands over something of its own, without an order from the chat. The person sees there
   * how it goes, so nothing is said here. The chain's news say it if the phone is closed before.
   */
  function onStep(userId: number, { ago, ...word }: StepWord): void {
    const u = store.user(userId);
    if (hasAccount(u) && (word.paid || word.got)) way.hear(u, { ...word, at: clock() - ago });
  }

  return { codeFor, isWatched, onAccount, takeOrder, giveBack, onOrder, onStep };
}
