// Reads a hidden account with see-only keys: which records it holds and which are still unspent.
// Nothing here can spend. The bot server uses this to watch; the phone uses it to pick what to sell.
// Mirrors the official web app's steps (read from its code on 2026-12-22).
//
// Status: run against the live indexer with a throwaway key (register, read, spent check: all
// answer as expected for an empty account). Opening a real incoming payment is not run yet.
import { type AppResource, attachNullifiers, deserializeResourcesPayload, pickNonEphemeralResources } from '@anomaorg/anoma-app-sdk';
import { NullifierKey } from '@anomaorg/arm-bindings';
import { hexToBytes, type Hex } from 'viem';
import type { AnomaPayIndexer, IndexedRecord } from './anomapay.js';
import type { ChainSettings } from './config.js';

export interface ReadKeys {
  discoveryPrivateKey: Hex;
  encryptionPrivateKey: Hex;
  nullifierKey: Hex;
}

const bare = (hex: string) => hex.toLowerCase().replace(/^0x/, '');

/** The account's unspent records on one network. `all` lets a caller pass records it already fetched. */
export async function loadUnspent(indexer: AnomaPayIndexer, keys: ReadKeys, chain: ChainSettings, all?: IndexedRecord[]): Promise<AppResource[]> {
  const records = (all ?? (await indexer.records(bare(keys.discoveryPrivateKey)))).filter((r) => r.chainId === chain.chainId);
  const opened = await deserializeResourcesPayload(hexToBytes(keys.encryptionPrivateKey) as Uint8Array<ArrayBuffer>, records);
  const mine = attachNullifiers(pickNonEphemeralResources(opened), new NullifierKey(hexToBytes(keys.nullifierKey)));
  if (mine.length === 0) return [];

  type Spent = { chain_id: number; nullifiers: { tag: string }[] }[];
  const spent = new Set(((await indexer.spent(mine.map((r) => r.nullifierHex))) as Spent).flatMap((c) => c.nullifiers.map((n) => bare(n.tag))));
  return mine
    .filter((r) => !spent.has(bare(r.nullifierHex)))
    .map((r) => ({ ...r.encoded, chainId: r.chainId, network: chain.chain, erc20TokenAddress: r.erc20TokenAddress, forwarder: r.forwarder }));
}

/**
 * A reading that is safe to act on, or null when it might mix "before" and "after" of a
 * transaction: the indexer finds an account's new records and learns of spent ones in separate
 * steps, so a reading taken in between could show money missing that is only in transit.
 * Null when the indexer says it is still catching up for this account, or when new records
 * turned up while we were reading. The caller simply reads again a little later.
 */
export async function loadSettled(indexer: AnomaPayIndexer, keys: ReadKeys, chain: ChainSettings): Promise<AppResource[] | null> {
  const key = bare(keys.discoveryPrivateKey);
  const first = await indexer.records(key);
  const unspent = await loadUnspent(indexer, keys, chain, first);
  const [again, status] = await Promise.all([indexer.records(key), indexer.syncStatus(key).catch(() => [])]);
  const here = status.find((s) => s.chain_id === chain.chainId);
  if (again.length !== first.length || (here && !here.synced)) return null;
  return unspent;
}

/** Sums unspent records per listed token, in each token's smallest unit. */
export function balancesOf(resources: AppResource[], chain: ChainSettings): Map<string, bigint> {
  const out = new Map<string, bigint>();
  for (const r of resources) {
    const token = chain.tokens.find((t) => t.address.toLowerCase() === r.erc20TokenAddress.toLowerCase());
    if (token) out.set(token.symbol, (out.get(token.symbol) ?? 0n) + BigInt(r.quantity));
  }
  return out;
}
