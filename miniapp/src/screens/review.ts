// The last look before money moves: AnomaPay's real price, the fee, what others will see of it and
// how easily they could tell whose it is. A trade from the trade screen and an order from the chat
// end here in the same way.
import { WORDS } from '../../../src/bot/texts';
import { type TokenInfo, CASH_SYMBOL, numberOf } from '../../../src/core/config';
import type { Mark } from '../../../src/core/crowd';
import { FeeRose } from '../../../src/core/request';
import { quoteIsFresh } from '../../../src/core/swap';
import type { Better } from '../../../src/core/trail';
import { sharesOf } from '../amount';
import { askSoon } from '../bot';
import { ago, now } from '../clock';
import { orderNow, titleOf } from '../closing';
import { start, unsettled } from '../job';
import { type OrderView, type Prepared, executeTrade, gapOf, prepareOrder, prepareTrade, renew } from '../live';
import { log } from '../log';
import { type Page, type Screen, back, changing, needsArrow, restart, show, toast, turnInto } from '../nav';
import type { PracticeWallet } from '../practice';
import type { Wanted } from '../purse';
import { askToBeTold, countedFor, marketSoon, purseFor } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { Trouble, contractsIn, explain, raw, reassure } from '../trouble';
import { bar, coin, esc, figure, fit, group, icon, kindOfMoney, kv, label, leg, owned, paperToBe, pill, remark, share, side as sideOf, small, token as tokenOf, topRow, wait } from '../ui';
import { type Foresight, foretell, foretelling } from './eye';
import { home } from './home';
import { logSheet, toChat } from './message';
import { closedBy, offer, over as whenOver } from './order';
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
/** Whose price it is and how old. The seconds are written by themselves, see `tick`, and nobody has to hear every one of them. */
const AGE = '<p id="age" class="said age num" aria-live="off"></p>';

/** An earlier step whose outcome nobody knows may still go through. This one would come on top of it. */
export function openBefore(practice: boolean): string[] {
  const [last] = !practice && state.wallet ? unsettled(state.wallet.payAddress) : [];
  return last ? [remark('alert', t().review.unsure(titleOf(last)), 'warn')] : [];
}
/** More than one request can carry stays where it is. */
export const staysBehind = (rest: bigint, token: TokenInfo): string[] => (rest > 0n ? [remark('wait', t().review.rest(owned(numberOf(rest, token), token.symbol)))] : []);
/** AnomaPay already holds the request, signed. The person ought to know that before they decide. */
export const handedEarly = (early: boolean | undefined): string => (early ? remark('alert', t().review.early) : '');
/** Why it did not work, and where more about it stands. */
export const failure = (e: unknown, why = explain(e, state.lang)): string => `${remark('alert', why, 'bad')}<button data-do="log" class="link">${t().failed.log}</button>`;
/** The button under it: once more, or all the same where that is for the person to decide. */
export function goOn(button: ReturnType<typeof changing>, e: unknown, load: () => Promise<void>): void {
  const contracts = contractsIn(e);
  if (!contracts) return button(t().retry, 'main', load);
  button(t().review.sure, 'soft', () => {
    state.wallet?.agree(contracts);
    return load();
  });
}

/** The button under the yes. It leads out, or to something better than what is asked for here. */
export function wayOut(page: Page, no: { text: string; act: () => unknown }, better: Partial<Record<Better, () => unknown>>): (found: Foresight | undefined) => void {
  const button = changing(page.el('no'));
  const { b } = WORDS[state.lang];
  let now: Better | 'no' | undefined;
  return (found) => {
    const next = found?.better && better[found.better] ? found.better : 'no';
    if (next === now) return;
    now = next;
    if (next === 'no') button(no.text, 'bare', no.act);
    else button(next === 'wait' ? b.waitCrowd : b.keepSome, 'soft', better[next]);
  };
}

/** Not quite all of it, as the button for it on the screen with the amount has it. */
export const mostOf = (have: bigint | undefined, token: TokenInfo, price?: number): bigint => sharesOf(have ?? 0n, token, price).find((q) => q.n < 100 && q.n > 50)!.units;

/**
 * An order may have run out, or been cancelled in the chat, while this screen was open. Better to
 * hear that now than after signing. What keeps it from being traded twice is `claim`, see closing.ts.
 */
async function stillOpen(order: OrderView, until: number): Promise<void> {
  if (now() > until) throw new Trouble({ code: 'orderOld' });
  // Pretend money is booked by the bot itself, which looks again anyway.
  const closed = !order.practice && closedBy(await orderNow<OrderView>(order.id));
  if (closed) throw closed;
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
    <div class="foot stick"><div id="tell" class="tell" aria-live="polite"></div>${pill('approve', w.getting, 'go', true)}${pill('no', w.no, 'bare')}</div>`);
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
  /** How many others there are, as soon as that is known. Nobody has to wait for it with the yes. */
  let counted: { marks?: Mark[] } | undefined;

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
    return [...openBefore(practice), over ? remark('alert', `${esc(over)} ${w.over}`, 'warn') : '', price, fee, handedEarly(d.early), ...staysBehind(d.rest, d.sell)];
  }

  /** What is given and what is got, one above the other. */
  const pair = () => {
    const half = (name: string, n: number | undefined, of: string) => sideOf({ name, figure: `<div class="figure num">${n === undefined ? wait(4) : figure(n, of)}</div>`, token: tokenOf(coin(of)) });
    // "Everything" is only known once the fee is.
    const given = p?.given ?? (!ask.order && ask.wanted === 'all' ? undefined : shown);
    return `<div class="pair fixed">${half(w.pays, given, give)}${half(w.gets, p?.received, get)}<span class="flip">${icon('down', 20, 2.6)}</span></div>`;
  };
  /** Of a few cents there is no "nearly all": the fee would take the rest. */
  const most = () => mostOf(p!.balances.bySymbol.get(give), p!.sell, side === 'buy' ? 1 : p!.received / p!.given);
  const others = wayOut(
    page,
    { text: w.no, act: () => (order ? toChat().go() : back()) },
    {
      wait: async () => {
        await askToBeTold(order?.id);
        buzz('success');
        if (order) return toChat().go();
        restart(home);
        toast(w.willTell);
      },
      // An order from the chat is made anew by the bot. It knows only how to do that for a sale.
      ...(!(order && side === 'buy') && {
        less: () => {
          if (order) return turnInto(offer({ less: order.id }, practice));
          const units = most();
          turnInto(review({ side, symbol, practice, wanted: units, shown: numberOf(units, p!.sell) }));
        },
      }),
    },
  );
  /** What a stranger could make of this step, while there is still time to think again. */
  const ahead = () => {
    const known = p && counted;
    const found = known && foretell(p!.balances.past, { kind: 'trade', paid: { symbol: give, amount: p!.given }, got: { symbol: get, amount: p!.received } }, practice, counted!.marks);
    page.fill('tell', found ? found.html : known || said ? '' : foretelling());
    others(found?.better === 'less' && !most() ? undefined : found);
  };
  const draw = () => {
    const rows = [
      kv(w.fee, p ? `${small(p.feeGiven, give)} · ${share(p.feeGiven / p.given)}` : wait(6)),
      kv(w.total, p ? leg(p.given + p.feeGiven, give) : wait(5)),
      kv(w.takes, w.minute),
    ];
    page.fill('rows', !p && said ? '' : pair() + AGE + group(rows));
    page.root.querySelectorAll<HTMLElement>('.figure').forEach(fit);
    page.fill('paper', paperToBe([[t().paper.paid, p ? leg(p.given, give) : wait(4)], [t().paper.got, p ? leg(p.received, get) : wait(7)], [t().paper.trader, bar(9)]]));
    page.fill('warn', [said, ...(p ? warnings(p) : [])].join(''));
    ahead();
    tick();
  };
  const tick = () => {
    const age = page.has('age');
    if (!age) return;
    const by = p && esc(p.quote.provider.replace(/^./, (x) => x.toUpperCase()));
    age.innerHTML = !p ? wait(11) : quoteIsFresh(p.quote, p.at, now()) ? w.ago(Math.round(ago(p.at) / 1000), by!) : w.old;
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
  const wrong = (e: unknown, pressed = false): void => {
    log(`failed: ${raw(e)}`);
    // Trying again does not help an order that is over.
    const last = order && whenOver(e);
    if (last) return turnInto(last);
    buzz('error');
    p = undefined;
    // Whoever has said yes already may think that something went out.
    said = pressed ? failure(e, reassure(e, state.lang, 'step', practice)) : failure(e);
    draw();
    goOn(button, e, () => {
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
      if (!quoteIsFresh(seen.quote, seen.at, now())) {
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
      if (!(e instanceof FeeRose)) return wrong(e, true);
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

  page.acts({ log: logSheet });
  const clock = setInterval(() => (page.live ? tick() : clearInterval(clock)), 1000);
  void load();
  void money.chain().then((chain) => countedFor(chain, practice)).catch(() => undefined).then((marks) => {
    counted = { marks };
    if (page.live) draw();
  });
};
