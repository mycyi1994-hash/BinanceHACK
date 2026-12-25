// All money in AnomaPay lies at one address, where everybody sees how much there is of each coin. So
// whoever trades more than all others have there is found, however long they waited, and a coin that
// nobody else has there can only be sold by whoever bought it.
import { describe, expect, it } from 'vitest';
import type { Mark } from '../src/core/crowd.js';
import { FEW, ableToGive, mostTie } from '../src/core/hiding.js';
import { SHARED } from '../src/core/shared-words.js';
import { type Circumstances, type Step, addedUp, assess, betterThan, othersHad } from '../src/core/trail.js';

const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const NOW = Date.UTC(2026, 11, 24, 12);

const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const pepe = (amount: number) => ({ symbol: 'PEPE', amount });
const came = (ago: number, n: number, open: boolean | undefined = true): Step => ({ kind: 'in', at: NOW - ago, got: usdt(n), ...(open !== undefined && { open }) });
const buy = (ago: number, n: number, units: number): Step => ({ kind: 'trade', at: NOW - ago, paid: usdt(n), got: pepe(units) });
const sell = (ago: number, units: number, n: number): Step => ({ kind: 'trade', at: NOW - ago, paid: pepe(units), got: usdt(n) });
const out = (ago: number, n: number): Step => ({ kind: 'out', at: NOW - ago, paid: usdt(n), open: true });

/**
 * Hourly marks for so many days. Others add 100 records a day, and have so much of each coin. What
 * lies there is theirs and what the own steps have added up to by then.
 */
function counted(own: Step[], theirs: Record<string, number>, days = 20): Mark[] {
  return Array.from({ length: days * 24 + 1 }, (_, i) => {
    const at = NOW - (days * 24 - i) * HOUR;
    const mine = addedUp(own.filter((s) => s.at <= at));
    return { at, total: 11_000 + Math.round((i * 100) / 24), there: Object.fromEntries(Object.entries(theirs).map(([s, n]) => [s, n + mine(s)])) };
  });
}
const THEIRS = { USDT: 1840, PEPE: 0, NVDAB: 11 };
/** What is said of a trade, or of the last one that was made. */
const judged = (steps: Step[], plan?: Circumstances['plan'], o: Partial<Circumstances> = {}) => assess(steps, NOW, { marks: counted(steps, THEIRS), plan, ...o })!;
const paying = (n: number): Circumstances['plan'] => ({ kind: 'trade', paid: usdt(n), got: pepe(n * 250_000) });
const brief = (v: ReturnType<typeof judged>) => [v.level, v.way.map((l) => l.tie.clue).join(' '), v.able];

describe('how much of a coin all others have there', () => {
  it('is what lies there without what is one’s own, now and at any time before', () => {
    const own = [came(9 * DAY, 3000), buy(5 * DAY, 1000, 250e6), came(2 * DAY, 500), sell(DAY, 100e6, 390)];
    const marks = counted(own, { USDT: 1840, PEPE: 7e6 });
    const had = (symbol: string, ago: number) => othersHad(marks, symbol, NOW - ago, own, addedUp(own)(symbol));
    for (const ago of [0, 3 * HOUR, 30 * HOUR, 3 * DAY, 7 * DAY, 12 * DAY]) expect([had('USDT', ago), had('PEPE', ago)].map((n) => Math.round(n!)), `${ago / HOUR} hours ago`).toEqual([1840, 7e6]);
    // Of a coin that nobody has counted, nothing is known, nor from marks that hold only the records.
    expect([had('NVDAB', 0), othersHad(marks.map(({ at, total }) => ({ at, total })), 'USDT', NOW, own, 2890)]).toEqual([undefined, undefined]);
  });

  it('goes by what the account has, for its list of steps may have forgotten some', () => {
    const marks = counted([came(9 * DAY, 3000)], THEIRS);
    expect([othersHad(marks, 'USDT', NOW, [], 3000), othersHad(marks, 'USDT', NOW, [], 0)]).toEqual([1840, 4840]);
  });

  it('is the smaller number of the mark before and the one after', () => {
    const at = (ago: number, there: Record<string, number>): Mark => ({ at: NOW - ago, total: 5, there });
    // Of most coins there is one mark a day. In between it is not known who came and who went.
    const marks = [at(3 * DAY, { NVDAB: 2 }), at(2.5 * DAY, { USDT: 900 }), at(2 * DAY, { NVDAB: 11 }), at(DAY, { NVDAB: 4 }), at(0, { NVDAB: 8 })];
    expect([3 * DAY, 2.4 * DAY, 1.5 * DAY, 0.5 * DAY, 0].map((ago) => othersHad(marks, 'NVDAB', NOW - ago, [], 0))).toEqual([2, 2, 4, 4, 8]);
    // Before the first mark and after the last one there is only one to go by.
    expect([othersHad(marks, 'NVDAB', NOW - 9 * DAY, [], 0), othersHad(marks, 'NVDAB', NOW + DAY, [], 0)]).toEqual([2, 8]);
  });

  it('is never more than they had, though a step may stand on the chain a little before the time that was noted for it', () => {
    let seed = 20_261_224;
    const chance = () => ((seed = (seed * 48_271) % 2_147_483_647) - 1) / 2_147_483_646;
    let known = 0;
    for (let round = 0; round < 2_000; round++) {
      // Others come and go. Now and then somebody has much.
      const theirs = Array.from({ length: 12 }, () => ({ on: NOW - chance() * 6 * DAY, n: (chance() - 0.35) * 800 })).sort((a, b) => a.on - b.on);
      const others = (t: number) => Math.max(0, theirs.filter((x) => x.on <= t).reduce((n, x) => n + x.n, 1500));
      const own = [{ on: NOW - 5 * DAY, step: came(0, 1000) }, ...Array.from({ length: 4 }, () => ({ on: NOW - chance() * 4 * DAY, step: chance() < 0.5 ? buy(0, 10 + chance() * 100, 1e6) : came(0, 10 + chance() * 300) }))];
      for (const o of own) o.step.at = Math.min(NOW, o.on + chance() * 90_000);
      const mine = (t: number) => addedUp(own.filter((o) => o.on <= t).map((o) => o.step))('USDT');
      // It matters most right around one of the own steps, so every other time a mark stands there.
      const [near] = [...own].sort(() => chance() - 0.5);
      const close = near.on + (chance() * 2 - 1) * MIN;
      const grid = Array.from({ length: 60 }, (_, i) => NOW - (59 - i) * 2 * HOUR);
      const marks: Mark[] = [...grid, ...(round % 2 ? [close] : [])].filter((at) => at <= NOW).sort((a, b) => a - b).map((at) => ({ at, total: 1, there: { USDT: others(at) + mine(at) } }));
      const when = round % 2 ? Math.min(close, NOW) : NOW - chance() * 4 * DAY;
      const said = othersHad(marks, 'USDT', when, own.map((o) => o.step), mine(NOW));
      if (said === undefined) continue;
      known += 1;
      const around = [marks.findLast((m) => m.at <= when)!, marks.find((m) => m.at >= when)!].map((m) => others(m.at));
      expect(said, `round ${round}`).toBeLessThanOrEqual(Math.min(...around) + 1e-6);
    }
    expect(known).toBeGreaterThan(1_900);
  });

  it('is not known where a mark names less than what is one’s own', () => {
    const marks = (n: number): Mark[] => [{ at: NOW, total: 5, there: { USDT: n } }];
    expect([1000, 990.1, 989, 0].map((n) => othersHad(marks(n), 'USDT', NOW, [], 1000))).toEqual([0, 0, undefined, undefined]);
  });
});

describe('a sum that hardly anybody else can have', () => {
  it('is counted in people: so many can have had that much each, and no more', () => {
    // Computers get 0.3 / 0.1 slightly wrong.
    expect(ableToGive(0.1, 0.3)).toBe(3);
    expect([10, 100, 184, 184.1, 1840, 1840.1].map((n) => ableToGive(n, 1840))).toEqual([184, 18, 10, 9, 1, 0]);
    expect(FEW).toBe(10);
    expect([11, 10, 9, 1, 0].map((n) => mostTie(n))).toEqual([undefined, undefined, { level: 'possible', clue: 'most', able: 9 }, { level: 'possible', clue: 'most', able: 1 }, { level: 'easy', clue: 'most', able: 0 }]);
  });

  it('leads to the money that came in, however long ago that was', () => {
    const rich = [came(19 * DAY, 3000)];
    expect(brief(judged(rich, paying(2000)))).toEqual(['easy', 'most', 0]);
    expect(brief(judged(rich, paying(500)))).toEqual(['possible', 'most', 3]);
    // Smaller ones are as well hidden as before.
    expect(brief(judged(rich, paying(100)))).toEqual(['hard', 'crowd', 18]);
    // Neither waiting nor keeping a little back helps against that.
    expect([judged(rich, paying(2000)), judged(rich, paying(500))].map(betterThan)).toEqual([undefined, undefined]);
  });

  it('is told of a trade that is made as well, by what there was at that time', () => {
    const steps = [came(9 * DAY, 3000), buy(5 * DAY, 2000, 500e6)];
    expect(judged(steps)).toMatchObject({ about: 'trade', level: 'easy', able: 0 });
    // Since then others have put in much more. That does not hide what was done before.
    const later = counted(steps, THEIRS).map((m) => (m.at > NOW - 4 * DAY ? { ...m, there: { USDT: m.there!.USDT + 90_000, PEPE: m.there!.PEPE } } : m));
    expect(assess(steps, NOW, { marks: later })).toMatchObject({ level: 'easy', able: 0 });
    expect(assess(steps, NOW, { marks: later, plan: { kind: 'trade', paid: usdt(900) } })).toMatchObject({ level: 'hard', able: 102 });
  });

  it('is held against the account, not against the few steps that a list remembers', () => {
    const marks = counted([came(9 * DAY, 3000)], THEIRS);
    const said = (have?: number) => brief(assess([came(9 * DAY, 100)], NOW, { marks, plan: paying(2000), have: have === undefined ? undefined : () => have })!);
    expect([said(3000)[0], said(3000)[2], said()[2]]).toEqual(['hard', 0, 2]);
  });

  it('is tied to whatever is enough for it: one purchase, or only several together', () => {
    /** All others together have 15 million PEPE. */
    const sale = (steps: Step[], paid: { symbol: string; amount: number }) => {
      const { level, way } = assess(steps, NOW, { marks: counted(steps, { ...THEIRS, PEPE: 15e6 }), plan: { kind: 'trade', paid } })!;
      return [level, ...way.flatMap((l) => [l.tie.clue, l.earlier.paid?.amount ?? 'in'])];
    };
    // Two deposits of 1,500 USDT each. Nobody else has 2,000, so both of them are this person's.
    expect(sale([came(9 * DAY, 1500), came(8 * DAY, 1500)], usdt(2000))).toEqual(['easy', 'most', 'in']);
    // Of the two purchases one alone holds that many coins. It was minutes after the deposit.
    const [first, second] = [buy(9 * DAY - 5 * MIN, 100, 25e6), buy(3 * DAY, 20, 5e6)];
    expect(sale([came(9 * DAY, 400), first, second], pepe(21e6))).toEqual(['easy', 'most', 100, 'soon', 'in']);
    // The other way round it is the well hidden one. The small one may be anybody's, but it is the same coin.
    expect(sale([came(9 * DAY, 400), { ...second, at: first.at }, { ...first, at: second.at }], pepe(21e6))).toEqual(['possible', 'coin', 20, 'soon', 'in']);
    // Whoever bought more than all others have there gave himself away with that alone, even if he sells more than that now.
    expect(sale([came(9 * DAY, 400), buy(9 * DAY - 5 * MIN, 32, 8e6), buy(3 * DAY, 64, 16e6)], pepe(21e6))).toEqual(['possible', 'coin', 32, 'soon', 'in']);
    // Neither holds enough: they must be by one person, so either leads there.
    expect(sale([came(9 * DAY, 400), buy(9 * DAY - 5 * MIN, 40, 10e6), buy(3 * DAY, 48, 12e6)], pepe(21e6))).toEqual(['easy', 'most', 40, 'soon', 'in']);
  });

  it('leads nowhere when what can be seen to have come in was less', () => {
    // 100 came from an address. The other 3,000 came from another AnomaPay account, which nobody sees.
    const steps = [came(9 * DAY, 100), came(8 * DAY, 3000, false)];
    const verdict = judged(steps, paying(2000));
    expect([verdict.level, verdict.twin, verdict.able]).toEqual(['hard', undefined, 0]);
    // All the same it is worth a word.
    expect(SHARED.en.eye.short(verdict)).toEqual(['Hard to link to you.', 'All other users together have less USDT than this in AnomaPay.']);
  });

  it('counts for a payment to an address, too', () => {
    const paid = judged([came(9 * DAY, 3000), out(DAY, 2500)]);
    expect([paid.about, ...brief(paid)]).toEqual(['payment', 'easy', 'most', 0]);
  });

  it('is held against all there is in practice, for pretend money is not part of it', () => {
    const past = [came(7 * DAY, 5000)];
    const marks = counted([], THEIRS);
    expect(brief(assess(past, NOW, { marks, plan: paying(2000), practice: true })!)).toEqual(['easy', 'most', 0]);
    expect(brief(assess(past, NOW, { marks, plan: paying(100), practice: true })!)).toEqual(['hard', 'crowd', 18]);
  });

  it('is no matter where nobody has looked how much lies there', () => {
    const uncounted = counted([], {}).map(({ at, total }) => ({ at, total }));
    for (const marks of [uncounted, undefined]) expect(assess([came(9 * DAY, 3000)], NOW, { marks, plan: paying(2500) })!).toMatchObject({ level: marks ? 'hard' : 'possible', able: undefined });
  });
});

describe('a coin that nobody else has there', () => {
  /** Bought well hidden from the deposit. */
  const past = [came(12 * DAY, 100), buy(4 * DAY, 25, 6e6)];

  it('shows that buyer and seller are the same person, though not who that is', () => {
    const sale = judged(past, { kind: 'trade', paid: pepe(2e6), got: usdt(8.1) });
    expect([sale.level, sale.twin?.tie.clue, sale.twin?.earlier]).toEqual(['hard', 'most', past[1]]);
    expect(betterThan(sale)).toBeUndefined();
    // Somebody else has some, too: enough for nine such sales, or for a hundred.
    const said = (theirs: number) => assess(past, NOW, { marks: counted(past, { ...THEIRS, PEPE: theirs }), plan: { kind: 'trade', paid: pepe(2e6), got: usdt(8.1) } })!;
    expect([said(18e6).twin, said(18e6).able, said(200e6).able]).toEqual([undefined, 9, 100]);
  });

  it('leads home when the purchase does', () => {
    const sale = judged([came(12 * DAY, 100), buy(12 * DAY - 10 * MIN, 25, 6e6)], { kind: 'trade', paid: pepe(2e6), got: usdt(8.1) });
    expect([sale.level, sale.way.map((l) => l.tie.clue)]).toEqual(['easy', ['most', 'soon']]);
  });
});

describe('the words for it', () => {
  const both = (v: ReturnType<typeof judged>) => (['en', 'ko'] as const).map((lang) => [SHARED[lang].eye.why(v), ...SHARED[lang].eye.short(v), ...v.way.map(SHARED[lang].eye.clue)]);

  it('say how many others it could have been, and what helps', () => {
    expect(both(judged([came(9 * DAY, 3000)], paying(2000)))).toEqual([
      ['All other users together have less USDT than this in AnomaPay. Waiting does not help against that, a smaller amount does.', 'Easy to link to you.', 'All other users together have less USDT than this in AnomaPay.', 'more than all others had there together'],
      ['다른 이용자들이 AnomaPay에 넣어 둔 USDT를 다 합쳐도 이보다 적습니다. 기다려도 달라지지 않습니다. 금액을 줄여야 합니다.', '누가 했는지 쉽게 알 수 있습니다.', '다른 이용자들이 AnomaPay에 넣어 둔 USDT를 다 합쳐도 이보다 적습니다.', '다른 이용자들이 가진 것을 다 합친 것보다 많음'],
    ]);
    expect(both(judged([came(9 * DAY, 3000)], paying(500)))).toEqual([
      ['At most 3 other people can have that much USDT in AnomaPay. Waiting does not help against that, a smaller amount does.', 'It can be narrowed down to a few people.', 'At most 3 other people can have that much USDT in AnomaPay.', 'at most 3 others can have had that much there'],
      ['AnomaPay에 USDT를 이만큼 가진 다른 이용자는 많아야 3명입니다. 기다려도 달라지지 않습니다. 금액을 줄여야 합니다.', '누가 했는지 몇 사람으로 좁힐 수 있습니다.', 'AnomaPay에 USDT를 이만큼 가진 다른 이용자는 많아야 3명입니다.', '이만큼 가진 다른 이용자는 많아야 3명'],
    ]);
    // One person is one person.
    expect(SHARED.en.eye.short(judged([came(9 * DAY, 3000)], paying(1000)))[1]).toBe('At most 1 other person can have that much USDT in AnomaPay.');
  });

  it('speak of a trade that is made in the past', () => {
    const made = judged([came(9 * DAY, 3000), buy(5 * DAY, 2000, 500e6)]);
    expect([SHARED.en.eye.why(made), SHARED.ko.eye.why(made)]).toEqual([
      'All other users together had less USDT than this in AnomaPay. Waiting does not help against that, a smaller amount does.',
      '그때 다른 이용자들이 AnomaPay에 넣어 둔 USDT를 다 합쳐도 이보다 적었습니다. 기다려도 달라지지 않습니다. 금액을 줄여야 합니다.',
    ]);
  });

  it('name the number of others also where the crowd hides it, as long as it is one to think about', () => {
    const [well, small] = [judged([came(9 * DAY, 3000)], paying(100)), judged([came(9 * DAY, 3000)], paying(10))];
    expect([SHARED.en.eye.short(well), SHARED.en.eye.short(small)]).toEqual([['Hard to link to you.', 'At most 18 other people can have that much USDT in AnomaPay.'], ['Hard to link to you.', '']]);
    expect(SHARED.en.eye.why(well)).toBe('Since the money went in, other users have made about 450 deposits, payments and trades. At most 18 other people can have that much USDT in AnomaPay.');
    expect(SHARED.ko.eye.why(well)).toBe('돈이 들어간 뒤로 다른 이용자들의 입금, 송금, 거래가 450건쯤 있었습니다. AnomaPay에 USDT를 이만큼 가진 다른 이용자는 많아야 18명입니다.');
    expect(SHARED.en.eye.why(small)).toMatch(/Only those that could be mistaken for yours hide you\.$/);
  });

  it('tell of a coin that the same person bought and sold it', () => {
    const hidden = judged([came(12 * DAY, 100), buy(4 * DAY, 25, 6e6)], { kind: 'trade', paid: pepe(2e6), got: usdt(8.1) });
    expect([SHARED.en.eye.short(hidden)[1], SHARED.ko.eye.short(hidden)[1]]).toEqual([
      'But nobody else has this much of the coin in AnomaPay, so everyone can tell that buyer and seller are the same person.',
      '다만 이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 없어서, 산 사람과 판 사람이 같다는 것은 누구나 알 수 있습니다.',
    ]);
    const found = judged([came(12 * DAY, 100), buy(12 * DAY - 10 * MIN, 25, 6e6), sell(DAY, 2e6, 8.1)]);
    expect([SHARED.en.eye.why(found), SHARED.ko.eye.why(found)]).toEqual([
      'Nobody else had this much of the coin in AnomaPay. So everyone can tell that buyer and seller are the same person, and that purchase is easy to link to you.',
      '그때 이 코인을 이만큼 가진 다른 이용자가 AnomaPay에 없었습니다. 그래서 산 사람과 판 사람이 같다는 것은 누구나 알 수 있고, 그 구매는 누가 했는지 쉽게 알 수 있습니다.',
    ]);
  });
});
