// The walk through the phone's screens (scripts/walk-money-screens.ts) plays AnomaPay and the chain.
// A wallet that offers the same money twice, or that writes a record which nobody can open, has to
// fail there as it would with real money, so what is played must say no wherever the chain does.
import type { AppResource, UserKeyring } from '@anomaorg/anoma-app-sdk';
import { beforeAll, describe, expect, it } from 'vitest';
import { fromWire, markOf } from '../scripts/walk/judge';
import { type Request, HiddenRecords, recordsIn } from '../scripts/walk/records';
import { initSdkNode } from '../src/bot/sdk-node';
import { keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account';
import { toWire } from '../src/core/anomapay';
import { balancesOf } from '../src/core/balance';
import { SNAPSHOT, cashToken, chainOf, toUnits } from '../src/core/config.js';
import { signedBy } from '../src/core/request';
import { transferRequestBuilder } from '../src/core/transfer';

const chain = chainOf(SNAPSHOT);
const usdt = cashToken(chain);
const NOW = Date.UTC(2026, 11, 24, 12);

beforeAll(initSdkNode);

function somebody() {
  const keyring = keyringFromSeed(newSeed());
  const keys = { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) };
  return { keyring, keys, reads: async (records: HiddenRecords) => {
    const { unspent, steps } = await records.read(keys, NOW);
    return { unspent, steps, usdt: Number(balancesOf(unspent, chain).get('USDT') ?? 0n) / 1e18 };
  } };
}

/** A payment as the phone hands it over, with a fee of 0.05 USDT. */
async function payment(from: UserKeyring, resources: AppResource[], payAddress: string, amount: string, id: string): Promise<Request> {
  const build = await transferRequestBuilder({ chain, token: usdt, amount: toUnits(amount, 18), to: { kind: 'anomapay', payAddress }, resources, keyring: from });
  const wire = toWire(signedBy(from.authorityKeyPair.privateKey, build(toUnits('0.05', 18))));
  return { id, hash: `0x${id.repeat(32)}`, body: JSON.parse(JSON.stringify(wire, (_, v) => (typeof v === 'bigint' ? String(v) : v))) };
}

describe('the played AnomaPay', () => {
  it('takes a record once: not in two requests at a time, and not again before its reading server knows of it', async () => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const [mine, friend] = [somebody(), somebody()];
    const { unspent } = await mine.reads(records);
    expect(unspent).toHaveLength(1);
    const [first, second] = await Promise.all(['a1', 'b2'].map((id) => payment(mine.keyring, unspent, friend.keys.payAddress, '10', id)));
    expect(records.wrongWith(first.body, [])).toBeUndefined();
    expect(records.wrongWith(second.body, [first])).toMatch(/in another request already/);

    records.behind = true;
    expect(records.finish(first, NOW)).toBe(0n);
    expect(await mine.reads(records)).toMatchObject({ usdt: 50, steps: [] });
    expect(records.wrongWith(second.body, [])).toMatch(/spent before/);

    records.behind = false;
    const after = await mine.reads(records);
    expect(after).toMatchObject({ usdt: 39.95, steps: [{ kind: 'out', at: NOW, hash: first.hash, paid: { symbol: 'USDT', amount: expect.closeTo(10.05) } }] });
    // Whoever is paid before anybody has seen them starts with what they were paid.
    expect((await friend.reads(records)).usdt).toBe(10);
    expect(records.wrongWith(second.body, [])).toMatch(/spent before/);
    expect(records.wrongWith((await payment(mine.keyring, after.unspent, friend.keys.payAddress, '1', 'c3')).body, [])).toBeUndefined();
  });

  it('can know what was used up before it knows what was made of it, and can still be reading the past', async () => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const [mine, friend] = [somebody(), somebody()];
    const { unspent } = await mine.reads(records);
    const request = await payment(mine.keyring, unspent, friend.keys.payAddress, '10', 'a1');
    const nullifiers = fromWire(request.body).resources.flatMap((r) => ('consumed' in r && !r.consumed.resource.isEphemeral ? [markOf(r.consumed).toHex()] : []));
    const says = async (path: string) => {
      const list: any = await records.says('/tags', mine.keys.discoveryPrivateKey);
      const marks: any = await records.says('/nullifying-transactions', null, { nullifiers });
      const state: any = await records.says('/sync-status', mine.keys.discoveryPrivateKey);
      return `${path}: ${list.resources[0].resources.length} listed, ${marks[0].nullifiers.length} used up, ${state[0].synced ? 'up to date' : 'still reading'}`;
    };
    expect(await says('before')).toBe('before: 1 listed, 0 used up, up to date');
    records.behind = true;
    records.finish(request, NOW);
    expect(await says('behind')).toBe('behind: 1 listed, 0 used up, up to date');
    records.behind = 'half';
    expect(await says('half')).toBe('half: 1 listed, 1 used up, up to date');
    records.behind = false;
    expect(await says('whole')).toBe('whole: 2 listed, 1 used up, up to date');
    records.synced = false;
    expect(await says('reading')).toBe('reading: 0 listed, 1 used up, still reading');
  });

  it('counts every record of a request that lasts, made or used up', async () => {
    const records = new HiddenRecords([['USDT', '4'], ['USDT', '4'], ['USDT', '4']], []);
    const mine = somebody();
    const { unspent } = await mine.reads(records);
    const of = async (amount: string) => recordsIn((await payment(mine.keyring, unspent, somebody().keys.payAddress, amount, 'a1')).body);
    // Three are made: for whom it is paid to, of what is left, and of the fee. One is enough to pay 3, and 11 takes all three.
    expect([await of('3'), await of('11')]).toEqual([1 + 3, 3 + 3]);
  });

  it('takes nothing that was never there, and nothing that does not add up', async () => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const mine = somebody();
    const { body } = await payment(mine.keyring, (await mine.reads(records)).unspent, somebody().keys.payAddress, '10', 'a1');
    const paid = body.resources.find((r: any) => r.created?.resource.quantity === String(toUnits('10', 18))).created.resource;
    const used = body.resources.find((r: any) => r.consumed && !r.consumed.resource.is_ephemeral).consumed.resource;
    const but = (r: any, more: object) => {
      const was = { ...r };
      Object.assign(r, more);
      return [records.wrongWith(body, []), Object.assign(r, was)][0];
    };
    expect(records.wrongWith(body, [])).toBeUndefined();
    expect(but(used, { nonce: Buffer.alloc(32, 7).toString('base64') })).toMatch(/does not exist/);
    expect(but(paid, { quantity: String(BigInt(paid.quantity) + 1n) })).toMatch(/does not add up/);
    expect(but(paid, { quantity: String(BigInt(paid.quantity) - 1n) })).toMatch(/does not add up/);
    expect(but(paid, { label_ref: Buffer.alloc(32, 7).toString('base64') })).toMatch(/does not add up/);
    expect(records.wrongWith(body, [])).toBeUndefined();
  });

  it.each([['nothing', 60], ['receiverEncryptionPublicKey', 50], ['receiverDiscoveryPublicKey', 50], ['tokenContractAddress', 50]])('loses the money of a wallet that names a wrong one here: %s', async (name, has) => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const [mine, friend, other] = [somebody(), somebody(), somebody()];
    expect((await friend.reads(records)).usdt).toBe(50);
    const { unspent } = await mine.reads(records);
    const [request, elsewhere] = await Promise.all([friend, other].map(({ keys }) => payment(mine.keyring, unspent, keys.payAddress, '10', 'a1')));
    const [right, wrong] = [request, elsewhere].map(({ body }) => body.resources.find((r: any) => r.created?.resource.quantity === String(toUnits('10', 18))).created.witnessData.TokenTransferPersistent);
    wrong.tokenContractAddress = chain.tokens.find((t) => t.symbol === 'PEPE')!.address;
    if (name !== 'nothing') right[name] = wrong[name];
    records.finish(request, NOW);
    expect((await friend.reads(records)).usdt).toBe(has);
  });

  it('says what it has only to whoever has handed over the right key', async () => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const [mine, other] = [somebody().keys, somebody().keys];
    await records.meet(mine.payAddress);
    expect(await records.says('/tags', mine.discoveryPrivateKey)).toBeUndefined();
    await expect(records.says('/add_key', null, { public_key: other.discoveryPublicKey, secret_key: mine.discoveryPrivateKey })).rejects.toThrow(/do not belong together/);
    await records.says('/add_key', null, { public_key: mine.discoveryPublicKey, secret_key: mine.discoveryPrivateKey });
    expect(await records.says('/tags', mine.discoveryPrivateKey)).toMatchObject({ resources: [{ chain: 56, resources: [{}] }] });
    expect(await records.says('/tags', other.discoveryPrivateKey)).toBeUndefined();
  });
});
