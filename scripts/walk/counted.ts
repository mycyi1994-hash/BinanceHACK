// What BNB Chain said about AnomaPay in December 2026: how much lay at its one address, how often
// others put money in or spent some, and how many hidden records there were. The stand-ins for nodes
// and for the bot's own count go by it.
import { CASH_SYMBOL, NETWORK, SNAPSHOT, chainOf } from '../../src/core/config.js';
import type { Mark } from '../../src/core/crowd.js';

/**
 * Hidden records on the chain now, and how many of them came in a day, as counted on the 22nd. `pace`: how often others spend
 * money there: 1 as in that December, 2 twice as often.
 */
export const COUNTED = { total: 11_659, perDay: 18, pace: 1 };
/** How many records there were so many hours ago. */
export const countedAgo = (hours: number, { total, perDay } = COUNTED): number => Math.round(total - (hours * perDay) / 24);

/** Every second day somebody spent 10 USDT, and every 36 hours somebody 1 USDT. The last time was so many hours ago. */
const SPENT = [{ sum: 10, every: 48, last: 18 }, { sum: 1, every: 36, last: 28 }];
/** What others have spent since so many hours ago. */
const spentIn = (hours: number, { pace } = COUNTED): number => SPENT.reduce((n, { sum, every, last }) => n + sum * Math.max(0, Math.floor((hours * pace - last) / every) + 1), 0);

/** What all users together had there on the 24th, roughly. Of the other coins there was next to nothing. */
const OTHERS_HAVE: Record<string, number> = { USDT: 1840, USDC: 1450, NVDAB: 11, SPCXB: 6, AAPLB: 2, XAN: 33_000, 哈基米: 250 };
/** What lies there, by the name of the coin. `own`: how much of it belongs to the person in question. `hours`: so many hours ago. */
export const lying = (symbol: string, own = 0, hours = 0, crowd = COUNTED): number => (OTHERS_HAVE[symbol] ?? 0) + own + (symbol === CASH_SYMBOL ? spentIn(hours, crowd) : 0);

/** The moments at which the bot counts, see `blocksAt` in crowd.ts: so many hours ago. */
const WHEN = [...new Set([...Array.from({ length: 48 }, (_, i) => i / 2), ...Array.from({ length: 84 }, (_, i) => 2 * i), ...Array.from({ length: 140 }, (_, i) => 6 * i)])].sort((a, b) => b - a);
/** The same as a bot would have counted it at these moments, the last of them now. Then it asks for every coin, and before that for the cash. */
export function marksAgo(now: number, own: (symbol: string) => number = () => 0): Mark[] {
  const { tokens } = chainOf(SNAPSHOT, NETWORK);
  return WHEN.map((h) => ({ at: now - h * 3600_000, total: countedAgo(h), there: Object.fromEntries((h ? [CASH_SYMBOL] : tokens.map((t) => t.symbol)).map((s) => [s, lying(s, own(s), h)])) }));
}
