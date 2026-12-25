// The slider on the web page says how well somebody would be hidden who waits. It has to say what the bot would say.
import { describe, expect, it } from 'vitest';
import { countedThen, hiding } from '../site/src/page.js';
import { type Mark, crowdOf } from '../src/core/crowd.js';
import { stepsIn } from '../src/core/hiding.js';
import { assess } from '../src/core/trail.js';

const HOUR = 3600_000;
const NOW = Date.UTC(2026, 11, 24, 20);
const WAITS = [1, 10, 60, 360, 1440, 4320, 10080];

/** Hidden records on BNB Chain as they really came: most of the week's had come before the last three days. */
const uneven: Mark[] = [
  [168, 11_416], [120, 11_478], [96, 11_583], [72, 11_641], [48, 11_659], [24, 11_690], [12, 11_698], [7, 11_698], [6, 11_705], [1, 11_705], [0.5, 11_705], [0, 11_705],
].map(([ago, total]) => ({ at: NOW - ago * HOUR, total }));
/** As many in a week, one like the other. */
const even: Mark[] = Array.from({ length: 337 }, (_, i) => ({ at: NOW - (336 - i) * (HOUR / 2), total: 11_416 + Math.round((289 * i) / 336) }));

describe('the slider on the web page', () => {
  for (const [name, marks] of Object.entries({ uneven, even }))
    it(`says of ${name} days what the bot says`, () => {
      expect(crowdOf(marks).week).toBe(289);
      for (const [wait, minutes] of WAITS.entries())
        for (const [size, amount] of [10, 99.97].entries()) {
          const trail = [{ kind: 'in' as const, at: NOW - minutes * 60_000, got: { symbol: 'USDT', amount: 100 }, open: true }];
          // Nothing of practice is among the counted records, and nothing of whoever moves the slider.
          const bot = assess(trail, NOW, { marks, practice: true, plan: { kind: 'trade', paid: { symbol: 'USDT', amount } } })!;
          expect([minutes, amount, hiding('en', wait, size, marks).level]).toEqual([minutes, amount, bot.level]);
        }
    });

  it('counts what came in that time, not a share of the week', () => {
    // 64 records in three days, and not the 106 that an even week would have had by then.
    expect(hiding('en', 5, 0, uneven).say).toContain('They could narrow it down to a few people');
    expect(hiding('en', 5, 0, uneven).say).toMatch(new RegExp(`about\\s${stepsIn(64)}\\s`));
    expect(hiding('en', 6, 0, uneven).say).toContain('Hardly');
  });

  it('says what the bot in the chat says as long as no node has answered, too', () => {
    for (const [wait, minutes] of WAITS.entries())
      for (const [size, amount] of [10, 99.97].entries()) {
        const trail = [{ kind: 'in' as const, at: NOW - minutes * 60_000, got: { symbol: 'USDT', amount: 100 }, open: true }];
        const bot = assess(trail, NOW, { marks: countedThen(NOW), practice: true, plan: { kind: 'trade', paid: { symbol: 'USDT', amount } } })!;
        expect([minutes, amount, bot.level]).toEqual([minutes, amount, hiding('en', wait, size).level]);
      }
    expect(crowdOf(countedThen(NOW))).toEqual({ total: 11_659, day: 18, week: 280 });
  });

  it('goes by an earlier count when no node answers, and says of which day that is', () => {
    const levels = (size: number) => WAITS.map((_, wait) => hiding('en', wait, size).level);
    expect([levels(0), levels(1)]).toEqual([['easy', 'easy', 'easy', 'possible', 'possible', 'hard', 'hard'], WAITS.map(() => 'easy')]);
    expect(hiding('en', 6, 0).counted).toMatch(/December\s22, 2026.*\b18\shidden records.*\b280\sfrom/);
  });
});
