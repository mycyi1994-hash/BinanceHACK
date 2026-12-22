// The last look before money moves: AnomaPay's real price, the fee, and what others will see of
// it. A trade from the trade screen and an order from the chat end here in the same way.
import { PendingError } from '../../../src/core/anomapay';
import { CASH_SYMBOL } from '../../../src/core/config';
import { quoteIsFresh } from '../../../src/core/swap';
import { start } from '../job';
import { type OrderView, type Prepared, executeTrade, prepareOrder, prepareTrade } from '../live';
import { type Screen, back, needsArrow, show, turnInto } from '../nav';
import { writeNote } from '../notes';
import type { PracticeWallet } from '../practice';
import type { Purse } from '../purse';
import { balancesChanged, tellBot } from '../session';
import { purse, state, t } from '../state';
import { api, buzz, closeApp } from '../telegram';
import { Trouble, explain } from '../trouble';
import { bar, coin, label, leg, note, numberOf, paper, pill, plain, share, small, topRow, wait } from '../ui';
import { log } from '../wallet';
import { logSheet, message, progress } from './progress';
import { receipt } from './receipt';

type Ask = { side: 'buy' | 'sell'; symbol: string; wanted: bigint | 'all'; shown: number; order?: undefined; purse?: undefined } | { order: OrderView; purse: Purse };

/** A fee above this share of the trade gets a word of warning, and the amount from which it is small. */
const HIGH = 0.05;
const FINE = 0.03;

export const review = (ask: Ask): Screen => () => {
  const w = t().review;
  const money = ask.purse ?? purse();
  const { order } = ask;
  const side = ask.order?.side ?? (ask as { side: 'buy' | 'sell' }).side;
  const symbol = ask.order?.symbol ?? (ask as { symbol: string }).symbol;
  const name = label(coin(symbol));
  const title = (given: number) => (side === 'buy' ? w.buy(name, leg(given, CASH_SYMBOL)) : w.sell(leg(given, symbol)));
  const blank = (width: number) => wait(width);
  const page = show(`${topRow({ back: needsArrow() })}
    <h1 id="title">${title(order ? Number(order.sellAmount) : (ask as { shown: number }).shown)}</h1>
    <div id="warn" class="notices"></div>
    <dl class="rows" id="rows"></dl>
    <h2 class="part">${w.seen}</h2><div id="paper"></div>
    <div class="foot stick">${pill('approve', w.getting, 'go', true)}${pill('no', w.no, 'bare')}</div>`);
  const button = page.el<HTMLButtonElement>('approve');
  const yes = side === 'buy' ? w.okBuy : w.okSell;
  let p: Prepared | undefined;
  let extra = '';
  let failedOnce = false;

  const draw = () => {
    const sell = side === 'buy' ? CASH_SYMBOL : symbol;
    const buy = side === 'buy' ? symbol : CASH_SYMBOL;
    const given = p && numberOf(p.sellAmount, p.sell);
    const fee = p && numberOf(p.fee, p.sell);
    if (given) page.el('title').innerHTML = title(given);
    const age = p ? Math.round((Date.now() - p.at) / 1000) : 0;
    const by = p ? p.quote.provider.replace(/^./, (x) => x.toUpperCase()) : '';
    const rows: Array<[string, string]> = [
      [w.gets, p ? leg(p.received, buy) : blank(7)],
      [w.pays, given ? leg(given, sell) : blank(4)],
      [w.fee, given && fee !== undefined ? `${small(fee, sell)} · ${share(fee / given)}` : blank(6)],
      [w.takes, w.minute],
      [w.price, p ? (quoteIsFresh(p.quote, p.at) ? w.ago(age, by) : w.old) : blank(6)],
    ];
    page.el('rows').innerHTML = rows.map(([k, v]) => `<div class="kv"><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    const seen = paper([[t().paper.paid, given ? leg(given, sell) : blank(4)], [t().paper.got, p ? leg(p.received, buy) : blank(7)], [t().paper.trader, bar(9)]], { small: true });
    if (page.el('paper').dataset.html !== seen) {
      page.el('paper').dataset.html = seen;
      page.el('paper').innerHTML = seen;
    }
    const warnings: string[] = extra ? [extra] : [];
    if (p && given && fee !== undefined && fee / given > HIGH) {
      const feeInCash = side === 'buy' ? fee : (fee / given) * p.received;
      warnings.push(note('alert', w.feeHigh(share(fee / given), `${Math.ceil(feeInCash / FINE)} USDT`), { kind: 'warn' }));
    }
    const promised = Number(order?.expected);
    if (p && promised > 0 && p.received < promised * 0.97) warnings.push(note('alert', w.worse(share(1 - p.received / promised)), { kind: 'bad' }));
    page.el('warn').innerHTML = warnings.join('');
  };

  const getPrice = async () => {
    p = order ? await prepareOrder(money, order) : await prepareTrade(money, side, symbol, (ask as { wanted: bigint | 'all' }).wanted);
  };
  const ready = () => {
    button.disabled = false;
    button.textContent = yes;
  };
  const wrong = (e: unknown) => {
    log(`failed: ${String(e)}`);
    // Trying again does not help an order that is over.
    if (e instanceof Trouble && (e.problem.code === 'orderOld' || e.problem.code === 'orderClosed')) return turnInto(message(t().order.old, explain(e, state.lang), t().receipt.toChat, closeApp));
    failedOnce = true;
    p = undefined;
    extra = `${note('alert', explain(e, state.lang), { kind: 'bad' })}<button data-do="log" class="link">${t().failed.log}</button>`;
    draw();
    page.el('rows').innerHTML = '';
    button.disabled = false;
    button.textContent = t().retry;
    button.classList.remove('go');
  };
  const load = async () => {
    button.disabled = true;
    button.classList.add('go');
    button.textContent = w.getting;
    extra = '';
    failedOnce = false;
    draw();
    try {
      await getPrice();
      if (!page.live) return;
      draw();
      ready();
    } catch (e) {
      if (page.live) wrong(e);
    }
  };

  const approve = async () => {
    button.disabled = true;
    button.textContent = w.checking;
    try {
      if (order) {
        // An order is meant to be approved right away. A screen left open for minutes is an old order.
        if (Date.now() > order.expiresAt + 120_000) throw new Trouble({ code: 'orderOld' });
        // It may have been cancelled in the chat while this screen was open.
        const latest = await api<OrderView>(`/api/order/${encodeURIComponent(order.id)}`).catch(() => null);
        if (latest?.status === 200 && latest.data.status !== 'pending') throw new Trouble({ code: 'orderClosed' });
      }
      // A price is only good for a short while. If the person took longer, get a new one first,
      // and go on only if it is about as good as the one they saw.
      if (!quoteIsFresh(p!.quote, p!.at)) {
        const before = p!.received;
        await getPrice();
        if (!page.live) return;
        if (p!.received < before * 0.995) {
          extra = note('alert', w.moved, { kind: 'warn' });
          draw();
          buzz('error');
          return ready();
        }
      }
      if (page.live) begin(money, side, symbol, p!, order);
    } catch (e) {
      if (page.live) wrong(e);
    }
  };

  page.on('approve', () => void (failedOnce ? load() : approve()));
  page.on('no', () => (order ? closeApp() : back()));
  page.acts({ log: logSheet });
  const clock = setInterval(() => {
    if (!page.live) return clearInterval(clock);
    if (p && !button.disabled) draw();
  }, 1000);
  void load();
};

/** Signs, sends, and shows the way. The trade goes on even if the screen is left after AnomaPay has it. */
function begin(money: Purse, side: 'buy' | 'sell', symbol: string, p: Prepared, order?: OrderView): void {
  const path = order && `/api/order/${encodeURIComponent(order.id)}/result`;
  const report = (body: object) => (path ? api(path, body).catch(() => undefined) : undefined);
  const paid = { symbol: p.sell.symbol, amount: numberOf(p.sellAmount, p.sell) };
  const fee = small(numberOf(p.fee, p.sell), p.sell.symbol);
  start({
    kind: side,
    practice: money.practice,
    fromChat: !!order,
    title: () => (side === 'buy' ? t().progress.buying : t().progress.selling)(label(coin(symbol))),
    run: async (step, options) => {
      // The bot is told as soon as AnomaPay has it and watches the chain from there, so this
      // screen is no longer needed for the trade to finish.
      const accepted = (id: string) => {
        options.accepted?.(id);
        if (money.practice) return;
        void (order ? report({ sent: true }) : tellBot({ moved: true }));
      };
      if (money.practice && order) return (money as PracticeWallet).approve(order.id, step, { accepted });
      return executeTrade(money, p, step, { accepted });
    },
    finish: (done, seconds) => {
      balancesChanged();
      const got = { symbol: p.buy.symbol, amount: done.received ?? p.received };
      const at = Date.now();
      if (!money.practice) {
        writeNote(done.txHash, { kind: 'trade', at, fee, seconds, paid: paid.amount });
        void (order ? report({ ok: true, received: got.amount, txHash: done.txHash }) : tellBot({ moved: true, trade: { paid, got, hash: done.txHash } }));
      }
      return { said: (side === 'buy' ? t().records.bought : t().records.sold)(label(coin(symbol))), screen: receipt({ kind: 'trade', side, paid, got, fee, seconds, hash: done.txHash, practice: money.practice, fromChat: !!order, at }) };
    },
    fail: (error, pending) => {
      balancesChanged();
      if (money.practice) return;
      // "Not known yet" is told apart from "failed": the trade may still go through.
      if (order) void report({ ok: false, pending: error instanceof PendingError, error: plain(explain(error, state.lang)) });
      else if (pending) void tellBot({ moved: true });
    },
  });
  turnInto(progress);
}
