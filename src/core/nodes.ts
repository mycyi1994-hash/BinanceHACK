// The public BNB Chain nodes: who is asked what, and how to ask one without any library, in Node and
// in the browser. Whoever runs a node sees the IP address that a question comes from. So those that
// are asked about an address somebody has are never asked about a trade somebody made, and the other
// way round: nobody learns both.
import { inTime } from './patience.js';

/** Asked about addresses: what lies at a deposit address, and what anybody finds at one. */
export const ADDRESS_NODES = ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.bnbchain.org', 'https://bsc-dataseed1.binance.org'];
/** Asked about addresses too, and only by the web page: it keeps every block there ever was, so it also knows what lay somewhere at any time. */
export const PAST_NODE = 'https://bnb-mainnet.g.alchemy.com/public';
/** Asked about trades, how many of them there are, and how much lies in AnomaPay in all. They keep old transactions too and take questions from a web page. */
export const RECORD_NODES = ['https://bsc.rpc.sentio.xyz', 'https://bsc.api.pocket.network'] as const;

/** So many blocks come in about a day: one every 0.45 seconds. */
export const A_DAY = 192_000;

export interface NodeCall {
  method: string;
  params: unknown[];
}
export type Fetch = typeof fetch;

/** Too much was asked at the moment, or something that has not got around yet. The same question may be answered a little later. */
export class Busy extends Error {}

interface Answer {
  id?: number | null;
  result?: unknown;
  error?: { code?: number; message?: string };
}
async function answersOf(url: string, questions: NodeCall[], fetchFn: Fetch, ms: number): Promise<Answer[]> {
  return inTime(ms, async (signal) => {
    const body = JSON.stringify(questions.map((q, id) => ({ jsonrpc: '2.0', id, ...q })));
    const res = await fetchFn(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body, signal });
    if (res.status === 429) throw new Busy('a node refused: 429');
    if (!res.ok) throw new Error(`a node refused: ${res.status}`);
    // One question alone may be answered without a list around it.
    return [(await res.json()) as Answer | Answer[]].flat();
  });
}

/** Several questions to one node in one go, answered in the order they were asked in. One answer that is missing makes all of them worthless. */
export async function askNode(url: string, questions: NodeCall[], fetchFn: Fetch): Promise<unknown[]> {
  const answers = await answersOf(url, questions, fetchFn, 8_000);
  // Some say so in the answer instead, for one question or for all of them. And behind one address
  // stand many machines: one of them tells the newest block, and the next has not heard of it.
  const busy = answers.find((a) => a?.error && (a.error.code === 429 || /rate.limit|header not found/i.test(String(a.error.message))));
  if (busy) throw new Busy(busy.error!.message);
  return questions.map((_, id) => {
    const answer = answers.find((a) => a?.id === id);
    if (!answer?.result) throw new Error(answer?.error?.message ?? 'a node left an answer out');
    return answer.result;
  });
}
/**
 * The same where each answer is good for something alone: what the node has not answered is left open. It gets four seconds,
 * for behind one address stand many machines, and the next one may know at once what this one is still looking for.
 */
export async function askSome(url: string, questions: NodeCall[], fetchFn: Fetch): Promise<unknown[]> {
  const answers = await answersOf(url, questions, fetchFn, 4_000);
  return questions.map((_, id) => answers.find((a) => a?.id === id)?.result ?? undefined);
}

/** What every coin writes down of a payment: this, whom it came from, whom it went to, and how much it was. */
export const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

// ---------- several questions in one ----------

/** Multicall3, a contract that everybody uses to ask several things about one and the same block. */
export const MULTICALL = '0xcA11bde05977b3631167028862bE2a173976CA11';
/** Its own two: the time of the block, and how much BNB somebody has. */
export const TIME = '0f28c97d';
export const BNB_OF = '4d2301cc';

/** A number or an address, as long as contracts want it. */
export const word = (hex: string | number): string => (typeof hex === 'number' ? hex.toString(16) : hex.replace(/^0x/, '').toLowerCase()).padStart(64, '0');

/** A contract, and what it is asked, written the way it wants that (without 0x). */
type Call = [to: string, data: string];
/** How much of a coin somebody has. */
export const balanceAt = (coin: string, whom: string): Call => [coin, `70a08231${word(whom)}`];

export function together(calls: Call[]): string {
  const parts = calls.map(([to, data]) => word(to) + word(64) + word(data.length / 2) + data.padEnd(Math.ceil(data.length / 64) * 64, '0'));
  let at = 32 * parts.length;
  const places = parts.map((part) => {
    const place = word(at);
    at += part.length / 2;
    return place;
  });
  return `0x252dba42${word(32)}${word(parts.length)}${places.join('')}${parts.join('')}`;
}

/** The number of the block, and what each of the `many` calls has given back (without 0x). Nothing: there was no such contract at that block. */
export function apart(answer: unknown, many: number): { block: number; said: string[] } {
  const hex = typeof answer === 'string' ? answer.slice(2) : '';
  const at = (i: number) => {
    const digits = hex.slice(i * 64, i * 64 + 64);
    if (!/^[\da-f]{64}$/i.test(digits)) throw new Error('a node answered with something else');
    return Number(BigInt(`0x${digits}`));
  };
  if (at(2) !== many) throw new Error('a node answered with something else');
  const said = Array.from({ length: many }, (_, i) => {
    const place = 3 + at(3 + i) / 32;
    const from = (place + 1) * 64;
    const to = from + at(place) * 2;
    if (!(to <= hex.length)) throw new Error('a node answered with something else');
    return hex.slice(from, to);
  });
  return { block: at(0), said };
}
