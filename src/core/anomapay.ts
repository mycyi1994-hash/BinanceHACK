// Client for AnomaPay's public servers. Paths and formats are the ones the official web app
// uses (read from its code on 2026-12-22). The official app sends no login, key or token, and
// neither does this client. Runs in Node and in the browser.
//
// Status: the indexer calls were run live with throwaway keys (it answers from any region; it
// takes keys with or without 0x, answers 401 for a key it has not been given, and accepts the
// same key twice).
// The backend answers HTTP 451 to blocked regions. Quote, fee, submit, result and receipt were
// run with real money (a deposit and a swap went through).
// estimateDuration is written from the official app's code and not yet seen answering.
import type { Parameters } from '@anomaorg/anoma-app-sdk';
import type { Settings } from './config.js';
import { inTime, pause } from './patience.js';

export const BACKEND_URL = 'https://pay.v2.prod.heliax.app';
export const INDEXER_URL = 'https://galileo.v2.prod.heliax.app';

export class ApiError extends Error {
  constructor(message: string, readonly status: number, readonly body: unknown) {
    super(message);
    this.name = 'ApiError';
  }
  /** AnomaPay does not serve the caller's region. */
  get regionBlocked(): boolean {
    return this.status === 451;
  }
}

/**
 * A request was handed over, but its outcome could not be learned in time. The transaction may
 * still go through, so this must never be shown or handled as "failed".
 */
export class PendingError extends Error {
  /**
   * `requestId`: AnomaPay's number for it. Empty when no answer came, so it may not even have arrived.
   * `last`: what AnomaPay said when it was asked for the last time: a stage of its work, or NOT_KNOWN.
   */
  constructor(readonly requestId: string, readonly last?: string) {
    super(requestId ? `Transaction ${requestId} was accepted but its outcome is not known yet` : 'No answer to the request: it may have arrived or not');
    this.name = 'PendingError';
  }
}
/** Not a word of AnomaPay's: it answered that there is no request of this number. */
export const NOT_KNOWN = 'not known';

export interface SwapQuote {
  provider: string;
  buyAmount: string;
  minBuyAmount: string;
  /** Seconds or milliseconds since 1970, depending on the provider. */
  expiry?: number;
  approvalTarget?: string;
  tx?: { to: string; data: string; value: string };
  error?: { message?: string };
}

export interface TransactionResult {
  /** On the way: pending, validating, proofGeneration, broadcast. At the end: completed or failed. */
  status: string;
  transactionHash?: string;
  error?: string;
}

/** One encrypted record the indexer holds for a discovery key. */
export interface IndexedRecord {
  payload: `0x${string}`;
  transactionHash: string;
  transactionTimestamp: number;
  chainId: number;
}

/** A record that was spent: its nullifier (`tag`), the transaction that spent it, and when (seconds). */
interface SpentRecord {
  tag: string;
  transaction_hash?: string;
  timestamp?: number;
}

/** A transaction's name as the chain writes it. The indexer may leave out the 0x, and then no node knows which one is meant. */
const hashOf = (hash: string): string => hash && `0x${hash.toLowerCase().replace(/^0x/, '')}`;

/** Wrapped, not stored bare: a browser refuses `fetch` called as a method of another object. */
const plainFetch: typeof fetch = (input, init) => fetch(input, init);
const bigintAsString = (_k: string, v: unknown) => (typeof v === 'bigint' ? v.toString() : v);
const snake = (s: string) => s.replace(/[A-Z]/g, (c) => `_${c.toLowerCase()}`).replace(/^_/, '');

/** The official app renames the fields of each `resource` to snake_case before sending. */
export function toWire(parameters: Parameters): unknown {
  const fix = ({ resource, ...rest }: { resource: object } & Record<string, unknown>) => ({
    ...rest,
    resource: Object.fromEntries(Object.entries(resource).map(([k, v]) => [snake(k), v])),
  });
  return {
    resources: parameters.resources.map((r) =>
      'consumed' in r ? { consumed: fix(r.consumed as never) } : { created: fix(r.created as never) },
    ),
  };
}

/** How long an answer may take, in milliseconds. Working out a fee and taking in a signed request are the heavy ones. */
const LIMIT = { usual: 20_000, fee: 30_000, submit: 45_000 };

/** An answer that says "fine" and holds something else. For whoever asked, that is a server in trouble. */
const oddAnswer = (what: string) => new ApiError(`${what} came back as something else`, 502, null);

/** Takes out of an answer what is needed. One in which it is not there holds something else. */
function takenFrom<T>(what: string, take: () => T): T {
  try {
    return take();
  } catch {
    throw oddAnswer(what);
  }
}

/** An amount in the smallest unit of a coin, as the server writes it. */
function unitsFrom(x: unknown, what: string): bigint {
  if ((typeof x === 'string' && /^\d{1,78}$/.test(x)) || (typeof x === 'number' && Number.isSafeInteger(x) && x >= 0)) return BigInt(x);
  throw oddAnswer(what);
}

class Http {
  constructor(private base: string, private fetchFn: typeof fetch) {}

  get<T>(path: string, headers: Record<string, string> = {}): Promise<T> {
    return inTime(LIMIT.usual, async (signal) => {
      const res = await this.fetchFn(this.base + path, { method: 'GET', headers, signal });
      if (!res.ok) throw new ApiError(`GET ${path} failed: ${res.status}`, res.status, await res.json().catch(() => null));
      // A page that says "back soon" comes with status 200 at some hosts.
      return (await res.json().catch(() => { throw oddAnswer(`GET ${path}`); })) as T;
    });
  }

  post<T>(path: string, body: unknown, limit = LIMIT.usual): Promise<T> {
    return inTime(limit, async (signal) => {
      const res = await this.fetchFn(this.base + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body, bigintAsString),
        signal,
      });
      if (!res.ok) throw new ApiError(`POST ${path} failed: ${res.status}`, res.status, await res.json().catch(() => null));
      const text = await res.text();
      try {
        return JSON.parse(text) as T;
      } catch {
        return text as T;
      }
    });
  }
}

/** The server that prices, proves and submits transactions. */
export class AnomaPayBackend {
  private http: Http;
  constructor(base = BACKEND_URL, fetchFn: typeof fetch = plainFetch) {
    this.http = new Http(base, fetchFn);
  }

  settings(): Promise<Settings> {
    return this.http.get('/configuration/all');
  }

  /** `taker` is the network's genericCallForwarderAddress: the contract that executes the swap. */
  async swapQuote(network: string, q: { sellToken: string; buyToken: string; sellAmount: bigint; taker: string }): Promise<{ quotes: SwapQuote[] }> {
    const params = new URLSearchParams({
      sell_token: q.sellToken,
      buy_token: q.buyToken,
      sell_amount: q.sellAmount.toString(),
      taker_address: q.taker.toLowerCase(),
    });
    const r = await this.http.get<{ quotes?: SwapQuote[] } | null>(`/swap/${network}/quote?${params}`);
    if (!Array.isArray(r?.quotes)) throw oddAnswer('The price');
    return { quotes: r.quotes.filter(Boolean) };
  }

  async estimateFee(network: string, feeToken: string, parameters: Parameters): Promise<bigint> {
    const r = await this.http.post<{ baseFee?: unknown; percentageFee?: unknown } | null>(`/transactions/${network}/estimate-fee`, { feeToken, transaction: toWire(parameters) }, LIMIT.fee);
    const base = unitsFrom(r?.baseFee, 'The fee');
    const share = unitsFrom(r?.percentageFee ?? 0, 'The fee');
    return base > share ? base : share;
  }

  /**
   * Hands a signed request to AnomaPay, which proves it and puts it on the chain. Without an
   * answer nobody knows whether it arrived: only a plain refusal means that nothing happened.
   */
  submit(network: string, parameters: Parameters): Promise<{ requestId?: string }> {
    return this.http.post(`/transactions/${network}`, toWire(parameters), LIMIT.submit);
  }

  result(requestId: string): Promise<TransactionResult> {
    return this.http.get(`/transactions/${requestId}`);
  }

  /**
   * How long AnomaPay expects this request to take, in seconds, given its queue right now.
   * AnomaPay makes the proof that hides who is behind a transaction on its own servers, and that
   * is most of the wait. The official app asks the same and assumes 60 seconds when it gets no answer.
   */
  async estimateDuration(network: string, parameters: Parameters): Promise<number> {
    const r = await this.http.post<{ estimatedTotalSeconds?: number }>(`/transactions/${network}/estimate-duration`, toWire(parameters));
    const seconds = Math.round(Number(r?.estimatedTotalSeconds));
    // "0 seconds" and "11 days" are no estimate either.
    if (!(seconds >= 1 && seconds <= 3600)) throw new Error('No duration estimate');
    return seconds;
  }

  /**
   * Asks again and again until AnomaPay itself says the transaction completed or failed.
   * A status check that fails (network, server hiccup) is simply tried again: only the server's
   * own word counts as an outcome. If none comes in time, the answer is PendingError, not failure.
   * Nor is it one when the server does not know the number: it may have taken it a moment ago.
   * `onStage` hears each stage the server reports on the way (see TransactionResult.status).
   * `newMs`: only for so long is that number waited for.
   */
  async waitFor(requestId: string, timeoutMs: number, pauseMs: number, onStage?: (status: string) => void, newMs = timeoutMs): Promise<TransactionResult> {
    const began = performance.now();
    let stage = '';
    for (let misses = 0; ; ) {
      const said = await this.result(requestId).catch((e: unknown): TransactionResult | undefined => (e instanceof ApiError && e.status === 404 ? { status: NOT_KNOWN } : undefined));
      const r = typeof said?.status === 'string' ? said : undefined;
      if (r && (r.status === 'completed' || r.status === 'failed')) return r;
      if (r && r.status !== stage) {
        stage = r.status;
        onStage?.(stage);
      }
      misses = r ? 0 : misses + 1;
      if (performance.now() - began > (stage === NOT_KNOWN ? Math.min(newMs, timeoutMs) : timeoutMs)) throw new PendingError(requestId, stage || undefined);
      await pause(Math.min(pauseMs * 2 ** Math.min(misses, 3), 15_000));
    }
  }

  /**
   * Whether AnomaPay's own node has seen an ordinary chain transaction (the one-time approval
   * before a first deposit). Empty until it has.
   */
  receipt(network: string, txHash: string): Promise<unknown> {
    return this.http.get(`/transactions/receipt/${network}/${txHash}`);
  }
}

/** The server that keeps every account's encrypted records, found by the account's discovery key. */
export class AnomaPayIndexer {
  private http: Http;
  constructor(base = INDEXER_URL, fetchFn: typeof fetch = plainFetch) {
    this.http = new Http(base, fetchFn);
  }

  /** Registers an account's discovery key pair so the indexer starts collecting its records. Safe to repeat. Keys as 0x hex, like the official app sends them. */
  addKeys(discoveryPublicKeyHex: string, discoveryPrivateKeyHex: string): Promise<unknown> {
    return this.http.post('/add_key', { public_key: discoveryPublicKeyHex, secret_key: discoveryPrivateKeyHex });
  }

  /** All encrypted records of one account, on every network. Still unreadable without the encryption key. */
  async records(discoveryPrivateKeyHex: string): Promise<IndexedRecord[]> {
    type Raw = { resources: { chain: number; resources: { resource_payload: { blob: string }; transaction_hash: string; transaction_timestamp: number }[] }[] };
    const raw = await this.http.get<Raw>('/tags', { 'x-discovery-key': discoveryPrivateKeyHex });
    return takenFrom('The list of records', () =>
      raw.resources.flatMap((c) =>
        c.resources.map((r) => ({
          payload: `0x${r.resource_payload.blob.toLowerCase().replace(/^0x/, '')}` as const,
          transactionHash: hashOf(r.transaction_hash),
          transactionTimestamp: r.transaction_timestamp,
          chainId: c.chain,
        })),
      ),
    );
  }

  /** Whether the indexer has caught up for this key, per network. A new key takes about 20 seconds. */
  async syncStatus(discoveryPrivateKeyHex: string): Promise<{ chain_id: number; synced: boolean }[]> {
    const raw = await this.http.get<{ chain_id: number; synced: boolean }[]>('/sync-status', { 'x-discovery-key': discoveryPrivateKeyHex });
    return takenFrom('The word on how far it is', () => raw.map(({ chain_id, synced }) => ({ chain_id, synced })));
  }

  /** Which of these nullifiers are already on the chain, i.e. which records were spent, and where. Asked 1,000 at a time, like the official app. */
  async spent(nullifiers: string[]): Promise<SpentRecord[]> {
    const out: SpentRecord[] = [];
    for (let i = 0; i < nullifiers.length; i += 1000) {
      const raw = await this.http.post<{ nullifiers: SpentRecord[] }[]>('/nullifying-transactions', { nullifiers: nullifiers.slice(i, i + 1000) });
      out.push(...takenFrom('The list of used records', () => raw.flatMap((c) => c.nullifiers.map((n) => ({ ...n, tag: n.tag.toLowerCase() })))));
    }
    return out;
  }
}
