// The account's past, worked out from its own records. They are encrypted for it, as on the chain.
import { type AppResource, type UserKeyring, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { type EncodedResource, NullifierKey, ResourceWithLabel } from '@anomaorg/arm-bindings';
import { type Hex, hexToBytes } from 'viem';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { sealed, slipOf } from '../scripts/walk/seal.js';
import { Engine, type Reply } from '../src/bot/engine.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Watcher } from '../src/bot/watcher.js';
import { keyringFromSeed, newSeed, payAddressOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { type AnomaPayIndexer, type IndexedRecord, ApiError } from '../src/core/anomapay.js';
import { type Extent, type Opened, balancesOf, halfWritten, loadAccount, loadSettled, recordId, weigh } from '../src/core/balance.js';
import { SNAPSHOT, cashToken, chainOf, checkedSettings, findToken, toUnits } from '../src/core/config.js';
import { type Moment, type OwnRecord, costOfSold, costsOf, historyOf, momentOf } from '../src/core/history.js';
import { marksIn } from '../src/core/outside.js';
import { pause } from '../src/core/patience.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { elsewhere, receipt, told } from './told.js';

const chain = chainOf(SNAPSHOT);
const at = (n: number) => 1_780_000_000_000 + n * 1000;
const tx = (n: number) => momentOf(String(n).padStart(64, '0'), at(n));
const record = (symbol: string, amount: number, made: number, spent?: number): OwnRecord => ({ symbol, amount, made: tx(made), spent: spent === undefined ? undefined : tx(spent) });

interface Made extends IndexedRecord {
  encoded: EncodedResource;
  /** What AnomaPay's contract writes down when it is made. */
  mark: string;
  /** What stands on the chain once it is used up, in the form in which the official app asks for it. */
  tag: string;
}
/** Makes records of an account as the reading server lists them, `n` seconds in. `o`: what is not as it should be about one. */
async function minting(keyring: UserKeyring) {
  const { forwarderAddress } = toChainConfig(chain);
  const { client } = await TransferBuilder.init(chain.transferLogicVerifyingKey);
  const mine = getUserPublicKeysFromKeyring(keyring);
  const key = new NullifierKey(hexToBytes(viewKeysOf(keyring).nullifierKey));
  return (coin: string, amount: string, n: number, o: { when?: number; to?: typeof mine; forwarder?: Hex; token?: Hex; claims?: Hex; program?: string } = {}): Made => {
    const token = findToken(chain, coin) ?? { address: coin, decimals: 0 };
    const [forwarder, address] = [o.forwarder ?? forwarderAddress, token.address as Hex];
    const resource = client.createTransferResource({ forwarderAddress: forwarder, quantity: toUnits(amount, token.decimals), receiverPublicKeys: o.to ?? mine, token: o.token ?? address });
    const encoded = { ...resource.encode(), ...(o.program && { logicRef: o.program }) };
    const payload = sealed(encoded, { forwarder: o.claims ?? forwarder, token: address }, mine.encryptionPublicKey);
    return { payload, transactionHash: tx(n).hash.slice(2), transactionTimestamp: (o.when ?? at(n)) / 1000, chainId: 56, encoded, mark: resource.commitment().toHex(), tag: resource.nullifier(key).toHex() };
  };
}

/** AnomaPay's reading server, as far as an account needs it. It has caught up with the chain, and nothing is used up, unless `o` says otherwise. */
const serving = (o: Partial<Record<keyof AnomaPayIndexer, unknown>>): AnomaPayIndexer =>
  ({ spent: async () => [], syncStatus: async () => [{ chain_id: 56, synced: true }], ...o }) as unknown as AnomaPayIndexer;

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
    // A trade is one, however little of a large record it took.
    expect(historyOf([record('USDT', 50_000, 1, 3), record('USDT', 49_999.99999, 3), record('PEPE', 2.5, 3)]).map((s) => [s.kind, s.paid?.symbol, s.paid && Number(s.paid.amount.toPrecision(3))])).toEqual([['in', undefined, undefined], ['trade', 'USDT', 0.00001]]);
    const [step] = historyOf([record('USDT', 5, 7), { symbol: 'PEPE', amount: 9, made: tx(1), spent: { hash: tx(7).hash, at: 0 } }]).slice(-1);
    expect(step).toMatchObject({ kind: 'trade', at: at(7) });
  });

  it('says how many records a step has used up, where that is more than one', () => {
    const steps = historyOf([record('USDT', 10, 1, 4), record('USDT', 10, 2, 4), record('USDT', 10, 3, 4), record('PEPE', 5e6, 4, 5), record('USDT', 4, 4, 5), record('USDT', 20, 5, 6)]);
    expect(steps.map((s) => [s.kind, s.pieces])).toEqual([['in', undefined], ['in', undefined], ['in', undefined], ['trade', 3], ['trade', 2], ['out', undefined]]);
  });

  it('counts a step of which nobody says when it was as one of just now: money from long ago would be called well hidden', () => {
    vi.useFakeTimers({ now: at(100) });
    for (const time of [undefined, null, 0, -5, NaN, Infinity, 'yesterday']) {
      const made = momentOf('ab', time as never);
      expect(made, String(time)).toEqual({ hash: '0xab', at: 0 });
      expect(historyOf([record('USDT', 50, 1), { symbol: 'USDT', amount: 5, made }]).map((s) => [s.kind, s.got?.amount, s.at]), String(time)).toEqual([['in', 50, at(1)], ['in', 5, at(100)]]);
    }
    vi.useRealTimers();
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

  it('knows what the coins of a sale had cost, as far as that is known for all of them', () => {
    const steps = historyOf([record('USDT', 50, 1, 2), record('USDT', 40, 2, 3), record('PEPE', 1000, 2), record('USDT', 20, 3), record('PEPE', 1000, 3), record('FLOKI', 7, 4)]);
    // 1,000 for 10 and 1,000 for 20.
    expect([2000, 500, 2000.001].map((amount) => costOfSold(steps, { symbol: 'PEPE', amount }))).toEqual([30, 7.5, 30]);
    // More than was bought here, a coin that somebody sent, one that was never there, and nothing at all before it.
    expect([costOfSold(steps, { symbol: 'PEPE', amount: 2001 }), costOfSold(steps, { symbol: 'FLOKI', amount: 7 }), costOfSold(steps, { symbol: 'WBNB', amount: 1 }), costOfSold([], { symbol: 'PEPE', amount: 1 })]).toEqual([undefined, undefined, undefined, undefined]);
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

describe('reading an account with its view-only keys', () => {
  beforeAll(initSdkNode);

  it('tells unspent records from spent ones and gives back both the balance and the past', async () => {
    const keyring = keyringFromSeed(newSeed());
    const make = await minting(keyring);
    const [came, change, bought] = [make('USDT', '50', 1), make('USDT', '39.95', 2), make('PEPE', '2300000', 2)];
    const asked: string[] = [];
    const indexer = serving({
      records: async () => [came, change, bought, { ...came, payload: '0x00' }, { ...make('USDT', '7', 3), chainId: 1 }],
      spent: async (tags: string[]) => {
        asked.push(...tags);
        return [{ tag: `0x${came.tag.toUpperCase()}`, transaction_hash: tx(2).hash, timestamp: at(2) / 1000 }];
      },
    });

    const account = await loadAccount(indexer, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain);
    // They go back to Anoma's toolkit the way they are, with the chain and the contract they belong to.
    const where = { chainId: 56, network: 'bsc', forwarder: '0x4902fdf89caa9f5957892367fe6ef2fa65daa607' };
    expect(account.unspent).toEqual([
      expect.objectContaining({ ...where, erc20TokenAddress: '0x55d398326f99059ff775485246999027b3197955' }),
      expect.objectContaining({ ...where, erc20TokenAddress: '0x25d887ce7a35172c62febfd67a1856f20faebb00' }),
    ]);
    const { unspent, steps } = account;
    expect(weigh(account, undefined, 0)).toMatchObject({ extent: { made: 3, used: 1 }, whole: true });
    // What does not open, and what lies on another network, is not asked about.
    expect(asked).toEqual([came, change, bought].map((r) => r.tag));
    expect(asked[0]).toMatch(/^[0-9a-f]{64}$/);
    expect(balancesOf(unspent as AppResource[], chain)).toEqual(new Map([['USDT', toUnits('39.95', 18)], ['PEPE', toUnits('2300000', 18)]]));
    expect(steps).toMatchObject([
      { kind: 'in', at: at(1), got: { symbol: 'USDT', amount: 50 } },
      { kind: 'trade', at: at(2), got: { symbol: 'PEPE', amount: 2_300_000 }, hash: tx(2).hash },
    ]);
    expect(steps[1].paid!.amount).toBeCloseTo(10.05, 9);
  });

  it('tries a record that does not open a few times, and then no more: nobody can keep a phone busy with them', async () => {
    const keyring = keyringFromSeed(newSeed());
    const make = await minting(keyring);
    const [came, junk] = [make('USDT', '50', 1), { ...make('USDT', '1', 2), payload: '0x00' as Hex }];
    const indexer = serving({ records: async () => [came, junk], spent: async () => [] });
    const opened: Opened = new Map();
    const read = async () => {
      const { unspent } = await loadAccount(indexer, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain, { opened });
      return [unspent.length, opened.get(junk.payload)];
    };
    expect([await read(), await read(), await read(), await read(), await read()]).toEqual([[1, 1], [1, 2], [1, 3], [1, 3], [1, 3]]);
    // Money that did not open in a bad moment is found in the next one.
    opened.set(came.payload, 2);
    expect(await read()).toEqual([1, 3]);
  });

  it('takes an account for empty whose key was handed over a moment ago and is not known yet, but no trouble for that', async () => {
    const keyring = keyringFromSeed(newSeed());
    const read = (...refusals: number[]) => {
      const handed: string[] = [];
      const indexer = serving({
        records: async () => { throw new ApiError('GET /tags failed', refusals.shift()!, null); },
        addKeys: async (_: string, secret: string) => void handed.push(secret),
      });
      return { handed, account: loadAccount(indexer, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain) };
    };
    for (const unknown of [401, 404]) {
      const { handed, account } = read(unknown, unknown);
      expect(await account, `${unknown}`).toMatchObject({ unspent: [], steps: [] });
      expect(handed, `${unknown}`).toEqual([viewKeysOf(keyring).discoveryPrivateKey]);
      await expect(read(unknown, 503).account, `${unknown}`).rejects.toMatchObject({ status: 503 });
    }
  });

  it('finds a coin that is on no list, too, and calls it by its contract', async () => {
    const keyring = keyringFromSeed(newSeed());
    const make = await minting(keyring);
    const unknown = `0x${'5A'.repeat(20)}`;
    const listed = [make(unknown, '7', 1), make(unknown.toLowerCase(), '5', 2), make('USDT', '10', 3)];
    const indexer = serving({ records: async () => listed });
    const { unspent, steps } = await loadAccount(indexer, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain);
    expect(balancesOf(unspent as AppResource[], chain)).toEqual(new Map([[unknown.toLowerCase(), 12n], ['USDT', toUnits('10', 18)]]));
    expect(steps).toHaveLength(3);
    // Named by AnomaPay it is an ordinary coin, with its own kind of units.
    const named = { ...chain, tokens: [...chain.tokens, { ...cashToken(chain), symbol: 'NEW', address: unknown, decimals: 0 }] };
    expect(balancesOf(unspent as AppResource[], named).get('NEW')).toBe(12n);

    // The same through the bot's own round, from the view-only keys it was given to what it keeps.
    const [store, sealer, told] = [new Store(), new Sealer(), [] as string[]];
    const engine = new Engine({ store, sealer, chain, prices: new MadeUpPrices(), mode: 'live', now: () => at(500) });
    engine.see(7, 'en');
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: `0x${'11'.repeat(20)}`, viewKeys: viewKeysOf(keyring) });
    const watcher = new Watcher({
      store, sealer, engine, chain, indexer,
      post: { tell: (_user: number, replies: Reply[]) => void told.push(...replies.map((r) => r.text)), say: () => undefined },
      now: () => at(500),
    });
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    expect(store.user(7)).toMatchObject({ cash: 10, positions: [{ symbol: unknown.toLowerCase(), amount: 12e-18 }], extent: { made: 3, used: 0 } });
    expect((await engine.onText(7, 'balance'))[0].text).toContain('0x5a5a…5a5a: not on my list of coins');
  });

  it('counts only its own real money: not a record that merely opens with its key', async () => {
    const [me, stranger] = [keyringFromSeed(newSeed()), keyringFromSeed(newSeed())];
    const make = await minting(me);
    const elsewhere = '0x9999999999999999999999999999999999999999' as Hex;
    const real = make('USDT', '10', 1);
    const listed = [
      real,
      real, // the same one, listed twice
      make('USDT', '500', 1, { to: { ...getUserPublicKeysFromKeyring(me), authorityPublicKey: getUserPublicKeysFromKeyring(stranger).authorityPublicKey } }), // somebody else could spend it
      make('USDT', '1000000', 1, { forwarder: elsewhere }), // held by a contract that is not AnomaPay's
      make('USDT', '1000000', 1, { forwarder: elsewhere, claims: toChainConfig(chain).forwarderAddress }), // the same, and lying about it
      make('USDT', '1000000', 1, { token: elsewhere }), // another token that calls itself USDT
      make('USDT', '700', 1, { program: btoa('x'.repeat(32)) }), // made by another program
    ];
    const indexer = serving({ records: async () => listed });
    const [keys, opened] = [{ ...viewKeysOf(me), payAddress: payAddressOf(me) }, new Map() as Opened];
    // The second time from what was kept of the first.
    for (const time of ['first', 'second']) {
      const { unspent, steps } = await loadAccount(indexer, keys, chain, { opened });
      expect(balancesOf(unspent as AppResource[], chain), time).toEqual(new Map([['USDT', toUnits('10', 18)]]));
      expect(steps, time).toHaveLength(1);
    }
  });
});

describe('money that somebody has only invented', () => {
  beforeAll(initSdkNode);

  /** An account with one real record and one that reads just as well, but that AnomaPay's contract has never made. */
  async function setup() {
    const keyring = keyringFromSeed(newSeed());
    const make = await minting(keyring);
    const keys = { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) };
    const [real, invented] = [make('USDT', '10', 1), make('USDT', '500', 2)];
    const spent: Array<{ tag: string; transaction_hash: string; timestamp: number }> = [];
    const indexer = serving({ records: async () => [real, invented], spent: async () => spent });
    const asked: string[] = [];
    const chainSays = new Map([[real.transactionHash, [real.mark]], [invented.transactionHash, ['f'.repeat(64)]]]);
    const marksOf = async (hash: string) => (asked.push(hash), chainSays.has(hash) ? new Set(chainSays.get(hash)) : undefined);
    const opened: Opened = new Map();
    const has = (a: { unspent: AppResource[] }) => balancesOf(a.unspent, chain).get('USDT');
    return { keys, real, invented, spent, indexer, asked, chainSays, marksOf, opened, has };
  }
  const USDT = (n: number) => toUnits(String(n), 18);

  it('is no money and no step, and is named: everything that a record says of itself its maker can choose, but not the mark that the contract writes down', async () => {
    const { keys, real, invented, indexer, asked, marksOf, opened, has } = await setup();
    for (const time of ['first', 'second']) {
      const account = await loadAccount(indexer, keys, chain, { opened, marksOf });
      expect([has(account), account.steps.length, account.invented, account.unproven], time).toEqual([USDT(10), 1, [{ symbol: 'USDT', amount: 500 }], false]);
      // Nobody has used it up, so nothing seems to be missing in the next reading.
      expect(weigh(account, undefined, 0).extent, time).toMatchObject({ made: 2, used: 0 });
    }
    // What the chain has said once holds.
    expect(asked.sort()).toEqual([real.transactionHash, invented.transactionHash].sort());
    // Without anybody to ask, a record is believed, as in the official app.
    expect(has(await loadAccount(indexer, keys, chain))).toBe(USDT(510));
  });

  it('is waited for by the bot, but not for ever: three readings in which nobody could say are enough', async () => {
    const { keys, indexer, asked, chainSays, marksOf, opened, has } = await setup();
    chainSays.clear();
    const read = () => loadSettled(indexer, keys, chain, at(500), { opened, marksOf });
    expect([await read(), await read()]).toEqual([null, null]);
    expect(has((await read())!)).toBe(USDT(510));
    expect([asked.length, has((await read())!), asked.length]).toEqual([6, USDT(510), 6]);
  });

  it('is asked about again an hour later, and is no money any more once somebody can say', async () => {
    const { keys, real, invented, indexer, asked, chainSays, marksOf, opened, has } = await setup();
    chainSays.clear();
    const read = (minutes: number) => loadSettled(indexer, keys, chain, at(500) + minutes * 60_000, { opened, marksOf });
    for (const minutes of [0, 1, 2]) await read(minutes);
    chainSays.set(real.transactionHash, [real.mark]).set(invented.transactionHash, []);
    expect([has((await read(61))!), asked.length]).toEqual([USDT(510), 6]);
    expect([has((await read(62))!), asked.length]).toEqual([USDT(10), 8]);
    expect([has((await read(63))!), asked.length]).toEqual([USDT(10), 8]);
  });

  it('is found out as soon as somebody can say, also when nobody could at first', async () => {
    const { keys, real, invented, indexer, chainSays, marksOf, opened, has } = await setup();
    chainSays.clear();
    expect(await loadSettled(indexer, keys, chain, at(500), { opened, marksOf })).toBeNull();
    chainSays.set(real.transactionHash, [real.mark]).set(invented.transactionHash, []);
    expect(has((await loadSettled(indexer, keys, chain, at(500), { opened, marksOf }))!)).toBe(USDT(10));
  });

  it('is asked about only where there is a doubt: not of what is used up, for nobody else could have done that, nor of what this phone has asked for itself', async () => {
    const { keys, real, invented, spent, indexer, asked, marksOf } = await setup();
    spent.push({ tag: real.tag, transaction_hash: tx(3).hash, timestamp: at(3) / 1000 });
    await loadAccount(indexer, keys, chain, { marksOf });
    expect(asked.splice(0)).toEqual([invented.transactionHash]);
    await loadAccount(indexer, keys, chain, { marksOf, handed: [{ used: [], made: [recordId(invented.encoded)] }] });
    expect(asked).toEqual([]);
  });

  it('is told apart by the marks in the receipt of the transaction, and only by those of AnomaPay’s own contract', () => {
    const [contract, a, b] = [chain.protocolAdapterAddress, 'a'.repeat(64), 'b'.repeat(64)];
    const slip = slipOf(contract, [a, b]);
    expect(marksIn(slip, contract)).toEqual(new Set([a, b]));
    expect(marksIn({ logs: [...slipOf(contract, [a]).logs, ...slipOf(contract, [b]).logs] }, contract.toLowerCase())).toEqual(new Set([a, b]));
    expect(marksIn(slipOf(contract, []), contract)).toEqual(new Set());
    // Anybody can have a contract of their own write down whatever they like.
    expect(marksIn(slipOf(`0x${'9'.repeat(40)}`, [a]), contract)).toBeUndefined();
    const [log] = slip.logs;
    for (const none of [undefined, null, {}, 'success', { status: 'success' }, { logs: 5 }, { logs: [null, {}, { ...log, topics: [] }, { ...log, topics: ['0x00'] }, { ...log, data: undefined }] }]) expect(marksIn(none, contract), JSON.stringify(none)).toBeUndefined();
    // What is cut off says nothing.
    expect(marksIn({ logs: [{ ...log, data: log!.data.slice(0, -400) }] }, contract)).toBeUndefined();
  });
});

describe('an account that is read again and again', () => {
  beforeAll(initSdkNode);
  afterEach(() => void vi.restoreAllMocks());

  /** An account of which the server lists what it is told to. `opens`: how many records have been opened since it was asked last. */
  async function setup() {
    const keyring = keyringFromSeed(newSeed());
    const make = await minting(keyring);
    const keys = { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) };
    const server = { listed: [] as IndexedRecord[] };
    const indexer = serving({ records: async () => server.listed });
    const spy = vi.spyOn(ResourceWithLabel, 'fromEncrypted');
    const opens = () => [spy.mock.calls.length, spy.mockClear()][0];
    const opened: Opened = new Map();
    const read = async (settings = chain) => {
      const { unspent, steps } = await loadAccount(indexer, keys, settings, { opened });
      return { has: balancesOf(unspent as AppResource[], settings).get('USDT') ?? 0n, steps };
    };
    return { keyring, keys, make, server, indexer, spy, opens, opened, read };
  }
  const USDT = (n: number) => toUnits(String(n), 18);

  it('has each of its records opened once', async () => {
    const { make, server, opens, opened, read } = await setup();
    server.listed = [make('USDT', '10', 1), make('USDT', '20', 2)];
    expect([(await read()).has, opens()]).toEqual([USDT(30), 2]);
    expect([(await read()).has, opens()]).toEqual([USDT(30), 0]);
    server.listed = [...server.listed, make('USDT', '5', 3)];
    expect([(await read()).has, opens()]).toEqual([USDT(35), 1]);
    // Kept are plain values. An object of the toolkit's would hold on to a place in its memory.
    for (const kept of opened.values()) expect(Object.keys(kept!).sort()).toEqual(['encoded', 'erc20TokenAddress', 'forwarder', 'made', 'tag']);
    // Whoever keeps nothing gets the same.
    server.listed = server.listed.slice(1);
    expect([(await read()).has, opens()]).toEqual([USDT(25), 0]);
  });

  it('does not lose sight of money because opening it went wrong once', async () => {
    const { make, server, spy, opens, read } = await setup();
    server.listed = [make('USDT', '10', 1), make('USDT', '20', 2)];
    spy.mockImplementationOnce(() => { throw new Error('out of memory'); });
    expect((await read()).has).toBe(USDT(20));
    opens();
    expect([(await read()).has, opens()]).toEqual([USDT(30), 1]);
  });

  it('takes from the newest list what may change: when it happened and in which transaction', async () => {
    const { make, server, read } = await setup();
    const came = make('USDT', '10', 1);
    server.listed = [came];
    expect((await read()).steps).toMatchObject([{ hash: tx(1).hash, at: at(1) }]);
    // A block was replaced on the chain, and the same transaction stands in a later one.
    server.listed = [{ ...came, transactionHash: tx(4).hash, transactionTimestamp: at(4) / 1000 }];
    expect((await read()).steps).toMatchObject([{ hash: tx(4).hash, at: at(4) }]);
  });

  it('judges anew with every reading whether contract and program are AnomaPay’s', async () => {
    const { make, server, opens, read } = await setup();
    const next: Hex = `0x${'77'.repeat(20)}`;
    server.listed = [make('USDT', '10', 1, { forwarder: next })];
    expect([(await read()).has, opens()]).toEqual([0n, 1]);
    // AnomaPay has moved to a new contract, and says so only now.
    expect([(await read({ ...chain, forwarderAddress: next })).has, opens()]).toEqual([USDT(10), 0]);
    // What still lies in the one that it has left does not vanish with that.
    server.listed.push(make('USDT', '5', 2));
    expect((await read({ ...chain, forwarderAddress: next })).has).toBe(USDT(15));
  });

  it('goes on counting what was put in between two changes of contract or program', async () => {
    const { make, server, read } = await setup();
    const named = (change: object) => ({ configurations: [{ ...SNAPSHOT.configurations[0], ...change }] });
    const program = (byte: string) => ({ transferLogicVerifyingKey: byte.repeat(32) });
    const contract = (byte: string) => ({ forwarderAddress: `0x${byte.repeat(20)}` as Hex });
    for (const [first, second, how] of [
      [contract('77'), contract('88'), { forwarder: contract('77').forwarderAddress }],
      [program('77'), program('88'), { program: Buffer.from('77'.repeat(32), 'hex').toString('base64') }],
    ] as const) {
      server.listed = [make('USDT', '20', 1), make('USDT', '30', 2, how)];
      const one = checkedSettings(named(first));
      expect((await read(one)).has).toBe(USDT(50));
      // Whoever has slept through the first change cannot know of it.
      expect((await read(checkedSettings(named(second)))).has).toBe(USDT(20));
      expect((await read(checkedSettings(named(second), one))).has).toBe(USDT(50));
    }
  });

  it('gives way in between when there is much to open', async () => {
    const { make, server, read } = await setup();
    server.listed = Array.from({ length: 6 }, (_, i) => make('USDT', '1', i));
    // Every look at the clock finds it 8 milliseconds on: 20 are over with every third record.
    let clock = 0;
    vi.spyOn(performance, 'now').mockImplementation(() => (clock += 8));
    const later = vi.spyOn(globalThis, 'setTimeout');
    expect((await read()).has).toBe(USDT(6));
    expect(later.mock.calls.map(([, ms]) => ms)).toEqual([0, 0]);
  });

  it('is asked last of all how far it is by whoever is going to act on it, and along the way by whoever only looks', async () => {
    const { make, server, indexer, keys } = await setup();
    // One of the two lies on another network: it counts for how far the list has come, and for nothing else.
    server.listed = [make('USDT', '10', 1), { ...make('USDT', '7', 2), chainId: 1 }];
    const said: string[] = [];
    const slow = serving({
      records: async () => (said.push('records'), server.listed),
      spent: async () => (said.push('marks?'), await pause(5), said.push('marks!'), []),
      syncStatus: async (key: string) => (said.push('how far?'), indexer.syncStatus(key)),
    });
    expect(await loadAccount(slow, keys, chain)).toMatchObject({ steps: [{ got: { amount: 10 } }], synced: true });
    expect(said.splice(0)).toEqual(['records', 'marks?', 'how far?', 'marks!']);
    // A trade may go through in between: then "caught up" has to be true for a time after the marks were read, and the list the same after that.
    expect(await loadSettled(slow, keys, chain, at(500))).toMatchObject({ steps: [{ got: { amount: 10 } }] });
    expect(said).toEqual(['records', 'marks?', 'marks!', 'how far?', 'records']);
  });

  it('does not call an account empty that the server has only caught up on between two of its answers', async () => {
    const { make, keys } = await setup();
    const mine = [make('USDT', '10', 1)];
    let caughtUp = false;
    // Until it has read all of the past it lists nothing. Here that is done just after it was asked for the list.
    const records = vi.fn(async () => (caughtUp ? mine : ((caughtUp = true), [])));
    const busy = serving({ records, syncStatus: async () => [{ chain_id: 56, synced: caughtUp }] });
    expect(await loadAccount(busy, keys, chain)).toMatchObject({ steps: [{ got: { amount: 10 } }], synced: true });
    // Where there really is nothing, it is asked just once more.
    mine.length = 0;
    records.mockClear();
    expect(await loadAccount(busy, keys, chain)).toMatchObject({ steps: [], listed: 0, synced: true });
    expect(records).toHaveBeenCalledTimes(2);
    // Without an answer to that, it is not said to be empty.
    records.mockResolvedValueOnce([]).mockRejectedValueOnce(new Error('offline'));
    expect((await loadAccount(busy, keys, chain)).synced).toBeUndefined();
  });

  it('is kept by the bot in between, and forgotten with the account', async () => {
    const { keyring, keys, make, server, indexer, opens } = await setup();
    server.listed = [make('USDT', '10', 1), make('USDT', '20', 2)];
    const [store, sealer] = [new Store(), new Sealer()];
    const engine = new Engine({ store, sealer, chain, prices: new MadeUpPrices(), mode: 'live', now: () => at(500) });
    engine.see(7, 'en');
    const given = () => void engine.onAccount(7, { payAddress: keys.payAddress, depositAddress: `0x${'11'.repeat(20)}`, viewKeys: viewKeysOf(keyring) });
    const watcher = new Watcher({ store, sealer, engine, chain, indexer, post: { tell: () => undefined, say: () => undefined }, now: () => at(500) });
    given();
    expect([await watcher.tick(), store.user(7).cash, opens()]).toEqual([{ read: 1, unread: 0 }, 30, 2]);
    expect([await watcher.tick(), opens()]).toEqual([{ read: 1, unread: 0 }, 0]);
    // The person ends it and hands the account over again. Nothing of the first time is left.
    store.dropAccount(7);
    given();
    expect([await watcher.tick(), store.user(7).cash, opens()]).toEqual([{ read: 1, unread: 0 }, 30, 2]);
  });

  it('proves by one account in which something has happened that the server answers, whatever is wrong with another one', async () => {
    const { keyring, keys, make, server, indexer } = await setup();
    server.listed = [make('USDT', '10', 1)];
    const [store, sealer] = [new Store(), new Sealer()];
    const engine = new Engine({ store, sealer, chain, prices: new MadeUpPrices(), mode: 'live', now: () => at(500) });
    const stranger = keyringFromSeed(newSeed());
    engine.onAccount(7, { payAddress: keys.payAddress, depositAddress: `0x${'11'.repeat(20)}`, viewKeys: viewKeysOf(keyring) });
    engine.onAccount(8, { payAddress: payAddressOf(stranger), depositAddress: `0x${'22'.repeat(20)}`, viewKeys: viewKeysOf(stranger) });
    const busy = Object.assign(Object.create(indexer) as typeof indexer, { records: (key: string) => (key === viewKeysOf(stranger).discoveryPrivateKey ? Promise.reject(new Error('busy')) : indexer.records(key)) });
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: busy, post: { tell: () => undefined, say: () => undefined }, now: () => at(500) });
    expect([await watcher.tick(), watcher.answers]).toEqual([{ read: 1, unread: 1 }, true]);
    store.dropAccount(7);
    expect([await watcher.tick(), watcher.answers]).toEqual([{ read: 0, unread: 1 }, false]);
  });
});

describe('a step of which the reading server shows only what it brought, and not what was used up for it', () => {
  beforeAll(initSdkNode);
  const MINUTE = 60_000;

  /**
   * An account with 50 USDT that the bot looks after. The phone buys PEPE for 10, or pays 10 to
   * somebody. The server lists what that made, and does not mark what was used up until `marks()`.
   */
  async function setup(what: 'buys' | 'pays' = 'buys') {
    const keyring = keyringFromSeed(newSeed());
    const mint = await minting(keyring);
    let now = at(0);
    const make = (symbol: string, amount: string, n: number) => mint(symbol, amount, n, { when: now });
    const [store, sealer, chat] = [new Store(), new Sealer(), [] as string[]];
    const engine = new Engine({ store, sealer, chain, prices: new MadeUpPrices(), mode: 'live', now: () => now });
    engine.see(7, 'en');
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: `0x${'11'.repeat(20)}`, viewKeys: viewKeysOf(keyring) });
    let [listed, used] = [[] as Made[], [] as unknown[]];
    const indexer = serving({ records: async () => listed, spent: async () => used });
    const post = { tell: (_user: number, replies: Reply[]) => void chat.push(...replies.map((r) => told([r]))), say: () => undefined };
    const watcher = new Watcher({ store, sealer, engine, chain, indexer, post, now: () => now });
    /** So many minutes later the account is read once more. Returns whether the reading was taken, and the cash the chat goes by. */
    const read = async (minutes = 0) => {
      now += minutes * MINUTE;
      watcher.here(7);
      return [(await watcher.tick()).read === 1, Number(store.user(7).cash.toFixed(6))];
    };
    const came = make('USDT', '50', 1);
    listed = [came];
    expect(await read(1)).toEqual([true, 50]);
    chat.length = 0;
    now += 60 * MINUTE;
    const began = now;
    const made = [make('USDT', '39.95', 2), ...(what === 'buys' ? [make('PEPE', '2300000', 2)] : [])];
    /** The phone's word about it. */
    const word = (part: object = {}) => engine.onStep(7, { id: 'step-1', ago: now - began, state: 'going', paid: { symbol: 'USDT', amount: 10 }, leaves: 10.05, ...(what === 'buys' && { got: { symbol: 'PEPE', amount: 2_300_000 } }), ...part });
    return {
      store, chat, read, word,
      short: () => watcher.short,
      trades: () => engine.totals().trades,
      pass: (minutes: number) => void (now += minutes * MINUTE),
      gift: (coin = 'USDT', amount = '7') => {
        const [gift] = (listed = [make(coin, amount, 3), ...listed]);
        return gift;
      },
      arrives: () => (listed = [came, ...made]),
      marks: () => (used = [{ tag: came.tag, transaction_hash: tx(2).hash, timestamp: began / 1000 }]),
      /** Somebody uses this one up. */
      takes: ({ tag }: Made) => (used = [...used, { tag, transaction_hash: tx(4).hash, timestamp: now / 1000 }]),
    };
  }

  it('is not told as money that came in, however late the phone or the server is with the rest', async () => {
    for (const [name, says] of [
      ['done, with the transaction', (w: (part?: object) => void) => w({ state: 'done', hash: tx(2).hash })],
      ['on its way', (w: (part?: object) => void) => w()],
      ['only just handed over', (w: (part?: object) => void) => w({ state: 'handed' })],
    ] as const) {
      const { store, chat, short, read, word, arrives, marks } = await setup();
      says(word);
      arrives();
      for (const minutes of [0, 1, 8]) expect(await read(minutes), name).toEqual([false, 50]);
      expect([chat, short()], name).toEqual([[], false]);
      // For a day the bot goes on with what it knew, and the operator hears of it.
      for (const minutes of [5, 60, 1300]) expect(await read(minutes), name).toEqual([false, 50]);
      expect([chat, short()], name).toEqual([[], true]);
      marks();
      expect(await read(1), name).toEqual([true, 39.95]);
      expect(store.user(7), name).toMatchObject({ positions: [{ symbol: 'PEPE', amount: 2_300_000, cost: expect.closeTo(10.05, 6) }], trail: [{ kind: 'in' }, { kind: 'trade', paid: { amount: 10 } }], going: [{ unasked: true }, { id: 'step-1', state: 'seen' }] });
      expect(chat.filter((t) => /came in/.test(t)), name).toEqual([]);
    }
  });

  it('is taken for the truth after a day, once', async () => {
    const { chat, read, word, arrives } = await setup();
    word({ state: 'done', hash: tx(2).hash });
    arrives();
    // The first ten minutes are not counted: until then it may just not be written down yet.
    for (const minutes of [0, 10, 24 * 60 - 1]) expect(await read(minutes)).toEqual([false, 50]);
    expect(await read(1)).toEqual([true, 89.95]);
    expect(chat).toEqual([expect.stringContaining(receipt('purchase', '10 USDT', '2,300,000 PEPE'))]);
    for (const minutes of [1, 60, 30 * 60]) expect(await read(minutes)).toEqual([true, 89.95]);
    expect(chat).toHaveLength(1);
  });

  it('waits ten minutes when the phone has said nothing, then says what it sees, and puts it right later', async () => {
    const { store, chat, short, trades, read, arrives, marks } = await setup();
    arrives();
    for (const minutes of [0, 5, 4]) expect(await read(minutes)).toEqual([false, 50]);
    expect([chat, short()]).toEqual([[], false]);
    // Two gifts in one transaction would look the same. Nobody else is to decide for long what the chat shows.
    expect(await read(2)).toEqual([true, 89.95]);
    expect(chat).toEqual([expect.stringContaining('A coin has arrived</b>\n2,300,000 PEPE\n')]);
    expect(trades()).toBe(0);
    marks();
    for (const minutes of [1, 1, 60]) expect(await read(minutes)).toEqual([true, 39.95]);
    expect(chat.slice(1)).toEqual([expect.stringContaining(elsewhere('purchase', '10.05 USDT', '2,300,000 PEPE'))]);
    expect(trades()).toBe(1);
    expect(store.user(7)).toMatchObject({ positions: [{ symbol: 'PEPE', cost: expect.closeTo(10.05, 6) }], trail: [{ kind: 'in' }, { kind: 'trade' }], going: [{ paid: undefined }, { hash: tx(2).hash, paid: { symbol: 'USDT' } }] });
  });

  it('is a payment, too, of which only the change is there', async () => {
    const { chat, read, word, arrives, marks } = await setup('pays');
    word({ state: 'done', hash: tx(2).hash, open: true });
    arrives();
    expect(await read()).toEqual([false, 50]);
    expect(await read(30)).toEqual([false, 50]);
    marks();
    expect(await read(1)).toEqual([true, 39.95]);
    expect(chat).toEqual([]);
  });

  it('is no money that came in when it is the change of a payment on its way', async () => {
    for (const state of ['handed', 'going', 'unknown', 'done']) {
      const { store, chat, read, word, arrives, marks } = await setup('pays');
      word({ state });
      arrives();
      for (const minutes of [0, 1, 6]) expect(await read(minutes), state).toEqual([false, 50]);
      marks();
      expect(await read(1), state).toEqual([true, 39.95]);
      expect(store.user(7).trail, state).toMatchObject([{ kind: 'in' }, { kind: 'out', paid: { amount: 10 } }]);
      expect(store.user(7).trail![1].got, state).toBeUndefined();
      expect(chat.join(), state).not.toContain('Now in your hidden account');
    }
    // If nothing more comes, somebody has sent it.
    const { chat, read, word, arrives } = await setup('pays');
    word();
    arrives();
    expect([await read(9), await read(2)]).toEqual([[false, 50], [true, 89.95]]);
    expect(chat.join()).toContain('39.95 USDT');
  });

  it('is money that came in, and told at once, when no payment is open any more, or when it is another coin', async () => {
    const through = await setup('pays');
    through.word({ state: 'done', hash: tx(2).hash });
    through.arrives();
    through.marks();
    expect(await through.read()).toEqual([true, 39.95]);
    through.gift();
    expect(await through.read(1)).toEqual([true, 46.95]);
    expect(through.chat.join()).toContain('7 USDT');

    const failed = await setup('pays');
    failed.word();
    failed.word({ state: 'failed' });
    failed.gift();
    expect(await failed.read(1)).toEqual([true, 57]);

    const open = await setup('pays');
    open.word();
    open.gift('PEPE', '1000000');
    expect(await open.read(1)).toEqual([true, 50]);
    expect(open.store.user(7).positions).toMatchObject([{ symbol: 'PEPE', amount: 1_000_000 }]);

    // It was there before the payment began.
    const before = await setup('pays');
    before.gift();
    before.pass(3);
    before.word({ ago: 0 });
    expect(await before.read()).toEqual([true, 57]);
  });

  it('is not half of what the phone has told when it is another transaction, or another coin: that is said at once', async () => {
    const other = await setup();
    other.word({ state: 'done', hash: tx(9).hash });
    other.marks();
    expect(await other.read()).toEqual([true, 0]);

    const { store, read, word, gift, takes } = await setup();
    const coins = gift('PEPE', '1000000');
    expect(await read(1)).toEqual([true, 50]);
    expect(store.user(7).positions).toHaveLength(1);
    word({ ago: 0 });
    takes(coins);
    await read(1);
    expect(store.user(7).positions).toEqual([]);
  });

  it('is no alarm the other way round either: what was used up is marked, and what it brought is not there yet', async () => {
    for (const what of ['buys', 'pays'] as const) {
      for (const state of ['going', 'done'] as const) {
        const { store, chat, short, read, word, arrives, marks } = await setup(what);
        word({ state, ...(state === 'done' && { hash: tx(2).hash }) });
        marks();
        // 50 USDT seem to have left the account, and the phone has spoken of ten.
        for (const minutes of [0, 1, 6]) expect(await read(minutes), `${what}, ${state}`).toEqual([false, 50]);
        expect([chat, short()], `${what}, ${state}`).toEqual([[], false]);
        arrives();
        expect(await read(1), `${what}, ${state}`).toEqual([true, 39.95]);
        expect(store.user(7).trail, `${what}, ${state}`).toMatchObject([{ kind: 'in' }, what === 'buys' ? { kind: 'trade', paid: { amount: 10 }, got: { amount: 2_300_000 } } : { kind: 'out', paid: { amount: 10 } }]);
        expect(chat.filter((t) => /Did you send/.test(t)), `${what}, ${state}`).toEqual([]);
      }
    }
  });

  it('is not half of a purchase of everything when everything was sent away instead', async () => {
    const all = { paid: { symbol: 'USDT', amount: 49.95 }, leaves: 50 };
    // The purchase got no answer. Then the phone tells of a payment, and that is what the chain shows.
    const told = await setup();
    told.word({ ...all, state: 'unknown' });
    told.word({ ...all, id: 'step-2', got: undefined, open: true, state: 'done', hash: tx(2).hash });
    told.marks();
    expect(await told.read()).toEqual([true, 0]);
    expect(told.chat).toEqual([]);
    // Nobody has told of it: that may be somebody else, and the person has to hear of it soon.
    const stolen = await setup();
    stolen.word({ ...all, state: 'unknown' });
    stolen.marks();
    for (const minutes of [0, 5, 4]) expect(await stolen.read(minutes)).toEqual([false, 50]);
    expect(await stolen.read(2)).toEqual([true, 0]);
    expect(stolen.chat).toEqual([expect.stringContaining('Did you send this money?')]);
  });

  it('is something else than money of which the phone has said that it comes in: that is believed at once', async () => {
    const { chat, read, word, gift } = await setup();
    // The phone moves 7 USDT in from the deposit address.
    word({ paid: undefined, leaves: undefined, got: { symbol: 'USDT', amount: 7 } });
    gift();
    expect(await read(1)).toEqual([true, 57]);
    expect(chat).toEqual([expect.stringContaining('in your hidden account</b>\n7 USDT. You have 57 USDT to spend.\n')]);
  });

  it('is also seen from a request of one’s own: what that used up is gone, in the same transaction', async () => {
    const keyring = keyringFromSeed(newSeed());
    const make = await minting(keyring);
    const [came, other, change, coin] = [make('USDT', '50', 1), make('USDT', '3', 2), make('USDT', '39.95', 5), make('PEPE', '2300000', 5)];
    const [a, b, c, d] = [came, other, change, coin].map((r) => recordId(r.encoded));
    const look = async (shows: Made[], handed: Array<{ used: string[]; made: string[] }>) => {
      const { unspent, steps, records } = await loadAccount(serving({ records: async () => shows }), { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain, { handed });
      return { open: unspent.map(recordId), kinds: steps.map((s) => s.kind), spent: records.map((r) => r.spent) };
    };
    const request = { used: [a], made: [c, d] };
    expect(await look([came, other, change, coin], [request])).toEqual({ open: [b, c, d], kinds: ['in', 'in', 'trade'], spent: [tx(5), undefined, undefined, undefined] });
    // Only a part of what it made is there yet: that is enough. Nothing is there: then nobody knows.
    expect((await look([came, other, coin], [request])).open).toEqual([b, d]);
    expect((await look([came, other], [request])).open).toEqual([a, b]);
    // Of a request that names what is not there, and of a later one that uses up what the first has made.
    expect((await look([came, other, change, coin], [{ used: ['gone', a], made: ['never', d] }, { used: [d], made: ['not yet'] }])).open).toEqual([b, c, d]);
  });

  it('does not keep the bot from hearing of real gifts while something else is on its way', async () => {
    const { chat, read, word, gift } = await setup();
    word();
    // Somebody pays 7 USDT, in a transaction of its own.
    gift();
    expect(await read(1)).toEqual([true, 57]);
    expect(chat).toEqual([]);
    expect(await read(2)).toEqual([true, 57]);
    expect(chat).toEqual([expect.stringContaining('in your hidden account</b>\n7 USDT. You have 57 USDT to spend.\n')]);
  });
});

describe('two records from one transaction', () => {
  const NOW = at(10_000);
  const of = (made: number, ago: number, spent?: number) => ({ made: { hash: tx(made).hash, at: NOW - ago }, ...(spent !== undefined && { spent: tx(spent) }) });
  const MINUTE = 60_000;

  it('mean that something was used up in it, for the first ten minutes', () => {
    expect(halfWritten([of(1, MINUTE), of(1, MINUTE)], NOW)).toBe(true);
    expect(halfWritten([of(9, 90 * MINUTE), of(1, 9 * MINUTE), of(1, 9 * MINUTE)], NOW)).toBe(true);
    expect(halfWritten([of(1, 10 * MINUTE), of(1, 10 * MINUTE)], NOW)).toBe(false);
    // The server's clock and the chain's may differ, but not by that much.
    expect(halfWritten([of(1, -MINUTE), of(1, -MINUTE)], NOW)).toBe(true);
    expect(halfWritten([of(1, -11 * MINUTE), of(1, -11 * MINUTE)], NOW)).toBe(false);
  });

  it('are all there is once it is known what was used up, and one record alone is a gift', () => {
    expect(halfWritten([], NOW)).toBe(false);
    expect(halfWritten([of(1, MINUTE)], NOW)).toBe(false);
    expect(halfWritten([of(1, MINUTE), of(2, MINUTE)], NOW)).toBe(false);
    expect(halfWritten([of(9, 90 * MINUTE, 1), of(1, MINUTE), of(1, MINUTE)], NOW)).toBe(false);
    // Another one was used up, in another transaction.
    expect(halfWritten([of(9, 90 * MINUTE, 2), of(1, MINUTE), of(1, MINUTE)], NOW)).toBe(true);
    // Without word of the transaction there is nothing to go by.
    expect(halfWritten([{}, {}], NOW)).toBe(false);
  });
});

describe('a reading that shows less than one before it', () => {
  const HOUR = 3_600_000;
  const shown = (made: number, used: number) => ({ records: Array(made).fill({}), unspent: Array(made - used).fill({}), invented: [] }) as Parameters<typeof weigh>[0];
  /** Goes through these readings, hour by hour. */
  const through = (readings: Array<[made: number, used: number, hours?: number]>) => {
    let kept: Extent | undefined;
    let hours = 0;
    return readings.map(([made, used, later = 1]) => {
      const { extent, whole } = weigh(shown(made, used), kept, (hours += later) * HOUR);
      kept = extent;
      return whole;
    });
  };

  it('is not believed: what stands on a chain does not go away', () => {
    expect(through([[5, 2], [5, 2], [6, 3], [9, 9]])).toEqual([true, true, true, true]);
    // Some of the records are missing, all of them, or only the marks of those that are used up.
    for (const [made, used] of [[4, 2], [0, 0], [5, 1], [5, 0], [7, 1]]) expect(through([[5, 2], [made, used], [5, 2], [6, 2]]), `${made} ${used}`).toEqual([true, false, true, true]);
  });

  it('is not believed either when an old record is gone in the same moment in which a new one comes, for there are as many as before', () => {
    /** An account with these records. One with a + is used up. */
    const holding = (...names: string[]) => {
      const records = names.map((x) => ({ nonce: x.replace('+', ''), randSeed: 'x', ...(x.endsWith('+') && { spent: { hash: 'h' } }) }));
      return { records, unspent: records.filter((r) => !('spent' in r)), invented: [] } as unknown as Parameters<typeof weigh>[0];
    };
    const { extent: first, whole } = weigh(holding('a+', 'b', 'c'), undefined, HOUR);
    expect([whole, first.made, first.used]).toEqual([true, 3, 1]);
    const next = (...names: string[]) => weigh(holding(...names), first, 2 * HOUR).whole;
    // The same, in whatever order, one that has been used up since, and a new one.
    for (const more of [['c', 'a+', 'b'], ['a+', 'b+', 'c'], ['a+', 'b', 'c', 'd'], ['a+', 'b+', 'c+', 'd']]) expect(next(...more), more.join()).toBe(true);
    // One is missing, and another has come. Or what was used up long ago looks like money again, while something else was used up.
    for (const less of [['a+', 'b', 'd'], ['b+', 'c', 'd'], ['a', 'b+', 'c'], ['a', 'b', 'c+', 'd']]) expect(next(...less), less.join()).toBe(false);
    // What was known stays known until all of it is back, or a day has gone by.
    const lost = weigh(holding('a+', 'b', 'd'), first, 2 * HOUR);
    expect(lost.extent).toEqual({ ...first, less: [3, 1], lessSince: 2 * HOUR });
    expect(weigh(holding('a+', 'b', 'c', 'd'), lost.extent, 3 * HOUR).whole).toBe(true);
    expect(weigh(holding('a+', 'b', 'd'), lost.extent, 27 * HOUR)).toMatchObject({ whole: true, extent: { made: 3, used: 1 } });
    // Of what was read before there were names, only the numbers count.
    expect(weigh(holding('a+', 'b', 'd'), { made: 3, used: 1 }, 2 * HOUR).whole).toBe(true);
  });

  it('is believed once it has lasted for a day, and only then', () => {
    expect(through([[5, 2], [4, 2], [4, 2, 11], [4, 2, 12], [4, 2], [4, 2], [5, 2]])).toEqual([true, false, false, false, true, true, true]);
    // The day begins anew when all was there in between.
    expect(through([[5, 2], [4, 2], [4, 2, 22], [5, 2], [4, 2], [4, 2, 23], [4, 2]])).toEqual([true, false, false, true, false, false, true]);
    // Whatever there was before: something is missing for certain.
    const [less, lessSince] = [[3, 0] as [number, number], HOUR];
    expect(weigh(shown(3, 0), undefined, HOUR, true)).toEqual({ extent: { made: 0, used: 0, less, lessSince }, whole: false });
    expect(weigh(shown(3, 0), { made: 1, used: 0, less, lessSince }, 24 * HOUR, true)).toEqual({ extent: { made: 1, used: 0, less, lessSince }, whole: false });
    expect(weigh(shown(3, 0), { made: 1, used: 0, less, lessSince }, 25 * HOUR, true)).toMatchObject({ extent: { made: 3, used: 0 }, whole: true });
    expect(weigh(shown(3, 1), { made: 1, used: 0, less, lessSince }, 2 * HOUR)).toMatchObject({ extent: { made: 3, used: 1 }, whole: true });
    // It may be told to have more patience than a day.
    expect([6, 7].map((day) => weigh(shown(4, 2), { made: 5, used: 2, less: [4, 2], lessSince: 0 }, day * 24 * HOUR, false, 7).whole)).toEqual([false, true]);
    // No chain forgets everything: of an account that had more than its first deposit, nothing at all is never the truth, however long it lasts.
    expect(through([[5, 2], [0, 0], [0, 0, 24], [0, 0, 240], [5, 2], [4, 2], [0, 0, 24], [0, 0, 24]])).toEqual([true, false, false, false, true, false, false, false]);
    expect(through([[1, 0], [0, 0], [0, 0, 23], [0, 0]])).toEqual([true, false, false, true]);
    // A server that comes back after a day and a half shows half of it at first. Its day has only just begun, and so it does with each picture that is another one.
    expect(through([[5, 2], [0, 0], [0, 0, 36], [2, 0], [4, 1, 20], [4, 2, 20], [5, 2]])).toEqual([true, false, false, false, false, false, true]);
    expect(through([[5, 2], [4, 1], [4, 0, 20], [4, 0, 20], [4, 0, 4]])).toEqual([true, false, false, false, true]);
    // One that shows more than the last one, but less than there was, is no better.
    expect(through([[5, 2], [0, 0], [3, 1], [4, 2], [5, 2]])).toEqual([true, false, false, false, true]);
  });
});
