import { describe, expect, it } from 'vitest';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { howHidden } from '../src/core/hiding.js';
import { readRecord } from '../src/core/outside.js';
import { alertsReached, clockIn, dayIn, isZone, nextDue } from '../src/core/schedule.js';
import { type Step, missingIn, recent } from '../src/core/trail.js';

const chain = chainOf(SNAPSHOT);
const MIN = 60_000;
const HOUR = 60 * MIN;

describe('how easily a stranger could guess', () => {
  const now = Date.UTC(2026, 11, 22, 12);
  it('says so plainly when nobody else used AnomaPay in between, however long that was', () => {
    expect(howHidden({ at: now, cash: 0.1 }, [{ at: now - 86_000, amount: 1 }], 0)).toEqual({ level: 'easy', why: 'nobody-else', minutes: 1, others: 0 });
    expect(howHidden({ at: now, cash: 5 }, [{ at: now - 9 * HOUR, amount: 100 }], 2).level).toBe('easy');
  });
  it('counts a trade minutes after the deposit as easy, and the same amount as possible', () => {
    expect(howHidden({ at: now, cash: 5 }, [{ at: now - 10 * MIN, amount: 100 }], 40)).toMatchObject({ level: 'easy', why: 'minutes-after' });
    expect(howHidden({ at: now, cash: 99 }, [{ at: now - 5 * HOUR, amount: 100 }], 400)).toMatchObject({ level: 'possible', why: 'same-amount' });
  });
  it('gets better with company, and never claims "hard" without having counted it', () => {
    expect(howHidden({ at: now, cash: 5 }, [{ at: now - 5 * HOUR, amount: 100 }], 30)).toMatchObject({ level: 'possible', why: 'few-others' });
    expect(howHidden({ at: now, cash: 5 }, [{ at: now - 48 * HOUR, amount: 100 }], 240)).toMatchObject({ level: 'hard', why: 'mixed-in' });
    expect(howHidden({ at: now, cash: 5 }, [{ at: now - 48 * HOUR, amount: 100 }])).toMatchObject({ level: 'possible' });
  });
  it('changes its mind at the very numbers that the page and the chat name', () => {
    const level = (others: number | undefined, minutes: number, cash = 5) => howHidden({ at: now, cash }, [{ at: now - minutes * MIN, amount: 100 }], others).level;
    expect([level(4, 600), level(5, 600)]).toEqual(['easy', 'possible']);
    expect([level(500, 29), level(500, 30)]).toEqual(['easy', 'hard']);
    // Where nobody could count, it takes six hours instead of half an hour.
    expect([level(undefined, 359), level(undefined, 360)]).toEqual(['easy', 'possible']);
    expect([level(99, 600), level(100, 600)]).toEqual(['possible', 'hard']);
    // About the same amount: up to a tenth less or more.
    expect([89.9, 90, 100, 110, 110.1].map((cash) => level(500, 600, cash))).toEqual(['hard', 'possible', 'possible', 'possible', 'hard']);
  });
  it('looks at the last deposit before the trade, not one after it', () => {
    expect(howHidden({ at: now, cash: 5 }, [{ at: now + HOUR, amount: 5 }, { at: now - 20 * HOUR, amount: 50 }], 300).level).toBe('hard');
    expect(howHidden({ at: now, cash: 5 }, []).why).toBe('no-deposit');
  });
});

describe('reading a trade the way a stranger does', () => {
  // Shaped like a real AnomaPay swap on BNB Chain, with made-up parties and amounts.
  const T = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
  const pad = (a: string) => `0x${'0'.repeat(24)}${a.slice(2).toLowerCase()}`;
  const units = (n: bigint) => `0x${n.toString(16).padStart(64, '0')}`;
  const usdt = chain.tokens.find((t) => t.symbol === 'USDT')!.address;
  const pepe = chain.tokens.find((t) => t.symbol === 'PEPE')!.address;
  const pot = chain.forwarderAddress;
  const inner = chain.genericCallForwarderAddress;
  const relayer = `0x${'ab'.repeat(20)}`;
  const maker = `0x${'cd'.repeat(20)}`;
  const me = `0x${'1f'.repeat(20)}`;
  const swap = {
    from: relayer, to: chain.protocolAdapterAddress, blockNumber: '0x1',
    logs: [
      { address: usdt, topics: [T, pad(pot), pad(inner)], data: units(10n * 10n ** 18n) },
      { address: usdt, topics: [T, pad(inner), pad(maker)], data: units(10n * 10n ** 18n) },
      { address: pepe, topics: [T, pad(maker), pad(inner)], data: units(2_320_185n * 10n ** 18n) },
      { address: pepe, topics: [T, pad(inner), pad(pot)], data: units(2_311_904n * 10n ** 18n) },
    ],
  };

  it('finds what was traded, and that the trader is not named', () => {
    const r = readRecord({ input: '0xdeadbeef' }, swap, 1, chain, [me]);
    expect(r).toMatchObject({ paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 2_311_904 }, sentBy: relayer, mineFound: false });
    expect(r.paidTo).toBeUndefined();
  });
  it('finds the person’s address wherever it hides: in a transfer, a log or the data sent along', () => {
    const deposit = { ...swap, logs: [{ address: usdt, topics: [T, pad(me), pad(pot)], data: units(10n ** 18n) }] };
    expect(readRecord({ input: '0x' }, deposit, 1, chain, [me.toUpperCase().replace('0X', '0x')])).toMatchObject({ got: { symbol: 'USDT', amount: 1 }, mineFound: true });
    expect(readRecord({ input: `0x1234${me.slice(2)}99` }, swap, 1, chain, [me]).mineFound).toBe(true);
    expect(readRecord({ input: '0x' }, swap, 1, chain, ['']).mineFound).toBe(false);
  });
  it('says when money left to an ordinary address, because that is in the open', () => {
    const out = { ...swap, logs: [{ address: usdt, topics: [T, pad(pot), pad(me)], data: units(5n * 10n ** 18n) }] };
    expect(readRecord({ input: '0x' }, out, 1, chain, [me])).toMatchObject({ paid: { symbol: 'USDT', amount: 5 }, paidTo: me, mineFound: true });
  });
});

describe('when a reminder is due', () => {
  const at = (iso: string) => Date.parse(iso);
  it('counts in the person’s own clock', () => {
    // 9:00 in Seoul is midnight UTC.
    expect(nextDue({ every: 'day', hour: 9, minute: 0 }, 'Asia/Seoul', at('2026-12-22T10:00:00Z'))).toBe(at('2026-12-23T00:00:00Z'));
    expect(nextDue({ every: 'day', hour: 9, minute: 0 }, 'UTC', at('2026-12-22T08:59:00Z'))).toBe(at('2026-12-22T09:00:00Z'));
    expect(nextDue({ every: 'week', weekday: 5, hour: 15, minute: 30 }, 'Asia/Seoul', at('2026-12-22T00:00:00Z'))).toBe(at('2026-12-25T06:30:00Z'));
    expect(nextDue({ every: 'month', monthday: 5, hour: 9, minute: 0 }, 'UTC', at('2026-12-22T00:00:00Z'))).toBe(at('2027-01-05T09:00:00Z'));
  });
  it('is never the same moment again, and survives the days clocks change', () => {
    const plan = { every: 'day', hour: 9, minute: 0 } as const;
    const first = nextDue(plan, 'UTC', at('2026-12-22T09:00:00Z'));
    expect(first).toBe(at('2026-12-23T09:00:00Z'));
    // New York moves its clocks on 8 March 2026: 9:00 is 14:00 UTC the day before and 13:00 UTC after.
    expect(nextDue(plan, 'America/New_York', at('2026-03-07T10:00:00Z'))).toBe(at('2026-03-07T14:00:00Z'));
    expect(nextDue(plan, 'America/New_York', at('2026-03-07T15:00:00Z'))).toBe(at('2026-03-08T13:00:00Z'));
  });
  it('comes an hour later, not earlier, in the night whose clocks jump over it, and once in the night that has it twice', () => {
    const plan = { every: 'day', hour: 2, minute: 30 } as const;
    // New York, 8 March 2026: after 1:59 comes 3:00. In Berlin that is on 28 March 2027.
    expect(nextDue(plan, 'America/New_York', at('2026-03-07T12:00:00Z'))).toBe(at('2026-03-08T07:30:00Z'));
    expect(nextDue(plan, 'Europe/Berlin', at('2027-03-27T12:00:00Z'))).toBe(at('2027-03-28T01:30:00Z'));
    expect(nextDue(plan, 'America/New_York', at('2026-03-08T07:30:00Z'))).toBe(at('2026-03-09T06:30:00Z'));
    // Berlin, 25 October 2026: 2:30 comes twice.
    const once = nextDue(plan, 'Europe/Berlin', at('2026-10-24T12:00:00Z'));
    expect(clockIn('Europe/Berlin', once)).toMatchObject({ day: 25, hour: 2, minute: 30 });
    expect(clockIn('Europe/Berlin', nextDue(plan, 'Europe/Berlin', once))).toMatchObject({ day: 26, hour: 2, minute: 30 });
  });
  it('names the day a person is in', () => {
    expect(dayIn('Asia/Seoul', at('2026-12-22T16:00:00Z'))).toBe('2026-12-23');
    expect(dayIn('UTC', at('2026-12-22T16:00:00Z'))).toBe('2026-12-22');
    expect(clockIn('UTC', at('2026-12-22T00:05:00Z'))).toMatchObject({ hour: 0, minute: 5, weekday: 2 });
    expect(isZone('Asia/Seoul')).toBe(true);
    expect(isZone('Mars/Olympus')).toBe(false);
  });
  it('tells which price alerts have been reached', () => {
    const alert = (when: 'above' | 'below', price: number) => ({ id: when, symbol: 'PEPE', when, price, from: 5, setAt: 0 });
    expect(alertsReached([alert('above', 6), alert('below', 4)], () => 6).map((h) => h.alert.id)).toEqual(['above']);
    expect(alertsReached([alert('above', 6), alert('below', 4)], () => 3.9).map((h) => h.alert.id)).toEqual(['below']);
    expect(alertsReached([alert('above', 6)], () => undefined)).toEqual([]);
  });
});

describe('the trail of an account', () => {
  const minute = 60_000;
  const trade = (i: number): Step => ({ kind: 'trade', at: i * minute, paid: { symbol: 'USDT', amount: 1 }, got: { symbol: 'PEPE', amount: 1 }, hash: `0x${i}` });
  const came = (i: number): Step => ({ kind: 'in', at: i * minute, got: { symbol: 'USDT', amount: 100 }, hash: `0x${i}` });
  const hashes = (steps: Step[]) => steps.map((s) => s.hash);

  it('keeps the thirty newest steps, and the last money that came in however long ago that was', () => {
    const busy = Array.from({ length: 40 }, (_, i) => trade(i + 10));
    expect(hashes(recent([...busy].reverse()))).toEqual(hashes(busy.slice(-30)));
    // How well a trade is hidden is worked out from that arrival. Without it the answer would be a guess.
    const kept = recent([came(1), came(2), ...busy]);
    expect([kept.length, kept[0].hash, kept[1].hash, kept.at(-1)!.hash]).toEqual([30, '0x2', '0x21', '0x49']);
    // One that is among the newest anyway takes nobody's place.
    expect(hashes(recent([came(1), ...busy, came(50)]))).toEqual([...hashes(busy.slice(-29)), '0x50']);
  });

  it('knows which steps on the chain are new to it, also when it has dropped older ones', () => {
    const steps = [came(1), ...Array.from({ length: 40 }, (_, i) => trade(i + 10))];
    expect(missingIn([], steps)).toEqual(steps);
    expect(missingIn(steps.slice(0, 5), steps.slice(0, 7))).toEqual(steps.slice(5, 7));
    // A full trail has forgotten steps 10 to 20. They are old, not new.
    const full = recent(steps);
    expect(missingIn(full, steps)).toEqual([]);
    expect(hashes(missingIn(full, [...steps, trade(60)]))).toEqual(['0x60']);
  });
});
