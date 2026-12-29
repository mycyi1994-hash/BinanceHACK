import { describe, expect, it } from 'vitest';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { ROUND_AMOUNTS, amountTie, asTyped, isRound, nearlyAll, restTie, timeTie } from '../src/core/hiding.js';
import { type Lang, datesIn } from '../src/core/lang.js';
import { foundIn, standsIn } from '../src/core/outside.js';
import { alertsReached, clockIn, dayBegan, dayIn, isZone, nextDue } from '../src/core/schedule.js';
import { KEEP, type Step, missingIn, recent } from '../src/core/trail.js';

const chain = chainOf(SNAPSHOT);

describe('what ties two steps together', () => {
  it('goes by the very numbers that the page and the chat name', () => {
    const level = (others: number | undefined, minutes: number) => timeTie(minutes, others).level;
    expect([level(0, 600), level(1, 600)]).toEqual(['easy', 'possible']);
    expect([level(500, 29), level(500, 30)]).toEqual(['easy', 'hard']);
    expect([level(9, 600), level(10, 600)]).toEqual(['possible', 'hard']);
    // Where nobody could count, it takes six hours instead of half an hour, and never gets hard.
    expect([level(undefined, 359), level(undefined, 360), level(undefined, 60_000)]).toEqual(['easy', 'possible', 'possible']);
  });
  it('says why: nobody else there, minutes apart, few others, or a crowd', () => {
    expect(timeTie(9 * 60, 0)).toEqual({ level: 'easy', clue: 'alone', minutes: 540, others: 0 });
    expect([timeTie(1, 0), timeTie(60, 0), timeTie(300, 3), timeTie(2880, 24), timeTie(400)].map((t) => t.clue)).toEqual(['soon', 'alone', 'few', 'crowd', 'few']);
  });
  it('knows a number again, also when AnomaPay’s few cents are taken off it or stand on top', () => {
    const part = (amount: number, whole: number, withFee?: boolean) => amountTie({ amount, cash: amount, withFee }, whole)?.part;
    // All of what came in: as it stands in the public record, and as it left the account.
    expect([part(9.89, 9.945), part(9.945, 9.945, true), part(137.36, 137.42), part(0.944, 0.999)]).toEqual([1, 1, 1, 1]);
    // Exactly a half, three quarters, a quarter: alone, and with the fee on top.
    expect([part(6.71, 13.42), part(6.765, 13.42, true), part(10.065, 13.42), part(3.355, 13.42)]).toEqual([0.5, 0.5, 0.75, 0.25]);
    // Of a coin nobody knows the price of, a hundredth may be the fee.
    expect(amountTie({ amount: 99_100 }, 100_000)).toEqual({ level: 'easy', clue: 'number', part: 1 });
  });
  it('does not take any number for that', () => {
    const tie = (amount: number, whole: number, withFee?: boolean) => amountTie({ amount, cash: amount, withFee }, whole);
    expect(tie(37.3, 100)).toBeUndefined();
    // More than there was: not this money, or not only this.
    expect(tie(13.6, 13.42)).toEqual({ level: 'possible', clue: 'size' });
    // A fee is only taken off all of it, and only stands on top of a part when it is counted.
    expect(tie(6.66, 13.42)).toBeUndefined();
    expect(tie(6.765, 13.42)).toBeUndefined();
    // The fee is in this one already, so what stayed is more than a fee.
    expect(tie(1.34, 1.4, true)).toEqual({ level: 'possible', clue: 'size' });
    // About as much: up to a tenth less or more.
    expect([89.9, 90.1, 99, 109.9, 110.1].map((n) => tie(n, 100)?.level)).toEqual([undefined, 'possible', 'possible', 'possible', undefined]);
  });
  it('finds nothing in a round number, which many people type', () => {
    expect([5, 7, 7.5, 10, 15, 25, 50, 100, 150, 250, 1_000_000, 0.5].filter((n) => !isRound(n))).toEqual([]);
    expect([7.3, 9.9, 13, 12.5, 37, 99.945, 137, 1_250, 2_288_781].filter((n) => isRound(n))).toEqual([]);
    expect([isRound(25.055), isRound(25.055, 0.004), isRound(24.945, 0.004)]).toEqual([false, true, false]);
    expect(amountTie({ amount: 50, cash: 50 }, 100)).toBeUndefined();
    expect(amountTie({ amount: 50.055, cash: 50.055, withFee: true }, 100)).toBeUndefined();
    // All of a round sum is still about as much.
    expect(amountTie({ amount: 100, cash: 100 }, 100.055)).toEqual({ level: 'possible', clue: 'size' });
    // And what the buttons offer is round.
    expect(ROUND_AMOUNTS.filter((n) => !isRound(n))).toEqual([]);
  });
  it('sees when somebody gives all that was left, and allows for the fees nobody wrote down', () => {
    // 100 came in, 37.2 were traded, and with two fees 62.69 are the rest.
    expect(restTie({ amount: 62.69, cash: 62.69 }, 100 - 37.2, 1)).toEqual({ level: 'easy', clue: 'number', part: 'rest' });
    expect(restTie({ amount: 62.3, cash: 62.3 }, 62.8, 1)).toBeUndefined();
    expect(restTie({ amount: 62.3, cash: 62.3 }, 62.8, 9)).toBeDefined();
    expect(restTie({ amount: 60, cash: 60 }, 60.1, 1)).toBeUndefined();
    expect(restTie({ amount: 62.69, cash: 62.69 }, -3, 1)).toBeUndefined();
    // A round sum with the fee on top, and a number of a coin that somebody could have typed.
    expect(restTie({ amount: 60.055, cash: 60.055, withFee: true }, 60.1, 1)).toBeUndefined();
    // Without a word of a fee it is not 60 and a fee, but the odd number that was left.
    expect(restTie({ amount: 60.055, cash: 60.055 }, 60.1, 1)).toEqual({ level: 'easy', clue: 'number', part: 'rest' });
    expect(restTie({ amount: 1_100_000, cash: 10, coin: true }, 1_100_000, 1)).toBeUndefined();
    expect(restTie({ amount: 1_188_781, cash: 10, coin: true }, 1_188_781, 1)).toEqual({ level: 'easy', clue: 'number', part: 'rest' });
  });
});

describe('numbers that somebody could have typed', () => {
  it('stand in for a share of what is there: of a coin two digits, of cash one that people use', () => {
    expect([1_083_127.3, 541_563.65, 0.0123456, 99.6, 7].map((n) => asTyped(n, true))).toEqual([1_100_000, 540_000, 0.012, 100, 7]);
    expect([49.97, 24.98, 37, 13.7, 61.2, 98.4].map((n) => asTyped(n, false))).toEqual([50, 25, 35, 15, 60, 100]);
    // Never more than there is, when that is asked for.
    expect([1_083_127.3, 99.6, 0.99].map((n) => asTyped(n, true, true))).toEqual([1_000_000, 99, 0.99]);
    expect([49.97, 14.9, 99.9].map((n) => asTyped(n, false, true))).toEqual([45, 12, 95]);
    expect([asTyped(0, true), asTyped(-3, false), asTyped(NaN, true)]).toEqual([0, 0, 0]);
    // A computer counts 0.29 as 28.999999999999996 hundredths, and 57 hundredths as 0.5700000000000001.
    expect([asTyped(0.29, true, true), asTyped(0.57, true)]).toEqual([0.29, 0.57]);
  });
  it('are asked for with "most of it" as well, and leave enough for the fee', () => {
    expect([nearlyAll(1_083_127, true, 10), nearlyAll(99.945, false, 99.945), nearlyAll(100, false, 100)]).toEqual([1_000_000, 95, 95]);
    // The fee is ten cents at most. Of half a dollar that is a fifth, and of five cents nothing is left.
    expect([nearlyAll(50_000, true, 0.5), nearlyAll(0.5, false, 0.5), nearlyAll(0.05, false, 0.05)]).toEqual([40_000, 0.4, 0]);
    expect(nearlyAll(50_000, true)).toBe(48_000);
  });
  it('never give a step away, whatever was bought and whatever it cost, from a dollar on', () => {
    // A row of numbers that looks like chance and is the same every time.
    let seed = 7;
    const chance = () => (seed = (seed * 48_271) % 2_147_483_647) / 2_147_483_647;
    const easy: string[] = [];
    for (let i = 0; i < 4000; i++) {
      const price = 10 ** (chance() * 9 - 6);
      const spent = 4 + chance() * 200;
      const coin = i % 2 === 0;
      const [had, worth] = coin ? [spent / price, spent] : [spent, spent];
      const steps = [had * 0.25, had * 0.5].map((n) => asTyped(n, coin)).concat(nearlyAll(had, coin, worth));
      for (const amount of steps) {
        if (!(amount > 0) || amount > had) easy.push(`${amount} of ${had}: more than there is, or nothing`);
        const cash = (worth * amount) / had;
        // As the public record has it, and as the account's own records have it: with the fee.
        const inPublic = amountTie({ amount, cash, coin }, had);
        const own = amountTie({ amount: amount * (1 + 0.055 / cash), cash, coin, withFee: true }, had);
        if (inPublic?.level === 'easy' || own?.level === 'easy') easy.push(`${amount} of ${had}: ${JSON.stringify([inPublic, own])}`);
      }
    }
    expect(easy).toEqual([]);
  });
  it('are no excuse for the very number that was bought, or for an odd one next to it', () => {
    // 1,100,000 were bought, and 1,100,000 are sold. Only a number that many people type says nothing by itself.
    expect(amountTie({ amount: 1_100_000, cash: 10, coin: true }, 1_100_000)).toEqual({ level: 'easy', clue: 'number', part: 1 });
    expect(amountTie({ amount: 1_000_000, cash: 10, coin: true }, 1_000_000)).toEqual({ level: 'possible', clue: 'size' });
    expect(amountTie({ amount: 1_083_127, cash: 10, coin: true }, 1_083_127)).toEqual({ level: 'easy', clue: 'number', part: 1 });
    expect(amountTie({ amount: 541_563, cash: 5, coin: true }, 1_083_127)).toEqual({ level: 'easy', clue: 'number', part: 0.5 });
    expect(amountTie({ amount: 13, cash: 13 }, 26)).toEqual({ level: 'easy', clue: 'number', part: 0.5 });
    // 540,000 and a fee, or 541,563 and none? The account's own records do not tell.
    expect(amountTie({ amount: 541_563, cash: 5, coin: true, withFee: true }, 1_083_127)).toEqual({ level: 'possible', clue: 'number', part: 0.5 });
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

  it('does not find the trader in a trade', () => {
    expect(standsIn({ input: '0xdeadbeef' }, swap, [me])).toBe(false);
  });
  it('finds the person’s address wherever it hides', () => {
    const tx = { input: '0x' };
    const log = { address: usdt, topics: [T, pad(maker), pad(pot)], data: units(10n ** 18n) };
    const without = { ...swap, logs: [log] };
    const hidden: Record<string, [typeof tx, typeof swap]> = {
      'as the sender': [tx, { ...without, from: me }],
      'as the target': [tx, { ...without, to: me }],
      'in the data sent along': [{ input: `0x1234${me.slice(2)}99` }, without],
      'in a transfer': [tx, { ...without, logs: [log, { ...log, topics: [T, pad(me), pad(pot)] }] }],
      'as the contract that wrote a log': [tx, { ...without, logs: [{ ...log, address: me }] }],
      'in what a log says': [tx, { ...without, logs: [{ ...log, data: `${units(1n)}${pad(me).slice(2)}` }] }],
    };
    for (const [where, [sent, receipt]] of Object.entries(hidden)) expect(standsIn(sent, receipt, [me.toUpperCase().replace('0X', '0x')]), where).toBe(true);
    expect(standsIn(tx, without, [me, ''])).toBe(false);
  });
  it('asks for nothing that the answer does not need: a node that has the trade and not its block will do', async () => {
    const has: Record<string, unknown> = { eth_getTransactionByHash: { input: '0x' }, eth_getTransactionReceipt: swap };
    const node = async (_: unknown, o?: RequestInit) => {
      expect([o!.method, o!.headers]).toEqual(['POST', { 'content-type': 'application/json' }]);
      return Response.json({ jsonrpc: '2.0', id: 1, result: has[JSON.parse(String(o!.body)).method] ?? null });
    };
    expect([await foundIn(`0x${'1'.repeat(64)}`, [me], node as typeof fetch), await foundIn(`0x${'1'.repeat(64)}`, [relayer], node as typeof fetch)]).toEqual([false, true]);
    // Where nobody has it, the last one's own word for that is told.
    const deaf = async (url: string) => Response.json({ error: { message: `${new URL(url).hostname} is busy` } });
    await expect(foundIn(`0x${'1'.repeat(64)}`, [me], deaf as typeof fetch)).rejects.toThrow('bsc.api.pocket.network is busy');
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
    expect(clockIn('UTC', at('2026-12-22T00:05:00Z'))).toMatchObject({ hour: 0, minute: 5 });
    // Clocks are kept, so one must not be taken for another. And not without end, whatever zones are named.
    const seoul = datesIn('en', { timeZone: 'Asia/Seoul', hour: '2-digit' });
    expect(datesIn('en', { timeZone: 'Asia/Seoul', hour: '2-digit' })).toBe(seoul);
    expect(['en', 'ko'].map((lang) => datesIn(lang as Lang, { timeZone: 'UTC', month: 'long' }).format(0))).toEqual(['January', '1월']);
    for (let i = 0; i < 2048; i++) datesIn('en', { timeZone: [...'europe/berlin'].map((c, bit) => ((i >> bit) & 1 ? c.toUpperCase() : c)).join('') });
    expect(datesIn('en', { timeZone: 'Asia/Seoul', hour: '2-digit' })).not.toBe(seoul);
    expect(isZone('Asia/Seoul')).toBe(true);
    expect(isZone('Mars/Olympus')).toBe(false);
  });
  it('knows when that day began, also on the days clocks change, and always on a quarter of an hour', () => {
    const began = (zone: string, now: string) => new Date(dayBegan(zone, at(now))).toISOString().slice(0, 16);
    expect(began('Asia/Seoul', '2026-12-22T16:00:00Z')).toBe('2026-12-22T15:00');
    expect(began('Asia/Seoul', '2026-12-22T14:59:59Z')).toBe('2026-12-21T15:00');
    expect(began('Asia/Seoul', '2026-12-22T15:00:00Z')).toBe('2026-12-22T15:00');
    expect(began('Asia/Kathmandu', '2026-12-22T03:00:00Z')).toBe('2026-12-21T18:15');
    // The long day in October and the short one in March, seen from their evenings.
    expect(began('Europe/Berlin', '2026-10-25T22:00:00Z')).toBe('2026-10-24T22:00');
    expect(began('Europe/Berlin', '2026-03-29T20:00:00Z')).toBe('2026-03-28T23:00');
    // In Cairo this day has no midnight: it begins at one o'clock.
    expect(began('Africa/Cairo', '2026-04-24T09:00:00Z')).toBe('2026-04-23T22:00');
    for (const zone of Intl.supportedValuesOf('timeZone')) expect(dayBegan(zone, at('2026-12-22T16:00:00Z')) % 900_000, zone).toBe(0);
  });
  it('tells which price alerts have been reached', () => {
    const alert = (when: 'above' | 'below', price: number) => ({ id: when, symbol: 'PEPE', when, price, from: 5 });
    expect(alertsReached([alert('above', 6), alert('below', 4)], () => 6).map((h) => h.alert.id)).toEqual(['above']);
    expect(alertsReached([alert('above', 6), alert('below', 4)], () => 3.9).map((h) => h.alert.id)).toEqual(['below']);
    expect(alertsReached([alert('above', 6)], () => undefined)).toEqual([]);
    // Reached before, and not told yet: it stays reached, but what is said of now is the price of now. Without one there is nothing to say.
    const earlier = { ...alert('above', 6), hitAt: 1 };
    expect(alertsReached([earlier], () => 4)).toEqual([{ alert: earlier, price: 4 }]);
    expect(alertsReached([earlier], () => undefined)).toEqual([]);
  });
});

describe('the trail of an account', () => {
  const minute = 60_000;
  const trade = (i: number): Step => ({ kind: 'trade', at: i * minute, paid: { symbol: 'USDT', amount: 1 }, got: { symbol: 'PEPE', amount: 1 }, hash: `0x${i}` });
  const came = (i: number): Step => ({ kind: 'in', at: i * minute, got: { symbol: 'USDT', amount: 100 }, hash: `0x${i}` });
  const hashes = (steps: Step[]) => steps.map((s) => s.hash);

  it('keeps the newest steps, a thousand of them, and the last money that had come in before, however long ago that was', () => {
    const busy = Array.from({ length: KEEP + 10 }, (_, i) => trade(i + 10));
    expect(KEEP).toBe(1000);
    expect(hashes(recent([...busy].reverse()))).toEqual(hashes(busy.slice(-KEEP)));
    // How well a trade is hidden is worked out from that arrival. Without it the answer would be a guess.
    const kept = recent([came(1), came(2), ...busy]);
    expect([kept.length, kept[0].hash, kept[1].hash, kept.at(-1)!.hash]).toEqual([KEEP + 1, '0x2', '0x20', `0x${KEEP + 19}`]);
    // Also where more has come in since: the trades before that are held against it.
    expect(hashes(recent([came(1), ...busy, came(5000)]))).toEqual(['0x1', ...hashes(busy.slice(1 - KEEP)), '0x5000']);
  });

  it('knows which steps on the chain are new to it, also when it has dropped older ones', () => {
    const steps = [came(1), ...Array.from({ length: KEEP + 10 }, (_, i) => trade(i + 10))];
    expect(missingIn([], steps)).toEqual(steps);
    expect(missingIn(steps.slice(0, 5), steps.slice(0, 7))).toEqual(steps.slice(5, 7));
    // A full trail has forgotten steps 10 to 19. They are old, not new.
    const full = recent(steps);
    expect(missingIn(full, steps)).toEqual([]);
    expect(hashes(missingIn(full, [...steps, trade(5000)]))).toEqual(['0x5000']);
    // One that was known as money coming in, and now it turns out that something was paid for it. Not the other way round.
    expect(missingIn([came(1), came(2)], [came(1), trade(2)])).toEqual([trade(2)]);
    expect(missingIn([came(1), trade(2)], [came(1), came(2)])).toEqual([]);
  });
});
