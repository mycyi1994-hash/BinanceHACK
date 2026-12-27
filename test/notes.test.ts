// What the phone remembers of its own steps beyond what the account's records can tell.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { dropNotes, inPublic, movedIn, noteFor, noteOf, paidBefore, spentToday, writeNote } from '../miniapp/src/notes.js';
import type { Step } from '../src/core/trail.js';

const usdt = (amount: number) => ({ symbol: 'USDT', amount });
const at = Date.UTC(2026, 11, 22, 3);

beforeEach(() => {
  const kept = new Map<string, string>();
  vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v) });
});
afterEach(() => void vi.unstubAllGlobals());

describe('the notes of this phone', () => {
  it('say what was at the other end of the money: an ordinary address, another AnomaPay account, or that nobody knows', () => {
    writeNote('0xAA', { kind: 'deposit', at });
    writeNote('0xBB', { kind: 'open', at, to: '0x1111111111111111111111111111111111111111' });
    writeNote('0xCC', { kind: 'hidden', at });
    const past: Step[] = [
      { kind: 'in', at, hash: '0xaa', got: usdt(50) }, { kind: 'in', at, hash: '0xdd', got: usdt(5) },
      { kind: 'out', at, hash: '0xbb', paid: usdt(5) }, { kind: 'out', at, hash: '0xcc', paid: usdt(6) }, { kind: 'out', at, paid: usdt(7) },
    ];
    expect(inPublic(past).map((s) => s.open)).toEqual([true, undefined, true, false, undefined]);
    // The other account on this phone, to which the hidden payment went: the same transaction, seen from there.
    expect(inPublic([{ kind: 'in', at, hash: '0xcc', got: usdt(6) }])[0].open).toBe(false);
  });

  it('take the fee out of what was paid, because it stands in the public record by itself', () => {
    writeNote('0xaa', { kind: 'trade', at, paid: 10 });
    const [noted, other] = ['0xaa', '0xbb'].map((hash): Step => ({ kind: 'trade', at, hash, paid: usdt(10.03), got: { symbol: 'PEPE', amount: 1 }, withFee: true }));
    expect(inPublic([noted, other])).toEqual([{ kind: 'trade', at, hash: '0xaa', paid: usdt(10), got: { symbol: 'PEPE', amount: 1 } }, other]);
    // An older note, which does not say how much was paid: the fee is still in it.
    writeNote('bb', { kind: 'trade', at });
    expect(noteOf('0xbb')).toBeDefined();
    expect(inPublic([other])).toEqual([other]);
  });

  it('tell what was spent since midnight as the bot counts it: buys only, and without the fee', () => {
    vi.useFakeTimers({ now: at });
    try {
      const [midnight, pepe] = [new Date(at).setHours(0, 0, 0, 0), { symbol: 'PEPE', amount: 1 }];
      const step = (kind: Step['kind'], when: number, paid: Step['paid'], hash = '0x77'): Step => ({ kind, at: when, hash, paid, got: pepe });
      writeNote('0x01', { kind: 'trade', at, paid: 100 });
      writeNote('0x02', { kind: 'trade', at, paid: 100 });
      // Two buys of 100, each with a few cents of a fee. With those counted, a third one would go over a limit of 300 a day.
      expect(spentToday([step('trade', midnight, usdt(100.05), '0x01'), step('trade', at, usdt(100.05), '0x02')])).toBe(200);
      expect(spentToday([step('trade', midnight - 1, usdt(100)), step('out', at, usdt(50)), step('trade', at, { symbol: 'PEPE', amount: 7 })])).toBe(0);
    } finally {
      vi.useRealTimers();
    }
  });

  it('know where money was sent from here: the latest first, each place once, and only where money can be sent again', () => {
    const [shop, hidden] = [`0x${'aB'.repeat(20)}`, 'a-whole-anomapay-address'];
    const out = (hash: string | undefined, days: number): Step => ({ kind: 'out', at: at + days * 86_400_000, hash, paid: usdt(20.05), withFee: true });
    writeNote('0x01', { kind: 'open', at, to: shop, paid: 20 });
    writeNote('0x02', { kind: 'hidden', at, to: hidden, paid: 5 });
    writeNote('0x03', { kind: 'open', at, to: shop.toLowerCase(), paid: 7 });
    // As older versions noted it, too short to send anything there.
    writeNote('0x04', { kind: 'hidden', at, to: 'abcdef…uvwxyz' });
    writeNote('0x05', { kind: 'deposit', at });
    const past: Step[] = [out('0x01', 1), out('0x02', 2), out('0x03', 3), out('0x04', 4), { kind: 'in', at, hash: '0x05', got: usdt(5) }, out('0x99', 6), out(undefined, 7)];
    expect(paidBefore(inPublic(past)).map(({ to, step }) => [to, step.hash, step.paid])).toEqual([[shop.toLowerCase(), '0x03', usdt(7)], [hidden, '0x02', usdt(5)]]);
    expect(paidBefore([])).toEqual([]);
  });

  it('of a payment between two accounts on this phone are the payer’s: the other one has sent nothing, and has paid no fee', () => {
    writeNote('0x01', { kind: 'hidden', at, of: 'one', to: 'the-other-account', fee: usdt(0.05), paid: 5, seconds: 40 });
    const [paid, got]: Step[] = [{ kind: 'out', at, hash: '0x01', paid: usdt(5.05) }, { kind: 'in', at, hash: '0x01', got: usdt(5) }];
    expect(paidBefore(inPublic([paid])).map(({ to }) => to)).toEqual(['the-other-account']);
    expect(paidBefore(inPublic([got]))).toEqual([]);
    expect(noteFor(paid)).toEqual(noteOf('0x01'));
    expect(noteFor(got)).toEqual({ kind: 'hidden', at });
    // A deposit has no receiver, and its note is the account's own.
    writeNote('0x02', { kind: 'deposit', at, seconds: 60 });
    expect(noteFor({ kind: 'in', at, hash: '0x02', got: usdt(5) })).toMatchObject({ kind: 'deposit', seconds: 60 });
  });

  it('remember that money was moved out of an ordinary address before, and out of whose', () => {
    writeNote('0xaa', { kind: 'trade', at, of: 'one' });
    writeNote('0xbb', { kind: 'deposit', at, of: 'two' });
    // An older note does not say whose it was, so it says nothing about anybody.
    writeNote('0xcc', { kind: 'deposit', at });
    expect(['one', 'two', '', 'three'].map((of) => movedIn(of))).toEqual([false, true, false, false]);
    // Each address gives its own permission. Where the note does not say, there was only one.
    writeNote('0xdd', { kind: 'deposit', at, of: 'three', from: '0x01' });
    expect([movedIn('three'), movedIn('three', '0x01'), movedIn('three', '0x02'), movedIn('two', '0x02')]).toEqual([true, true, false, true]);
  });

  it('are kept for the newest hundred steps', () => {
    for (let i = 0; i <= 100; i++) writeNote(`0x${i}`, { kind: 'trade', at: at + ((i * 7) % 101) });
    // The oldest is the first one written. All others are still there.
    expect(Array.from({ length: 101 }, (_, i) => i).filter((i) => !noteOf(`0x${i}`))).toEqual([0]);
  });

  it('go with the account they belong to, and with it those that name none', () => {
    writeNote('0xaa', { kind: 'trade', at, of: 'one' });
    writeNote('0xbb', { kind: 'trade', at, of: 'two' });
    writeNote('0xcc', { kind: 'trade', at });
    dropNotes('one');
    expect(['0xaa', '0xbb', '0xcc'].map((h) => noteOf(h)?.of)).toEqual([undefined, 'two', undefined]);
    expect(noteOf('0xcc')).toBeUndefined();
  });

  it('keep what another window has written about the same step', () => {
    writeNote('0xaa', { kind: 'trade', at, seconds: 24 });
    writeNote('0xaa', { kind: 'trade', at, fee: usdt(0.03) });
    expect(noteOf('0xAA')).toEqual({ kind: 'trade', at, seconds: 24, fee: usdt(0.03) });
  });
});
