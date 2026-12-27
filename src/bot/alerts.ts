// Prices that somebody waits for: an alert, and an order that is asked for once a price is there.
import { coinLabel } from '../core/coins.js';
import type { TokenInfo } from '../core/config.js';
import type { Later, PriceAlert } from '../core/schedule.js';
import type { Line, Wish } from '../core/wishes.js';
import type { Desk } from './desk.js';
import type { eyeView } from './eye.js';
import { press } from './presses.js';
import { type UserRecord, newShortId } from './records.js';
import { type Button, type Reply, rowsThatFit, yesOrNo } from './reply.js';
import type { wantedOf } from './wanted.js';

const MAX_ALERTS = 20;
/** A price this many times above or below the one of now is more likely a slip than a wish. */
const FAR = 20;

/** `wanted`, `look`: the coins that somebody waits for, and the moment when they are better hidden, stand in the same list. */
export function alertsOf(desk: Desk, wanted: Pick<ReturnType<typeof wantedOf>, 'list' | 'offer'>, look: Pick<ReturnType<typeof eyeView>, 'waitsFor'>) {
  const { bookTag, books, coin, laterButtons, money, noPrice, practising, priceOf, ready, store, tokenOf, toMenu, tradeButtons, words } = desk;

  function alerts(u: UserRecord): Reply {
    const w = words(u);
    const list = u.alerts ?? [];
    const waits = wanted.list(u);
    const hidden = look.waitsFor(u);
    // What the bot says of itself about coins somebody has bought.
    const { stopLossPct: fall, takeProfitPct: rise } = ready(u) ? u.rules : { stopLossPct: null, takeProfitPct: null };
    return {
      text: w.alerts(list.map((a) => `${w.alertLine(coin(u, a.symbol), a.when, a.price)}${a.then ? ` → ${w.later(a.then)}` : ''}${a.practice ? ' 🧪' : ''}`), fall, rise, waits.map((x) => x.name), hidden && { sum: hidden.sum, putOff: hidden.order && `${coinLabel(coin(u, hidden.order.symbol))}, ${w.later(hidden.order)}` }),
      buttons: [
        ...rowsThatFit([
          ...list.map((a) => ({ text: `✕ ${w.alertShort(coin(u, a.symbol), a.when, a.price)}`, data: press.dropAlert(a.id) })),
          ...waits.map((x) => ({ text: `✕ ${x.name}`, data: press.dropAlert(x.id) })),
          ...(hidden ? [{ text: `✕ ${w.b.hidden}`, data: press.stopWaiting }] : []),
        ]),
        ...rowsThatFit([{ text: w.b.newAlert, data: press.pick('alert') }, ...wanted.offer(u)]),
        ...(fall === null && rise === null ? [] : [[{ text: w.b.lines, data: press.rules }]]),
        toMenu(u),
      ],
    };
  }

  async function pickAlertLine(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = words(u);
    const px = await priceOf(token.symbol);
    const c = coin(u, token.symbol);
    if (px === undefined) return { text: noPrice(u, token.symbol), buttons: [[{ text: w.b.again, data: press.alertFor(token.symbol) }], toMenu(u)] };
    const chip = (n: number): Button => ({ text: `${n > 0 ? '+' : '−'}${Math.abs(n)}%`, data: press.alertBy(token.symbol, n) });
    return { text: w.pickAlertLine(c, px), buttons: [[-20, -10, -5].map(chip), [5, 10, 20].map(chip), [{ text: w.b.back, data: press.pick('alert') }]], asks: { purpose: 'alert', token } };
  }

  /** "10%" was said, and not which way. */
  function pickWay(u: UserRecord, token: TokenInfo, pct: number): Reply {
    const w = words(u);
    const chip = (n: number): Button => ({ text: n > 0 ? w.b.up(pct) : w.b.down(pct), data: press.alertBy(token.symbol, n) });
    return { text: w.pickWay(coin(u, token.symbol), pct), buttons: [[chip(pct), chip(-pct)], [{ text: w.b.back, data: press.alertFor(token.symbol) }]], asks: { purpose: 'alert', token, pct } };
  }

  /** The price to wait for. "Up 10 dollars" is a distance, unless 10 dollars is about what the coin costs: then it is the price. But nothing can rise to less than it costs. */
  function targetOf({ price, pct, when, move }: Omit<Line, 'token'>, px: number, from = px): number {
    const way = when === 'below' ? -1 : 1;
    if (price === undefined) return from * (1 + (way * pct!) / 100);
    return move && (price < px / 2 || (way > 0 && price <= px)) ? px + way * price : price;
  }

  /** What one coin of a holding has cost, fees and all: the profit and loss of that holding is told from there. */
  function paidFor(u: UserRecord, symbol: string): number | undefined {
    const held = money(u, practising(u)).positions.find((p) => p.symbol === symbol);
    return held && held.cost > 0 && held.amount > 0 ? held.cost / held.amount : undefined;
  }

  const isFar = (target: number, px: number) => target > px * FAR || target < px / FAR;

  /** `sure`: the person has confirmed a price that is far away. `then`: what they want to do at that price. */
  async function setAlert(u: UserRecord, ask: Line, { sure = false, then }: { sure?: boolean; then?: Later } = {}): Promise<Reply> {
    const w = words(u);
    const { token } = ask;
    const c = coin(u, token.symbol);
    if ((u.alerts ?? []).length >= MAX_ALERTS) return { text: w.tooManyAlerts(MAX_ALERTS), buttons: [[{ text: w.b.alerts, data: press.alerts }]] };
    const px = await priceOf(token.symbol);
    if (px === undefined) return { text: noPrice(u, token.symbol), buttons: [[{ text: w.b.again, data: press.alertFor(token.symbol) }], toMenu(u)] };
    const paid = ask.ofCost ? paidFor(u, token.symbol) : undefined;
    const target = targetOf(ask, px, paid);
    if (!(target > 0)) return { text: w.noAmount, buttons: [toMenu(u)] };
    const when = ask.when ?? (target >= px ? 'above' : 'below');
    const practice = practising(u);
    if (when === 'above' ? px >= target : px <= target) return { text: w.alertPassed(c, px), buttons: then ? [laterButtons(u, token.symbol, then, practice), toMenu(u)] : tradeButtons(u, token.symbol) };
    if (!sure && isFar(target, px)) return { text: w.alertFar(c, target, px), ...yesOrNo({ text: w.b.yes, data: press.alertAt(token.symbol, target, then), style: 'primary' }, { text: w.b.no, data: press.alertFor(token.symbol) }) };
    // Pressed twice, or asked for again: one is enough. "Up 10%" and "up 10 dollars" are not quite the
    // same price a second later, but the same way from a price that has hardly moved.
    const near = (x: number, y: number, by = 1e-9) => Math.abs(x / y - 1) < by;
    const kept = u.alerts?.find((a) => a.symbol === token.symbol && a.when === when && (near(a.price, target) || (near(a.from, px, 5e-3) && near(a.price, targetOf(ask, a.from)))));
    const alert: PriceAlert = kept ?? { id: newShortId(), symbol: token.symbol, when, price: target, from: px };
    // Named once more with something else to do there, it is that from now on.
    store.update(u.id, (x) => {
      if (then || !kept) Object.assign(alert, { then, practice: (then && practice) || undefined });
      if (!kept) x.alerts = [...(x.alerts ?? []), alert];
    });
    return {
      text: (then ? '' : w.alertHead) + w.alertSet(w.alertLine(c, when, alert.price), px, (alert.price / px - 1) * 100) + (paid ? w.ofCost(ask.pct!, when) : '') + (then ? `\n\n${w.laterSet(then)}` : '') + (ask.odd ? w.oddWords(ask.odd) : ''),
      buttons: [[{ text: w.b.alerts, data: press.alerts }, { text: w.b.menu, data: press.menu }]],
    };
  }

  /** "Buy 10 PEPE at 0.0000025", "sell half of it if it rises 20%": the bot remembers it, and asks for a yes when the price is there. It goes no further. */
  async function whenThere(u: UserRecord, { side, amount, share, limit, ...ask }: Later & Line & { limit?: true }): Promise<Reply | { guess: Wish }> {
    const w = words(u);
    const px = await priceOf(ask.token.symbol);
    // "Buy PEPE at 10 USDT": nobody waits for a million times the price. They mean the amount.
    if (side === 'buy' && amount === undefined && px !== undefined && ask.price !== undefined && !ask.when && isFar(ask.price, px)) return { guess: { kind: 'buy', token: ask.token, spend: String(ask.price) } };
    const { maxPerTrade } = u.rules;
    if (side === 'buy' && maxPerTrade !== null && Number(amount) > maxPerTrade) return { text: w.noOrder + w.overTrade(maxPerTrade, amount!), buttons: [[{ text: w.b.changeLimit, data: press.rules }, ...toMenu(u)]] };
    // Whoever names a price to buy at takes a lower one as well.
    const when = ask.when ?? (limit ? (side === 'buy' ? 'below' : 'above') : undefined);
    return setAlert(u, { ...ask, ...(when && { when }) }, { then: { side, ...(amount !== undefined && { amount }), ...(share !== undefined && { share }) } });
  }

  function priceReached(u: UserRecord, alert: PriceAlert, now: number): Reply {
    const w = words(u);
    const [c, change, practice] = [coin(u, alert.symbol), (now / alert.from - 1) * 100, alert.practice === true];
    // The money it was about may be gone since: practice was left, or the account is another one's to watch.
    if (!alert.then || !tokenOf(alert.symbol) || !books(u).includes(practice)) return { text: w.alertHit(c, alert.price, now, change) + (tokenOf(alert.symbol) ? '' : w.untraded), buttons: tradeButtons(u, alert.symbol) };
    return { text: bookTag(u, practice) + w.laterDue(c, alert.price, now, change, alert.then), buttons: [laterButtons(u, alert.symbol, alert.then, practice), [{ text: w.b.notNow, data: press.drop }]] };
  }

  /** A price alert, a scheduled buy or a coin that is no longer wanted. */
  function drop(u: UserRecord, id: string): void {
    store.update(u.id, (x) => {
      x.alerts = x.alerts?.filter((a) => a.id !== id);
      x.plans = x.plans?.filter((p) => p.id !== id);
      x.wanted = x.wanted?.filter((c) => c.id !== id);
    });
  }

  return { alerts, pickAlertLine, pickWay, setAlert, whenThere, priceReached, drop };
}
