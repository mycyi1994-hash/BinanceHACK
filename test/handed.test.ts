// What this project hands over to Anoma's toolkit, field by field. Some of it is only taken along there today: nothing
// reads it, so with a wrong one everything would go on as before, until a newer version of the toolkit does read it.
// That is why all of it is written down here, and nothing is worked out with the code that is being tested.
import { readFileSync } from 'node:fs';
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import { type Hex, hexToBytes } from 'viem';
import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, toChainConfig } from '../src/core/account.js';
import { type TokenInfo, SNAPSHOT, chainOf } from '../src/core/config.js';
import { depositRequest } from '../src/core/deposit.js';
import { swapRequestBuilder } from '../src/core/swap.js';
import { transferRequestBuilder } from '../src/core/transfer.js';

/** What the toolkit was called with, in this order. */
const handed: Array<[to: string, ...what: unknown[]]> = [];
vi.mock('@anomaorg/anoma-app-sdk', async (original) => {
  const sdk = await original<typeof import('@anomaorg/anoma-app-sdk')>();
  const heard = <F extends (...a: never[]) => unknown>(name: string, fn: F) => ((...a: Parameters<F>) => (handed.push([name, ...a]), fn(...a))) as F;
  return {
    ...sdk,
    buildSwapCalls: heard('buildSwapCalls', sdk.buildSwapCalls),
    buildUnwrapNativeCalls: heard('buildUnwrapNativeCalls', sdk.buildUnwrapNativeCalls),
    appendGenericCallLeg: heard('appendGenericCallLeg', sdk.appendGenericCallLeg),
    TransferBuilder: {
      init: async (...a: Parameters<typeof sdk.TransferBuilder.init>) => {
        handed.push(['TransferBuilder', ...a]);
        const builder = await sdk.TransferBuilder.init(...a);
        builder.client.createMintResources = heard('createMintResources', builder.client.createMintResources.bind(builder.client));
        builder.buildMintParameters = heard('buildMintParameters', builder.buildMintParameters.bind(builder));
        return builder;
      },
    },
    ParametersDraftResolver: class extends sdk.ParametersDraftResolver {
      constructor(...a: ConstructorParameters<typeof sdk.ParametersDraftResolver>) {
        super(...a);
        handed.push(['ParametersDraftResolver', ...a.slice(1)]);
      }
      override addReceiver(...a: Parameters<InstanceType<typeof sdk.ParametersDraftResolver>['addReceiver']>) {
        handed.push(['addReceiver', ...a]);
        return super.addReceiver(...a);
      }
    },
    SwapResolver: class extends sdk.SwapResolver {
      constructor(...a: ConstructorParameters<typeof sdk.SwapResolver>) {
        super(...a);
        handed.push(['SwapResolver', ...a.slice(1)]);
      }
      override resolve(...a: Parameters<InstanceType<typeof sdk.SwapResolver>['resolve']>) {
        handed.push(['resolve', ...a]);
        return super.resolve(...a);
      }
    },
  };
});

const chain = chainOf(SNAPSHOT);
const coin = (symbol: string): TokenInfo => chain.tokens.find((t) => t.symbol === symbol)!;
const [usdt, pepe, wbnb] = ['USDT', 'PEPE', 'WBNB'].map(coin) as [TokenInfo, TokenInfo, TokenInfo];
const [ADAPTER, POT, CALLER] = ['0x96F77C57a9fD3C3bD9fa249dEd3D81335BFD053b', '0x4902fdf89caa9f5957892367fe6ef2fa65daa607', '0xd6809e7fee86a353986ddda268d081559b722bcc'] as const;
const TRANSFER_LOGIC = 'bcab4a348e091a47923a602d09d79077ff8a31f227355c9acdf628b6900db9f3';
const FEE_KEYS = {
  discoveryPublicKey: hexToBytes('0x02fd2a878febe36d6f57169e690bcaf8a928c677e41c6e6217a605d6a4b89a960d'),
  encryptionPublicKey: hexToBytes('0x023b99eaf171f57ff084294bdaf344b38b432a33b3e1398d750b3ce37ff3f269dd'),
  authorityPublicKey: hexToBytes('0x03686d8de6a67b1a968341f0905262a14390ed15fe3cd162ceb81b3d4fdf47fd5c'),
  nullifierKeyCommitment: hexToBytes('0x74df491f5ab2a755887cb75e4c6d6562d237bd13a9ae72f9539e6cd290de994b'),
};
const TETHER = { symbol: 'USDT', name: 'Tether USD', decimals: 18, address: '0x55d398326f99059ff775485246999027b3197955', feeEnabled: true, swapProviders: ['bebop', 'fynd'], kind: 'token', network: 'bsc' };
const FROG = { symbol: 'PEPE', name: 'Pepe', decimals: 18, address: '0x25d887ce7a35172c62febfd67a1856f20faebb00', feeEnabled: true, swapProviders: ['fynd'], kind: 'token', network: 'bsc' };
/** The settings of BNB Chain as the toolkit wants them, written out. */
const BSC = {
  chainId: 56, enabled: true, testnet: false, network: 'bsc', percentageFee: 0, baseFee: 0, resourceFee: 0,
  protocolAdapterAddress: ADAPTER, forwarderAddress: POT, genericCallForwarderAddress: CALLER,
  transferLogicVerifyingKey: TRANSFER_LOGIC, genericCallLogicVerifyingKey: '3f3c5332e8a24ab34a30884f6761e1cb4eca8293f991e5a3a141b8e5a3ccf09f',
  tokens: expect.arrayContaining([TETHER, FROG]), feePublicKeys: FEE_KEYS,
};

const seed = Uint8Array.from({ length: 32 }, (_, i) => i + 1);
const keyring = keyringFromSeed(seed);
const own = (coins: TokenInfo, quantity: bigint) => async (): Promise<AppResource> => {
  const { TransferBuilder, getUserPublicKeysFromKeyring } = await vi.importActual<typeof import('@anomaorg/anoma-app-sdk')>('@anomaorg/anoma-app-sdk');
  const { client } = await TransferBuilder.init(TRANSFER_LOGIC);
  const made = client.createTransferResource({ forwarderAddress: POT, quantity, receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: coins.address as Hex });
  return { ...made.encode(), chainId: 56, network: 'bsc', erc20TokenAddress: coins.address as Hex, forwarder: POT } as unknown as AppResource;
};
/** What was handed to this part of the toolkit, call by call. */
const to = (name: string) => handed.filter(([x]) => x === name).map(([, ...what]) => what);

beforeAll(() => initSdkNode());
beforeEach(() => void (handed.length = 0));

describe('what the toolkit is handed', () => {
  it('of the chain: every setting under its own name, and every coin with the chain it is on', () => {
    const config = toChainConfig(chain);
    expect(config).toEqual(BSC);
    expect(Object.keys(config).sort()).toEqual(Object.keys(BSC).sort());
    // All of the coins, as they stand in the copy of AnomaPay's settings.
    const kept = JSON.parse(readFileSync(new URL('../src/core/anomapay-config.snapshot.json', import.meta.url), 'utf8')) as { configurations: Array<{ chainId: number; tokens: object[] }> };
    const listed = kept.configurations.find((c) => c.chainId === 56)!.tokens;
    expect(listed.length).toBeGreaterThan(30);
    expect(config.tokens).toEqual(listed.map((t) => ({ ...t, network: 'bsc' })));
    // A chain that is switched off, or a test chain, is handed over as what it is.
    expect(toChainConfig({ ...chain, enabled: false, testnet: true, percentageFee: 3, chainId: 97, chain: 'other' })).toMatchObject({ enabled: false, testnet: true, percentageFee: 3, chainId: 97, network: 'other' });
  });

  it('for a deposit: who pays, into what, how much, and the signature with its time', async () => {
    const from = depositAccountFromSeed(seed);
    const now = 1_800_000_000_000;
    const { permit, signature } = await depositRequest({ chain, token: usdt, amount: 7n, keyring, from, now });
    expect(to('TransferBuilder')).toEqual([[TRANSFER_LOGIC]]);
    expect(to('createMintResources')).toEqual([[{ userAddress: from.address, forwarderAddress: POT, token: TETHER.address, quantity: 7n, keyring }]]);
    const base64 = (hex: string) => Buffer.from(hex.slice(2), 'hex').toString('base64');
    expect(to('buildMintParameters')).toEqual([[
      { createdResource: expect.any(Object), consumedResource: expect.any(Object) },
      { nonce: base64(`0x${permit.message.nonce.toString(16).padStart(64, '0')}`), deadline: 1_800_001_800, signature: base64(signature) },
      from.address,
      TETHER.address,
      keyring,
    ]]);
  });

  it('for a payment inside AnomaPay and one to an ordinary address: who gets how much of what, and the fee for AnomaPay', async () => {
    const { decodePayAddress, getUserPublicKeysFromKeyring } = await import('@anomaorg/anoma-app-sdk');
    const payAddress = payAddressOf(keyringFromSeed(Uint8Array.from(seed, (x) => x + 1)));
    const resources = [await own(usdt, 100n)()];
    const pays = async (destination: Parameters<typeof transferRequestBuilder>[0]['to']) => (handed.length = 0, (await transferRequestBuilder({ chain, token: usdt, amount: 40n, to: destination, resources, keyring }))(5n), handed.slice());
    const fee = ['addReceiver', { type: 'AnomaAddress', userPublicKeys: FEE_KEYS, quantity: 5n, token: TETHER }];
    const begins = [['TransferBuilder', TRANSFER_LOGIC], ['ParametersDraftResolver', getUserPublicKeysFromKeyring(keyring), keyring.nullifierKeyPair.nk, BSC]];
    expect(await pays({ kind: 'anomapay', payAddress })).toEqual([...begins, ['addReceiver', { type: 'AnomaAddress', userPublicKeys: decodePayAddress(payAddress), quantity: 40n, token: TETHER }], fee]);
    const address = `0x${'7b'.repeat(20)}` as Hex;
    expect(await pays({ kind: 'wallet', address })).toEqual([...begins, ['addReceiver', { type: 'EvmAddress', address, quantity: 40n, token: TETHER }], fee]);
  });

  it('for BNB that arrives as BNB: the contract that unwraps it, and to whom it goes on', async () => {
    const address = `0x${'7b'.repeat(20)}` as Hex;
    (await transferRequestBuilder({ chain, token: wbnb, amount: 40n, to: { kind: 'wallet', address, plain: true }, resources: [await own(wbnb, 100n)()], keyring }))(5n);
    expect(to('buildUnwrapNativeCalls')).toEqual([[{ weth: wbnb.address, amount: 40n, receiver: address }]]);
    expect(to('addReceiver')[0]).toEqual([{ type: 'EvmAddress', address: CALLER, quantity: 40n, token: { ...wbnb, network: 'bsc' } }]);
    const [[parts, rest]] = to('appendGenericCallLeg') as [[unknown, { chain: unknown; calls: unknown[] }]];
    expect([Boolean(parts), rest.chain, rest.calls.length]).toEqual([true, BSC, 2]);
  });

  it('for a trade: both coins, the least that has to come back, the call of the trading house, and how long it is good for', async () => {
    const [house, spender] = [`0x${'1d'.repeat(20)}`, `0x${'2e'.repeat(20)}`];
    const quote = { provider: 'fynd', minBuyAmount: '900', approvalTarget: spender, tx: { to: house, data: '0xabcd', value: '3' } };
    const resources = [await own(usdt, 100n)()];
    // The clock of this phone is two minutes behind.
    const build = await swapRequestBuilder({ chain, sell: usdt, buy: pepe, sellAmount: 40n, quote: quote as never, resources, keyring, now: () => Date.now() + 120_000 });
    build(5n);
    expect(to('buildSwapCalls')).toEqual([[{ tokenA: TETHER.address, tokenB: FROG.address, sellAmount: 40n, minBuyAmount: 900n, txData: '0xabcd', destinationAddress: house, txAmount: 3n, approvalTarget: spender }]]);
    expect(to('SwapResolver')).toEqual([[keyring, BSC]]);
    const [[plan, goodFor]] = to('resolve') as [[Record<string, unknown>, number]];
    expect(plan).toEqual({ senderResources: resources, tokenA: TETHER, tokenB: FROG, swapAmount: 40n, minBuyAmount: 900n, calls: expect.any(Array), fee: 5n });
    expect(goodFor).toBe(180);
    // Without a value the call carries no BNB, and without another contract nobody else may take the coins.
    handed.length = 0;
    await swapRequestBuilder({ chain, sell: usdt, buy: pepe, sellAmount: 40n, quote: { provider: 'bebop', minBuyAmount: '900', tx: { to: house, data: '0xabcd' } } as never, resources, keyring });
    expect(to('buildSwapCalls')).toEqual([[expect.objectContaining({ txAmount: 0n, approvalTarget: undefined })]]);
  });
});
