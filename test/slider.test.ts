// The part of the web page about how well somebody is hidden. It has to say what the bot would say: under the
// slider for any number of others, and in the chart below it for what others really put in.
import { describe, expect, it } from 'vitest';
import { START, fewOthers, hiding, today } from '../site/src/page.js';
import { company } from '../src/core/company.js';
import type { Mark } from '../src/core/crowd.js';
import { textOf } from '../src/core/html.js';
import { assess } from '../src/core/trail.js';

const HOUR = 3600_000;
const DAY = 24 * HOUR;
const NOW = Date.UTC(2026, 11, 26, 20);
const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const flat = (html: string) => textOf(html).replace(/\s/g, ' ');

/** Marks every six hours of five weeks. `put`: how much came in after so many of them, counted back from now, or how much left. */
const marksOf = (put: (i: number) => number): Mark[] => {
  let lies = 1_800;
  return Array.from({ length: 141 }, (_, i) => ({ at: NOW - i * 6 * HOUR, total: 1, there: { USDT: i ? (lies -= put(i)) : lies } })).reverse();
};
const PASTS = {
  // Somebody puts in 10 every second day, and somebody else 1 in between.
  even: marksOf((i) => (i % 8 === 2 ? 10 : i % 8 === 6 ? 1 : 0)),
  // Nobody has done anything lately, and before that very many did.
  uneven: marksOf((i) => (i < 30 ? 0 : i % 3 ? 12 : 1)),
  // A few large sums.
  large: marksOf((i) => (i % 12 === 5 ? 250 : 0)),
  // Many come in with a little, and still more leave with a lot.
  leaving: marksOf((i) => (i % 4 === 1 ? -30 : i % 9 === 4 ? 2 : 0)),
};
/** The trade that the page speaks of: somebody has put 100 in so many days ago and trades this much now. */
const judged = (days: number, amount: number, marks: Mark[]) =>
  assess([{ kind: 'in', at: NOW - days * DAY, got: usdt(100), open: true }], NOW, { marks, practice: true, plan: { kind: 'trade', paid: usdt(amount) } })!;

describe('the slider on the web page', () => {
  const stops = [0, 1, 2, 3, 5, 7, 10, 14, 20];

  it('says at each stop what the bot says where so many others have put in as much', () => {
    for (const [at, n] of stops.entries()) {
      const marks = marksOf((i) => (i <= n ? 5 : 0));
      expect([n, company(marks, NOW - 10 * DAY, NOW, usdt(5), [])]).toEqual([n, n]);
      expect([n, hiding('en', at).level]).toEqual([n, judged(10, 5, marks).level]);
    }
    expect(stops.map((_, at) => hiding('en', at).level)).toEqual(['easy', 'possible', 'possible', 'possible', 'possible', 'possible', 'hard', 'hard', 'hard']);
    // It opens where somebody is just hidden.
    expect([hiding('en', START - 1).level, hiding('en', START).level]).toEqual(['possible', 'hard']);
  });

  it('draws a coin for each of them and one for the person, and names the same number everywhere', () => {
    for (const [at, n] of stops.entries()) {
      const h = hiding('en', at);
      expect([h.crowd.match(/<circle style/g)?.length ?? 0, h.crowd.match(/class="you"/g)?.length]).toEqual([n, 1]);
      const said = [flat(h.since), flat(h.dots)].map((x) => Number(/\d+/.exec(x)?.[0] ?? (/nobody else/.test(x) ? 0 : 1)));
      expect(said).toEqual([n, n]);
      if (n) expect(flat(h.say)).toContain(`${n + 1} people`);
    }
    expect(hiding('en', 0).say.replaceAll('\u00a0', ' ')).toBe('<p class="level" data-level="easy">Yes, easily.</p><p>As far as anybody can see, only you can have made this trade.</p>');
    expect(flat(hiding('ko', 2).say)).toContain('남이 3명까지 좁힐 수 있고, 그중 하나가 나입니다.');
    expect(flat(hiding('en', 6).since)).toBe('Since you put money in, 10 others have put in as much as you trade now.');
  });
});

describe('the chart below it', () => {
  /** What each column says. */
  const columns = (html: string) => [...html.matchAll(/<span data-level="(\w+)"[^>]*><b>(\d+)<\/b><i><\/i>\$(\d+)<\/span>/g)].map(([, level, n, sum]) => [Number(sum), Number(n), level]);

  for (const [name, marks] of Object.entries(PASTS))
    it(`says of ${name} weeks what the bot says to whoever put money in four weeks ago`, () => {
      const found = columns(today('en', marks));
      expect(found.map(([sum]) => sum)).toEqual([1, 2, 5, 10, 25]);
      for (const [sum, n, level] of found) expect([sum, n, level]).toEqual([sum, company(marks, NOW - 28 * DAY, NOW, usdt(sum as number), []), judged(28, sum as number, marks).level]);
    });

  it('does not count who has left: they are no longer there to hide anybody', () => {
    expect(columns(today('en', PASTS.leaving))).toEqual([[1, 10, 'hard'], [2, 10, 'hard'], [5, 0, 'easy'], [10, 0, 'easy'], [25, 0, 'easy']]);
  });

  it('is said in words to whoever listens, the numbers and what they mean', () => {
    expect(/role="img" aria-label="([^"]*)"/.exec(today('en', PASTS.even))![1].replace(/\s/g, ' ')).toBe('1 USDT: 28 times. 2 USDT: 14 times. 5 USDT: 14 times. 10 USDT: 14 times. 25 USDT: never');
    expect(flat(today('en', PASTS.even))).toContain('Read from BNB Chain just now: AnomaPay holds 1,800 USDT.');
  });

  it('goes by an earlier count as long as no node has answered, and says of which month that is', () => {
    expect(columns(today('en'))).toEqual([[1, 19, 'hard'], [2, 10, 'hard'], [5, 3, 'possible'], [10, 0, 'easy'], [25, 0, 'easy']]);
    expect(flat(today('en'))).toMatch(/^On BNB Chain in December 2026.*in the 4 weeks up to December 26, 2026\. AnomaPay held 1,827 USDT then\./);
    expect(flat(today('ko'))).toMatch(/^2026년 12월 BNB Chain에서는.*2026년 12월 26일까지 4주 동안/);
    expect(flat(today('en', PASTS.even))).toMatch(/^On BNB Chain right now/);
    // Marks that say nothing of money are none.
    expect(today('en', [{ at: NOW, total: 5 }])).toContain('1,827');
    expect([flat(fewOthers('en')), flat(fewOthers('en', PASTS.even)), flat(fewOthers('en', PASTS.leaving))]).toEqual([
      'In the 4 weeks up to December 26, 2026, others put in 1 USDT or more 19×, and 10 USDT or more not once.',
      'In the last 4 weeks others put in 1 USDT or more 28×, and 10 USDT or more only 14×.',
      'In the last 4 weeks others put in 1 USDT or more 10×, and 10 USDT or more not once.',
    ]);
  });
});
