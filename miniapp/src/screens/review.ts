// The last look before money moves: AnomaPay's real price and how good it is, what others will see
// of it and how easily they could tell whose it is, and the fee. In this order, because on a low
// phone only the first half is in sight above the button. A trade from the trade screen and an order
// from the chat end here in the same way.
import { CASH_SYMBOL, numberOf, toUnits } from '../../../src/core/config';
import type { Mark } from '../../../src/core/crowd';
import { cash } from '../../../src/core/format';
import { isNearlyAll } from '../../../src/core/hiding';
import { FeeRose } from '../../../src/core/request';
import { type Rules, limitBroken } from '../../../src/core/rules';
import { SHARED } from '../../../src/core/shared-words';
import { quoteIsFresh } from '../../../src/core/swap';
import { mostOf } from '../amount';
import { marketSoon, whenCounted } from '../balance-now';
import { askSoon } from '../bot';
import { now } from '../clock';
import { orderNow } from '../closing';
import { costOf } from '../holdings';
import { start } from '../job';
import { askToBeTold, botWatches } from '../link';
import { type OrderView, type Prepared, executeTrade, prepareOrder, prepareTrade, renew } from '../live';
import { log } from '../log';
import { type Screen, back, hasBelow, needsArrow, show, toast, turnInto } from '../nav';
import { spentToday } from '../notes';
import type { PracticeWallet } from '../practice';
import type { Wanted } from '../purse';
import { purseFor } from '../session';
import { state, t } from '../state';
import { buzz, inTelegram } from '../telegram';
import { Trouble, explain, raw, reassure } from '../trouble';
import { coin, figure, fit, glance, icon, kv, label, outcomeOf, owned, pill, remark, side as sideOf, titled, token as tokenOf, wait } from '../ui';
import { answers, failure, onceMore, othersJoin, willTell } from './answers';
import { type Foresight, foretell, foretelling } from './eye';
import { logSheet, toChat } from './message';
import { closedBy, over as whenOver } from './order-over';
import { against, isBad, smallPrint, warnings, withFee } from './price-words';
import { goHome, outcome } from './ways';

/** Which of the person's own limits this buy would go over, as far as this account knows: by its trades of today, without their fees, as the bot counts them. */
function overHere(rules: Rules, { balances: { past }, given }: Prepared): string {
  const spent = spentToday(past);
  const [broken, usdt, says] = [limitBroken(rules, given, spent), (n: number) => `${cash(n)} ${CASH_SYMBOL}`, SHARED[state.lang].over];
  return !broken ? '' : broken.rule === 'maxPerTrade' ? says.trade(usdt(broken.limit), usdt(given)) : says.day(usdt(broken.limit), usdt(spent), usdt(spent + given));
}

/** A trade put together on the phone, or an order from the chat. The deal itself says which money it is about. */
type Ask =
  | { order?: undefined; side: 'buy' | 'sell'; symbol: string; wanted: Wanted; shown: number; practice: boolean }
  /** `until`: by this phone's clock. `again`: opens the order anew. `less`: makes one in its place that sells not quite all, or buys for this much. */
  | { order: OrderView; until: number; again: Screen; less: (sum?: number) => Screen };

/** A new price may be this much worse than the one that was seen. */
const SLIP = 0.005;

/**
 * An order may have run out, or been cancelled in the chat, while this screen was open. Better to
 * hear that now than after signing. What keeps it from being traded twice is `claimOrder` in closing.ts.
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
  // Below an order from the chat lies no other screen of the app, and in a browser nothing else leads back.
  const toBot = !!order && !inTelegram && !hasBelow();
  const page = show(`${titled(needsArrow() || toBot, (side === 'buy' ? w.buy : w.sell)(label(coin(symbol))), practice)}
    <div id="deal" class="stack near"></div>
    <div id="warn" class="notices" aria-live="assertive"></div>
    <div id="paper" class="after">${glance(t().paper.openTrade, t().paper.trader, 5.4)}</div>
    <div id="rows" class="after"></div>
    <div class="foot stick"><p id="early" class="guide gone"></p>${pill('approve', w.getting, 'go', true)}${pill('no', w.no, 'bare')}</div>`);

  if (toBot) page.on('back', () => toChat().go());

  let p: Prepared | undefined;
  /** The coin's price in cash from another source, to hold AnomaPay's against. */
  let market: number | undefined;
  /** What was just said about a fee that rose, or about a failure. */
  let said = '';
  /** There is no price, and why stands below. */
  let none = false;
  /** The price became worse while the person was looking at it. */
  let moved = false;
  /** The person's own limit that this buy goes over, in the bot's words. The bot looks after an order from the chat itself. */
  let over = '';
  /** Of what, the person has said that they want it all the same. */
  let agreed: string[] = [];
  /** How many others there are, as soon as that is known. Nobody has to wait for it with the yes. */
  let counted: { marks?: Mark[] } | undefined;
  /** What a stranger could make of this step. */
  let found: Foresight | undefined;

  /** All that is known of the price that stands there. */
  const deal = () => ({ p, market, promised: Number(order?.expected ?? 0), side, practice, over, moved });
  /** Of a sale: what the coins had cost, those that go for the fee included. */
  const cost = () => (p && side === 'sell' ? costOf(p.balances, p.sell, p.given + p.feeGiven) : undefined);
  /** What is given and what is got, one above the other. */
  const pair = () => {
    const half = (name: string, n: number | undefined, of: string, right = '') => sideOf({ name, right, figure: `<div class="figure num">${n !== undefined ? figure(n, of) : none ? '<span class="none">—</span>' : wait(4)}</div>`, token: tokenOf(coin(of)) });
    // "Everything" is only known once the fee is.
    const given = p?.given ?? (!ask.order && ask.wanted === 'all' ? undefined : shown);
    return `<div class="pair fixed">${half(side === 'buy' ? w.pays : w.sells, given, give, p && `<span class="num">${withFee(p.feeGiven, p.given, give)}</span>`)}${half(w.gets, p?.received, get, against(deal()))}<span class="flip">${icon('down', 20)}</span></div>`;
  };
  /** Nearly all there is, if that is less than this. Of a few cents the fee would take the rest, and after several purchases it can still be all of one. */
  const most = () => {
    const have = p!.balances.bySymbol.get(give) ?? 0n;
    const units = mostOf(have, p!.sell, side === 'buy' ? 1 : p!.received / p!.given);
    const some = numberOf(units, p!.sell);
    // Of money the button names the sum. Of a coin it says "nearly all", and so it has to be that.
    return some < p!.given && (side === 'buy' || isNearlyAll(some, numberOf(have, p!.sell))) ? units : 0n;
  };
  const out = order ? { text: toChat().text, stop: toChat().text, act: () => toChat().go() } : { text: w.no, stop: w.stop[side], act: back };
  const buttons = answers(page, 'approve', out, practice, () => (side === 'buy' ? SHARED[state.lang].b.smaller(numberOf(most(), p!.sell)) : SHARED[state.lang].b.keepSome), {
    wait: async ({ join }) => {
      if (practice) {
        await othersJoin(join!, ask.order ? ask.again : review(ask));
        return;
      }
      await askToBeTold({ order: order?.id, sum: p && (side === 'buy' ? p.given : p.received) });
      // Whoever has said yes meanwhile is on their way, and is not called back from there.
      if (!page.live) return;
      buzz('success');
      if (order) {
        toChat().go();
        return;
      }
      goHome();
      toast(willTell(w.notDone[side]), true);
    },
    less: ({ better: { less } }) => {
      const units = typeof less === 'number' ? toUnits(String(less), p!.sell.decimals) : most();
      const sum = numberOf(units, p!.sell);
      // An order from the chat is made anew by the bot.
      turnInto(ask.order ? ask.less(side === 'buy' ? sum : undefined) : review({ side, symbol, practice, wanted: units, shown: sum }));
    },
  });
  const { yes, doubt, instead } = buttons;
  const ahead = () => {
    found = p && foretell(p.balances, { kind: 'trade', paid: { symbol: give, amount: p.given }, got: { symbol: get, amount: p.received }, pieces: p.pieces }, practice, counted);
    page.fill('tell', found ? found.html : p && counted ? '' : foretelling(practice));
    // Pretend money has only just come in, so the first answer is always the bad one. What turns it is one press away, and until somebody has pressed that once it is said, as in the chat on the web page.
    const early = practice && !!found?.better.wait && !found.better.less && !p?.balances.guests?.length;
    page.fill('early', early ? w.tooSoon : '');
    page.hide('early', !early);
    instead(found?.better.less === true && !most() ? { ...found, better: { wait: found.better.wait } } : found);
  };
  const draw = () => {
    // Read out once the numbers are there, not while they are on their way.
    for (const id of ['deal', 'rows']) page.el(id).ariaLive = p ? 'polite' : 'off';
    page.fill('deal', pair());
    page.root.querySelectorAll<HTMLElement>('.figure').forEach(fit);
    const rows = () => smallPrint({
      fee: p?.feeGiven, given: p?.given ?? 0, symbol: give, practice,
      first: cost() ? kv(t().coin.result, outcomeOf(p!.received, cost()!)) : '',
      last: practice ? '' : kv(w.least, p ? owned(p.received * (1 - SLIP), get) : wait(8)),
    });
    page.fill('rows', none ? '' : `${rows()}<p class="said below">${practice ? w.forReal : w.recheck}</p>`);
    page.hide('paper', none);
    page.fill('warn', [said, ...warnings(deal())].join(''));
    ahead();
  };
  /** What speaks against it so much that one yes is not enough. A yes to going over one's limit is none to a bad price. */
  const doubts = () => [over ? 'limit' : '', isBad(deal()) ? 'price' : ''].filter((why) => why && !agreed.includes(why));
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
    const elsewhere = practice ? undefined : money.chain().then((chain) => marketSoon(chain, [symbol], 4000, money)).then((m) => m[symbol]?.price, () => undefined);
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
        // A bot that does not look into this account hears nothing of the buy, not even how much.
        const answer = practice || botWatches() ? await askSoon<{ over?: string }>('/api/limit', { spend: priced.given, practice }) : undefined;
        if (!page.live) return;
        // The bot counts what went out of the account that it watches, and that may be another one. Pretend money is counted by the bot alone.
        over = (answer?.status === 200 && answer.data.over) || (practice ? '' : overHere(state.me.rules, priced));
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
    onceMore(buttons, e, () => {
      said = '';
      return load();
    });
  };

  const approve = async (): Promise<void> => {
    yes(w.checking, 'go');
    said = '';
    moved = false;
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
          moved = true;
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
        practice, order: order?.id, fee: d.feeGiven, found: found?.found, explain: found?.explain, cost: cost(), account: practice ? undefined : state.wallet!.payAddress, again: ask.order ? ask.again : review(ask),
      },
      (step, options) => (practice && order ? (money as PracticeWallet).approve(order.id, step, options) : executeTrade(money, d, step, options)),
    );
    goHome(outcome, 'forward');
  };

  page.acts({ log: logSheet, explain: () => found?.explain() });
  void load();
  whenCounted(money, page, (marks) => {
    counted = { marks };
    draw();
  });
};
