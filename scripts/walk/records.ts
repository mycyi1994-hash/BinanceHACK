// The hidden records behind the stand-in for AnomaPay: what stands on the chain, and what AnomaPay's
// reading server says about it. The phone and the bot read the same ones, as in reality.
//
// Each is encrypted with the key that its request names, and found with the one that it names. So a
// wallet that named a wrong one would lose sight of its own money here, too. And a request is looked
// at the way the chain has to look at it: it must add up, coin by coin, and may only use up records
// that are there, not spent, and in no other request. So a wallet that offers the same money twice
// or loses some on the way fails here too, and not only with real money.
import { KeyPair, TransferBuilder, calculateLabelRef, decodePayAddress } from '@anomaorg/anoma-app-sdk';
import { type EncodedResource, Resource } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { initSdkNode } from '../../src/bot/sdk-node.js';
import { toChainConfig } from '../../src/core/account.js';
import { AnomaPayIndexer } from '../../src/core/anomapay.js';
import { type Account, type ReadKeys, loadSettled } from '../../src/core/balance.js';
import { addedUp } from '../../src/core/company.js';
import { type TokenInfo, SNAPSHOT, chainOf, numberOf, toUnits, tokenCalled } from '../../src/core/config.js';
import type { Step } from '../../src/core/trail.js';
import { fromWire, markOf, publicKey } from './judge.js';
import { sealed } from './seal.js';

const chain = chainOf(SNAPSHOT);
const { forwarderAddress } = toChainConfig(chain);
/** The contract that would keep the money if AnomaPay moved to a new one. */
export const NEXT_FORWARDER: Hex = `0x${'77'.repeat(20)}`;

/** A transaction. `at`: in seconds. */
interface Moment {
  hash: string;
  at: number;
}
interface Kept {
  name: string;
  /** Whose: the public half of the key that finds it. */
  finder: Hex;
  /** As it stands on the chain. */
  written: Hex;
  made: Moment;
  /** What only its owner can read there. */
  token: Hex;
  quantity: bigint;
  /** What the main contract has written down when it was made. */
  mark: string;
  /** Somebody has only written it there, with a program of their own: no money has ever stood behind it. */
  invented?: boolean;
}
export interface Request {
  id: string;
  hash: Hex;
  /** Exactly what the phone sent. */
  body: any;
  end?: 'completed' | 'failed';
}

const nameOf = (r: EncodedResource) => `${r.nonce}:${r.randSeed}`;
/** Real records only, not the helpers that begin and end inside one request. */
const lasts = (r: EncodedResource) => !r.isEphemeral && r.quantity > 0n;
const usedBy = (body: any) => fromWire(body).resources.flatMap((r) => ('consumed' in r && lasts(r.consumed.resource) ? [r.consumed] : []));
const madeBy = (body: any) => fromWire(body).resources.flatMap((r) => ('created' in r && lasts(r.created.resource) ? [r.created] : []));
/** How many hidden records a request uses up and makes. */
export const recordsIn = (body: any): number => usedBy(body).length + madeBy(body).length;

/** The transaction that brought everything an account starts with. Nobody is shown it: `before` tells instead how the account came to what it has. */
export const START = '0xstart';

let maker: Promise<TransferBuilder> | undefined;
const ready = () => (maker ??= initSdkNode().then(() => TransferBuilder.init(chain.transferLogicVerifyingKey)));

export class HiddenRecords {
  private kept: Kept[] = [];
  /** The accounts that have ever held something. */
  private known = new Set<Hex>();
  /** The secret keys that the reading server was handed. Asked with another one, it says that it does not know it. */
  private handed = new Set<string>();
  /** What finished requests have used up, by name. The chain knows that at once. */
  private used = new Set<string>();
  /** The same as the reading server knows it, which may be later: the marks on the chain. */
  private marks = new Map<string, Moment>();
  /** The finished requests of which it does not yet know what they have used up, and what they have made. */
  private unmarked: Array<{ request: Request; moment: Moment }> = [];
  private unlisted: Array<{ request: Request; moment: Moment }> = [];
  /** While true, the reading server has not yet read what was finished in the meantime. "half": it knows what has been used up, but not yet what was made. */
  behind: boolean | 'half' = false;
  /** While false, it says that it is still reading the past of whoever asks, and lists nothing. */
  synced = true;

  /** `holds`: what every account that turns up starts with; a coin that is on no list goes by its contract. `before`: what it did to get there. */
  constructor(private holds: Array<[symbol: string, amount: string]>, private before: Step[]) {}

  /** Whoever reads an account says first which one. If it was never seen, it is given what it starts with. Returns what it did to get there. */
  async meet(payAddress: string): Promise<Step[]> {
    const { client } = await ready();
    const receiver = decodePayAddress(payAddress);
    const finder = bytesToHex(receiver.discoveryPublicKey);
    if (!this.known.has(finder)) {
      for (const [symbol, amount] of this.holds) {
        const { address, decimals } = tokenCalled(chain, symbol)!;
        const r = client.createTransferResource({ forwarderAddress, quantity: toUnits(amount, decimals), receiverPublicKeys: receiver, token: address as Hex });
        this.write(r.encode(), address as Hex, finder, receiver.encryptionPublicKey, { hash: START, at: 0 });
      }
      this.known.add(finder);
    }
    return this.before;
  }

  /** AnomaPay's reading server. `key`: the secret one that a question comes with. No answer: it does not know that key. */
  async says(path: string, key: string | null, body?: any): Promise<unknown> {
    await ready();
    if (this.behind !== true) for (const { request, moment } of this.unmarked.splice(0)) for (const r of usedBy(request.body)) this.marks.set(markOf(r).toHex(), moment);
    if (!this.behind) for (const { request, moment } of this.unlisted.splice(0)) this.list(request, moment);
    const finderOf = (secret: string) => bytesToHex(KeyPair.derivePublicKey(hexToBytes(secret as Hex) as Uint8Array<ArrayBuffer>));
    if (path === '/add_key') {
      if (finderOf(body.secret_key) !== body.public_key) throw new Error('The wallet has handed over two keys that do not belong together');
      return this.handed.add(body.secret_key), { status: 'ok' };
    }
    if (path === '/nullifying-transactions') {
      const nullifiers = body.nullifiers.flatMap((tag: string) => (this.marks.has(tag) ? [{ tag, transaction_hash: this.marks.get(tag)!.hash, timestamp: this.marks.get(tag)!.at }] : []));
      return [{ chain_id: chain.chainId, nullifiers }];
    }
    if (!key || !this.handed.has(key)) return undefined;
    if (path === '/sync-status') return [{ chain_id: chain.chainId, synced: this.synced, delay: 0 }];
    if (path !== '/tags') throw new Error(`Nobody has said what AnomaPay's reading server answers to ${path}`);
    const finder = finderOf(key);
    const resources = this.kept.filter((r) => this.synced && r.finder === finder).map((r) => ({ resource_payload: { blob: r.written }, transaction_hash: r.made.hash, transaction_timestamp: r.made.at }));
    return { resources: [{ chain: chain.chainId, resources }] };
  }

  /** An account, read as the bot reads it (src/bot/watcher.ts). */
  async read(keys: ReadKeys, now: number): Promise<Account> {
    const before = await this.meet(keys.payAddress);
    const asked: typeof fetch = async (url, init) => {
      const said = await this.says(new URL(String(url)).pathname, new Headers(init?.headers).get('x-discovery-key'), init?.body && JSON.parse(String(init.body)));
      return new Response(JSON.stringify(said ?? {}), { status: said ? 200 : 401 });
    };
    const account = await loadSettled(new AnomaPayIndexer(undefined, asked), keys, chain, now, { marksOf: async (hash) => new Set(this.made(hash)) });
    if (!account) throw new Error('The account stands there only in half');
    return { ...account, steps: [...before, ...account.steps.filter((s) => s.hash !== START)] };
  }

  /** The marks of what a transaction has made. That of an invented record is not the one of what is written in it. */
  made(hash: string): string[] {
    const there = this.kept.filter((r) => r.made.hash === hash);
    return there.map((r) => (r.invented ? 'f'.repeat(64) : r.mark));
  }

  /** Somebody writes a record for this account that reads like money. */
  async invent(payAddress: string, symbol: string, amount: string, at: number): Promise<void> {
    const { client } = await ready();
    const { address, decimals } = tokenCalled(chain, symbol)!;
    const to = decodePayAddress(payAddress);
    const r = client.createTransferResource({ forwarderAddress, quantity: toUnits(amount, decimals), receiverPublicKeys: to, token: address as Hex });
    this.write(r.encode(), address as Hex, bytesToHex(to.discoveryPublicKey), to.encryptionPublicKey, { hash: `0x${'e'.repeat(64)}`, at: Math.floor(at / 1000) });
    this.kept.at(-1)!.invented = true;
  }

  /** How much of a coin all accounts here have together: what their records hold, or what they say they have come to, if that is more. */
  sumOf({ address, decimals, symbol }: TokenInfo): number {
    const mine = this.kept.filter((r) => r.token.toLowerCase() === address.toLowerCase() && !r.invented && !this.used.has(r.name));
    return Math.max(numberOf(mine.reduce((n, r) => n + r.quantity, 0n), { decimals }), addedUp(this.before)(symbol));
  }

  /** Why the chain would not take this request. `open`: the requests whose end is not known yet. */
  wrongWith(body: any, open: Request[]): string | undefined {
    const sums = new Map<string, bigint>();
    for (const r of fromWire(body).resources) {
      const [{ logicRef, labelRef, quantity }, sign] = 'consumed' in r ? [r.consumed.resource, 1n] : [r.created.resource, -1n];
      const kind = `${logicRef} ${labelRef}`;
      sums.set(kind, (sums.get(kind) ?? 0n) + sign * quantity);
    }
    if ([...sums.values()].some((n) => n !== 0n)) return 'the request does not add up';
    const inUse = new Set(open.flatMap((o) => usedBy(o.body).map((r) => nameOf(r.resource))));
    for (const name of usedBy(body).map((r) => nameOf(r.resource))) {
      if (!this.kept.some((k) => k.name === name && !k.invented)) return 'a record is used that does not exist';
      if (this.used.has(name)) return 'a record is used that was spent before';
      if (inUse.has(name)) return 'a record is used that is in another request already';
    }
    return undefined;
  }

  /** The request has gone through. Returns how much it took out of the ordinary deposit address. */
  finish(request: Request, at: number): bigint {
    const done = { request, moment: { hash: request.hash, at: Math.floor(at / 1000) } };
    this.unmarked.push(done);
    this.unlisted.push(done);
    for (const r of usedBy(request.body)) this.used.add(nameOf(r.resource));
    // A trade takes something in as well, but from the contract that has traded. Only a deposit begins with it.
    const [{ consumed }] = request.body.resources;
    return consumed?.witnessData?.TokenTransferEphemeralWrap ? BigInt(consumed.resource.quantity) : 0n;
  }

  /** The reading server has found what a finished request has made, and for whom. */
  private list({ body }: Request, moment: Moment): void {
    for (const { resource, witnessData } of madeBy(body)) {
      const names = witnessData.TokenTransferPersistent!;
      const finder = bytesToHex(publicKey(names.receiverDiscoveryPublicKey));
      this.write(resource, names.tokenContractAddress!, finder, publicKey(names.receiverEncryptionPublicKey), moment);
      // Whoever got something by a payment does not start with the usual amounts on top of it.
      this.known.add(finder);
    }
  }

  private write(r: EncodedResource, token: Hex, finder: Hex, to: Uint8Array, made: Moment): void {
    const fits = (forwarder: Hex) => Buffer.from(calculateLabelRef(forwarder, token).toBytes()).toString('base64') === r.labelRef;
    const written = sealed(r, { forwarder: fits(NEXT_FORWARDER) ? NEXT_FORWARDER : forwarderAddress, token }, to);
    this.kept.push({ name: nameOf(r), finder, written, made, token, quantity: BigInt(r.quantity), mark: Resource.decode(r).commitment().toHex() });
  }
}
