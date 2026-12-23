// The walk through the phone's screens (scripts/walk-money-screens.ts) plays AnomaPay and the chain.
// A wallet that offers the same money twice has to fail there as it would with real money, so what
// is played must say no wherever the chain does.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import { beforeAll, describe, expect, it } from 'vitest';
import { HiddenRecords, type Request } from '../scripts/walk/records';
import { keyringFromSeed, newSeed, payAddressOf } from '../src/core/account';
import { initSdkNode } from '../src/core/sdk-node';

beforeAll(initSdkNode);

const somebody = () => payAddressOf(keyringFromSeed(newSeed()));

const onTheWire = (r: AppResource, more: object = {}) => ({ is_ephemeral: false, quantity: String(r.quantity), logic_ref: r.logicRef, label_ref: r.labelRef, value_ref: r.valueRef, nonce: r.nonce, rand_seed: r.randSeed, nk_commitment: r.nkCommitment, ...more });
/** Uses up a record and makes a new one of the same amount. */
const passOn = (r: AppResource, id: string, more: object = {}): Request => ({
  id, hash: `0x${id}`, body: { resources: [{ consumed: { resource: onTheWire(r) } }, { created: { resource: onTheWire(r, { nonce: id, rand_seed: id, ...more }) } }] },
});

describe('the played AnomaPay', () => {
  it('takes a record once: not in two requests at a time, and not again before the indexer has read of it', async () => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const mine = somebody();
    const { unspent } = await records.account(mine);
    expect(unspent).toHaveLength(1);
    const first = passOn(unspent[0], 'a1');
    const second = passOn(unspent[0], 'b2');
    expect(records.wrongWith(first.body, [])).toBeUndefined();
    expect(records.wrongWith(second.body, [first])).toMatch(/in another request already/);

    records.behind = true;
    expect(records.finish(first, 1_000)).toBe(0n);
    expect((await records.account(mine)).unspent[0].nonce).toBe(unspent[0].nonce);
    expect(records.wrongWith(second.body, [])).toMatch(/spent before/);

    records.behind = false;
    const after = await records.account(mine);
    expect([after.unspent.map((r) => r.nonce), after.records!.map((r) => Boolean(r.spent))]).toEqual([['a1'], [true, false]]);
    expect(records.wrongWith(second.body, [])).toMatch(/spent before/);
    expect(records.wrongWith(passOn(after.unspent[0], 'c3').body, [])).toBeUndefined();
  });

  it('takes nothing that was never there, and nothing that does not add up', async () => {
    const records = new HiddenRecords([['USDT', '50']], []);
    const { unspent: [r] } = await records.account(somebody());
    expect(records.wrongWith(passOn({ ...r, nonce: 'made up' }, 'a1').body, [])).toMatch(/does not exist/);
    expect(records.wrongWith(passOn(r, 'a1', { quantity: String(r.quantity + 1n) }).body, [])).toMatch(/does not add up/);
    expect(records.wrongWith(passOn(r, 'a1', { quantity: String(r.quantity - 1n) }).body, [])).toMatch(/does not add up/);
    expect(records.wrongWith(passOn(r, 'a1', { label_ref: 'another coin' }).body, [])).toMatch(/does not add up/);
  });
});
