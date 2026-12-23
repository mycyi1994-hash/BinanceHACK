// The stranger's view: what the public record gives away about this person, and how easily it
// could be put together.
import { CASH_SYMBOL } from '../core/config.js';
import type { Crowd } from '../core/crowd.js';
import { amount, cash } from '../core/format.js';
import { GOOD_COMPANY } from '../core/hiding.js';
import type { Leg, PublicRecord } from '../core/outside.js';
import { type Step, type Verdict, assess, lastTrade } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { UserRecord } from './records.js';
import { type Reply, within } from './reply.js';
import { dateText } from './texts.js';
import { pastOf } from './under-way.js';

/** What the phone and the chat show in the stranger's view. */
export interface EyeData {
  practice: boolean;
  /** What stands in the open, newest first. A payment to another AnomaPay account does not. */
  steps: Step[];
  crowd?: Crowd;
  verdict?: Verdict;
  /** The last trade as a public node shows it, searched for the person's own address. */
  record?: PublicRecord & { hash: string };
}

export function eyeView(desk: Desk) {
  const { bookTag, clock, coin, hasAccount, lang, o, practising, screen, store, toMenu, words, zone } = desk;
  /** Public records already read, by transaction. They never change. */
  const records = new Map<string, PublicRecord>();

  /**
   * What the public record gives away about this person, and how easily it could be put together.
   * `counted`: with the number of all hidden records, which only the phone shows.
   */
  async function eyeData(userId: number, counted = true): Promise<EyeData> {
    const u = store.user(userId);
    const practice = practising(u);
    const trail = practice ? (u.practice?.trail ?? []) : hasAccount(u) ? pastOf(u) : [];
    const hash = practice ? undefined : lastTrade(trail)?.hash;
    const [crowd, verdict, record] = await Promise.all([
      counted ? within(7_000, o.crowd?.read()) : undefined,
      within(7_000, assess(trail, clock(), o.crowd ? (a, b) => o.crowd!.between(a, b) : undefined)),
      hash ? within(7_000, recordOf(hash, u)) : undefined,
    ]);
    // A slow counter must not cost the verdict: without the count, time and amount still tell something.
    return { practice, steps: trail.filter((s) => s.open !== false).reverse(), crowd, verdict: verdict ?? (await assess(trail, clock())), record: record && hash ? { ...record, hash } : undefined };
  }

  async function recordOf(hash: string, u: UserRecord): Promise<PublicRecord | undefined> {
    // The answer says whether this person's address stands in it, so it is kept for this address only.
    const mine = u.account?.depositAddress;
    if (!mine || !o.lookUp) return undefined;
    const key = `${hash} ${mine}`;
    const known = records.get(key);
    if (known) return known;
    const record = await o.lookUp(hash, [mine]);
    if (records.size > 1_000) records.clear();
    records.set(key, record);
    return record;
  }

  async function eye(u: UserRecord): Promise<Reply> {
    const w = words(u);
    const e = w.eye;
    const d = await eyeData(u.id, false);
    const leg = (l?: Leg) => (l ? `${l.symbol === CASH_SYMBOL ? cash(l.amount) : amount(l.amount)} ${coin(u, l.symbol).short}` : '?');
    const when = (at: number) => dateText(at, zone(u), lang(u));
    const line = (s: Step) => (s.kind === 'in' ? e.in(when(s.at), leg(s.got)) : s.kind === 'out' ? e.out(when(s.at), leg(s.paid)) : e.trade(when(s.at), { paid: leg(s.paid), got: leg(s.got) }));
    const steps = d.steps.slice(0, 6).map(line).join('');
    const verdict = d.verdict ? e.ask(d.verdict.about) + e.level[d.verdict.hiding.level] + e.why(d.verdict.hiding, d.verdict.about) + (d.verdict.hiding.level === 'hard' ? '' : e.better) : '';
    const phone = screen('?screen=eye');
    const waiting = !d.practice && d.verdict && d.verdict.hiding.level !== 'hard' && d.steps.some((s) => s.kind === 'in') && !u.waitForCrowd;
    return {
      text:
        bookTag(u, d.practice) + e.head +
        (steps ? (d.practice ? e.practice : e.canFind) + steps : e.nothing) +
        (d.record ? e.checked(d.record.mineFound) : '') +
        verdict + (d.verdict ? e.rule : ''),
      buttons: [
        ...(phone ? [[{ text: w.b.eyeOnPhone, webApp: phone }]] : []),
        ...(waiting ? [[{ text: w.b.waitCrowd, data: 'wait' }]] : []),
        ...(d.record ? [[{ text: w.b.publicRecord, url: `https://bscscan.com/tx/${d.record.hash}` }]] : []),
        toMenu(u),
      ],
    };
  }

  async function waitForCrowd(u: UserRecord): Promise<Reply> {
    store.update(u.id, (x) => (x.waitForCrowd = true));
    const crowd = await within(7_000, o.crowd?.read());
    return { text: words(u).waitCrowdSet(crowd?.day), buttons: [toMenu(u)] };
  }

  /** For someone who asked to be told: have enough others used AnomaPay since their money came in, and would a trade still be easy to connect with it? */
  async function betterMoment(u: UserRecord): Promise<{ reply: Reply; told: (x: UserRecord) => void } | undefined> {
    const hiding = o.crowd && (await within(7_000, assess(pastOf(u), clock(), (a, b) => o.crowd!.between(a, b), true)))?.hiding;
    if (!hiding?.others || hiding.others < GOOD_COMPANY || hiding.level === 'easy') return undefined;
    const w = words(u);
    return {
      reply: { text: w.goodMoment(hiding.others), buttons: [[{ text: w.b.buy, data: 'buy', style: 'primary' }, { text: w.b.eye, data: 'eye' }]] },
      told: (x) => (x.waitForCrowd = undefined),
    };
  }

  return { eyeData, eye, waitForCrowd, betterMoment };
}
