// Reads one AnomaPay transaction the way a stranger does: from a public node, with no key.
// The result is what the "what others see" card shows, and it answers one question about the
// person asking: does any address of mine appear anywhere in this record?
import type { ChainSettings } from './config.js';
import { exactUnits, isNameless, tokenAt } from './config.js';
import { inTime } from './patience.js';

type Fetch = typeof fetch;

/**
 * Public nodes that keep old transactions too and take questions from a web page. They are never
 * asked about a deposit address (chain.ts asks others for that): whoever runs a node learns which
 * address somebody has or which trade somebody looks at, not both.
 */
export const RECORD_NODES = ['https://bsc.rpc.sentio.xyz', 'https://bsc.api.pocket.network'];
/** Transfer(address,address,uint256) */
const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';

export interface Leg {
  symbol: string;
  amount: number;
}

export interface PublicRecord {
  /** When it was put on the chain. */
  at: number;
  /** What left AnomaPay's common pot and what came back into it, as anyone can add up. */
  paid?: Leg;
  got?: Leg;
  /** The address that sent the transaction: AnomaPay's own sender, not the trader. */
  sentBy: string;
  /** Set when money left to an ordinary address: that address is in the open. */
  paidTo?: string;
  /** Whether one of `mine` appears anywhere in the transaction. */
  mineFound: boolean;
}

interface Log {
  address: string;
  topics: string[];
  data: string;
}
interface Receipt {
  from: string;
  to: string;
  logs: Log[];
  blockNumber: string;
}
interface Tx {
  input: string;
}

const strip = (hex: string) => hex.toLowerCase().replace(/^0x/, '');
const addressIn = (topic: string) => `0x${strip(topic).slice(24)}`;

/** Pure part: turns the raw public answers into the record. */
export function readRecord(tx: Tx, receipt: Receipt, at: number, chain: ChainSettings, mine: string[] = []): PublicRecord {
  const pot = chain.forwarderAddress.toLowerCase();
  const out = new Map<string, bigint>();
  const back = new Map<string, bigint>();
  let paidTo: string | undefined;
  const inner = chain.genericCallForwarderAddress.toLowerCase();
  for (const log of receipt.logs) {
    if (log.topics[0]?.toLowerCase() !== TRANSFER || log.topics.length !== 3) continue;
    const token = log.address.toLowerCase();
    const from = addressIn(log.topics[1]);
    const to = addressIn(log.topics[2]);
    const units = BigInt(log.data);
    if (from === pot) {
      out.set(token, (out.get(token) ?? 0n) + units);
      // Money that goes to AnomaPay's own trading contract is a trade; anywhere else is a payout.
      if (to !== inner) paidTo = to;
    }
    if (to === pot) back.set(token, (back.get(token) ?? 0n) + units);
  }
  const leg = (side: Map<string, bigint>): Leg | undefined => {
    const legs = [...side].map(([address, units]) => {
      const token = tokenAt(chain, address);
      return { symbol: token.symbol, amount: Number(exactUnits(units, token.decimals)) };
    });
    return legs.find((l) => !isNameless(l.symbol)) ?? legs[0];
  };
  // Everything a stranger could search: sender, target, the data sent along, and every log.
  const haystack = [receipt.from, receipt.to, tx.input, ...receipt.logs.flatMap((l) => [l.address, ...l.topics, l.data])].map(strip).join(' ');
  return {
    at,
    paid: leg(out),
    got: leg(back),
    sentBy: receipt.from,
    paidTo,
    mineFound: mine.some((a) => a && haystack.includes(strip(a))),
  };
}

/** Fetches a transaction from the first public node that has it and reads it as a stranger would. */
export async function fetchRecord(hash: string, chain: ChainSettings, mine: string[] = [], fetchFn: Fetch = (i, o) => fetch(i, o), nodes = RECORD_NODES): Promise<PublicRecord> {
  let failure: unknown = new Error('no node answered');
  for (const node of nodes) {
    const ask = <T>(method: string, params: unknown[]): Promise<T> =>
      inTime(5_000, async (signal) => {
        const res = await fetchFn(node, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal });
        const answer = (await res.json()) as { result?: T | null; error?: { message?: string } };
        if (!answer.result) throw new Error(answer.error?.message ?? 'not found');
        return answer.result;
      });
    try {
      const [tx, receipt] = await Promise.all([ask<Tx>('eth_getTransactionByHash', [hash]), ask<Receipt>('eth_getTransactionReceipt', [hash])]);
      const block = await ask<{ timestamp: string }>('eth_getBlockByNumber', [receipt.blockNumber, false]);
      return readRecord(tx, receipt, Number(BigInt(block.timestamp)) * 1000, chain, mine);
    } catch (e) {
      failure = e;
    }
  }
  throw failure;
}
