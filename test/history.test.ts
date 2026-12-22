// The account's past, worked out from its own records. The records are opened by the toolkit; the
// one step replaced here is the decryption, because only AnomaPay's side can encrypt a record.
import { type AppResource, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { NullifierKey } from '@anomaorg/arm-bindings';
import { type Hex, hexToBytes } from 'viem';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { keyringFromSeed, newSeed, toChainConfig, viewKeysOf } from '../src/core/account.js';
import type { AnomaPayIndexer } from '../src/core/anomapay.js';
import { balancesOf, loadAccount } from '../src/core/balance.js';
import { SNAPSHOT, cashToken, chainOf, findToken, toUnits } from '../src/core/config.js';
import { type OwnRecord, costsOf, historyOf, momentOf } from '../src/core/history.js';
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
      { kind: 'in', at: at(1), got: { symbol: 'USDT', amount: 50 }, paid: undefined, hash: tx(1).hash, seen: true },
      { kind: 'trade', at: at(2), paid: { symbol: 'USDT', amount: expect.closeTo(10.05, 9) }, got: { symbol: 'PEPE', amount: 2_300_000 }, hash: tx(2).hash, seen: true },
      { kind: 'trade', at: at(3), paid: { symbol: 'PEPE', amount: 2_300_000 }, got: { symbol: 'USDT', amount: 11 }, hash: tx(3).hash, seen: true },
      { kind: 'out', at: at(4), paid: { symbol: 'USDT', amount: expect.closeTo(20.05, 9) }, got: undefined, hash: tx(4).hash, seen: true },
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

    const { unspent, steps } = await loadAccount(indexer, viewKeysOf(keyring), chain);
    expect(asked).toHaveLength(3);
    expect(balancesOf(unspent as AppResource[], chain)).toEqual(new Map([['USDT', toUnits('39.95', 18)], ['PEPE', toUnits('2300000', pepe.decimals)]]));
    expect(steps).toMatchObject([
      { kind: 'in', at: at(1), got: { symbol: 'USDT', amount: 50 } },
      { kind: 'trade', at: at(2), got: { symbol: 'PEPE', amount: 2_300_000 }, hash: tx(2).hash },
    ]);
    expect(steps[1].paid!.amount).toBeCloseTo(10.05, 9);
  });
});
