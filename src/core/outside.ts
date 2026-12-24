// Reads one AnomaPay transaction the way a stranger does: from a public node, with no key. It answers
// one question about the person asking: does any address of mine stand anywhere in it?
import { type Fetch, RECORD_NODES } from './nodes.js';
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

/** The same for a transaction on the chain, asked for at the public nodes one after the other. Fails when none of them has it. */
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
