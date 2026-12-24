// What the phone remembers of its own steps beyond what the account's records can tell.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Step } from '../src/core/trail.js';
import { dropNotes, inPublic, noteOf, writeNote } from '../miniapp/src/notes.js';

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
