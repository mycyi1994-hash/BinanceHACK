// The stranger's view: what the public record gives away about this person, and how easily it
// could be put together.
import { CASH_SYMBOL } from '../core/config.js';
import { crowdOf } from '../core/crowd.js';
import { amount, cash } from '../core/format.js';
import { GOOD_COMPANY } from '../core/hiding.js';
import type { Leg } from '../core/outside.js';
import { type Step, assess, lastTrade } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { UserRecord } from './records.js';
import { type Reply, within } from './reply.js';
import { dateText } from './texts.js';
import { pastOf } from './under-way.js';

export function eyeView(desk: Desk) {
  const { bookTag, clock, coin, hasAccount, lang, o, practising, screen, store, toMenu, words, zone } = desk;

  /** The last trade with real money that can be looked up. */
  const lastRecord = (u: UserRecord): string | undefined => (o.lookUp && !practising(u) && hasAccount(u) ? lastTrade(pastOf(u))?.hash : undefined);

  function eye(u: UserRecord): Reply {
    const w = words(u);
    const e = w.eye;
    const practice = practising(u);
    const trail = practice ? (u.practice?.trail ?? []) : hasAccount(u) ? pastOf(u) : [];
    // A payment to another AnomaPay account does not stand in the open.
    const steps = trail.filter((s) => s.open !== false).reverse();
    const verdict = assess(trail, clock(), { marks: o.crowd?.marks, practice });
    const leg = (l?: Leg) => (l ? `${l.symbol === CASH_SYMBOL ? cash(l.amount) : amount(l.amount)} ${coin(u, l.symbol).short}` : '?');
    const when = (at: number) => dateText(at, zone(u), lang(u));
    const line = (s: Step) => (s.kind === 'in' ? e.in(when(s.at), leg(s.got)) : s.kind === 'out' ? e.out(when(s.at), leg(s.paid)) : e.trade(when(s.at), { paid: leg(s.paid), got: leg(s.got) }));
    const phone = screen('?screen=eye');
    const waiting = !practice && verdict && verdict.hiding.level !== 'hard' && steps.some((s) => s.kind === 'in') && !u.waitForCrowd;
    return {
      text:
        bookTag(u, practice) + e.head +
        (steps.length ? (practice ? e.practice : e.canFind) + steps.slice(0, 6).map(line).join('') : e.nothing) +
        (verdict ? e.ask(verdict.about) + e.level[verdict.hiding.level] + e.why(verdict.hiding, verdict.about) + (verdict.hiding.level === 'hard' ? '' : e.better) + e.rule : ''),
      buttons: [
        ...(phone ? [[{ text: w.b.eyeOnPhone, webApp: phone }]] : []),
        ...(waiting ? [[{ text: w.b.waitCrowd, data: 'wait' }]] : []),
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

  function waitForCrowd(u: UserRecord): Reply {
    store.update(u.id, (x) => (x.waitForCrowd = true));
    const marks = o.crowd?.marks;
    return { text: words(u).waitCrowdSet(marks && crowdOf(marks).day), buttons: [toMenu(u)] };
  }

  /** For someone who asked to be told: have enough others used AnomaPay since their money came in, and would a trade still be easy to connect with it? */
  function betterMoment(u: UserRecord): { reply: Reply; told: (x: UserRecord) => void } | undefined {
    const hiding = assess(pastOf(u), clock(), { marks: o.crowd?.marks, forNow: true })?.hiding;
    if (!hiding?.others || hiding.others < GOOD_COMPANY || hiding.level === 'easy') return undefined;
    const w = words(u);
    return {
      reply: { text: w.goodMoment(hiding.others), buttons: [[{ text: w.b.buy, data: 'buy', style: 'primary' }, { text: w.b.eye, data: 'eye' }]] },
      told: (x) => (x.waitForCrowd = undefined),
    };
  }

  return { eye, search, searched, waitForCrowd, betterMoment };
}
