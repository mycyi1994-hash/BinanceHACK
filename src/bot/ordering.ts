// Orders: checked against the person's own limits, shown first, and carried out only once approved.
// A real order is signed on the phone; what the phone then reports comes in here too.
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { amount, cash, plain } from '../core/format.js';
import type { Leg } from '../core/outside.js';
import { practiceQuote, practiceSend as sendPretend, practiceTrade as tradePretend } from '../core/practice.js';
import { checkBuy } from '../core/rules.js';
import { lastTrade, remember } from '../core/trail.js';
import type { Desk } from './desk.js';
import { type Order, type UserRecord, type ViewKeys, leaveAccount, newOrderId } from './records.js';
import type { Button, Reply } from './reply.js';

/** What the phone may ask an order for when a button of the bot's own message opened it. */
export interface Ask {
  plan?: string;
  sell?: string;
  /** Percent of the holding. */
  share?: number;
  practice?: boolean;
}

export interface Offer {
  order?: Order;
  reply: Reply;
}

const ORDER_LIFETIME_MS = 60_000;
/** The phone's report and the chain's picture of the same trade are matched within this time. */
export const SAME_TRADE_MS = 15 * 60_000;
const TX_HASH = /^0x[0-9a-f]{64}$/i;

export function ordering(desk: Desk) {
  const { bookTag, chain, clock, coin, countBuy, hasAccount, miniAppUrl, money, practising, priceOf, screen, sealer, spentToday, store, tokenOf, toMenu, words } = desk;

  /** Why this buy is not possible now: the money is not there, or one of the person's own limits says no. */
  function refusedBuy(u: UserRecord, spend: number, practice: boolean): Reply | undefined {
    const w = words(u);
    const m = money(u, practice);
    const spent = spentToday(u, m);
    const check = checkBuy(u.rules, spend, spent, m.cash);
    if (check.ok) return undefined;
    const more = practice ? { text: w.b.topUp, data: 'practice:top' } : { text: w.b.add, data: 'dep' };
    const said = { balance: w.refusedMoney(check.limit, spend), maxPerTrade: w.refusedTrade(check.limit, spend), maxPerDay: w.refusedDay(check.limit, spent, check.wanted) }[check.rule];
    return { text: bookTag(u, practice) + said, buttons: [[check.rule === 'balance' ? more : { text: w.b.limits, data: 'rules' }]] };
  }

  /** Checks the limits and prices a buy. Without `order`, the reply says why there is none. */
  async function makeBuy(u: UserRecord, token: TokenInfo, spend: number, reason: Order['reason'], practice: boolean): Promise<Offer> {
    const w = words(u);
    const c = coin(u, token.symbol);
    const tag = bookTag(u, practice);
    if (!(spend > 0)) return { reply: { text: w.noAmount } };
    const refusal = refusedBuy(u, spend, practice);
    if (refusal) return { reply: refusal };
    const px = await priceOf(token.symbol);
    if (px === undefined) return { reply: { text: tag + w.noPrice(c) } };
    const expected = practice ? practiceQuote('buy', spend, px) : spend / px;
    const order = newOrder(u.id, 'buy', token.symbol, spend, expected, reason, practice);
    return { order, reply: orderCard(u, order, w.buyCard(c, spend, expected, px, Boolean(miniAppUrl))) };
  }

  async function makeSell(u: UserRecord, token: TokenInfo, fraction: number, reason: Order['reason'], practice: boolean): Promise<Offer> {
    const w = words(u);
    const c = coin(u, token.symbol);
    const tag = bookTag(u, practice);
    const held = money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held || held.amount <= 0) return { reply: { text: tag + w.notHeld(c) } };
    const px = await priceOf(token.symbol);
    if (px === undefined) return { reply: { text: tag + w.noPrice(c) } };
    const units = held.amount * fraction;
    const expected = practice ? practiceQuote('sell', units, px) : units * px;
    const cost = held.cost * fraction;
    const order = newOrder(u.id, 'sell', token.symbol, units, expected, reason, practice);
    return { order, reply: orderCard(u, order, w.sellCard(c, units, fraction, expected, cost > 0 ? (expected / cost - 1) * 100 : undefined, Boolean(miniAppUrl))) };
  }

  function newOrder(userId: number, side: Order['side'], symbol: string, sellAmount: number, expected: number, reason: Order['reason'], practice: boolean): Order {
    const now = clock();
    const order: Order = { id: newOrderId(), userId, side, symbol, sellAmount: plain(sellAmount), expected: plain(expected), status: 'pending', reason, createdAt: now, expiresAt: now + ORDER_LIFETIME_MS, ...(practice ? { practice } : {}) };
    store.putOrder(order);
    return order;
  }

  /** Approval happens on the phone screen that holds the signing key. In practice that screen is the same. */
  function orderCard(u: UserRecord, order: Order, text: string): Reply {
    const { b } = words(u);
    const webApp = screen(`?order=${order.id}`);
    return {
      text: bookTag(u, order.practice === true) + text,
      card: order.id,
      buttons: [[webApp ? { text: b.approveOnPhone, webApp, style: 'success' } : { text: b.approve, data: `ok:${order.id}`, style: 'success' }], [{ text: b.cancel, data: `no:${order.id}` }]],
    };
  }

  /** The order, if it can still be approved or cancelled; otherwise what to say. */
  function pendingOrder(u: UserRecord, orderId: string | undefined): Order | Reply {
    const w = words(u);
    const order = orderId ? store.order(orderId) : undefined;
    if (!order || order.userId !== u.id) return { text: w.orderGone };
    if (order.status !== 'pending') return { text: w.orderClosed };
    if (clock() > order.expiresAt) {
      store.updateOrder(order.id, (o) => (o.status = 'expired'));
      const again = order.side === 'buy' ? `buy:a:${order.symbol}:${order.sellAmount}:${order.practice ? 'p' : 'r'}` : `sell:c:${order.symbol}`;
      return { text: w.orderExpired, buttons: [[{ text: w.b.again, data: again }]] };
    }
    return order;
  }

  /**
   * The phone opens an order to show it. `left`: how long it may still be approved, so that the
   * phone's own clock does not matter. A buy that has come to break a limit since it was made,
   * because another one went out in between, is closed here and not shown any more.
   */
  function openOrder(userId: number, orderId: string): { order: Order; left: number } | { refused: Reply } | undefined {
    const order = store.order(orderId);
    if (!order || order.userId !== userId) return undefined;
    const u = store.user(userId);
    if (order.status === 'pending' && order.side === 'buy' && (!order.practice || u.practice)) {
      const refused = refusedBuy(u, Number(order.sellAmount), order.practice === true);
      if (refused) {
        store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
        return { refused };
      }
    }
    return { order, left: Math.max(0, order.expiresAt - clock()) };
  }

  /** Fills a practice order at the price of this moment. A real one is signed on the phone, never here. */
  async function approvePractice(userId: number, orderId: string | undefined): Promise<{ ok: boolean; received?: number; reply: Reply }> {
    const u = store.user(userId);
    const w = words(u);
    const asked = pendingOrder(u, orderId);
    if ('text' in asked) return { ok: false, reply: asked };
    const px = await priceOf(asked.symbol);
    // Looked at again after the wait for the price: a second press may have filled it by now.
    const order = pendingOrder(u, orderId);
    if ('text' in order) return { ok: false, reply: order };
    if (!order.practice || !u.practice) return { ok: false, reply: { text: w.approveOnPhone } };
    if (px === undefined) return { ok: false, reply: { text: w.noPrice(coin(u, order.symbol)) } };
    const given = Number(order.sellAmount);
    try {
      if (order.side === 'buy' && !checkBuy(u.rules, given, spentToday(u, u.practice), u.practice.cash).ok) throw new Error('changed');
      const { book, received } = tradePretend(u.practice, order.side, order.symbol, given, px, clock());
      const first = !lastTrade(u.practice.trail ?? []);
      store.updateOrder(order.id, (o) => (o.status = 'filled'));
      store.count('practiceTrades');
      store.update(u.id, (x) => {
        x.practice = book;
        if (order.side === 'buy') countBuy(x, x.practice, given);
      });
      return { ok: true, received, reply: done(u, order.side, order.symbol, given, received, { practice: true, first }) };
    } catch {
      store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
      return { ok: false, reply: { text: bookTag(u, true) + w.orderChanged } };
    }
  }

  function cancel(u: UserRecord, orderId: string | undefined): Reply {
    const order = pendingOrder(u, orderId);
    if ('text' in order) return order;
    store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
    return { text: bookTag(u, order.practice === true) + words(u).cancelled, buttons: [toMenu(u)] };
  }

  /**
   * "You bought …", followed by the same trade as everybody else sees it.
   * `onChain`: the bot itself saw the trade in the account, so the balance already includes it.
   */
  function done(u: UserRecord, side: 'buy' | 'sell', symbol: string, given: number, received: number, o: { practice?: boolean; first?: boolean; hash?: string; onChain?: boolean }): Reply {
    const w = words(u);
    const c = coin(u, symbol);
    const coins = `${amount(side === 'buy' ? received : given)} ${c.short}`;
    const money = `${cash(side === 'buy' ? given : received)} ${CASH_SYMBOL}`;
    const line = side === 'buy' ? { paid: money, got: coins } : { paid: coins, got: money };
    return {
      text:
        bookTag(u, o.practice === true) +
        (side === 'buy' ? w.bought(c, received, given) : w.sold(c, given, received)) +
        (o.practice ? w.cashLeft(u.practice!.cash) : o.onChain ? '' : w.soonInBalance) +
        w.record(line, o.practice === true, o.first === true),
      buttons: [
        [{ text: w.b.seeEye, data: 'eye' }],
        ...(o.hash ? [[{ text: w.b.publicRecord, url: `https://bscscan.com/tx/${o.hash}` }]] : []),
        [{ text: w.b.menu, data: 'menu' }],
      ],
    };
  }

  // ---------- what the phone reports ----------

  /** Called when the phone made the keys. The server receives the address and see-only keys, never the signing key. */
  function onAccountCreated(userId: number, account: { payAddress: string; depositAddress: string; viewKeys: ViewKeys }): Reply[] {
    const u = store.update(userId, (x) => {
      // A different account starts with an empty picture; the chain fills it in.
      leaveAccount(x);
      x.account = {
        payAddress: account.payAddress,
        depositAddress: account.depositAddress,
        sealedViewKeys: sealer.seal(JSON.stringify(account.viewKeys)),
        createdAt: clock(),
      };
      x.practising = false;
    });
    // What the old account was waiting for would be looked for in the new one.
    store.closeOrders(userId);
    const w = words(u);
    const backup = screen('?screen=backup');
    return [{ text: w.accountOpen, buttons: [...(backup ? [[{ text: w.b.words, webApp: backup, style: 'primary' as const }]] : []), [{ text: w.b.add, data: 'dep' }, { text: w.b.menu, data: 'menu' }]] }];
  }

  /**
   * Called the moment AnomaPay takes an order the phone signed. AnomaPay then needs about a
   * minute to make the proof and put the trade on the chain. The phone is not needed for that:
   * the person may close the screen, and the bot reports the outcome when it sees it.
   */
  function onOrderSent(userId: number, orderId: string): Reply[] {
    const order = store.order(orderId);
    if (!order || order.userId !== userId || order.status !== 'pending' || order.practice) return [];
    const u = store.user(userId);
    // A phone that was offline reports late: the chain may have shown this very trade already.
    const units = Number(order.side === 'buy' ? order.expected : order.sellAmount);
    const shown = u.trail?.findLast((s) => {
      const leg = order.side === 'buy' ? s.got : s.paid;
      return s.kind === 'trade' && s.seen && !s.hash && leg?.symbol === order.symbol && s.at >= order.createdAt && leg.amount > units / 2 && leg.amount < units * 1.5;
    });
    if (shown) {
      store.updateOrder(orderId, (o) => (o.status = 'filled'));
      return [];
    }
    store.updateOrder(orderId, (o) => {
      o.status = 'sent';
      o.sentAt = clock();
    });
    store.update(userId, (x) => {
      x.movedAt = clock();
      // It is on its way, so a buy counts against today's limit at once.
      if (order.side === 'buy') countBuy(x, x, Number(order.sellAmount));
    });
    return [{ text: words(u).sent(coin(u, order.symbol), order.side), replaces: orderId }];
  }

  /** Called when the phone finished (or failed) a real order. */
  function onOrderResult(userId: number, orderId: string, result: { ok: true; received: number; txHash?: string } | { ok: false; error: string; pending?: boolean }): Reply[] {
    const order = store.order(orderId);
    if (!order || order.userId !== userId || order.practice) return [];
    const u = store.user(userId);
    const w = words(u);
    const c = coin(u, order.symbol);
    if (order.status === 'filled' && !order.txHash && result.ok && result.txHash && TX_HASH.test(result.txHash)) {
      // The bot saw this order on the chain before the phone reported it. Only the link is new.
      store.updateOrder(orderId, (o) => (o.txHash = result.txHash));
      store.update(userId, (x) => noteHash(x, order.symbol, order.side, result.txHash!));
      return [{ text: w.linkLater, buttons: [[{ text: w.b.publicRecord, url: `https://bscscan.com/tx/${result.txHash}` }]] }];
    }
    if (order.status !== 'pending' && order.status !== 'sent') return [];
    const counted = order.status === 'sent';
    const spend = order.side === 'buy' ? Number(order.sellAmount) : 0;
    if (!result.ok && result.pending) {
      // AnomaPay took the request, but the phone could not learn how it ended. It may still go
      // through, so this is not called a failure, and the person is told not to order again yet.
      store.updateOrder(orderId, (o) => {
        o.status = 'unknown';
        o.sentAt ??= clock();
      });
      store.update(userId, (x) => {
        x.movedAt = clock();
        // It may well have gone through, so a buy counts against today's limit (once).
        if (!counted) countBuy(x, x, spend);
      });
      return [{ text: w.unknownOutcome(c) }];
    }
    if (!result.ok) {
      store.updateOrder(orderId, (o) => (o.status = 'failed'));
      // AnomaPay itself said it failed: nothing was spent, so it no longer counts against the limit.
      if (counted) store.update(userId, (x) => countBuy(x, x, -spend));
      return [{ text: w.failed(result.error) }];
    }
    return [fill(u, order, result.received, result.txHash)];
  }

  /**
   * Books a finished real order. `received` is what came back: coins for a buy, cash for a sell.
   * The balance itself is not taken from the phone's word: it changes when the chain shows it.
   */
  function fill(u: UserRecord, order: Order, received: number, txHash?: string, onChain = false): Reply {
    const given = Number(order.sellAmount);
    // A sent or unknown order was already counted against today's limit when it was sent.
    const counted = order.status === 'sent' || order.status === 'unknown';
    const hash = txHash && TX_HASH.test(txHash) ? txHash : undefined;
    const first = !lastTrade(u.trail ?? []);
    const at = clock();
    store.count('trades');
    store.updateOrder(order.id, (o) => {
      o.status = 'filled';
      if (hash) o.txHash = hash;
    });
    store.update(u.id, (x) => {
      x.movedAt = at;
      if (!counted && order.side === 'buy') countBuy(x, x, given);
      const [gave, got] = order.side === 'buy' ? [CASH_SYMBOL, order.symbol] : [order.symbol, CASH_SYMBOL];
      x.trail = remember(x.trail, { kind: 'trade', at, paid: { symbol: gave, amount: given }, got: { symbol: got, amount: received }, hash, ...(onChain ? { seen: true } : {}) });
    });
    return done(u, order.side, order.symbol, given, received, { first, hash, onChain });
  }

  /** The newest trade of this coin that has no transaction yet gets one. */
  function noteHash(x: UserRecord, symbol: string, side: 'buy' | 'sell', hash: string): boolean {
    const step = [...(x.trail ?? [])].reverse().find((s) => s.kind === 'trade' && !s.hash && (side === 'buy' ? s.got : s.paid)?.symbol === symbol && clock() - s.at < SAME_TRADE_MS);
    if (step) step.hash = hash;
    return Boolean(step);
  }

  /**
   * The phone says it has just traded or sent money out by itself, without an order from the chat.
   * Cash that shows up in the next few minutes is then proceeds or change, not a deposit.
   */
  function onPhoneMoved(userId: number, did: { out?: Leg; trade?: { paid: Leg; got: Leg; hash?: string } } = {}): void {
    if (!hasAccount(store.user(userId))) return;
    const at = clock();
    store.update(userId, (x) => {
      x.movedAt = at;
      if (did.out) x.trail = remember(x.trail, { kind: 'out', at, paid: did.out });
      if (did.trade) {
        const { paid, got } = did.trade;
        const hash = did.trade.hash && TX_HASH.test(did.trade.hash) ? did.trade.hash : undefined;
        const side = paid.symbol === CASH_SYMBOL ? 'buy' : 'sell';
        // The chain may have shown it to the bot already; then only the transaction is new.
        const known = [...(x.trail ?? [])].reverse().find((s) => s.kind === 'trade' && s.seen && !s.hash && s.paid?.symbol === paid.symbol && s.got?.symbol === got.symbol && at - s.at < SAME_TRADE_MS);
        if (known) known.hash = hash;
        else {
          store.count('trades');
          x.trail = remember(x.trail, { kind: 'trade', at, paid, got, hash });
          if (side === 'buy') countBuy(x, x, paid.amount);
        }
      }
    });
  }

  // ---------- practice on the phone screens ----------

  /** A practice trade made on the phone's own trade screen. */
  async function practiceTrade(userId: number, side: 'buy' | 'sell', symbol: string, units: number): Promise<{ received: number } | { error: 'not-practising' | 'no-price' | 'not-enough' }> {
    const u = store.user(userId);
    if (!u.practice || !practising(u) || !tokenOf(symbol)) return { error: 'not-practising' };
    const px = await priceOf(symbol);
    if (px === undefined) return { error: 'no-price' };
    try {
      const { book, received } = tradePretend(u.practice, side, symbol, units, px, clock());
      store.count('practiceTrades');
      store.update(userId, (x) => {
        x.practice = book;
        if (side === 'buy') countBuy(x, x.practice, units);
      });
      return { received };
    } catch {
      return { error: 'not-enough' };
    }
  }

  function practiceSend(userId: number, symbol: string, units: number, open: boolean, fee = 0): boolean {
    const u = store.user(userId);
    if (!u.practice || !practising(u)) return false;
    try {
      const book = sendPretend(u.practice, symbol, units, open, clock(), fee);
      store.update(userId, (x) => (x.practice = book));
      return true;
    } catch {
      return false;
    }
  }

  /** A button under one of the bot's own messages opened the phone: make the order it stands for, at the price of now. */
  async function offerSale(u: UserRecord, ask: Ask): Promise<Offer> {
    const w = words(u);
    const practice = ask.practice === true;
    const token = tokenOf(ask.sell);
    const share = ask.share ?? 100;
    if (!token || !(share > 0 && share <= 100)) return { reply: { text: w.oldButton } };
    return makeSell(u, token, share / 100, 'stop', practice);
  }

  return { makeBuy, makeSell, openOrder, approvePractice, cancel, done, fill, offerSale, onAccountCreated, onOrderSent, onOrderResult, onPhoneMoved, practiceTrade, practiceSend };
}

export type Ordering = ReturnType<typeof ordering>;
