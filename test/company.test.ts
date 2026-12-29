// How many others could have done it: counted from how the money at AnomaPay's one address grew, and for
// a payment also from how it shrank. Never more than there were, and never from one's own steps.
import { describe, expect, it } from 'vitest';
import { FORESEEN, addedUp, company, daysFor, inFourWeeks, knowing } from '../src/core/company.js';
import type { Mark } from '../src/core/crowd.js';
import { FEW, SOME } from '../src/core/hiding.js';
import { saidOf } from '../src/core/shared-words.js';
import { type Circumstances, type Step, assess, betterThan, daysUntil, nextOf, placesOf, reachOf } from '../src/core/trail.js';
import { looksAt, withNames } from './counted.js';

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 26, 7);

/** What moves at that address: more than nothing comes in, less goes out. */
type Move = [at: number, sum: number];
/** The marks as the reader would have them before a node has told who it was, with all of that in them. Each move adds eight records. */
const untoldOf = (moves: Move[], lay = 10_000): Mark[] =>
  looksAt(T0, moves.map(([on]) => on)).map((at) => {
    const by = moves.filter(([on]) => on <= at);
    return { at, total: 11_000 + 8 * by.length, there: { USDT: by.reduce((n, [, sum]) => n + sum, lay) } };
  });
/** And after that, where nobody has done it twice. */
const marksOf = (moves: Move[], lay?: number): Mark[] => withNames(untoldOf(moves, lay));
const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const came = (ago: number, amount = 100): Step => ({ kind: 'in', at: T0 - ago, got: usdt(amount), open: true });
const bought = (ago: number, amount: number): Step => ({ kind: 'trade', at: T0 - ago, paid: usdt(amount), got: { symbol: 'PEPE', amount: 1_083_127 } });

describe('how many times others have put in as much', () => {
  /** One a day, at noon and a few minutes: somebody puts in 10, and every third day somebody takes 25 out at night. */
  const moves: Move[] = Array.from({ length: 30 }, (_, i): Move[] => [[T0 - i * DAY - 5 * HOUR - 7 * MIN, 10], ...(i % 3 ? [] : [[T0 - i * DAY - 17 * HOUR - 7 * MIN, -25] as Move])]).flat();
  const marks = marksOf(moves);

  it('counts who puts in at least that much, and nobody who puts in less, or has taken money out: that one has it there no longer', () => {
    const in_ = (days: number, amount: number) => company(marks, T0 - days * DAY, T0, usdt(amount), []);
    expect([in_(7, 1), in_(7, 10), in_(7, 11), in_(7, 25)]).toEqual([7, 7, 0, 0]);
    expect(in_(28, 10)).toBe(28);
    // Nearly as much counts, too.
    expect([in_(7, 10.3), in_(7, 10.4)]).toEqual([7, 0]);
  });

  it('counts for a payment also who has taken out as much, for it could be any of those. Of the two the larger number, for it may be the same people', () => {
    const moved = (days: number, amount: number) => company(marks, T0 - days * DAY, T0, usdt(amount), [], 'either');
    expect([moved(7, 1), moved(7, 10), moved(7, 11), moved(7, 25), moved(7, 26)]).toEqual([7, 7, 3, 3, 0]);
  });

  it('does not take dust for company, however often it comes', () => {
    // As one program does on BNB Chain, day after day: hundreds of hidden records, and never any money to speak of.
    const dusty = marksOf(Array.from({ length: 200 }, (_, i): Move => [T0 - (i + 0.4) * 3 * HOUR, 0.000001])).map((m, i) => ({ ...m, total: 11_000 + 7 * i }));
    expect(company(dusty, T0 - 21 * DAY, T0, usdt(1), [])).toBe(0);
    // Nor the fees that pile up there.
    const fees = marksOf(Array.from({ length: 200 }, (_, i): Move => [T0 - (i + 0.4) * 3 * HOUR, 0.05]));
    expect(company(fees, T0 - 21 * DAY, T0, usdt(0.01), [])).toBe(0);
  });

  it('knows nothing of a time too short to hold two marks, unless nobody did anything around it', () => {
    // Both between the two marks around one of them.
    const [from, to] = [T0 - 5 * HOUR - 7.2 * MIN, T0 - 5 * HOUR - 2 * MIN];
    expect([company(marks, from, to, usdt(10), []), company(marks, from, to, usdt(100), [])]).toEqual([undefined, 0]);
    // Nor of the time since the newest mark, of the time before the oldest, or of a coin that nobody has looked for.
    expect(company(marks, T0 + MIN, T0 + 9 * MIN, usdt(10), [])).toBeUndefined();
    expect(company(marks, T0 - 90 * DAY, T0 - 80 * DAY, usdt(10), [])).toBeUndefined();
    expect(company(marks, T0 - 7 * DAY, T0, { symbol: 'PEPE', amount: 1 }, [])).toBeUndefined();
    expect(company([], T0 - DAY, T0, usdt(10), [])).toBeUndefined();
    // What reaches beyond the newest mark is counted up to there.
    expect(company(marks, T0 - 7 * DAY, T0 + 9 * MIN, usdt(10), [])).toBe(7);
  });

  it('is sure of a part of a stretch only if nothing at all has happened in it: as much may have come and gone again', () => {
    const three = (total: number): Mark[] => [[4, 10, 500], [2, total, 500], [0, 30, 560]].map(([hours, n, there]) => ({ at: T0 - hours! * HOUR, total: n!, there: { USDT: there! } }));
    // The hour before and the hour after the second mark. In the later one somebody may have put 60 in.
    const [from, to] = [T0 - 3 * HOUR, T0 - HOUR];
    expect([company(three(10), from, to, usdt(10), []), company(three(18), from, to, usdt(10), [])]).toEqual([0, undefined]);
  });

  it('takes off what may have been oneself, and never adds anything for it', () => {
    // The money of the person is among all of it: they put 100 in six days ago and spent 10 on two days.
    const own = [came(6 * DAY + 3 * HOUR), bought(4 * DAY + HOUR, 10), bought(2 * DAY + HOUR, 10)];
    const all = marksOf([...moves, ...own.map((s): Move => [s.at, s.got!.symbol === 'USDT' ? s.got!.amount : -s.paid!.amount])]);
    expect(company(all, T0 - 6.5 * DAY, T0, usdt(10), own)).toBe(7);
    expect(company(all, T0 - 6.5 * DAY, T0, usdt(10), [])).toBe(8);
    expect([own, []].map((of) => company(all, T0 - 6.5 * DAY, T0, usdt(10), of, 'either'))).toEqual([7, 8]);
    // Steps that were written down at a wrong time make nobody appear who was not there.
    const quiet = marksOf([]);
    expect(company(quiet, T0 - 20 * DAY, T0, usdt(10), own)).toBe(0);
    // The list may have forgotten some of what one did oneself. Who has put money in is known of that time, too. But whether somebody else has taken some out, or moved a coin, nobody can tell.
    const forgotten = [{ ...came(20 * DAY), gone: 12 }, bought(3 * DAY, 10)];
    const only = (all: Mark[], leg = usdt(10), way?: 'either') => [[], forgotten].map((of) => company(all, T0 - 20 * DAY, T0, leg, of, way));
    expect([only(marks), only(marks, usdt(25), 'either')]).toEqual([[20, 20], [7, 1]]);
    expect(only(marks.map((m) => ({ ...m, there: { PEPE: m.there!.USDT } })), { symbol: 'PEPE', amount: 10 })).toEqual([20, 3]);
    // Of cash that came in that time, and of which no node has told, nobody knows whether it was somebody else.
    expect(only(marks.map((m) => (m.at < T0 - 4 * DAY ? { ...m, by: undefined } : m)))).toEqual([undefined, undefined]);
  });

  /** The marks where a node has told who put the money in as well. */
  const namedOf = (moves: Array<[...Move, who: string]>, lay?: number) =>
    marksOf(moves.map(([at, sum]): Move => [at, sum]), lay).map((m, i, all): Mark => {
      const paid = moves.filter(([on, sum]) => sum > 0 && i && on > all[i - 1]!.at && on <= m.at);
      return paid.length ? { ...m, by: paid.map(([, sum, who]): [string, number] => [who, sum]) } : m;
    });

  it('counts every address once, however often it puts something in', () => {
    const tenDays = (who: (i: number) => string) => {
      const marks = namedOf(Array.from({ length: 10 }, (_, i) => [T0 - i * DAY - 5 * HOUR, 10, who(i)]));
      return company(marks, T0 - 11 * DAY, T0, usdt(10), []);
    };
    // Until December 28, 2026 all three were ten, and somebody could turn everyone's warning off by putting a dollar in ten times.
    expect([tenDays(() => 'a'), tenDays((i) => `${i % 5}`), tenDays((i) => `${i}`)]).toEqual([1, 5, 10]);
  });

  /** So many people one day after the other, and before them so many deposits of which no node has told who it was. */
  const partly = (people: number, untold: number, coming = 10): Mark[] =>
    namedOf(Array.from({ length: people + untold }, (_, i) => [T0 - i * DAY - 5 * HOUR, coming, `${i}`])).map((m) => (m.at < T0 - people * DAY ? { ...m, by: undefined } : m));

  it('counts nobody of whom no node has told, and says nothing where that could change the answer: it may have been the same one each time', () => {
    const count = (people: number, untold: number) => company(partly(people, untold), T0 - 30 * DAY, T0, usdt(10), []);
    // One more is somebody instead of nobody, better than before instead of a few, or a crowd.
    expect([count(0, 1), count(2, 1), count(9, 1)]).toEqual([undefined, undefined, undefined]);
    // Ten times, and nobody knows who. For a day of round fourteen that was ten people, and so a crowd.
    expect([count(0, 10), count(3, 7), count(5, 20)]).toEqual([undefined, undefined, undefined]);
    // Where it changes nothing, those that are certain are told, and no more.
    expect([count(0, 0), count(1, 1), count(3, 6), count(10, 5), count(12, 0)]).toEqual([0, 1, 3, 10, 12]);
    // Less than was asked for is no matter at all.
    expect(company(partly(2, 9, 4), T0 - 30 * DAY, T0, usdt(10), [])).toBe(0);
  });

  it('is certain of who took money out and of who moved a coin, for of that nobody can tell more', () => {
    const paid = partly(2, 5).map((m, _, all): Mark => ({ ...m, there: { USDT: m.there!.USDT - 40 * Math.floor((m.at - all[0]!.at) / (3 * DAY)) } }));
    const moved = (way?: 'either') => company(paid, T0 - 30 * DAY, T0, usdt(10), [], way);
    expect([moved(), moved('either')]).toEqual([undefined, 10]);
    const coin = partly(0, 10).map(({ there, ...m }): Mark => ({ ...m, there: { PEPE: there!.USDT } }));
    expect(company(coin, T0 - 30 * DAY, T0, { symbol: 'PEPE', amount: 10 }, [])).toBe(10);
  });

  it('knows better what has come in where it knows who it was', () => {
    // Within the same minutes: two people put in 10 each, one 4 and 4 and 4, and somebody takes 9 out.
    const at = T0 - 2 * DAY - 3 * MIN;
    const all = namedOf([[at, 10, 'a'], [at + 1, 10, 'b'], [at + 2, 4, 'c'], [at + 3, 4, 'c'], [at + 4, 4, 'c'], [at + 5, -9, 'd']]);
    const count = (marks: Mark[], amount: number, own: Step[] = []) => company(marks, T0 - 3 * DAY, T0, usdt(amount), own);
    expect([count(all, 4), count(all, 10), count(all, 12)]).toEqual([3, 2, 0]);
    // Without names 23 has come, from anybody, and never 24.
    const plain = all.map((m) => ({ ...m, by: undefined }));
    expect([count(plain, 4), count(plain, 10), count(plain, 12), count(plain, 24)]).toEqual([undefined, undefined, undefined, 0]);
    // One of them may be oneself. That is not somebody else, and neither is anybody who put in less.
    const mine = came(2 * DAY + 3 * MIN, 10);
    expect([count(all, 4, [mine]), count(all, 10, [mine]), count(all, 10, [mine, mine])]).toEqual([2, 1, 0]);
    // A purchase of one's own takes nobody away.
    expect(count(namedOf([[at, 10, 'a'], [at + 1, -10, 'me']]), 10, [bought(2 * DAY + 3 * MIN, 10)])).toBe(1);
    // What the list has forgotten of the own steps takes nobody away: no money has come in among them.
    expect(count(all, 10, [{ ...came(9 * DAY), gone: 3 }])).toBe(2);
  });

  it('never takes for somebody else what came from an own address, whether or not the account shows it yet, or its list still does', () => {
    // The wallet writes them with small and large letters, the marks with small ones only.
    const [mine, older] = ['0xAbCdEf01' + '7'.repeat(32), '0x89aB' + '0'.repeat(36)];
    const [ME, BEFORE, OTHER] = ['abcdef01', '89ab0000', '0000aaaa'];
    const count = (marks: Mark[], own: Step[], addresses = [mine, older]) => [company(marks, T0 - 12 * DAY, T0, usdt(20), own), company(knowing(marks, addresses), T0 - 12 * DAY, T0, usdt(20), own)];
    // Within the minutes of the own second deposit somebody else has put in nearly as much, and once more later.
    const then = 3 * DAY - 3 * MIN;
    const close = namedOf([[T0 - 13 * DAY, 100, ME], [T0 - then, 100, ME], [T0 - then + MIN, 99, OTHER], [T0 - DAY, 50, OTHER]]);
    expect(count(close, [came(13 * DAY), came(then)])).toEqual([2, 1]);
    // Of the two payments it is known which was the own one. So the other counts, also where it stays the only one.
    expect(count(close.map((m) => (m.at > T0 - 2 * DAY ? { ...m, by: undefined, there: { USDT: 10_299 } } : m)), [came(13 * DAY), came(then)])).toEqual([1, 1]);
    // The marks may know of it sooner than the account, and longer than its list.
    const own = namedOf([[T0 - 13 * DAY, 100, BEFORE], [T0 - 5 * DAY, 60, BEFORE], [T0 - HOUR, 80, ME]]);
    expect([count(own, [came(13 * DAY)]), count(own, [{ ...came(13 * DAY), gone: 4 }])]).toEqual([[2, 0], [2, 0]]);
    // An own address that one does not know of is somebody. And what is handed in stays as it was: everybody gets the same list.
    expect([count(own, [], [mine]), own.flatMap((m) => m.by ?? []).map(([who]) => who)]).toEqual([[2, 1], [BEFORE, BEFORE, ME]]);
    // Who of that money no node has told, nobody is.
    const plain = own.map((m) => ({ ...m, by: undefined }));
    expect(knowing(plain, [mine])).toEqual(plain);
  });

  it('is never more than there were, whatever the moves, the marks and the own steps', () => {
    /** Small, repeatable chance. */
    let seed = 20_261_226;
    const chance = () => ((seed = (seed * 48_271) % 2_147_483_647) - 1) / 2_147_483_646;
    let [counted, alone, crowded] = [0, 0, 0];
    for (let round = 0; round < 1_200; round++) {
      const span = (0.2 + chance() * 20 * 24) * HOUR;
      const start = T0 - span - chance() * 9 * DAY;
      const amount = [1, 5, 10, 25, 50][Math.floor(chance() * 5)]!;
      const pace = chance() * 0.6;
      // As on the chain today: one at a time, some small, some large. Two within the same few minutes are too rare to matter.
      const others = Array.from({ length: Math.round((span / HOUR + 40) * pace) }, (): Move => [start - 20 * HOUR + chance() * (span + 40 * HOUR), (chance() < 0.4 ? 1 : -1) * [0.05, 1, 2, 5, 10, 25, 60][Math.floor(chance() * 7)]!]);
      // The own steps stand on the chain up to a minute and a half before the time the bot wrote down.
      const late = () => chance() * 90_000;
      const own: Array<{ on: number; step: Step }> = [
        { on: start, step: came(T0 - start - late()) },
        ...(chance() < 0.5 ? [{ on: start + span * chance(), step: bought(0, 20) }] : []),
        { on: start + span, step: bought(T0 - start - span - late(), amount) },
      ];
      for (const o of own) if (o.step.at === T0) o.step.at = o.on + late();
      const marks_ = marksOf([...others, ...own.map(({ on, step }): Move => [on, addedUp([step])('USDT')])], 1e6);
      const said = company(marks_, own[0]!.step.at, own.at(-1)!.step.at, usdt(amount), own.map((o) => o.step));
      if (said === undefined) continue;
      counted += 1;
      // Within a stretch several small ones may look like a large one. So those are taken together here, too.
      const within = others.filter(([on]) => on > start && on <= start + span + 90_000);
      const real = marks_.filter(({ at }, i) => i && within.filter(([on]) => on > marks_[i - 1]!.at && on <= at).reduce((n, [, sum]) => n + Math.abs(sum), 0) >= 0.97 * amount).length;
      expect(said, `round ${round}`).toBeLessThanOrEqual(real);
      alone += Number(said === 0);
      crowded += Number(said >= FEW);
      // And where a node has told who they were: never more than so many people, of whom some come again and again.
      const who = others.map((_, i) => `${Math.floor(i ** 0.8)}`);
      const named = namedOf([...others.map(([on, sum], i): [...Move, string] => [on, sum, who[i]!]), ...own.map(({ on, step }): [...Move, string] => [on, addedUp([step])('USDT'), 'me'])], 1e6);
      const people = new Set(others.flatMap(([on, sum], i) => (within.some(([w]) => w === on) && sum >= 0.97 * amount ? [who[i]] : [])));
      expect(company(named, own[0]!.step.at, own.at(-1)!.step.at, usdt(amount), own.map((o) => o.step)), `round ${round}`).toBeLessThanOrEqual(people.size);
    }
    expect(counted).toBeGreaterThan(800);
    expect(alone).toBeGreaterThan(50);
    expect(crowded).toBeGreaterThan(50);
  });
});

describe('what a stranger could make of it, by that count', () => {
  /** What others really did in a week of December 2026, as far as it was one USDT or more: nobody moved more than a few. */
  const week = marksOf([[T0 - 6 * DAY, -1], [T0 - 5 * DAY, -17], [T0 - 3 * DAY, 2], [T0 - 2.5 * DAY, -1.4], [T0 - 2.2 * DAY, 3], [T0 - DAY, 1], [T0 - 5 * HOUR, 1]].map(([at, sum]): Move => [at! + 7 * MIN, sum!]), 1_839);
  const said = (steps: Step[], o: Circumstances = {}) => {
    const v = assess(steps, T0, { marks: week, ...o })!;
    return [v.level, v.way[0]?.tie.clue, v.way[0]?.tie.others];
  };

  it('is easy where nobody else has put in as much, though a week has passed and hundreds of records were added', () => {
    // 112 records came in that week. Until December 26, 2026 that was called "hard to link to you".
    expect(said([came(7 * DAY), bought(0, 25)])).toEqual(['easy', 'alone', 0]);
  });

  it('is easier to hide the less it is', () => {
    expect([10, 2, 1].map((n) => said([came(7 * DAY), bought(0, n)]))).toEqual([['easy', 'alone', 0], ['possible', 'few', 2], ['possible', 'few', 4]]);
  });

  it('is easy where all others have left, however many they were. Until December 26, 2026 that was called "hard to link to you"', () => {
    // Twelve people who had been there before take 12 USDT out, one after the other. One sleeper stays, and nobody comes in.
    const leaving = marksOf(Array.from({ length: 12 }, (_, i): Move => [T0 - (i + 1) * 13 * HOUR - 7 * MIN, -12]), 160);
    expect(said([came(7 * DAY), bought(0, 10)], { marks: leaving })).toEqual(['easy', 'alone', 0]);
    // A payment of as much could be any of theirs.
    expect(said([came(7 * DAY), { kind: 'out', at: T0, paid: usdt(10), open: true }], { marks: leaving })).toEqual(['hard', 'crowd', 12]);
  });

  it('is hard only from ten on', () => {
    const times = (n: number) => marksOf(Array.from({ length: n }, (_, i): Move => [T0 - (i + 1) * 7 * HOUR - 7 * MIN, 10]));
    expect([1, FEW - 1, FEW].map((n) => said([came(7 * DAY), bought(0, 10)], { marks: times(n) }))).toEqual([['possible', 'few', 1], ['possible', 'few', 9], ['hard', 'crowd', 10]]);
  });

  it('is asked about the smallest trade there is where nobody has named an amount: if not even that is hidden, nothing is', () => {
    const asked = (steps: Step[], plan?: Circumstances['plan']) => assess(steps, T0, { marks: week, plan })!.asked.paid;
    expect([asked([came(7 * DAY)]), asked([came(7 * DAY)], { kind: 'trade' })]).toEqual([usdt(1), usdt(1)]);
    expect(asked([came(7 * DAY)], { kind: 'trade', paid: usdt(40) })).toEqual(usdt(40));
  });

  it('says up to which sum a trade is hidden right now, as far as there is cash, and which sum comes next', () => {
    // In three weeks 1 USDT twenty times, 5 USDT eleven times, and 25 USDT twice.
    const some = [[20, 1], [11, 5], [2, 25]].flatMap(([n, sum]) => Array.from({ length: n! }, (_, i): Move => [T0 - (i + 1) * (18 * DAY / n!) + sum! * 9 * MIN, sum!]));
    const places = (steps: Step[], cash: number, o: Omit<Circumstances, 'plan'> = {}) => placesOf(steps, T0, { marks: marksOf(some), ...o }, cash);
    const now = places([came(20 * DAY)], 60);
    expect(now.map((p) => [p.amount, p.level, p.others])).toEqual([[1, 'hard', 33], [2, 'hard', 13], [5, 'hard', 13], [10, 'possible', 2], [25, 'possible', 2], [50, 'easy', 0]]);
    expect([reachOf(now), nextOf(now), nextOf(now, 25)]).toEqual([{ hard: 5, possible: 25, all: false }, 10, 25]);
    // With less cash the question goes less far. Where nothing larger was asked about, nothing is said of it.
    const less = places([came(20 * DAY)], 30);
    expect([less.length, reachOf(less)]).toEqual([5, { hard: 5, possible: 25, all: true }]);
    expect(places([came(20 * DAY)], 0.4).map((p) => p.amount)).toEqual([1]);
    // Minutes after the money came in nothing is hidden yet, whoever else was there. And where no money is known to have come in, there is no answer.
    expect(reachOf(places([came(10 * MIN)], 60))).toEqual({ hard: 0, possible: 0, all: false });
    expect([places([], 60), reachOf([]), nextOf([])]).toEqual([[], { hard: 0, possible: 0, all: false }, undefined]);
  });

  it('offers for a purchase the largest sum below it that is hidden right now, and to wait where that helps', () => {
    const marks = marksOf(Array.from({ length: 12 }, (_, i): Move => [T0 - (i + 1) * 30 * HOUR, 5.1]));
    const better = (steps: Step[], plan: NonNullable<Circumstances['plan']>) => betterThan(assess(steps, T0, { marks, plan })!, placesOf(steps, T0, { marks }, plan.paid!.symbol === 'USDT' ? plan.paid!.amount : 0));
    const buying = (n: number) => ({ kind: 'trade' as const, paid: usdt(n) });
    expect([10, 40, 5].map((n) => better([came(20 * DAY)], buying(n)))).toEqual([{ less: 5, wait: true }, { less: 5, wait: true }, { less: undefined, wait: false }]);
    // Nothing is hidden yet: then there is only waiting.
    expect(better([came(MIN)], buying(10))).toEqual({ less: undefined, wait: true });
    // All that came in is found again by its number, however long one waits. A payment or a sale is not made smaller by this.
    expect(better([came(20 * DAY, 13.37)], buying(13.37))).toEqual({ less: 5 });
    expect(better([came(MIN, 13.37)], buying(13.37))).toEqual({ less: true });
    expect(better([came(20 * DAY)], { kind: 'out', paid: usdt(10) }).less).toBeUndefined();
  });

  it('is careful where nobody could count', () => {
    expect([5, 7].map((h) => said([came(h * HOUR)], { marks: undefined }))).toEqual([['easy', 'soon', undefined], ['possible', 'few', undefined]]);
  });

  it('never takes for hidden what only money without a name hides: whoever that was may have come twelve times', () => {
    const twelve = untoldOf(Array.from({ length: 12 }, (_, i): Move => [T0 - (i + 1) * 7 * HOUR - 7 * MIN, 10]));
    const verdict = (marks: Mark[], amount: number) => assess([came(7 * DAY), bought(0, amount)], T0, { marks })!;
    expect([verdict(withNames(twelve), 10), verdict(twelve, 10), verdict(twelve, 11)].map((v) => [v.level, v.others, saidOf(v)])).toEqual([['hard', 12, 'hard'], ['possible', undefined, 'maybe'], ['easy', 0, 'easy']]);
    // Nor is anybody told then that some sum would be hidden, or when.
    const places = placesOf([came(7 * DAY)], T0, { marks: twelve }, 100);
    expect([reachOf(places), daysUntil(verdict(twelve, 10), twelve, [])]).toEqual([{ hard: 0, possible: 0, all: false, uncounted: true }, undefined]);
    // What is known of some sums is told: twelve have put in 1, four of them 2. Two times 5 have come of which nobody knows.
    const some = [...Array.from({ length: 12 }, (_, i): Move => [T0 - (i + 1) * 13 * HOUR, i % 3 ? 1 : 2]), ...[20, 40].map((h): Move => [T0 - h * HOUR, 5])].sort(([a], [b]) => a - b);
    const partly = marksOf(some).map((m) => (m.by?.some(([, sum]) => sum === 5) ? { ...m, by: undefined } : m));
    const [open, known] = [partly, marksOf(some)].map((marks) => placesOf([came(7 * DAY)], T0, { marks }, 10));
    expect(open!.map((p) => [p.amount, p.level, p.others])).toEqual([[1, 'hard', 12], [2, 'possible', 4], [5, 'possible', undefined], [10, 'easy', 0]]);
    expect([open!, known!].map(reachOf)).toEqual([{ hard: 1, possible: 2, all: false, uncounted: true }, { hard: 1, possible: 5, all: false }]);
  });

  it('counts for pretend money what others really did, and takes nothing off for it', () => {
    const steps = [came(7 * DAY), bought(4 * DAY, 1), bought(0, 1)];
    expect([said(steps), said(steps, { practice: true })].map(([, , n]) => n)).toEqual([4, 4]);
  });
});

describe('how long it takes', () => {
  const steady = (hours: number, sum: number) => marksOf(Array.from({ length: Math.floor((40 * 24) / hours) }, (_, i): Move => [T0 - (i + 0.6) * hours * HOUR, sum]));

  it('goes by the pace of the last four weeks, and by the amount', () => {
    const marks = steady(24, 10);
    expect(daysFor(FEW, marks, usdt(10), [])).toBeCloseTo(10, 0);
    expect(daysFor(FEW, marks, usdt(1), [])).toBeCloseTo(10, 0);
    // Nobody puts in more than ten, so waiting is without end for that.
    expect(daysFor(FEW, marks, usdt(20), [])).toBe(Infinity);
    expect(daysFor(FEW, steady(48, 10), usdt(10), [])).toBeCloseTo(20, 0);
    expect([daysFor(0, marks, usdt(10), []), daysFor(-3, marks, usdt(20), [])]).toEqual([0, 0]);
    expect([daysFor(FEW, [], usdt(10), []), daysFor(FEW, marks, { symbol: 'PEPE', amount: 1 }, [])]).toEqual([undefined, undefined]);
  });

  it('is as long as the last ones took, or as four weeks at that pace say, whichever is longer', () => {
    const daysAgo = (...days: number[]) => daysFor(FEW, marksOf(days.map((d): Move => [T0 - d * DAY, 10])), usdt(10), []);
    // A busy time three weeks ago, and next to nothing since: the pace alone would say 20.
    expect(daysAgo(2, 9, ...Array.from({ length: 12 }, (_, i) => 19 + i / 2))).toBeCloseTo(22.5, 1);
    // All of them in the last two days, as nobody has done it before.
    expect(daysAgo(...Array.from({ length: 10 }, (_, i) => 0.2 + i / 5))).toBeCloseTo(28, 1);
    // One too few in all this time.
    expect(daysAgo(...Array.from({ length: FEW - 1 }, (_, i) => 1 + i))).toBe(Infinity);
  });

  it('is never told too short because of money without a name, and not at all where it hangs on that', () => {
    /** One a day, and of so many, the newest first, it is known who it was. */
    const known = (days: number, which: (i: number) => boolean) => {
      const marks = marksOf(Array.from({ length: days }, (_, i): Move => [T0 - i * DAY - 5 * HOUR, 10]));
      return daysFor(FEW, marks.map((m) => (m.by && !which(Math.floor((T0 - m.at) / DAY)) ? { ...m, by: undefined } : m)), usdt(10), []);
    };
    // Of every fifth one nobody knows. So it is said to take a little longer.
    expect([known(34, () => true), known(34, (i) => i % 5 > 0)].map((d) => Math.round(d!))).toEqual([10, 13]);
    // Of every second one: it may take as long or half as long, and nobody can say which.
    expect(known(34, (i) => i % 2 === 0)).toBeUndefined();
    // Of nine it is known. With the others it would be about ten days, and without them there is no end to it.
    expect([known(34, (i) => i < 9), known(34, () => false)]).toEqual([undefined, undefined]);
    // Nine in all: whoever they were, that is too few.
    expect(known(9, (i) => i < 5)).toBe(Infinity);
  });

  it('is told only where time is what helps, and nobody has counted enough yet', () => {
    const marks = steady(24, 10);
    const days = (steps: Step[], o: Circumstances = {}) => daysUntil(assess(steps, T0, { marks, ...o })!, marks, steps);
    expect(days([came(3 * DAY)])).toBeCloseTo(7, 0);
    expect(daysUntil(assess([came(10 * MIN)], T0, { marks })!, marks, [came(10 * MIN)], SOME)).toBeCloseTo(3, 0);
    // The same odd number would stand in both. Or it is a sale, and the purchase that it leads back to was easy to guess long ago: no waiting changes that.
    expect(days([came(3 * DAY, 13.37)], { plan: { kind: 'trade', paid: usdt(13.37) } })).toBeUndefined();
    const sale = { plan: { kind: 'trade', paid: { symbol: 'PEPE', amount: 1_083_127 }, got: usdt(9) } } as const;
    expect(days([came(3 * DAY), bought(2 * DAY, 10)], sale)).toBeUndefined();
    // What was bought once it was hidden is hidden when it is sold, too. Then there is nothing to wait for.
    const [hidden] = [[came(30 * DAY), bought(10 * MIN, 10)]];
    expect([assess(hidden, T0, { marks, ...sale })!.level, days(hidden, sale)]).toEqual(['hard', undefined]);
    expect(daysUntil(assess([came(3 * DAY)], T0)!, undefined, [])).toBeUndefined();
  });

  it('is told where it makes no great difference whether those have come already of whom no node has told yet', () => {
    /** One a day for five weeks. Then money comes in, and since then so many of whom it is known who they were, and so many of whom it is not. */
    const since = (hours: number, known: number, untold: number, every = DAY) => {
      const past = [came(hours * HOUR)];
      const at = past[0]!.at;
      const others = Array.from({ length: known + untold }, (_, i): Move => [at + ((i + 1) * hours * HOUR) / (known + untold + 1), 10]);
      const before = Array.from({ length: Math.ceil((34 * DAY) / every) }, (_, i): Move => [at - (i + 0.6) * every, 10]);
      const marks = withNames(untoldOf([...before, [at, 100], ...others]), past).map((m) => (m.at >= (others[known]?.[0] ?? Infinity) ? { ...m, by: undefined } : m));
      const v = assess(past, T0, { marks })!;
      const days = daysUntil(v, marks, past);
      return [saidOf(v), days && Math.round(days)];
    };
    expect([since(3, 0, 0), since(3, 2, 0), since(8, 6, 0)]).toEqual([['easy', 10], ['possible', 7], ['possible', 3]]);
    // Three hours ago money came in, and somebody has put something in since. Were they twelve, it would be hidden by now. But one more or less is all the same.
    expect([since(3, 0, 12), since(3, 0, 1), since(3, 2, 1)]).toEqual([['easy', undefined], ['easy', 10], ['easy', 7]]);
    expect([since(8, 6, 3), since(8, 5, 1)]).toEqual([['possible', undefined], ['possible', 4]]);
    // Where only one comes in four days it takes more than a month, and with the one of whom nobody knows perhaps 31 days. A little fewer still, and it is more than a month in any case.
    expect([since(3, 0, 0, 4 * DAY), since(3, 0, 1, 4 * DAY), since(3, 0, 1, 4.4 * DAY)]).toEqual([['easy', Infinity], ['easy', undefined], ['easy', Infinity]]);
    // Money came in ten minutes ago, and so did somebody else's, both between the same two looks at the chain. Whose came first nobody can say, and that is all the same, too.
    const both = marksOf([...Array.from({ length: 34 }, (_, i): Move => [T0 - (i + 0.6) * DAY, 10]), [T0 - 10 * MIN, 100], [T0 - 9 * MIN, 10]]).filter((m) => m.at === T0 || T0 - m.at > 20 * MIN);
    expect(daysUntil(assess([came(10 * MIN)], T0, { marks: both })!, both, [came(10 * MIN)])).toBeCloseTo(10, 0);
  });

  it('goes by how many have come already, also where it is something else that gives the trade away now', () => {
    // Every day somebody puts in 200, and somebody takes 200 out. So all others together never have more than 1,200: no more than six of them could have given 200.
    const own: Move = [T0 - 3 * DAY, 1_000];
    const marks = marksOf([own, ...Array.from({ length: 34 }, (_, i): Move[] => [[T0 - (i + 0.3) * DAY, 200], [T0 - (i + 0.8) * DAY, -200]]).flat()], 1_000);
    const past = [came(3 * DAY, 1_000)];
    const v = assess(past, T0, { marks, plan: { kind: 'trade', paid: usdt(200) } })!;
    expect([v.way[0]!.tie.clue, v.way[0]!.tie.others, v.others, v.waited]).toEqual(['most', undefined, 3, 'hard']);
    expect(daysUntil(v, marks, past)).toBeCloseTo(7, 0);
    // One a day puts in 10, and nobody 50. What is bought minutes after somebody has spent so much belongs to that. In half an hour it is one of many, for twelve have come since the money did.
    const daily = steady(24, 10);
    const spent = [came(12 * DAY), bought(5 * MIN, 50)];
    const next = assess(spent, T0, { marks: daily, plan: { kind: 'trade', paid: usdt(10), got: { symbol: 'CAKE', amount: 4 } } })!;
    expect([next.level, next.way.map((l) => l.tie.clue), next.others, daysUntil(next, daily, spent)]).toEqual(['easy', ['soon', 'alone'], 12, 0]);
    // Money that leaves has to be one of many since the last trade, however many there were before that.
    const early = [came(20 * DAY), bought(3 * DAY, 50)];
    const pays = assess(early, T0, { marks: daily, plan: { kind: 'out', paid: usdt(10) } })!;
    expect([pays.level, pays.way.map((l) => l.tie.clue), pays.others, pays.waited]).toEqual(['possible', ['few', 'alone'], 20, 'hard']);
    expect(daysUntil(pays, daily, early)).toBeCloseTo(7, 0);
  });

  it('is never foretold for longer than the marks go back', () => {
    expect(FORESEEN * DAY).toBeLessThanOrEqual(T0 - marksOf([])[0]!.at + DAY);
  });
});

describe('how many people have put in how much in four weeks', () => {
  /** Thirty a day apart: every third one puts in 10, the others 1. Of some of them no node has told, the newest first. */
  const marks = (untold: number) => {
    const all = marksOf(Array.from({ length: 30 }, (_, i): Move => [T0 - i * 0.9 * DAY - 5 * HOUR, i % 3 ? 1 : 10]));
    const open = all.filter((m) => m.by).slice(-untold || Infinity);
    return all.map((m) => (open.includes(m) ? { ...m, by: undefined } : m));
  };

  it('is told once nearly all of them are known, and until then not at all: the numbers would be too small', () => {
    const told = (untold: number) => inFourWeeks(marks(untold), [1, 2, 10, 11], []);
    expect([told(0), told(2)]).toEqual([[30, 10, 10, 0], undefined]);
    expect(inFourWeeks(marks(3), [1, 11], [])).toEqual([27, 0]);
    expect(inFourWeeks(marks(4), [1, 11], [])).toBeUndefined();
    expect(inFourWeeks([], [1], [])).toBeUndefined();
  });

  it('leaves out what is one’s own, and whoever came before', () => {
    const own = [came(5 * HOUR, 10)];
    expect(inFourWeeks(marks(0), [1, 10], own)).toEqual([29, 9]);
    const before = marksOf(Array.from({ length: 5 }, (_, i): Move => [T0 - (30 + i) * DAY, 10]));
    expect(inFourWeeks(before, [1, 10], [])).toEqual([0, 0]);
  });
});

describe('somebody who has traded a thousand times', () => {
  it('waits no longer than anybody else to hear how well they are hidden', () => {
    const now = Date.UTC(2026, 11, 22, 3);
    const past = Array.from({ length: 1000 }, (_, i): Step => {
      const step = { at: now - (1000 - i) * 7 * 3600_000, hash: `0x${i}` };
      const [paid, got] = [{ symbol: 'USDT', amount: 5 + (i % 7) }, { symbol: i % 2 ? 'PEPE' : 'WBNB', amount: 1000 + i }];
      return i % 5 ? { kind: 'trade', withFee: true, paid, got, ...step } : { kind: 'in', got: { symbol: 'USDT', amount: 20 + i }, ...step };
    });
    const marks = looksAt(now, past.slice(-200).map((s) => s.at!)).map((at, i): Mark => ({ at, total: 11_000 + i, there: { USDT: 2000 + i, PEPE: 1e9, WBNB: 3 } }));
    // It takes about ten milliseconds, and the app reckons with it at every press of a digit. A thousand of them would be felt; the machines that run this may be slow, but not so slow.
    const began = performance.now();
    const verdict = assess(past, now, { marks, plan: { kind: 'trade', paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1e6 } } });
    const sums = placesOf(past, now, { marks }, 500);
    expect(performance.now() - began).toBeLessThan(1000);
    expect([verdict?.level, sums.length]).toEqual([expect.stringMatching(/easy|possible|hard/), 7]);
  });
});
