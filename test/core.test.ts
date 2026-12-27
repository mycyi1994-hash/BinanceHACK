import { type AppResource, TransferBuilder, getUserPublicKeysFromKeyring, isValidPayAddress } from '@anomaorg/anoma-app-sdk';
import { type Hex, decodeFunctionData, erc20Abi } from 'viem';
import { beforeAll, describe, expect, it } from 'vitest';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { toWire, type SwapQuote } from '../src/core/anomapay.js';
import { PERMIT2 } from '../src/core/chain.js';
import { SNAPSHOT, cashToken, chainOf, findToken, fromUnits, parseAmount, toUnits, tradableTokens } from '../src/core/config.js';
import { settleFee, signedBy } from '../src/core/request.js';
import { bestQuote, quoteExpiresAt, quoteIsFresh, swapRequestBuilder } from '../src/core/swap.js';

const chain = chainOf(SNAPSHOT);
/** As it was before anything was started. */
const itsOwnFetch = globalThis.fetch;

describe('settings snapshot', () => {
  it('lists BNB Chain with USDT, memecoins and tokenized stocks that can be traded', () => {
    expect(chain.chainId).toBe(56);
    expect(cashToken(chain).address).toBe('0x55d398326f99059ff775485246999027b3197955');
    const symbols = tradableTokens(chain).map((t) => t.symbol);
    expect(symbols).toEqual(expect.arrayContaining(['PEPE', 'FLOKI', '哈基米', 'TSLAB', 'NVDAB', 'WBNB']));
    expect(tradableTokens(chain).length).toBe(35);
  });

  it('finds tokens by symbol, nickname and address, and never guesses', () => {
    expect(findToken(chain, 'pepe')?.symbol).toBe('PEPE');
    expect(findToken(chain, '페페')?.symbol).toBe('PEPE');
    expect(findToken(chain, 'banana')?.symbol).toBe('$BANANA');
    expect(findToken(chain, '테슬라')?.symbol).toBe('TSLAB');
    expect(findToken(chain, '0x25D887CE7A35172C62FEBFD67A1856F20FAEBB00')?.symbol).toBe('PEPE');
    expect(findToken(chain, 'dogecoin')).toBeUndefined();
    expect([' pepe ', '', '  '].map((q) => findToken(chain, q)?.symbol)).toEqual(['PEPE', undefined, undefined]);
    // One that has come since: by its name without the "$", by its full name, and by its contract, whichever way the list and the person write that.
    const address = `0x${'aB'.repeat(20)}`;
    const grown = { ...chain, tokens: [...chain.tokens, { ...chain.tokens[0], symbol: '$MOON', name: 'Moon Rabbit', address }] };
    for (const q of ['moon', '$Moon', 'moon rabbit', address, address.toLowerCase(), address.toUpperCase().replace('X', 'x')]) expect(findToken(grown, q)?.symbol, q).toBe('$MOON');
  });

  it('converts amounts without rounding errors', () => {
    expect(toUnits('30', 18)).toBe(30n * 10n ** 18n);
    expect(toUnits('0.1', 18)).toBe(10n ** 17n);
    expect(toUnits('1.23456789', 9)).toBe(1234567890n);
    expect(fromUnits(1234567890123456789012n, 18)).toBe('1,234.5678');
    expect(fromUnits(10n ** 17n, 18)).toBe('0.1');
  });

  it('reads a typed amount the way the person meant it, or refuses: "1,000" is never 1', () => {
    expect(parseAmount('1,000', 18)).toBe(1000n * 10n ** 18n);
    expect(parseAmount(' 2,500.5 ', 18)).toBe(25005n * 10n ** 17n);
    expect(parseAmount('1,234,567', 0)).toBe(1234567n);
    expect(parseAmount('12.5', 18)).toBe(125n * 10n ** 17n);
    for (const unclear of ['2,5', '0,123', '1,00', '1,0000', '1.000,5', ',5', '', 'abc', '-3']) expect(() => parseAmount(unclear, 18), unclear).toThrow('Not a plain number');
  });

  it('knows when a price has run out, whether the provider counts in seconds or milliseconds', () => {
    const now = Date.UTC(2026, 11, 22);
    const quote = (expiry?: number): SwapQuote => ({ provider: 'x', buyAmount: '1', minBuyAmount: '1', expiry });
    expect(quoteExpiresAt(quote(now / 1000 + 60))).toBe(now + 60_000);
    expect(quoteExpiresAt(quote(now + 60_000))).toBe(now + 60_000);
    expect(quoteExpiresAt(quote())).toBeUndefined();
    expect(quoteExpiresAt(quote(String(now / 1000 + 60) as never))).toBe(now + 60_000);
    // No expiry given: good for 25 seconds after it arrived.
    expect(quoteIsFresh(quote(), now - 20_000, now)).toBe(true);
    expect(quoteIsFresh(quote(), now - 26_000, now)).toBe(false);
    // Nor in a way that can be read: that is no reason to call every price of theirs too old.
    for (const odd of ['2026-12-22T00:01:00Z', 'soon', 0, -1, null, {}]) {
      expect(quoteIsFresh(quote(odd as never), now - 20_000, now), JSON.stringify(odd)).toBe(true);
      expect(quoteIsFresh(quote(odd as never), now - 26_000, now), JSON.stringify(odd)).toBe(false);
    }
    // AnomaPay needs up to 35 seconds to prove and send, and a few go by before that. A price that ends sooner is too short, however new it is.
    expect(quoteIsFresh(quote(now / 1000 + 40), now - 1000, now)).toBe(false);
    expect(quoteIsFresh(quote(now / 1000 + 50), now - 1000, now)).toBe(true);
    // To the moment: 25 seconds old, or 45 seconds left, will just do.
    expect([25_000, 25_001].map((age) => quoteIsFresh(quote(), now - age, now))).toEqual([true, false]);
    expect([45_000, 44_999].map((left) => quoteIsFresh(quote(now + left), now, now))).toEqual([true, false]);
  });
});

describe('account (official toolkit, offline)', () => {
  beforeAll(() => initSdkNode());

  it('makes a valid AnomaPay address from a fresh seed, and the same one from the same seed', () => {
    const seed = newSeed();
    const a = payAddressOf(keyringFromSeed(seed));
    expect(a).toHaveLength(184);
    expect(isValidPayAddress(a)).toBe(true);
    expect(payAddressOf(keyringFromSeed(seed))).toBe(a);
    expect(payAddressOf(keyringFromSeed(newSeed()))).not.toBe(a);
    expect(depositAccountFromSeed(seed).address).toMatch(/^0x[0-9a-fA-F]{40}$/);
    expect(depositAccountFromSeed(seed).address).not.toBe(depositAccountFromSeed(newSeed()).address);
  });

  it('starts the toolkit without leaving anything of that behind', () => {
    expect(globalThis.fetch).toBe(itsOwnFetch);
  });

  it('is made of 32 bytes and nothing else', () => {
    for (const n of [0, 16, 31, 33, 64]) {
      const seed = new Uint8Array(new ArrayBuffer(n));
      expect(() => keyringFromSeed(seed), `${n}`).toThrow('32 bytes');
      expect(() => depositAccountFromSeed(seed), `${n}`).toThrow('32 bytes');
    }
  });

  it('hands the toolkit AnomaPay\'s keys for the fee as bytes, with or without "0x" in front of them', () => {
    const keys = ['feeDiscoveryPk', 'feeEncryptionPk', 'feeAuthorityPk', 'feeNullifierKeyCommitment'] as const;
    const written = (as: (hex: string) => string) => toChainConfig({ ...chain, ...Object.fromEntries(keys.map((k) => [k, as(chain[k].replace(/^0x/, ''))])) }).feePublicKeys;
    expect(Object.values(written((hex) => hex)).map((k) => Buffer.from(k).toString('hex')).sort()).toEqual(keys.map((k) => chain[k].replace(/^0x/, '')).sort());
    expect(written((hex) => `0x${hex}`)).toEqual(written((hex) => hex));
  });

  it('gives the bot keys to look, and leaves the signing key out', () => {
    const keyring = keyringFromSeed(newSeed());
    const view = viewKeysOf(keyring);
    expect(Object.keys(view).sort()).toEqual(['discoveryPrivateKey', 'discoveryPublicKey', 'encryptionPrivateKey', 'nullifierKey']);
    const signing = Buffer.from(keyring.authorityKeyPair.privateKey).toString('hex');
    expect(JSON.stringify(view)).not.toContain(signing);
  });
});

describe('the best price', () => {
  const HOUSE = `0x${'1a'.repeat(20)}`;
  const offer = (provider: string, minBuyAmount: string, more: object = {}) => ({ provider, buyAmount: '0', minBuyAmount, tx: { to: HOUSE, data: '0x', value: '0' }, ...more }) as SwapQuote;
  it('is the largest whole amount above zero, and nothing else is an offer', () => {
    expect(bestQuote([offer('a', '9'), offer('b', '10'), offer('c', '8')])?.provider).toBe('b');
    expect(bestQuote([offer('zero', '0'), offer('odd', '1e30'), offer('odd', '12.5'), offer('odd', ''), offer('minus', '-5'), offer('no-way', '99', { tx: undefined }), offer('error', '99', { error: { message: 'x' } })])).toBeUndefined();
    expect(bestQuote([offer('odd', 'lots'), offer('good', '1')])?.provider).toBe('good');
  });

  it('comes from a trading house that says what is to be called', () => {
    const tx = { to: HOUSE, data: '0x12ab', value: '0' };
    const odd = [{ tx: { ...tx, to: '0x1' } }, { tx: { ...tx, to: undefined } }, { tx: { ...tx, data: 'swap' } }, { tx: { ...tx, data: undefined } }, { tx: { ...tx, value: 'none' } }, { tx, approvalTarget: 'me' }];
    for (const more of odd) expect(bestQuote([offer('odd', '99', more), offer('good', '1')])?.provider, JSON.stringify(more)).toBe('good');
    // The same things said in the ways that occur: no value, one in hexadecimal digits, and nobody who needs a permission.
    const fine = [{ tx }, { tx: { ...tx, value: undefined } }, { tx: { ...tx, value: '0x0' } }, { tx: { ...tx, value: '' } }, { tx, approvalTarget: null }, { tx, approvalTarget: HOUSE.toUpperCase().replace('X', 'x') }];
    for (const more of fine) expect(bestQuote([offer('fine', '99', more), offer('good', '1')])?.provider, JSON.stringify(more)).toBe('fine');
  });
});

/** What the contract that carries out a trade is told to do, one after the other. */
interface Calls {
  GenericCallEphemeral: { forwarderAddress: string; calls: Array<{ to: string; value: bigint; data: string }> };
}

describe('private swap request (official toolkit, offline)', () => {
  beforeAll(() => initSdkNode());

  it('builds and signs "sell 30 USDT for PEPE" from a hidden balance of 50 USDT', async () => {
    const keyring = keyringFromSeed(newSeed());
    const usdt = cashToken(chain);
    const pepe = findToken(chain, 'PEPE')!;
    const cfg = toChainConfig(chain);

    // A made-up starting balance: one record of 50 USDT that belongs to this account.
    const tb = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const start = tb.client.createTransferResource({
      forwarderAddress: cfg.forwarderAddress,
      quantity: toUnits('50', usdt.decimals),
      receiverPublicKeys: getUserPublicKeysFromKeyring(keyring),
      token: usdt.address as `0x${string}`,
    });
    const owned: AppResource = { ...start.encode(), chainId: 56, network: 'bsc', erc20TokenAddress: usdt.address as `0x${string}`, forwarder: cfg.forwarderAddress };

    // A made-up quote in the format AnomaPay's server answers with.
    const quotes: SwapQuote[] = [
      { provider: 'bebop', buyAmount: '3100000000000000000000000', minBuyAmount: '3069000000000000000000000', tx: { to: '0x00000000000000000000000000000000000000aa', data: '0xabcdef', value: '0' } },
      { provider: 'fynd', buyAmount: '3190000000000000000000000', minBuyAmount: '3158000000000000000000000', tx: { to: '0x00000000000000000000000000000000000000bb', data: '0x123456', value: '0' } },
      { provider: 'broken', buyAmount: '9', minBuyAmount: '9', error: { message: 'InsufficientLiquidity' } },
    ];
    const quote = bestQuote(quotes)!;
    expect(quote.provider).toBe('fynd');

    const sellAmount = toUnits('30', usdt.decimals);
    const build = await swapRequestBuilder({ chain, sell: usdt, buy: pepe, sellAmount, quote, resources: [owned], keyring });

    // The server's fee answer is made up too: 0.05 USDT.
    const serverFee = toUnits('0.05', usdt.decimals);
    let asked = 0;
    const { draft, fee } = await settleFee(build, async () => (asked++, serverFee));
    expect(fee).toBe(serverFee);
    expect(asked).toBe(2);
    const parameters = signedBy(keyring.authorityKeyPair.privateKey, draft);

    const kinds = parameters.resources.map((r) => ('consumed' in r ? 'consumed' : 'created'));
    expect(kinds.filter((k) => k === 'consumed').length).toBeGreaterThanOrEqual(1);
    const created = parameters.resources.flatMap((r) => ('created' in r ? [BigInt(r.created.resource.quantity)] : []));
    // What comes back to the account: the bought token (at least the promised minimum) and the USDT change.
    expect(created).toContain(BigInt(quote.minBuyAmount));
    expect(created).toContain(toUnits('50', 18) - sellAmount - serverFee);
    expect(created).toContain(serverFee);

    const wire = JSON.stringify(toWire(parameters), (_k, v) => (typeof v === 'bigint' ? v.toString() : v));
    expect(wire).toContain('"nk_commitment"');
    expect(wire).not.toContain('nkCommitment');
    // The spent record carries the owner's signature; without the phone's signing key it would be empty.
    const spent = parameters.resources.flatMap((r) => ('consumed' in r ? [r.consumed.witnessData as Record<string, { senderAuthorizationSignature?: string }>] : []));
    expect(spent[0].TokenTransferPersistent?.senderAuthorizationSignature).toHaveLength(88);
    // The swap itself: approve, the provider's call, approve for wrapping the bought token.
    const call = spent.find((w) => 'GenericCallEphemeral' in w) as unknown as Calls;
    expect(call.GenericCallEphemeral.forwarderAddress.toLowerCase()).toBe(chain.genericCallForwarderAddress);
    expect(call.GenericCallEphemeral.calls).toHaveLength(3);
    expect(wire).not.toContain(Buffer.from(keyring.authorityKeyPair.privateKey).toString('hex'));
  });

  it('lets the trading house take just what is sold, by the contract it has named for that, and calls it with just what it said', async () => {
    const keyring = keyringFromSeed(newSeed());
    const [usdt, pepe] = [cashToken(chain), findToken(chain, 'PEPE')!];
    const tb = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const forwarder = toChainConfig(chain).forwarderAddress;
    const start = tb.client.createTransferResource({ forwarderAddress: forwarder, quantity: toUnits('50', 18), receiverPublicKeys: getUserPublicKeysFromKeyring(keyring), token: usdt.address as Hex });
    const owned: AppResource = { ...start.encode(), chainId: 56, network: 'bsc', erc20TokenAddress: usdt.address as Hex, forwarder };
    const [HOUSE, TILL]: Hex[] = [`0x${'44'.repeat(20)}`, `0x${'33'.repeat(20)}`];
    const callsFor = async (quote: Partial<SwapQuote>, value: string) => {
      const plan = { chain, sell: usdt, buy: pepe, sellAmount: toUnits('30', 18), resources: [owned], keyring, quote: { provider: 'x', buyAmount: '99', minBuyAmount: '77', tx: { to: HOUSE, data: '0x123456', value }, ...quote } };
      const { resources } = signedBy(keyring.authorityKeyPair.privateKey, (await swapRequestBuilder(plan))(5n));
      const { calls } = (resources.flatMap((r) => ('consumed' in r ? [r.consumed.witnessData as unknown as Calls] : [])).find((w) => 'GenericCallEphemeral' in w))!.GenericCallEphemeral;
      return calls.map(({ to, value: wei, data }) => {
        const hex: Hex = `0x${Buffer.from(data, 'base64').toString('hex')}`;
        return [to, wei, hex.startsWith('0x095ea7b3') ? decodeFunctionData({ abi: erc20Abi, data: hex }).args : hex];
      });
    };
    const allows = (spender: Hex) => [usdt.address, 0n, [spender, toUnits('30', 18)]];
    // What was bought is taken in by AnomaPay's forwarder, by way of Permit2 like every deposit.
    const takesIn = [pepe.address, 0n, [PERMIT2, 77n]];
    expect(await callsFor({ approvalTarget: TILL }, '7')).toEqual([allows(TILL), [HOUSE, 7n, '0x123456'], takesIn]);
    // Nobody named: the house itself. No value: none.
    expect(await callsFor({}, '')).toEqual([allows(HOUSE), [HOUSE, 0n, '0x123456'], takesIn]);
  });
});

describe('following a request on AnomaPay', () => {
  const answers = (list: Array<unknown>) => {
    const asked: string[] = [];
    const fetchFn = (async (input: RequestInfo | URL, init?: RequestInit) => {
      asked.push(`${init?.method ?? 'GET'} ${new URL(String(input)).pathname}`);
      const next = list.shift();
      return typeof next === 'number' ? new Response('{}', { status: next }) : new Response(JSON.stringify(next), { status: 200 });
    }) as typeof fetch;
    return { asked, fetchFn };
  };

  it('reports each stage once on the way, and only the server\'s own word ends the wait', async () => {
    const { AnomaPayBackend } = await import('../src/core/anomapay.js');
    const { asked, fetchFn } = answers([{ status: 'pending' }, { status: 'pending' }, 503, { status: 'proofGeneration' }, { status: 'broadcast' }, { status: 'completed', transactionHash: '0xdone' }]);
    const stages: string[] = [];
    const result = await new AnomaPayBackend('https://stand-in.test', fetchFn).waitFor('r1', 5000, 1, (s) => void stages.push(s));
    expect(result).toEqual({ status: 'completed', transactionHash: '0xdone' });
    expect(stages).toEqual(['pending', 'proofGeneration', 'broadcast']);
    expect(asked.every((a) => a === 'GET /transactions/r1')).toBe(true);
  });

  it('says what AnomaPay said last when the outcome cannot be learned in time', async () => {
    const { AnomaPayBackend, NOT_KNOWN } = await import('../src/core/anomapay.js');
    const last = async (...all: unknown[]) => {
      const { fetchFn } = answers([...all, ...Array(200).fill(all.at(-1))]);
      return new AnomaPayBackend('https://stand-in.test', fetchFn).waitFor('r1', 60, 5).catch((e) => [e.name, e.last]);
    };
    expect(await last({ status: 'pending' }, { status: 'proofGeneration' })).toEqual(['PendingError', 'proofGeneration']);
    // It is at it still, or it has never heard of the request: that is not the same.
    expect(await last({ status: 'pending' }, 404)).toEqual(['PendingError', NOT_KNOWN]);
    expect(await last(404, { status: 'pending' })).toEqual(['PendingError', 'pending']);
    // No answer in between changes nothing about the last one there was.
    expect(await last({ status: 'pending' }, 503)).toEqual(['PendingError', 'pending']);
    expect(await last(503)).toEqual(['PendingError', undefined]);
  });

  it('does not wait as long for a number that AnomaPay does not know as for a request that it is working on', async () => {
    const { AnomaPayBackend, NOT_KNOWN } = await import('../src/core/anomapay.js');
    const asks = async (...all: unknown[]) => {
      const { asked, fetchFn } = answers([...all, ...Array(200).fill(all.at(-1))]);
      const end = await new AnomaPayBackend('https://stand-in.test', fetchFn).waitFor('r1', 400, 10, undefined, 30).catch((e) => e.last);
      return [end, asked.length > 12];
    };
    expect(await asks(404)).toEqual([NOT_KNOWN, false]);
    expect(await asks(404, { status: 'pending' })).toEqual(['pending', true]);
  });

  it('asks AnomaPay how long a request should take, with the same body it would send', async () => {
    const { AnomaPayBackend } = await import('../src/core/anomapay.js');
    const { asked, fetchFn } = answers([{ estimatedTotalSeconds: 42.4 }, { somethingElse: true }, 500]);
    const backend = new AnomaPayBackend('https://stand-in.test', fetchFn);
    const parameters = { resources: [] } as never;
    expect(await backend.estimateDuration('bsc', parameters)).toBe(42);
    expect(asked).toEqual(['POST /transactions/bsc/estimate-duration']);
    // An answer without a usable number, or no answer, is an error: the caller then shows the usual minute.
    await expect(backend.estimateDuration('bsc', parameters)).rejects.toThrow();
    await expect(backend.estimateDuration('bsc', parameters)).rejects.toThrow();
  });
});

describe('the key that encrypts stored view-only keys', () => {
  it('may be 32 random bytes in base64 or a typed phrase, and what one seals only the same one opens', async () => {
    const { Sealer } = await import('../src/bot/store.js');
    const { randomBytes } = await import('node:crypto');
    const base64 = randomBytes(32).toString('base64');
    const phrase = 'a phrase typed into a settings page, long enough';
    for (const secret of [base64, phrase]) {
      const sealed = new Sealer(secret).seal('view-only keys');
      expect(sealed).not.toContain('view-only');
      expect(new Sealer(secret).open(sealed)).toBe('view-only keys');
      expect(() => new Sealer(`${secret}x`).open(sealed)).toThrow();
    }
    // A key of 32 random bytes is used as it is. A phrase is stretched, with the salt that stands in front.
    const { createDecipheriv, scryptSync } = await import('node:crypto');
    const opened = (sealed: string, keyOf: (salt: Buffer) => Buffer) => {
      const raw = Buffer.from(sealed, 'base64');
      const d = createDecipheriv('aes-256-gcm', keyOf(raw.subarray(0, 16)), raw.subarray(16, 28));
      d.setAuthTag(raw.subarray(28, 44));
      return Buffer.concat([d.update(raw.subarray(44)), d.final()]).toString();
    };
    expect(opened(new Sealer(base64).seal('x'), () => Buffer.from(base64, 'base64'))).toBe('x');
    expect(opened(new Sealer(phrase).seal('x'), (salt) => scryptSync(phrase, salt, 32, { N: 2 ** 16, r: 8, p: 1, maxmem: 2 ** 27 }))).toBe('x');
    expect(() => new Sealer('too short')).toThrow(/20 characters/);
    // The seal itself is 16 bytes, behind the salt and the number that is used once. One of which a part is missing opens nothing.
    const whole = Buffer.from(new Sealer(phrase).seal(''), 'base64');
    expect(whole).toHaveLength(16 + 12 + 16);
    for (const bytes of [43, 40, 36, 32, 28, 16, 3, 0]) expect(() => new Sealer(phrase).open(whole.subarray(0, bytes).toString('base64')), `${bytes} bytes`).toThrow('it was not sealed with this DATA_KEY');
  });

  it('may be any phrase, also one that looks like base64, and never seals the same text the same way twice', async () => {
    const { Sealer } = await import('../src/bot/store.js');
    const sealer = new Sealer('twentyfourlettersorabout');
    const twice = [sealer.seal('the same'), sealer.seal('the same')].map((s) => Buffer.from(s, 'base64'));
    expect(twice.map((raw) => sealer.open(raw.toString('base64')))).toEqual(['the same', 'the same']);
    // A number that was to be used once, used again, would give away what two versions of the file have in common.
    expect(twice[0].subarray(16, 28)).not.toEqual(twice[1].subarray(16, 28));
    expect(twice[0].subarray(44)).not.toEqual(twice[1].subarray(44));
  });

  it('is another one for every data file, although the phrase is the same, and stays the same one for one file', async () => {
    const { Sealer } = await import('../src/bot/store.js');
    const phrase = 'a phrase typed into a settings page, long enough';
    const saltOf = (sealed: string) => Buffer.from(sealed, 'base64').subarray(0, 16).toString('hex');
    const [one, two] = [new Sealer(phrase), new Sealer(phrase)];
    const first = one.seal('x');
    expect(saltOf(two.seal('x'))).not.toBe(saltOf(first));
    // Started again: whatever it opens first tells which salt it goes on with.
    const later = new Sealer(phrase);
    expect(later.open(first)).toBe('x');
    expect(saltOf(later.seal('y'))).toBe(saltOf(first));
  });
});
