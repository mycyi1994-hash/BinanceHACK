// The stranger's view: what the public record gives away about this person, and how easily it
// could be put together.
import { coinLabel } from '../core/coins.js';
import { type Leg, CASH_SYMBOL } from '../core/config.js';
import { FEW, SOME } from '../core/hiding.js';
import { esc } from '../core/html.js';
import { recordOf } from '../core/places.js';
import { PRACTICE_FEE, weeksFor } from '../core/practice.js';
import { type Better, type Circumstances, type Step, type Verdict, assess, betterThan, daysUntil, inTheOpen, isUnsure, lastTrade } from '../core/trail.js';
import type { Desk } from './desk.js';
import { press } from './presses.js';
import type { Order, UserData, UserRecord } from './records.js';
import { type Button, type Reply, within } from './reply.js';
import { haveOf, pastOf } from './under-way.js';

/** So many of the newest steps are listed. */
const NEWEST = 5;
/** Others can watch the money there, too. So the bot waits up to this much longer before it calls a moment good, each time a different while. */
const LINGER_MS = 12 * 3600_000;
/** When nobody has been able to count them for so long, those who wait for a better moment are told so. */
const UNCOUNTED_MS = 86_400_000;

export function eyeView(desk: Desk) {
  const { bookTag, clock, coin, hasAccount, laterButtons, moment, money, o, practising, random, screen, some, store, toDeposit, tokenOf, toMenu, unread, words } = desk;
  /** Which step of a practice time could still hide, and how much of it. */
  const weeksOf = (practice: boolean, verdict?: Verdict) => (practice && verdict ? weeksFor(verdict, o.crowd?.marks) : undefined);

  const trailOf = (u: UserRecord, practice: boolean): readonly Step[] => (practice ? (u.practice?.trail ?? []) : hasAccount(u) ? pastOf(u) : []);
  /** What a stranger could make of that, or of a step that is only being thought of. */
  const judge = (u: UserRecord, practice: boolean, plan?: Circumstances['plan'], trail = trailOf(u, practice)) => assess(trail, clock(), { marks: o.crowd?.marks, practice, plan, have: haveOf(u) });

  /** The last trade with real money that can be looked up. */
  const lastRecord = (u: UserRecord): string | undefined => (o.lookUp && !practising(u) && hasAccount(u) ? lastTrade(pastOf(u))?.hash : undefined);

  function eye(u: UserRecord): Reply {
    const w = words(u);
    const e = w.eye;
    const practice = practising(u);
    const none = hasAccount(u) ? unread(u, practice, 'eye') : undefined;
    if (none) return none;
    const trail = trailOf(u, practice);
    const verdict = judge(u, practice, undefined, trail);
    // The newest ones, and in any case the last deposit and whatever the answer below speaks of.
    const open = trail.filter(inTheOpen);
    const spoken = new Set([open.findLast((s) => s.kind === 'in'), ...(verdict?.way ?? []).flatMap((l) => [l.later, l.earlier])]);
    const steps = open.filter((s, i) => i >= open.length - NEWEST || spoken.has(s)).reverse();
    const atAddress = practice ? 0 : Number(u.waitingTold ?? 0);
    const leg = (l?: Leg) => (l ? some(u, l) : '?');
    const line = (s: Step) => {
      const clue = verdict?.clues.get(s);
      const unsure = !practice && isUnsure(s);
      const what = s.kind === 'in' ? e.in(leg(s.got), unsure) : s.kind === 'out' ? e.out(leg(s.paid), unsure) : e.trade({ paid: leg(s.paid), got: leg(s.got) }, s.withFee === true);
      const more = [...(unsure ? [e.onlyIf[s.kind]] : []), ...(clue ? [e.clue(clue)] : [])];
      return e.line(moment(u, s.at), what + (more.length ? ` <i>(${more.join(', ')})</i>` : ''));
    };
    const list = [...(atAddress >= 0.01 ? [e.line(e.now, e.atAddress(atAddress))] : []), ...steps.map(line), ...(open.length > steps.length ? [e.left(open.length - steps.length)] : [])];
    const title = bookTag(u, practice) + e.title;
    if (!list.length) return { text: `${title}\n\n${e.nothing}`, buttons: [[toDeposit(u)], toMenu(u)] };

    // The answer first, then what it rests on.
    const phone = screen({ place: 'eye' });
    const answer = verdict && `<b>${e.verdict(verdict)}</b>\n${e.why(verdict)}${verdict.more ? ` ${e.more(verdict.more)}` : ''}\n${e.estimate}\n\n`;
    const weeks = verdict?.about === 'now' && verdict.level !== 'hard' ? weeksOf(practice, verdict) : undefined;
    const further: Button[] = [...(lastRecord(u) ? [{ text: w.b.search, data: press.search }] : []), ...(phone ? [{ text: w.b.eyeOnPhone, webApp: phone }] : [])];
    return {
      text: `${title}\n\n${answer ?? ''}<b>${practice ? e.couldFind : e.canFind}</b>${list.join('')}${e.hidden}${practice ? e.practice : ''}${verdict && verdict.level !== 'hard' ? `\n${e.better}` : ''}`,
      buttons: [
        ...(practice ? (weeks ? [[{ text: w.b.pass(weeks), data: press.weeksLater(), style: 'primary' as const }]] : []) : u.waitForCrowd ? [[{ text: w.b.stopWaiting, data: press.stopWaiting }]] : waitingHelps(u) ? [[{ text: w.b.waitCrowd, data: press.wait(), style: 'primary' as const }]] : []),
        ...(further.length ? [further] : []),
        toMenu(u),
      ],
    };
  }

  /** Of a practice in which nothing was traded yet: so many weeks until a trade would be hidden. */
  const weeksToGo = (u: UserRecord): number | undefined => weeksOf(true, judge(u, true));

  /**
   * Reads the last trade from a public node and searches it for the person's own address. Done only
   * when they ask for it: the node learns which trade was looked at. Nothing when no node answers.
   */
  async function search(u: UserRecord): Promise<{ hash: string; found: boolean } | undefined> {
    const hash = lastRecord(u);
    if (!hash) return undefined;
    const found = await within(12_000, o.lookUp!(hash, [u.account!.depositAddress]));
    return found === undefined ? undefined : { hash, found };
  }

  async function searched(u: UserRecord): Promise<Reply> {
    const w = words(u);
    const result = await search(u);
    return {
      text: result ? w.search.result(result.found) : w.search.silent,
      buttons: [
        [result ? { text: w.b.publicRecord, url: recordOf(result.hash) } : { text: w.b.again, data: press.search }],
        [{ text: w.b.back, data: press.eye }],
      ],
    };
  }

  /**
   * For the card of an order: how easily a stranger could tie it to this person, or at least to an
   * earlier step, and what would be better. `wait`: the same at another time, which with pretend money
   * is `weeks` away. `less`: not quite all of it. Nothing where there is nothing to hold it against.
   */
  function ahead(u: UserRecord, { side, symbol, sellAmount, expected, practice = false }: Order): { text: string; better?: Better; weeks?: number } | undefined {
    const [given, wanted] = side === 'buy' ? [CASH_SYMBOL, symbol] : [symbol, CASH_SYMBOL];
    // Whoever gives all there is has AnomaPay's fee taken off it, and that odd number is what stands in the record.
    const [asked, brings] = [Number(sellAmount), Number(expected)];
    const { cash, positions } = money(u, practice);
    const have = side === 'buy' ? cash : (positions.find((p) => p.symbol === symbol)?.amount ?? asked);
    const rest = have - PRACTICE_FEE * (side === 'buy' ? 1 : asked / brings);
    const [paid, got] = [{ symbol: given, amount: rest > 0 ? Math.min(asked, rest) : asked }, { symbol: wanted, amount: brings }];
    const verdict = judge(u, practice, { kind: 'trade', paid, got })!;
    if (!verdict.way.length && !verdict.twin) return undefined;
    const e = words(u).eye;
    const [head, why] = e.short(verdict);
    const better = betterThan(verdict);
    const weeks = weeksOf(practice, verdict);
    return {
      text: `\n\n👁️ ${practice ? `${e.unreal(verdict.since)} ` : ''}<b>${head}</b>${why && ` ${why}`}`,
      better: better === 'wait' && (practice ? !weeks : u.waitForCrowd) ? undefined : better,
      weeks,
    };
  }

  /**
   * Below what others see of a trade that is just done. "Trader: hidden" is only half of it where the time or an amount
   * give the person away all the same. The phone says that on its receipt, and the chat must not leave it out. This may
   * pop up on a locked phone, so it has no numbers: why that is so stands behind the button below it.
   */
  function allTheSame(u: UserRecord, practice: boolean, paid: number, got: number): string {
    const verdict = judge(u, practice);
    // About this very trade. Another one may have come in between.
    if (verdict?.about !== 'trade' || verdict.level === 'hard' || !verdict.way.length || verdict.asked.paid?.amount !== paid || verdict.asked.got?.amount !== got) return '';
    const e = words(u).eye;
    const [answer] = e.short(verdict);
    return `\n${practice ? `${e.unreal(verdict.since)} <b>${answer}</b>` : `<b>${e.but(answer)}</b>`}`;
  }

  /** Whoever is hidden better already, and still wants to wait, waits until they are hidden well. `putOff`: the order that is to come back then. */
  function waitForCrowd(u: UserRecord, putOff?: UserRecord['putOff']): Reply {
    const { b, waitCrowdSet } = words(u);
    const now = forNow(u, putOff);
    const waitLonger = shownTo(now) >= SOME || undefined;
    store.update(u.id, (x) => Object.assign(x, { waitForCrowd: true, waitLonger, putOff }));
    return { text: waitCrowdSet(sumOf(now), daysTo(u, now, waitLonger ? FEW : SOME), !!putOff), buttons: [[{ text: b.stopWaiting, data: press.stopWaiting }], toMenu(u)] };
  }

  function stopWaiting(u: UserRecord): Reply {
    const { b, notWaiting } = words(u);
    store.update(u.id, (x) => (x.waitForCrowd = x.waitLonger = x.putOff = undefined));
    return { text: notWaiting, buttons: [[{ text: b.eye, data: press.eye }, ...toMenu(u)]] };
  }

  /** How a trade would be hidden that is made right now: the one that was put off, if it is a purchase, or else one of a usual size. */
  const forNow = (u: UserRecord, { side, amount }: Partial<NonNullable<UserRecord['putOff']>> = u.putOff ?? {}): Verdict =>
    judge(u, false, { kind: 'trade', ...(side === 'buy' && amount && { paid: { symbol: CASH_SYMBOL, amount } }) })!;
  const sumOf = (v: Verdict): number => v.asked.paid!.amount;
  /** So many times others have shown since this person's money came in that they have as much there. */
  const shownTo = (v: Verdict): number => v.way[0]?.tie.others ?? 0;
  /** About how many days it takes until they have done so often enough. Nothing if nobody can say. */
  const daysTo = (u: UserRecord, v: Verdict, enough: number): number | undefined => daysUntil(v, o.crowd?.marks, pastOf(u), enough);
  /** Whether it would be hidden better later on. */
  function waitingHelps(u: UserRecord): boolean {
    const now = hasAccount(u) ? forNow(u) : undefined;
    return !!now?.way.length && now.level !== 'hard';
  }

  /** Who has heard that nobody can count the others, and since when that was so. */
  const heard = new Map<number, number>();
  store.whenLeaving((userId) => heard.delete(userId));

  /** For someone who asked to be told: have others shown often enough since their money came in that they have as much, and would a trade still be easy to connect with it? */
  function betterMoment(u: UserRecord): { reply: Reply; told: (x: UserData) => void } | undefined {
    if (!o.crowd?.marks) {
      // They hold back a trade because of this. So they are not left waiting for something that may never come.
      const since = o.crowd?.countedAt ?? clock();
      if (clock() - since < UNCOUNTED_MS || heard.get(u.id) === since) return undefined;
      return { reply: { text: words(u).noCount(moment(u, since)), buttons: [[{ text: words(u).b.stopWaiting, data: press.stopWaiting }], toMenu(u)], quiet: true }, told: () => void heard.set(u.id, since) };
    }
    const now = forNow(u);
    const others = now.way[0]?.tie.others;
    if (now.level === 'easy' || Number(others) < (u.waitLonger ? FEW : SOME)) {
      if (u.waitForCrowd !== true) store.update(u.id, (x) => (x.waitForCrowd = true));
      return undefined;
    }
    if (others === undefined) return undefined;
    if (u.waitForCrowd === true) store.update(u.id, (x) => (x.waitForCrowd = clock() + Math.floor(random() * LINGER_MS)));
    if (Number(u.waitForCrowd) > clock()) return undefined;
    const w = words(u);
    const well = now.level === 'hard';
    const off = u.putOff && tokenOf(u.putOff.symbol) ? u.putOff : undefined;
    return {
      reply: {
        text: w.goodMoment(sumOf(now), others, well, daysTo(u, now, FEW), off && `${esc(coinLabel(coin(u, off.symbol)))}, ${w.later(off)}`),
        buttons: [off ? laterButtons(u, off.symbol, off, false).map((x) => ({ ...x, text: w.b.putOff })) : [{ text: w.b.buy, data: press.buy() }, { text: w.b.eye, data: press.eye }], ...(well ? [] : [[{ text: w.b.waitMore, data: press.waitOn }]])],
        quiet: true,
      },
      told: (x) => (x.waitForCrowd = undefined),
    };
  }

  return { eye, weeksToGo, ahead, allTheSame, search, searched, waitForCrowd, stopWaiting, betterMoment };
}
