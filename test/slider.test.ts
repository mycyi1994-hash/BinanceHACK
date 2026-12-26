// The slider on the web page says how well somebody would be hidden who waits. It has to say what the bot would say.
import { describe, expect, it } from 'vitest';
import { countedThen, fewOthers, hiding } from '../site/src/page.js';
import { company } from '../src/core/company.js';
import type { Mark } from '../src/core/crowd.js';
import { assess } from '../src/core/trail.js';

const HOUR = 3600_000;
const NOW = Date.UTC(2026, 11, 26, 20);
const WAITS = [1, 60, 1440, 4320, 10_080, 20_160, 40_320];
const AMOUNTS = [1, 10, 99.97];

/** Marks every six hours of five weeks, in which others have spent so much each time. */
const marksOf = (spent: (i: number) => number): Mark[] => {
  let lies = 1_800;
  return Array.from({ length: 141 }, (_, i) => ({ at: NOW - i * 6 * HOUR, total: 1, there: { USDT: i ? (lies += spent(i)) : lies } })).reverse();
};
const PASTS = {
  // Somebody spends 10 every second day, and somebody else 1 in between.
  even: marksOf((i) => (i % 8 === 2 ? 10 : i % 8 === 6 ? 1 : 0)),
  // Nobody has done anything lately, and before that very many did.
  uneven: marksOf((i) => (i < 30 ? 0 : i % 3 ? 12 : 1)),
  // A few sums that are larger than anything the visitor has.
  large: marksOf((i) => (i % 12 === 5 ? 250 : 0)),
};
const trail = (minutes: number) => [{ kind: 'in' as const, at: NOW - minutes * 60_000, got: { symbol: 'USDT', amount: 100 }, open: true }];

describe('the slider on the web page', () => {
  for (const [name, marks] of Object.entries(PASTS))
    it(`says of ${name} weeks what the bot says`, () => {
      for (const [wait, minutes] of WAITS.entries())
        for (const [size, amount] of AMOUNTS.entries()) {
          // Nothing of practice lies there, and nothing of whoever moves the slider.
          const bot = assess(trail(minutes), NOW, { marks, practice: true, plan: { kind: 'trade', paid: { symbol: 'USDT', amount } } })!;
          expect([minutes, amount, hiding('en', wait, size, marks).level]).toEqual([minutes, amount, bot.level]);
        }
    });

  it('counts how often others did as much in that time, and draws a coin for each', () => {
    const coins = (wait: number, size: number, marks: Mark[]) => hiding('en', wait, size, marks).crowd.match(/<circle style/g)?.length ?? 0;
    // Every day somebody spends at least 1, and every second day at least 10.
    expect([coins(4, 0, PASTS.even), coins(4, 1, PASTS.even), coins(4, 2, PASTS.even)]).toEqual([7, 4, 0]);
    expect(hiding('en', 6, 1, PASTS.even).say).toMatch(/Hardly[^]*this much\s1[34]\stimes/);
    expect(hiding('en', 4, 1, PASTS.even).say).toMatch(/narrow it down to a few people[^]*this much\sonly\s[34]\stimes/);
    expect(hiding('ko', 4, 2, PASTS.even).dots.replace(/\s/g, ' ')).toBe('그사이 그만큼 넣거나 쓴 다른 이용자가 없습니다.');
    expect(hiding('en', 6, 1, PASTS.even).dots.replace(/\s/g, ' ')).toMatch(/^The lime one is you\. The others are the 1[34] times that other users have put in or spent as much in that time: 10 USDT or more\.$/);
  });

  it('says what the bot in the chat says as long as no node has answered, too', () => {
    const marks = countedThen(NOW);
    for (const [wait, minutes] of WAITS.entries())
      for (const [size, amount] of AMOUNTS.entries()) {
        const bot = assess(trail(minutes), NOW, { marks, practice: true, plan: { kind: 'trade', paid: { symbol: 'USDT', amount } } })!;
        expect([minutes, amount, bot.level]).toEqual([minutes, amount, hiding('en', wait, size).level]);
      }
  });

  it('goes by an earlier count when no node answers, and says of which day that is', () => {
    const levels = (size: number) => WAITS.map((_, wait) => hiding('en', wait, size).level);
    expect([levels(0), levels(1), levels(2)]).toEqual([
      ['easy', 'easy', 'possible', 'possible', 'possible', 'hard', 'hard'],
      ['easy', 'easy', 'possible', 'possible', 'possible', 'possible', 'hard'],
      // All of it stands in the record as the very sum that came in.
      WAITS.map(() => 'easy'),
    ]);
    expect(hiding('en', 6, 0).counted.replace(/\s/g, ' ')).toBe('Read from BNB Chain on December 26, 2026: AnomaPay held 1,827 USDT. In 4 weeks others put in or spent at least 10 USDT 13×, and at least 1 USDT 28×.');
    expect(fewOthers('en').replace(/\s/g, ' ')).toBe('In the 7 days up to December 26, 2026, other users put in or spent 10 USDT or more only 2×.');
    expect(fewOthers('en', PASTS.large).replace(/\s/g, ' ')).toMatch(/^In the last 7 days other users put in or spent 10 USDT or more only [23]×\.$/);
  });

  it('has of that count nothing but how often it was in all: no single step stands in it', () => {
    // Spread evenly over each stretch of the slider, and in three sizes.
    const marks = countedThen(NOW);
    const times = (days: number, amount: number) => company(marks, NOW - days * 24 * HOUR, NOW, { symbol: 'USDT', amount }, []);
    expect([1, 3, 7, 14, 28].map((d) => [times(d, 1), times(d, 10), times(d, 99.97)])).toEqual([[1, 1, 0], [3, 1, 0], [8, 2, 0], [11, 3, 0], [28, 13, 2]]);
    const gaps = marks.slice(1).map((m, i) => Math.round((m.there!.USDT! - marks[i]!.there!.USDT!) * 100) / 100);
    expect(new Set(gaps)).toEqual(new Set([0, -1, -10, -99.97]));
  });
});
