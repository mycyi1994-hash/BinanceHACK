// How many others could have done it: counted from how the money at AnomaPay's one address grew and
// shrank, never more than there were, and never from one's own steps.
import { describe, expect, it } from 'vitest';
import { FORESEEN, addedUp, company, daysFor } from '../src/core/company.js';
import type { Mark } from '../src/core/crowd.js';
import { FEW, SOME } from '../src/core/hiding.js';
import { weeksFor } from '../src/core/practice.js';
import { type Circumstances, type Step, assess, daysUntil } from '../src/core/trail.js';
import { looksAt } from './counted.js';

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 26, 7);

/** What moves at that address: more than nothing comes in, less goes out. */
type Move = [at: number, sum: number];
/** The marks as the reader would have them, with all of that in them. Each move adds eight records. */
const marksOf = (moves: Move[], lay = 10_000): Mark[] =>
  looksAt(T0, moves.map(([on]) => on)).map((at) => {
    const by = moves.filter(([on]) => on <= at);
    return { at, total: 11_000 + 8 * by.length, there: { USDT: by.reduce((n, [, sum]) => n + sum, lay) } };
  });
const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const came = (ago: number, amount = 100): Step => ({ kind: 'in', at: T0 - ago, got: usdt(amount), open: true });
const bought = (ago: number, amount: number): Step => ({ kind: 'trade', at: T0 - ago, paid: usdt(amount), got: { symbol: 'PEPE', amount: 1_083_127 } });

describe('how many times others have shown that they have as much', () => {
  /** One a day, at noon and a few minutes: somebody spends 10, and every third day somebody puts 25 in at night. */
  const moves: Move[] = Array.from({ length: 30 }, (_, i): Move[] => [[T0 - i * DAY - 5 * HOUR - 7 * MIN, -10], ...(i % 3 ? [] : [[T0 - i * DAY - 17 * HOUR - 7 * MIN, 25] as Move])]).flat();
  const marks = marksOf(moves);

  it('counts who puts in or spends at least that much, the larger of the two, and nobody who moves less', () => {
    const in_ = (days: number, amount: number) => company(marks, T0 - days * DAY, T0, usdt(amount), []);
    expect([in_(7, 1), in_(7, 10), in_(7, 25), in_(7, 26)]).toEqual([7, 7, 3, 0]);
    expect(in_(28, 10)).toBe(28);
    // AnomaPay's fee stays there: who spends 10 makes it shrink by a little less.
    expect([in_(7, 10.3), in_(7, 10.4)]).toEqual([7, 3]);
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

  it('takes off what may have been oneself, and never adds anything for it', () => {
    // The money of the person is among all of it: they put 100 in six days ago and spent 10 on two days.
    const own = [came(6 * DAY + 3 * HOUR), bought(4 * DAY + HOUR, 10), bought(2 * DAY + HOUR, 10)];
    const all = marksOf([...moves, ...own.map((s): Move => [s.at, s.got!.symbol === 'USDT' ? s.got!.amount : -s.paid!.amount])]);
    expect(company(all, T0 - 6.5 * DAY, T0, usdt(10), own)).toBe(7);
    expect(company(all, T0 - 6.5 * DAY, T0, usdt(10), [])).toBe(9);
    // Steps that were written down at a wrong time make nobody appear who was not there.
    const quiet = marksOf([]);
    expect(company(quiet, T0 - 20 * DAY, T0, usdt(10), own)).toBe(0);
    // And where the list has forgotten what one did oneself, nothing is counted at all.
    const forgotten = [{ ...came(20 * DAY), gone: 12 }, bought(3 * DAY, 10)];
    expect(company(marks, T0 - 20 * DAY, T0, usdt(10), forgotten)).toBe(3);
  });

  it('is never more than there were, whatever the moves, the marks and the own steps', () => {
    /** Small, repeatable chance. */
    let seed = 20_261_226;
    const chance = () => ((seed = (seed * 48_271) % 2_147_483_647) - 1) / 2_147_483_646;
    let [counted, alone, crowded] = [0, 0, 0];
    for (let round = 0; round < 3_000; round++) {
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
    }
    expect(counted).toBeGreaterThan(2_000);
    expect(alone).toBeGreaterThan(100);
    expect(crowded).toBeGreaterThan(100);
  });
});

describe('what a stranger could make of it, by that count', () => {
  /** What others really did in a week of December 2026, as far as it was one USDT or more: nobody moved more than a few. */
  const week = marksOf([[T0 - 6 * DAY, -1], [T0 - 5 * DAY, -17], [T0 - 3 * DAY, 2], [T0 - 2.5 * DAY, -1.4], [T0 - 2.2 * DAY, 3], [T0 - DAY, 1], [T0 - 5 * HOUR, 1]].map(([at, sum]): Move => [at! + 7 * MIN, sum!]), 1_839);
  const said = (steps: Step[], o: Circumstances = {}) => {
    const v = assess(steps, T0, { marks: week, ...o })!;
    return [v.level, v.way[0]?.tie.clue, v.way[0]?.tie.others];
  };

  it('is easy where nobody else has shown that they have as much, though a week has passed and hundreds of records were added', () => {
    // 112 records came in that week. Until December 26, 2026 that was called "hard to link to you".
    expect(said([came(7 * DAY), bought(0, 25)])).toEqual(['easy', 'alone', 0]);
  });

  it('is easier to hide the less it is', () => {
    expect([25, 10, 1].map((n) => said([came(7 * DAY), bought(0, n)]))).toEqual([['easy', 'alone', 0], ['possible', 'few', 1], ['possible', 'few', 4]]);
  });

  it('is hard only from ten on', () => {
    const times = (n: number) => marksOf(Array.from({ length: n }, (_, i): Move => [T0 - (i + 1) * 7 * HOUR - 7 * MIN, -10]));
    expect([1, FEW - 1, FEW].map((n) => said([came(7 * DAY), bought(0, 10)], { marks: times(n) }))).toEqual([['possible', 'few', 1], ['possible', 'few', 9], ['hard', 'crowd', 10]]);
  });

  it('takes ten USDT for a trade that has no amount yet, or nearly all where there is less', () => {
    const asked = (steps: Step[], plan?: Circumstances['plan']) => assess(steps, T0, { marks: week, plan })!.asked.paid;
    expect(asked([came(7 * DAY)])).toEqual(usdt(10));
    expect(asked([came(7 * DAY, 100)], { kind: 'trade' })).toEqual(usdt(10));
    expect(asked([came(7 * DAY, 6)])).toEqual(usdt(5.5));
    expect(asked([came(7 * DAY)], { kind: 'trade', paid: usdt(40) })).toEqual(usdt(40));
    // With nothing there the question is still about a usual one.
    expect(asked([came(7 * DAY, 20), bought(DAY, 20)], { kind: 'trade' })).toEqual(usdt(10));
  });

  it('is careful where nobody could count', () => {
    expect([5, 7].map((h) => said([came(h * HOUR)], { marks: undefined }))).toEqual([['easy', 'soon', undefined], ['possible', 'few', undefined]]);
  });

  it('counts for pretend money what others really did, and takes nothing off for it', () => {
    const steps = [came(7 * DAY), bought(4 * DAY, 1), bought(0, 1)];
    expect([said(steps), said(steps, { practice: true })].map(([, , n]) => n)).toEqual([4, 4]);
  });
});

describe('how long it takes', () => {
  const steady = (hours: number, sum: number) => marksOf(Array.from({ length: Math.floor((40 * 24) / hours) }, (_, i): Move => [T0 - (i + 0.6) * hours * HOUR, -sum]));

  it('goes by the pace of the last four weeks, and by the amount', () => {
    const marks = steady(24, 10);
    expect(daysFor(FEW, marks, usdt(10), [])).toBeCloseTo(10, 0);
    expect(daysFor(FEW, marks, usdt(1), [])).toBeCloseTo(10, 0);
    // Nobody spends more than ten, so waiting is without end for that.
    expect(daysFor(FEW, marks, usdt(20), [])).toBe(Infinity);
    expect(daysFor(FEW, steady(48, 10), usdt(10), [])).toBeCloseTo(20, 0);
    expect([daysFor(0, marks, usdt(10), []), daysFor(-3, marks, usdt(20), [])]).toEqual([0, 0]);
    expect([daysFor(FEW, [], usdt(10), []), daysFor(FEW, marks, { symbol: 'PEPE', amount: 1 }, [])]).toEqual([undefined, undefined]);
  });

  it('is as long as the last ones took, or as four weeks at that pace say, whichever is longer', () => {
    const daysAgo = (...days: number[]) => daysFor(FEW, marksOf(days.map((d): Move => [T0 - d * DAY, -10])), usdt(10), []);
    // A busy time three weeks ago, and next to nothing since: the pace alone would say 20.
    expect(daysAgo(2, 9, ...Array.from({ length: 12 }, (_, i) => 19 + i / 2))).toBeCloseTo(22.5, 1);
    // All of them in the last two days, as nobody has done it before.
    expect(daysAgo(...Array.from({ length: 10 }, (_, i) => 0.2 + i / 5))).toBeCloseTo(28, 1);
    // One too few in all this time.
    expect(daysAgo(...Array.from({ length: FEW - 1 }, (_, i) => 1 + i))).toBe(Infinity);
  });

  it('is told only where time is what helps, and nobody has counted enough yet', () => {
    const marks = steady(24, 10);
    const days = (steps: Step[], o: Circumstances = {}) => daysUntil(assess(steps, T0, { marks, ...o })!, marks, []);
    expect(days([came(3 * DAY)])).toBeCloseTo(7, 0);
    expect(daysUntil(assess([came(10 * MIN)], T0, { marks })!, marks, [], SOME)).toBeCloseTo(3, 0);
    // The same odd number would stand in both. Or it is a sale, and the purchase that it leads back to was easy to guess long ago: no waiting changes that.
    expect(days([came(3 * DAY, 13.37)], { plan: { kind: 'trade', paid: usdt(13.37) } })).toBeUndefined();
    const sale = { plan: { kind: 'trade', paid: { symbol: 'PEPE', amount: 1_083_127 }, got: usdt(9) } } as const;
    expect(days([came(3 * DAY), bought(2 * DAY, 10)], sale)).toBeUndefined();
    // What was bought once it was hidden is hidden when it is sold, too. Then there is nothing to wait for.
    const [hidden] = [[came(30 * DAY), bought(10 * MIN, 10)]];
    expect([assess(hidden, T0, { marks, ...sale })!.level, days(hidden, sale)]).toEqual(['hard', undefined]);
    expect(daysUntil(assess([came(3 * DAY)], T0)!, undefined, [])).toBeUndefined();
  });

  it('is how many weeks a practice lets go by: as many as it takes, and none once they are over', () => {
    const weeks = (marks: Mark[] | undefined, ago: number, amount = 10) => weeksFor(assess([came(ago)], T0, { marks, practice: true, plan: { kind: 'trade', paid: usdt(amount) } })!, marks);
    expect([12, 24, 48, 72].map((hours) => weeks(steady(hours, 10), MIN))).toEqual([1, 2, 3, 5]);
    // After them it is hidden, or there is nothing more to wait for.
    expect(weeks(steady(48, 10), 3 * 7 * DAY + MIN)).toBeUndefined();
    expect(assess([came(3 * 7 * DAY + MIN)], T0, { marks: steady(48, 10), practice: true, plan: { kind: 'trade', paid: usdt(10) } })!.level).toBe('hard');
    // Some of them have gone by before.
    expect(weeks(steady(48, 10), 9 * DAY)).toBe(2);
    // Too few do it for five weeks to be enough: then as many as make it better. And where nobody does it, none.
    expect([weeks(steady(8 * 24, 10), MIN), weeks(steady(24, 10), MIN, 20)]).toEqual([3, undefined]);
    // Nobody could count: a week, once.
    expect([weeks(undefined, MIN), weeks(undefined, 7 * DAY + MIN)]).toEqual([1, undefined]);
  });

  it('is never foretold for longer than the marks go back', () => {
    expect(FORESEEN * DAY).toBeLessThanOrEqual(T0 - marksOf([])[0]!.at + DAY);
  });
});
