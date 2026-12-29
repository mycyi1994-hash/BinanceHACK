// Deposit, withdrawal and transfer requests, built and signed offline with the official toolkit.
import { type AppResource, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { recoverTypedDataAddress, type Hex } from 'viem';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, toChainConfig } from '../src/core/account.js';
import { AnomaPayBackend, AnomaPayIndexer } from '../src/core/anomapay.js';
import { secretIn, seedToWords, spaced, wordsToSeed } from '../src/core/backup.js';
import { PERMIT2 } from '../src/core/chain.js';
import { type TokenInfo, SNAPSHOT, cashToken, chainOf, toUnits, tokenCalled } from '../src/core/config.js';
import { depositRequest } from '../src/core/deposit.js';
import { DexScreenerPrices } from '../src/core/market.js';
import { signedBy } from '../src/core/request.js';
import { type Destination, addressInCode, isDeadEnd, isElsewhere, parseDestination, transferRequestBuilder } from '../src/core/transfer.js';

const chain = chainOf(SNAPSHOT);
const usdt = cashToken(chain);
const b64 = (s: string) => Buffer.from(s, 'base64');

const ownedUsdt = (keyring: ReturnType<typeof keyringFromSeed>, amount: string) => owned(keyring, usdt, amount);
async function owned(keyring: ReturnType<typeof keyringFromSeed>, coin: TokenInfo, amount: string): Promise<AppResource> {
  const cfg = toChainConfig(chain);
  const tb = await TransferBuilder.init(chain.transferLogicVerifyingKey);
  const r = tb.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, 18), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: coin.address as Hex });
  return { ...r.encode(), chainId: 56, network: 'bsc', erc20TokenAddress: coin.address as Hex, forwarder: cfg.forwarderAddress };
}

describe('backup words', () => {
  it('finds the words again when they have run together, if there is only one way to do so', () => {
    let certain = 0;
    for (let i = 0; i < 40; i++) {
      const words = seedToWords(newSeed());
      const list = words.split(' ');
      for (const text of [list.join(''), list.join('').toUpperCase(), `${list.slice(0, 12).join(' ')}\n${list.slice(12).join('')}`, list.map((w, n) => (n % 2 ? `${w}, ` : w)).join('')]) {
        const found = spaced(text);
        // Now and then two ways of cutting it both pass the check. Then nothing is claimed.
        if (found !== undefined) expect(found).toBe(words);
        certain += Number(found !== undefined);
      }
      expect(spaced(words)).toBeUndefined();
      expect(spaced(`${list.slice(0, 23).join('')}x`)).toBeUndefined();
      expect(secretIn(`this is it: ${list.join('')}`)).toBe('words');
      expect(secretIn(list.slice(0, 9).join(''))).toBe('words');
    }
    expect(certain).toBeGreaterThan(120);
    // "Can alone" is "canal one" as well, and both are right by the last letters. (Of an account that nobody has.)
    const either = 'ignore panther can alone focus detail soul forward reveal prison around swap detail case enlist bicycle other casual brain inform gauge else science release';
    expect([either, either.replace('can alone', 'canal one')].map((words) => wordsToSeed(words)?.length)).toEqual([32, 32]);
    expect([spaced(either.replaceAll(' ', '')), secretIn(either.replaceAll(' ', ''))]).toEqual([undefined, 'words']);
    // Long, and no secret: neither a word that nobody knows nor an endless row of the same letters holds anything up.
    for (const text of ['a'.repeat(190), 'pneumonoultramicroscopicsilicovolcanoconiosis', 'act'.repeat(60), 'actor'.repeat(30)]) {
      const at = performance.now();
      expect(spaced(text), text).toBeUndefined();
      expect(performance.now() - at, text).toBeLessThan(1500);
    }
    expect(secretIn('Donaudampfschifffahrtsgesellschaftskapitaen')).toBeUndefined();
  });

  it('turns the seed into 24 words and back, and rejects wrong words', () => {
    const seed = newSeed();
    const words = seedToWords(seed);
    expect(words.split(' ')).toHaveLength(24);
    expect(Buffer.from(wordsToSeed(words)!).equals(Buffer.from(seed))).toBe(true);
    expect(Buffer.from(wordsToSeed(`  ${words.toUpperCase().replace(/ /g, '\n')} `)!).equals(Buffer.from(seed))).toBe(true);
    expect(wordsToSeed(words.split(' ').slice(0, 23).join(' '))).toBeNull();
    // Of words chosen at random one set in 256 fits all the same, so these are always the same ones.
    const swapped = seedToWords(Uint8Array.from({ length: 32 }, (_, i) => i)).split(' ');
    expect(wordsToSeed(swapped.join(' '))).not.toBeNull();
    swapped[3] = 'zoo';
    expect(wordsToSeed(swapped.join(' '))).toBeNull();
  });
});

describe('deposit: from the ordinary address into the hidden account', () => {
  beforeAll(() => initSdkNode());

  it('signs one Permit2 message with the deposit address, bound to this token, amount, spender and deposit', async () => {
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    const from = depositAccountFromSeed(seed);
    const amount = toUnits('3', 18);
    const now = Date.UTC(2026, 11, 22) + 999;
    const { parameters: p, permit, signature } = await depositRequest({ chain, token: usdt, amount, keyring, from, now });

    expect(p.resources.map((r) => ('consumed' in r ? 'consumed' : 'created'))).toEqual(['consumed', 'created']);
    const consumed = (p.resources[0] as { consumed: { resource: { quantity: bigint; isEphemeral: boolean }; witnessData: any } }).consumed;
    const created = (p.resources[1] as { created: { resource: { quantity: bigint; isEphemeral: boolean }; witnessData: any } }).created;
    expect(BigInt(consumed.resource.quantity)).toBe(amount);
    expect(BigInt(created.resource.quantity)).toBe(amount);
    expect(created.resource.isEphemeral).toBe(false);

    const wrap = consumed.witnessData.TokenTransferEphemeralWrap;
    expect(wrap.senderWalletAddress).toBe(from.address);
    expect(wrap.tokenContractAddress).toBe(usdt.address);
    // Good for half an hour, counted in whole seconds: never a moment longer.
    expect(wrap.permit2Data.deadline).toBe(Date.UTC(2026, 11, 22) / 1000 + 1800);
    expect(permit.message.deadline).toBe(BigInt(wrap.permit2Data.deadline));
    expect(permit.message.nonce).toBe(BigInt(`0x${b64(wrap.permit2Data.nonce).toString('hex')}`));
    expect(b64(wrap.permit2Data.nonce)).toHaveLength(32);
    // The request carries the very signature that was made, and its signer is the deposit address.
    expect(`0x${b64(wrap.permit2Data.signature).toString('hex')}`).toBe(signature);
    expect(await recoverTypedDataAddress({ ...permit, signature })).toBe(from.address);
    // What was signed: Permit2 on BNB Chain, this token and amount, pulled only by AnomaPay's forwarder.
    expect(permit.domain).toEqual({ name: 'Permit2', chainId: 56, verifyingContract: PERMIT2 });
    expect(permit.message.permitted).toEqual({ token: usdt.address, amount });
    expect(permit.message.spender).toBe(chain.forwarderAddress);
    expect(permit.message.witness.actionTreeRoot).toMatch(/^0x[0-9a-f]{64}$/i);
    // The hidden account that receives it is this keyring's.
    expect(b64(created.witnessData.TokenTransferPersistent.receiverEncryptionPublicKey).toString()).toContain(Buffer.from(keyring.encryptionKeyPair.publicKey).toString('hex').toUpperCase());
  });

  it('binds each signature to its own deposit: another amount or account gives another root', async () => {
    const seed = newSeed();
    const from = depositAccountFromSeed(seed);
    const a = await depositRequest({ chain, token: usdt, amount: toUnits('3', 18), keyring: keyringFromSeed(seed), from });
    const b = await depositRequest({ chain, token: usdt, amount: toUnits('4', 18), keyring: keyringFromSeed(seed), from });
    const c = await depositRequest({ chain, token: usdt, amount: toUnits('3', 18), keyring: keyringFromSeed(newSeed()), from });
    const roots = [a, b, c].map((x) => x.permit.message.witness.actionTreeRoot);
    expect(new Set(roots).size).toBe(3);
    expect(new Set([a, b, c].map((x) => x.permit.message.nonce)).size).toBe(3);
  });
});

describe('sending out of the hidden account', () => {
  beforeAll(() => initSdkNode());

  it('tells an AnomaPay address from a wallet address from nonsense', () => {
    const pay = payAddressOf(keyringFromSeed(newSeed()));
    expect(parseDestination(pay)).toEqual({ kind: 'anomapay', payAddress: pay });
    expect(parseDestination(' 0x55d398326f99059fF775485246999027B3197955 ')).toMatchObject({ kind: 'wallet' });
    // Out of a mail that broke it in two, or as this app itself shows it.
    for (const way of ['0x55d398326f99059fF775\n485246999027B3197955', '0x55d3 9832 6f99 059f F775 4852 4699 9027 B319 7955', '\u200b0x55d398326f99059fF775485246999027B3197955\u2060']) expect(parseDestination(way), way).toEqual({ kind: 'wallet', address: '0x55d398326f99059fF775485246999027B3197955' });
    expect(parseDestination(`${pay.slice(0, 90)}\r\n${pay.slice(90)}`)).toEqual({ kind: 'anomapay', payAddress: pay });
    // Two of them, or one with a wrong letter in it, are still none.
    expect(parseDestination('0x55d398326f99059fF775485246999027B3197955 0x55d398326f99059fF775485246999027B3197955')).toBeNull();
    expect(parseDestination('0x55d398326f99059ff775 485246999027B3197955')).toBeNull();
    expect(parseDestination('0x55d3')).toBeNull();
    expect(parseDestination(pay.slice(0, -2))).toBeNull();
    expect(parseDestination('hello')).toBeNull();
  });

  it('finds the address in a QR code, however the wallet of the other person writes it', () => {
    const [to, coin] = ['0x1111111111111111111111111111111111111111', usdt.address];
    for (const code of [to, ` ${to}\n`, ` ethereum:${to}@56\n`, `ethereum:${to}`, `ethereum:pay-${to}`, `ethereum:${to}@56`, `ethereum:${to}@0x38`, `ETHEREUM:${to}@56?value=1e18`, `ethereum:${coin}@56/transfer?address=${to}&uint256=5e18`, `ethereum:${coin}/transfer?uint256=1&address=${to}`]) {
      expect(addressInCode(code, 56), code).toBe(to);
    }
    const pay = payAddressOf(keyringFromSeed(newSeed()));
    expect(addressInCode(pay, 56)).toBe(pay);
  });

  it('takes no address out of a code that means something else: another chain, another call, another thing', () => {
    const [to, coin] = ['0x1111111111111111111111111111111111111111', usdt.address];
    for (const code of [`ethereum:${to}@1`, `ethereum:${to}@bnb`, `ethereum:${coin}@1/transfer?address=${to}`, `ethereum:${coin}@56/approve?address=${to}&uint256=1`, `ethereum:${coin}@56/transfer?uint256=1`, `https://example.org/?a=${to}`, 'bitcoin:bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq', '']) {
      expect([addressInCode(code, 56), parseDestination(addressInCode(code, 56))], code).toEqual([code, null]);
    }
  });

  it('tells an address of another network from what is no address at all', () => {
    const to = '0x1111111111111111111111111111111111111111';
    const [tron, bitcoin, solana, ton] = ['TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t', 'bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq', 'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v', 'EQCxE6mUtQJKFnGfaROTKOt1lZbDiiX1kCixRv7Nw2Id_sDs'];
    for (const there of [tron, ` ${tron}\n`, bitcoin, bitcoin.toUpperCase(), solana, ton, `bitcoin:${bitcoin}?amount=1`, `tron:${tron}`, `solana:${solana}`, `ethereum:${to}@1`, `ethereum:${to}@bnb`, `ethereum:${to}@1/transfer?address=${to}`]) expect(isElsewhere(there, 56), there).toBe(true);
    const pay = payAddressOf(keyringFromSeed(newSeed()));
    for (const other of ['', 'hello', 'T', to, to.slice(0, -1), `${to}1`, `ethereum:${to}@56/approve?address=${to}`, `ethereum:${to}`, pay, pay.slice(0, 60), `https://bscscan.com/address/${to}`, `wc:${'7f6e504bfad60b485450578e05678ed3'}@2?relay-protocol=irn`]) expect(isElsewhere(other, 56), other).toBe(false);
  });

  it('knows the addresses that never give money back', () => {
    for (const lost of ['0x0000000000000000000000000000000000000000', '0x000000000000000000000000000000000000dEaD', PERMIT2, usdt.address, usdt.address.toLowerCase(), chain.forwarderAddress, chain.genericCallForwarderAddress, chain.protocolAdapterAddress]) {
      expect(isDeadEnd(lost, chain), lost).toBe(true);
    }
    expect(isDeadEnd('0x1111111111111111111111111111111111111111', chain)).toBe(false);
    // The contracts of this version stay dead ends when AnomaPay has moved on to others. Those of another chain are ordinary addresses here.
    const moved = { ...chain, forwarderAddress: '0x2222222222222222222222222222222222222222', tokens: [] };
    expect([chain.forwarderAddress, usdt.address, moved.forwarderAddress].map((x) => isDeadEnd(x, moved))).toEqual([true, true, true]);
    expect(isDeadEnd(chain.forwarderAddress, { ...moved, chainId: 1 })).toBe(false);
  });

  it('builds a withdrawal of 20 USDT to a wallet: 20 leaves, the fee is paid, the rest comes back', async () => {
    const keyring = keyringFromSeed(newSeed());
    const to = '0x1111111111111111111111111111111111111111' as Hex;
    const build = await transferRequestBuilder({ chain, token: usdt, amount: toUnits('20', 18), to: { kind: 'wallet', address: to }, resources: [await ownedUsdt(keyring, '50')], keyring });
    const p = signedBy(keyring.authorityKeyPair.privateKey, build(toUnits('0.05', 18)));
    const created = p.resources.flatMap((r) => ('created' in r ? [r.created] : []));
    expect(created.map((c) => BigInt(c.resource.quantity)).sort()).toEqual([toUnits('0.05', 18), toUnits('20', 18), toUnits('29.95', 18)].sort());
    const out = created.find((c) => 'TokenTransferEphemeralUnwrap' in (c.witnessData as object))!;
    expect((out.witnessData as any).TokenTransferEphemeralUnwrap.receiverWalletAddress.toLowerCase()).toBe(to);
    const consumed = p.resources.flatMap((r) => ('consumed' in r ? [r.consumed] : []));
    expect((consumed[0].witnessData as any).TokenTransferPersistent.senderAuthorizationSignature).toHaveLength(88);
  });

  it('pays out BNB as BNB: what is wrapped goes to the contract that trades, which unwraps it and sends on exactly that much', async () => {
    const keyring = keyringFromSeed(newSeed());
    const to = '0x1111111111111111111111111111111111111111' as Hex;
    const wbnb = tokenCalled(chain, 'WBNB')!;
    const amount = toUnits('0.2', 18);
    const parts = async (token: TokenInfo, way: Destination) => {
      const build = await transferRequestBuilder({ chain, token, amount, to: way, resources: [await owned(keyring, token, '0.5')], keyring });
      const { resources } = signedBy(keyring.authorityKeyPair.privateKey, build(toUnits('0.0001', 18)));
      const leaves = resources.flatMap((r) => ('created' in r && 'TokenTransferEphemeralUnwrap' in (r.created.witnessData as object) ? [r.created] : []));
      const calls = resources.flatMap((r) => ('consumed' in r && 'GenericCallEphemeral' in (r.consumed.witnessData as object) ? [(r.consumed.witnessData as any).GenericCallEphemeral.calls] : []));
      return { n: resources.length, last: 'consumed' in resources.at(-1)!, leaves: leaves.map((c) => [(c.witnessData as any).TokenTransferEphemeralUnwrap.receiverWalletAddress.toLowerCase(), BigInt(c.resource.quantity)]), calls };
    };
    const plain = await parts(wbnb, { kind: 'wallet', address: to, plain: true });
    expect(plain.leaves).toEqual([[chain.genericCallForwarderAddress.toLowerCase(), amount]]);
    // First it lies there, and then it is unwrapped.
    expect([plain.n, plain.last, plain.calls.length]).toEqual([5, true, 1]);
    const [unwrapping, payment] = plain.calls[0];
    const data = Buffer.from(unwrapping.data, 'base64').toString('hex');
    expect([unwrapping.to.toLowerCase(), BigInt(unwrapping.value), data]).toEqual([wbnb.address.toLowerCase(), 0n, `2e1a7d4d${amount.toString(16).padStart(64, '0')}`]);
    expect([payment.to, BigInt(payment.value), payment.data]).toEqual([to, amount, '']);
    // On wish it goes out as what it is. And nothing else can be unwrapped, whatever is asked.
    expect(await parts(wbnb, { kind: 'wallet', address: to })).toEqual({ n: 4, last: false, leaves: [[to, amount]], calls: [] });
    expect(await parts(usdt, { kind: 'wallet', address: to, plain: true })).toEqual({ n: 4, last: false, leaves: [[to, amount]], calls: [] });
  });

  it('builds a hidden transfer to another AnomaPay address', async () => {
    const keyring = keyringFromSeed(newSeed());
    const friend = keyringFromSeed(newSeed());
    const build = await transferRequestBuilder({ chain, token: usdt, amount: toUnits('5', 18), to: { kind: 'anomapay', payAddress: payAddressOf(friend) }, resources: [await ownedUsdt(keyring, '8')], keyring });
    const p = signedBy(keyring.authorityKeyPair.privateKey, build(0n));
    const created = p.resources.flatMap((r) => ('created' in r ? [r.created] : []));
    expect(created.every((c) => 'TokenTransferPersistent' in (c.witnessData as object))).toBe(true);
    const toFriend = created.find((c) => b64((c.witnessData as any).TokenTransferPersistent.receiverEncryptionPublicKey).toString().includes(Buffer.from(friend.encryptionKeyPair.publicKey).toString('hex').toUpperCase()))!;
    expect(BigInt(toFriend.resource.quantity)).toBe(toUnits('5', 18));
  });

  it('refuses to build when the hidden balance cannot cover amount plus fee', async () => {
    const keyring = keyringFromSeed(newSeed());
    const build = await transferRequestBuilder({ chain, token: usdt, amount: toUnits('50', 18), to: { kind: 'wallet', address: '0x1111111111111111111111111111111111111111' }, resources: [await ownedUsdt(keyring, '50')], keyring });
    expect(() => build(0n)).not.toThrow();
    expect(() => build(toUnits('0.05', 18))).toThrow();
  });
});

describe('calling the network from a web page', () => {
  it('never calls fetch as a method of another object: a browser refuses that ("Illegal invocation")', async () => {
    const calledOn: unknown[] = [];
    const real = globalThis.fetch;
    vi.stubGlobal('fetch', function (this: unknown) {
      calledOn.push(this);
      return Promise.resolve(new Response('[]'));
    });
    try {
      await new DexScreenerPrices(chain).prices(['PEPE']);
      await new AnomaPayBackend().settings();
      await new AnomaPayIndexer().syncStatus('0x00');
    } finally {
      vi.stubGlobal('fetch', real);
    }
    expect(calledOn).toHaveLength(4);
    for (const self of calledOn) expect(self === undefined || self === globalThis).toBe(true);
  });
});

describe('live prices (DexScreener format)', () => {
  it('takes the deepest pool, caches briefly, and drops prices that got old', async () => {
    let now = 1_000_000;
    const asked: string[] = [];
    const pepe = chain.tokens.find((t) => t.symbol === 'PEPE')!.address;
    const fake = (async (url: string) => {
      asked.push(url);
      if (!url.includes(pepe)) return new Response('[]');
      return new Response(JSON.stringify([
        { baseToken: { address: pepe.toUpperCase().replace('0X', '0x') }, priceUsd: '0.0000039', liquidity: { usd: 240000 } },
        { baseToken: { address: pepe }, priceUsd: '0.0000099', liquidity: { usd: 900 } },
        { baseToken: { address: '0x0000000000000000000000000000000000000001' }, priceUsd: '5', liquidity: { usd: 9e9 } },
      ]));
    }) as unknown as typeof fetch;
    // Everybody together asks for them once in twenty seconds.
    const src = new DexScreenerPrices(chain, fake, undefined, () => now);
    expect(await Promise.all([src.prices(['PEPE']), src.prices(['PEPE'])])).toEqual([{ PEPE: 0.0000039 }, { PEPE: 0.0000039 }]);
    expect(await src.prices(['PEPE'])).toEqual({ PEPE: 0.0000039 });
    // The list has more tokens than one call takes.
    expect(asked).toHaveLength(2);
    now += 19_000;
    await src.prices(['PEPE']);
    expect(asked).toHaveLength(2);
    now += 2_000;
    await src.prices(['PEPE']);
    expect(asked).toHaveLength(4);
    const down = new DexScreenerPrices(chain, (async () => new Response('', { status: 500 })) as unknown as typeof fetch, 20_000, () => now);
    expect(await down.prices(['PEPE'])).toEqual({});
  });

  it('does not believe a list in which nearly everything has jumped at once, however often it is read', async () => {
    let [now, times, many] = [1_000_000, 1, 100];
    const pairOf = (address: string) => {
      const i = chain.tokens.findIndex((t) => t.address === address);
      return { baseToken: { address }, priceUsd: String((i + 1) * (i < many ? times : 1)), liquidity: { usd: 1e6 } };
    };
    const src = new DexScreenerPrices(chain, (async (url: string) => new Response(JSON.stringify(url.split('/').at(-1)!.split(',').map(pairOf)))) as unknown as typeof fetch, 20_000, () => now);
    const names = chain.tokens.slice(0, 3).map((t) => t.symbol);
    const read = async () => ((now += 30_000), Object.values(await src.prices(names)));
    expect(await read()).toEqual([1, 2, 3]);
    times = 10;
    for (let i = 0; i < 10; i++) await read();
    // The last good prices are shown for five minutes, then none, and whoever runs the bot hears of it.
    expect([await read(), await read(), src.troubledSince]).toEqual([[], [], 1_060_000]);
    times = 1.1;
    expect((await read()).map((x) => x.toFixed(1))).toEqual(['1.1', '2.2', '3.3']);
    expect(src.troubledSince).toBeUndefined();
    // Where only a part of them has moved, each has to be read twice and no more.
    [times, many] = [10, 5];
    expect((await read())[0]).toBeCloseTo(1.1, 9);
    expect(await read()).toEqual([10, 20, 30]);
    // What it says for six hours is how things are by now: the bot may have been cut off for so long.
    [times, many] = [100, 100];
    for (let i = 0; i < 6 * 120 - 5; i++) await read();
    expect(src.troubledSince).toBeDefined();
    for (let i = 0; i < 10; i++) await read();
    expect(await read()).toEqual([100, 200, 300]);
  });

  it('leads to the chart of the pool that the price came from, and nowhere else', async () => {
    const pepe = chain.tokens.find((t) => t.symbol === 'PEPE')!.address;
    const [deep, odd] = [`0x${'Ab'.repeat(20)}`, 'https://somewhere.example/'];
    const pair = (pairAddress: unknown, usd: number) => ({ baseToken: { address: pepe }, priceUsd: '0.000004', liquidity: { usd }, pairAddress });
    const chartWith = async (...pairs: object[]) => {
      const src = new DexScreenerPrices(chain, (async (url: string) => new Response(url.includes(pepe) ? JSON.stringify(pairs) : '[]')) as unknown as typeof fetch);
      return [(await src.market(['PEPE'])).PEPE.chart, src.chartOf('PEPE')];
    };
    const page = `https://dexscreener.com/bsc/0x${'ab'.repeat(20)}`;
    expect(await chartWith(pair(`0x${'1'.repeat(40)}`, 5), pair(deep, 500))).toEqual([page, page]);
    for (const no of [odd, undefined, 7, `${deep}?elsewhere`]) expect(await chartWith(pair(no, 500)), String(no)).toEqual([undefined, undefined]);
  });

  it('reads anew after the clock was set back, or the prices of now would stand there for hours', async () => {
    let now = 100 * 3600_000;
    let price = 4;
    const pepe = chain.tokens.find((t) => t.symbol === 'PEPE')!.address;
    let answers = true;
    const src = new DexScreenerPrices(chain, (async () => (answers ? new Response(JSON.stringify([{ baseToken: { address: pepe }, priceUsd: String(price), liquidity: { usd: 1e6 } }])) : new Response('', { status: 500 }))) as unknown as typeof fetch, 20_000, () => now);
    expect(await src.prices(['PEPE'])).toEqual({ PEPE: 4 });
    now -= 3 * 3600_000;
    // What was read by the wrong clock is nothing to compare with either: this price counts at once.
    price = 40;
    expect(await src.prices(['PEPE'])).toEqual({ PEPE: 40 });
    now -= 3 * 3600_000;
    answers = false;
    expect(await src.prices(['PEPE'])).toEqual({});
  });

  it('lets a price that jumped wait for a second reading, so one mixed-up pool raises no alarm', async () => {
    let now = 1_000_000;
    let price = 4;
    const pepe = chain.tokens.find((t) => t.symbol === 'PEPE')!.address;
    const src = new DexScreenerPrices(chain, (async () => new Response(JSON.stringify([{ baseToken: { address: pepe }, priceUsd: String(price), liquidity: { usd: 1e6 } }]))) as unknown as typeof fetch, 20_000, () => now);
    const read = async (is: number, after = 30_000) => {
      now += after;
      price = is;
      return (await src.prices(['PEPE'])).PEPE;
    };
    expect(await read(4)).toBe(4);
    // Once wrong, then right again.
    expect(await read(1.9)).toBe(4);
    expect(await read(4.1)).toBe(4.1);
    // Wrong twice in different ways is still not a price.
    expect(await read(1.9)).toBe(4.1);
    expect(await read(9)).toBe(4.1);
    // A real fall: the second reading says the same.
    expect(await read(2.1)).toBe(4.1);
    expect(await read(2)).toBe(2);
    // An ordinary fall counts at once, and after a long silence there is nothing to compare with.
    expect(await read(1.5)).toBe(1.5);
    expect(await read(30, 6 * 60_000)).toBe(30);
  });

  describe('that looks impossible', () => {
    const [nvidia, micron, eth, pepe] = ['NVDAB', 'MUB', 'ETH', 'PEPE'].map((s) => chain.tokens.find((t) => t.symbol === s)!);
    type P = [dexId: string | undefined, price: number, day?: number, usd?: number];
    const pools = (token: TokenInfo, list: P[]) => list.map(([dexId, price, day, usd = 1e5], i) => ({ dexId, pairAddress: `0x${String(i + 1).repeat(40)}`, baseToken: { address: token.address }, priceUsd: String(price), priceChange: { h1: day, h24: day }, liquidity: { usd } }));
    /** `named`: the one pool that the list has for each coin. `all`: what the source says when it is asked for one coin alone. */
    const world = (named: Array<[TokenInfo, P]>, all: Array<[TokenInfo, P[]]> | 'silent' = []) => {
      const w = { named, all, now: 1_000_000, closer: [] as string[] };
      const src = new DexScreenerPrices(chain, (async (url: string) => {
        const [, kind, last] = /\/(tokens|token-pairs)\/v1\/bsc\/(.+)$/.exec(url)!;
        if (kind === 'tokens') return new Response(JSON.stringify(w.named.filter(([t]) => last!.includes(t.address)).flatMap(([t, p]) => pools(t, [p]))));
        w.closer.push(chain.tokens.find((t) => t.address === last)!.symbol);
        if (w.all === 'silent') return new Response('', { status: 429 });
        return new Response(JSON.stringify(w.all.filter(([t]) => t.address === last).flatMap(([t, p]) => pools(t, p))));
      }) as unknown as typeof fetch, 20_000, () => w.now);
      const read = async (after = 30_000) => {
        w.now += after;
        return src.market(chain.tokens.map((t) => t.symbol));
      };
      return { w, src, read };
    };

    it('is looked at more closely, and the pools of the large exchanges say how it is', async () => {
      // As it stood there on December 28, 2026: the list names a pool that says 3,056 dollars, and everywhere else it is 140.
      const { w, read } = world([[nvidia!, ['metric', 3055.98, 2049, 1.5e6]], [pepe!, ['pancakeswap', 0.0000037, -1.4]]], [[nvidia!, [['metric', 3055.98, 2049, 1.5e6], ['pancakeswap', 140.48, -1.2, 8e5], ['uniswap', 140.19, -1.1, 2e5]]]]);
      const { NVDAB, PEPE } = await read();
      expect([NVDAB!.price, NVDAB!.day, NVDAB!.chart, PEPE!.price]).toEqual([140.48, -1.2, `https://dexscreener.com/bsc/0x${'2'.repeat(40)}`, 0.0000037]);
      // Only that one coin is asked for, and once a minute is enough.
      await read();
      expect(w.closer).toEqual(['NVDAB']);
      await read(40_000);
      expect(w.closer).toEqual(['NVDAB', 'NVDAB']);
    });

    it('is wrong for hours at times, and all the while the right one stands there', async () => {
      // As it came on December 28, 2026, when the list was read once a minute for four hours: for eight minutes, and for more than two and a half hours.
      const came: Array<[symbol: string, before: number, wrong: P, right: P, minutes: number]> = [
        ['CRCLB', 46.31, ['metric', 118.15, 144, 1.9e5], ['pancakeswap', 46.34, -4.02], 8],
        ['MUB', 737.2, ['metric', 373.41, -50.9, 1.2e5], ['pancakeswap', 737.14, -2.93], 158],
      ];
      for (const [symbol, before, wrong, right, minutes] of came) {
        const token = chain.tokens.find((t) => t.symbol === symbol)!;
        const { w, read } = world([[token, ['pancakeswap', before, right[2]]]], [[token, [wrong, right]]]);
        expect((await read())[symbol]!.price).toBe(before);
        w.named = [[token, wrong]];
        for (let i = 0; i < minutes; i++) expect((await read(60_000))[symbol]).toMatchObject({ price: right[1], day: right[2] });
      }
    });

    it('is no price at all while the source does not say more, or its pools contradict each other', async () => {
      const wrong: P = ['metric', 236.09, -68.8];
      expect(await world([[micron!, wrong]], 'silent').read()).toEqual({});
      expect(await world([[micron!, wrong]], [[micron!, [wrong]]]).read()).toEqual({});
      expect(await world([[micron!, wrong]], [[micron!, [['pancakeswap', 745, -1, 1e4], ['uniswap', 400, -45, 1e4], ['uniswap', 1200, 60, 1e4], wrong]]]).read()).toEqual({});
      // What lies in a pool with next to nothing in it says nothing, for good or ill.
      const thin = world([[micron!, wrong]], [[micron!, [wrong, ['pancakeswap', 236, -68, 900]]]]);
      expect(await thin.read()).toEqual({});
      // Two pools of small exchanges that say the same are believed, where there are no others.
      expect((await world([[micron!, wrong]], [[micron!, [['metric', 745, -1], ['elsewhere', 750, -1, 1e4]]]]).read()).MUB!.price).toBe(745);
      // Two of one and the same small exchange are not: both may be wrong for the same reason.
      expect(await world([[micron!, wrong]], [[micron!, [wrong, ['metric', 235, -68]]]]).read()).toEqual({});
      // One pool of a large exchange is enough against those of the others.
      expect((await world([[micron!, wrong]], [[micron!, [wrong, ['metric', 235, -68], ['pancakeswap', 745, -1, 2e4]]]]).read()).MUB!.price).toBe(745);
    });

    it('is not taken from a forgotten pool of a large exchange, where next to all of the money lies elsewhere', async () => {
      const [right, forgotten]: P[] = [['elsewhere', 100, 1, 5e5], ['pancakeswap', 300, 1, 6e3]] as [P, P];
      // One against one, and one of them is wrong. Nobody can say which, however often that is read. What was known before stays for five minutes.
      const two = world([[micron!, ['pancakeswap', 101, 1, 9e5]]], [[micron!, [right, forgotten]]]);
      expect((await two.read()).MUB!.price).toBe(101);
      two.w.named = [[micron!, right]];
      for (let i = 0; i < 9; i++) expect((await two.read()).MUB!.price).toBe(101);
      for (let i = 0; i < 3; i++) await two.read();
      expect(await two.read()).toEqual({});
      // A second one on another exchange says so, too. But another pool of the same exchange does not count.
      const more = async (dexId: string) => (await world([[micron!, right]], [[micron!, [right, [dexId, 102, 1, 3e5], forgotten]]]).read()).MUB?.price;
      expect([await more('biswap'), await more('elsewhere')]).toEqual([100, undefined]);
      // Up to ten times as much is nothing unusual: on December 29, 2026 there was six times as much for this share, and it was wrong.
      expect((await world([[micron!, ['metric', 485.6, -34, 1.46e5]]], [[micron!, [['metric', 485.6, -34, 1.46e5], ['pancakeswap', 748.1, 1, 2.5e4]]]]).read()).MUB!.price).toBe(748.1);
    });

    it('is the one on which most of the money agrees, not that of the deepest pool nor of a small forgotten one', async () => {
      const up: P = ['pancakeswap', 0.0000052, 41, 8e5];
      // It rose, and in two small pools nobody has traded since. These two agree with each other, and still they do not count.
      const forgotten: P[] = [['pancakeswap', 0.0000037, 0, 6e3], ['uniswap', 0.0000038, 0, 7e3]];
      expect((await world([[pepe!, up]], [[pepe!, [up, ...forgotten]]]).read()).PEPE).toMatchObject({ price: 0.0000052, day: 41 });
      // The deepest one is wrong, and the others hold more than it does.
      const others: P[] = [['pancakeswap', 0.0000037, -1, 6e5], ['uniswap', 0.0000038, -1, 3e5]];
      expect((await world([[pepe!, up]], [[pepe!, [up, ...others]]]).read()).PEPE!.price).toBe(0.0000038);
    });

    it('counts at once when it is true: another pool says the same', async () => {
      const { w, read } = world([[pepe!, ['pancakeswap', 4, 1]]], [[pepe!, [['pancakeswap', 1.9, -52, 2e5], ['uniswap', 1.85, -53]]]]);
      expect((await read()).PEPE!.price).toBe(4);
      expect(w.closer).toEqual([]);
      w.named = [[pepe!, ['pancakeswap', 1.9, -52]]];
      const { PEPE } = await read();
      expect([PEPE!.price, PEPE!.day]).toEqual([1.9, -52]);
      // A coin of which nobody knows what it cost a day ago: that it jumped is seen from the last reading alone.
      w.named = [[pepe!, ['pancakeswap', 3.2]]];
      w.all = [[pepe!, [['pancakeswap', 3.2], ['uniswap', 3.3]]]];
      expect((await read(61_000)).PEPE!.price).toBe(3.2);
    });

    it('is taken from a large exchange when nobody answers, but only when it is read twice', async () => {
      const { w, read } = world([[eth!, ['pancakeswap', 1540, -3]]], 'silent');
      await read();
      w.named = [[eth!, ['pancakeswap', 511.51, -67]]];
      expect((await read()).ETH!.price).toBe(1540);
      expect((await read()).ETH!.price).toBe(511.51);
      // Of a pool of another exchange it is not taken, however often it is read. After five minutes there is no price.
      w.named = [[eth!, ['metric', 1540, -3]]];
      for (let i = 0; i < 9; i++) expect((await read()).ETH!.price).toBe(511.51);
      for (let i = 0; i < 3; i++) await read();
      expect(await read()).toEqual({});
    });

    it('never costs a question for the dollar that everything is paid in', async () => {
      const usdt = chain.tokens.find((t) => t.symbol === 'USDT')!;
      const { w, read } = world([[usdt, ['0xcb010ed373523942706F730b89792aA1C1597b20', 0.999, -40]]]);
      expect((await read()).USDT!.price).toBe(0.999);
      expect(w.closer).toEqual([]);
    });
  });

  /** A price list of which the test says what it holds, and a clock of the test's own. */
  const listed = (list: unknown | (() => unknown)) => {
    const world = { list, now: 1_000_000, asked: 0 };
    const src = new DexScreenerPrices(chain, (async (url: string) => {
      world.asked++;
      const answer = typeof world.list === 'function' ? world.list(url) : world.list;
      return answer instanceof Response ? answer : new Response(JSON.stringify(answer));
    }) as unknown as typeof fetch, 20_000, () => world.now);
    return { world, src };
  };
  const pool = (symbol: string, priceUsd: unknown, more: object = {}) => ({ baseToken: { address: chain.tokens.find((t) => t.symbol === symbol)!.address }, priceUsd, liquidity: { usd: 1e6 }, ...more });

  it('takes a list without a single price for no answer, asks again soon, and knows since when that is so', async () => {
    const none = [null, {}, 'x', 5, [], [null], [{}], [{ baseToken: null, priceUsd: '5' }], [{ priceUsd: '5' }], ...['soon', '-4', 0, null, 1e999, '1e999', undefined].map((x) => [pool('PEPE', x)])];
    for (const list of none) {
      const { world, src } = listed(list);
      expect(await src.prices(['PEPE']), JSON.stringify(list)).toEqual({});
      expect(src.troubledSince, JSON.stringify(list)).toBe(1_000_000);
      world.now += 1000;
      await src.prices(['PEPE']);
      expect([world.asked, src.troubledSince], JSON.stringify(list)).toEqual([4, 1_000_000]);
    }
    const { world, src } = listed([pool('PEPE', '4')]);
    await src.prices(['PEPE']);
    expect(src.troubledSince).toBeUndefined();
    // One half of the list does not come: the other half counts, and that is said, too.
    world.now += 30_000;
    world.list = (url: string) => (url.includes(pool('PEPE', 1).baseToken.address) ? [pool('PEPE', '5')] : new Response('', { status: 500 }));
    expect(await src.prices(['PEPE'])).toEqual({ PEPE: 5 });
    expect(src.troubledSince).toBe(1_030_000);
    // A broken answer costs nobody the price of a moment ago.
    world.now += 30_000;
    world.list = {};
    expect(await src.prices(['PEPE'])).toEqual({ PEPE: 5 });
    expect(src.troubledSince).toBe(1_030_000);
    world.now += 30_000;
    world.list = [pool('PEPE', '5')];
    await src.prices(['PEPE']);
    expect(src.troubledSince).toBeUndefined();
  });

  it('lets one odd entry of the list cost nobody else their price', async () => {
    const odd = [null, 'x', { baseToken: 5 }, { baseToken: { address: null }, priceUsd: '1' }, { ...pool('PEPE', '9'), liquidity: null }, { ...pool('PEPE', '9'), liquidity: { usd: 'much' } }];
    const { src } = listed([...odd, pool('PEPE', '4', { priceChange: { h1: null, h24: 'up' } }), pool('TSLAB', '400', { priceChange: { h1: 0.4, h24: -2.5 } }), ...odd]);
    expect(await src.market(['PEPE', 'TSLAB'])).toEqual({ PEPE: { price: 4, day: undefined, hour: undefined }, TSLAB: { price: 400, day: -2.5, hour: 0.4 } });
    // Longer than any number there is.
    const endless = new Response(JSON.stringify([pool('PEPE', '4', { priceChange: { h1: 'x', h24: 1 } })]).replace('"x"', '-1e999').replace('"h24":1', '"h24":1e999'));
    expect(await listed(() => endless.clone()).src.market(['PEPE'])).toEqual({ PEPE: { price: 4, day: undefined, hour: undefined } });
    // A pool whose depth nobody knows is better than none.
    expect(await listed([{ ...pool('PEPE', '9'), liquidity: null }]).src.prices(['PEPE'])).toEqual({ PEPE: 9 });
  });

  it('says since when a single coin has had no price, although all the others have one', async () => {
    const [pepe, tesla] = [pool('PEPE', '4'), pool('TSLAB', '400')];
    const { world, src } = listed([pepe, tesla]);
    const round = async (list: unknown, minutes = 1) => {
      world.now += minutes * 60_000;
      world.list = list;
      return [await src.prices(['PEPE', 'TSLAB']), src.noneSince('PEPE'), src.troubledSince];
    };
    await round([pepe, tesla]);
    const last = world.now;
    // The price of a moment ago still counts for five minutes.
    expect(await round([tesla], 5)).toEqual([{ PEPE: 4, TSLAB: 400 }, undefined, undefined]);
    for (let i = 0; i < 3; i++) expect(await round([tesla])).toEqual([{ TSLAB: 400 }, last, undefined]);
    // Coins that never had one: since the list was read first.
    expect(src.noneSince('FLOKI')).toBe(1_060_000);
    expect(await round([pepe, tesla])).toEqual([{ PEPE: 4, TSLAB: 400 }, undefined, undefined]);
    // When it stops again, that is another gap.
    const again = world.now;
    expect(await round([tesla], 6)).toEqual([{ TSLAB: 400 }, again, undefined]);
    expect(src.noneSince('no such coin')).toBeUndefined();
  });

  it('asks for the whole list whatever is wanted, so the price source cannot tell what an account holds', async () => {
    const asked = async (symbols: string[]) => {
      const urls: string[] = [];
      await new DexScreenerPrices(chain, (async (url: string) => (urls.push(url), new Response('[]'))) as unknown as typeof fetch).prices(symbols);
      return urls;
    };
    const one = await asked(['PEPE']);
    expect(await asked(['TSLAB', 'BNB'])).toEqual(one);
    for (const t of chain.tokens) expect(one.join()).toContain(t.address);
    expect(await asked([])).toEqual([]);
  });
});
