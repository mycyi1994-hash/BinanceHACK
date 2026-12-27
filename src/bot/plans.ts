// Scheduled buys: setting them, and asking for the yes each time one is due. The bot never buys by itself.
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { ROUND_AMOUNTS, asTyped } from '../core/hiding.js';
import { type Every, type Plan, type PlanTime, SPREAD_MS, dayIn, nextDue } from '../core/schedule.js';
import { cap } from '../core/shared-words.js';
import { isOnItsWay } from '../core/stages.js';
import type { Desk } from './desk.js';
import type { Offer, Ordering } from './ordering.js';
import { press } from './presses.js';
import { type UserRecord, newShortId } from './records.js';
import type { Button, Reply } from './reply.js';
import { zoneName } from './texts.js';

const MAX_PLANS = 10;

export function plansOf(desk: Desk, { cardOf, makeBuy }: Ordering) {
  const { bookTag, clock, coin, hasBook, isApart, knownZone, lang, leadsNowhere, moment, random, screen, store, tokenOf, toMenu, words, zone } = desk;

  const nextTime = (u: UserRecord, time: PlanTime) => ({ nextAt: nextDue(time, zone(u), clock()), late: Math.floor(random() * SPREAD_MS) });

  function plans(u: UserRecord): Reply {
    const w = words(u);
    const list = u.plans ?? [];
    return {
      text: w.plans(list.map((p) => `${w.planLine(coin(u, p.symbol), p.amount, w.when(p))}${p.practice ? ' 🧪' : ''}`)),
      buttons: [...list.map((p) => [{ text: `✕ ${w.planShort(coin(u, p.symbol), p.amount, p)}`, data: press.dropPlan(p.id) }]), [{ text: w.b.newPlan, data: press.pick('plan') }], toMenu(u)],
    };
  }

  /** Asks for whatever a scheduled buy still lacks, or sets it. */
  function planNext(u: UserRecord, token: TokenInfo, spend: string | undefined, time: PlanTime | undefined, practice: boolean): Reply {
    return !spend ? pickPlanAmount(u, token, time, practice) : !time ? pickPlanEvery(u, token, spend, practice) : setPlan(u, token, Number(spend), time, practice);
  }

  function pickPlanAmount(u: UserRecord, token: TokenInfo, time: PlanTime | undefined, practice: boolean): Reply {
    const w = words(u);
    const amounts = ROUND_AMOUNTS.filter((n) => n <= (u.rules.maxPerTrade ?? Infinity));
    return {
      text: bookTag(u, practice) + w.pickPlanAmount(coin(u, token.symbol)),
      buttons: [amounts.map((n) => ({ text: `${n} ${CASH_SYMBOL}`, data: press.planFor(token.symbol, practice, { spend: String(n), time }) })), [{ text: w.b.back, data: press.pick('plan') }]],
      asks: { purpose: 'plan', token, ...(time && { time }) },
    };
  }

  /** The three choices all start at nine in the morning; weekly and monthly ones on today's day. */
  function firstTime(u: UserRecord, every: Every): PlanTime {
    const today = new Date(`${dayIn(zone(u), clock())}T00:00:00Z`);
    return { every, hour: 9, minute: 0, ...(every === 'week' ? { weekday: today.getUTCDay() } : every === 'month' ? { monthday: Math.min(28, today.getUTCDate()) } : {}) };
  }

  function pickPlanEvery(u: UserRecord, token: TokenInfo, spend: string, practice: boolean): Reply {
    const w = words(u);
    const choice = (every: Every): Button[] => {
      const time = firstTime(u, every);
      const text = w.when(time);
      return [{ text: cap(text), data: press.planFor(token.symbol, practice, { spend, time }) }];
    };
    return {
      text: bookTag(u, practice) + w.pickPlanEvery(coin(u, token.symbol), Number(spend)),
      buttons: [choice('day'), choice('week'), choice('month'), [{ text: w.b.back, data: press.planFor(token.symbol, practice) }]],
      asks: { purpose: 'plan', token, spend },
    };
  }

  function setPlan(u: UserRecord, token: TokenInfo, spend: number, time: PlanTime, practice: boolean): Reply {
    const w = words(u);
    if (!(spend > 0)) return { text: w.noAmount, buttons: [toMenu(u)] };
    const { every, hour, minute, weekday, monthday } = time;
    // Pressed twice, or asked for again: one is enough.
    const same = (u.plans ?? []).find((p) => p.symbol === token.symbol && p.amount === spend && p.every === every && p.hour === hour && p.minute === minute && p.weekday === weekday && p.monthday === monthday && (p.practice === true) === practice);
    if (same) return planIsSet(u, same);
    if ((u.plans ?? []).length >= MAX_PLANS) return { text: w.tooManyPlans(MAX_PLANS), buttons: [[{ text: w.b.plans, data: press.plans }]] };
    const { maxPerTrade } = u.rules;
    if (maxPerTrade !== null && spend > maxPerTrade) {
      const fits = asTyped(maxPerTrade, false, true);
      return {
        text: bookTag(u, practice) + w.noPlan + w.overTrade(maxPerTrade, spend),
        buttons: [...(fits >= 1 ? [[{ text: w.planFor(fits), data: press.planFor(token.symbol, practice, { spend: String(fits), time }) }]] : []), [{ text: w.b.changeLimit, data: press.rules }, ...toMenu(u)]],
      };
    }
    const plan: Plan = { id: newShortId(), symbol: token.symbol, amount: spend, every, hour, minute, weekday, monthday, ...nextTime(u, time), ...(practice ? { practice } : {}) };
    store.update(u.id, (x) => (x.plans = [...(x.plans ?? []), plan]));
    return planIsSet(u, plan);
  }

  function planIsSet(u: UserRecord, plan: Plan): Reply {
    const w = words(u);
    const known = knownZone(u);
    return {
      text:
        bookTag(u, plan.practice === true) +
        w.planSet(w.planLine(coin(u, plan.symbol), plan.amount, w.when(plan)), moment(u, plan.nextAt), known && zoneName(plan.nextAt, known, lang(u)), known || !screen() ? '' : w.countInUtc),
      buttons: [[{ text: w.b.plans, data: press.plans }, { text: w.b.menu, data: press.menu }]],
    };
  }

  /** Nobody could be asked when it was due. To ask now, hours later, could surprise. */
  function planMissed(u: UserRecord, plan: Plan): Reply {
    const w = words(u);
    return { text: bookTag(u, plan.practice === true) + w.planMissed(w.planLine(coin(u, plan.symbol), plan.amount, w.when(plan)), moment(u, plan.nextAt)), buttons: [[{ text: w.b.plans, data: press.plans }]], quiet: true };
  }

  function planDue(u: UserRecord, plan: Plan, px: number | undefined): Reply {
    const w = words(u);
    const practice = plan.practice === true;
    const stop = { text: w.b.stopPlan, data: press.stopPlan(plan.id) };
    if (!tokenOf(plan.symbol)) return { text: bookTag(u, practice) + w.planUntraded(w.planLine(coin(u, plan.symbol), plan.amount, w.when(plan))), buttons: [[stop]] };
    // Of an account that nobody here looks into no order can be made here, either. The wallet makes the trade itself.
    const webApp = screen({ offer: !practice && isApart(u) ? { buy: plan.symbol, amount: plan.amount } : { plan: plan.id }, practice });
    return {
      text: bookTag(u, practice) + w.planDue(coin(u, plan.symbol), plan.amount, w.when(plan), px),
      buttons: [[webApp ? { text: w.b.approveOnPhone, webApp, style: 'success' } : { text: w.b.buyNow, data: press.planNow(plan.id), style: 'success' }], [{ text: w.b.skip, data: press.skipPlan(plan.id) }, stop]],
    };
  }

  /**
   * The button under the question was pressed, maybe not for the first time. One question stands
   * for one purchase: an order that came of it and still waits for a yes is shown again, and none
   * is made any more once it went out. Whoever wants more of it orders that in the ordinary way.
   */
  async function answerPlan(u: UserRecord, id: string): Promise<Offer> {
    const w = words(u);
    const plan = u.plans?.find((p) => p.id === id);
    const token = tokenOf(plan?.symbol);
    if (!plan || !token || !hasBook(u, plan.practice === true)) return { reply: leadsNowhere(u, plan?.symbol) };
    const made = plan.order === undefined ? undefined : store.order(plan.order);
    if (made && made.createdAt >= (plan.askedAt ?? 0)) {
      if (made.status === 'pending' && clock() <= made.expiresAt) return { order: made, reply: cardOf(u, made) };
      if (isOnItsWay(made.status)) return { reply: { text: w.planGoing, buttons: [toMenu(u)] } };
      const more = { text: w.b.onceMore, data: press.buyFor(plan.symbol, plan.amount, plan.practice === true) };
      if (made.status === 'filled') return { reply: { text: bookTag(u, plan.practice === true) + w.planDone(moment(u, made.createdAt)), buttons: [[more], toMenu(u)] } };
    }
    const offer = await makeBuy(u, token, plan.amount, plan.practice === true);
    if (offer.order) store.update(u.id, (x) => x.plans?.forEach((p) => p.id === plan.id && (p.order = offer.order!.id)));
    return offer;
  }

  /** Pressed twice in a row, or on two devices: both get the same order. */
  const answering = new Map<string, Promise<Offer>>();
  function offerPlan(u: UserRecord, id = ''): Promise<Offer> {
    const name = `${u.id}:${id}`;
    const offer = answering.get(name) ?? answerPlan(u, id).finally(() => answering.delete(name));
    answering.set(name, offer);
    return offer;
  }

  return { plans, planNext, planDue, planMissed, nextTime, offerPlan };
}
