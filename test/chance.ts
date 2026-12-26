// Chance that can be had again: whoever is given the same number gets the same walk. For the tests in
// which somebody presses, types and waits at random. Each of them runs a few walks. For more:
//     SEEDS=500 FROM=1000 npx vitest run test/storm.test.ts

export interface Chance {
  /** From 0 up to 1. */
  next: () => number;
  /** True in this share of all cases. */
  some(share: number): boolean;
  /** A whole number, both ends included. */
  whole(from: number, to: number): number;
  pick<T>(all: readonly T[]): T;
}

/** Mulberry32, by Tommy Ettinger: four lines, and even enough for this. */
export function chanceOf(seed: number): Chance {
  let state = Math.imul(seed, 0x9e3779b1) | 0;
  const next = (): number => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
  const whole = (from: number, to: number) => from + Math.floor(next() * (to - from + 1));
  return { next, whole, some: (share) => next() < share, pick: (all) => all[whole(0, all.length - 1)]! };
}

/** The numbers of the walks to be run: `usual` many, or what stands in SEEDS and FROM. */
export const seeds = (usual: number): number[] => Array.from({ length: Number(process.env.SEEDS) || usual }, (_, i) => (Number(process.env.FROM) || 1) + i);
