// What the phone tells the bot: which account to watch, and how the steps it signed are going. The
// phone's word is good for a message in the chat. The balance itself is only ever taken from the
// chain, so a phone cannot make the bot show money that is not there.
import { lastTrade } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { Ordering } from './ordering.js';
import { type Account, type Order, type ViewKeys, leaveAccount } from './records.js';
import type { Reply } from './reply.js';
import { type UnderWay, type Word, announcedBy, pastOf } from './under-way.js';

/** What the phone says of a step made on its own screens. */
export interface StepWord extends Omit<Word, 'at' | 'order'> {
  /** How long ago it began, in milliseconds. The phone's own clock may be wrong. */
  ago: number;
}

/** What the phone says of an order that was made in the chat. */
export interface OrderWord extends Omit<Word, 'id' | 'order' | 'at'> {
  /** Why it failed, in the person's language. */
  reason?: string;
}

export function phoneNews(desk: Desk, { done, sameAgain }: Ordering, way: UnderWay) {
  const { chain, clock, coin, hasAccount, screen, sealer, store, words } = desk;

  /**
   * The phone brings the account it holds: the addresses and the see-only keys, never the signing
   * key. `swap`: the person wants this one looked after instead of the one so far.
   */
  function onAccount(userId: number, { viewKeys, ...addresses }: { payAddress: string; depositAddress: string; viewKeys: ViewKeys }, swap = false): { known: true } | { other: string } | { say: Reply[] } {
    const old = store.user(userId).account;
    const kept: Account = { ...addresses, sealedViewKeys: sealer.seal(JSON.stringify(viewKeys)), createdAt: clock() };
    if (old?.payAddress === kept.payAddress) {
      // The keys at hand were locked with another DATA_KEY, and the phone has just brought them again.
      if (!sealer.fits(old.sealedViewKeys)) store.update(userId, () => (old.sealedViewKeys = kept.sealedViewKeys));
      return { known: true };
    }
    if (old && !swap) return { other: old.payAddress };
    // What the old account was waiting for would be looked for in the new one.
    store.dropOrders(userId);
    const u = store.update(userId, (x) => {
      // A different account starts with an empty picture; the chain fills it in.
      leaveAccount(x);
      x.account = kept;
      x.practising = false;
    });
    const w = words(u);
    const next = [{ text: w.b.add, data: 'dep' }, { text: w.b.menu, data: 'menu' }];
    if (old) return { say: [{ text: w.accountChanged, buttons: [next] }] };
    const backup = screen('?screen=backup');
    return { say: [{ text: w.accountOpen, buttons: [...(backup ? [[{ text: w.b.words, webApp: backup, style: 'primary' as const }]] : []), next] }] };
  }

  /**
   * An order of the chat was signed on the phone. AnomaPay then needs about a minute to make the
   * proof and put the trade on the chain. The phone is not needed for that: the person may close
   * it, and the bot tells the outcome when the chain shows it. A word that comes late still
   * counts, even if the order was cancelled or had run out in the chat meanwhile.
   */
  function onOrder(userId: number, orderId: string, { reason = '', ...word }: OrderWord): Reply[] {
    const order = store.order(orderId);
    if (!order || order.userId !== userId || order.practice) return [];
    const u = store.user(userId);
    const w = words(u);
    const c = coin(u, order.symbol);
    const first = !lastTrade(pastOf(u));
    const closed: Order['status'][] = ['cancelled', 'expired'];
    const wasClosed = closed.includes(order.status);
    const asked = announcedBy(order);
    // The phone knows better what was given and what came back: where everything is sold, the fee is taken out of it.
    const paid = word.paid?.symbol === asked.paid!.symbol ? word.paid : asked.paid!;
    const got = word.got?.symbol === asked.got!.symbol ? word.got : asked.got!;
    const from = way.hear(u, { ...asked, ...word, paid, got });
    if (!from) return [];
    // The card in the chat still asks for an approval until something takes its place.
    const card = from === 'new' ? { replaces: orderId } : {};
    switch (word.state) {
      case 'going':
        // Found again after a long silence: the chat has been told before that it is on its way.
        return from === 'new' ? [{ text: w.sent(c, order.side), ...card }] : [];
      case 'unknown':
        return [{ text: w.unknownOutcome(c), ...card }];
      case 'failed':
        // Nothing has changed, and the chat has said so already.
        if (wasClosed || from === 'lost') return [];
        return [{ text: w.failed(reason), buttons: [[{ text: w.b.again, data: sameAgain(u, order), style: 'primary' }], [{ text: w.b.balance, data: 'bal' }, { text: w.b.menu, data: 'menu' }]], ...card }];
      case 'done':
        return [{ ...done(u, order.side, order.symbol, paid.amount, got.amount, { first, hash: word.hash }), ...card }];
    }
  }

  /**
   * The phone has signed something by itself, without an order from the chat. The person sees there
   * how it goes, so nothing is said here. The chain's news say it if the phone is closed before.
   */
  function onStep(userId: number, { ago, ...word }: StepWord): void {
    const u = store.user(userId);
    // The names of the coins go into messages, so only those on AnomaPay's list are taken.
    const listed = [word.paid, word.got].every((leg) => !leg || chain.tokens.some((t) => t.symbol === leg.symbol));
    if (hasAccount(u) && listed && (word.paid || word.got)) way.hear(u, { ...word, at: clock() - ago });
  }

  return { onAccount, onOrder, onStep };
}
