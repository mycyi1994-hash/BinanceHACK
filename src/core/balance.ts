// Reads a hidden account with view-only keys: which records it holds and which are still unspent.
// Nothing here can spend. The bot server uses this to watch; the phone uses it to pick what to sell.
// Mirrors the official web app's steps (read from its code on 2026-12-22).
//
// Status: run with real money: the record of a deposit was found, opened and then
// spent in a private trade.
import {
  type AppResource,
  type Digest,
  AuthorityVerifyingKey,
  LEGACY_TRANSFER_LOGIC_REF,
  NullifierKey,
  attachNullifiers,
  calculateLabelRef,
  calculateValueRefFromAuth,
  decodePayAddress,
  deserializeResourcesPayload,
} from '@anomaorg/anoma-app-sdk';
import { type Hex, bytesToHex, hexToBytes, keccak256, stringToHex } from 'viem';
import { type AnomaPayIndexer, type IndexedRecord, ApiError } from './anomapay.js';
import { type ChainSettings, type Leg, numberOf, tokenAt } from './config.js';
import { base64 } from './format.js';
import { type Moment, type OwnRecord, historyOf, momentOf } from './history.js';
import { pause } from './patience.js';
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

type Found = Awaited<ReturnType<typeof deserializeResourcesPayload>>[number];
/**
 * What stands in a record, and its two marks, both without 0x: `made` is on the chain since it was
 * made, and `tag` will be once it is used up. The official app asks for the second one. `is`: what the
 * chain says of the first, `asked`: how many times nobody could tell, and `askedAt`: when that was last, see `inventedOf`.
 */
type Content = Pick<Found, 'encoded' | 'forwarder' | 'erc20TokenAddress'> & { made: string; tag: string; is?: 'real' | 'invented'; asked?: number; askedAt?: number };
/**
 * The records of one account that have been opened, by the way they stand on the chain. `null`: not
 * the account's money. A number: it did not open, so many times. What is in a record never changes,
 * and opening one takes a phone some thousandths of a second, so whoever reads an account again and
 * again keeps this in between.
 */
export type Opened = Map<Hex, Content | null | number>;
/** So often a record is tried that does not open, and so often somebody is asked whether one is real. It should take more than a bad moment to lose sight of money, but nobody is to keep a phone busy for good with what never opens. */
const TRIES = 3;
/** And after that nobody is asked again before this (milliseconds). */
const ASK_AGAIN_MS = 3_600_000;

/** For so long records are opened without a break (milliseconds). Then a finger on the screen, or the next person in the chat, has its turn. */
const SPELL_MS = 20;

/** Opens what has not been opened yet. */
async function open(records: IndexedRecord[], keys: ReadKeys, opened: Opened): Promise<void> {
  const tried = ({ payload }: IndexedRecord) => {
    const found = opened.get(payload);
    return found === undefined ? 0 : typeof found === 'number' ? found : TRIES;
  };
  const fresh = records.filter((r) => tried(r) < TRIES);
  if (!fresh.length) return;
  const secret = hexToBytes(keys.encryptionPrivateKey) as Uint8Array<ArrayBuffer>;
  const nullifierKey = new NullifierKey(hexToBytes(keys.nullifierKey));
  const own = ownRecord(keys.payAddress);
  let since = performance.now();
  for (const record of fresh) {
    if (performance.now() - since > SPELL_MS) {
      await pause(0);
      since = performance.now();
    }
    const [r] = attachNullifiers(await deserializeResourcesPayload(secret, [record]), nullifierKey);
    // Only plain values are kept: everything else keeps a place in the toolkit's memory.
    opened.set(record.payload, !r ? tried(record) + 1 : own(r) ? { encoded: r.encoded, forwarder: r.forwarder, erc20TokenAddress: r.erc20TokenAddress, made: bare(r.resource.commitment().toHex()), tag: r.nullifierHex } : null);
  }
}

/**
 * Tells the account's money from records that only look like it. Whoever knows an account's
 * address can write something onto the chain that opens with its key and reads "1,000,000 USDT".
 * It is money only if it belongs to this very account, if it stands for the coin and the contract
 * that it names, if both that contract and the program that made it are AnomaPay's (`genuine`), and
 * if AnomaPay's main contract has made it just so (`inventedOf`): all the rest is what the record
 * says of itself.
 */
function ownRecord(payAddress: string): (r: Found) => boolean {
  const text = (d: Digest) => base64(d.toBytes());
  const { authorityPublicKey, encryptionPublicKey } = decodePayAddress(payAddress);
  const owner = text(calculateValueRefFromAuth(new AuthorityVerifyingKey(authorityPublicKey), bytesToHex(encryptionPublicKey)));
  return ({ encoded, forwarder, erc20TokenAddress }) => !encoded.isEphemeral && encoded.valueRef === owner && encoded.labelRef === text(calculateLabelRef(forwarder as Hex, erc20TokenAddress as Hex));
}

/**
 * Every program that AnomaPay has made money with on BNB Chain, and every contract that has held it. Should it move on to new
 * ones, what was made with these must not vanish from sight. So a new one is added here (a test asks for it), and none is ever taken out.
 */
export const EVER = {
  programs: [LEGACY_TRANSFER_LOGIC_REF, '0xbcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3'],
  contracts: ['0x4902fdf89caa9f5957892367fe6ef2fa65daa607'],
};
function genuine(chain: ChainSettings): (r: Content) => boolean {
  // A program's name is longer than a contract's address, so none of `earlier` can be taken for the other.
  const { earlier = [] } = chain;
  const programs = new Set([chain.transferLogicVerifyingKey, ...earlier, ...EVER.programs].map((hex) => base64(hexToBytes(`0x${bare(hex)}`))));
  const contracts = new Set([chain.forwarderAddress, ...earlier, ...EVER.contracts].map((address) => address.toLowerCase()));
  return (r) => contracts.has(r.forwarder.toLowerCase()) && programs.has(r.encoded.logicRef);
}

/**
 * The account's encrypted records. Like the official app: ask first, and only when the indexer
 * answers that it does not know this key (401 or 404), hand it the key and ask again.
 */
async function recordsOf(indexer: AnomaPayIndexer, keys: ReadKeys): Promise<IndexedRecord[]> {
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

/**
 * A name for a record. Its nonce and random seed are unique to it, and they are its secret too, so
 * the name is a one-way digest of them: it is written down on the phone.
 */
export const recordId = (r: { nonce: string; randSeed: string }) => keccak256(stringToHex(`${r.nonce}:${r.randSeed}`)).slice(2, 26);

/** The marks of all records that AnomaPay's contract has made in a transaction (without 0x). Nothing where nobody can say. */
export type MarksOf = (transaction: string) => Promise<ReadonlySet<string> | undefined>;

/**
 * Those of them that AnomaPay's contract has never made. Since December 2026 anybody may hand it a
 * transaction with a program of their own, and what they write into it for this account may read like
 * anything. But its mark is worked out from all that is in it, and the contract writes down the marks
 * of what it has really made. What has been used up once was real: nobody else can use it up.
 * Where nobody could say three times, a record is taken for what it reads like, as the official app
 * does, and it is asked about again an hour later. `open`: for some of them it has not come to that yet.
 */
async function inventedOf<T extends { content: Content; transactionHash: string }>(unspent: T[], marksOf: MarksOf, now: number): Promise<{ invented: Set<T>; open: boolean }> {
  const unknown = (since = Infinity) => unspent.filter(({ content: { is, asked = 0, askedAt = 0 }, transactionHash }) => !is && transactionHash && (asked < TRIES || askedAt <= since));
  const rest = unknown(now - ASK_AGAIN_MS);
  await Promise.all(
    [...new Set(rest.map((r) => r.transactionHash))].map(async (hash) => {
      const marks = await marksOf(hash).catch(() => undefined);
      for (const { content, transactionHash } of rest) {
        if (transactionHash !== hash) continue;
        if (marks) content.is = marks.has(content.made) ? 'real' : 'invented';
        else Object.assign(content, { asked: (content.asked ?? 0) + 1, askedAt: now });
      }
    }),
  );
  return { invented: new Set(unspent.filter((r) => r.content.is === 'invented')), open: unknown(-Infinity).length > 0 };
}

/** What one request uses up and what it makes, by the names of the records. */
export interface Handed {
  used: string[];
  made: string[];
}

/** The transaction that made a record, and the one that used it up, as far as the indexer names them. */
export interface Trace {
  made?: Moment;
  spent?: Moment;
}

/** What an account holds on one network now, and everything it did to get there (oldest first). */
export interface Account {
  unspent: AppResource[];
  /** Records that read like money for this account, but that AnomaPay's contract has never made. `unproven`: there may be more, for somebody has still to say. */
  invented: Leg[];
  unproven: boolean;
  steps: Step[];
  /** Every record that is or ever was the account's. */
  records: Array<Trace & Pick<AppResource, 'nonce' | 'randSeed'>>;
  /** How many the indexer has listed, on every network and whoever has made them. */
  listed: number;
  /** Whether it has caught up for this account. Missing: it did not say. */
  synced?: boolean;
}

interface Reading {
  /** Requests that the caller itself has handed over. */
  handed?: Handed[];
  /** What the caller has kept of the readings before, for this very account. */
  opened?: Opened;
  /** Asks last of all how far the indexer is, so that this counts for everything it said before. Otherwise it is asked along the way, which is quicker. */
  strict?: boolean;
  /** Asks the chain what a transaction has made. Without it a record is believed. */
  marksOf?: MarksOf;
  /** The time, where this device's clock may be wrong. */
  now?: () => number;
}

/** Opens the account's records and works out which are unspent. The settings may still be on their way: the records lie with another server, which is asked meanwhile. */
export async function loadAccount(indexer: AnomaPayIndexer, keys: ReadKeys, network: ChainSettings | Promise<ChainSettings>, { handed = [], opened = new Map(), strict, marksOf, now }: Reading = {}): Promise<Account> {
  const [chain, all] = await Promise.all([network, recordsOf(indexer, keys)]);
  const listed = all.filter((r) => r.chainId === chain.chainId);
  await open(listed, keys, opened);
  const real = genuine(chain);
  const found = listed.flatMap(({ payload, ...at }) => {
    const content = opened.get(payload);
    return content && typeof content === 'object' && real(content) ? [{ ...content, ...at, content }] : [];
  });
  // The same record listed twice is still there only once.
  const mine = [...new Map(found.map((r) => [r.tag, r])).values()];

  const asked = mine.length ? indexer.spent(mine.map((r) => r.tag)) : Promise.resolve([]);
  // Not knowing whether it has caught up is no reason to show nothing.
  const status = async () => (await indexer.syncStatus(keys.discoveryPrivateKey).catch(() => [])).find((s) => s.chain_id === chain.chainId);
  const [marks, here] = await Promise.all([asked, strict ? asked.then(status) : status()]);
  // Until it has caught up it lists nothing. So an empty list may be from just before that and this word from just after, and an
  // account with money in it would be called empty. Without an answer to that, it has not said how far it is.
  const more = !strict && here?.synced && !all.length ? await recordsOf(indexer, keys).catch(() => undefined) : [];
  if (more?.length) return loadAccount(indexer, keys, chain, { handed, opened, marksOf, now });
  const spent = new Map(marks.map((n) => [bare(n.tag), n]));
  // A transaction happens as a whole or not at all. So where something is listed that a request has
  // made, what it used up is gone, even if the indexer does not say so (yet).
  const named = new Map(handed.length ? mine.map((r) => [recordId(r.encoded), r]) : []);
  const those = (ids: string[]) => ids.flatMap((id) => named.get(id) ?? []);
  for (const { used, made } of handed) {
    const [there] = those(made);
    if (there) for (const { tag } of those(used)) spent.set(tag, { tag, transaction_hash: there.transactionHash, timestamp: there.transactionTimestamp });
  }
  // What this device has asked for itself needs no proof.
  const own = new Set(those(handed.flatMap((h) => h.made)));
  const left = mine.filter((r) => !spent.has(r.tag));
  const { invented, open: unproven } = marksOf ? await inventedOf(left.filter((r) => !own.has(r)), marksOf, now?.() ?? Date.now()) : { invented: new Set<(typeof mine)[number]>(), open: false };
  const legOf = (r: (typeof mine)[number]): Leg => {
    const token = tokenAt(chain, r.erc20TokenAddress);
    return { symbol: token.symbol, amount: numberOf(BigInt(r.encoded.quantity), token) };
  };
  const past: OwnRecord[] = [];
  const traces: Account['records'] = [];
  for (const r of mine) {
    const gone = spent.get(r.tag);
    const made = r.transactionHash ? momentOf(r.transactionHash, r.transactionTimestamp) : undefined;
    const used = gone?.transaction_hash ? momentOf(gone.transaction_hash, gone.timestamp) : undefined;
    traces.push({ nonce: r.encoded.nonce, randSeed: r.encoded.randSeed, made, spent: used });
    if (made && !invented.has(r)) past.push({ ...legOf(r), made, spent: used });
  }
  return {
    invented: [...invented].map(legOf),
    unproven,
    unspent: left
      .filter((r) => !invented.has(r))
      .map((r) => ({ ...r.encoded, chainId: r.chainId, network: chain.chain, erc20TokenAddress: r.erc20TokenAddress, forwarder: r.forwarder })),
    steps: historyOf(past, now?.()),
    records: traces,
    listed: all.length,
    synced: more && here?.synced,
  };
}

/** For so long the indexer may know only one half of a transaction: what it has made, or what it has used up. */
export const MARKS_MS = 10 * 60_000;

/**
 * A deposit or a payment brings an account one record. A transaction that has brought it two gave
 * change, so it used something up. As long as the indexer does not name what, this step is written
 * down only in half, and what was paid would seem to be still there. Not for long, though: a
 * stranger could pay in two pieces, and nobody else is to decide what an account shows.
 */
export function halfWritten(records: Trace[], at: number): boolean {
  const used = new Set(records.map((r) => r.spent?.hash));
  const brought = records.flatMap(({ made }) => (made && Math.abs(at - made.at) < MARKS_MS && !used.has(made.hash) ? [made.hash] : []));
  return new Set(brought).size < brought.length;
}

/**
 * A reading that is safe to act on, or null when it might mix "before" and "after" of a
 * transaction: the indexer finds an account's new records and learns of spent ones in separate
 * steps, so a reading taken in between could show money missing that is only in transit, or money
 * that is long gone. Null unless the indexer says it has caught up for this account, when new
 * records turned up while we were reading, as long as the newest step is only half there, and until
 * somebody has said whether what came in is real, or has been asked in vain often enough. The
 * caller simply reads again a little later. `at`: now. `how`: see Reading.
 */
export async function loadSettled(indexer: AnomaPayIndexer, keys: ReadKeys, chain: ChainSettings, at: number, how: Pick<Reading, 'opened' | 'marksOf'> = {}): Promise<Account | null> {
  const account = await loadAccount(indexer, keys, chain, { ...how, strict: true, now: () => at });
  const again = await indexer.records(keys.discoveryPrivateKey);
  // Not knowing whether the indexer has caught up counts as "not caught up".
  return account.synced && again.length === account.listed && !account.unproven && !halfWritten(account.records, at) ? account : null;
}

/** How much of an account a reading has shown: the records made for it, and how many of those are used up. */
export interface Extent {
  made: number;
  used: number;
  /** Which records these are, see `namesOf`. A server may lose an old one in the same moment in which it shows a new one: then there are as many as before, and not the same. */
  names?: string;
  /** The indexer is showing less than this: how much, and since when that and nothing else. */
  less?: readonly [made: number, used: number];
  lessSince?: number;
  /** At that moment something was on its way: what it used up was listed, and what it made was not. So as many used as made does not mean that nothing is there. */
  open?: true;
}

const DAY_MS = 86_400_000;

/** So many letters of its name tell a record from all the others of one account. */
const LETTERS = 6;
/** Each record by the end of its name, and behind that whether it is used up. */
const namesOf = (records: Account['records']): string => records.map((r) => `${recordId(r).slice(-LETTERS)}${r.spent ? 1 : 0}`).sort().join('');
/** Whether one that was there before is there no more, or is said to be unused again. */
function forgets(before: string | undefined, now: string): boolean {
  const each = (names = '') => names.match(/.{7}/g) ?? [];
  const is = new Set(each(now));
  return each(before).some((x) => !is.has(x) && !(x.endsWith('0') && is.has(`${x.slice(0, -1)}1`)));
}

/**
 * What stands on a chain stays there. So a reading with fewer records than one before it, with
 * fewer of them used up, or without one of them, does not show the account but an indexer that has forgotten something. It
 * would read "0 USDT", or offer money that is long spent. `before`: what was kept of the readings
 * so far. `lacks`: something is missing for certain, whatever there was before. Returns what to
 * keep from now on, and whether this reading is to be believed.
 *
 * A block may be replaced on the chain, and a step with it. So what shows the same, and less, for so
 * many `days` is taken for the truth. One that changes meanwhile is that of a server which is only
 * just coming back, and no chain forgets all that an account has ever done.
 */
export function weigh({ records, unspent, invented }: Pick<Account, 'records' | 'unspent' | 'invented'>, before: Extent | undefined, at: number, lacks = false, days = 1): { extent: Extent; whole: boolean } {
  // What was invented is listed, too, and nobody has used it up.
  const extent = { made: records.length, used: records.length - unspent.length - invented.length, ...(records.length > 0 && { names: namesOf(records) }) };
  const { made, used, names, less, lessSince = at }: Extent = before ?? { made: 0, used: 0 };
  if (!lacks && extent.made >= made && extent.used >= used && !forgets(names, namesOf(records))) return { extent, whole: true };
  const since = less?.[0] === extent.made && less[1] === extent.used ? lessSince : at;
  const emptied = extent.made === 0 && made > 1;
  return at - since >= days * DAY_MS && !emptied ? { extent, whole: true } : { extent: { made, used, ...(names !== undefined && { names }), less: [extent.made, extent.used], lessSince: since }, whole: false };
}

/** Sums unspent records per coin, in each coin's smallest unit. */
export function balancesOf(resources: AppResource[], chain: ChainSettings): Map<string, bigint> {
  const out = new Map<string, bigint>();
  for (const r of resources) {
    const { symbol } = tokenAt(chain, r.erc20TokenAddress);
    out.set(symbol, (out.get(symbol) ?? 0n) + BigInt(r.quantity));
  }
  return out;
}
