// Reads AnomaPay's transactions and contracts the way a stranger does: from a public node, with no key.
// It answers three questions. Does any address of mine stand anywhere in this transaction? Has it really
// made the money that I was told of? And are the contracts still the ones that this version was made for?
import type { ChainSettings } from './config.js';
import { type Fetch, MULTICALL, RECORD_NODES, apart, askNode, together } from './nodes.js';
import { inTime } from './patience.js';

interface Receipt {
  from: string;
  to: string;
  logs: Array<{ address: string; topics: string[]; data: string }>;
}
interface Tx {
  input: string;
}

const strip = (hex: string) => hex.toLowerCase().replace(/^0x/, '');

/** Whether one of `mine` stands in anything a stranger could search: sender, target, the data sent along, and every log. */
export function standsIn(tx: Tx, receipt: Receipt, mine: string[]): boolean {
  const haystack = [receipt.from, receipt.to, tx.input, ...receipt.logs.flatMap((l) => [l.address, ...l.topics, l.data])].map(strip).join(' ');
  return mine.some((a) => a && haystack.includes(strip(a)));
}

/**
 * What AnomaPay's contract writes down of each transaction: the marks of all records that it has used
 * up and made, and of which program each was. `ActionExecuted(bytes32, bytes32[], bytes32[], bytes32[], bytes32[])`,
 * the marks of the new ones are the third list behind the first word.
 */
const ACTION = '0x4ce7c1102060be4f28b229199140fdd5112d4214fe9541bc9b23541e4592cc32';
const MADE = 2;

/**
 * The marks (commitments, without 0x) of all records that `contract` has made in a transaction, going
 * by the receipt. A mark is worked out from all that is in a record, so what has another content has
 * another mark. Nothing where this is no receipt, or none of a transaction with that contract.
 */
export function marksIn(receipt: unknown, contract: string): Set<string> | undefined {
  const logs = (receipt as { logs?: unknown } | null | undefined)?.logs;
  if (!Array.isArray(logs)) return undefined;
  const lists = (logs as Array<Partial<Receipt['logs'][number]> | null>).flatMap((l) => {
    if (typeof l?.data !== 'string' || strip(String(l.address)) !== strip(contract) || strip(String(l.topics?.[0])) !== strip(ACTION)) return [];
    const word = (i: number) => strip(l.data!).slice(i * 64, i * 64 + 64);
    // Where the list begins, and at its beginning how long it is.
    const at = Number(`0x${word(MADE + 1)}`) / 32;
    const list = [word(at), ...Array.from({ length: Number(`0x${word(at)}`) || 0 }, (_, i) => word(at + 1 + i))];
    return list.every((x) => x.length === 64) ? [list.slice(1)] : [];
  });
  return lists.length ? new Set(lists.flat()) : undefined;
}

/** The same of a transaction on the chain, asked for at the public nodes one after the other. Nothing when none of them can say. */
export async function madeIn(hash: string, contract: string, fetchFn: Fetch = (i, o) => fetch(i, o)): Promise<Set<string> | undefined> {
  for (const node of RECORD_NODES) {
    const [receipt] = await askNode(node, [{ method: 'eth_getTransactionReceipt', params: [hash] }], fetchFn).catch(() => []);
    const marks = marksIn(receipt, contract);
    if (marks) return marks;
  }
  return undefined;
}

/** Whether an address stands in a transaction on the chain, asked for at the public nodes one after the other. Fails when none of them has it. */
export async function foundIn(hash: string, mine: string[], fetchFn: Fetch = (i, o) => fetch(i, o)): Promise<boolean> {
  let failure: unknown = new Error('no node answered');
  for (const node of RECORD_NODES) {
    const ask = <T>(method: string): Promise<T> =>
      inTime(5_000, async (signal) => {
        const res = await fetchFn(node, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params: [hash] }), signal });
        const answer = (await res.json()) as { result?: T | null; error?: { message?: string } };
        if (!answer.result) throw new Error(answer.error?.message ?? 'not found');
        return answer.result;
      });
    try {
      return standsIn(...(await Promise.all([ask<Tx>('eth_getTransactionByHash'), ask<Receipt>('eth_getTransactionReceipt')])), mine);
    } catch (e) {
      failure = e;
    }
  }
  throw failure;
}

/**
 * AnomaPay's main contract and the one that holds the money are only doors: behind each stands a program that Anoma can
 * exchange, and it can stop the main one. Three of five keys are enough for that. The addresses stay the same.
 */
const [PROGRAM, STOPPED] = ['aaf10f42', '5c975abb'];
/** The programs that stood there when this version was held against them last (December 26, 2026), in the same order. */
export const CHECKED_WITH = ['0x94a4615e7a8f06a5276b556aeaf9af2b5709888b', '0x59e2c63d542e91750375e5766f1f5baaa6b8267f'];

/** What stands behind the two contracts, and whether the main one is stopped. */
export interface Behind {
  programs: string[];
  stopped: boolean;
}

/** The same right now. Fails when no node can say. */
export async function behind({ protocolAdapterAddress: main, forwarderAddress: money }: Pick<ChainSettings, 'protocolAdapterAddress' | 'forwarderAddress'>, fetchFn: Fetch = (i, o) => fetch(i, o)): Promise<Behind> {
  const question = { method: 'eth_call', params: [{ to: MULTICALL, data: together([[main, PROGRAM], [money, PROGRAM], [main, STOPPED]]) }, 'latest'] };
  let failure: unknown;
  for (const node of RECORD_NODES) {
    try {
      const [answer] = await askNode(node, [question], fetchFn);
      const { said } = apart(answer, 3);
      if (said.some((x) => x.length !== 64)) throw new Error('a node answered with something else');
      return { programs: said.slice(0, 2).map((x) => `0x${x.slice(24)}`), stopped: Number(`0x${said[2]}`) === 1 };
    } catch (e) {
      failure = e;
    }
  }
  throw failure;
}
