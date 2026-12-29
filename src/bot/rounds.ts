// What the bot looks after by the clock and speaks about first: stop and profit lines, price alerts and
// scheduled buys that are due, coins whose price stays away, and the better moment that somebody waits
// for. It never trades.
import { type LineHit, lineHits, recovered } from '../core/rules.js';
import { type Plan, alertsReached, asksAt } from '../core/schedule.js';
import type { alertsOf } from './alerts.js';
import { type Desk, GAP_MS } from './desk.js';
import { TAP_MS } from './eye.js';
import type { plansOf } from './plans.js';
import { press } from './presses.js';
import type { UserData, UserRecord } from './records.js';
import type { Reply, Word } from './reply.js';
import type { wantedOf } from './wanted.js';

/** A scheduled buy that is later than this waits for its next turn. The bot was off, or had been blocked in the chat. */
const PLAN_TOO_LATE_MS = 6 * 3600_000;
/** When a price stays away for so long, those who rely on it are told. */
const BLIND_MS = 30 * 60_000;

/** A coin without a price, and since when. */
interface Gap {
  symbol: string;
  since: number;
}

interface Asks {
  priceReached: ReturnType<typeof alertsOf>['priceReached'];
  plan: Pick<ReturnType<typeof plansOf>, 'planDue' | 'planMissed' | 'nextTime'>;
  askToTap: (u: UserRecord) => Reply;
  betterMoment: (u: UserRecord) => { reply: Reply; told: (x: UserData) => void } | undefined;
  wantedNews: ReturnType<typeof wantedOf>['news'];
}

export function rounds(desk: Desk, { priceReached, plan: { planDue, planMissed, nextTime }, askToTap, betterMoment, wantedNews }: Asks) {
  const { bookTag, books, clock, coin, hasAccount, isApart, laterButtons, moment, money, o, practising, pricesOf, ready, store, tokenOf, toMenu, unpricedSince, words } = desk;

  const word = (u: UserRecord, about: string, reply: Reply, told: (x: UserData) => void): Word => ({ userId: u.id, about, reply, told: () => void store.update(u.id, told) });

  const due = (u: UserRecord): Plan[] => (u.plans ?? []).filter((p) => asksAt(p) <= clock());

  /**
   * Run on a timer. Returns what to say to whom. It never trades. Nothing is ticked off here: a
   * message that Telegram did not take must not count as said (see Word.told).
   */
  async function tick(): Promise<Word[]> {
    // An alert is about a price that everybody can see. It stays when practice was left or the account is no longer watched. So does the wait for a coin.
    const people = store.users().filter((u) => !u.blocked && (ready(u) || u.alerts?.length || u.wanted?.length));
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
    const say = (about: string, reply: Reply, told: (x: UserData) => void) => out.push(word(u, about, reply, told));
    const mark = (practice: boolean, symbol: string, line: LineHit['line'], on: boolean) => (x: UserData) => {
      const p = (practice ? x.practice : x)?.positions.find((q) => q.symbol === symbol);
      if (p) p[line === 'stop' ? 'alerted' : 'cheered'] = on;
    };
    for (const practice of books(u)) {
      const { positions } = money(u, practice);
      for (const { symbol, line } of recovered(u.rules, positions, (s) => prices[s])) store.update(u.id, mark(practice, symbol, line, false));
      for (const hit of lineHits(u.rules, positions, (s) => prices[s])) say(`line ${practice ? 'practice' : 'real'} ${hit.symbol}`, lineAlert(u, hit, practice), mark(practice, hit.symbol, hit.line, true));
    }
    for (const { alert, price } of alertsReached(u.alerts ?? [], (s) => prices[s])) {
      if (alert.hitAt === undefined) store.update(u.id, (x) => x.alerts?.forEach((a) => a.id === alert.id && (a.hitAt = now)));
      say(`alert ${alert.id}`, { ...priceReached(u, alert, price), happened: alert.hitAt ?? now }, (x) => (x.alerts = x.alerts?.filter((a) => a.id !== alert.id)));
    }
    for (const plan of due(u)) {
      const about = `plan ${plan.id}`;
      const next = (asked: boolean) => (x: UserData) => {
        const p = x.plans?.find((q) => q.id === plan.id);
        if (p) Object.assign(p, nextTime(x, p), asked && { askedAt: now });
      };
      if (!(plan.practice ? practising(u) : hasAccount(u) || isApart(u))) store.update(u.id, next(false));
      else if (now - asksAt(plan) > PLAN_TOO_LATE_MS) say(about, planMissed(u, plan), next(false));
      else say(about, planDue(u, plan, prices[plan.symbol]), next(true));
    }
    for (const { about, reply, told } of wantedNews(u)) say(about, reply, told);
    // The bot advises everybody to let money rest. So it also looks after what that can cost them. Of an account that it does not look into, it cannot know whether money is there.
    if ((isApart(u) || (hasAccount(u) && (u.cash > 0 || u.positions.length || u.waitingTold))) && !u.tapAsked && now - (u.tappedAt ?? now) > TAP_MS) say('tap', askToTap(u), (x) => (x.tapAsked = true));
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
    return { text: w.blind(gaps.map((g) => coin(u, g.symbol)), moment(u, since)), buttons: [[{ text: w.b.alerts, data: press.alerts }], toMenu(u)] };
  }

  /** Run whenever it was counted anew how much others have put in. */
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
    return { text, buttons: [laterButtons(u, hit.symbol, { side: 'sell' }, practice), [{ text: w.b.keep, data: press.keep(hit.symbol) }]] };
  }

  return { tick, moments };
}
