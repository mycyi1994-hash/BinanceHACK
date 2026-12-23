// What AnomaPay is shown when it is only asked something, and the fee that comes out of it.
import { type AppResource, InsufficientResourcesError, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { beforeAll, describe, expect, it } from 'vitest';
import { fromWire, judge } from '../scripts/walk/judge.js';
import { keyringFromSeed, newSeed, toChainConfig } from '../src/core/account.js';
import { type SwapQuote, toWire } from '../src/core/anomapay.js';
import { SNAPSHOT, cashToken, chainOf, findToken, toUnits } from '../src/core/config.js';
import { TooManyPieces } from '../src/core/pieces.js';
import { type Draft, FeeRose, FeeUnsettled, asQuestion, settleFee, signedBy } from '../src/core/request.js';
import { initSdkNode } from '../src/core/sdk-node.js';
import { swapRequestBuilder } from '../src/core/swap.js';
import { transferRequestBuilder } from '../src/core/transfer.js';

const chain = chainOf(SNAPSHOT);
const usdt = cashToken(chain);

describe('a request that AnomaPay is only asked about', () => {
  beforeAll(() => initSdkNode());
  const line = (p: unknown) => JSON.stringify(p, (_k, v) => (typeof v === 'bigint' ? v.toString() : v));

  it('has everything in it, and nobody could carry it out: the account signs only what is handed over', async () => {
    const keyring = keyringFromSeed(newSeed());
    const own = keyring.authorityKeyPair.privateKey;
    const config = toChainConfig(chain);
    const builder = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const record = builder.client.createTransferResource({ forwarderAddress: config.forwarderAddress, quantity: toUnits('50', 18), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: usdt.address as Hex });
    const resources: AppResource[] = [{ ...record.encode(), chainId: 56, network: 'bsc', erc20TokenAddress: usdt.address as Hex, forwarder: config.forwarderAddress }];
    const quote: SwapQuote = { provider: 'bebop', buyAmount: '100', minBuyAmount: '99', tx: { to: '0x4444444444444444444444444444444444444444', data: '0x123456', value: '0' } };
    const trade = await swapRequestBuilder({ chain, sell: usdt, buy: findToken(chain, 'PEPE')!, sellAmount: toUnits('10', 18), quote, resources, keyring });
    const payment = await transferRequestBuilder({ chain, token: usdt, amount: toUnits('20', 18), to: { kind: 'wallet', address: '0x1111111111111111111111111111111111111111' }, resources, keyring });

    for (const draft of [trade(toUnits('0.05', 18)), payment(toUnits('0.05', 18))]) {
      const asked = asQuestion(draft);
      expect(judge(asked)).toBe('wrong signature');
      const handed = signedBy(own, draft);
      expect(judge(handed)).toBe('passes');
      // Apart from the signature it is the very same request, so the fee and the time asked for are those of the one that is sent.
      const signatures = /"senderAuthorizationSignature":"[^"]+"/g;
      expect(line(asked).match(signatures)).toHaveLength(1);
      expect(line(asked).replace(signatures, '')).toBe(line(handed).replace(signatures, ''));
      expect(line(asked)).toHaveLength(line(handed).length);
      // Nobody can work with yesterday's made-up signature either: it is a new one every time.
      expect(line(asQuestion(draft)).match(signatures)).not.toEqual(line(asked).match(signatures));
      // The same comes out when it is read back from the line, as the stand-in for AnomaPay does.
      expect(judge(fromWire(JSON.parse(line(toWire(asked)))))).toBe('wrong signature');
      expect(judge(fromWire(JSON.parse(line(toWire(handed)))))).toBe('passes');
    }
  });
});

describe('the fee that is paid', () => {
  const build = (fee: bigint) => ({ fee }) as unknown as Draft;
  /** Answers one after another; the last one stays. */
  const server = (...asked: bigint[]) => async () => (asked.length > 1 ? asked.shift()! : asked[0]);

  it('stays below a tenth above the one that was shown, or is asked again', async () => {
    expect((await settleFee(build, server(104n), { shown: 100n })).fee).toBe(100n);
    expect((await settleFee(build, server(109n), { shown: 100n })).fee).toBe(109n);
    await expect(settleFee(build, server(112n), { shown: 100n })).rejects.toMatchObject({ name: 'FeeRose', shown: 100n, asked: 112n });
    // In small steps it does not get past the limit either.
    await expect(settleFee(build, server(108n, 116n), { shown: 100n })).rejects.toBeInstanceOf(FeeRose);
    // Lower is always welcome, and with nothing shown yet there is nothing to hold it against.
    expect((await settleFee(build, server(50n), { shown: 100n })).fee).toBe(50n);
    expect((await settleFee(build, server(400n))).fee).toBe(400n);
  });
  it('is the one of the request that was asked about last', async () => {
    for (const [asked, fee] of [[server(104n), 100n], [server(109n), 109n], [server(50n), 50n]] as const) {
      const seen: Draft[] = [];
      const settled = await settleFee(build, async (draft) => (seen.push(draft), asked()), { shown: 100n });
      expect(settled.draft).toEqual({ fee });
      expect(settled.draft).toBe(seen.at(-1));
    }
  });
  it('says so when it never settles, but is not put off by a few steps', async () => {
    let n = 100n;
    await expect(settleFee(build, async () => (n *= 2n))).rejects.toBeInstanceOf(FeeUnsettled);
    expect((await settleFee(build, server(100n, 110n, 121n, 134n))).fee).toBe(134n);
    // One that jumps to and fro, because the higher fee needs one record more, would never end otherwise.
    let turn = 0;
    expect((await settleFee(build, async () => (turn++ % 2 ? 40n : 50n))).fee).toBe(50n);
  });
  it('is asked again when "all" no longer fits with it', async () => {
    for (const no of [new InsufficientResourcesError(2n, 1n), new TooManyPieces(5n)]) {
      const full = (fee: bigint) => {
        if (fee > 100n) throw no;
        return build(fee);
      };
      await expect(settleFee(full, server(107n), { shown: 100n })).rejects.toMatchObject({ name: 'FeeRose', shown: 100n, asked: 107n });
      // With no fee shown yet there is nothing to ask again: it is simply too much.
      await expect(settleFee(full, server(107n))).rejects.toBe(no);
    }
    const broken = new Error('something else');
    await expect(settleFee((fee) => { if (fee > 100n) throw broken; return build(fee); }, server(107n), { shown: 100n })).rejects.toBe(broken);
  });
});
