// The stranger's view: what the public record gives away about this person, and how easily it
// could be put together.
import { coinLabel } from '../core/coins.js';
import { knowing } from '../core/company.js';
import { type Leg, CASH_SYMBOL } from '../core/config.js';
import type { Mark } from '../core/crowd.js';
import { FEW, ROUND_AMOUNTS, SCALE, SOME } from '../core/hiding.js';
import { esc } from '../core/html.js';
import { recordOf } from '../core/places.js';
import { PRACTICE_FEE, toJoin } from '../core/practice.js';
import { saidOf } from '../core/shared-words.js';
import { type Circumstances, type Place, type Step, type Verdict, assess, betterThan, daysUntil, inTheOpen, isUnsure, lastTrade, nextOf, placesOf, reachOf } from '../core/trail.js';
import type { Desk } from './desk.js';
import { press } from './presses.js';
import { type Order, type UserData, type UserRecord, addressesOf } from './records.js';
import { type Button, type Reply, within } from './reply.js';
import { haveOf, pastOf } from './under-way.js';

/** So many of the newest steps are listed. */
const NEWEST = 5;
/** Others can watch the money there, too. So the bot waits up to this much longer before it calls a moment good, each time a different while. */
const LINGER_MS = 12 * 3600_000;
/** When nobody has been able to count them for so long, those who wait for a better moment are told so. */
const UNCOUNTED_MS = 86_400_000;
/** A browser may delete the key once nobody has tapped anything in the app for a week. After so long without a tap its person is reminded, and has two days left. */
export const TAP_MS = 5 * 86_400_000;

/** What is worth knowing about an order before the yes, and what would be better than it stands. */
export interface Ahead {
  text: string;
  /** Nearly all of it instead, or a purchase for this much. */
  less?: true | number;
  /** The same, once more others have put in as much. With pretend money they come at a press: `join`. */
  wait: boolean;
  join: boolean;
}

export function eyeView(desk: Desk) {
  const { bookTag, clock, coin, hasAccount, laterButtons, moment, money, o, practising, random, screen, some, store, toDeposit, tokenOf, toMenu, unread, words } = desk;

  const trailOf = (u: UserRecord, practice: boolean): readonly Step[] => (practice ? (u.practice?.trail ?? []) : hasAccount(u) ? pastOf(u) : []);
  /** What was counted, and what of it was this person. */
  const marksFor = (u: UserRecord, practice: boolean): Mark[] | undefined => o.crowd?.marks && knowing(o.crowd.marks, practice || !u.account ? [] : addressesOf(u.account));
  const around = (u: UserRecord, practice: boolean): Omit<Circumstances, 'plan'> => ({ marks: marksFor(u, practice), practice, guests: practice ? u.practice?.guests : undefined, have: haveOf(u) });
  /** What a stranger could make of that, or of a step that is only being thought of. */
  const judge = (u: UserRecord, practice: boolean, plan?: Circumstances['plan'], trail = trailOf(u, practice)) => assess(trail, clock(), { ...around(u, practice), plan });
  /** How well purchases of all kinds of sums would be hidden right now, up to all there is. */
  const places = (u: UserRecord, practice: boolean): Place[] => placesOf(trailOf(u, practice), clock(), around(u, practice), money(u, practice).cash);

  /** The last trade with real money that can be looked up. */
  const lastRecord = (u: UserRecord): string | undefined => (o.lookUp && !practising(u) && hasAccount(u) ? lastTrade(pastOf(u))?.hash : undefined);

  function eye(u: UserRecord): Reply {
    const w = words(u);
    const e = w.eye;
    const practice = practising(u);
    const none = unread(u, practice, 'eye');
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

    // The answer first, then what it rests on. Before anything is traded that is up to which sum somebody would be hidden.
    const phone = screen({ place: 'eye' });
    const now = verdict?.about === 'now' ? places(u, practice) : [];
    // Whoever sent it from an exchange is known to that exchange alone.
    const from = !practice && verdict && verdict.level !== 'hard' && verdict.way.some((l) => l.earlier.kind === 'in') ? e.from : '';
    const [head, ...why] = now.length ? [...e.upTo(reachOf(now)), e.sofar(now, verdict!), from] : verdict ? [e.done[verdict.about === 'payment' ? 'payment' : 'trade'][saidOf(verdict)], e.why(verdict), from, verdict.more ? e.more(verdict.more) : ''] : [];
    const answer = head && `<b>${head}</b>\n${why.filter(Boolean).join(' ')}\n${e.estimate}\n\n`;
    const join = practice && now.length ? sumToJoin(u) : undefined;
    const further: Button[] = [...(lastRecord(u) ? [{ text: w.b.search, data: press.search }] : []), ...(phone ? [{ text: w.b.eyeOnPhone, webApp: phone }] : [])];
    return {
      text: `${title}\n\n${answer || ''}<b>${practice ? e.couldFind : e.canFind}</b>${list.join('')}${e.hidden}${practice ? e.practice : ''}${verdict && verdict.level !== 'hard' ? `\n${e.better}` : ''}`,
      buttons: [
        ...(practice ? (join ? [[{ text: w.b.joins(join), data: press.othersJoin(), style: 'primary' as const }]] : []) : u.waitForCrowd ? [[{ text: w.b.stopWaiting, data: press.stopWaiting }]] : waitingHelps(u) ? [[{ text: w.b.waitCrowd, data: press.wait(), style: 'primary' as const }]] : []),
        ...(further.length ? [further] : []),
        toMenu(u),
      ],
    };
  }

  /** In practice, where no order says it: so much each of the others is to put in. It begins with a usual purchase, and the next time it is more. */
  function sumToJoin(u: UserRecord): number | undefined {
    const now = places(u, true);
    return nextOf(now, ROUND_AMOUNTS[1]) ?? nextOf(now);
  }

  /**
   * Reads the last trade from a public node and searches it for the person's own addresses. Done only
   * when they ask for it: the node learns which trade was looked at. Nothing when no node answers.
   */
  async function search(u: UserRecord): Promise<{ hash: string; found: boolean } | undefined> {
    const hash = lastRecord(u);
    if (!hash) return undefined;
    const found = await within(12_000, o.lookUp!(hash, addressesOf(u.account!)));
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
   * earlier step, and what would be better. Nothing where there is nothing to hold it against.
   */
  function ahead(u: UserRecord, { side, symbol, sellAmount, expected, practice = false }: Order): Ahead | undefined {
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
    const { less, wait = false } = betterThan(verdict, side === 'buy' ? places(u, practice) : []);
    return {
      text: `\n\n👁️ ${practice ? `${e.unreal(verdict)} ` : ''}<b>${head}</b>${why && ` ${why}`}`,
      less,
      wait: wait && !practice && !u.waitForCrowd,
      join: wait && practice && toJoin(verdict) !== undefined,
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
    return `\n${practice ? `${e.unreal(verdict)} <b>${answer}</b>` : `<b>${e.but(answer)}</b>`}`;
  }

  /**
   * Whoever is hidden better already, and still wants to wait, waits until they are hidden well. `sum`: for as much. Nobody has
   * named one: the next that is not hidden well yet. `putOff`: the order that is to come back then.
   */
  function waitForCrowd(u: UserRecord, sum = nextOf(places(u, false)) ?? SCALE[0], putOff?: UserRecord['putOff']): Reply {
    const { b, waitCrowdSet } = words(u);
    const now = forNow(u, sum);
    // Where nobody can say how many there are, only those count who are certain: when it is known, there may be no more of them.
    const waitLonger = (now.others ?? now.atLeast ?? 0) >= SOME || undefined;
    store.update(u.id, (x) => Object.assign(x, { waitForCrowd: true, waitSum: sum, waitLonger, putOff }));
    const days = daysTo(u, now, waitLonger ? FEW : SOME);
    return { text: waitCrowdSet(sum, days, !!putOff, u.tappedAt !== undefined && (days === undefined || days * 86_400_000 > TAP_MS)), buttons: [[{ text: b.stopWaiting, data: press.stopWaiting }], toMenu(u)] };
  }

  /** For how much somebody waits to be better hidden, and the order that is to come back then. */
  const waitsFor = (u: UserRecord) => (u.waitForCrowd ? { sum: u.waitSum ?? SCALE[0], order: u.putOff } : undefined);
  function stopWaiting(u: UserRecord): Reply {
    const { b, notWaiting } = words(u);
    store.update(u.id, (x) => (x.waitForCrowd = x.waitLonger = x.waitSum = x.putOff = undefined));
    return { text: notWaiting, buttons: [[{ text: b.eye, data: press.eye }, ...toMenu(u)]] };
  }

  /** How a trade of this worth would be hidden that is made right now: as much as they wait for. */
  const forNow = (u: UserRecord, sum: number = u.waitSum ?? SCALE[0]): Verdict => judge(u, false, { kind: 'trade', paid: { symbol: CASH_SYMBOL, amount: sum } })!;
  /** About how many days it takes until they have done so often enough. Nothing if nobody can say. */
  const daysTo = (u: UserRecord, v: Verdict, enough: number): number | undefined => daysUntil(v, marksFor(u, false), pastOf(u), enough);
  /** Whether there is a sum that would be hidden better later on. */
  const waitingHelps = (u: UserRecord): boolean => hasAccount(u) && nextOf(places(u, false)) !== undefined;

  /** Who has heard that nobody can count the others, and since when that was so. */
  const heard = new Map<number, number>();
  store.whenLeaving((userId) => heard.delete(userId));

  /** For someone who asked to be told: have others put in as much often enough since their money came in, and would a trade still be easy to connect with it? */
  function betterMoment(u: UserRecord): { reply: Reply; told: (x: UserData) => void } | undefined {
    const now = forNow(u);
    const others = o.crowd?.marks && now.others;
    if (others === undefined) {
      // They hold back a trade because of this. So they are not left waiting for something that may never come: that
      // somebody counts, or tells who has put something in since their money came in.
      const came = clock() - (now.since ?? 0) * 60_000;
      const since = Math.min(o.crowd?.countedAt ?? clock(), o.crowd?.untoldSince?.(came) ?? Infinity);
      if (clock() - since < UNCOUNTED_MS || heard.get(u.id) === since) return undefined;
      return { reply: { text: words(u).noCount(moment(u, since)), buttons: [[{ text: words(u).b.stopWaiting, data: press.stopWaiting }], toMenu(u)], quiet: true }, told: () => void heard.set(u.id, since) };
    }
    if (now.level === 'easy' || others < (u.waitLonger ? FEW : SOME)) {
      if (u.waitForCrowd !== true) store.update(u.id, (x) => (x.waitForCrowd = true));
      return undefined;
    }
    if (u.waitForCrowd === true) store.update(u.id, (x) => (x.waitForCrowd = clock() + Math.floor(random() * LINGER_MS)));
    if (Number(u.waitForCrowd) > clock()) return undefined;
    const w = words(u);
    // Where about as much came in, that stays a hint, however long somebody waits.
    const then = now.level === 'hard' ? 'well' : now.waited === 'hard' ? 'better' : 'hint';
    const off = u.putOff && tokenOf(u.putOff.symbol) ? u.putOff : undefined;
    return {
      reply: {
        text: w.goodMoment(now.asked.paid!.amount, others, then, daysTo(u, now, FEW), off && w.order(esc(coinLabel(coin(u, off.symbol))), off)),
        buttons: [off ? laterButtons(u, off.symbol, off, false).map((x) => ({ ...x, text: w.b.putOff })) : [{ text: w.b.buy, data: press.buy() }, { text: w.b.eye, data: press.eye }], ...(then === 'better' ? [[{ text: w.b.waitMore, data: press.waitOn }]] : [])],
        quiet: true,
      },
      told: (x) => (x.waitForCrowd = undefined),
    };
  }

  return { eye, sumToJoin, ahead, allTheSame, search, searched, waitForCrowd, waitsFor, stopWaiting, betterMoment };
}
