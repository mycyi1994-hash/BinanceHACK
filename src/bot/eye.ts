// The stranger's view: what the public record gives away about this person, and how easily it
// could be put together.
import { CASH_SYMBOL } from '../core/config.js';
import { crowdOf } from '../core/crowd.js';
import { GOOD_COMPANY } from '../core/hiding.js';
import type { Leg } from '../core/outside.js';
import { type Better, type Step, assess, betterThan, inTheOpen, lastTrade } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { Order, UserRecord } from './records.js';
import { type Reply, within } from './reply.js';
import { dateText } from './texts.js';
import { pastOf } from './under-way.js';

/** So many of the newest steps are listed. */
const NEWEST = 5;
/** A trade that is only being thought of. */
const TRADE = { kind: 'trade' } as const;
/** Others can count the hidden records, too. So the bot waits up to this much longer before it calls a moment good, each time a different while. */
const LINGER_MS = 12 * 3600_000;
/** When nobody has been able to count them for so long, those who wait for a better moment are told so. */
const UNCOUNTED_MS = 86_400_000;

export function eyeView(desk: Desk) {
  const { bookTag, clock, hasAccount, lang, o, practising, random, screen, some, store, toMenu, words, zone } = desk;

  /** The last trade with real money that can be looked up. */
  const lastRecord = (u: UserRecord): string | undefined => (o.lookUp && !practising(u) && hasAccount(u) ? lastTrade(pastOf(u))?.hash : undefined);

  function eye(u: UserRecord): Reply {
    const w = words(u);
    const e = w.eye;
    const practice = practising(u);
    const trail = practice ? (u.practice?.trail ?? []) : hasAccount(u) ? pastOf(u) : [];
    const verdict = assess(trail, clock(), { marks: o.crowd?.marks, practice });
    // The newest ones, and in any case the last deposit and whatever the answer below speaks of.
    const open = trail.filter(inTheOpen);
    const spoken = new Set([open.findLast((s) => s.kind === 'in'), ...(verdict?.way ?? []).flatMap((l) => [l.later, l.earlier])]);
    const steps = open.filter((s, i) => i >= open.length - NEWEST || spoken.has(s)).reverse();
    const atAddress = practice ? 0 : Number(u.waitingTold ?? 0);
    const leg = (l?: Leg) => (l ? some(u, l) : '?');
    const when = (at: number) => dateText(at, zone(u), lang(u));
    const line = (s: Step) => {
      const clue = verdict?.clues.get(s);
      return (s.kind === 'in' ? e.in(when(s.at), leg(s.got)) : s.kind === 'out' ? e.out(when(s.at), leg(s.paid)) : e.trade(when(s.at), { paid: leg(s.paid), got: leg(s.got) })) + (clue ? ` <i>(${e.clue(clue)})</i>` : '');
    };
    const list = [...(atAddress >= 0.01 ? [e.atAddress(atAddress)] : []), ...steps.map(line), ...(open.length > steps.length ? [e.left(open.length - steps.length)] : [])];
    const phone = screen('?screen=eye');
    return {
      text:
        bookTag(u, practice) + e.head +
        (list.length ? (practice ? e.practice : e.canFind) + list.join('') : e.nothing) +
        (verdict ? `\n\n<b>${e.ask[verdict.about]}</b>\n${e.level[verdict.level]} ${e.why(verdict)}${verdict.more ? ` ${e.more(verdict.more)}` : ''}${verdict.level === 'hard' ? '' : e.better}${e.rule}` : ''),
      buttons: [
        ...(phone ? [[{ text: w.b.eyeOnPhone, webApp: phone }]] : []),
        ...(!practice && !u.waitForCrowd && waitingHelps(u) ? [[{ text: w.b.waitCrowd, data: 'wait' }]] : []),
        ...(lastRecord(u) ? [[{ text: w.b.search, data: 'search' }]] : []),
        toMenu(u),
      ],
    };
  }

  /**
   * Reads the last trade from a public node and searches it for the person's own address. Done only
   * when they ask for it: the node learns which trade was looked at. Nothing when no node answers.
   */
  async function search(u: UserRecord): Promise<{ hash: string; found: boolean } | undefined> {
    const hash = lastRecord(u);
    const record = hash && (await within(12_000, o.lookUp!(hash, [u.account!.depositAddress])));
    return record ? { hash, found: record.mineFound } : undefined;
  }

  async function searched(u: UserRecord): Promise<Reply> {
    const w = words(u);
    const result = await search(u);
    return {
      text: w.search.head + (result ? w.search.result(result.found) : w.search.silent),
      buttons: [
        [result ? { text: w.b.publicRecord, url: `https://bscscan.com/tx/${result.hash}` } : { text: w.b.again, data: 'search' }],
        [{ text: w.b.back, data: 'eye' }],
      ],
    };
  }

  /**
   * For the card of an order: a warning when a stranger could easily tie it to this person, and
   * what would be better. `wait`: the same at another time. `less`: not quite all of it.
   */
  function ahead(u: UserRecord, { side, symbol, sellAmount, expected, practice = false }: Order): { text: string; better?: Better } | undefined {
    const [paid, got] = [Number(sellAmount), Number(expected)].map((n, i) => ({ symbol: (side === 'buy') === (i === 0) ? CASH_SYMBOL : symbol, amount: n }));
    const verdict = assess(practice ? (u.practice?.trail ?? []) : pastOf(u), clock(), { marks: o.crowd?.marks, practice, plan: { kind: 'trade', paid, got } })!;
    if (verdict.level !== 'easy') return undefined;
    const e = words(u).eye;
    const better = betterThan(verdict);
    return { text: `\n\n👁️ ${practice ? `${e.unreal} ` : ''}<b>${e.ahead.easy}</b> ${e.why(verdict)}`, better: better === 'wait' && (practice || u.waitForCrowd) ? undefined : better };
  }

  function waitForCrowd(u: UserRecord): Reply {
    store.update(u.id, (x) => (x.waitForCrowd = true));
    const marks = o.crowd?.marks;
    return { text: words(u).waitCrowdSet(marks && crowdOf(marks).day), buttons: [toMenu(u)] };
  }

  /** How a trade would be hidden that is made right now. */
  const forNow = (u: UserRecord) => assess(pastOf(u), clock(), { marks: o.crowd?.marks, plan: TRADE });
  /** Whether it would be hidden better later on. */
  function waitingHelps(u: UserRecord): boolean {
    const now = hasAccount(u) ? forNow(u) : undefined;
    return !!now?.way.length && now.level !== 'hard';
  }

  /** Who has heard that the hidden records cannot be counted, and since when that was so. */
  const heard = new Map<number, number>();
  store.whenLeaving((userId) => heard.delete(userId));

  /** For someone who asked to be told: have enough others used AnomaPay since their money came in, and would a trade still be easy to connect with it? */
  function betterMoment(u: UserRecord): { reply: Reply; told: (x: UserRecord) => void } | undefined {
    if (!o.crowd?.marks) {
      // They hold back a trade because of this. So they are not left waiting for something that may never come.
      const since = o.crowd?.countedAt ?? clock();
      if (clock() - since < UNCOUNTED_MS || heard.get(u.id) === since) return undefined;
      return { reply: { text: words(u).noCount(dateText(since, zone(u), lang(u))), buttons: [[{ text: words(u).b.eye, data: 'eye' }], toMenu(u)] }, told: () => void heard.set(u.id, since) };
    }
    const now = forNow(u);
    const others = now?.way[0]?.tie.others;
    if (now?.level === 'easy' || Number(others) < GOOD_COMPANY) {
      if (u.waitForCrowd !== true) store.update(u.id, (x) => (x.waitForCrowd = true));
      return undefined;
    }
    if (others === undefined) return undefined;
    if (u.waitForCrowd === true) store.update(u.id, (x) => (x.waitForCrowd = clock() + Math.floor(random() * LINGER_MS)));
    if (Number(u.waitForCrowd) > clock()) return undefined;
    const w = words(u);
    return {
      reply: { text: w.goodMoment(others), buttons: [[{ text: w.b.buy, data: 'buy', style: 'primary' }, { text: w.b.eye, data: 'eye' }]] },
      told: (x) => (x.waitForCrowd = undefined),
    };
  }

  return { eye, ahead, search, searched, waitForCrowd, betterMoment };
}
