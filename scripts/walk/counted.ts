// What BNB Chain said about AnomaPay in December 2026: how much lay at its one address, how often
// others put money in or spent some, and how many hidden records there were. The stand-ins for nodes
// and for the bot's own count go by it.
import { CASH_SYMBOL, NETWORK, SNAPSHOT, chainOf } from '../../src/core/config.js';
import type { Mark } from '../../src/core/crowd.js';

/** Hidden records on the chain now, as counted on the 22nd. `pace`: how often others spend money there: 1 as in that December, 2 twice as often. */
export const COUNTED = { total: 11_659, pace: 1 };

/** Every second day somebody spent 10 USDT, and every 36 hours somebody 1 USDT. The last time was so many hours ago. And once a day a program moves next to nothing. */
const DONE = [{ sum: 10, every: 48, last: 18 }, { sum: 1, every: 36, last: 28 }, { sum: 0, every: 24, last: 5 }];
/** How often one of them has done it since so many hours ago. */
const timesIn = (hours: number, { every, last }: (typeof DONE)[number], { pace } = COUNTED): number => Math.max(0, Math.floor((hours * pace - last) / every) + 1);
/** What others have spent since so many hours ago. */
const spentIn = (hours: number, crowd = COUNTED): number => DONE.reduce((n, who) => n + who.sum * timesIn(hours, who, crowd), 0);
/** How many records there were so many hours ago. Each of these steps has added eight. */
export const countedAgo = (hours: number, crowd = COUNTED): number => crowd.total - 8 * DONE.reduce((n, who) => n + timesIn(hours, who, crowd), 0);

/** What all users together had there on the 24th, roughly. Of the other coins there was next to nothing. */
const OTHERS_HAVE: Record<string, number> = { USDT: 1840, USDC: 1450, NVDAB: 11, SPCXB: 6, AAPLB: 2, XAN: 33_000, 哈基米: 250 };
/** What lies there, by the name of the coin. `own`: how much of it belongs to the person in question. `hours`: so many hours ago. */
export const lying = (symbol: string, own = 0, hours = 0, crowd = COUNTED): number => (OTHERS_HAVE[symbol] ?? 0) + own + (symbol === CASH_SYMBOL ? spentIn(hours, crowd) : 0);

const [DAYS, CLOSE] = [35, 1 / 8];
/** The moments at which the bot counts, see crowd.ts: so many hours ago. Four times a day, and right before and right after somebody has done something. */
const WHEN = [
  ...new Set([
    ...Array.from({ length: 4 * DAYS }, (_, i) => 6 * i),
    ...DONE.flatMap(({ every, last }) => Array.from({ length: Math.floor((DAYS * 24 - last) / every) }, (_, i) => last + i * every)).flatMap((h) => [h, h - CLOSE]),
  ]),
].sort((a, b) => b - a);
/** The same as a bot would have counted it at these moments, the last of them now. Then it asks for every coin, and before that for the cash. */
export function marksAgo(now: number, own: (symbol: string) => number = () => 0): Mark[] {
  const { tokens } = chainOf(SNAPSHOT, NETWORK);
  return WHEN.map((h) => ({ at: now - h * 3600_000, total: countedAgo(h), there: Object.fromEntries((h ? [CASH_SYMBOL] : tokens.map((t) => t.symbol)).map((s) => [s, lying(s, own(s), h)])) }));
}
