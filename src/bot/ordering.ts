// Orders: checked against the person's own limits, shown first, and carried out only once approved.
// Pretend ones are filled here. A real one is signed on the phone; what becomes of it comes in
// through phone-news.ts and chain-news.ts.
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { plain } from '../core/format.js';
import { MOST, ROUND_AMOUNTS, asTyped, isNearlyAll, nearlyAll } from '../core/hiding.js';
import { PRACTICE_FEE, practiceTrade as tradePretend } from '../core/practice.js';
import { limitBroken } from '../core/rules.js';
import type { Later } from '../core/schedule.js';
import { isOnItsWay } from '../core/stages.js';
import { lastTrade } from '../core/trail.js';
import { LEAST_SHARE } from '../core/wishes.js';
import type { Desk } from './desk.js';
import { type Done, changeOf } from './done.js';
import type { Ahead } from './eye.js';
import { inPercent, press } from './presses.js';
import { ifEnough } from './pretend.js';
import { type Order, type UserRecord, ORDER_LIFETIME_MS, newOrderId } from './records.js';
import type { Reply } from './reply.js';
import { coinsFor } from './texts.js';

/** What the phone may ask an order for: what a button of the bot's own message stands for, or `less` in place of an order that waits. */
export interface Ask {
  plan?: string;
  less?: string;
  buy?: string;
  /** For how much, in cash. */
  amount?: number;
  sell?: string;
  /** Percent of the holding. */
  share?: number;
  practice?: boolean;
}

export interface Offer {
  order?: Order;
  reply: Reply;
}

type Traded = Pick<Order, 'side' | 'symbol' | 'sellAmount' | 'practice'>;

/** The same order at another time: the same money, and of a holding the same share. */
export function laterOf(u: UserRecord, { side, symbol, sellAmount, practice = false }: Traded): Later {
  if (side === 'buy') return { side, amount: Number(sellAmount) };
  const have = (practice ? u.practice : u)?.positions.find((p) => p.symbol === symbol)?.amount ?? 0;
  return { side, share: inPercent(Math.min(1, have > 0 ? Number(sellAmount) / have : 1)) };
}
/** The button that asks for the same order at a new price. */
export function sameAgain(u: UserRecord, order: Traded): string {
  const { side, symbol, sellAmount, practice = false } = order;
  return side === 'buy' ? press.buyFor(symbol, sellAmount, practice) : press.sellShare(symbol, laterOf(u, order).share ?? 100, practice);
}

/** What a stranger could make of an order, as far as that is worth a warning, and what would be better. */
interface Onlooker {
  ahead(u: UserRecord, order: Order): Ahead | undefined;
}
export function ordering(desk: Desk, { ahead }: Onlooker, { done }: Done) {
  const { bookTag, chain, clock, coin, countBuy, hasAccount, isApart, leadsNowhere, appUrl, money, mostFor, noPrice, priceOf, roomFor, screen, spentToday, store, toDeposit, tokenOf, toMenu, tradeButton, unread, words } = desk;

  /** Which of the person's own limits this buy would go over, in words. */
  function overLimit(u: UserRecord, spend: number, practice: boolean): string | undefined {
    const w = words(u);
    const spent = spentToday(u, money(u, practice));
    const broken = limitBroken(u.rules, spend, spent);
    return broken && (broken.rule === 'maxPerTrade' ? w.overTrade(broken.limit, spend) : w.overDay(broken.limit, spent, spent + spend));
  }

  /** Why this buy is not possible now: one of the person's own limits says no, or the money is not there. One button buys as much as is possible. */
  function refusedBuy(u: UserRecord, symbol: string, spend: number, practice: boolean): Reply | undefined {
    const w = words(u);
    const over = overLimit(u, spend, practice);
    const { cash } = money(u, practice);
    if (!over && spend <= cash) return undefined;
    // With both against it, what is said is the one that matters: a higher limit does not help where the money is not there.
    const short = !over || roomFor(u, practice) === cash;
    const why = short ? w.tooLittle(cash, spend) : over;
    const fits = mostFor(u, practice);
    const change = !short ? { text: w.b.changeLimit, data: press.rules } : practice ? { text: w.b.topUp, data: press.practice('top') } : toDeposit(u);
    return {
      text: bookTag(u, practice) + w.noOrder + why,
      why,
      buttons: [...(fits >= 1 ? [[{ text: w.buyFor(fits), data: press.buyFor(symbol, fits, practice) }]] : []), [change, ...toMenu(u)]],
    };
  }

  /** Why there can be no order at this moment, whatever it is for. The button asks for the same again. */
  const notNow = (u: UserRecord, why: string, what: Parameters<typeof sameAgain>[1]): Offer => ({
    reply: { text: bookTag(u, what.practice === true) + why, buttons: [[{ text: words(u).b.again, data: sameAgain(u, what) }], toMenu(u)] },
  });

  /**
   * What there is of it does not even pay the fee. Approving would fail each time, whatever was
   * changed. How much AnomaPay takes of real money only the phone finds out.
   */
  const crumb = (u: UserRecord, symbol: string, worth: number, practice: boolean): Offer | undefined =>
    practice && worth <= PRACTICE_FEE ? { reply: { text: bookTag(u, practice) + words(u).crumb(coin(u, symbol)), buttons: [toMenu(u)] } } : undefined;

  /** A share of a holding. Whoever sells exactly half of what they bought can be recognised by it, so it becomes a number that could have been typed. */
  const shareOf = (amount: number, fraction: number, worth: number | undefined) =>
    fraction >= 1 ? amount : Math.min(asTyped(amount * fraction, true), nearlyAll(amount, true, worth) || Infinity);

  /** Checks the limits and prices a buy. Without `order`, the reply says why there is none. `bare`: the amount had no unit. */
  async function makeBuy(u: UserRecord, token: TokenInfo, spend: number, practice: boolean, bare = false): Promise<Offer> {
    if (!(spend > 0)) return { reply: { text: words(u).noAmount, buttons: [toMenu(u)] } };
    const same = { side: 'buy', symbol: token.symbol, sellAmount: String(spend), practice } as const;
    // Pretend money needs nothing of AnomaPay.
    if (!practice && !chain.enabled) return notNow(u, words(u).paused, same);
    // The person's own limit for one buy holds also where nobody here knows how much they have, or have spent today.
    const over = !practice && isApart(u) ? limitBroken(u.rules, spend, 0) : undefined;
    if (over) return { reply: { text: words(u).noOrder + words(u)[over.rule === 'maxPerTrade' ? 'overTrade' : 'overDayAtOnce'](over.limit, spend), buttons: [[{ text: words(u).b.changeLimit, data: press.rules }, ...toMenu(u)]] } };
    const none = unread(u, practice, sameAgain(u, same), tradeButton(words(u).b.approveOnPhone, token.symbol, { side: 'buy', amount: spend }, practice));
    if (none) return { reply: none };
    const refusal = refusedBuy(u, token.symbol, spend, practice);
    if (refusal) return { reply: { ...refusal, ...(bare && (await orCoins(u, token, spend, practice, refusal))), asks: { purpose: 'buy', token } } };
    const nothing = crumb(u, CASH_SYMBOL, money(u, practice).cash, practice);
    if (nothing) return nothing;
    const px = await priceOf(token.symbol);
    if (px === undefined) return notNow(u, noPrice(u, token.symbol), same);
    const order = newOrder(u.id, 'buy', token.symbol, spend, spend / px, practice);
    // "Buy 2 Tesla": less than the smallest amount on a button is more likely a number of shares.
    const other = bare && spend < ROUND_AMOUNTS[0] && px > 2 ? words(u).orMany(coin(u, token.symbol), spend, spend * px) : '';
    return { order, reply: cardOf(u, order, '', other) };
  }

  /** "Buy 1000000 PEPE": more USDT than they have, or want to spend at a time, is more likely a number of coins. If so many can be had, they are offered as well. */
  async function orCoins(u: UserRecord, token: TokenInfo, many: number, practice: boolean, { text, buttons = [] }: Reply): Promise<Partial<Reply>> {
    const cost = Math.round(many * ((await priceOf(token.symbol)) ?? 0) * 100) / 100;
    if (cost < 1 || refusedBuy(u, token.symbol, cost, practice)) return {};
    const c = coin(u, token.symbol);
    return { text: text + words(u).orMany(c, many, cost), buttons: [[{ text: coinsFor(c, many, cost), data: press.buyFor(token.symbol, cost, practice) }], ...buttons] };
  }

  /** The card of an order that waits for a yes. */
  function cardOf(u: UserRecord, order: Order, first = '', last = ''): Reply {
    const w = words(u);
    const c = coin(u, order.symbol);
    const [gives, brings] = [Number(order.sellAmount), Number(order.expected)];
    const have = money(u, order.practice === true).positions.find((p) => p.symbol === order.symbol)?.amount ?? gives;
    const text = order.side === 'buy' ? w.buyCard(c, gives, brings, gives / brings, Boolean(appUrl)) : w.sellCard(c, gives, gives / have, brings, changeOf(brings, order.cost), Boolean(appUrl));
    return orderCard(u, order, first + text + last);
  }

  /** Others put in as much as an order in practice is worth, and it is shown again as it looks then. */
  function othersJoin(u: UserRecord, orderId: string, join: (sum: number) => void): Reply {
    const order = pendingOrder(u, orderId);
    if ('text' in order) return order;
    if (!ahead(u, order)?.join) return cardOf(u, order);
    join(Number(order.side === 'buy' ? order.sellAmount : order.expected));
    return cardOf(u, order, words(u).othersJoined);
  }

  /** "Yes", typed. The one that counts is given on a button, so the order that waits is shown again. */
  function typedYes(u: UserRecord): Reply {
    const w = words(u);
    const order = store.pending(u.id).findLast((o) => clock() <= o.expiresAt);
    return order ? cardOf(u, order, `${w.typedYes(appUrl ? w.b.approveOnPhone : w.b.approve)}\n\n`) : { text: w.typedYesTo, buttons: [toMenu(u)] };
  }

  async function makeSell(u: UserRecord, token: TokenInfo, fraction: number, practice: boolean): Promise<Offer> {
    const w = words(u);
    const c = coin(u, token.symbol);
    const share = inPercent(fraction);
    const none = unread(u, practice, press.sellShare(token.symbol, share, practice), tradeButton(w.b.approveOnPhone, token.symbol, { side: 'sell', share }, practice));
    if (none) return { reply: none };
    const held = money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held || held.amount <= 0) return { reply: { text: bookTag(u, practice) + w.notHeld(c), buttons: [[{ text: w.b.balance, data: press.balance }, { text: w.b.menu, data: press.menu }]] } };
    const same = (units: number) => ({ side: 'sell', symbol: token.symbol, sellAmount: String(units), practice }) as const;
    if (!practice && !chain.enabled) return notNow(u, w.paused, same(held.amount * fraction));
    const px = await priceOf(token.symbol);
    const worth = px === undefined ? undefined : held.amount * px;
    const units = shareOf(held.amount, fraction, worth);
    const part = units / held.amount;
    if (px === undefined || worth === undefined) return notNow(u, noPrice(u, token.symbol), same(units));
    const nothing = crumb(u, token.symbol, worth, practice);
    if (nothing) return nothing;
    const expected = units * px;
    const order = newOrder(u.id, 'sell', token.symbol, units, expected, practice, held.cost * part);
    return { order, reply: cardOf(u, order) };
  }

  function newOrder(userId: number, side: Order['side'], symbol: string, sellAmount: number, expected: number, practice: boolean, cost?: number): Order {
    const now = clock();
    const order: Order = { id: newOrderId(), userId, side, symbol, sellAmount: plain(sellAmount), expected: plain(expected), ...(cost && { cost }), status: 'pending', createdAt: now, expiresAt: now + ORDER_LIFETIME_MS, ...(practice ? { practice } : {}) };
    store.putOrder(order);
    return order;
  }

  /** A smaller order in place of one that still waits for a yes: a purchase for `sum`, or most of a holding in place of all of it. */
  async function orderLess(u: UserRecord, orderId: string | undefined, sum?: number): Promise<Offer> {
    const asked = pendingOrder(u, orderId);
    if ('text' in asked) return { reply: asked };
    const token = tokenOf(asked.symbol);
    const practice = asked.practice === true;
    if (!token || (asked.side === 'buy' && !(sum! < Number(asked.sellAmount)))) return { reply: leadsNowhere(u, asked.symbol) };
    const offer = await (asked.side === 'buy' ? makeBuy(u, token, sum!, practice) : makeSell(u, token, MOST, practice));
    // Without a price there is no other order, and the one there was still stands.
    if (!offer.order) return offer;
    // Looked at again after the wait for the price: a phone may have taken it by now.
    const order = pendingOrder(u, orderId);
    store.updateOrder('text' in order ? offer.order.id : order.id, (o) => (o.status = 'cancelled'));
    return 'text' in order ? { reply: order } : offer;
  }

  /** Whether "nearly all" is less than what this order sells. After several purchases it can still be all of one. */
  function canKeepSome(u: UserRecord, { symbol, sellAmount, expected, practice = false }: Order): boolean {
    const have = money(u, practice).positions.find((p) => p.symbol === symbol)?.amount ?? 0;
    const units = Number(sellAmount);
    const some = shareOf(have, MOST, (have * Number(expected)) / units);
    return some < units && isNearlyAll(some, have);
  }

  /** Approval happens on the phone screen that holds the signing key. In practice that screen is the same. */
  function orderCard(u: UserRecord, order: Order, text: string): Reply {
    const { b } = words(u);
    const webApp = screen({ order: order.id });
    const eye = ahead(u, order);
    return {
      text: bookTag(u, order.practice === true) + text + (eye?.text ?? ''),
      card: order.id,
      buttons: [
        [webApp ? { text: b.approveOnPhone, webApp, style: 'success' } : { text: b.approve, data: press.approve(order.id), style: 'success' }],
        ...(typeof eye?.less === 'number' ? [[{ text: b.smaller(eye.less), data: press.less(order.id, eye.less) }]] : []),
        ...(eye?.less === true && order.side === 'sell' && canKeepSome(u, order) ? [[{ text: b.keepSome, data: press.less(order.id) }]] : []),
        // With pretend money nobody has to wait: others come at a press.
        ...(eye?.join ? [[{ text: b.joins(), data: press.othersJoin(order.id) }]] : eye?.wait ? [[{ text: b.waitCrowd, data: press.wait(order.id) }]] : []),
        [{ text: b.cancel, data: press.cancel(order.id) }],
      ],
    };
  }

  /** The order, if it can still be approved or cancelled; otherwise what to say. */
  function pendingOrder(u: UserRecord, orderId: string | undefined): Order | Reply {
    const w = words(u);
    const order = orderId ? store.order(orderId) : undefined;
    if (!order || order.userId !== u.id) return { text: w.orderGone, buttons: [toMenu(u)] };
    if (order.status !== 'pending') return { text: isOnItsWay(order.status) ? w.tooLate : w.orderClosed, buttons: [toMenu(u)] };
    if (clock() > order.expiresAt) {
      store.updateOrder(order.id, (o) => (o.status = 'expired'));
      return { text: w.orderExpired, buttons: [[{ text: w.b.again, data: sameAgain(u, order), style: 'primary' }], toMenu(u)] };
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
    // The account it was made for is no longer looked at, or this copy of the bot is for practice only.
    if (order.practice ? !u.practice : !hasAccount(u)) return undefined;
    if (order.status === 'pending' && order.side === 'buy') {
      const refused = refusedBuy(u, order.symbol, Number(order.sellAmount), order.practice === true);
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
    // It can still be approved, so its buttons stay.
    if (px === undefined) return { ok: false, reply: orderCard(u, order, noPrice(u, order.symbol)) };
    const { practice } = u;
    const given = Number(order.sellAmount);
    const over = order.side === 'buy' && limitBroken(u.rules, given, spentToday(u, practice));
    const deal = over ? undefined : ifEnough(() => tradePretend(practice, order.side, order.symbol, given, px, clock()));
    if (!deal) {
      store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
      return { ok: false, reply: { text: bookTag(u, true) + w.orderChanged, buttons: [toMenu(u)] } };
    }
    const first = !lastTrade(practice.trail ?? []);
    store.updateOrder(order.id, (o) => (o.status = 'filled'));
    store.count('practiceTrades');
    store.update(u.id, (x) => {
      x.practice = deal.book;
      if (order.side === 'buy') countBuy(x.practice, given);
    });
    return { ok: true, received: deal.received, reply: done(u, order.side, order.symbol, deal.paid, deal.received, { fee: deal.fee, first, cost: order.cost }) };
  }

  function cancel(u: UserRecord, orderId: string | undefined): Reply {
    const order = pendingOrder(u, orderId);
    if ('text' in order) return order;
    store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
    return { text: bookTag(u, order.practice === true) + words(u).cancelled, buttons: [toMenu(u)] };
  }

  /** "Cancel", typed: every order that still waits for a yes, or only those for this coin. */
  function cancelOpen(u: UserRecord, symbol?: string): Reply[] {
    const w = words(u);
    const open = store.pending(u.id).filter((o) => clock() <= o.expiresAt && (!symbol || o.symbol === symbol));
    if (open.length) {
      // The card of each order says so too: its buttons must not look as if they still worked.
      const cards = open.flatMap((o) => {
        const { text } = cancel(u, o.id);
        return o.messageId === undefined ? [] : [{ text, replaces: o.id }];
      });
      return [...cards, { text: store.awaits(u.id) ? w.cancelledRest : w.cancelled, buttons: [toMenu(u)] }];
    }
    return [{ text: store.awaits(u.id) ? w.tooLate : w.nothingOpen, buttons: [[{ text: w.b.alerts, data: press.alerts }, { text: w.b.plans, data: press.plans }], toMenu(u)] }];
  }

  /** The trade that a button under one of the bot's own messages stands for, at the price of now. */
  async function offerTrade(u: UserRecord, { buy, amount, sell, share = 100, practice = false }: Ask): Promise<Offer> {
    const token = tokenOf(buy ?? sell);
    if (token && buy && amount) return makeBuy(u, token, amount, practice);
    if (token && sell && share >= 100 * LEAST_SHARE && share <= 100) return makeSell(u, token, share / 100, practice);
    return { reply: leadsNowhere(u, buy ?? sell) };
  }

  return { overLimit, makeBuy, cardOf, othersJoin, typedYes, makeSell, orderLess, openOrder, approvePractice, cancel, cancelOpen, offerTrade };
}

export type Ordering = ReturnType<typeof ordering>;
