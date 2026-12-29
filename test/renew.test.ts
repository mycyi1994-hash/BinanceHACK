// What AnomaPay's server says about its coins and contracts decides what a phone signs, and what
// everybody's balance is counted in. So it is held against what this version knows.
import { readFileSync } from 'node:fs';
import { type Hex, decodeFunctionData, encodeFunctionResult, pad, parseAbi, toFunctionSelector } from 'viem';
import { describe, expect, it } from 'vitest';
import { Operator } from '../src/bot/operator.js';
import { renewal, watchContracts } from '../src/bot/renew.js';
import { EVER } from '../src/core/balance.js';
import { coinLabel, coinOf, quantity } from '../src/core/coins.js';
import { type ChainSettings, type TokenInfo, OddSettings, SNAPSHOT, chainOf, changedCoins, checkedSettings, findToken, isNameless, keptSettings, listedAt, tokenAt, tokenCalled, tradableTokens, withCoins } from '../src/core/config.js';
import { parseIntent } from '../src/core/intent.js';
import { MULTICALL, RECORD_NODES } from '../src/core/nodes.js';
import { type Behind, CHECKED_WITH, behind } from '../src/core/outside.js';

const known = chainOf(SNAPSHOT);
type Answer = { configurations: ChainSettings[] };
/** AnomaPay's answer with something changed in it. */
const answer = (change: (c: ChainSettings) => unknown): Answer => {
  const all = structuredClone(SNAPSHOT) as unknown as Answer;
  change(all.configurations[0]);
  return all;
};
const coin = (chain: ChainSettings, symbol: string) => findToken(chain, symbol)!;
const OTHER = `0x${'66'.repeat(20)}`;

describe('what AnomaPay says about its coins and contracts', () => {
  it('is no news as long as nothing is wrong: whoever runs the bot hears of the end only of what they have heard of', async () => {
    const heard: string[] = [];
    let says: () => Answer = () => answer(() => 0);
    const renew = renewal({ ...known }, async () => says(), (what) => heard.push(`wrong: ${what}`), { over: (what) => heard.push(`over: ${what}`) });
    await renew();
    expect(heard).toEqual([]);
    says = () => { throw new Error('nobody there'); };
    for (let i = 0; i < 2; i++) await renew();
    says = () => answer(() => 0);
    for (let i = 0; i < 2; i++) await renew();
    expect(heard).toEqual([expect.stringMatching(/^wrong: /), heard[0].replace('wrong', 'over')]);
  });

  it('is taken as it is when nothing has changed', () => {
    const now = checkedSettings(answer(() => 0));
    expect(now).toEqual({ ...known, tokens: now.tokens, strange: undefined });
    expect(now.tokens.map((t) => [t.symbol, t.address, t.decimals, t.swapProviders, t.kind])).toEqual(known.tokens.map((t) => [t.symbol, t.address, t.decimals, t.swapProviders, t.kind]));
  });

  it('may add a coin, and the bot understands its name at once', async () => {
    const chain = { ...known };
    expect(parseIntent(chain, 'buy 10 NEWCOIN')).toMatchObject({ kind: 'unknown' });
    const added = { symbol: 'NEWCOIN', name: 'New Coin', address: OTHER, decimals: 6, swapProviders: ['bebop'], kind: 'token', feeEnabled: true };
    await renewal(chain, async () => answer((c) => c.tokens.push(added as TokenInfo)), () => undefined)();
    expect(coin(chain, 'newcoin')).toEqual(added);
    expect(parseIntent(chain, 'buy 10 NEWCOIN')).toMatchObject({ kind: 'buy', token: { address: OTHER }, spend: '10' });
    // Whoever holds it goes on seeing it when it is taken off the list again.
    await renewal(chain, async () => answer(() => 0), () => undefined)();
    expect(coin(chain, 'newcoin')).toEqual({ ...added, swapProviders: [] });
  });

  it('cannot put another coin behind a name that is known here', () => {
    const at = (list: TokenInfo[], symbol: string) => list.find((t) => t.symbol === symbol)!;
    // The name stands at another contract, alone or next to the right one, or in other letters.
    for (const change of [
      (c: ChainSettings) => (at(c.tokens, 'PEPE').address = OTHER),
      (c: ChainSettings) => c.tokens.unshift({ ...at(c.tokens, 'PEPE'), address: OTHER }),
      (c: ChainSettings) => c.tokens.push({ ...at(c.tokens, 'PEPE'), address: OTHER, symbol: '$pepe' }),
    ]) {
      const now = checkedSettings(answer(change));
      expect(now.tokens.some((t) => t.address === OTHER)).toBe(false);
      expect(coin(now, 'PEPE').address).toBe(coin(known, 'PEPE').address);
    }
    // The right contract keeps its name, whatever it is called there.
    const renamed = checkedSettings(answer((c) => (at(c.tokens, 'PEPE').symbol = 'USDT2')));
    expect([coin(renamed, 'PEPE').address, findToken(renamed, 'USDT2')]).toEqual([coin(known, 'PEPE').address, undefined]);
    // And its decimals: with others, 10 would no longer be 10.
    const finer = checkedSettings(answer((c) => (at(c.tokens, 'PEPE').decimals = 6)));
    expect(coin(finer, 'PEPE')).toEqual({ ...coin(known, 'PEPE'), swapProviders: [] });
    expect(() => checkedSettings(answer((c) => (at(c.tokens, 'USDT').decimals = 6)))).toThrow(OddSettings);
    // Two new coins with one name: only the first of them.
    const twins = checkedSettings(answer((c) => c.tokens.push({ ...at(c.tokens, 'PEPE'), symbol: 'TWIN', address: OTHER }, { ...at(c.tokens, 'PEPE'), symbol: 'twin', address: `0x${'77'.repeat(20)}` })));
    expect(twins.tokens.filter((t) => /twin/i.test(t.symbol)).map((t) => t.address)).toEqual([OTHER]);
  });

  it('does not make anybody\'s coins vanish: what is off the list stays known, and comes back', () => {
    const without = answer((c) => (c.tokens = c.tokens.filter((t) => t.symbol !== 'PEPE')));
    const now = checkedSettings(without);
    expect(coin(now, 'PEPE')).toEqual({ ...coin(known, 'PEPE'), swapProviders: [] });
    expect(tradableTokens(now)).toHaveLength(tradableTokens(known).length - 1);
    expect(coin(checkedSettings(answer(() => 0), now), 'PEPE')).toEqual(coin(known, 'PEPE'));
    // The same goes for a coin that was added while the bot ran.
    const more = checkedSettings(answer((c) => c.tokens.push({ ...c.tokens[0], symbol: 'NEWCOIN', address: OTHER })));
    expect(coin(checkedSettings(answer(() => 0), more), 'NEWCOIN')).toMatchObject({ address: OTHER, swapProviders: [] });
  });

  it('names the contracts that are new, however they are written', () => {
    const now = checkedSettings(answer((c) => (c.forwarderAddress = OTHER)));
    expect(now.forwarderAddress).toBe(OTHER);
    expect(now.strange).toBe(`forwarderAddress ${OTHER}`);
    // The next answer is the same: it does not count as known because it was heard once.
    expect(checkedSettings(answer((c) => (c.forwarderAddress = OTHER)), now).strange).toBe(`forwarderAddress ${OTHER}`);
    expect(checkedSettings(answer(() => 0), now).strange).toBeUndefined();
    for (const k of ['protocolAdapterAddress', 'genericCallForwarderAddress', 'transferLogicVerifyingKey', 'genericCallLogicVerifyingKey'] as const) {
      const other = k.endsWith('Address') ? OTHER : '66'.repeat(32);
      expect(checkedSettings(answer((c) => (c[k] = other))).strange, k).toBe(`${k} ${other}`);
      expect(checkedSettings(answer((c) => (c[k] = k.endsWith('Address') ? `0x${c[k].slice(2).toUpperCase()}` : `0x${c[k]}`))).strange, k).toBeUndefined();
    }
    // Where AnomaPay's fee goes is its own business.
    expect(checkedSettings(answer((c) => (c.feeDiscoveryPk = `02${'66'.repeat(32)}`)))).toMatchObject({ feeDiscoveryPk: `02${'66'.repeat(32)}`, strange: undefined });
  });

  it('may name another program or contract for the money more than once: those in between are kept, for money may lie there', () => {
    const [first, second] = ['77', '88'].map((x) => checkedSettings(answer((c) => Object.assign(c, { forwarderAddress: `0x${x.repeat(20)}`, transferLogicVerifyingKey: x.repeat(32) }))));
    const settings = (c: ChainSettings) => answer((x) => Object.assign(x, { forwarderAddress: c.forwarderAddress, transferLogicVerifyingKey: c.transferLogicVerifyingKey }));
    // What this version came with is known for ever, so it need not be kept.
    expect([first!.earlier, second!.earlier]).toEqual([undefined, undefined]);
    const between = ['77'.repeat(32), `0x${'77'.repeat(20)}`];
    let now = checkedSettings(settings(second!), first);
    expect(now.earlier).toEqual(between);
    // The next answers are the same. And in a file it stands as well.
    now = checkedSettings(settings(second!), now);
    expect(now.earlier).toEqual(between);
    const read = (chain: object, at = Date.now()) => keptSettings(JSON.parse(JSON.stringify({ at, chain })));
    expect(read(now)).toEqual(now);
    // A version that comes with newer settings does not forget it either, nor what was in force until then.
    expect(read(now, 0)!.earlier).toEqual([...between, '88'.repeat(32), `0x${'88'.repeat(20)}`]);
    // Back to the one before: then the other one is the one from before.
    expect(checkedSettings(settings(first!), now).earlier).toEqual(['88'.repeat(32), `0x${'88'.repeat(20)}`]);
    // Nobody but this device can say what it has heard before, and what it reads back may be anything.
    expect(checkedSettings(answer((c) => (c.earlier = between)))).toEqual({ ...checkedSettings(answer(() => 0)), earlier: undefined });
    for (const earlier of [null, 'x', 5, [null, 'x', {}, '0xzz']]) expect(read({ ...now, earlier })!.earlier, JSON.stringify(earlier)).toBeUndefined();
    for (let i = 16; i < 60; i++) now = checkedSettings(answer((c) => (c.forwarderAddress = `0x${i.toString(16).repeat(20)}`)), now);
    expect(now.earlier).toHaveLength(20);
  });

  it('that BNB Chain is switched off changes nothing else', () => {
    for (const off of [answer((c) => (c.enabled = false)), answer((c) => Object.assign(c, { enabled: false, tokens: [] })), answer((c) => Object.assign(c, { chain: 'base', chainId: 8453 }))]) expect(checkedSettings(off)).toEqual({ ...known, enabled: false });
    expect(checkedSettings(answer(() => 0), { ...known, enabled: false }).enabled).toBe(true);
  });

  it('is refused when it is written in another way, for that is no pause and no end of trading', () => {
    const traders = (made: (names: readonly string[], i: number) => unknown) => answer((c) => c.tokens.forEach((t, i) => Object.assign(t, { swapProviders: made(t.swapProviders, i) })));
    const objects = (names: readonly string[]) => names.map((name) => ({ name }));
    const odd = {
      'the network has another name': answer((c) => (c.chain = 'bnb')),
      'and another field for its number': answer((c) => (Object.assign(c, { network: c.chain, id: c.chainId }), delete (c as Partial<ChainSettings>).chain, delete (c as Partial<ChainSettings>).chainId)),
      'nothing says whether it is on': answer((c) => delete (c as Partial<ChainSettings>).enabled),
      'or in another way': answer((c) => Object.assign(c, { enabled: 'yes' })),
      'those who trade are no longer names': traders(objects),
      'and some coins have nobody': traders((names, i) => (i % 2 ? [] : objects(names))),
      'they stand elsewhere': answer((c) => c.tokens.forEach((t) => delete (t as Partial<TokenInfo>).swapProviders)),
    };
    for (const [what, x] of Object.entries(odd)) expect(() => checkedSettings(x), what).toThrow(OddSettings);
    // Nobody trades anything at the moment: that is said in the usual way. And one coin alone may be written otherwise.
    expect(tradableTokens(checkedSettings(traders(() => [])))).toEqual([]);
    const all = tradableTokens(known).length;
    for (const x of [traders((names, i) => (i === 1 ? objects(names) : names)), traders((names, i) => (i === 1 ? undefined : names))]) expect(tradableTokens(checkedSettings(x))).toHaveLength(all - 1);
  });

  it('is refused when it cannot be right', () => {
    const odd = [
      undefined, null, 'back soon', {}, { error: 'x' }, { configurations: [] }, { configurations: null },
      answer((c) => (c.tokens = [])), answer((c) => (c.tokens = c.tokens.slice(0, 5))), answer((c) => (c.tokens = c.tokens.filter((t) => t.symbol !== 'USDT'))),
      answer((c) => (c.tokens = null as never)), answer((c) => (c.tokens = c.tokens.map(() => null as never))),
      answer((c) => (c.chainId = 97)), answer((c) => (c.forwarderAddress = '')), answer((c) => (c.forwarderAddress = OTHER.slice(0, -2))), answer((c) => delete (c as Partial<ChainSettings>).transferLogicVerifyingKey), answer((c) => (c.feeAuthorityPk = 'soon')),
    ];
    for (const x of odd) expect(() => checkedSettings(x), JSON.stringify(x)?.slice(0, 200)).toThrow(OddSettings);
  });

  it('leaves out a coin whose entry is broken, and a number of records that makes no sense', () => {
    const broken = [null, {}, { symbol: 'BAD:ONE' }, { symbol: '<b>x</b>' }, { symbol: 'two words' }, { symbol: 'x'.repeat(17) }, { symbol: 'A&B' }, { symbol: 'EVIL\u202eTDSU' }, { symbol: 'USDT\u200b' }, { address: 'soon' }, { decimals: '18' }, { decimals: -1 }, { decimals: 99 }];
    const now = checkedSettings(answer((c) => c.tokens.push(...broken.map((b, i) => (b && Object.keys(b).length ? { ...c.tokens[0], symbol: `NEW${i}`, address: `0x${i.toString(16).repeat(40)}`, ...b } : b) as TokenInfo))));
    expect(now.tokens.map((t) => t.symbol)).toEqual(known.tokens.map((t) => t.symbol));
    // A new coin that nobody trades yet, without the rest of what an entry has.
    const bare = checkedSettings(answer((c) => c.tokens.push({ symbol: 'BARE', address: OTHER, decimals: 0 } as TokenInfo)));
    expect(coin(bare, 'BARE')).toEqual({ symbol: 'BARE', name: 'BARE', address: OTHER, decimals: 0, swapProviders: [], kind: 'token', feeEnabled: false });
    // Of the rest, too, only what makes sense.
    const wordy = checkedSettings(answer((c) => c.tokens.push({ symbol: 'WORDY', name: 'so '.repeat(4000), address: OTHER, decimals: 0, swapProviders: [5, 'bebop', null] } as never)));
    expect([coin(wordy, 'WORDY').name.length, coin(wordy, 'WORDY').swapProviders]).toEqual([60, ['bebop']]);
    for (const [most, taken] of [[30, 30], [0, 50], [-5, 50], ['30', 50], [undefined, 50], [12.5, 50]]) expect(checkedSettings(answer((c) => (c.settings = { maxResources: most as number }))).settings, String(most)).toEqual({ maxResources: taken });
  });
});

describe('coins that this version did not come with', () => {
  const NEW: TokenInfo = { symbol: 'NEWCOIN', name: 'New Coin', address: OTHER, decimals: 6, swapProviders: ['bebop'], kind: 'token', feeEnabled: true };
  /** This version's own settings are from this day. */
  const MADE = Date.UTC(2026, 11, 22);
  const heard = checkedSettings(answer((c) => c.tokens.push(NEW)));
  /** As it comes out of a file. */
  const read = (x: unknown) => keptSettings(JSON.parse(JSON.stringify(x)));

  it('are known again after a restart, as long as what was written down makes sense', () => {
    expect(read({ at: MADE + 1, chain: heard })).toEqual(heard);
    const strange = checkedSettings(answer((c) => (c.forwarderAddress = OTHER)));
    expect(read({ at: MADE + 1, chain: strange })?.strange).toBe(`forwarderAddress ${OTHER}`);
    // Somebody took the word out of the file: it is worked out again.
    expect(read({ at: MADE + 1, chain: { ...strange, strange: undefined } })?.strange).toBe(`forwarderAddress ${OTHER}`);
    const odd = [undefined, null, 'x', 5, [], {}, { at: MADE + 1 }, { at: MADE + 1, chain: null }, { at: MADE + 1, chain: { ...heard, tokens: [] } }, { at: MADE + 1, chain: { ...heard, chainId: 97 } }, { at: MADE + 1, chain: { ...heard, forwarderAddress: 'x' } }];
    for (const x of odd) expect(keptSettings(x), JSON.stringify(x)?.slice(0, 80)).toBeUndefined();
    // The bot does not begin with a chain that was switched off then: it asks at once anyway.
    expect(read({ at: MADE + 1, chain: { ...heard, enabled: false } })).toBeUndefined();
  });

  it('are of the day on which they were heard, and otherwise of the day on which this version was made', () => {
    const days = [{ at: MADE + 5, chain: heard }, { at: MADE - 5, chain: heard }, undefined, { at: MADE + 5, chain: null }, { at: 'x', chain: heard }];
    expect(days.map((x) => listedAt(x) - MADE)).toEqual([5, 0, 0, 0, 0]);
  });

  it('are all that counts of a note that is older than this version', () => {
    const then = checkedSettings(answer((c) => {
      c.forwarderAddress = OTHER.replaceAll('66', '55');
      c.tokens.push(NEW);
      c.tokens = c.tokens.filter((t) => t.symbol !== 'PEPE');
    }));
    expect([then.strange, coin(then, 'PEPE').swapProviders]).toEqual([expect.stringMatching(/^forwarderAddress/), []]);
    for (const at of [MADE, MADE - 86_400_000, undefined, 'soon']) {
      const now = read({ at, chain: then })!;
      expect([now.strange, now.forwarderAddress, coin(now, 'PEPE')], String(at)).toEqual([undefined, known.forwarderAddress, coin(known, 'PEPE')]);
      // This one it had to leave out: nobody has said yet that it can still be traded.
      expect(coin(now, 'NEWCOIN')).toEqual({ ...NEW, swapProviders: [] });
    }
  });

  it('are told to a phone, and so is what can no longer be traded', () => {
    expect(changedCoins(known)).toEqual([]);
    expect(withCoins([])).toBe(known);
    const now = checkedSettings(answer((c) => {
      c.tokens.push(NEW);
      c.tokens.find((t) => t.symbol === 'PEPE')!.swapProviders = [];
    }));
    expect(changedCoins(now).map((t) => [t.symbol, t.swapProviders])).toEqual([['PEPE', []], ['NEWCOIN', ['bebop']]]);
    const there = withCoins(JSON.parse(JSON.stringify(changedCoins(now))));
    expect(there.tokens).toEqual(now.tokens);
    // One that is back is no news any more.
    expect(changedCoins(checkedSettings(answer(() => 0), checkedSettings(answer((c) => (c.tokens = c.tokens.filter((t) => t.symbol !== 'PEPE'))))))).toEqual([]);
    // Only coins are taken, and only what makes sense. The contracts are this version's own.
    for (const x of [undefined, null, 'x', {}, [null, 5, {}, { symbol: 'X' }]]) expect(withCoins(x), JSON.stringify(x)).toBe(known);
    expect({ ...there, tokens: 0 }).toEqual({ ...known, tokens: 0 });
    expect(coin(withCoins([{ ...NEW, symbol: 'PEPE' }]), 'PEPE').address).toBe(coin(known, 'PEPE').address);
  });

  it('may be put right by AnomaPay, down to how finely they are divided', () => {
    const finer = checkedSettings(answer((c) => c.tokens.push({ ...NEW, decimals: 8 })), heard);
    expect(coin(finer, 'NEWCOIN')).toEqual({ ...NEW, decimals: 8 });
    expect(coin(withCoins(changedCoins(finer)), 'NEWCOIN').decimals).toBe(8);
  });

  it('are never more than a phone can take', () => {
    const many = (n: number, from: number): TokenInfo[] => Array.from({ length: n }, (_, i) => ({ ...NEW, symbol: `C${from + i}`, address: `0x${(from + i).toString(16).padStart(40, '0')}` }));
    let chain = known;
    for (const round of [1, 2, 3]) {
      chain = checkedSettings(answer((c) => c.tokens.push(...many(900, round * 1000))), chain);
      expect(chain.tokens).toHaveLength(500);
    }
    expect(withCoins(many(900, 5000)).tokens).toHaveLength(500);
    // Whoever is there stays: it may be somebody's.
    expect(known.tokens.every((t) => chain.tokens.some((x) => x.address === t.address))).toBe(true);
    // Nor does it matter where in the list the ones stand that this version came with.
    const last = checkedSettings(answer((c) => c.tokens.unshift(...many(900, 1000))));
    expect(last.tokens.slice(0, known.tokens.length)).toEqual(known.tokens);
  });

  it('go by their contract while nobody has named them, and nothing is said of how many there are', () => {
    const [address, pepe] = [`0x${'aB'.repeat(20)}`, coin(known, 'PEPE')];
    const there = tokenAt(known, address);
    expect(there).toMatchObject({ symbol: address.toLowerCase(), decimals: 18, swapProviders: [] });
    expect([tokenAt(known, pepe.address.toUpperCase().replace('X', 'x')), tokenCalled(known, 'PEPE'), tokenCalled(known, there.symbol), tokenCalled(known, 'NOPE')]).toEqual([pepe, pepe, { ...there, address: there.symbol }, undefined]);
    expect([there.symbol, 'PEPE', address.slice(0, -1)].map(isNameless)).toEqual([true, false, false]);
    expect((['en', 'ko'] as const).map((lang) => quantity(5e-12, coinOf(there.symbol, lang)))).toEqual(['a coin that is not on the list (0xabab…abab)', '목록에 없는 코인 (0xabab…abab)']);
    expect(coinLabel(coinOf(there.symbol, 'en'))).toBe('0xabab…abab');
    expect(quantity(1_234_000, coinOf('PEPE'))).toBe('1,234,000 PEPE');
    expect(quantity(1234.5, coinOf('USDT'))).toBe('1,234.50 USDT');
    // Once AnomaPay has named it, it has a name.
    expect(tokenAt(heard, OTHER.toUpperCase().replace('X', 'x'))).toEqual(NEW);
    expect(tokenCalled(heard, OTHER)).toEqual(NEW);
  });
});

describe('the bot while it runs', () => {
  it('goes on with what it has when the settings are odd or out of reach, and says so once', async () => {
    const chain = { ...known };
    const said: Array<[string, unknown]> = [];
    const kept: ChainSettings[] = [];
    const over: string[] = [];
    let next: () => unknown = () => ({});
    const renew = renewal(chain, async () => next(), (what, why) => said.push([what, why]), { keep: (now) => void kept.push(now), over: (what) => void over.push(what.split('.')[0]) });
    const round = async (now: () => unknown) => {
      next = now;
      await renew();
      const [all] = [said.splice(0)];
      return all.map(([what, why]) => `${what.split('.')[0]} | ${why instanceof Error ? why.message : (why ?? '')}`);
    };
    const none = 'AnomaPay’s list of coins could not be read from here';
    expect(await round(() => ({}))).toEqual([`${none} | AnomaPay's settings make no sense: no networks`]);
    expect(await round(() => { throw new Error('451'); })).toEqual([]);
    expect(chain).toEqual(known);
    expect([kept, over]).toEqual([[], []]);
    expect(await round(() => answer(() => 0))).toEqual([]);
    expect(kept.splice(0)).toEqual([chain]);
    // That it is over is told as well, once.
    await round(() => answer(() => 0));
    expect(over.splice(0)).toEqual([none]);
    kept.length = 0;
    expect(await round(() => { throw new Error('451'); })).toEqual([`${none} | 451`]);

    expect(await round(() => answer((c) => (c.enabled = false)))).toEqual([expect.stringMatching(/^AnomaPay has switched BNB Chain off/)]);
    expect(chain).toEqual({ ...known, enabled: false });
    expect(kept).toEqual([]);
    expect(await round(() => answer((c) => (c.protocolAdapterAddress = OTHER)))).toEqual([`AnomaPay names contracts that this version does not know | protocolAdapterAddress ${OTHER}`]);
    expect(chain).toMatchObject({ enabled: true, protocolAdapterAddress: OTHER });
    expect(kept).toHaveLength(1);
    expect(await round(() => answer((c) => (c.protocolAdapterAddress = OTHER)))).toEqual([]);
    expect(await round(() => answer(() => 0))).toEqual([]);
    expect(chain.strange).toBeUndefined();
    // From one trouble to the next nothing was over.
    expect(over).toEqual(['AnomaPay names contracts that this version does not know']);
  });
});

describe('the programs behind AnomaPay’s contracts', () => {
  const TOGETHER = parseAbi(['function aggregate((address target, bytes callData)[] calls) returns (uint256 blockNumber, bytes[] returnData)']);
  const word = (hex: string): Hex => pad(hex as Hex, { size: 32 });
  /** Nodes that answer with this, one after the other. Nothing: they are down. */
  const nodes = (...said: Array<Hex[] | undefined>) => {
    const asked: Array<{ url: string; to: string; calls: string[] }> = [];
    const fetchFn = (async (url: string, init: { body: string }) => {
      const [{ params: [{ to, data }] }] = JSON.parse(init.body);
      asked.push({ url, to, calls: decodeFunctionData({ abi: TOGETHER, data }).args[0].map((c) => `${c.target.toLowerCase()} ${c.callData}`) });
      const now = said.shift();
      return now ? new Response(JSON.stringify([{ id: 0, result: encodeFunctionResult({ abi: TOGETHER, result: [1n, now] }) }])) : new Response('busy', { status: 503 });
    }) as unknown as typeof fetch;
    return { asked, fetchFn };
  };

  it('are asked for at a public node, both of them and whether the main contract is stopped, in one question', async () => {
    const { asked, fetchFn } = nodes([word(CHECKED_WITH[0]!), word(CHECKED_WITH[1]!), word('0x0')]);
    expect(await behind(known, fetchFn)).toEqual({ programs: CHECKED_WITH, stopped: false });
    const [main, money] = [known.protocolAdapterAddress, known.forwarderAddress].map((a) => a.toLowerCase());
    expect(asked).toEqual([{ url: RECORD_NODES[0], to: MULTICALL, calls: [`${main} ${toFunctionSelector('getImplementation()')}`, `${money} ${toFunctionSelector('getImplementation()')}`, `${main} ${toFunctionSelector('paused()')}`] }]);
    // Another node is asked when the first one is down, or has never heard of these contracts.
    expect(await behind(known, nodes(undefined, [word(OTHER), word(CHECKED_WITH[1]!), word('0x1')]).fetchFn)).toEqual({ programs: [OTHER, CHECKED_WITH[1]], stopped: true });
    expect(await behind(known, nodes(['0x', '0x', '0x'], [word(CHECKED_WITH[0]!), word(CHECKED_WITH[1]!), word('0x0')]).fetchFn)).toMatchObject({ stopped: false });
    await expect(behind(known, nodes(undefined, ['0x', '0x', '0x']).fetchFn)).rejects.toThrow('something else');
    // `toThrow` alone would be content with a failure that is nothing at all.
    await expect(behind(known, async () => Promise.reject(new Error('no node is there')))).rejects.toEqual(new Error('no node is there'));
  });

  it('are news to whoever runs the bot when others stand there, or the contract is stopped: told once, and once more when it is over', async () => {
    const said: string[] = [];
    const operator = new Operator(77, async (_, text) => void said.push(text));
    let now: Behind | undefined = { programs: CHECKED_WITH, stopped: false };
    const round = async (next: typeof now) => {
      now = next;
      for (let i = 0; i < 2; i++) await watchContracts(async () => now ?? Promise.reject(new Error('no node')), operator)();
      return said.splice(0).map((x) => x.replace(/<[^>]+>/g, '').split('\n').join(' '));
    };
    const fine = { programs: CHECKED_WITH, stopped: false };
    expect(await round(fine)).toEqual([]);
    expect(await round({ ...fine, stopped: true })).toEqual([expect.stringMatching(/Anoma has stopped AnomaPay’s contract .*What people have stays where it is/)]);
    // Nobody answers: nothing is taken back.
    expect(await round(undefined)).toEqual([]);
    expect(await round(fine)).toEqual([expect.stringMatching(/AnomaPay’s contract runs again/)]);
    expect(await round({ ...fine, programs: [CHECKED_WITH[0]!, OTHER] })).toEqual([expect.stringMatching(/another program behind AnomaPay’s contracts .*npm run check:chain/)]);
    expect(await round(fine)).toEqual([expect.stringMatching(/the programs that this version was made for/)]);
  });

  it('and all that AnomaPay ever made money with stay known, so that nothing vanishes from sight when it moves on', () => {
    // When this fails, a newer copy of the settings has come: put the new program and contract into `EVER`, and leave the old ones there.
    expect(EVER.programs).toContain(known.transferLogicVerifyingKey.toLowerCase().replace(/^(0x)?/, '0x'));
    expect(EVER.contracts).toContain(known.forwarderAddress.toLowerCase());
  });

  it('the official toolkit and the part of it that this project uses by itself are one version, and one copy', () => {
    const { dependencies } = JSON.parse(readFileSync('package.json', 'utf8'));
    const { packages } = JSON.parse(readFileSync('package-lock.json', 'utf8'));
    const copies = Object.keys(packages).filter((at) => at.endsWith('node_modules/@anomaorg/arm-bindings'));
    expect(copies).toEqual(['node_modules/@anomaorg/arm-bindings']);
    expect(dependencies['@anomaorg/arm-bindings']).toBe(packages['node_modules/@anomaorg/anoma-app-sdk'].dependencies['@anomaorg/arm-bindings']);
    expect(dependencies['@anomaorg/anoma-app-sdk']).toBe(packages['node_modules/@anomaorg/anoma-app-sdk'].version);
  });
});
