// The part of the web page about how well somebody is hidden. It has to say what the bot would say: under the
// slider for any number of others, and in the chart below it for what others really put in.
import { describe, expect, it } from 'vitest';
import { START, fewOthers, hiding, today } from '../site/src/page.js';
import { FORESEEN, company } from '../src/core/company.js';
import { type Mark, isOfToday } from '../src/core/crowd.js';
import { textOf } from '../src/core/html.js';
import { SHARED } from '../src/core/shared-words.js';
import { assess } from '../src/core/trail.js';
import { withNames } from './counted.js';

const HOUR = 3600_000;
const DAY = 24 * HOUR;
const NOW = Date.UTC(2026, 11, 26, 20);
const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const flat = (html: string) => textOf(html).replace(/\s/g, ' ');

/** Marks every six hours of five weeks. `put`: how much came in after so many of them, counted back from now, or how much left. */
const marksOf = (put: (i: number) => number): Mark[] => {
  let lies = 1_800;
  return withNames(Array.from({ length: 141 }, (_, i) => ({ at: NOW - i * 6 * HOUR, total: 1, there: { USDT: i ? (lies -= put(i)) : lies } })).reverse());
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
    expect(hiding('en', 0).say.replaceAll('\u00a0', ' ')).toBe('<p class="level" data-level="easy">Yes, easily.</p><p>You are anybody’s first guess.</p>');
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
    expect(/role="img" aria-label="([^"]*)"/.exec(today('en', PASTS.even))![1].replace(/\s/g, ' ')).toBe('1 USDT: 28 people. 2 USDT: 14 people. 5 USDT: 14 people. 10 USDT: 14 people. 25 USDT: nobody');
    expect(flat(today('en', PASTS.even))).toContain('read from BNB Chain just now. AnomaPay holds 1,800 USDT, and other coins as well.');
  });

  it('says how long it takes from now on, up to which sum, and of what takes too long only that', () => {
    const pace = (lang: 'en' | 'ko', marks?: Mark[]) => flat(/<p class="pace">.*?<\/p>/.exec(today(lang, marks))![0]);
    // Somebody puts in 10 every second day, and somebody else 1 in between: ten times as much as 1 takes ten days, ten times as much as 10 twenty.
    expect([pace('en', PASTS.even), pace('ko', PASTS.even)]).toEqual([
      'At this pace, trades up to 1 USDT are well hidden after about 10 days, up to 10 USDT after about 20 days.',
      '이 속도라면 1 USDT까지는 10일쯤, 10 USDT까지는 20일쯤 지나면 잘 숨습니다.',
    ]);
    expect(pace('en', PASTS.large)).toBe('At this pace, trades up to 25 USDT are well hidden after about 4 weeks.');
    const still = marksOf(() => 0);
    expect([pace('en', still), pace('ko', still)]).toEqual(['At this pace, it takes more than a month until even a small trade is well hidden.', '이 속도라면 작은 거래도 잘 숨기까지 한 달 넘게 걸립니다.']);
    expect(pace('en')).toBe('At this pace, trades up to 1 USDT are well hidden after about 10 days, up to 2 USDT after about 17 days.');
    // Two to four weeks ago somebody new came twice a day, in the last nine days only seven, and then three at once. As long as no node has told who these three are, they may be nobody new, and then it takes twice as long.
    const busy = marksOf((i) => ([1, 2, 3, 8, 13, 18, 22, 27, 31, 36].includes(i) || (i >= 60 && i <= 100 && i % 2 === 0) ? 1 : 0));
    const untold = busy.map((m) => (NOW - m.at < 15 * HOUR ? { ...m, by: undefined } : m));
    expect([pace('en', busy), pace('en', untold), pace('ko', untold)]).toEqual([
      'At this pace, trades up to 1 USDT are well hidden after about 9 days.',
      'How long it takes until a trade is well hidden cannot be said right now.',
      '거래가 잘 숨기까지 얼마나 걸릴지는 지금 알 수 없습니다.',
    ]);
    // The numbers above it are of today all the same.
    expect(flat(today('en', untold))).toMatch(/^On BNB Chain right now/);
  });

  it('names a time that is too short by half a day or a sixth at most: whoever trades too early is easier to find', () => {
    for (let days = 1; days <= FORESEEN; days += 0.1)
      for (const lang of ['en', 'ko'] as const) {
        const said = SHARED[lang].span(days);
        const told = /week|주/.test(said) ? 7 * parseInt(said.replace('about ', '')) : /^about a day$|^하루쯤$/.test(said) ? 1 : parseInt(said.replace('about ', ''));
        expect(told, `${days.toFixed(1)} days: ${said}`).toBeGreaterThan(days - Math.max(0.51, days / 6));
      }
  });

  it('is of today only while the chain goes on: a node that stands still answers, too, and contracts that nobody uses any more tell nothing', () => {
    const ago = (hours: number, total: number): Mark => ({ at: NOW - hours * HOUR, total, there: { USDT: 1_800 } });
    const all = [ago(72, 4), ago(49, 5), ago(30, 8), ago(0.1, 9)];
    expect(isOfToday(all, NOW)).toBe(true);
    // An hour of a computer whose clock is wrong is nothing. What a node has said for a week is.
    expect([1, 3, 7 * 24].map((later) => isOfToday(all, NOW + later * HOUR))).toEqual([true, false, false]);
    // For two days nobody has added anything.
    expect(isOfToday([ago(72, 4), ago(49, 9), ago(30, 9), ago(0.1, 9)], NOW)).toBe(false);
    // Whoever has not looked back so far cannot tell, and neither can whoever has counted nothing.
    expect([isOfToday([ago(30, 9), ago(0.1, 9)], NOW), isOfToday([], NOW)]).toEqual([true, false]);
  });

  it('goes by an earlier count as long as no node has answered, and says of which month that is', () => {
    expect(columns(today('en'))).toEqual([[1, 28, 'hard'], [2, 17, 'hard'], [5, 9, 'possible'], [10, 4, 'possible'], [25, 0, 'easy']]);
    expect(flat(today('en'))).toMatch(/^On BNB Chain in December 2026.*in the 4 weeks up to December 28, 2026\. AnomaPay held 1,837 USDT then, and other coins as well\./);
    expect(flat(today('ko'))).toMatch(/^2026년 12월 BNB Chain에서는.*2026년 12월 28일까지 4주 동안/);
    expect(flat(today('en', PASTS.even))).toMatch(/^On BNB Chain right now/);
    // Marks that say nothing of money are none.
    expect(today('en', [{ at: NOW, total: 5 }])).toContain('1,837');
    expect([flat(fewOthers('en')), flat(fewOthers('en', PASTS.even)), flat(fewOthers('en', PASTS.leaving))]).toEqual([
      'In the 4 weeks up to December 28, 2026, 28 people put in 1 USDT or more, only 4 of them as much as 10 USDT.',
      'In the last 4 weeks 28 people put in 1 USDT or more, only 14 of them as much as 10 USDT.',
      'In the last 4 weeks 10 people put in 1 USDT or more, and nobody as much as 10 USDT.',
    ]);
  });
});
