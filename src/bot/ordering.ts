// Orders: checked against the person's own limits, shown first, and carried out only once approved.
// Pretend ones are filled here. A real one is signed on the phone; what becomes of it comes in
// through phone-news.ts and chain-news.ts.
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { plain } from '../core/format.js';
import { MOST, ROUND_AMOUNTS, asTyped, nearlyAll } from '../core/hiding.js';
import { LEAST_SHARE } from '../core/orders.js';
import { recordOf } from '../core/places.js';
import { NotEnough, PRACTICE_FEE, practiceSend as sendPretend, practiceTrade as tradePretend } from '../core/practice.js';
import { limitBroken } from '../core/rules.js';
import type { Later } from '../core/schedule.js';
import { type Better, lastTrade } from '../core/trail.js';
import { type Desk, markOf } from './desk.js';
import { type Order, type UserRecord, ORDER_LIFETIME_MS, newOrderId } from './records.js';
import { BELOW, type Button, type Reply } from './reply.js';

/** What the phone may ask an order for: what a button of the bot's own message stands for, or `less` than all in place of an order that waits. */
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

/** Why a step with pretend money, made on the phone's own screens, is not carried out. */
type NoPractice = 'not-practising' | 'not-traded' | 'no-price' | 'not-enough';

/** What a step with pretend money books, or nothing when there is too little of it. Any other error is a fault of ours and goes on up. */
function ifEnough<T>(book: () => T): T | undefined {
  try {
    return book();
  } catch (e) {
    if (e instanceof NotEnough) return undefined;
    throw e;
  }
}

type Traded = Pick<Order, 'side' | 'symbol' | 'sellAmount' | 'practice'>;

/** The same order at another time: the same money, and of a holding the same share. */
export function laterOf(u: UserRecord, { side, symbol, sellAmount, practice = false }: Traded): Later {
  if (side === 'buy') return { side, amount: Number(sellAmount) };
  const have = (practice ? u.practice : u)?.positions.find((p) => p.symbol === symbol)?.amount ?? 0;
  return { side, share: Number(Math.min(100, have > 0 ? (Number(sellAmount) / have) * 100 : 100).toFixed(4)) };
}
/** The button that asks for the same order at a new price. */
export function sameAgain(u: UserRecord, order: Traded): string {
  const { side, symbol, sellAmount, practice = false } = order;
  return side === 'buy' ? `buy:a:${symbol}:${sellAmount}:${markOf(practice)}` : `sell:f:${symbol}:${laterOf(u, order).share}:${markOf(practice)}`;
}

/** What a stranger could make of an order, as far as that is worth a warning, and what would be better. And of a trade that is done. */
interface Onlooker {
  ahead(u: UserRecord, order: Order): { text: string; better?: Better } | undefined;
  allTheSame(u: UserRecord, practice: boolean, paid: number, got: number): string;
}
export function ordering(desk: Desk, { ahead, allTheSame }: Onlooker) {
  const { bookTag, chain, clock, coin, countBuy, hasAccount, leadsNowhere, appUrl, money, mostFor, noPrice, practising, priceOf, roomFor, screen, some, spentToday, store, toDeposit, tokenOf, toMenu, unread, words } = desk;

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
    const change = !short ? { text: w.b.changeLimit, data: 'rules' } : practice ? { text: w.b.topUp, data: 'practice:top' } : toDeposit(u);
    return {
      text: bookTag(u, practice) + w.noOrder + why,
      why,
      buttons: [...(fits >= 1 ? [[{ text: w.buyFor(fits), data: `buy:a:${symbol}:${fits}:${markOf(practice)}` }]] : []), [change, ...toMenu(u)]],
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
    const none = unread(u, practice, sameAgain(u, same));
    if (none) return { reply: none };
    const refusal = refusedBuy(u, token.symbol, spend, practice);
    if (refusal) return { reply: { ...refusal, asks: { purpose: 'buy', token } } };
    const nothing = crumb(u, CASH_SYMBOL, money(u, practice).cash, practice);
    if (nothing) return nothing;
    const px = await priceOf(token.symbol);
    if (px === undefined) return notNow(u, noPrice(u, token.symbol), same);
    const order = newOrder(u.id, 'buy', token.symbol, spend, spend / px, practice);
    // "Buy 2 Tesla": less than the smallest amount on a button is more likely a number of shares.
    const other = bare && spend < ROUND_AMOUNTS[0] && px > 2 ? words(u).orMany(coin(u, token.symbol), spend, spend * px) : '';
    return { order, reply: cardOf(u, order, '', other) };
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

  /** A week goes by in practice, and the order that waits is shown again as it looks then. */
  function weekLater(u: UserRecord, orderId: string): Reply {
    const order = pendingOrder(u, orderId);
    return 'text' in order ? order : cardOf(u, order, words(u).weekPassed);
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
    const none = unread(u, practice, `sell:f:${token.symbol}:${Number((fraction * 100).toFixed(4))}:${markOf(practice)}`);
    if (none) return { reply: none };
    const held = money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held || held.amount <= 0) return { reply: { text: bookTag(u, practice) + w.notHeld(c), buttons: [[{ text: w.b.balance, data: 'bal' }, { text: w.b.menu, data: 'menu' }]] } };
    const same = (units: number) => ({ side: 'sell', symbol: token.symbol, sellAmount: String(units), practice }) as const;
    if (!practice && !chain.enabled) return notNow(u, w.paused, same(held.amount * fraction));
    const px = await priceOf(token.symbol);
    const worth = px === undefined ? undefined : held.amount * px;
    const units = shareOf(held.amount, fraction, worth);
    const share = units / held.amount;
    if (px === undefined || worth === undefined) return notNow(u, noPrice(u, token.symbol), same(units));
    const nothing = crumb(u, token.symbol, worth, practice);
    if (nothing) return nothing;
    const expected = units * px;
    const cost = held.cost * share;
    const order = newOrder(u.id, 'sell', token.symbol, units, expected, practice, cost > 0 ? cost : undefined);
    return { order, reply: cardOf(u, order) };
  }

  /** What a sale brings against what its coins had cost, in percent. */
  const changeOf = (brings: number, cost: number | undefined) => (cost ? (brings / cost - 1) * 100 : undefined);

  function newOrder(userId: number, side: Order['side'], symbol: string, sellAmount: number, expected: number, practice: boolean, cost?: number): Order {
    const now = clock();
    const order: Order = { id: newOrderId(), userId, side, symbol, sellAmount: plain(sellAmount), expected: plain(expected), ...(cost && { cost }), status: 'pending', createdAt: now, expiresAt: now + ORDER_LIFETIME_MS, ...(practice ? { practice } : {}) };
    store.putOrder(order);
    return order;
  }

  /** Most of a holding in place of all of it, for an order that still waits for a yes. */
  async function sellLess(u: UserRecord, orderId: string | undefined): Promise<Offer> {
    const asked = pendingOrder(u, orderId);
    if ('text' in asked) return { reply: asked };
    const token = tokenOf(asked.symbol);
    if (!token || asked.side !== 'sell') return { reply: leadsNowhere(u, asked.symbol) };
    const offer = await makeSell(u, token, MOST, asked.practice === true);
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
    return shareOf(have, MOST, (have * Number(expected)) / units) < units;
  }

  /** Approval happens on the phone screen that holds the signing key. In practice that screen is the same. */
  function orderCard(u: UserRecord, order: Order, text: string): Reply {
    const { b } = words(u);
    const webApp = screen(`?order=${order.id}`);
    const eye = ahead(u, order);
    return {
      text: bookTag(u, order.practice === true) + text + (eye?.text ?? ''),
      card: order.id,
      buttons: [
        [webApp ? { text: b.approveOnPhone, webApp, style: 'success' } : { text: b.approve, data: `ok:${order.id}`, style: 'success' }],
        // With pretend money nobody has to wait: a week goes by at a press.
        ...(eye?.better === 'wait' ? [[order.practice ? { text: b.week, data: `week:${order.id}` } : { text: b.waitCrowd, data: `wait:${order.id}` }]] : []),
        ...(eye?.better === 'less' && order.side === 'sell' && canKeepSome(u, order) ? [[{ text: b.keepSome, data: `less:${order.id}` }]] : []),
        [{ text: b.cancel, data: `no:${order.id}` }],
      ],
    };
  }

  /** A phone has it, or AnomaPay: nobody can stop it any more, and how it ends is not known yet. */
  const isOnItsWay = ({ status }: Order) => status === 'handed' || status === 'sent' || status === 'unknown';

  /** The order, if it can still be approved or cancelled; otherwise what to say. */
  function pendingOrder(u: UserRecord, orderId: string | undefined): Order | Reply {
    const w = words(u);
    const order = orderId ? store.order(orderId) : undefined;
    if (!order || order.userId !== u.id) return { text: w.orderGone, buttons: [toMenu(u)] };
    if (order.status !== 'pending') return { text: isOnItsWay(order) ? w.tooLate : w.orderClosed, buttons: [toMenu(u)] };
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
    return [{ text: store.awaits(u.id) ? w.tooLate : w.nothingOpen, buttons: [[{ text: w.b.alerts, data: 'alerts' }, { text: w.b.plans, data: 'plans' }], toMenu(u)] }];
  }

  /**
   * A trade is done. What was traded comes first, then what the public record shows of it.
   * `cost`: what the coins of a sale had cost.
   * `first`: what to know about the public record is said once, and not below every trade.
   * `fee`: of a practice trade, in the coin that was given. A real one is told on the phone, before the yes and after it.
   * `elsewhere`: neither the chat nor the phone has told of it, or could not because the bot was off.
   * So it asks whether it was the person at all. What was given is then only known together with
   * AnomaPay's fee.
   */
  function done(u: UserRecord, side: 'buy' | 'sell', symbol: string, given: number, received: number, o: { fee?: number; first?: boolean; hash?: string; cost?: number; elsewhere?: 'unheard' | 'off' }): Reply {
    const w = words(u);
    const practice = o.fee !== undefined;
    const coins = some(u, { symbol, amount: side === 'buy' ? received : given });
    const cash = some(u, { symbol: CASH_SYMBOL, amount: side === 'buy' ? given : received });
    const line = side === 'buy' ? { paid: cash, got: coins } : { paid: coins, got: cash };
    const receipt = `${w.done(side)}\n${w.receipt(line, changeOf(received, o.cost))}${practice ? w.cashLeft(some(u, { symbol: side === 'buy' ? CASH_SYMBOL : symbol, amount: o.fee! }), u.practice!.cash) : ''}${w.inPublic(practice, o.first, allTheSame(u, practice, given, received))}${side === 'buy' && o.first ? w.watched(u.rules.stopLossPct, u.rules.takeProfitPct) : ''}`;
    return {
      text: bookTag(u, practice) + (o.elsewhere ? w.elsewhere(side, line, o.elsewhere === 'off') : receipt) + (o.hash && o.first ? `\n\n${w.recordNote}` : ''),
      buttons: receiptButtons(u, o.hash, !!o.elsewhere, side === 'buy' && !o.elsewhere ? symbol : undefined),
      // An alarm rings, however late it comes.
      ...(o.elsewhere && { quiet: false }),
    };
  }

  /** What can be done below the news of a trade. It stays in the chat. `asks`: it says that this may have been somebody else. `bought`: the coin that can be sold again. */
  function receiptButtons(u: UserRecord, hash: string | undefined, asks = false, bought?: string): Button[][] {
    const { b } = words(u);
    return [
      ...(asks ? [[{ text: b.notMe, data: `${BELOW}notme` }]] : []),
      [{ text: b.eye, data: `${BELOW}eye` }, ...(hash ? [{ text: b.publicRecord, url: recordOf(hash) }] : [])],
      [...(bought ? [{ text: b.sell, data: `${BELOW}sell:c:${bought}` }] : []), { text: b.menu, data: `${BELOW}menu` }],
    ];
  }

  // ---------- practice on the phone screens ----------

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

  /** The trade that a button under one of the bot's own messages stands for, at the price of now. */
  async function offerTrade(u: UserRecord, { buy, amount, sell, share = 100, practice = false }: Ask): Promise<Offer> {
    const token = tokenOf(buy ?? sell);
    if (token && buy && amount) return makeBuy(u, token, amount, practice);
    if (token && sell && share >= 100 * LEAST_SHARE && share <= 100) return makeSell(u, token, share / 100, practice);
    return { reply: leadsNowhere(u, buy ?? sell) };
  }

  return { overLimit, makeBuy, cardOf, weekLater, typedYes, makeSell, sellLess, isOnItsWay, openOrder, approvePractice, cancel, cancelOpen, done, receiptButtons, offerTrade, practiceTrade, practiceSend };
}

export type Ordering = ReturnType<typeof ordering>;
