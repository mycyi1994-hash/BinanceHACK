// The time that a phone goes by when its own clock is wrong (miniapp/src/clock.ts).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { clockTrouble } from '../src/bot/clock.js';

const HOUR = 3_600_000;
/** `performance.now()` is a clock that nobody can set, so here it tells the true time. The phone's own is `Date.now()`. */
const START = Date.UTC(2026, 11, 23, 9);
const truth = () => START + performance.now();
/** Somebody sets the phone's clock, so that it is off by this much. */
const setOff = (ms: number) => vi.setSystemTime(Math.round(truth() + ms));
const pass = (ms: number) => vi.advanceTimersByTimeAsync(ms);

/** The server that the page came from. The question takes `there` to reach it, the answer takes `back`. */
const server = { asked: [] as Array<[url: string, init: RequestInit]>, there: 40, back: 40, answers: 'time' as 'time' | 'nothing' | 'broken' | 'silence' | string };
async function served(url: string, init: RequestInit): Promise<Response> {
  server.asked.push([url, init]);
  await new Promise((ok) => setTimeout(ok, server.there));
  if (server.answers === 'silence') return new Promise(() => undefined);
  if (server.answers === 'broken') throw new TypeError('Failed to fetch');
  const date = server.answers === 'time' ? new Date(truth()).toUTCString() : server.answers;
  await new Promise((ok) => setTimeout(ok, server.back));
  return new Response(null, { headers: server.answers === 'nothing' ? {} : { date } });
}

/** The app is opened. */
async function open() {
  vi.resetModules();
  return import('../miniapp/src/clock.js');
}

beforeEach(() => {
  vi.useFakeTimers({ now: START });
  Object.assign(server, { asked: [], there: 40, back: 40, answers: 'time' });
  vi.stubGlobal('location', { pathname: '/app/' });
  vi.stubGlobal('fetch', served);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('the time on the server', () => {
  it('is held against the chain’s and against Telegram’s, and whoever runs the bot hears when it is so wrong that trades fail', () => {
    // A block is a second or two old when it is read, and a node may be a little behind. That is no fault of the clock.
    const off = (ms: number, telegram: number | undefined = ms) => clockTrouble(START, START + ms, telegram);
    for (const seconds of [0, 2, -2, 60, -19, 119]) expect(off(seconds * 1000), `${seconds}`).toBeUndefined();
    expect(off(-30_000)).toMatch(/^It is about 30 seconds behind\. /);
    expect(off(-HOUR)).toMatch(/^It is about 60 minutes behind\. /);
    expect(off(5 * HOUR)).toMatch(/^It is about 300 minutes ahead\. /);
    // Only the node is behind, or only Telegram was slow: then it is not the clock of this server. Nor is that known while Telegram has said nothing yet.
    for (const telegram of [0, 1_500, -19_000, 119_000]) for (const ms of [15 * 60_000, -60_000]) expect(off(ms, telegram), `${ms} ${telegram}`).toBeUndefined();
    expect(off(0, 15 * 60_000)).toBeUndefined();
    expect(clockTrouble(START, START + HOUR, undefined)).toBeUndefined();
  });
});

describe('the time on a phone', () => {
  it('is its own as long as nobody has asked', async () => {
    const clock = await open();
    setOff(3 * HOUR);
    await pass(60_000);
    expect(clock.now()).toBe(Date.now());
    await clock.sureOfTime();
    expect(server.asked).toEqual([]);
  });

  it('stays as it is when it is right to the second or so, however long the answer takes', async () => {
    for (const off of [0, 900, -900, 1_900, -1_900]) {
      for (const [there, back] of [[5, 5], [2_000, 100], [100, 2_000], [4_000, 4_000]]) {
        Object.assign(server, { there, back });
        const clock = await open();
        setOff(off);
        void clock.checkClock();
        await pass(there + back);
        expect(clock.now(), `${off} ${there} ${back}`).toBe(Date.now());
      }
    }
  });

  it('is the server’s when the phone’s own is wrong, as exactly as the answer allows', async () => {
    for (const off of [-3 * HOUR, 5 * HOUR, -40_000, 40_000, -400 * 24 * HOUR]) {
      // Whole seconds are all a server says, so half a second is always left over.
      for (const [there, back, near] of [[5, 5, 510], [300, 300, 800], [2_000, 100, 1_550], [100, 2_000, 1_550]]) {
        Object.assign(server, { there, back });
        await pass(370);
        const clock = await open();
        setOff(off);
        void clock.checkClock();
        await pass(there + back);
        expect(Math.abs(clock.now() - truth()), `${off} ${there} ${back}`).toBeLessThanOrEqual(near);
        // And it goes on from there.
        await pass(HOUR);
        expect(Math.abs(clock.now() - truth())).toBeLessThanOrEqual(near);
      }
    }
  });

  it('makes nothing old as long as nobody has said what time it is: a phone may be hours ahead', async () => {
    const LOCK = 10 * 60_000;
    const written = truth();
    await pass(60_000);
    server.answers = 'broken';
    const clock = await open();
    setOff(3 * HOUR);
    // As long as nobody has asked, the phone's own clock counts.
    expect(clock.isPast(written, LOCK)).toBe(true);
    void clock.checkClock();
    expect(clock.isPast(written, LOCK)).toBe(false);
    await pass(80);
    expect(clock.isPast(written, LOCK)).toBe(false);
    server.answers = 'time';
    await pass(31_000);
    clock.now();
    await pass(80);
    expect(clock.isPast(written, LOCK)).toBe(false);
    await pass(LOCK);
    expect(clock.isPast(written, LOCK)).toBe(true);
  });

  it('does not keep anything waiting for ever: what this page has lived through is past in any case', async () => {
    server.answers = 'broken';
    const clock = await open();
    const opened = performance.now();
    const written = truth();
    void clock.checkClock();
    await pass(9 * 60_000);
    expect(clock.isPast(written, 10 * 60_000)).toBe(performance.now() >= 10 * 60_000);
    await pass(60_001);
    expect([clock.isPast(written, 10 * 60_000), performance.now() - opened > 10 * 60_000]).toEqual([true, true]);
  });

  it('is asked for once at a time, of the page’s own server, with nothing about this phone in the question', async () => {
    const clock = await open();
    setOff(-3 * HOUR);
    const both = [clock.checkClock(), clock.checkClock()];
    await pass(80);
    await Promise.all(both);
    expect(server.asked).toHaveLength(1);
    void clock.checkClock();
    await pass(80);
    const addresses = server.asked.map(([url]) => url);
    // An address that was never asked before gets no answer that was kept from an earlier time.
    expect(new Set(addresses).size).toBe(2);
    for (const [url, init] of server.asked) {
      expect(url).toMatch(/^\/app\/\?time=0\.\d+$/);
      expect(init).toEqual({ method: 'HEAD', cache: 'no-store', signal: expect.any(AbortSignal) });
    }
  });

  it('is asked for again when the clock has jumped, and only then', async () => {
    const clock = await open();
    void clock.checkClock();
    await pass(80);
    for (let i = 0; i < 100; i++, await pass(10 * 60_000)) clock.now();
    expect(server.asked).toHaveLength(1);
    // Somebody sets it back by three hours while the app is open.
    setOff(-3 * HOUR);
    clock.now();
    await pass(80);
    expect(Math.abs(clock.now() - truth())).toBeLessThan(600);
    expect(server.asked).toHaveLength(2);
    // And puts it right again.
    setOff(0);
    clock.now();
    await pass(80);
    expect([clock.now(), server.asked.length]).toEqual([Date.now(), 3]);
  });

  it('stays what was known when no answer comes, and is asked for again half a minute later', async () => {
    const clock = await open();
    setOff(-3 * HOUR);
    void clock.checkClock();
    await pass(80);
    for (const answers of ['broken', 'silence']) {
      server.asked = [];
      server.answers = answers;
      void clock.checkClock();
      await pass(10_100);
      expect(Math.abs(clock.now() - truth()), answers).toBeLessThan(600);
      await pass(answers === 'broken' ? 19_000 : 29_000);
      clock.now();
      expect(server.asked, answers).toHaveLength(1);
      server.answers = 'time';
      await pass(2_000);
      clock.now();
      await pass(80);
      expect(server.asked, answers).toHaveLength(2);
      await pass(60_000);
      clock.now();
      expect(server.asked, answers).toHaveLength(2);
    }
  });

  it('is not asked for over and over at a server that names none', async () => {
    for (const answers of ['nothing', 'tomorrow']) {
      Object.assign(server, { asked: [], answers });
      const clock = await open();
      setOff(-3 * HOUR);
      void clock.checkClock();
      await pass(80);
      expect(clock.now(), answers).toBe(Date.now());
      await pass(10 * 60_000);
      clock.now();
      expect(server.asked, answers).toHaveLength(1);
    }
  });

  it('is waited for before something is signed, but not for long', async () => {
    const clock = await open();
    setOff(-3 * HOUR);
    void clock.checkClock();
    const at: number[] = [];
    const began = performance.now();
    const waits = (ms?: number) => clock.sureOfTime(ms).then(() => void at.push(performance.now() - began));
    const first = waits();
    await pass(80);
    await first;
    expect(Math.abs(clock.now() - truth())).toBeLessThan(600);
    // Nothing is on its way now, so nobody waits.
    await waits();
    server.answers = 'silence';
    void clock.checkClock();
    void waits();
    void waits(500);
    await pass(4_000);
    expect(at).toEqual([80, 80, 580, 3_080]);
  });

  it('is asked for right before something is signed when the clock has jumped, and nobody has looked at it since', async () => {
    const clock = await open();
    void clock.checkClock();
    await pass(80);
    setOff(-3 * HOUR);
    const sure = clock.sureOfTime();
    await pass(80);
    await sure;
    expect(server.asked).toHaveLength(2);
    expect(Math.abs(clock.now() - truth())).toBeLessThan(600);
  });

  it('that lies ahead was written down by a wrong clock, and is past by just as much', async () => {
    const clock = await open();
    expect([clock.ago(Date.now() - 5_000), clock.ago(Date.now() + 5_000), clock.ago(Date.now())]).toEqual([5_000, 5_000, 0]);
  });
});
