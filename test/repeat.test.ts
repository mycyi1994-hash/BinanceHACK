// A screen that looks at something again and again, and at once when somebody presses a button.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type Page, repeat } from '../miniapp/src/nav.js';

let document: { hidden: boolean };
let page: { live: boolean };
beforeEach(() => {
  vi.useFakeTimers();
  vi.stubGlobal('document', (document = { hidden: false }));
  page = { live: true };
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
const start = (work: () => Promise<number>) => repeat(page as Page, work);

describe('Looking again and again', () => {
  it('looks at once, and then after the pause that the last look has asked for', async () => {
    const work = vi.fn(async () => (work.mock.calls.length === 1 ? 2000 : 7000));
    start(work);
    await vi.advanceTimersByTimeAsync(0);
    expect(work).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1999);
    expect(work).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(work).toHaveBeenCalledTimes(2);
    await vi.advanceTimersByTimeAsync(6999);
    expect(work).toHaveBeenCalledTimes(2);
  });

  it('looks at once when asked to, and does not look twice as often from then on', async () => {
    const work = vi.fn(async () => 7000);
    const again = start(work);
    await vi.advanceTimersByTimeAsync(3000);
    await again();
    await again();
    expect(work).toHaveBeenCalledTimes(3);
    await vi.advanceTimersByTimeAsync(6999);
    expect(work).toHaveBeenCalledTimes(3);
    await vi.advanceTimersByTimeAsync(7001);
    expect(work).toHaveBeenCalledTimes(5);
  });

  it('never looks twice at the same time: the second one begins when the first has ended', async () => {
    let atOnce = 0;
    let most = 0;
    const work = vi.fn(async () => {
      most = Math.max(most, ++atOnce);
      await new Promise((done) => setTimeout(done, 500));
      atOnce--;
      return 7000;
    });
    const again = start(work);
    const second = again();
    await vi.advanceTimersByTimeAsync(1000);
    await second;
    expect(work).toHaveBeenCalledTimes(2);
    expect(most).toBe(1);
  });

  it('goes on after a look that failed, only later', async () => {
    const work = vi.fn(async () => {
      if (work.mock.calls.length === 1) throw new Error('no net');
      return 7000;
    });
    start(work);
    await vi.advanceTimersByTimeAsync(14_999);
    expect(work).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(work).toHaveBeenCalledTimes(2);
  });

  it('rests while nobody can see the screen, and looks as soon as somebody can', async () => {
    const work = vi.fn(async () => 7000);
    document.hidden = true;
    start(work);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(work).not.toHaveBeenCalled();
    document.hidden = false;
    await vi.advanceTimersByTimeAsync(1000);
    expect(work).toHaveBeenCalledTimes(1);
  });

  it('ends with the screen, also when a button of it is pressed late', async () => {
    const work = vi.fn(async () => 7000);
    const again = start(work);
    await vi.advanceTimersByTimeAsync(0);
    page.live = false;
    await vi.advanceTimersByTimeAsync(60_000);
    await again();
    expect(work).toHaveBeenCalledTimes(1);
    expect(vi.getTimerCount()).toBe(0);
  });
});
