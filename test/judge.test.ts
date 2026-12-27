// What plays AnomaPay in the tests and in the walk has to be as strict as AnomaPay, its proof and the
// contracts are. Otherwise a wallet that makes a request which nobody would carry out passes every
// check here, and fails with the first real money. So every rule is broken once, and has to be found.
import {
  type AppResource, type ResolvedIntent, type UserKeyring, ParametersDraftResolver, PayloadBuilder, SwapResolver, TransferBuilder, appendGenericCallLeg, buildSwapCalls, buildUnwrapNativeCalls,
  getUserPublicKeysFromKeyring,
} from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { beforeAll, describe, expect, it } from 'vitest';
import { type AnomaPayWorld, anomaPaySays } from '../scripts/walk/anomapay.js';
import { faultIn, fromWire } from '../scripts/walk/judge.js';
import { HiddenRecords } from '../scripts/walk/records.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { type SwapQuote, toWire } from '../src/core/anomapay.js';
import { SNAPSHOT, cashToken, chainOf, findToken, toUnits, tokenCalled } from '../src/core/config.js';
import { depositRequest } from '../src/core/deposit.js';
import { asQuestion, signedBy } from '../src/core/request.js';
import { swapRequestBuilder } from '../src/core/swap.js';
import { type Destination, transferRequestBuilder } from '../src/core/transfer.js';

const chain = chainOf(SNAPSHOT);
const config = toChainConfig(chain);
const usdt = cashToken(chain);
const pepe = findToken(chain, 'PEPE')!;
const NOW = Date.now();
const FEE = toUnits('0.05', 18);
const ELSEWHERE: Hex = '0x1111111111111111111111111111111111111111';
const quote: SwapQuote = { provider: 'bebop', buyAmount: '100', minBuyAmount: '99', approvalTarget: `0x${'3'.repeat(40)}`, tx: { to: `0x${'4'.repeat(40)}`, data: '0x5100000001', value: '0' } };

beforeAll(() => initSdkNode());

/** A request as it goes over the line. */
const line = (p: Parameters<typeof toWire>[0]) => JSON.parse(JSON.stringify(toWire(p), (_, v) => (typeof v === 'bigint' ? String(v) : v)));
const look = (body: unknown) => faultIn(fromWire(body), chain, NOW);
const other = (base64: string) => Buffer.from(Buffer.from(base64, 'base64').map((b, i) => (i === 7 ? b ^ 1 : b))).toString('base64');

async function somebody(pieces = ['50'], coin = usdt) {
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  const { client } = await TransferBuilder.init(chain.transferLogicVerifyingKey);
  const token = coin.address as Hex;
  const resources = pieces.map((n): AppResource => ({ ...client.createTransferResource({ forwarderAddress: config.forwarderAddress, quantity: toUnits(n, 18), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token }).encode(), chainId: 56, network: 'bsc', erc20TokenAddress: token, forwarder: config.forwarderAddress }));
  const own = keyring.authorityKeyPair.privateKey;
  return {
    keyring, resources, own,
    deposit: async (amount = '7') => line((await depositRequest({ chain, token: usdt, amount: toUnits(amount, 18), keyring, from: depositAccountFromSeed(seed), now: NOW })).parameters),
    trade: async (o: Partial<SwapQuote> = {}) => (await swapRequestBuilder({ chain, sell: usdt, buy: pepe, sellAmount: toUnits('10', 18), quote: { ...quote, ...o }, resources, keyring, now: () => NOW }))(FEE),
    payment: async (kind: 'wallet' | 'anomapay') => (await transferRequestBuilder({ chain, token: usdt, amount: toUnits('20', 18), to: kind === 'wallet' ? { kind, address: ELSEWHERE } : { kind, payAddress: payAddressOf(keyringFromSeed(newSeed())) }, resources, keyring }))(FEE),
  };
}

/** A trade put together part by part, so that only one thing about it is wrong and all its sums and names fit. */
async function handmade(keyring: UserKeyring, resources: AppResource[], { sells = toUnits('10', 18), frees = 99n, change = (all: ResolvedIntent[]) => all, program = chain.transferLogicVerifyingKey } = {}) {
  const registry = (t: typeof usdt) => ({ ...t, address: t.address as Hex, network: 'bsc', swapProviders: t.swapProviders as never });
  const calls = buildSwapCalls({ tokenA: usdt.address as Hex, tokenB: pepe.address as Hex, sellAmount: sells, minBuyAmount: frees, txData: '0x5100000001', destinationAddress: `0x${'4'.repeat(40)}`, txAmount: 0n, approvalTarget: `0x${'3'.repeat(40)}` });
  const resolved = new SwapResolver(await TransferBuilder.init(program), keyring, config).resolve({ senderResources: resources, tokenA: registry(usdt), tokenB: registry(pepe), swapAmount: toUnits('10', 18), minBuyAmount: 99n, calls, fee: FEE });
  return line(signedBy(keyring.authorityKeyPair.privateKey, new PayloadBuilder({ intents: change(resolved.intents) })));
}

describe('what looks at every request', () => {
  it('finds nothing wrong with anything that this app makes', async () => {
    const me = await somebody(['30', '12', '8']);
    expect(await look(await me.deposit())).toBeUndefined();
    expect(await look(line(signedBy(me.own, await me.trade())))).toBeUndefined();
    for (const kind of ['wallet', 'anomapay'] as const) expect(await look(line(signedBy(me.own, await me.payment(kind))))).toBeUndefined();
    expect(await look(await handmade(me.keyring, me.resources))).toBeUndefined();
  });

  it('knows a question from an order: nobody could carry out what AnomaPay is only asked about', async () => {
    const me = await somebody();
    expect(await look(line(asQuestion(await me.trade())))).toBe('the owner has not signed this: wrong signature');
    // Nor may somebody else sign it.
    expect(await look(line(signedBy(keyringFromSeed(newSeed()).authorityKeyPair.privateKey, await me.payment('wallet'))))).toBe('the owner has not signed this: wrong signature');
  });

  const persistent = (body: any, i = -1) => body.resources.filter((r: any) => r.created?.witnessData.TokenTransferPersistent).at(i).created;
  const consumed = (body: any, kind: string) => body.resources.find((r: any) => r.consumed?.witnessData[kind]).consumed;
  it.each<[what: string, change: (body: any) => void, found: RegExp]>([
    ['the number of a new record is made up', (b) => { const { resource } = persistent(b); resource.nonce = other(resource.nonce); }, /number of a new record/],
    ['a record comes with a key of somebody else', (b) => { const c = consumed(b, 'TokenTransferPersistent'); c.nullifierKey = other(c.nullifierKey); }, /key that is not its own/],
    ['a new record names another owner than it has', (b) => { const w = persistent(b).witnessData.TokenTransferPersistent; w.receiverEncryptionPublicKey = persistent(b, 0).witnessData.TokenTransferPersistent.receiverEncryptionPublicKey; }, /belongs to somebody else/],
    ['a new record names another coin', (b) => { persistent(b, 0).witnessData.TokenTransferPersistent.tokenContractAddress = pepe.address; }, /another coin/],
    ['money leaves for another address', (b) => { b.resources.find((r: any) => r.created?.witnessData.TokenTransferEphemeralUnwrap).created.witnessData.TokenTransferEphemeralUnwrap.receiverWalletAddress = ELSEWHERE; }, /leaves for another address/],
    ['money comes from another address', (b) => { consumed(b, 'TokenTransferEphemeralWrap').witnessData.TokenTransferEphemeralWrap.senderWalletAddress = ELSEWHERE; }, /comes from another address/],
    ['another trade is written into it', (b) => { consumed(b, 'GenericCallEphemeral').witnessData.GenericCallEphemeral.calls[1].to = ELSEWHERE; }, /not the one that the request says/],
    ['the trade goes through somebody else', (b) => { consumed(b, 'GenericCallEphemeral').witnessData.GenericCallEphemeral.forwarderAddress = ELSEWHERE; }, /through another contract/],
    ['what stays is said to leave', (b) => { persistent(b).resource.is_ephemeral = true; }, /number of a new record|mixed up/],
    ['the permission is good for too short a time', (b) => { consumed(b, 'TokenTransferEphemeralWrap').witnessData.TokenTransferEphemeralWrap.permit2Data.deadline -= 40; }, /good for (1\d|20) more seconds/],
    ['the permission is good for an hour', (b) => { consumed(b, 'TokenTransferEphemeralWrap').witnessData.TokenTransferEphemeralWrap.permit2Data.deadline += 3600; }, /good for 36[56]\d more seconds/],
    ['the permission has no number', (b) => { consumed(b, 'TokenTransferEphemeralWrap').witnessData.TokenTransferEphemeralWrap.permit2Data.nonce = ''; }, /wrong form/],
  ])('finds it in a trade: %s', async (_, change, found) => {
    const me = await somebody();
    const body = line(signedBy(me.own, await me.trade()));
    expect(await look(body)).toBeUndefined();
    change(body);
    expect(await look(body)).toMatch(found);
  });

  it('finds a trade whose parts do not fit together, although every one of them is right', async () => {
    const { keyring, resources } = await somebody();
    // Less is handed to the trading house than was laid out for it: the rest would stay behind.
    expect(await look(await handmade(keyring, resources, { sells: toUnits('9', 18) }))).toBe('the trade is given another amount than was laid out for it');
    expect(await look(await handmade(keyring, resources, { frees: 98n }))).toBe('another amount is taken back in than the trade sets free');
    // The contracts carry out one part after the other. Taken back in before it was bought, there is nothing yet.
    expect(await look(await handmade(keyring, resources, { change: (all) => [...all.slice(0, -3), all.at(-2)!, all.at(-3)!, all.at(-1)!] }))).toBe('another amount is taken back in than the trade sets free');
    expect(await look(await handmade(keyring, resources, { change: (all) => [all.at(-3)!, ...all.slice(0, -3), ...all.slice(-2)] }))).toMatch(/another amount than was laid out/);
    expect(await look(await handmade(keyring, resources, { change: (all) => [...all.slice(0, -1), all[1]!, all.at(-1)!] }))).toBe('it does not add up');
    expect(await look(await handmade(keyring, resources, { change: (all) => [all[0]!, ...all] }))).toBe('the same record is in it twice');
    expect(await look(await handmade(keyring, resources, { program: chain.genericCallLogicVerifyingKey }))).toBe('a record of a coin belongs to another program');
  });

  it('takes a payment that arrives as BNB, and finds one that would lose some of it on the way', async () => {
    const wbnb = tokenCalled(chain, 'WBNB')!;
    const { keyring, resources, own } = await somebody(['0.5'], wbnb);
    const pay = async (to: Destination, change = (all: ResolvedIntent[]) => all) => {
      const draft = (await transferRequestBuilder({ chain, token: wbnb, amount: toUnits('0.2', 18), to, resources, keyring }))(toUnits('0.0001', 18)) as PayloadBuilder;
      return line(signedBy(own, new PayloadBuilder({ intents: change((draft as unknown as { intents: ResolvedIntent[] }).intents) })));
    };
    const plain = { kind: 'wallet', address: ELSEWHERE, plain: true } as const;
    expect(await look(await pay(plain))).toBeUndefined();
    expect(await look(await pay({ kind: 'wallet', address: ELSEWHERE }))).toBeUndefined();
    // Laid out for the contract that trades, and nobody tells it what to do with that.
    expect(await look(await pay(plain, (all) => all.slice(0, -1)))).toBe('money is left with the contract that trades');
    expect(await look(await pay(plain, (all) => [all.at(-1)!, ...all.slice(0, -1)]))).toBe('another amount is unwrapped than was laid out for it');
    const other = (change: { amount?: bigint; to?: Hex; on?: bigint }) => pay(plain, (all) => {
      const { consume } = appendGenericCallLeg({ intents: [] }, { chain: config, calls: [
        ...buildUnwrapNativeCalls({ weth: wbnb.address as Hex, amount: change.amount ?? toUnits('0.2', 18), receiver: ELSEWHERE }).slice(0, 1),
        { to: change.to ?? ELSEWHERE, value: change.on ?? toUnits('0.2', 18), data: '0x' },
      ] }).intents[0] as { consume: never };
      return [...all.slice(0, -1), { consume }];
    });
    expect(await look(await other({}))).toBeUndefined();
    expect(await look(await other({ amount: toUnits('0.1', 18) }))).toBe('another amount is unwrapped than was laid out for it');
    expect(await look(await other({ on: toUnits('0.1', 18) }))).toBe('what was unwrapped is not sent on as it is');
    expect(await look(await other({ to: chain.genericCallForwarderAddress as Hex }))).toBe('what was unwrapped is not sent on as it is');
  });

  it('finds a deposit that the address has not signed, or for another amount', async () => {
    const [me, friend] = [await somebody(), await somebody()];
    const [mine, theirs] = [await me.deposit(), await friend.deposit()];
    const permission = (b: any) => consumed(b, 'TokenTransferEphemeralWrap').witnessData.TokenTransferEphemeralWrap.permit2Data;
    const right = permission(mine).signature;
    permission(mine).signature = permission(theirs).signature;
    expect(await look(mine)).toMatch(/not signed by the address/);
    // The same address, but it has signed another deposit.
    permission(mine).signature = permission(await me.deposit('8')).signature;
    expect(await look(mine)).toMatch(/not signed by the address/);
    permission(mine).signature = right;
    expect(await look(mine)).toBeUndefined();
  });

  it('finds more records than one request may have', async () => {
    const { keyring, resources } = await somebody(Array.from({ length: 49 }, () => '1'));
    const resolver = new ParametersDraftResolver(await TransferBuilder.init(chain.transferLogicVerifyingKey), getUserPublicKeysFromKeyring(keyring), keyring.nullifierKeyPair.nk, config);
    const token = { ...usdt, address: usdt.address as Hex, network: 'bsc', swapProviders: usdt.swapProviders as never };
    for (const n of ['20', '28.95']) resolver.addReceiver({ type: 'EvmAddress', address: ELSEWHERE, quantity: toUnits(n, 18), token });
    expect(await look(line(signedBy(keyring.authorityKeyPair.privateKey, new PayloadBuilder(resolver.build(resources)))))).toBe('it has 52 records, and 50 are the most');
  });
});

describe('the played AnomaPay, when it is handed a request', () => {
  async function world(o: Partial<AnomaPayWorld> = {}) {
    const me = await somebody();
    const records = new HiddenRecords([['USDT', '50']], []);
    const keys = { ...viewKeysOf(me.keyring), payAddress: payAddressOf(me.keyring) };
    const { unspent } = await records.read(keys, NOW);
    const w: AnomaPayWorld = {
      now: () => NOW, outcome: 'completed', why: '', stages: [], rate: 1, expiryIn: 60, blocked: false, unwell: false, unread: false, crowded: false, fee: 0.05, perRecord: 0, insists: false, settings: SNAPSHOT, cut: false,
      records, submitted: [], deposit: { token: 0n, allowance: 0n }, offers: [], asked: { quotes: 0, fees: 0, durations: 0, usable: 0 }, quotedAmounts: [], errors: [], ...o,
    };
    const ask = (method: string, path: string, body?: unknown) => anomaPaySays(w, { method, url: new URL(`https://pay.v2.prod.heliax.app${path}`), key: null, body: JSON.stringify(body) });
    const offer = async () => ((await ask('GET', `/swap/bsc/quote?sell_token=${usdt.address}&buy_token=${pepe.address}&sell_amount=${toUnits('10', 18)}`)) as { data: { quotes: SwapQuote[] } }).data.quotes[0]!;
    const trade = async (q: SwapQuote, fee = FEE) => line(signedBy(me.own, (await swapRequestBuilder({ chain, sell: usdt, buy: pepe, sellAmount: toUnits('10', 18), quote: q, resources: unspent, keyring: me.keyring, now: () => NOW }))(fee)));
    return { w, me, offer, trade, hand: (body: unknown) => ask('POST', '/transactions/bsc', body) };
  }

  it('takes a trade at a price that it has named, and no other one', async () => {
    const { w, offer, trade, hand } = await world();
    expect(await hand(await trade(quote))).toEqual({ status: 400, data: { error: 'nobody has named this price' } });
    expect(await hand(await trade(await offer()))).toEqual({ status: 200, data: { requestId: 'req-1' } });
    expect([w.submitted.length, w.errors]).toEqual([1, ['AnomaPay would refuse this: nobody has named this price']]);
  });

  it('says no in its own words to a price that runs out before the proof is there', async () => {
    const { w, offer, trade, hand } = await world({ expiryIn: 30 });
    expect(await hand(await trade(await offer()))).toMatchObject({ status: 400, data: { code: 'SWAP_QUOTE_EXPIRED' } });
    // That can happen to the best of wallets, and is no error of it.
    expect([w.submitted.length, w.errors]).toEqual([0, []]);
  });

  it('wants its fee, of which a twentieth may be missing', async () => {
    const { offer, trade, hand } = await world();
    const q = await offer();
    expect(await hand(await trade(q, toUnits('0.0474', 18)))).toMatchObject({ status: 400, data: { error: expect.stringMatching(/fee is too small/) } });
    expect(await hand(await trade(q, toUnits('0.0475', 18)))).toMatchObject({ status: 200 });
  });

  it('takes a deposit only of what lies at the address and was set free', async () => {
    const has = toUnits('7', 18);
    for (const [deposit, status] of [[{ token: has - 1n, allowance: has }, 400], [{ token: has, allowance: has - 1n }, 400], [{ token: has, allowance: has }, 200]] as const) {
      const { me, hand } = await world({ deposit });
      expect(await hand(await me.deposit())).toMatchObject({ status });
    }
  });
});
