// The money in a hidden account lies in pieces, like notes in a purse: every deposit, every trade
// and every payment that comes in makes one. This decides which pieces a payment uses up.
//
// The toolkit picks for itself, but it tries out every combination on the way: with thirty pieces
// that held a phone still for twenty seconds. Given only the pieces chosen here it has nothing
// left to try.
import { InsufficientResourcesError } from '@anomaorg/anoma-app-sdk';
import type { ChainSettings } from './config.js';

interface Piece {
  quantity: bigint;
}

/** The payment would use up more pieces than AnomaPay takes in one request. */
export class TooManyPieces extends Error {
  /** `reach`: the most that one request can carry, fee included, in the token's smallest unit. */
  constructor(readonly reach: bigint) {
    super('Too many pieces for one request');
    this.name = 'TooManyPieces';
  }
}

/** Records in a request next to the pieces it uses up: what leaves, the fee, the change, for a trade the three of the trade itself, and for BNB that is unwrapped on its way the one that does it. */
const BESIDE = { trade: 6, payment: 3, unwrapping: 4 };
/** AnomaPay's settings name the most records one request may have. The figure is from 2026-12-22, for the case that they stop naming it. */
const MOST_RECORDS = 50;
export const mostPieces = (chain: ChainSettings, kind: keyof typeof BESIDE): number => Math.max(1, (chain.settings?.maxResources ?? MOST_RECORDS) - BESIDE[kind]);

const largestFirst = <T extends Piece>(pieces: T[]): T[] => [...pieces].sort((a, b) => (a.quantity < b.quantity ? 1 : a.quantity > b.quantity ? -1 : 0));

/** The most that `most` pieces can pay together. */
export const reachOf = (pieces: Piece[], most: number): bigint => largestFirst(pieces).slice(0, most).reduce((sum, p) => sum + p.quantity, 0n);

/** How many combinations are looked at in the search for pieces that fit exactly. */
const TRIES = 20_000;

/** At most `size` pieces that add up to exactly `target`, the fewest first. Gives up after `TRIES`. */
function exactly<T extends Piece>(sorted: T[], target: bigint, size: number): T[] | undefined {
  // Each with the most that can still come from its place in the row onwards.
  let sum = 0n;
  const row = [...sorted].reverse().map((piece) => ({ piece, most: (sum += piece.quantity) })).reverse();
  let tries = 0;
  const taken: T[] = [];
  const search = (from: number, left: bigint, open: number): boolean => {
    if (open === 0) return left === 0n;
    for (let i = from; i <= row.length - open; i++) {
      const here = row[i];
      if (!here || here.most < left || ++tries > TRIES) return false;
      if (here.piece.quantity > left) continue;
      taken.push(here.piece);
      if (search(i + 1, left - here.piece.quantity, open - 1)) return true;
      taken.pop();
    }
    return false;
  };
  for (let n = 1; n <= Math.min(size, sorted.length) && tries <= TRIES; n++) if (search(0, target, n)) return taken;
  return undefined;
}

/**
 * The fewest pieces that cover `target`. Pieces that fit exactly win over pieces that leave change,
 * because the change is one more record to prove.
 */
export function choosePieces<T extends Piece>(pieces: T[], target: bigint, most = Infinity): T[] {
  const sorted = largestFirst(pieces);
  let sum = 0n;
  let n = 0;
  for (const { quantity } of sorted) {
    if (sum >= target) break;
    sum += quantity;
    n++;
  }
  if (sum < target) throw new InsufficientResourcesError(target, sum);
  // The largest ones first is the fewest there can be, so with more than allowed there is no way.
  if (n > most) throw new TooManyPieces(reachOf(sorted, most));
  if (sum === target) return sorted.slice(0, n);
  return exactly(sorted, target, Math.min(n + 1, most)) ?? sorted.slice(0, n);
}
