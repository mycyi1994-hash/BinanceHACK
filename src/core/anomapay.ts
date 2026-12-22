// Client for AnomaPay's public servers. Paths and formats are the ones the official web app
// uses (read from its code on 2026-12-22). The official app sends no login, key or token, and
// neither does this client. Runs in Node and in the browser.
//
// Status: the indexer calls were run live with a throwaway key (it answers from any region).
// The backend calls (quote, fee, submit) are not run yet: AnomaPay answers HTTP 451 to blocked
// regions, so they must be tried from an allowed one (for example South Korea).
import type { Parameters } from '@anomaorg/anoma-app-sdk';
import type { Settings } from './config.js';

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
  status: 'pending' | 'completed' | 'failed' | string;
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

class Http {
  constructor(private base: string, private fetchFn: typeof fetch) {}

  async get<T>(path: string, headers: Record<string, string> = {}): Promise<T> {
    const res = await this.fetchFn(this.base + path, { method: 'GET', headers });
    if (!res.ok) throw new ApiError(`GET ${path} failed: ${res.status}`, res.status, await res.json().catch(() => null));
    return (await res.json()) as T;
  }

  async post<T>(path: string, body: unknown): Promise<T> {
    const res = await this.fetchFn(this.base + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body, bigintAsString),
    });
    if (!res.ok) throw new ApiError(`POST ${path} failed: ${res.status}`, res.status, await res.json().catch(() => null));
    const text = await res.text();
    try {
      return JSON.parse(text) as T;
    } catch {
      return text as T;
    }
  }
}

/** The server that prices, proves and submits transactions. */
export class AnomaPayBackend {
  private http: Http;
  constructor(base = BACKEND_URL, fetchFn: typeof fetch = fetch) {
    this.http = new Http(base, fetchFn);
  }

  settings(): Promise<Settings> {
    return this.http.get('/configuration/all');
  }

  /** `taker` is the network's genericCallForwarderAddress: the contract that executes the swap. */
  swapQuote(network: string, q: { sellToken: string; buyToken: string; sellAmount: bigint; taker: string }): Promise<{ quotes: SwapQuote[] }> {
    const params = new URLSearchParams({
      sell_token: q.sellToken,
      buy_token: q.buyToken,
      sell_amount: q.sellAmount.toString(),
      taker_address: q.taker.toLowerCase(),
    });
    return this.http.get(`/swap/${network}/quote?${params}`);
  }

  async estimateFee(network: string, feeToken: string, parameters: Parameters): Promise<bigint> {
    const r = await this.http.post<{ baseFee: string; percentageFee: string }>(`/transactions/${network}/estimate-fee`, {
      feeToken,
      transaction: toWire(parameters),
    });
    const base = BigInt(r.baseFee);
    const pct = BigInt(r.percentageFee);
    return base > pct ? base : pct;
  }

  /** Hands a signed request to AnomaPay, which proves it and puts it on the chain. */
  submit(network: string, parameters: Parameters): Promise<{ requestId: string }> {
    return this.http.post(`/transactions/${network}`, toWire(parameters));
  }

  result(requestId: string): Promise<TransactionResult> {
    return this.http.get(`/transactions/${requestId}`);
  }

  /** Asks every two seconds until the transaction is on the chain or has failed. */
  async waitFor(requestId: string, timeoutMs = 120_000): Promise<TransactionResult> {
    const deadline = Date.now() + timeoutMs;
    for (;;) {
      const r = await this.result(requestId).catch((e: unknown) => {
        if (e instanceof ApiError && e.status < 500) return undefined;
        throw e;
      });
      if (r && (r.status === 'completed' || r.status === 'failed')) return r;
      if (Date.now() > deadline) throw new Error(`Transaction ${requestId} did not finish in ${timeoutMs / 1000} s`);
      await new Promise((ok) => setTimeout(ok, 2000));
    }
  }

  /** Prices in US dollars. Token ids look like "bsc:0x55d3...". */
  async prices(tokenIds: string[]): Promise<Record<string, number>> {
    if (tokenIds.length === 0) return {};
    const { prices } = await this.http.get<{ prices: { address: string; usdPrice: number }[] }>(`/tokens/prices?tokens=${tokenIds.join(',')}`);
    const out: Record<string, number> = {};
    for (const p of prices) {
      const id = tokenIds.find((t) => t.toLowerCase().endsWith(`:${p.address.toLowerCase()}`));
      if (id) out[id] = p.usdPrice;
    }
    return out;
  }
}

/** The server that keeps every account's encrypted records, found by the account's discovery key. */
export class AnomaPayIndexer {
  private http: Http;
  constructor(base = INDEXER_URL, fetchFn: typeof fetch = fetch) {
    this.http = new Http(base, fetchFn);
  }

  /** Registers an account's discovery key pair so the indexer starts collecting its records. */
  addKeys(discoveryPublicKeyHex: string, discoveryPrivateKeyHex: string): Promise<unknown> {
    return this.http.post('/add_key', { public_key: discoveryPublicKeyHex, secret_key: discoveryPrivateKeyHex });
  }

  /** All encrypted records of one account, on every network. Still unreadable without the encryption key. */
  async records(discoveryPrivateKeyHex: string): Promise<IndexedRecord[]> {
    type Raw = { resources: { chain: number; resources: { resource_payload: { blob: string }; transaction_hash: string; transaction_timestamp: number }[] }[] };
    const raw = await this.http.get<Raw>('/tags', { 'x-discovery-key': discoveryPrivateKeyHex });
    return raw.resources.flatMap((c) =>
      c.resources.map((r) => ({
        payload: `0x${r.resource_payload.blob.toLowerCase().replace(/^0x/, '')}` as const,
        transactionHash: r.transaction_hash,
        transactionTimestamp: r.transaction_timestamp,
        chainId: c.chain,
      })),
    );
  }

  /** Whether the indexer has caught up for this key, per network. A new key takes about 20 seconds. */
  syncStatus(discoveryPrivateKeyHex: string): Promise<{ chain_id: number; synced: boolean; delay: number }[]> {
    return this.http.get('/sync-status', { 'x-discovery-key': discoveryPrivateKeyHex });
  }

  /** Which of these nullifiers are already on the chain, i.e. which records were spent. */
  spent(nullifiers: string[]): Promise<unknown> {
    return this.http.post('/nullifying-transactions', { nullifiers });
  }
}
