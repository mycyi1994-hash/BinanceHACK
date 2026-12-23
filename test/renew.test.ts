// What AnomaPay's server says about its coins and contracts decides what a phone signs, and what
// everybody's balance is counted in. So it is held against what this version knows.
import { describe, expect, it } from 'vitest';
import { renewal } from '../src/bot/renew.js';
import { type ChainSettings, type TokenInfo, OddSettings, SNAPSHOT, chainOf, checkedSettings, findToken, tradableTokens } from '../src/core/config.js';
import { parseIntent } from '../src/core/orders.js';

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

  it('that BNB Chain is switched off changes nothing else', () => {
    for (const off of [answer((c) => (c.enabled = false)), answer((c) => Object.assign(c, { enabled: false, tokens: [] })), answer((c) => (c.chain = 'base'))]) expect(checkedSettings(off)).toEqual({ ...known, enabled: false });
    expect(checkedSettings(answer(() => 0), { ...known, enabled: false }).enabled).toBe(true);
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
    const broken = [null, {}, { symbol: 'BAD:ONE' }, { symbol: '<b>x</b>' }, { symbol: 'two words' }, { symbol: 'x'.repeat(17) }, { address: 'soon' }, { decimals: '18' }, { decimals: -1 }, { decimals: 99 }];
    const now = checkedSettings(answer((c) => c.tokens.push(...broken.map((b, i) => (b && Object.keys(b).length ? { ...c.tokens[0], symbol: `NEW${i}`, address: `0x${String(i).repeat(40)}`, ...b } : b) as TokenInfo))));
    expect(now.tokens.map((t) => t.symbol)).toEqual(known.tokens.map((t) => t.symbol));
    // A new coin that nobody trades yet, without the rest of what an entry has.
    const bare = checkedSettings(answer((c) => c.tokens.push({ symbol: 'BARE', address: OTHER, decimals: 0 } as TokenInfo)));
    expect(coin(bare, 'BARE')).toEqual({ symbol: 'BARE', name: 'BARE', address: OTHER, decimals: 0, swapProviders: [], kind: 'token', feeEnabled: false });
    for (const [most, taken] of [[30, 30], [0, 50], [-5, 50], ['30', 50], [undefined, 50], [12.5, 50]]) expect(checkedSettings(answer((c) => (c.settings = { maxResources: most as number }))).settings, String(most)).toEqual({ maxResources: taken });
  });
});

describe('the bot while it runs', () => {
  it('goes on with what it has when the settings are odd or out of reach, and says so once', async () => {
    const chain = { ...known };
    const said: Array<[string, unknown]> = [];
    let next: () => unknown = () => ({});
    const renew = renewal(chain, async () => next(), (what, why) => said.push([what, why]));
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
    expect(await round(() => answer(() => 0))).toEqual([]);
    expect(await round(() => { throw new Error('451'); })).toEqual([`${none} | 451`]);

    expect(await round(() => answer((c) => (c.enabled = false)))).toEqual([expect.stringMatching(/^AnomaPay has switched BNB Chain off/)]);
    expect(chain).toEqual({ ...known, enabled: false });
    expect(await round(() => answer((c) => (c.protocolAdapterAddress = OTHER)))).toEqual([`AnomaPay names contracts that this version does not know | protocolAdapterAddress ${OTHER}`]);
    expect(chain).toMatchObject({ enabled: true, protocolAdapterAddress: OTHER });
    expect(await round(() => answer((c) => (c.protocolAdapterAddress = OTHER)))).toEqual([]);
    expect(await round(() => answer(() => 0))).toEqual([]);
    expect(chain.strange).toBeUndefined();
  });
});
