// Which pieces of an account's money a payment uses up. An account that buys a little every day
// has thirty of them after a month.
import { InsufficientResourcesError, selectUTXOs } from '@anomaorg/anoma-app-sdk';
import { describe, expect, it } from 'vitest';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { TooManyPieces, choosePieces, mostPieces, reachOf } from '../src/core/pieces.js';

const of = (...n: Array<number | bigint>) => n.map((q) => ({ quantity: BigInt(q) }));
const sizes = (chosen: { quantity: bigint }[]) => chosen.map((p) => Number(p.quantity));
const sum = (pieces: { quantity: bigint }[]) => pieces.reduce((s, p) => s + p.quantity, 0n);

describe('choosing pieces', () => {
  it('takes one that fits exactly, then a few that do, then the fewest that cover it', () => {
    expect(sizes(choosePieces(of(5, 50, 12, 7), 12n))).toEqual([12]);
    expect(sizes(choosePieces(of(5, 50, 12, 7), 19n))).toEqual([12, 7]);
    expect(sizes(choosePieces(of(5, 50, 12, 7), 20n))).toEqual([50]);
    expect(sizes(choosePieces(of(5, 50, 12, 7), 60n))).toEqual([50, 12]);
    expect(sizes(choosePieces(of(5, 50, 12, 7), 74n))).toEqual([50, 12, 7, 5]);
    expect(() => choosePieces(of(5, 50, 12, 7), 75n)).toThrow(InsufficientResourcesError);
    expect(() => choosePieces([], 1n)).toThrow(InsufficientResourcesError);
  });

  it('says how much one request can carry when it would take too many', () => {
    const pieces = of(...Array.from({ length: 60 }, () => 10));
    expect(choosePieces(pieces, 440n, 44)).toHaveLength(44);
    expect(() => choosePieces(pieces, 441n, 44)).toThrow(TooManyPieces);
    expect(reachOf(pieces, 44)).toBe(440n);
    expect(() => choosePieces(pieces, 600n, 44)).toThrow(expect.objectContaining({ reach: 440n }));
  });

  it('leaves room for the records AnomaPay adds itself', () => {
    const chain = chainOf(SNAPSHOT);
    expect(chain.settings?.maxResources).toBe(50);
    expect(mostPieces(chain, 'trade')).toBe(44);
    expect(mostPieces(chain, 'payment')).toBe(47);
    expect(mostPieces(chain, 'unwrapping')).toBe(46);
    expect(mostPieces({ ...chain, settings: undefined }, 'trade')).toBe(44);
  });

  it('is quick with many pieces, and leaves the toolkit nothing to try out either', () => {
    // Forty purchases of about the same size, none a round number: the toolkit alone needs minutes for half of it.
    const pieces = of(...Array.from({ length: 40 }, (_, i) => 1_000_000_007n * BigInt(97 + ((i * 37) % 11)) + BigInt(i * i * 31)));
    const started = performance.now();
    for (const [part, whole] of [[1n, 4n], [1n, 2n], [3n, 4n], [99n, 100n]] as const) {
      const target = (sum(pieces) * part) / whole;
      const chosen = choosePieces(pieces, target);
      expect(sum(chosen)).toBeGreaterThanOrEqual(target);
      // None too many: without its smallest piece it would not be enough.
      expect(sum(chosen) - chosen.reduce((least, p) => (p.quantity < least ? p.quantity : least), chosen[0].quantity)).toBeLessThan(target);
      expect(sum(selectUTXOs(chosen, target)!)).toBe(sum(chosen));
    }
    expect(performance.now() - started).toBeLessThan(2000);
  });
});
