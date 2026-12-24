// What anybody finds out about an address on BNB Chain: what lies there, since when it is in use, and
// what came in and was traded last. The web page lets people try that with an address of their own.
// All of it comes from public nodes, which answer the same to everybody.
import { type ChainSettings, type Leg, numberOf } from './config.js';
import { inOnePiece } from './format.js';
import { ADDRESS_NODES, Busy, type Fetch, PAST_NODE, type Question, askNode } from './nodes.js';
import { type Ask, type Past, type State, pastOf, readState, stateAt } from './past.js';
import { inTime, pause } from './patience.js';

// ---------- what somebody has put into the field ----------

export type Pasted =
  | { is: 'address'; address: string }
  /** Twelve words or more: they look like the secret words of a wallet. `key`: 64 hex digits, a key or the number of a transaction. */
  | { is: 'nothing' | 'words' | 'key' | 'anomapay' | 'name' | 'length' | 'else' };

/** Never sent anywhere before it is an address. An address may stand in a link or in what a QR code says. */
export function whatIsThis(text: string): Pasted {
  const whole = inOnePiece(text);
  const t = /^(0x[\da-f]*|[\da-f]{64})$/i.test(whole) ? whole : text.trim();
  if (!t) return { is: 'nothing' };
  if (/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(t)) return { is: 'key' };
  const [, address] = /(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(t) ?? [];
  if (address) return { is: 'address', address: address.toLowerCase() };
  if (t.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length >= 12) return { is: 'words' };
  if (/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(whole)) return { is: 'anomapay' };
  if (/^0x[\da-f]*$/i.test(t)) return { is: 'length' };
  if (/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(t)) return { is: 'name' };
  return { is: 'else' };
}

// ---------- what everybody can see there ----------

export interface Found {
  /** Every coin of AnomaPay's list that lies there, and BNB. */
  holds: Leg[];
  /** How many transactions were sent from there. Missing: a program lives at this address, and those send none. */
  sent?: number;
  /** Missing when nobody could be asked about it, for a program, and where there is nothing. */
  past?: Past;
}

/** Nobody waits longer than this to read about the past. */
const LONGEST = 30_000;

/** What a node that is too busy will not answer now, it may answer in a moment. */
async function patiently(ask: () => Promise<unknown[]>): Promise<unknown[]> {
  for (let tries = 1; ; tries++)
    try {
      return await ask();
    } catch (e) {
      if (!(e instanceof Busy) || tries === 4) throw e;
      await pause(350 * tries);
    }
}

/** What lies there now. */
async function present(me: string, chain: ChainSettings, ask: Ask): Promise<{ found: Found; now: State }> {
  const about = (method: string): Question => ({ method, params: [me, 'latest'] });
  const [state, count, code] = await ask([stateAt(me, chain.tokens, 'latest'), about('eth_getTransactionCount'), about('eth_getCode')]);
  const now = readState(state, chain.tokens);
  const holds = [...now.units].filter(([, n]) => n > 0n).map(([t, n]) => ({ symbol: t.symbol, amount: numberOf(n, t) }));
  // An ordinary address may borrow the code of a contract, and stays an ordinary one: EIP-7702.
  return { now, found: /^0x(ef0100.*)?$/i.test(String(code)) ? { holds, sent: Number(count) } : { holds } };
}

export interface LookUpOptions {
  /** False: only what lies there now is wanted. */
  past?: boolean;
  /** Hears what lies there now, while the past is still being read. */
  first?: (found: Found) => void;
  fetchFn?: Fetch;
}
/**
 * Everything the page shows about an address. One node is asked about all of it. If that one does
 * not even tell what lies there now, others are asked about this alone.
 */
export async function lookUp(address: string, chain: ChainSettings, { past = true, first, fetchFn = (i, o) => fetch(i, o) }: LookUpOptions = {}): Promise<Found> {
  const me = address.toLowerCase();
  let trouble: unknown;
  for (const url of [...(past ? [PAST_NODE] : []), ...ADDRESS_NODES])
    try {
      const ask: Ask = (questions) => (url === PAST_NODE ? patiently(() => askNode(url, questions, fetchFn)) : askNode(url, questions, fetchFn));
      const { found, now } = await present(me, chain, ask);
      const { sent, holds } = found;
      // Where nothing lies and nothing was ever sent, there is nothing to read about either.
      if (url !== PAST_NODE || sent === undefined || (!sent && !holds.length)) return found;
      first?.(found);
      const all = await inTime(LONGEST, (signal) => pastOf(me, chain, now, sent, async (questions) => (signal.throwIfAborted(), ask(questions)))).catch(() => undefined);
      return all ? { ...found, past: all } : found;
    } catch (e) {
      trouble = e;
    }
  throw trouble;
}
