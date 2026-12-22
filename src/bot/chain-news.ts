// What the chain shows of an account, read with its see-only keys, and what the bot makes of it.
import { CASH_SYMBOL } from '../core/config.js';
import { reconcile } from '../core/ledger.js';
import type { Leg } from '../core/outside.js';
import { settledBy, shareOut } from '../core/settle.js';
import { lastTrade, remember } from '../core/trail.js';
import type { Desk } from './desk.js';
import { type Ordering, SAME_TRADE_MS } from './ordering.js';
import type { Order, UserRecord } from './records.js';
import type { Reply } from './reply.js';

/** After the phone trades or sends out, arriving cash is not announced as a deposit for this long. */
const QUIET_AFTER_MOVE_MS = 3 * 60_000;
/** An order that the chain still does not show after this long is closed as not done. */
const PATIENCE_MS = { sent: 10 * 60_000, unknown: 30 * 60_000 };

export function chainNews(desk: Desk, { done, fill }: Ordering) {
  const { clock, coin, countBuy, hasAccount, priceOf, pricesOf, screen, store, words } = desk;

  /** How much of each coin came (or went) since the last picture. */
  const changeOf = (u: UserRecord, seen: Record<string, number>, symbol: string): number => (seen[symbol] ?? 0) - (symbol === CASH_SYMBOL ? u.cash : (u.positions.find((p) => p.symbol === symbol)?.amount ?? 0));

  /**
   * Finds the orders on their way in what changed since the last picture. This is how the person
   * hears "bought" even if the phone screen was closed right after signing. The amounts in the
   * message are the chain's, not the phone's. `explained`: what of the change these orders were.
   */
  function settleAwaited(u: UserRecord, seen: Record<string, number>): { news: Reply[]; explained: Record<string, number> } {
    const waiting = store.awaited(u.id).map((order) => ({ order, units: Number(order.side === 'buy' ? order.expected : order.sellAmount) }));
    const kindOf = ({ order }: { order: Order }) => `${order.side} ${order.symbol}`;
    const settled = [...new Set(waiting.map(kindOf))].flatMap((kind) => {
      const group = waiting.filter((x) => kindOf(x) === kind);
      const { side, symbol } = group[0].order;
      const moved = changeOf(u, seen, symbol) * (side === 'buy' ? 1 : -1);
      return moved > 0 ? shareOut(settledBy(group, moved), moved) : [];
    });
    const [buys, sells] = [settled.filter((s) => s.order.side === 'buy'), settled.filter((s) => s.order.side === 'sell')];
    // What the sold coins brought: the change in cash, plus what buys took out of it at the same time.
    const spent = buys.reduce((sum, { order }) => sum + Number(order.sellAmount), 0);
    const paidFor = shareOut(sells.map(({ order }) => ({ order, units: Number(order.expected) })), changeOf(u, seen, CASH_SYMBOL) + spent);
    const explained: Record<string, number> = { [CASH_SYMBOL]: paidFor.reduce((sum, s) => sum + s.got, 0) - spent };
    for (const s of settled) explained[s.order.symbol] = (explained[s.order.symbol] ?? 0) + (s.order.side === 'buy' ? s.got : -s.got);

    const news = [...buys, ...paidFor].map(({ order, got }) => fill(u, order, got, undefined, true));
    for (const { order } of waiting) {
      if (order.status === 'filled' || clock() - (order.sentAt ?? 0) <= PATIENCE_MS[order.status === 'unknown' ? 'unknown' : 'sent']) continue;
      store.updateOrder(order.id, (o) => (o.status = 'failed'));
      if (order.side === 'buy') store.update(u.id, (x) => countBuy(x, x, -Number(order.sellAmount)));
      news.push({ text: words(u).vanished(coin(u, order.symbol)) });
    }
    return { news, explained };
  }

  /**
   * Finds a trade in the difference between two pictures: exactly one holding changed and cash
   * moved the other way. If the phone or an order already told of it, it is only confirmed.
   * Otherwise it was made on the phone and the screen was closed: tell the person it is done.
   */
  async function trace(u: UserRecord, seen: Record<string, number>, explained: Record<string, number>): Promise<Reply[]> {
    const left = (s: string) => changeOf(u, seen, s) - (explained[s] ?? 0);
    const symbols = new Set([...u.positions.map((p) => p.symbol), ...Object.keys(seen)].filter((s) => s !== CASH_SYMBOL));
    const changed = [...symbols].filter((s) => Math.abs(left(s)) > Math.max(seen[s] ?? 0, u.positions.find((p) => p.symbol === s)?.amount ?? 0) * 1e-9);
    const cashDelta = left(CASH_SYMBOL);
    if (changed.length !== 1) return [];
    const [symbol] = changed;
    const delta = left(symbol);
    if (delta * cashDelta >= 0 || store.awaited(u.id).some((o) => o.symbol === symbol)) return [];
    const [paid, got]: [Leg, Leg] = delta > 0 ? [{ symbol: CASH_SYMBOL, amount: -cashDelta }, { symbol, amount: delta }] : [{ symbol, amount: -delta }, { symbol: CASH_SYMBOL, amount: cashDelta }];
    const known = [...(u.trail ?? [])].reverse().find((s) => s.kind === 'trade' && !s.seen && s.paid?.symbol === paid.symbol && s.got?.symbol === got.symbol && clock() - s.at < SAME_TRADE_MS);
    if (known) {
      store.update(u.id, () => (known.seen = true));
      return [];
    }
    // A gift and a payment in the same minute could look like a trade. The market price tells them apart.
    const px = await priceOf(symbol);
    const worth = px === undefined ? undefined : (Math.abs(delta) * px) / Math.abs(cashDelta);
    if (worth === undefined || worth > 2 || worth < 0.5) return [];
    const first = !lastTrade(u.trail ?? []);
    store.count('trades');
    store.update(u.id, (x) => {
      x.trail = remember(x.trail, { kind: 'trade', at: clock(), paid, got, seen: true });
      if (delta > 0) countBuy(x, x, paid.amount);
    });
    return [done(u, delta > 0 ? 'buy' : 'sell', symbol, paid.amount, got.amount, { first, onChain: true })];
  }

  /**
   * Called with the hidden account's balances as just read from the chain. The chain's amounts
   * replace whatever the bot believed, so a phone cannot make the bot show a balance that is not
   * there. Returns what there is to tell.
   */
  async function onBalances(userId: number, seen: Record<string, number>): Promise<Reply[]> {
    const u = store.user(userId);
    if (!hasAccount(u)) return [];
    // Orders on their way are checked first, against the balance as it was before this reading.
    const { news, explained } = settleAwaited(u, seen);
    news.push(...(await trace(u, seen, explained)));
    const grew = Object.keys(seen).filter((s) => s !== CASH_SYMBOL && (seen[s] ?? 0) > (u.positions.find((p) => p.symbol === s)?.amount ?? 0));
    const prices = await pricesOf(grew);
    const next = reconcile({ cash: u.cash, positions: u.positions }, seen, CASH_SYMBOL, (s) => prices[s]);
    const at = clock();
    const arrived = next.cashIn > 0 && !(u.movedAt !== undefined && at - u.movedAt < QUIET_AFTER_MOVE_MS);
    const first = !(u.trail ?? []).some((s) => s.kind === 'in');
    store.update(userId, (x) => {
      x.cash = next.cash;
      x.positions = next.positions;
      x.syncedAt = at;
      if (arrived) x.trail = remember(x.trail, { kind: 'in', at, got: { symbol: CASH_SYMBOL, amount: next.cashIn }, seen: true });
    });
    if (!arrived) return news;
    const w = words(u);
    return [...news, { text: w.arrived(next.cashIn, next.cash, first), buttons: [[{ text: w.b.buy, data: 'buy', style: 'success' }], [{ text: w.b.waitCrowd, data: 'wait' }]] }];
  }

  /** Called with the amount of cash sitting in the ordinary deposit address. Speaks once per arrival. */
  function onDepositWaiting(userId: number, waiting: number): Reply[] {
    const u = store.user(userId);
    if (!hasAccount(u)) return [];
    const told = waiting.toFixed(4);
    if (u.waitingTold === told) return [];
    store.update(userId, (x) => (x.waitingTold = told));
    if (waiting < 0.01) return [];
    const w = words(u);
    const webApp = screen('?screen=deposit');
    return [{ text: w.waiting(waiting), buttons: webApp ? [[{ text: w.b.moveIn, webApp, style: 'success' }]] : undefined }];
  }

  return { onBalances, onDepositWaiting };
}
