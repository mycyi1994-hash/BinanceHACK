// The account's past, worked out from its own records. The records are opened by the toolkit; the
// one step replaced here is the decryption, because only AnomaPay's side can encrypt a record.
import { type AppResource, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { NullifierKey } from '@anomaorg/arm-bindings';
import { type Hex, hexToBytes } from 'viem';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Watcher } from '../src/bot/watcher.js';
import { keyringFromSeed, newSeed, payAddressOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { type AnomaPayIndexer, ApiError } from '../src/core/anomapay.js';
import { type Extent, balancesOf, halfWritten, loadAccount, recordId, weigh } from '../src/core/balance.js';
import { SNAPSHOT, cashToken, chainOf, findToken, toUnits } from '../src/core/config.js';
import { type Moment, type OwnRecord, costOfSold, costsOf, historyOf, momentOf } from '../src/core/history.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { elsewhere, receipt, told } from './told.js';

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
        return [{ tag: tag.toUpperCase().replace('0X', '0x'), transaction_hash: tx(2).hash, timestamp: at(2) / 1000 }];
      },
    } as unknown as AnomaPayIndexer;

    const account = await loadAccount(indexer, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain);
    const { unspent, steps } = account;
    expect(weigh(account, undefined, 0)).toEqual({ extent: { made: 3, used: 1 }, whole: true });
    expect(asked).toHaveLength(3);
    expect(balancesOf(unspent as AppResource[], chain)).toEqual(new Map([['USDT', toUnits('39.95', 18)], ['PEPE', toUnits('2300000', pepe.decimals)]]));
    expect(steps).toMatchObject([
      { kind: 'in', at: at(1), got: { symbol: 'USDT', amount: 50 } },
      { kind: 'trade', at: at(2), got: { symbol: 'PEPE', amount: 2_300_000 }, hash: tx(2).hash },
    ]);
    expect(steps[1].paid!.amount).toBeCloseTo(10.05, 9);
  });

  it('takes an account for empty whose key was handed over a moment ago and is not known yet, but no trouble for that', async () => {
    const keyring = keyringFromSeed(newSeed());
    opened.records = [];
    const read = (...refusals: number[]) => {
      const handed: string[] = [];
      const indexer = {
        records: async () => { throw new ApiError('GET /tags failed', refusals.shift()!, null); },
        addKeys: async (_: string, secret: string) => void handed.push(secret),
        spent: async () => [],
      } as unknown as AnomaPayIndexer;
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
    const cfg = toChainConfig(chain);
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const unknown = `0x${'5A'.repeat(20)}`;
    const make = (token: string, quantity: bigint, n: number) => {
      const resource = builder.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity, receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: token as Hex });
      return { resource, encoded: resource.encode(), forwarder: cfg.forwarderAddress, erc20TokenAddress: token, transactionHash: tx(n).hash.slice(2), transactionTimestamp: at(n) / 1000, chainId: 56 };
    };
    opened.records = [make(unknown, 7n, 1), make(unknown.toLowerCase(), 5n, 2), make(cashToken(chain).address, toUnits('10', 18), 3)];
    const indexer = { records: async () => [], spent: async () => [] } as unknown as AnomaPayIndexer;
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
      store, sealer, engine, chain,
      indexer: { ...indexer, syncStatus: async () => [{ chain_id: 56, synced: true }] } as unknown as AnomaPayIndexer,
      post: { tell: (_user: number, replies: Reply[]) => void told.push(...replies.map((r) => r.text)), say: () => undefined },
      now: () => at(500),
    });
    expect(await watcher.tick()).toEqual({ read: 1, unread: 0 });
    expect(store.user(7)).toMatchObject({ cash: 10, positions: [{ symbol: unknown.toLowerCase(), amount: 12e-18 }], extent: { made: 3, used: 0 } });
    expect((await engine.onText(7, 'balance'))[0].text).toContain('0x5a5a…5a5a: not on my list of coins');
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

describe('a step of which the reading server shows only what it brought, and not what was used up for it', () => {
  beforeAll(initSdkNode);
  const MINUTE = 60_000;

  /**
   * An account with 50 USDT that the bot looks after. The phone buys PEPE for 10, or pays 10 to
   * somebody. The server lists what that made, and does not mark what was used up until `marks()`.
   */
  async function setup(what: 'buys' | 'pays' = 'buys') {
    const keyring = keyringFromSeed(newSeed());
    const cfg = toChainConfig(chain);
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    let now = at(0);
    const make = (symbol: string, amount: string, n: number, when = now) => {
      const token = findToken(chain, symbol)!;
      const resource = builder.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: token.address as Hex });
      return { resource, encoded: resource.encode(), forwarder: cfg.forwarderAddress, erc20TokenAddress: token.address, transactionHash: tx(n).hash.slice(2), transactionTimestamp: when / 1000, chainId: 56 };
    };
    const [store, sealer, chat, trouble] = [new Store(), new Sealer(), [] as string[], [] as string[]];
    const engine = new Engine({ store, sealer, chain, prices: new MadeUpPrices(), mode: 'live', now: () => now });
    engine.see(7, 'en');
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: `0x${'11'.repeat(20)}`, viewKeys: viewKeysOf(keyring) });
    let used: unknown[] = [];
    const indexer = { records: async () => [], spent: async () => used, syncStatus: async () => [{ chain_id: 56, synced: true }] } as unknown as AnomaPayIndexer;
    const post = { tell: (_user: number, replies: Reply[]) => void chat.push(...replies.map((r) => told([r]))), say: () => undefined };
    const watcher = new Watcher({ store, sealer, engine, chain, indexer, post, now: () => now, onTrouble: (text) => void trouble.push(text) });
    /** So many minutes later the account is read once more. Returns whether the reading was taken, and the cash the chat goes by. */
    const read = async (minutes = 0) => {
      now += minutes * MINUTE;
      watcher.here(7);
      return [(await watcher.tick()).read === 1, Number(store.user(7).cash.toFixed(6))];
    };
    const came = make('USDT', '50', 1);
    opened.records = [came];
    expect(await read(1)).toEqual([true, 50]);
    chat.length = 0;
    now += 60 * MINUTE;
    const began = now;
    const made = [make('USDT', '39.95', 2), ...(what === 'buys' ? [make('PEPE', '2300000', 2)] : [])];
    /** The phone's word about it. */
    const word = (part: object = {}) => engine.onStep(7, { id: 'step-1', ago: now - began, state: 'going', paid: { symbol: 'USDT', amount: 10 }, leaves: 10.05, ...(what === 'buys' && { got: { symbol: 'PEPE', amount: 2_300_000 } }), ...part });
    return {
      store, chat, trouble, read, word,
      trades: () => engine.totals().trades,
      gift: () => (opened.records = [came, make('USDT', '7', 3)]),
      arrives: () => (opened.records = [came, ...made]),
      marks: () => (used = [{ tag: came.resource.nullifier(new NullifierKey(hexToBytes(viewKeysOf(keyring).nullifierKey))).toHex(), transaction_hash: tx(2).hash, timestamp: began / 1000 }]),
    };
  }

  it('is not told as money that came in, however late the phone or the server is with the rest', async () => {
    for (const [name, says] of [
      ['done, with the transaction', (w: (part?: object) => void) => w({ state: 'done', hash: tx(2).hash })],
      ['on its way', (w: (part?: object) => void) => w()],
      ['only just handed over', (w: (part?: object) => void) => w({ state: 'handed' })],
    ] as const) {
      const { store, chat, trouble, read, word, arrives, marks } = await setup();
      says(word);
      arrives();
      for (const minutes of [0, 1, 8]) expect(await read(minutes), name).toEqual([false, 50]);
      expect([chat, trouble], name).toEqual([[], []]);
      // For a day the bot goes on with what it knew, and the operator hears of it.
      for (const minutes of [5, 60, 1300]) expect(await read(minutes), name).toEqual([false, 50]);
      expect([chat, new Set(trouble)], name).toEqual([[], new Set(['AnomaPay’s reading server does not show all of an account'])]);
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
    const { store, chat, trouble, trades, read, arrives, marks } = await setup();
    arrives();
    for (const minutes of [0, 5, 4]) expect(await read(minutes)).toEqual([false, 50]);
    expect([chat, trouble]).toEqual([[], []]);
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
    const cfg = toChainConfig(chain);
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const make = (symbol: string, amount: string, n: number) => {
      const token = findToken(chain, symbol)!;
      const resource = builder.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: token.address as Hex });
      return { resource, encoded: resource.encode(), forwarder: cfg.forwarderAddress, erc20TokenAddress: token.address, transactionHash: tx(n).hash.slice(2), transactionTimestamp: at(n) / 1000, chainId: 56 };
    };
    const [came, other, change, coin] = [make('USDT', '50', 1), make('USDT', '3', 2), make('USDT', '39.95', 5), make('PEPE', '2300000', 5)];
    const [a, b, c, d] = [came, other, change, coin].map((r) => recordId(r.encoded));
    const nobodyMarks = { records: async () => [], spent: async () => [] } as unknown as AnomaPayIndexer;
    const look = async (shows: unknown[], handed: Array<{ used: string[]; made: string[] }>) => {
      opened.records = shows;
      const { unspent, steps, records } = await loadAccount(nobodyMarks, { ...viewKeysOf(keyring), payAddress: payAddressOf(keyring) }, chain, { handed });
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
  const shown = (made: number, used: number) => ({ records: Array(made).fill({}), unspent: Array(made - used).fill({}) }) as Parameters<typeof weigh>[0];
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

  it('is believed once it has lasted for a day, and only then', () => {
    expect(through([[5, 2], [0, 0], [0, 0, 11], [0, 0, 12], [0, 0], [0, 0], [1, 0]])).toEqual([true, false, false, false, true, true, true]);
    // The day begins anew when all was there in between.
    expect(through([[5, 2], [0, 0], [0, 0, 22], [5, 2], [0, 0], [0, 0, 23], [0, 0]])).toEqual([true, false, false, true, false, false, true]);
    // Whatever there was before: something is missing for certain.
    expect(weigh(shown(3, 0), undefined, HOUR, true)).toEqual({ extent: { made: 0, used: 0, lessSince: HOUR }, whole: false });
    expect(weigh(shown(3, 0), { made: 1, used: 0, lessSince: HOUR }, 24 * HOUR, true)).toEqual({ extent: { made: 1, used: 0, lessSince: HOUR }, whole: false });
    expect(weigh(shown(3, 0), { made: 1, used: 0, lessSince: HOUR }, 25 * HOUR, true)).toEqual({ extent: { made: 3, used: 0 }, whole: true });
    expect(weigh(shown(3, 1), { made: 1, used: 0, lessSince: HOUR }, 2 * HOUR)).toEqual({ extent: { made: 3, used: 1 }, whole: true });
    // One that shows more than the last one, but less than there was, is no better.
    expect(through([[5, 2], [0, 0], [3, 1], [4, 2], [5, 2]])).toEqual([true, false, false, false, true]);
  });
});
