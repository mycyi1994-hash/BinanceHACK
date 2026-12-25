// The rounds the bot makes by itself, and what it tells its host about how it is.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Pulse } from '../src/bot/pulse.js';

const MINUTE = 60_000;
let trouble: Array<[string, unknown]>;
const newPulse = (others: string[] = []) => new Pulse(others, (what, e) => trouble.push([what, e]), () => Date.now());

beforeEach(() => {
  trouble = [];
  vi.useFakeTimers();
});
afterEach(() => vi.useRealTimers());

describe('a round', () => {
  it('is made again and again, never twice at the same moment, beside others, and until it is all over', async () => {
    const pulse = newPulse();
    const made = { slow: 0, quick: 0 };
    pulse.every(MINUTE, 'slow', async () => {
      made.slow += 1;
      await new Promise((ok) => setTimeout(ok, 2.5 * MINUTE));
    });
    pulse.every(MINUTE, 'quick', async () => void (made.quick += 1));
    await vi.advanceTimersByTimeAsync(9 * MINUTE + 1);
    // Begun in minute 1, 4 and 7: the ones between fell into a round that was not over.
    expect(made).toEqual({ slow: 3, quick: 9 });
    pulse.stop();
    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect(made).toEqual({ slow: 3, quick: 9 });
  });

  it('that fails is reported, and does not keep the next one from being made', async () => {
    const pulse = newPulse();
    pulse.every(MINUTE, 'It broke', async () => {
      throw trouble.length;
    });
    await vi.advanceTimersByTimeAsync(2 * MINUTE);
    expect(trouble).toEqual([['It broke', 0], ['It broke', 1]]);
  });
});

describe('something that has to go well once', () => {
  it('is tried at once, and again after a while, but not once it has worked or all is over', async () => {
    const pulse = newPulse();
    let tries = 0;
    const third = async () => {
      if (++tries < 3) throw tries;
    };
    pulse.until(MINUTE, 'Not yet', third);
    expect(tries).toBe(1);
    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect([tries, trouble]).toEqual([3, [['Not yet', 1], ['Not yet', 2]]]);
    tries = 0;
    pulse.until(MINUTE, 'Not yet', third);
    await vi.advanceTimersByTimeAsync(1);
    pulse.stop();
    await vi.advanceTimersByTimeAsync(10 * MINUTE);
    expect(tries).toBe(1);
  });
});

describe('what the host hears', () => {
  it('is that all is well, also while somebody else does not answer: a new start would not help there', async () => {
    const pulse = newPulse(['Telegram', 'prices']);
    expect(pulse.health()).toEqual({ works: true, waitsFor: [] });
    await vi.advanceTimersByTimeAsync(6 * MINUTE);
    pulse.answered('prices');
    await vi.advanceTimersByTimeAsync(4 * MINUTE);
    expect(pulse.silent()).toEqual([]);
    await vi.advanceTimersByTimeAsync(1);
    expect(pulse.health()).toEqual({ works: true, waitsFor: ['Telegram'] });
    await vi.advanceTimersByTimeAsync(24 * 60 * MINUTE);
    expect(pulse.health()).toEqual({ works: true, waitsFor: ['Telegram', 'prices'] });
    pulse.answered('Telegram');
    expect(pulse.silent()).toEqual(['prices']);
  });

  it('of a silence is told once to whoever runs the bot, and its end with how long it was', async () => {
    const pulse = newPulse(['Telegram', 'prices']);
    const over: Array<[string, number]> = [];
    pulse.onBack = (who, minutes) => over.push([who, minutes]);
    for (let i = 0; i < 9; i++, await vi.advanceTimersByTimeAsync(MINUTE)) pulse.answered('Telegram');
    expect(pulse.newlySilent()).toEqual([]);
    for (let i = 0; i < 91; i++, await vi.advanceTimersByTimeAsync(MINUTE)) pulse.answered('Telegram');
    expect([pulse.newlySilent(), pulse.newlySilent()]).toEqual([['prices'], []]);
    pulse.answered('prices');
    pulse.answered('prices');
    expect(over).toEqual([['prices', 100]]);
    await vi.advanceTimersByTimeAsync(11 * MINUTE);
    expect(pulse.newlySilent()).toEqual(['Telegram', 'prices']);
  });

  it('is that the bot stands still once a round has not ended for an hour', async () => {
    const pulse = newPulse();
    pulse.every(MINUTE, 'long, but over', () => new Promise((ok) => setTimeout(ok, 59 * MINUTE)));
    await vi.advanceTimersByTimeAsync(5 * 60 * MINUTE);
    expect(pulse.health().works).toBe(true);
    pulse.every(MINUTE, 'never over', () => new Promise(() => undefined));
    await vi.advanceTimersByTimeAsync(61 * MINUTE);
    expect(pulse.health().works).toBe(true);
    await vi.advanceTimersByTimeAsync(1);
    expect(pulse.health()).toEqual({ works: false, waitsFor: [] });
  });
});
