// What the chain shows of an account, read with its see-only keys, and what the bot makes of it.
import { CASH_SYMBOL } from '../core/config.js';
import { reconcile } from '../core/ledger.js';
import type { Leg } from '../core/outside.js';
import { lastTrade, remember } from '../core/trail.js';
import type { Desk } from './desk.js';
import { type Ordering, SAME_TRADE_MS } from './ordering.js';
import type { UserRecord } from './records.js';
import type { Reply } from './reply.js';

/** After the phone trades or sends out, arriving cash is not announced as a deposit for this long. */
const QUIET_AFTER_MOVE_MS = 3 * 60_000;
/** A sent order that the chain still does not show after this long is closed as not done. */
const SENT_ORDER_PATIENCE_MS = 10 * 60_000;

export function chainNews(desk: Desk, { done, fill }: Ordering) {
  const { clock, coin, countBuy, hasAccount, priceOf, pricesOf, screen, store, words } = desk;

  /**
   * Compares what the chain shows now with what the account held when each awaited order was
   * sent. This is how the person hears "bought" even if the phone screen was closed right after
   * signing. The amounts in the message are the chain's, not the phone's.
   */
  function settleAwaited(u: UserRecord, seen: Record<string, number>): Reply[] {
    const out: Reply[] = [];
    for (const order of store.awaited(u.id)) {
      const before = order.before ?? 0;
      const now = seen[order.symbol] ?? 0;
      const moved = order.side === 'buy' ? now - before : before - now;
      const least = (order.side === 'buy' ? Number(order.expected) : Number(order.sellAmount)) * 0.5;
      if (moved > 0 && moved >= least) {
        const received = order.side === 'buy' ? moved : Math.max(0, (seen[CASH_SYMBOL] ?? 0) - u.cash);
        out.push(fill(u, order, received, undefined, true));
      } else if (order.status === 'sent' && clock() - (order.sentAt ?? 0) > SENT_ORDER_PATIENCE_MS) {
        store.updateOrder(order.id, (o) => (o.status = 'failed'));
        if (order.side === 'buy') store.update(u.id, (x) => countBuy(x, x, -Number(order.sellAmount)));
        out.push({ text: words(u).vanished(coin(u, order.symbol)) });
      }
    }
    return out;
  }

  /**
   * Finds a trade in the difference between two pictures: exactly one holding changed and cash
   * moved the other way. If the phone or an order already told of it, it is only confirmed.
   * Otherwise it was made on the phone and the screen was closed: tell the person it is done.
   */
  async function trace(u: UserRecord, seen: Record<string, number>): Promise<Reply[]> {
    const before = (s: string) => u.positions.find((p) => p.symbol === s)?.amount ?? 0;
    const symbols = new Set([...u.positions.map((p) => p.symbol), ...Object.keys(seen)].filter((s) => s !== CASH_SYMBOL));
    const changed = [...symbols].filter((s) => Math.abs((seen[s] ?? 0) - before(s)) > Math.max(seen[s] ?? 0, before(s)) * 1e-9);
    const cashDelta = (seen[CASH_SYMBOL] ?? 0) - u.cash;
    if (changed.length !== 1) return [];
    const [symbol] = changed;
    const delta = (seen[symbol] ?? 0) - before(symbol);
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
    const news = settleAwaited(u, seen);
    news.push(...(await trace(u, seen)));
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
