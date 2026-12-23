// Reads a hidden account with see-only keys: which records it holds and which are still unspent.
// Nothing here can spend. The bot server uses this to watch; the phone uses it to pick what to sell.
// Mirrors the official web app's steps (read from its code on 2026-12-22).
//
// Status: run with real money: the record of a deposit was found, opened and then
// spent in a private trade.
import {
  type AppResource,
  LEGACY_TRANSFER_LOGIC_REF,
  attachNullifiers,
  calculateLabelRef,
  calculateValueRefFromAuth,
  decodePayAddress,
  deserializeResourcesPayload,
  pickNonEphemeralResources,
} from '@anomaorg/anoma-app-sdk';
import { AuthorityVerifyingKey, Digest, NullifierKey } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { type AnomaPayIndexer, type IndexedRecord, ApiError } from './anomapay.js';
import { type ChainSettings, SNAPSHOT, exactUnits } from './config.js';
import { type Moment, type OwnRecord, historyOf, momentOf } from './history.js';
import type { Step } from './trail.js';

export interface ReadKeys {
  discoveryPublicKey: Hex;
  discoveryPrivateKey: Hex;
  encryptionPrivateKey: Hex;
  nullifierKey: Hex;
  /** The account's address: it says whose a record has to be to count. */
  payAddress: string;
}

const bare = (hex: string) => hex.toLowerCase().replace(/^0x/, '');

type Opened = Awaited<ReturnType<typeof deserializeResourcesPayload>>[number];

/**
 * Tells the account's money from records that only look like it. Whoever knows an account's
 * address can write something onto the chain that opens with its key and reads "1,000,000 USDT".
 * It is money only if AnomaPay's own transfer program made it, if it stands for a token held by
 * AnomaPay's contract, and if it belongs to this very account.
 */
function genuine(chain: ChainSettings, payAddress: string): (r: Opened) => boolean {
  const text = (d: Digest) => btoa(String.fromCharCode(...d.toBytes()));
  const { authorityPublicKey, encryptionPublicKey } = decodePayAddress(payAddress);
  const owner = text(calculateValueRefFromAuth(new AuthorityVerifyingKey(authorityPublicKey), bytesToHex(encryptionPublicKey)));
  // Should AnomaPay move to a new program or contract one day, money made with today's must not vanish from sight.
  const versions = [chain, ...SNAPSHOT.configurations.filter((c) => c.chainId === chain.chainId)];
  const programs = new Set([...versions.map((c) => c.transferLogicVerifyingKey), LEGACY_TRANSFER_LOGIC_REF].map((hex) => text(Digest.fromHex(bare(hex)))));
  const contracts = new Set(versions.map((c) => c.forwarderAddress.toLowerCase()));
  const labels = new Map<string, string>();
  const labelOf = (forwarder: string, token: string) => {
    const key = `${forwarder}${token}`.toLowerCase();
    if (!labels.has(key)) labels.set(key, text(calculateLabelRef(forwarder as Hex, token as Hex)));
    return labels.get(key);
  };
  return (r) => contracts.has(r.forwarder.toLowerCase()) && programs.has(r.encoded.logicRef) && r.encoded.valueRef === owner && r.encoded.labelRef === labelOf(r.forwarder, r.erc20TokenAddress);
}

/**
 * The account's encrypted records. Like the official app: ask first, and only when the indexer
 * answers that it does not know this key (401 or 404), hand it the key and ask again.
 */
export async function recordsOf(indexer: AnomaPayIndexer, keys: ReadKeys): Promise<IndexedRecord[]> {
  const unknown = (e: unknown) => e instanceof ApiError && (e.status === 401 || e.status === 404);
  try {
    return await indexer.records(keys.discoveryPrivateKey);
  } catch (e) {
    if (!unknown(e)) throw e;
    await indexer.addKeys(keys.discoveryPublicKey, keys.discoveryPrivateKey);
    // Just registered: nothing is collected yet, and the indexer says so through its sync status.
    return indexer.records(keys.discoveryPrivateKey).catch((again) => {
      if (unknown(again)) return [];
      throw again;
    });
  }
}

/** The transaction that made a record, and the one that used it up, as far as the indexer names them. */
export interface Trace {
  made?: Moment;
  spent?: Moment;
}

/** What an account holds on one network now, and everything it did to get there (oldest first). */
export interface Account {
  unspent: AppResource[];
  steps: Step[];
  /** Every record that is or ever was the account's. */
  records: Array<Trace & Pick<AppResource, 'nonce' | 'randSeed'>>;
}

/** Opens the account's records and works out which are unspent. `all` lets a caller pass records it already fetched. */
export async function loadAccount(indexer: AnomaPayIndexer, keys: ReadKeys, chain: ChainSettings, all?: IndexedRecord[]): Promise<Account> {
  const records = (all ?? (await recordsOf(indexer, keys))).filter((r) => r.chainId === chain.chainId);
  const opened = await deserializeResourcesPayload(hexToBytes(keys.encryptionPrivateKey) as Uint8Array<ArrayBuffer>, records);
  const found = attachNullifiers(pickNonEphemeralResources(opened).filter(genuine(chain, keys.payAddress)), new NullifierKey(hexToBytes(keys.nullifierKey)));
  // The same record listed twice is still there only once.
  const mine = [...new Map(found.map((r) => [bare(r.nullifierHex), r])).values()];
  if (mine.length === 0) return { unspent: [], steps: [], records: [] };

  const spent = new Map((await indexer.spent(mine.map((r) => r.nullifierHex))).flatMap((c) => c.nullifiers.map((n) => [bare(n.tag), n] as const)));
  const past: OwnRecord[] = [];
  const traces: Account['records'] = [];
  for (const r of mine) {
    const gone = spent.get(bare(r.nullifierHex));
    const made = r.transactionHash ? momentOf(r.transactionHash, r.transactionTimestamp) : undefined;
    const used = gone?.transaction_hash ? momentOf(gone.transaction_hash, gone.timestamp ?? 0) : undefined;
    traces.push({ nonce: r.encoded.nonce, randSeed: r.encoded.randSeed, made, spent: used });
    const token = tokenAt(chain, r.erc20TokenAddress);
    if (token && made) past.push({ symbol: token.symbol, amount: Number(exactUnits(BigInt(r.encoded.quantity), token.decimals)), made, spent: used });
  }
  return {
    unspent: mine
      .filter((r) => !spent.has(bare(r.nullifierHex)))
      .map((r) => ({ ...r.encoded, chainId: r.chainId, network: chain.chain, erc20TokenAddress: r.erc20TokenAddress, forwarder: r.forwarder })),
    steps: historyOf(past),
    records: traces,
  };
}

const tokenAt = (chain: ChainSettings, address: string) => chain.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase());

/**
 * A reading that is safe to act on, or null when it might mix "before" and "after" of a
 * transaction: the indexer finds an account's new records and learns of spent ones in separate
 * steps, so a reading taken in between could show money missing that is only in transit.
 * Null unless the indexer says it has caught up for this account, and when new records
 * turned up while we were reading. The caller simply reads again a little later.
 */
export async function loadSettled(indexer: AnomaPayIndexer, keys: ReadKeys, chain: ChainSettings): Promise<Account | null> {
  const first = await recordsOf(indexer, keys);
  const account = await loadAccount(indexer, keys, chain, first);
  const [again, status] = await Promise.all([indexer.records(keys.discoveryPrivateKey), indexer.syncStatus(keys.discoveryPrivateKey).catch(() => [])]);
  // Not knowing whether the indexer has caught up counts as "not caught up".
  if (again.length !== first.length || status.find((s) => s.chain_id === chain.chainId)?.synced !== true) return null;
  return account;
}

/** Sums unspent records per listed token, in each token's smallest unit. */
export function balancesOf(resources: AppResource[], chain: ChainSettings): Map<string, bigint> {
  const out = new Map<string, bigint>();
  for (const r of resources) {
    const token = tokenAt(chain, r.erc20TokenAddress);
    if (token) out.set(token.symbol, (out.get(token.symbol) ?? 0n) + BigInt(r.quantity));
  }
  return out;
}
