// What BNB Chain said about AnomaPay in December 2026: how many hidden records there were, and what
// lay at its one address. The stand-ins for nodes and for the bot's own count go by it.
import { CASH_SYMBOL, NETWORK, SNAPSHOT, chainOf } from '../../src/core/config.js';
import type { Mark } from '../../src/core/crowd.js';

/** Hidden records on the chain now, and how many of them came in a day. As counted on the 22nd. */
export const COUNTED = { total: 11_659, perDay: 18 };
/** How many there were so many hours ago. */
export const countedAgo = (hours: number, { total, perDay } = COUNTED): number => Math.round(total - (hours * perDay) / 24);

/** What all users together had there on the 24th, roughly. Of the other coins there was next to nothing. */
const OTHERS_HAVE: Record<string, number> = { USDT: 1840, USDC: 1450, NVDAB: 11, SPCXB: 6, AAPLB: 2, XAN: 33_000, 哈基米: 250 };
/** What lies there, by the name of the coin. `own`: how much of it belongs to the person in question. */
export const lying = (symbol: string, own = 0): number => (OTHERS_HAVE[symbol] ?? 0) + own;

/** The same as a bot would have counted it at these moments, the last of them now. Then it asks for every coin, and before that for the cash. */
export function marksAgo(now: number, hours: number[], own: (symbol: string) => number = () => 0): Mark[] {
  const { tokens } = chainOf(SNAPSHOT, NETWORK);
  return hours.map((h) => ({ at: now - h * 3600_000, total: countedAgo(h), there: Object.fromEntries((h ? [CASH_SYMBOL] : tokens.map((t) => t.symbol)).map((s) => [s, lying(s, own(s))])) }));
}
