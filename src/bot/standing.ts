// What the bot keeps an eye on and speaks about first: stop and profit lines, price alerts and
// scheduled buys. It never trades.
import { type TokenInfo, CASH_SYMBOL } from '../core/config.js';
import { ROUND_AMOUNTS, asTyped } from '../core/hiding.js';
import type { Line, Wish } from '../core/orders.js';
import { type LineHit, lineHits, recovered } from '../core/rules.js';
import { type Every, type Later, type Plan, type PlanTime, type PriceAlert, SPREAD_MS, alertsReached, asksAt, dayIn, nextDue } from '../core/schedule.js';
import { cap } from '../core/shared-words.js';
import { planButton } from './choosing.js';
import { type Desk, GAP_MS, markOf } from './desk.js';
import type { Offer, Ordering } from './ordering.js';
import { type UserRecord, newShortId } from './records.js';
import { type Button, type Reply, type Word, rowsThatFit, yesOrNo } from './reply.js';
import { zoneName } from './texts.js';

/** A scheduled buy that is later than this waits for its next turn. The bot was off, or had been blocked in the chat. */
const PLAN_TOO_LATE_MS = 6 * 3600_000;
const MAX_ALERTS = 20;
/** A price this many times above or below the one of now is more likely a slip than a wish. */
const FAR = 20;
const MAX_PLANS = 10;
/** When a price stays away for so long, those who rely on it are told. */
const BLIND_MS = 30 * 60_000;

/** A coin without a price, and since when. */
interface Gap {
  symbol: string;
  since: number;
}

export function standing(desk: Desk, { cardOf, isOnItsWay, makeBuy }: Ordering, betterMoment: (u: UserRecord) => { reply: Reply; told: (x: UserRecord) => void } | undefined) {
  const { bookTag, clock, coin, hasAccount, knownZone, lang, laterButtons, leadsNowhere, moment, money, noPrice, o, practising, priceOf, pricesOf, random, ready, screen, store, tokenOf, toMenu, unpricedSince, words, zone } = desk;

  const word = (u: UserRecord, about: string, reply: Reply, told: (x: UserRecord) => void): Word => ({ userId: u.id, about, reply, told: () => void store.update(u.id, told) });

  /** The real account is watched even while the person is practising. */
  const books = (u: UserRecord): boolean[] => [...(hasAccount(u) ? [false] : []), ...(practising(u) ? [true] : [])];
  const due = (u: UserRecord): Plan[] => (u.plans ?? []).filter((p) => asksAt(p) <= clock());

  /**
   * Run on a timer. Returns what to say to whom. It never trades. Nothing is ticked off here: a
   * message that Telegram did not take must not count as said (see Word.told).
   */
  async function tick(): Promise<Word[]> {
    const people = store.users().filter((u) => !u.blocked && ready(u));
    // One price request for everybody together.
    const wanted = [...new Set(ofEach(people, (u) => [...books(u).flatMap((b) => money(u, b).positions), ...(u.alerts ?? []), ...due(u)].map((x) => x.symbol)))];
    const prices = await pricesOf(wanted);
    reportGaps(wanted);
    // Some may have asked to be forgotten while the prices were on their way.
    return ofEach(people.filter((u) => store.user(u.id) === u), (u) => newsFor(u, prices));
  }

  /** What this finds for each of them, in one list. Whatever is odd about one person's record, the others go on being watched. */
  function ofEach<T>(people: UserRecord[], find: (u: UserRecord) => T[]): T[] {
    return people.flatMap((u) => {
      try {
        return find(u);
      } catch (e) {
        o.onTrouble?.('The alerts and schedules of one person could not be checked', e);
        return [];
      }
    });
  }

  /** What there is to say to one person at these prices. */
  function newsFor(u: UserRecord, prices: Record<string, number>): Word[] {
    const out: Word[] = [];
    const now = clock();
    const say = (about: string, reply: Reply, told: (x: UserRecord) => void) => out.push(word(u, about, reply, told));
    const mark = (practice: boolean, symbol: string, line: LineHit['line'], on: boolean) => (x: UserRecord) => {
      const p = (practice ? x.practice : x)?.positions.find((q) => q.symbol === symbol);
      if (p) p[line === 'stop' ? 'alerted' : 'cheered'] = on;
    };
    for (const practice of books(u)) {
      const { positions } = money(u, practice);
      for (const { symbol, line } of recovered(u.rules, positions, (s) => prices[s])) store.update(u.id, mark(practice, symbol, line, false));
      for (const hit of lineHits(u.rules, positions, (s) => prices[s])) say(`line ${markOf(practice)} ${hit.symbol}`, lineAlert(u, hit, practice), mark(practice, hit.symbol, hit.line, true));
    }
    for (const { alert, price } of alertsReached(u.alerts ?? [], (s) => prices[s])) {
      if (alert.hitAt === undefined) store.update(u.id, () => (alert.hitAt = now));
      say(`alert ${alert.id}`, { ...priceReached(u, alert, price), happened: alert.hitAt }, (x) => (x.alerts = x.alerts?.filter((a) => a.id !== alert.id)));
    }
    for (const plan of due(u)) {
      const about = `plan ${plan.id}`;
      const next = (asked: boolean) => (x: UserRecord) => {
        const p = x.plans?.find((q) => q.id === plan.id);
        if (p) Object.assign(p, nextTime(x, p), asked && { askedAt: now });
      };
      if (!(plan.practice ? practising(u) : hasAccount(u))) store.update(u.id, next(false));
      else if (now - asksAt(plan) > PLAN_TOO_LATE_MS) say(about, planMissed(u, plan), next(false));
      else say(about, planDue(u, plan, prices[plan.symbol]), next(true));
    }
    const gaps = gapsOf(watchedFor(u), BLIND_MS);
    if (areNews(gaps, blind.get(u.id))) say('blind', cannotSee(u, gaps), () => void blind.set(u.id, gaps));
    return out;
  }

  // ---------- when a price stays away ----------

  /** The gaps that whoever runs the bot has heard of last, and those that each person has. */
  let reported: Gap[] = [];
  const blind = new Map<number, Gap[]>();
  store.whenLeaving((userId) => blind.delete(userId));

  /** Those of these coins that have had no price for so long (milliseconds). */
  const gapsOf = (symbols: string[], ms: number): Gap[] =>
    symbols.flatMap((symbol) => {
      const since = unpricedSince(symbol, ms);
      return since === undefined ? [] : [{ symbol, since }];
    });
  const areNews = (gaps: Gap[], told: Gap[] = []): boolean => gaps.some((g) => !told.some((x) => x.symbol === g.symbol && x.since === g.since));

  /** One coin that is missing from the price list looks like a success from outside. When the whole list is missing, that is told elsewhere. */
  function reportGaps(wanted: string[]): void {
    if (o.prices.troubledSince !== undefined) return;
    const gaps = gapsOf(wanted, GAP_MS);
    if (areNews(gaps, reported)) o.onTrouble?.(`No price for ${gaps.map((g) => g.symbol).join(', ')} for ten minutes`, 'Alerts and stop lines for that wait.');
    reported = gaps;
  }

  /** The coins that somebody relies on the bot to watch: those with an alert, and what they have bought if a stop or profit line is set. */
  function watchedFor(u: UserRecord): string[] {
    const lines = u.rules.stopLossPct !== null || u.rules.takeProfitPct !== null;
    const bought = books(u).flatMap((practice) => money(u, practice).positions.filter((p) => p.cost > 0));
    return [...new Set([...(u.alerts ?? []), ...(lines ? bought : [])].map((x) => x.symbol))];
  }

  function cannotSee(u: UserRecord, gaps: Gap[]): Reply {
    const w = words(u);
    // From the last of these times on, it is true for all of them.
    const since = Math.max(...gaps.map((g) => g.since));
    return { text: w.blind(gaps.map((g) => coin(u, g.symbol)), moment(u, since)), buttons: [[{ text: w.b.alerts, data: 'alerts' }], toMenu(u)] };
  }

  /** Run whenever the hidden records were counted anew. */
  function moments(): Word[] {
    const waiting = store.users().filter((u) => !u.blocked && u.waitForCrowd && hasAccount(u));
    return ofEach(waiting, (u) => {
      const better = betterMoment(u);
      return better ? [word(u, 'crowd', better.reply, better.told)] : [];
    });
  }

  function lineAlert(u: UserRecord, hit: LineHit, practice: boolean): Reply {
    const w = words(u);
    const c = coin(u, hit.symbol);
    const line = hit.line === 'stop' ? u.rules.stopLossPct! : u.rules.takeProfitPct!;
    const text = bookTag(u, practice) + (hit.line === 'stop' ? w.stop : w.profit)(c, hit.changePct, hit.cost, hit.value, line);
    if (!tokenOf(hit.symbol)) return { text: text + w.untraded, buttons: [toMenu(u)] };
    return { text, buttons: [laterButtons(u, hit.symbol, { side: 'sell' }, practice), [{ text: w.b.keep, data: `keep:${hit.symbol}` }]] };
  }

  // ---------- price alerts ----------

  function alerts(u: UserRecord): Reply {
    const w = words(u);
    const list = u.alerts ?? [];
    const { stopLossPct: fall, takeProfitPct: rise } = u.rules;
    return {
      text: w.alerts(list.map((a) => `${w.alertLine(coin(u, a.symbol), a.when, a.price)}${a.then ? ` → ${w.later(a.then)}` : ''}${a.practice ? ' 🧪' : ''}`), fall, rise),
      buttons: [
        ...rowsThatFit(list.map((a) => ({ text: `✕ ${w.alertShort(coin(u, a.symbol), a.when, a.price)}`, data: `alert:del:${a.id}` }))),
        [{ text: w.b.newAlert, data: 'pick:alert' }],
        ...(fall === null && rise === null ? [] : [[{ text: w.b.lines, data: 'rules' }]]),
        toMenu(u),
      ],
    };
  }

  async function pickAlertLine(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = words(u);
    const px = await priceOf(token.symbol);
    const c = coin(u, token.symbol);
    if (px === undefined) return { text: noPrice(u, token.symbol), buttons: [[{ text: w.b.again, data: `alert:c:${token.symbol}` }], toMenu(u)] };
    const chip = (n: number): Button => ({ text: `${n > 0 ? '+' : '−'}${Math.abs(n)}%`, data: `alert:p:${token.symbol}:${n}` });
    return { text: w.pickAlertLine(c, px), buttons: [[-20, -10, -5].map(chip), [5, 10, 20].map(chip), [{ text: w.b.back, data: 'pick:alert' }]], asks: { purpose: 'alert', token } };
  }

  /** "10%" was said, and not which way. */
  function pickWay(u: UserRecord, token: TokenInfo, pct: number): Reply {
    const w = words(u);
    const chip = (n: number): Button => ({ text: n > 0 ? w.b.up(pct) : w.b.down(pct), data: `alert:p:${token.symbol}:${n}` });
    return { text: w.pickWay(coin(u, token.symbol), pct), buttons: [[chip(pct), chip(-pct)], [{ text: w.b.back, data: `alert:c:${token.symbol}` }]], asks: { purpose: 'alert', token, pct } };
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

  /** What is to be done at a price, short enough for a button's data, and back. */
  const markFor = ({ side, amount, share }: Later) => `${side[0]}${amount ?? share ?? ''}`;
  const laterFrom = (mark = ''): Later | undefined => {
    const [, side, n] = /^([bs])([\d.]*)$/.exec(mark) ?? [];
    return side === 'b' ? { side: 'buy', ...(Number(n) > 0 && { amount: Number(n) }) } : side === 's' ? { side: 'sell', ...(Number(n) > 0 && { share: Number(n) }) } : undefined;
  };

  /** `sure`: the person has confirmed a price that is far away. `then`: what they want to do at that price. */
  async function setAlert(u: UserRecord, ask: Line, { sure = false, then }: { sure?: boolean; then?: Later } = {}): Promise<Reply> {
    const w = words(u);
    const { token } = ask;
    const c = coin(u, token.symbol);
    if ((u.alerts ?? []).length >= MAX_ALERTS) return { text: w.tooManyAlerts(MAX_ALERTS), buttons: [[{ text: w.b.alerts, data: 'alerts' }]] };
    const px = await priceOf(token.symbol);
    if (px === undefined) return { text: noPrice(u, token.symbol), buttons: [[{ text: w.b.again, data: `alert:c:${token.symbol}` }], toMenu(u)] };
    const paid = ask.ofCost ? paidFor(u, token.symbol) : undefined;
    const target = targetOf(ask, px, paid);
    if (!(target > 0)) return { text: w.noAmount, buttons: [toMenu(u)] };
    const when = ask.when ?? (target >= px ? 'above' : 'below');
    const practice = practising(u);
    if (when === 'above' ? px >= target : px <= target) return { text: w.alertPassed(c, px), buttons: then ? [laterButtons(u, token.symbol, then, practice), toMenu(u)] : tradeButtons(u, token.symbol) };
    if (!sure && isFar(target, px)) return { text: w.alertFar(c, target, px), ...yesOrNo({ text: w.b.yes, data: `alert:x:${token.symbol}:${target}${then ? `:${markFor(then)}` : ''}`, style: 'primary' }, { text: w.b.no, data: `alert:c:${token.symbol}` }) };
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
      buttons: [[{ text: w.b.alerts, data: 'alerts' }, { text: w.b.menu, data: 'menu' }]],
    };
  }

  /** "Buy 10 PEPE at 0.0000025", "sell half of it if it rises 20%": the bot remembers it, and asks for a yes when the price is there. It goes no further. */
  async function whenThere(u: UserRecord, { side, amount, share, limit, ...ask }: Later & Line & { limit?: true }): Promise<Reply | { guess: Wish }> {
    const w = words(u);
    const px = await priceOf(ask.token.symbol);
    // "Buy PEPE at 10 USDT": nobody waits for a million times the price. They mean the amount.
    if (side === 'buy' && amount === undefined && px !== undefined && ask.price !== undefined && !ask.when && isFar(ask.price, px)) return { guess: { kind: 'buy', token: ask.token, spend: String(ask.price) } };
    const { maxPerTrade } = u.rules;
    if (side === 'buy' && maxPerTrade !== null && Number(amount) > maxPerTrade) return { text: w.noOrder + w.overTrade(maxPerTrade, amount!), buttons: [[{ text: w.b.changeLimit, data: 'rules' }, ...toMenu(u)]] };
    // Whoever names a price to buy at takes a lower one as well.
    const when = ask.when ?? (limit ? (side === 'buy' ? 'below' : 'above') : undefined);
    return setAlert(u, { ...ask, ...(when && { when }) }, { then: { side, ...(amount !== undefined && { amount }), ...(share !== undefined && { share }) } });
  }

  function tradeButtons(u: UserRecord, symbol: string): Button[][] {
    const { b } = words(u);
    if (!tokenOf(symbol)) return [toMenu(u)];
    const held = [u, u.practice].some((m) => m?.positions.some((p) => p.symbol === symbol));
    return [[{ text: b.buy, data: `buy:c:${symbol}` }, ...(held ? [{ text: b.sell, data: `sell:c:${symbol}` }] : [])]];
  }

  function priceReached(u: UserRecord, alert: PriceAlert, now: number): Reply {
    const w = words(u);
    const [c, change, practice] = [coin(u, alert.symbol), (now / alert.from - 1) * 100, alert.practice === true];
    // The money it was about may be gone since: practice was left, or the account is another one's to watch.
    if (!alert.then || !tokenOf(alert.symbol) || !books(u).includes(practice)) return { text: w.alertHit(c, alert.price, now, change) + (tokenOf(alert.symbol) ? '' : w.untraded), buttons: tradeButtons(u, alert.symbol) };
    return { text: bookTag(u, practice) + w.laterDue(c, alert.price, now, change, alert.then), buttons: [laterButtons(u, alert.symbol, alert.then, practice), [{ text: w.b.notNow, data: 'drop' }]] };
  }

  /** A price alert or a scheduled buy that is no longer wanted. */
  function drop(u: UserRecord, id: string): void {
    store.update(u.id, (x) => {
      x.alerts = x.alerts?.filter((a) => a.id !== id);
      x.plans = x.plans?.filter((p) => p.id !== id);
    });
  }

  // ---------- scheduled buys ----------

  const nextTime = (u: UserRecord, time: PlanTime) => ({ nextAt: nextDue(time, zone(u), clock()), late: Math.floor(random() * SPREAD_MS) });

  function plans(u: UserRecord): Reply {
    const w = words(u);
    const list = u.plans ?? [];
    return {
      text: w.plans(list.map((p) => `${w.planLine(coin(u, p.symbol), p.amount, w.when(p))}${p.practice ? ' 🧪' : ''}`)),
      buttons: [...list.map((p) => [{ text: `✕ ${w.planShort(coin(u, p.symbol), p.amount, p)}`, data: `plan:del:${p.id}` }]), [{ text: w.b.newPlan, data: 'pick:plan' }], toMenu(u)],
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
      buttons: [amounts.map((n) => ({ text: `${n} ${CASH_SYMBOL}`, data: planButton(token.symbol, n, time, markOf(practice)) })), [{ text: w.b.back, data: 'pick:plan' }]],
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
      return [{ text: cap(text), data: planButton(token.symbol, spend, time, markOf(practice)) }];
    };
    return {
      text: bookTag(u, practice) + w.pickPlanEvery(coin(u, token.symbol), Number(spend)),
      buttons: [choice('day'), choice('week'), choice('month'), [{ text: w.b.back, data: planButton(token.symbol, undefined, undefined, markOf(practice)) }]],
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
    if ((u.plans ?? []).length >= MAX_PLANS) return { text: w.tooManyPlans(MAX_PLANS), buttons: [[{ text: w.b.plans, data: 'plans' }]] };
    const { maxPerTrade } = u.rules;
    if (maxPerTrade !== null && spend > maxPerTrade) {
      const fits = asTyped(maxPerTrade, false, true);
      return {
        text: bookTag(u, practice) + w.noPlan + w.overTrade(maxPerTrade, spend),
        buttons: [...(fits >= 1 ? [[{ text: w.planFor(fits), data: planButton(token.symbol, fits, time, markOf(practice)) }]] : []), [{ text: w.b.changeLimit, data: 'rules' }, ...toMenu(u)]],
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
        w.planSet(w.planLine(coin(u, plan.symbol), plan.amount, w.when(plan)), moment(u, plan.nextAt), known && zoneName(plan.nextAt, known, lang(u)), known || !screen('') ? '' : w.countInUtc),
      buttons: [[{ text: w.b.plans, data: 'plans' }, { text: w.b.menu, data: 'menu' }]],
    };
  }

  /** Nobody could be asked when it was due. To ask now, hours later, could surprise. */
  function planMissed(u: UserRecord, plan: Plan): Reply {
    const w = words(u);
    return { text: bookTag(u, plan.practice === true) + w.planMissed(w.planLine(coin(u, plan.symbol), plan.amount, w.when(plan)), moment(u, plan.nextAt)), buttons: [[{ text: w.b.plans, data: 'plans' }]], quiet: true };
  }

  function planDue(u: UserRecord, plan: Plan, px: number | undefined): Reply {
    const w = words(u);
    const practice = plan.practice === true;
    const stop = { text: w.b.stopPlan, data: `plan:del:${plan.id}:x` };
    if (!tokenOf(plan.symbol)) return { text: bookTag(u, practice) + w.planUntraded(w.planLine(coin(u, plan.symbol), plan.amount, w.when(plan))), buttons: [[stop]] };
    const webApp = screen(`?plan=${plan.id}${practice ? '&practice=1' : ''}`);
    return {
      text: bookTag(u, practice) + w.planDue(coin(u, plan.symbol), plan.amount, w.when(plan), px),
      buttons: [[webApp ? { text: w.b.approveOnPhone, webApp, style: 'success' } : { text: w.b.buyNow, data: `plan:go:${plan.id}`, style: 'success' }], [{ text: w.b.skip, data: `plan:skip:${plan.id}` }, stop]],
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
    if (!plan || !token || !(plan.practice ? u.practice : hasAccount(u))) return { reply: leadsNowhere(u, plan?.symbol) };
    const made = plan.order === undefined ? undefined : store.order(plan.order);
    if (made && made.createdAt >= (plan.askedAt ?? 0)) {
      if (made.status === 'pending' && clock() <= made.expiresAt) return { order: made, reply: cardOf(u, made) };
      if (isOnItsWay(made)) return { reply: { text: w.planGoing, buttons: [toMenu(u)] } };
      const more = { text: w.b.onceMore, data: `buy:a:${plan.symbol}:${plan.amount}:${markOf(plan.practice === true)}` };
      if (made.status === 'filled') return { reply: { text: bookTag(u, plan.practice === true) + w.planDone(moment(u, made.createdAt)), buttons: [[more], toMenu(u)] } };
    }
    const offer = await makeBuy(u, token, plan.amount, plan.practice === true);
    if (offer.order) store.update(u.id, () => (plan.order = offer.order!.id));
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

  return { tick, moments, alerts, pickAlertLine, pickWay, setAlert, laterFrom, whenThere, drop, plans, planNext, offerPlan };
}
