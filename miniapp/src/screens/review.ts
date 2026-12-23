// The last look before money moves: AnomaPay's real price, the fee, and what others will see of
// it. A trade from the trade screen and an order from the chat end here in the same way.
import { type TokenInfo, CASH_SYMBOL, numberOf } from '../../../src/core/config';
import { FeeRose, quoteIsFresh } from '../../../src/core/swap';
import { askSoon, problemOf } from '../bot';
import { titleOf } from '../closing';
import { job, start } from '../job';
import { type OrderView, type Prepared, executeTrade, gapOf, prepareOrder, prepareTrade, renew } from '../live';
import { log } from '../log';
import { type Screen, back, changing, needsArrow, restart, show, turnInto } from '../nav';
import type { PracticeWallet } from '../practice';
import type { Wanted } from '../purse';
import { marketSoon, purseFor } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { Trouble, explain, raw } from '../trouble';
import { bar, coin, esc, figure, fit, group, icon, kindOfMoney, kv, label, leg, owned, paper, pill, remark, share, side as sideOf, small, token as tokenOf, topRow, wait } from '../ui';
import { home } from './home';
import { logSheet, toChat } from './message';
import { over as whenOver } from './order';
import { outcome } from './progress';

/** A trade put together on the phone, or an order from the chat. The deal itself says which money it is about. */
export type Ask =
  | { order?: undefined; side: 'buy' | 'sell'; symbol: string; wanted: Wanted; shown: number; practice: boolean }
  /** `until`: by this phone's clock. `again`: opens the order anew. */
  | { order: OrderView; until: number; again: Screen };

/** A fee above this share of the trade gets a word of warning, and the share from which it is small. */
const HIGH_FEE = 0.05;
const FINE_FEE = 0.03;
/** Worse than the market price by this share: a word of warning, and from the second one on a second yes. */
const WORSE = 0.03;
const MUCH_WORSE = 0.1;
/** A new price may be this much worse than the one that was seen. */
const SLIP = 0.005;

/** An earlier step whose outcome nobody knows may still go through. This one would come on top of it. */
export function openBefore(practice: boolean): string[] {
  const j = job();
  return !practice && j?.end && !j.end.ok && j.end.pending ? [remark('alert', t().review.unsure(titleOf(j.what)), 'warn')] : [];
}
/** More than one request can carry stays where it is. */
export const staysBehind = (rest: bigint, token: TokenInfo): string[] => (rest > 0n ? [remark('wait', t().review.rest(owned(numberOf(rest, token), token.symbol)))] : []);
/** Why it did not work, and where more about it stands. */
export const failure = (e: unknown): string => `${remark('alert', explain(e, state.lang), 'bad')}<button data-do="log" class="link">${t().failed.log}</button>`;

/** An order may have run out, or been cancelled in the chat, while this screen was open. */
async function stillOpen(order: OrderView, until: number): Promise<void> {
  if (Date.now() > until) throw new Trouble({ code: 'orderOld' });
  // Pretend money is booked by the bot itself, which looks again anyway.
  if (order.practice) return;
  const now = await askSoon<OrderView & { error?: string; text?: string }>(`/api/order/${encodeURIComponent(order.id)}`);
  if (now?.status === 200 && now.data.status !== 'pending') throw new Trouble({ code: 'orderClosed' });
  if (now?.status === 404 || now?.status === 409) throw new Trouble(problemOf(now.status, now.data));
}

export const review = (ask: Ask): Screen => () => {
  const w = t().review;
  const { order } = ask;
  const { side, symbol, practice, shown } = ask.order ? { ...ask.order, practice: ask.order.practice === true, shown: Number(ask.order.sellAmount) } : ask;
  const money = purseFor(practice)!;
  const [give, get] = side === 'buy' ? [CASH_SYMBOL, symbol] : [symbol, CASH_SYMBOL];
  const page = show(`${topRow({ back: needsArrow(), middle: kindOfMoney(practice) })}
    <h1>${(side === 'buy' ? w.buy : w.sell)(label(coin(symbol)))}</h1>
    <div id="warn" class="notices" aria-live="assertive"></div>
    <div id="rows" class="stack near" aria-live="polite"></div>
    <h2 class="part">${w.seen}</h2><div id="paper"></div>
    <div class="foot stick">${pill('approve', w.getting, 'go', true)}${pill('no', w.no, 'bare')}</div>`);
  const button = changing(page.el('approve'));

  let p: Prepared | undefined;
  /** The coin's price in cash from another source, to hold AnomaPay's against. */
  let market: number | undefined;
  /** What was just said about a price that moved, or about a failure. */
  let said = '';
  /** The person's own limit that this buy goes over, in the bot's words. The bot looks after an order from the chat itself. */
  let over = '';
  /** The person has said that they want it all the same. */
  let sure = false;

  const gap = () => (p && market ? gapOf(p, market) : 0);

  function warnings(d: Prepared): string[] {
    const promised = Number(order?.expected ?? 0);
    const less = promised > 0 ? 1 - d.received / promised : 0;
    const price =
      gap() >= MUCH_WORSE ? remark('alert', w.bigGap(share(gap())), 'bad')
      : gap() >= WORSE ? remark('alert', w.gap(share(gap())), 'warn')
      : less >= WORSE ? remark('alert', w.worse(share(less)), 'bad')
      : !practice && !market ? remark('alert', w.noMarket)
      : '';
    const part = d.feeGiven / d.given;
    const fine = Math.ceil(((side === 'buy' ? d.given : d.received) * part) / FINE_FEE);
    const fee = part > HIGH_FEE ? remark('alert', w.feeHigh(share(part), `${fine} ${CASH_SYMBOL}`), 'warn') : '';
    return [...openBefore(practice), over ? remark('alert', `${esc(over)} ${w.over}`, 'warn') : '', price, fee, ...staysBehind(d.rest, d.sell)];
  }

  /** What is given and what is got, one above the other. */
  const pair = () => {
    const half = (name: string, n: number | undefined, of: string) => sideOf({ name, figure: `<div class="figure num">${n === undefined ? wait(4) : figure(n, of)}</div>`, token: tokenOf(coin(of)) });
    // "Everything" is only known once the fee is.
    const given = p?.given ?? (!ask.order && ask.wanted === 'all' ? undefined : shown);
    return `<div class="pair fixed">${half(w.pays, given, give)}${half(w.gets, p?.received, get)}<span class="flip">${icon('down', 20, 2.6)}</span></div>`;
  };
  const draw = () => {
    const rows = [
      kv(w.fee, p ? `${small(p.feeGiven, give)} · ${share(p.feeGiven / p.given)}` : wait(6)),
      kv(w.total, p ? leg(p.given + p.feeGiven, give) : wait(5)),
      kv(w.takes, w.minute),
      // The seconds are written by themselves, see `tick`, and nobody has to hear every one of them.
      kv(w.price, `<span id="age" aria-live="off">${wait(6)}</span>`),
    ];
    page.fill('rows', !p && said ? '' : pair() + group(rows));
    page.root.querySelectorAll<HTMLElement>('.figure').forEach(fit);
    page.fill('paper', paper([[t().paper.paid, p ? leg(p.given, give) : wait(4)], [t().paper.got, p ? leg(p.received, get) : wait(7)], [t().paper.trader, bar(9)]], { plain: true }));
    page.fill('warn', [said, ...(p ? warnings(p) : [])].join(''));
    tick();
  };
  const tick = () => {
    const age = page.has('age');
    if (!p || !age) return;
    const by = esc(p.quote.provider.replace(/^./, (x) => x.toUpperCase()));
    age.innerHTML = quoteIsFresh(p.quote, p.at) ? w.ago(Math.round((Date.now() - p.at) / 1000), by) : w.old;
  };
  /** What the button is for now that there is a price. */
  const ready = () => {
    if ((gap() < MUCH_WORSE && !over) || sure) return button(side === 'buy' ? w.okBuy : w.okSell, 'go', approve);
    button(w.sure, 'soft', () => {
      sure = true;
      ready();
    });
  };

  /** Takes in a price, and next to it what the coin costs elsewhere. */
  const take = async (work: Promise<Prepared>): Promise<Prepared> => {
    const elsewhere = practice ? undefined : money.chain().then((chain) => marketSoon(chain, [symbol], 4000)).then((m) => m[symbol]?.price, () => undefined);
    const [d, now] = await Promise.all([work, elsewhere]);
    market = now;
    return (p = d);
  };
  const load = async (): Promise<void> => {
    button(w.getting, 'go');
    draw();
    try {
      const { given } = await take(ask.order ? prepareOrder(money, ask.order) : prepareTrade(money, side, symbol, ask.wanted));
      if (!page.live) return;
      draw();
      if (side === 'buy' && !order && state.me) {
        over = (await askSoon<{ over?: string }>('/api/limit', { spend: given, practice }))?.data.over ?? '';
        if (!page.live) return;
        draw();
      }
      ready();
    } catch (e) {
      if (page.live) wrong(e);
    }
  };
  const wrong = (e: unknown): void => {
    log(`failed: ${raw(e)}`);
    // Trying again does not help an order that is over.
    const last = order && whenOver(e);
    if (last) return turnInto(last);
    buzz('error');
    p = undefined;
    said = failure(e);
    draw();
    button(t().retry, 'main', () => {
      said = '';
      return load();
    });
  };

  const approve = async (): Promise<void> => {
    button(w.checking, 'go');
    said = '';
    try {
      if (ask.order) await stillOpen(ask.order, ask.until);
      const seen = p!;
      // A price is only good for a short while. If the person took longer, get a new one first,
      // and go on only if it is about as good as the one they saw.
      if (!quoteIsFresh(seen.quote, seen.at)) {
        const d = await take(renew(money, seen));
        if (!page.live) return;
        if (d.received < seen.received * (1 - SLIP) || (gap() >= MUCH_WORSE && !sure)) {
          said = remark('alert', w.moved, 'warn');
          buzz('error');
          draw();
          return ready();
        }
      }
      if (page.live) begin(p!);
    } catch (e) {
      if (!page.live) return;
      if (!(e instanceof FeeRose)) return wrong(e);
      said = remark('alert', explain(e, state.lang), 'warn');
      p = undefined;
      await load();
    }
  };

  /** Signs, sends, and shows the way. From here on, going back leads home and not to the filled-in form. */
  const begin = (d: Prepared) => {
    start(
      {
        what: { kind: side, paid: { symbol: d.sell.symbol, amount: d.given }, got: { symbol: d.buy.symbol, amount: d.received } },
        practice, order: order?.id, fee: d.feeGiven, account: practice ? undefined : state.wallet!.payAddress, again: ask.order ? ask.again : review(ask),
      },
      (step, options) => (practice && order ? (money as PracticeWallet).approve(order.id, step, options) : executeTrade(money, d, step, options)),
    );
    restart(home, outcome, 'forward');
  };

  page.on('no', () => (order ? toChat().go() : back()));
  page.acts({ log: logSheet });
  const clock = setInterval(() => (page.live ? tick() : clearInterval(clock)), 1000);
  void load();
};
