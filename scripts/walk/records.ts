// The hidden records behind the stand-in for AnomaPay: what each account in a walk holds, and what
// finished requests did to it. The phone and the bot read the same ones, as in reality.
//
// A request is looked at the way the chain has to look at it: it must add up, coin by coin, and may
// only use up records that are there, not spent, and in no other request. So a wallet that offers
// the same money twice or loses some on the way fails here too, and not only with real money.
import { type AppResource, TransferBuilder, calculateLabelRef, decodePayAddress } from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { toChainConfig } from '../../src/core/account.js';
import { type Account, balancesOf } from '../../src/core/balance.js';
import { type TokenInfo, SNAPSHOT, chainOf, numberOf, toUnits, tokenCalled } from '../../src/core/config.js';
import { type Moment, type OwnRecord, historyOf } from '../../src/core/history.js';
import { initSdkNode } from '../../src/core/sdk-node.js';
import type { Step } from '../../src/core/trail.js';

const chain = chainOf(SNAPSHOT);
const { forwarderAddress } = toChainConfig(chain);
/** The contract that would keep the money if AnomaPay moved to a new one. */
export const NEXT_FORWARDER: Hex = `0x${'77'.repeat(20)}`;
const base64 = (bytes: Uint8Array) => Buffer.from(bytes).toString('base64');

/** A record as it goes over the wire. */
interface Wire {
  quantity: string;
  is_ephemeral: boolean;
  logic_ref: string;
  label_ref: string;
  value_ref: string;
  nonce: string;
  rand_seed: string;
  nk_commitment: string;
}
/** What a record's label stands for: a coin, and the contract that keeps it. */
interface Kind {
  token: TokenInfo;
  forwarder: Hex;
}
interface Kept extends OwnRecord {
  name: string;
  owner: string;
  resource: AppResource;
}
export interface Request {
  id: string;
  hash: Hex;
  /** Exactly what the phone sent. */
  body: any;
  end?: 'completed' | 'failed';
}

const nameOf = (nonce: string, randSeed: string) => `${nonce}:${randSeed}`;
const sideOf = (body: any, side: 'consumed' | 'created'): Wire[] => body.resources.flatMap((r: any) => (r[side] ? [r[side].resource] : []));
/** Real records only, not the helpers that begin and end inside one request. */
const lasting = (list: Wire[]) => list.filter((r) => !r.is_ephemeral && BigInt(r.quantity) > 0n);

/** The transaction that everything an account starts with came in. */
const START = '0xstart';

let tools: Promise<{ builder: TransferBuilder; kinds: Map<string, Kind> }> | undefined;
const ready = () =>
  (tools ??= (async () => {
    await initSdkNode();
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const kinds = [forwarderAddress, NEXT_FORWARDER].flatMap((forwarder) => chain.tokens.map((token) => ({ token, forwarder })));
    return { builder, kinds: new Map(kinds.map((k) => [base64(calculateLabelRef(k.forwarder, k.token.address as Hex).toBytes()), k])) };
  })());

export class HiddenRecords {
  private kept: Kept[] = [];
  private known = new Set<string>();
  /** What finished requests have used up. The chain knows that at once, the indexer only later. */
  private used = new Set<string>();
  private unlisted: Array<{ request: Request; moment: Moment }> = [];
  /** While true, the indexer has not yet read what was finished in the meantime. */
  behind = false;

  /** `holds`: what every account that turns up starts with; a coin that is on no list goes by its contract. `before`: what it did to get there. */
  constructor(private holds: Array<[symbol: string, amount: string]>, private before: Step[]) {}

  /** What a reading with the view-only keys gives. */
  async account(payAddress: string): Promise<Account> {
    const { builder } = await ready();
    const receiver = decodePayAddress(payAddress);
    const owner = base64(receiver.nullifierKeyCommitment);
    if (!this.known.has(owner)) {
      this.known.add(owner);
      for (const [symbol, amount] of this.holds) {
        const token = tokenCalled(chain, symbol)!;
        const r = builder.client.createTransferResource({ forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: receiver, token: token.address as Hex }).encode();
        this.keep(owner, { token, forwarder: forwarderAddress }, r, { hash: START, at: 0 });
      }
    }
    if (!this.behind) for (const { request, moment } of this.unlisted.splice(0)) await this.settle(request, moment);
    const mine = this.kept.filter((r) => r.owner === owner);
    return {
      unspent: mine.filter((r) => !r.spent).map((r) => r.resource),
      steps: [...this.before, ...historyOf(mine).filter((s) => s.hash !== START)],
      records: mine.map(({ resource: { nonce, randSeed }, made, spent }) => ({ nonce, randSeed, made, spent })),
    };
  }

  /** The same reading in the form the bot takes it (see src/bot/watcher.ts). */
  async look(payAddress: string): Promise<[seen: Record<string, number>, steps: Step[]]> {
    const { unspent, steps } = await this.account(payAddress);
    const seen = Object.fromEntries([...balancesOf(unspent, chain)].map(([symbol, units]) => [symbol, numberOf(units, tokenCalled(chain, symbol)!)]));
    return [seen, steps];
  }

  /** Why the chain would not take this request. `open`: the requests whose end is not known yet. */
  wrongWith(body: any, open: Request[]): string | undefined {
    const sums = new Map<string, bigint>();
    for (const [side, sign] of [['consumed', 1n], ['created', -1n]] as const) {
      for (const r of sideOf(body, side)) {
        const kind = `${r.logic_ref} ${r.label_ref}`;
        sums.set(kind, (sums.get(kind) ?? 0n) + sign * BigInt(r.quantity));
      }
    }
    if ([...sums.values()].some((n) => n !== 0n)) return 'the request does not add up';
    const inUse = new Set(open.flatMap((o) => lasting(sideOf(o.body, 'consumed')).map((r) => nameOf(r.nonce, r.rand_seed))));
    for (const r of lasting(sideOf(body, 'consumed'))) {
      const name = nameOf(r.nonce, r.rand_seed);
      const there = this.kept.find((k) => k.name === name);
      if (!there) return 'a record is used that does not exist';
      if (this.used.has(name)) return 'a record is used that was spent before';
      if (inUse.has(name)) return 'a record is used that is in another request already';
    }
    return undefined;
  }

  /** The request has gone through. Returns how much it took out of the ordinary deposit address. */
  finish(request: Request, at: number): bigint {
    this.unlisted.push({ request, moment: { hash: request.hash, at } });
    for (const r of lasting(sideOf(request.body, 'consumed'))) this.used.add(nameOf(r.nonce, r.rand_seed));
    return request.body.resources.reduce((sum: bigint, r: any) => (r.consumed?.witnessData?.TokenTransferEphemeralWrap ? sum + BigInt(r.consumed.resource.quantity) : sum), 0n);
  }

  private async settle({ body }: Request, moment: Moment): Promise<void> {
    const { kinds } = await ready();
    const used = new Set(lasting(sideOf(body, 'consumed')).map((r) => nameOf(r.nonce, r.rand_seed)));
    for (const k of this.kept) if (used.has(k.name)) k.spent = moment;
    for (const r of lasting(sideOf(body, 'created'))) {
      const resource = { isEphemeral: false, quantity: BigInt(r.quantity), logicRef: r.logic_ref, labelRef: r.label_ref, valueRef: r.value_ref, nonce: r.nonce, randSeed: r.rand_seed, nkCommitment: r.nk_commitment };
      this.keep(r.nk_commitment, kinds.get(r.label_ref)!, resource, moment);
      // Whoever got something by a payment does not start with the usual amounts on top of it.
      this.known.add(r.nk_commitment);
    }
  }

  private keep(owner: string, { token, forwarder }: Kind, r: Pick<AppResource, 'isEphemeral' | 'quantity' | 'logicRef' | 'labelRef' | 'valueRef' | 'nonce' | 'randSeed' | 'nkCommitment'>, made: Moment): void {
    const resource: AppResource = { ...r, chainId: chain.chainId, network: chain.chain, erc20TokenAddress: token.address as Hex, forwarder };
    this.kept.push({ name: nameOf(r.nonce, r.randSeed), owner, resource, symbol: token.symbol, amount: numberOf(BigInt(r.quantity), token), made });
  }
}
