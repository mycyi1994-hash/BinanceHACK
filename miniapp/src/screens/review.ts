// The last look before money moves: AnomaPay's real price and how good it is, what others will see
// of it and how easily they could tell whose it is, and the fee. In this order, because on a low
// phone only the first half is in sight above the button. A trade from the trade screen and an order
// from the chat end here in the same way.
import { CASH_SYMBOL, numberOf } from '../../../src/core/config';
import type { Mark } from '../../../src/core/crowd';
import { cash } from '../../../src/core/format';
import { FeeRose } from '../../../src/core/request';
import { type Rules, limitBroken } from '../../../src/core/rules';
import { SHARED } from '../../../src/core/shared-words';
import { quoteIsFresh } from '../../../src/core/swap';
import { mostOf } from '../amount';
import { askSoon } from '../bot';
import { now } from '../clock';
import { orderNow } from '../closing';
import { costOf } from '../holdings';
import { start } from '../job';
import { type OrderView, type Prepared, executeTrade, gapOf, prepareOrder, prepareTrade, renew } from '../live';
import { log } from '../log';
import { type Screen, back, needsArrow, restart, show, toast, turnInto } from '../nav';
import type { PracticeWallet } from '../practice';
import type { Wanted } from '../purse';
import { askToBeTold, countFor, marketSoon, purseFor } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { Trouble, explain, raw, reassure } from '../trouble';
import { coin, dotted, esc, figure, fit, glance, group, icon, kv, label, leg, outcomeOf, pill, remark, share, side as sideOf, small, titled, token as tokenOf, wait } from '../ui';
import { HIGH_FEE, answers, failure, handedEarly, onceMore, openBefore, staysBehind, weekLater } from './answers';
import { type Foresight, foretell, foretelling } from './eye';
import { home } from './home';
import { logSheet, toChat } from './message';
import { closedBy, offer, over as whenOver } from './order';
import { outcome } from './progress';

/** Which of the person's own limits this buy would go over. The bot is asked first; when it does not answer, the phone goes by the trades it knows of today. */
function overHere(rules: Rules, { balances: { past }, given }: Prepared): string {
  const today = new Date(now()).setHours(0, 0, 0, 0);
  const spent = past.reduce((n, s) => (s.kind === 'trade' && s.at >= today && s.paid?.symbol === CASH_SYMBOL ? n + s.paid.amount : n), 0);
  const [broken, usdt, says] = [limitBroken(rules, given, spent), (n: number) => `${cash(n)} ${CASH_SYMBOL}`, SHARED[state.lang].over];
  return !broken ? '' : broken.rule === 'maxPerTrade' ? says.trade(usdt(broken.limit), usdt(given)) : says.day(usdt(broken.limit), usdt(spent), usdt(spent + given));
}

/** A trade put together on the phone, or an order from the chat. The deal itself says which money it is about. */
type Ask =
  | { order?: undefined; side: 'buy' | 'sell'; symbol: string; wanted: Wanted; shown: number; practice: boolean }
  /** `until`: by this phone's clock. `again`: opens the order anew. */
  | { order: OrderView; until: number; again: Screen };

/** The share of the trade from which a fee is small. */
const FINE_FEE = 0.03;
/** Worse than the market price by this share: a word of warning, and from the second one on a second yes. */
const WORSE = 0.03;
const MUCH_WORSE = 0.1;
/** Closer to the market price than this is the same to people. */
const SAME = 0.001;
/** A new price may be this much worse than the one that was seen. */
const SLIP = 0.005;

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
  const page = show(`${titled(needsArrow(), (side === 'buy' ? w.buy : w.sell)(label(coin(symbol))), practice)}
    <div id="deal" class="stack near"></div>
    <div id="warn" class="notices" aria-live="assertive"></div>
    <div id="paper" class="after">${glance(t().paper.openTrade, t().paper.trader, 5.4)}</div>
    <div id="rows" class="after"></div>
    <div class="foot stick">${pill('approve', w.getting, 'go', true)}${pill('no', w.no, 'bare')}</div>`);

  let p: Prepared | undefined;
  /** The coin's price in cash from another source, to hold AnomaPay's against. */
  let market: number | undefined;
  /** What was just said about a price that moved, or about a failure. */
  let said = '';
  /** There is no price, and nothing to look at but why. */
  let none = false;
  /** The person's own limit that this buy goes over, in the bot's words. The bot looks after an order from the chat itself. */
  let over = '';
  /** Of what, the person has said that they want it all the same. */
  let agreed: string[] = [];
  /** How many others there are, as soon as that is known. Nobody has to wait for it with the yes. */
  let counted: { marks?: Mark[] } | undefined;
  /** What a stranger could make of this step. */
  let found: Foresight | undefined;

  /** Of a sale: what the coins had cost, those that go for the fee included. */
  const cost = () => (p && side === 'sell' ? costOf(p.balances, p.sell, p.given + p.feeGiven) : undefined);
  const gap = () => (p && market ? gapOf(p, market) : 0);
  /** What comes back, next to what the market's price would bring. With pretend money the two are the same. */
  const against = () => {
    if (!p || !market) return '';
    const g = gap();
    return `<span class="num${g >= MUCH_WORSE ? ' down' : g >= WORSE ? ' mid' : ''}">${Math.abs(g) < SAME ? w.asMarket : w.vs(`${g > 0 ? '−' : '+'}${share(Math.abs(g))}`)}</span>`;
  };

  /** How much less comes back than the chat has shown, as a share. */
  const less = () => {
    const promised = Number(order?.expected ?? 0);
    return p && promised > 0 ? 1 - p.received / promised : 0;
  };

  function warnings(d: Prepared): string[] {
    const [price, much] = gap() >= WORSE ? [w.gap(share(gap())), gap() >= MUCH_WORSE] : less() >= WORSE ? [w.worse(share(less())), true] : ['', false];
    const part = d.feeGiven / d.given;
    const fine = Math.ceil(((side === 'buy' ? d.given : d.received) * part) / FINE_FEE);
    const fee = part > HIGH_FEE ? w.feeHigh(share(part), `${fine} ${CASH_SYMBOL}`, share(FINE_FEE)) : '';
    // Both say what gets lost on the way, so they stand in one box, and that stands first if it is much.
    const lost = price || fee ? remark('alert', [price, fee].filter(Boolean).join(' '), much ? 'bad' : 'warn') : '';
    const blind = !price && !practice && !market ? remark('alert', w.noMarket) : '';
    return [much ? lost : '', ...openBefore(practice), over ? remark('alert', `${esc(over)} ${w.over}`, 'warn') : '', much ? '' : lost, blind, handedEarly(d.early), ...staysBehind(d.rest, d.sell)];
  }

  /** What is given and what is got, one above the other. */
  const pair = () => {
    const half = (name: string, n: number | undefined, of: string, right = '') => sideOf({ name, right, figure: `<div class="figure num">${n === undefined ? wait(4) : figure(n, of)}</div>`, token: tokenOf(coin(of)) });
    // "Everything" is only known once the fee is.
    const given = p?.given ?? (!ask.order && ask.wanted === 'all' ? undefined : shown);
    return `<div class="pair fixed">${half(side === 'buy' ? w.pays : w.sells, given, give)}${half(w.gets, p?.received, get, against())}<span class="flip">${icon('down', 20)}</span></div>`;
  };
  /** Nearly all there is, if that is less than this. Of a few cents the fee would take the rest, and after several purchases it can still be all of one. */
  const most = () => {
    const units = mostOf(p!.balances.bySymbol.get(give) ?? 0n, p!.sell, side === 'buy' ? 1 : p!.received / p!.given);
    return numberOf(units, p!.sell) < p!.given ? units : 0n;
  };
  const out = order ? { text: toChat().text, stop: toChat().text, act: () => toChat().go() } : { text: w.no, stop: w.stop[side], act: back };
  const { yes, doubt, instead } = answers(page, 'approve', out, practice, side === 'buy' ? w.spendLess : SHARED[state.lang].b.keepSome, {
    wait: async () => {
      if (practice) {
        await weekLater(ask.order ? ask.again : review(ask));
        return;
      }
      await askToBeTold(order?.id);
      // Whoever has said yes meanwhile is on their way, and is not called back from there.
      if (!page.live) return;
      buzz('success');
      if (order) {
        toChat().go();
        return;
      }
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
  });
  const ahead = () => {
    const known = p && counted;
    found = known && foretell(p!.balances.past, { kind: 'trade', paid: { symbol: give, amount: p!.given }, got: { symbol: get, amount: p!.received } }, practice, counted!.marks);
    page.fill('tell', found ? found.html : known ? '' : foretelling(practice));
    instead(found?.better === 'less' && !most() ? undefined : found);
  };
  const draw = () => {
    // Read out once the numbers are there, not while they are on their way.
    for (const id of ['deal', 'rows']) page.el(id).ariaLive = p ? 'polite' : 'off';
    page.fill('deal', none ? '' : pair());
    page.root.querySelectorAll<HTMLElement>('.figure').forEach(fit);
    const rows = [kv(w.fee, p ? dotted(small(p.feeGiven, give), share(p.feeGiven / p.given)) : wait(6)), kv(w.total, p ? leg(p.given + p.feeGiven, give) : wait(5)), cost() ? kv(t().coin.result, outcomeOf(p!.received, cost()!)) : ''];
    page.fill('rows', none ? '' : `${group(rows)}<p class="said below">${practice ? '' : `${w.takes} `}${w.recheck(share(SLIP))}</p>`);
    page.hide('paper', none);
    page.fill('warn', [said, ...(p ? warnings(p) : [])].join(''));
    ahead();
  };
  /** What speaks against it so much that one yes is not enough. A yes to going over one's limit is none to a bad price. */
  const doubts = () => [over ? 'limit' : '', Math.max(gap(), less()) >= MUCH_WORSE ? 'price' : ''].filter((why) => why && !agreed.includes(why));
  /** What the buttons are for now that there is a price. */
  const ready = () => {
    const open = doubts();
    if (!open.length) return yes(side === 'buy' ? w.okBuy : w.okSell, 'go', approve);
    doubt(() => {
      agreed.push(...open);
      ready();
    });
  };

  /** Takes in a price, and next to it what the coin costs elsewhere. */
  const take = async (work: Promise<Prepared>): Promise<Prepared> => {
    const elsewhere = practice ? undefined : money.chain().then((chain) => marketSoon(chain, [symbol], 4000)).then((m) => m[symbol]?.price, () => undefined);
    const [found, price] = await Promise.all([work, elsewhere]);
    market = price;
    return (p = found);
  };
  const load = async (): Promise<void> => {
    yes(w.getting, 'go');
    none = false;
    draw();
    try {
      const priced = await take(ask.order ? prepareOrder(money, ask.order) : prepareTrade(money, side, symbol, ask.wanted));
      if (!page.live) return;
      draw();
      if (side === 'buy' && !order && state.me) {
        const answer = await askSoon<{ over?: string }>('/api/limit', { spend: priced.given, practice });
        if (!page.live) return;
        over = answer?.status === 200 ? (answer.data.over ?? '') : overHere(state.me.rules, priced);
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
    none = true;
    // Whoever has said yes already may think that something went out.
    said = pressed ? failure(e, reassure(e, state.lang, 'step', practice)) : failure(e);
    draw();
    onceMore({ yes, doubt, instead }, e, () => {
      said = '';
      return load();
    });
  };

  const approve = async (): Promise<void> => {
    yes(w.checking, 'go');
    said = '';
    try {
      if (ask.order) await stillOpen(ask.order, ask.until);
      const seen = p!;
      // A price is only good for a short while. If the person took longer, get a new one first,
      // and go on only if it is about as good as the one they saw.
      if (!quoteIsFresh(seen.quote, seen.at, now())) {
        const d = await take(renew(money, seen));
        if (!page.live) return;
        if (d.received < seen.received * (1 - SLIP) || doubts().length) {
          // The yes was to another price.
          agreed = agreed.filter((why) => why !== 'price');
          said = remark('alert', w.moved, 'warn');
          buzz('error');
          draw();
          return ready();
        }
      }
      // The fee that was seen stays the ceiling, also when the price was asked anew.
      if (page.live) begin({ ...p!, fee: seen.fee });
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
        practice, order: order?.id, fee: d.feeGiven, found: found?.found, cost: cost(), account: practice ? undefined : state.wallet!.payAddress, again: ask.order ? ask.again : review(ask),
      },
      (step, options) => (practice && order ? (money as PracticeWallet).approve(order.id, step, options) : executeTrade(money, d, step, options)),
    );
    restart(home, outcome, 'forward');
  };

  page.acts({ log: logSheet, explain: () => found?.explain() });
  void load();
  void countFor(money).then((marks) => {
    counted = { marks };
    if (page.live) draw();
  });
};
