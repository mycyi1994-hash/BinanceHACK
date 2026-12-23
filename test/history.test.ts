// The account's past, worked out from its own records. The records are opened by the toolkit; the
// one step replaced here is the decryption, because only AnomaPay's side can encrypt a record.
import { type AppResource, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { NullifierKey } from '@anomaorg/arm-bindings';
import { type Hex, hexToBytes } from 'viem';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { keyringFromSeed, newSeed, payAddressOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import type { AnomaPayIndexer } from '../src/core/anomapay.js';
import { balancesOf, loadAccount } from '../src/core/balance.js';
import { SNAPSHOT, cashToken, chainOf, findToken, toUnits } from '../src/core/config.js';
import { type Moment, type OwnRecord, costsOf, historyOf, momentOf } from '../src/core/history.js';
import { initSdkNode } from '../src/core/sdk-node.js';

const opened = vi.hoisted(() => ({ records: [] as unknown[] }));
vi.mock('@anomaorg/anoma-app-sdk', async (original) => ({ ...(await original<object>()), deserializeResourcesPayload: async () => opened.records }));

const chain = chainOf(SNAPSHOT);
const at = (n: number) => 1_780_000_000_000 + n * 1000;
const tx = (n: number) => momentOf(String(n).padStart(64, '0'), at(n));
const record = (symbol: string, amount: number, made: number, spent?: number): OwnRecord => ({ symbol, amount, made: tx(made), spent: spent === undefined ? undefined : tx(spent) });

describe('the past of an account, from its own records', () => {
  it('finds a deposit, a buy with change, a sale of everything and a payment', () => {
    const steps = historyOf([
      record('USDT', 50, 1, 2), // came in, then spent in the buy
      record('USDT', 39.95, 2, 4), // change of the buy, then spent in the payment
      record('PEPE', 2_300_000, 2, 3), // bought, then sold
      record('USDT', 11, 3),
      record('USDT', 19.9, 4), // change of the payment
    ]);
    expect(steps).toEqual([
      { kind: 'in', at: at(1), got: { symbol: 'USDT', amount: 50 }, paid: undefined, hash: tx(1).hash },
      { kind: 'trade', at: at(2), paid: { symbol: 'USDT', amount: expect.closeTo(10.05, 9) }, withFee: true, got: { symbol: 'PEPE', amount: 2_300_000 }, hash: tx(2).hash },
      { kind: 'trade', at: at(3), paid: { symbol: 'PEPE', amount: 2_300_000 }, withFee: true, got: { symbol: 'USDT', amount: 11 }, hash: tx(3).hash },
      { kind: 'out', at: at(4), paid: { symbol: 'USDT', amount: expect.closeTo(20.05, 9) }, withFee: true, got: undefined, hash: tx(4).hash },
    ]);
  });

  it('says nothing about records that were only put together, and keeps a missing time from winning', () => {
    expect(historyOf([record('USDT', 0.1, 1, 3), record('USDT', 0.2, 2, 3), record('USDT', 0.30000000000000004, 3)]).map((s) => s.kind)).toEqual(['in', 'in']);
    const [step] = historyOf([record('USDT', 5, 7), { symbol: 'PEPE', amount: 9, made: tx(1), spent: { hash: tx(7).hash, at: 0 } }]).slice(-1);
    expect(step).toMatchObject({ kind: 'trade', at: at(7) });
  });

  it('reads hashes and times in every form the servers use', () => {
    expect(momentOf('0xABcd', 1_780_000_000)).toEqual({ hash: '0xabcd', at: 1_780_000_000_000 });
    expect(momentOf('abCD', 1_780_000_000_123)).toEqual({ hash: '0xabcd', at: 1_780_000_000_123 });
  });

  it('replays what each holding cost, and knows no cost for a coin somebody sent', () => {
    const steps = historyOf([
      record('USDT', 50, 1, 2), record('USDT', 40, 2, 3), record('PEPE', 1000, 2, 4), record('USDT', 20, 3), record('PEPE', 1000, 3), record('PEPE', 500, 4), record('USDT', 9, 4),
      record('FLOKI', 7, 5),
    ]);
    // 1,000 for 10 and 1,000 for 20; then a quarter of the 2,000 was sold.
    expect(costsOf(steps)).toEqual([expect.objectContaining({ symbol: 'PEPE', amount: 1500, cost: 22.5 })]);
  });

  it('knows the cost again once everything that somebody sent is sold or sent on', () => {
    const all = [
      record('USDT', 10, 1, 2), record('PEPE', 1000, 2, 4), // bought for 10
      record('PEPE', 500, 3, 5), // came from somewhere
      record('PEPE', 400, 4, 5), record('USDT', 9, 4), // 600 of the first ones sold
      // The fifth step sends the 900 away.
      record('USDT', 7, 6, 7), record('PEPE', 800, 7), // bought anew for 7
    ];
    /** What the records said right after the step with this number. */
    const after = (n: number) => costsOf(historyOf(all.filter((r) => r.made.at <= at(n)).map((r) => (r.spent && r.spent.at <= at(n) ? r : { ...r, spent: undefined })))).map((p) => [p.symbol, p.amount, p.cost]);
    expect([2, 3, 4, 5, 6, 7].map(after)).toEqual([[['PEPE', 1000, 10]], [], [], [], [], [['PEPE', 800, 7]]]);
  });

  it('puts what used a record behind what made it when both stand in the same second', () => {
    const second = (n: number): Moment => ({ hash: tx(n).hash, at: at(50) });
    // Money comes in, buys a coin, the coin is sold for more: all within one second, and named in every order.
    const records: OwnRecord[] = [
      { symbol: 'USDT', amount: 12, made: second(3) },
      { symbol: 'PEPE', amount: 1000, made: second(2), spent: second(3) },
      { symbol: 'USDT', amount: 10, made: second(1), spent: second(2) },
      { symbol: 'FLOKI', amount: 5, made: tx(49) },
    ];
    for (const list of [records, [...records].reverse(), [records[2], records[0], records[3], records[1]]]) {
      expect(historyOf(list).map((s) => [s.kind, s.got?.symbol])).toEqual([['in', 'FLOKI'], ['in', 'USDT'], ['trade', 'PEPE'], ['trade', 'USDT']]);
      expect(costsOf(historyOf(list))).toEqual([]);
    }
    // Two that use each other's records cannot be. A server that says so must not keep the app busy for ever.
    const circle: OwnRecord[] = [{ symbol: 'USDT', amount: 1, made: second(1), spent: second(2) }, { symbol: 'PEPE', amount: 2, made: second(2), spent: second(1) }];
    expect(historyOf(circle)).toHaveLength(2);
  });

  it('goes through a long past in which each step uses what the one before has made', () => {
    const many = 30_000;
    // The last two stand in the same second.
    const step = (n: number): Moment => ({ hash: tx(n).hash, at: at(Math.min(n, many - 1)) });
    const records = Array.from({ length: many }, (_, i): OwnRecord => ({ symbol: i % 2 ? 'PEPE' : 'USDT', amount: 1, made: step(i), spent: step(i + 1) }));
    const steps = historyOf(records.reverse());
    expect([steps.length, steps[0].kind, steps[1].paid?.symbol, steps.at(-2)!.hash, steps.at(-1)!.hash]).toEqual([many + 1, 'in', 'USDT', step(many - 1).hash, step(many).hash]);
  });
});

describe('reading an account with its see-only keys', () => {
  beforeAll(initSdkNode);

  it('tells unspent records from spent ones and gives back both the balance and the past', async () => {
    const keyring = keyringFromSeed(newSeed());
    const cfg = toChainConfig(chain);
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const [usdt, pepe] = [cashToken(chain), findToken(chain, 'PEPE')!];
    const make = (token: typeof usdt, amount: string, made: number) => {
      const resource = builder.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: token.address as Hex });
      return { resource, encoded: resource.encode(), forwarder: cfg.forwarderAddress, erc20TokenAddress: token.address, transactionHash: tx(made).hash.slice(2), transactionTimestamp: at(made) / 1000, chainId: 56 };
    };
    const [came, change, bought] = [make(usdt, '50', 1), make(usdt, '39.95', 2), make(pepe, '2300000', 2)];
    opened.records = [came, change, bought];
    const tag = came.resource.nullifier(new NullifierKey(hexToBytes(viewKeysOf(keyring).nullifierKey))).toHex();
    const asked: string[] = [];
    const indexer = {
      records: async () => [{ payload: '0x00', transactionHash: '0x00', transactionTimestamp: 0, chainId: 56 }],
      spent: async (tags: string[]) => {
        asked.push(...tags);
        return [{ chain_id: 56, nullifiers: [{ tag: tag.toUpperCase().replace('0X', '0x'), transaction_hash: tx(2).hash, timestamp: at(2) / 1000 }] }];
      },
    } as unknown as AnomaPayIndexer;

    const { unspent, steps } = await loadAccount(indexer, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain);
    expect(asked).toHaveLength(3);
    expect(balancesOf(unspent as AppResource[], chain)).toEqual(new Map([['USDT', toUnits('39.95', 18)], ['PEPE', toUnits('2300000', pepe.decimals)]]));
    expect(steps).toMatchObject([
      { kind: 'in', at: at(1), got: { symbol: 'USDT', amount: 50 } },
      { kind: 'trade', at: at(2), got: { symbol: 'PEPE', amount: 2_300_000 }, hash: tx(2).hash },
    ]);
    expect(steps[1].paid!.amount).toBeCloseTo(10.05, 9);
  });

  it('counts only its own real money: not a record that merely opens with its key', async () => {
    const [me, stranger] = [keyringFromSeed(newSeed()), keyringFromSeed(newSeed())];
    const cfg = toChainConfig(chain);
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const usdt = cashToken(chain);
    const mine = getUserPublicKeysFromKeyring(me);
    const elsewhere = '0x9999999999999999999999999999999999999999' as Hex;
    const make = (amount: string, o: { to?: typeof mine; forwarder?: Hex; claims?: Hex; token?: Hex } = {}) => {
      const token = usdt.address as Hex;
      const resource = builder.client.createTransferResource({ forwarderAddress: o.forwarder ?? cfg.forwarderAddress, quantity: toUnits(amount, 18), receiverPublicKeys: o.to ?? mine, token: o.token ?? token });
      return { resource, encoded: resource.encode(), forwarder: o.claims ?? o.forwarder ?? cfg.forwarderAddress, erc20TokenAddress: token, transactionHash: tx(1).hash.slice(2), transactionTimestamp: at(1) / 1000, chainId: 56 };
    };
    const real = make('10');
    opened.records = [
      real,
      real, // the same one, listed twice
      make('500', { to: { ...mine, authorityPublicKey: getUserPublicKeysFromKeyring(stranger).authorityPublicKey } }), // somebody else could spend it
      make('1000000', { forwarder: elsewhere }), // held by a contract that is not AnomaPay's
      make('1000000', { forwarder: elsewhere, claims: cfg.forwarderAddress }), // the same, and lying about it
      make('1000000', { token: elsewhere }), // another token that calls itself USDT
      { ...make('700'), encoded: { ...make('700').encoded, logicRef: btoa('x'.repeat(32)) } }, // made by another program
    ];
    const indexer = { records: async () => [], spent: async () => [] } as unknown as AnomaPayIndexer;
    const { unspent, steps } = await loadAccount(indexer, { ...viewKeysOf(me), payAddress: payAddressOf(me) }, chain);
    expect(balancesOf(unspent as AppResource[], chain)).toEqual(new Map([['USDT', toUnits('10', 18)]]));
    expect(steps).toHaveLength(1);
  });
});
