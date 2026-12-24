// What anybody finds out about an address, asked of a made-up chain that answers like the real nodes.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { type Entry, FEE, Ledger, type Move, type Named } from '../scripts/walk/ledger.js';
import { type Leg, SNAPSHOT, chainOf } from '../src/core/config.js';
import { inGroups } from '../src/core/format.js';
import { ADDRESS_NODES, BNB_OF, MULTICALL, PAST_NODE, TIME, apart, together, word } from '../src/core/nodes.js';
import { type Found, type LookUpOptions, lookUp, whatIsThis } from '../src/core/onlooker.js';

const chain = chainOf(SNAPSHOT);
const ME = '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd';
const SHOP = '0x2222222222222222222222222222222222222222';
const contract = (symbol: string) => chain.tokens.find((t) => t.symbol === symbol)!.address.toLowerCase();
/** A coin that is on no list, and one that does not even say what it is called. */
const CAKE = '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82';
const NAMELESS = `0x${'9'.repeat(40)}`;
const HEAD = 141_000_000;
const NOW = Date.UTC(2026, 11, 24, 12);
const HOUR = 8_000;
const timeOf = (block: number) => NOW - (HEAD - block) * 450;
const hex = (n: number | bigint) => `0x${n.toString(16)}`;
/** Whole coins as the smallest units of a coin with 18 decimals. */
const wei = (n: number, decimals = 18) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

type Life = Omit<Entry, 'block' | 'from' | 'to' | 'bnb' | 'back'> & { from?: string; to?: string; bnb?: number; back?: number; block?: number };
const pay = (coin: string, n: number, to = SHOP, more = {}): Move => ({ coin: coin.startsWith('0x') ? coin : contract(coin), from: ME, to, units: wei(n), ...more });
const get = (coin: string, n: number, from = SHOP, more = {}): Move => ({ coin: coin.startsWith('0x') ? coin : contract(coin), from, to: ME, units: wei(n), ...more });
/** Money that comes from somebody else. */
const comes = (coin: string, n: number, more = {}): Life => ({ from: SHOP, to: contract(coin), moves: [get(coin, n)], ...more });
const FIRST_BNB: Life = { from: SHOP, to: ME, bnb: 0.05 };

interface Asked { url: string; methods: string[]; params: any[][] }
/** A chain in which this address has led this life, one step an hour unless a block is named, the last an hour ago. */
function world(life: Life[], o: { names?: Record<string, Named>; code?: string } = {}) {
  const asked: Asked[] = [];
  const troubles = new Map<string, Array<() => Response>>();
  const ledger = new Ledger(ME, life.map((e, i) => ({ from: ME, to: SHOP, block: HEAD - (life.length - i) * HOUR, ...e, bnb: wei(e.bnb ?? 0), back: wei(e.back ?? 0) })), { [CAKE]: { symbol: 'Cake' }, ...o.names });
  const blockIn = (tag: string) => {
    const block = tag === 'latest' ? HEAD : Number(tag);
    if (!(block <= HEAD)) throw new Error('header not found');
    return block;
  };
  const about = (whom: string, answer: bigint) => (whom.toLowerCase() === ME ? answer : 0n);
  const answers: Record<string, (p: any[]) => unknown> = {
    eth_getTransactionCount: ([whom, tag]) => hex(about(whom, BigInt(ledger.count(blockIn(tag))))),
    eth_getCode: () => o.code ?? '0x',
    eth_getBalance: ([whom, tag]) => hex(about(whom, ledger.bnb(blockIn(tag)))),
    eth_getBlockByNumber: ([tag, whole]) => {
      const all = ledger.sentIn(blockIn(tag));
      return { number: tag, timestamp: hex(Math.floor(timeOf(Number(tag)) / 1000)), transactions: whole ? all : all.map((t) => t.hash) };
    },
    eth_getTransactionReceipt: ([hash]) => ledger.slip(hash),
    eth_call: ([{ to, data }, tag]) => {
      if (to !== MULTICALL) return ledger.named(to, data);
      const block = blockIn(tag);
      // Multicall3 was written into the chain in March 2022, and says nothing before that.
      if (block < 15_921_452) return '0x';
      const coins = chain.tokens.filter((t) => data.toLowerCase().includes(t.address.slice(2).toLowerCase()));
      expect(data).toBe(together([[MULTICALL, TIME], [MULTICALL, BNB_OF + word(ME)], ...coins.map((t): [string, string] => [t.address, `70a08231${word(ME)}`])]));
      const said = [BigInt(Math.floor(timeOf(block) / 1000)), ledger.bnb(block), ...coins.map((t) => ledger.coin(t.address, block))];
      return `0x${word(block)}${word(64)}${word(said.length)}${said.map((_, i) => word(32 * said.length + 64 * i)).join('')}${said.map((u) => word(32) + word(hex(u))).join('')}`;
    },
  };
  const fetchFn = (async (url: string, init: { body: string }) => {
    const questions = JSON.parse(init.body) as Array<{ id: number; method: string; params: any[] }>;
    asked.push({ url, methods: questions.map((q) => q.method), params: questions.map((q) => q.params) });
    const trouble = troubles.get(url)?.shift();
    if (trouble) return trouble();
    return Response.json(questions.map(({ id, method, params }) => {
      try {
        return { id, result: answers[method](params) };
      } catch (e) {
        return { id, error: { code: -32000, message: (e as Error).message } };
      }
    }).reverse());
  }) as unknown as typeof fetch;
  return { asked, troubles, answers, fetchFn, look: (more: LookUpOptions = {}) => lookUp(ME.toUpperCase().replace('X', 'x'), chain, { fetchFn, ...more }) };
}
/** When the n-th of these many steps was made. */
const at = (n: number, of: number) => timeOf(HEAD - (of - n) * HOUR);
const one = (symbol: string, amount: number): Leg => ({ symbol, amount: expect.closeTo(amount, 6) as unknown as number });

describe('what was put into the field', () => {
  const address = '0xd6809e7fEE86a353986dDda268d081559b722bcC';
  it('is an address, also in a link, in a code, with spaces around it or in it', () => {
    for (const text of [address, `  ${address}\n`, inGroups(address).join(' '), `${address.slice(0, 20)}\r\n${address.slice(20)}`, `\u200b${address}`, `https://bscscan.com/address/${address}#tokentxns`, `ethereum:${address}@56`, `${address}?a=token`])
      expect(whatIsThis(text), text).toEqual({ is: 'address', address: address.toLowerCase() });
  });
  it('is never taken for one when it may be a secret', () => {
    const key = 'ab'.repeat(32);
    for (const text of [key, `0x${key}`, `${key.slice(0, 40)}\n${key.slice(40)}`, `0x${key.slice(0, 40)} ${key.slice(40)}`, `my key: ${key}`, `https://bscscan.com/tx/0x${key}`]) expect(whatIsThis(text).is, text).toBe('key');
    const words = 'legal winner thank year wave sausage worth useful legal winner thank yellow';
    for (const text of [words, words.toUpperCase(), words.split(' ').map((w, i) => `${i + 1}. ${w}`).join('\n'), `${words} ${words}`, '가격 가끔 가난 가능 가득 가르침 가뭄 가방 가상 가슴 가운데 가을']) expect(whatIsThis(text).is, text).toBe('words');
  });
  it('is told apart otherwise, so that the page can say what is wrong with it', () => {
    expect(whatIsThis(' \n').is).toBe('nothing');
    expect(whatIsThis('4tFMwmRWqasXxK7ShGFYANVpyy8QaGDHdzwcoPjkU9At8qx6mNN9XeemL3ASWZMkxrxnfjSb7h8thsPtcUhNMPut5thmC9DAwkc2h9eYGxYKnznmV72Lu2fAaCQanpMhaZi4DX5pdGM158swe9MGdJDxv1bZCcMAqVYvCaH6jSh6cPZZAe86Ngei').is).toBe('anomapay');
    for (const text of ['0x', address.slice(0, -1), `${address}1`, `${address} 12`]) expect(whatIsThis(text).is, text).toBe('length');
    for (const text of ['somebody.eth', 'some-body.bnb', '누군가.bnb']) expect(whatIsThis(text).is, text).toBe('name');
    for (const text of ['hello', 'who is this', '1A1zP1eP5QGefi2DMPTfTL5SLmv7DivfNa']) expect(whatIsThis(text).is, text).toBe('else');
  });
});

describe('looking up an address', () => {
  it('finds the last three trades and payments, and the money that came in, newest first', async () => {
    const { look, asked } = world([
      FIRST_BNB,
      comes('USDT', 100),
      { moves: [pay('USDT', 3), get('PEPE', 742_500)] },
      { moves: [pay('USDT', 25), get(CAKE, 8.1)] },
      { bnb: 0.01, moves: [get('FLOKI', 0, SHOP, { units: wei(12_345, 9) })] },
      // It only allows something, and moves nothing.
      { to: contract('USDT') },
      { moves: [pay('USDT', 40)] },
    ]);
    expect(await look()).toEqual({
      sent: 5,
      holds: [one('USDT', 32), one('PEPE', 742_500), one('WBNB', 0.04 - 5 * Number(FEE) / 1e18), { symbol: 'FLOKI', amount: 12_345 }].sort((a, b) => chain.tokens.findIndex((t) => t.symbol === a.symbol) - chain.tokens.findIndex((t) => t.symbol === b.symbol)),
      past: {
        since: at(2, 7),
        did: [
          { at: at(6, 7), paid: [one('USDT', 40)], got: [] },
          { at: at(4, 7), paid: [one('WBNB', 0.01)], got: [{ symbol: 'FLOKI', amount: 12_345 }] },
          { at: at(3, 7), paid: [one('USDT', 25)], got: [one('Cake', 8.1)] },
        ],
        came: [
          { at: expect.closeTo(at(1, 7), -5), paid: [], got: [one('USDT', 100)] },
          { at: expect.closeTo(at(0, 7), -5), paid: [], got: [one('WBNB', 0.05)] },
        ],
      },
    });
    // Nobody else hears of the address, and nothing is asked that only one company knows how to answer.
    expect(new Set(asked.map((a) => a.url))).toEqual(new Set([PAST_NODE]));
    expect([...new Set(asked.flatMap((a) => a.methods))].filter((m) => !m.startsWith('eth_'))).toEqual([]);
    expect(asked.flatMap((a) => a.methods).length).toBeLessThan(700);
  });

  it('reads no more transactions than it needs, and never all of somebody who sends many at once', async () => {
    const read = async (life: Life[]) => {
      const { look, asked } = world(life);
      const { past } = await look();
      return { past, slips: asked.flatMap((a) => a.methods).filter((m) => m === 'eth_getTransactionReceipt').length };
    };
    const pays = [40, 3, 2, 1].map((n): Life => ({ moves: [pay('USDT', n)] }));
    const { past, slips } = await read([FIRST_BNB, comes('USDT', 100), ...pays]);
    expect(past!.did.map((d) => d.paid)).toEqual([[one('USDT', 1)], [one('USDT', 2)], [one('USDT', 3)]]);
    expect(slips).toBe(3);
    const many = await read([FIRST_BNB, ...Array.from({ length: 40 }, (): Life => ({ to: contract('USDT'), block: HEAD - 90 }))]);
    expect([many.past!.didOf, many.slips]).toEqual([6, 6]);
  });

  it('tells what lies there now before it has read the past', async () => {
    const { look, asked } = world([FIRST_BNB, comes('USDT', 100), { moves: [pay('USDT', 40)] }]);
    let first: Found | undefined;
    const all = await look({ first: (found) => ((first = found), expect(asked).toHaveLength(1)) });
    expect(first).toEqual({ sent: 1, holds: all.holds });
    expect(all.past!.did).toHaveLength(1);
  });

  it('tells what lies there now, with BNB in both its forms as one', async () => {
    const { look } = world([{ from: SHOP, to: ME, bnb: 0.5 }, comes('WBNB', 0.25), comes('USDT', 12.34567), { from: SHOP, moves: [get('FLOKI', 0, SHOP, { units: wei(1.5, 9) })] }]);
    expect((await look()).holds).toEqual([one('USDT', 12.34567), one('WBNB', 0.75), one('FLOKI', 1.5)]);
  });

  it('sees what was sold for BNB, although BNB from a contract is written down nowhere', async () => {
    const sale = (n: number, more: Life = {}): Life => ({ moves: [pay(CAKE, n)], ...more });
    const { look } = world([FIRST_BNB, { from: SHOP, moves: [get(CAKE, 20)] }, sale(8.1, { back: 0.0213 }), sale(2)]);
    const [last, first] = (await look()).past!.did;
    expect(last).toMatchObject({ paid: [one('Cake', 2)], got: [] });
    expect(first).toMatchObject({ paid: [one('Cake', 8.1)], got: [one('WBNB', 0.0213)] });
    // Two in one block: which of them the BNB came from, the balance does not tell.
    const twice = world([FIRST_BNB, { from: SHOP, moves: [get(CAKE, 20)] }, sale(8.1, { back: 0.0213, block: HEAD - 90 }), sale(2, { block: HEAD - 90 })]);
    expect((await twice.look()).past!.did.map((d) => [d.paid, d.got])).toEqual([[[one('Cake', 2)], []], [[one('Cake', 8.1)], []]]);
  });

  it('takes back what came back: the rest of the BNB, and a coin that only went round', async () => {
    const { look } = world([FIRST_BNB, comes('USDT', 100), { moves: [pay('USDT', 10), get('USDT', 0.5), get('PEPE', 5)] }, { moves: [pay('USDT', 10), get('USDT', 10), pay('PEPE', 2), get('PEPE', 2)] }, { bnb: 0.01, back: 0.004, moves: [get('PEPE', 7)] }]);
    expect((await look()).past!.did.map(({ paid, got }) => ({ paid, got }))).toEqual([{ paid: [one('WBNB', 0.006)], got: [one('PEPE', 7)] }, { paid: [one('USDT', 9.5)], got: [one('PEPE', 5)] }]);
    // A coin of which nobody can say how much it was is no exception.
    const lent = world([FIRST_BNB, { from: SHOP, moves: [get(NAMELESS, 3)] }, comes('USDT', 100), { moves: [pay('USDT', 10), pay(NAMELESS, 3), get(NAMELESS, 3)] }]);
    expect((await lent.look()).past!.did.map((d) => [d.paid, d.got])).toEqual([[[one('USDT', 10)], []]]);
  });

  it('knows the day an address was used first, however long ago that was', async () => {
    for (const block of [HEAD - 200, HEAD - 3_000_000, 40_000_000, 1_000_000]) {
      const { look } = world([{ ...FIRST_BNB, block: block - 100 }, { to: contract('USDT'), block }, ...Array.from({ length: 12 }, (_, i): Life => ({ to: contract('USDT'), block: Math.floor(block + ((HEAD - block) * (i + 1)) / 14) }))]);
      expect(Math.abs((await look()).past!.since! - timeOf(block)), String(block)).toBeLessThanOrEqual(86_400_000);
    }
    // Nothing was ever sent from there: then it is the day of the first money, if that was found.
    const first = { ...comes('USDT', 5), block: HEAD - 900_000 };
    for (const [more, since] of [[1, timeOf(first.block)], [2, timeOf(first.block)], [3, undefined]] as const) {
      const { past } = await world([first, ...Array(more).fill(comes('USDT', 5))]).look();
      expect(past!.since, `${more} more`).toEqual(since && expect.closeTo(since, -5));
    }
  });

  it('tells the last three times that money came in', async () => {
    const { look } = world([1, 2, 3, 4, 5].map((n) => comes('USDT', n)));
    expect((await look()).past).toEqual({ did: [], came: [5, 4, 3].map((n) => ({ at: expect.closeTo(at(n - 1, 5), -5), paid: [], got: [one('USDT', n)] })), glance: true });
  });

  it('tells what somebody was paid for a step of their own as money that came in', async () => {
    const { look } = world([FIRST_BNB, comes('USDT', 100), { moves: [get('USDC', 7)] }, { moves: [pay('USDT', 1)] }]);
    expect((await look()).past!.came.map((d) => d.got)).toEqual([[one('USDC', 7)], [one('USDT', 100)], [one('WBNB', 0.05)]]);
  });

  it('sees what somebody else fetched who was allowed to, like a swap that its owner has only signed', async () => {
    const { look } = world([
      FIRST_BNB,
      comes('USDT', 100),
      { to: contract('USDT') },
      { from: SHOP, moves: [pay('USDT', 25), get('PEPE', 6_000_000)] },
      comes('USDC', 7),
      { from: SHOP, moves: [pay('PEPE', 2_000_000), get('WBNB', 0.009)] },
      { moves: [pay('USDT', 40)] },
      { from: SHOP, moves: [pay('USDC', 7)] },
    ]);
    const { past, sent } = await look();
    expect(sent).toBe(2);
    expect(past!.did.map(({ paid, got }) => ({ paid, got }))).toEqual([
      { paid: [one('USDC', 7)], got: [] },
      { paid: [one('USDT', 40)], got: [] },
      { paid: [one('PEPE', 2_000_000)], got: [one('WBNB', 0.009)] },
    ]);
    expect(past!.came.map((d) => d.got)).toEqual([[one('USDC', 7)], [one('USDT', 100)], [one('WBNB', 0.05)]]);
    expect(past!.did.map((d) => d.at)).toEqual([expect.closeTo(at(7, 8), -5), at(6, 8), expect.closeTo(at(5, 8), -5)]);
  });

  it('finds money that came in also when it lies behind many things that somebody else fetched', async () => {
    const fetched = (block: number): Life => ({ from: SHOP, moves: [pay('USDT', 5)], block });
    const life = [{ ...FIRST_BNB, block: HEAD - 9_000_000 }, { ...comes('USDT', 100), block: HEAD - 8_000_000 }, fetched(HEAD - 4_000_000), { ...comes('USDC', 7), block: HEAD - 3_999_000 }, ...[900_000, 90_000, 9_000].map((ago) => fetched(HEAD - ago))];
    const { past } = await world(life).look();
    expect(past!.did.map((d) => d.paid)).toEqual(Array(3).fill([one('USDT', 5)]));
    expect(past!.came.map((d) => d.got)).toEqual([[one('USDC', 7)], [one('USDT', 100)], [one('WBNB', 0.05)]]);
  });

  it('does not call the one side of a swap money that came in, when the other side came and went', async () => {
    const swap: Life = { from: SHOP, moves: [pay('USDT', 5), get('PEPE', 1000)] };
    const { past } = await world([FIRST_BNB, comes('USDT', 10), swap, swap]).look();
    expect(past!.did.map((d) => [d.paid, d.got])).toEqual(Array(2).fill([[one('USDT', 5)], [one('PEPE', 1000)]]));
    expect(past).toMatchObject({ came: [{ got: [one('WBNB', 0.05)] }], glance: true });
  });

  it('says when there is more than it has read', async () => {
    const nothing: Life = { to: contract('USDT') };
    // The last six say nothing, and what was before them was not read.
    const many = world([FIRST_BNB, comes('USDT', 100), { moves: [pay('USDT', 40)] }, ...Array(9).fill(nothing)]);
    expect((await many.look()).past).toMatchObject({ did: [], didOf: 6, glance: true });
    // All six were read, and that is all there is.
    const { past } = await world([FIRST_BNB, ...Array(6).fill(nothing)]).look();
    expect(past).toMatchObject({ did: [], came: [{ got: [one('WBNB', 0.05)] }] });
    expect(past).not.toHaveProperty('didOf');
    expect(past).not.toHaveProperty('glance');
    // What lay there already when the first question can be asked came in before.
    const early = { ...comes('USDT', 5), block: 9_000_000 };
    expect((await world([early]).look()).past).toEqual({ did: [], came: [], glance: true });
    expect((await world([early, comes('USDT', 5)]).look()).past).toEqual({ did: [], came: [{ at: expect.closeTo(at(1, 2), -5), paid: [], got: [one('USDT', 5)] }], glance: true });
  });

  it('says nothing of one that failed', async () => {
    const { look } = world([FIRST_BNB, comes('USDT', 100), { moves: [pay('USDT', 3), get('PEPE', 9)] }, { bnb: 0.01, moves: [pay('USDT', 50)], failed: true }]);
    expect((await look()).past!.did.map((d) => d.paid)).toEqual([[one('USDT', 3)]]);
    // Nor when it shares its block with another one, so that the balance does not tell what became of it.
    const block = HEAD - 90;
    const both = world([FIRST_BNB, comes('USDT', 100), { bnb: 0.01, failed: true, block }, { moves: [pay('USDT', 3)], block }]);
    expect((await both.look()).past!.did.map((d) => d.paid)).toEqual([[one('USDT', 3)]]);
  });

  it('takes a picture for no money, whichever way it went', async () => {
    const picture = { picture: true, units: 4711n };
    const { look } = world([FIRST_BNB, comes('USDT', 100), { moves: [pay('USDT', 20), get(NAMELESS, 0, SHOP, picture)] }, { moves: [pay(NAMELESS, 0, SHOP, picture)] }]);
    expect((await look()).past!.did.map(({ paid, got }) => ({ paid, got }))).toEqual([{ paid: [one('USDT', 20)], got: [] }]);
  });

  it('tells nothing of the crumbs that a trade leaves behind', async () => {
    const crumbs = [get('USDT', 0.00001), get('WBNB', 0.00001)];
    const { look } = world([FIRST_BNB, comes('USDC', 25), { moves: [pay('USDC', 25), get(CAKE, 8.1), ...crumbs] }, { moves: crumbs }]);
    expect((await look()).past).toMatchObject({ did: [{ paid: [one('USDC', 25)], got: [one('Cake', 8.1)] }], came: [{ got: [one('USDC', 25)] }, { got: [one('WBNB', 0.05)] }] });
  });

  it('does not take a change of form for a trade, nor money sent to oneself', async () => {
    const { look } = world([{ from: SHOP, to: ME, bnb: 2 }, comes('USDT', 5), { to: contract('WBNB'), bnb: 0.5 }, { to: ME, bnb: 0.5 }, { moves: [{ coin: contract('USDT'), from: ME, to: ME, units: wei(5) }] }]);
    expect((await look()).past).toMatchObject({ did: [], came: [{ got: [one('USDT', 5)] }, { got: [one('WBNB', 2)] }] });
  });

  it('leaves out what strangers write into the record of an address', async () => {
    const lie = { lie: true };
    const { look } = world([
      FIRST_BNB,
      { moves: [pay('WBNB', 0)] },
      // A coin of their own that claims to have been sent from here.
      { from: SHOP, moves: [pay(CAKE, 205, SHOP, lie)] },
      // A gift nobody asked for, and dust.
      { from: SHOP, moves: [get(CAKE, 1_000_000)] },
      { from: SHOP, moves: [get('USDT', 0.00001)] },
      { from: SHOP, to: ME, bnb: 0.00001 },
    ]);
    expect((await look()).past).toMatchObject({ did: [], came: [{ got: [one('WBNB', 0.05)] }] });
  });

  it('calls a coin by its contract when its name is made to mislead', async () => {
    const paid = async (its: Named | undefined, n = 205) => (await world([FIRST_BNB, { from: SHOP, moves: [get(CAKE, n)] }, { moves: [pay(CAKE, n)] }], { names: { [CAKE]: its! } }).look()).past!.did[0].paid;
    for (const symbol of ['USDT', 'usdt', '$PEPE', 'BNB', 'UЅDТ', 'visit t.me/gift', 'claim.xyz', '', 'ABCDEFGHIJKLM', '\u202eTDSU']) expect(await paid({ symbol }), symbol).toEqual([{ symbol: CAKE, amount: 0 }]);
    // Nor does it say how much there is of a coin that does not tell, or that has made up a number without end.
    expect(await paid(undefined)).toEqual([{ symbol: CAKE, amount: 0 }]);
    expect(await paid({ symbol: 'CAKE', decimals: 40 })).toEqual([{ symbol: CAKE, amount: 0 }]);
    expect(await paid({ symbol: 'CAKE' }, 1e15)).toEqual([{ symbol: CAKE, amount: 0 }]);
    for (const symbol of ['CAKE', '$WIF', 'Cake-LP', '币安火种', '도지2']) expect(await paid({ symbol }), symbol).toEqual([one(symbol, 205)]);
    expect(await paid({ symbol: 'MKR', old: true, decimals: 9 })).toEqual([one('MKR', 205e9)]);
  });

  it('asks only as many coins for their names as have room, and tells those of the list first', async () => {
    const odd = Array.from({ length: 40 }, (_, i) => `0x${(0xabc000 + i).toString(16).padStart(40, '1')}`);
    const names = Object.fromEntries(odd.map((c, i) => [c, { symbol: `ODD${i}` }]));
    const { look, asked } = world([FIRST_BNB, { from: SHOP, moves: [...odd.map((c) => get(c, 2)), get('USDT', 30)] }, { moves: [...odd.map((c) => pay(c, 2)), pay('USDT', 30)] }], { names });
    const [{ paid }] = (await look()).past!.did;
    expect(paid).toHaveLength(41);
    expect(paid.slice(0, 4)).toEqual([one('USDT', 30), one('ODD0', 2), one('ODD1', 2), one('ODD2', 2)]);
    expect(paid.slice(4).every((l) => odd.includes(l.symbol) && !l.amount)).toBe(true);
    expect(asked.flatMap((a) => a.params).filter(([q]) => odd.includes(q?.to))).toHaveLength(6);
  });

  it('shows of a program only what lies there, and all of an address that borrows the code of one', async () => {
    const life = [FIRST_BNB, comes('USDT', 5), { moves: [pay('USDT', 2)] }];
    const program = world(life, { code: '0x6080604052' });
    expect(await program.look()).toEqual({ holds: expect.arrayContaining([one('USDT', 3)]) });
    expect(program.asked).toHaveLength(1);
    expect(await world(life, { code: `0xef0100${'ab'.repeat(20)}` }).look()).toMatchObject({ sent: 1, past: { did: [{ paid: [one('USDT', 2)] }] } });
    const nobody = world([]);
    expect(await nobody.look()).toEqual({ sent: 0, holds: [] });
    expect(nobody.asked).toHaveLength(1);
  });

  it('asks nobody about the past when only the present is wanted', async () => {
    const { look, asked } = world([FIRST_BNB, comes('USDT', 1)]);
    expect(await look({ past: false })).toEqual({ sent: 0, holds: expect.arrayContaining([one('USDT', 1)]) });
    expect(asked.map((a) => a.url)).toEqual([ADDRESS_NODES[0]]);
  });

  it('finds in any life what really was in it', async () => {
    let seed = 7;
    const dice = () => ((seed = (seed * 48_271) % 2_147_483_647) / 2_147_483_647);
    for (let nth = 0; nth < 60; nth++) {
      const life: Life[] = [];
      let [block, usdt, pepe] = [16_000_000 + Math.floor(dice() ** 3 * 120_000_000), 0, 0];
      const steps = Math.floor(dice() * 14);
      for (let i = 0; i < steps && block < HEAD - 1000; i++) {
        const what = dice();
        if (!i) life.push({ ...FIRST_BNB, block });
        else if (what < 0.3) (life.push({ ...comes('USDT', 10 * i), block }), (usdt += 10 * i));
        else if (what < 0.5) life.push({ to: contract('USDT'), block });
        // One in four is carried out by somebody else.
        else if (what < 0.8 && usdt >= 5) (life.push({ ...(dice() < 0.25 && { from: SHOP }), moves: [pay('USDT', 5), get('PEPE', 1000 + i)], block }), (usdt -= 5), (pepe += 1000 + i));
        else if (pepe) (life.push({ moves: [pay('PEPE', pepe)], back: 0.01, block }), (pepe = 0));
        // Often a minute later, and sometimes a year.
        block += 100 + Math.floor((HEAD - block) * dice() ** 8);
      }
      const { look, asked } = world(life);
      const { past = { did: [], came: [] }, sent } = await look();
      const own = life.filter((e) => !e.from).reverse();
      const traded = (e: Life) => e.moves?.some((m) => m.from === ME);
      const read = own.slice(0, own.slice(0, 3).filter(traded).length === 3 ? 3 : 6).filter(traded);
      expect(sent, `life ${nth}`).toBe(own.length);
      // The last ones of its own to the second, and those that somebody else carried out to the half minute.
      const did = [...read, ...life.filter((e) => e.from && traded(e))].sort((a, b) => b.block! - a.block!).slice(0, 3);
      if (!past.glance) expect(past.did, `life ${nth}`).toHaveLength(did.length);
      for (const [i, d] of past.did.entries()) {
        const real = past.glance ? life.filter(traded).find((e) => Math.abs(d.at - timeOf(e.block!)) <= 64 * 450)! : did[i];
        expect(Math.abs(d.at - timeOf(real.block!)), `life ${nth}, deed ${i}`).toBeLessThanOrEqual(real.from ? 64 * 450 : 1000);
        expect([d.paid.length, d.got.length], `life ${nth}, deed ${i}`).toEqual([1, 1]);
      }
      // Each arrival is told with its amount, or together with others of the same half minute.
      const arrivals = life.filter((e) => e.from && !traded(e)).reverse().map((e) => ({ at: timeOf(e.block!), n: e.bnb ?? Number(e.moves![0].units) / 1e18 }));
      const told = past.came.map((d) => ({ at: d.at, n: d.got.reduce((n, l) => n + l.amount, 0) }));
      for (const c of told) expect(arrivals.some((a) => c.at > a.at - 1000 && c.at - a.at <= 64 * 450 && Math.abs(c.n - a.n) < 1e-6), `life ${nth}: ${JSON.stringify([c, arrivals])}`).toBe(true);
      if (!past.glance) expect(told, `life ${nth}`).toHaveLength(Math.min(3, arrivals.length));
      expect(asked.flatMap((a) => a.methods).length, `life ${nth}`).toBeLessThan(700);
    }
  }, 60_000);

  describe('when a node does not want to answer', () => {
    beforeEach(() => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] }));
    afterEach(() => vi.useRealTimers());
    const soon = async <T>(answer: Promise<T>) => {
      const done = answer.then((value) => ({ value }), (error) => ({ error }));
      await vi.advanceTimersByTimeAsync(60_000);
      return done as Promise<{ value?: T; error?: Error }>;
    };
    const busy = [
      () => new Response('slow down', { status: 429 }),
      () => Response.json([{ id: 0, error: { code: 429, message: 'exceeded' } }]),
      () => Response.json({ id: null, error: { code: -32000, message: 'Your request has been rate-limited' } }),
    ];
    const LIFE = [FIRST_BNB, comes('USDT', 41), { moves: [pay('USDT', 40)] }];
    const LEFT = { sent: 1, holds: expect.arrayContaining([one('USDT', 1)]) };

    it('asks again a little later while the node is too busy', async () => {
      const { look, asked, troubles } = world(LIFE);
      troubles.set(PAST_NODE, [...busy]);
      expect((await soon(look())).value!.past!.did).toHaveLength(1);
      expect(asked.every((a) => a.url === PAST_NODE)).toBe(true);
    });

    it('asks again when the next of its machines has not heard of the newest block yet', async () => {
      const { look, asked, answers } = world(LIFE);
      const right = answers.eth_getTransactionCount;
      let behind = 3;
      answers.eth_getTransactionCount = (p) => {
        if (p[1] !== 'latest' && Number(p[1]) > HEAD - 5 && behind-- > 0) throw new Error('header not found');
        return right(p);
      };
      expect((await soon(look())).value!.past!.did).toHaveLength(1);
      expect(behind).toBeLessThan(0);
      expect(new Set(asked.map((a) => a.url))).toEqual(new Set([PAST_NODE]));
    });

    it('gives up the past after half a minute, and asks nothing more about it', async () => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
      const { look, asked, fetchFn } = world(LIFE);
      const start = performance.now();
      const slowly = (async (url: string, init: RequestInit) => {
        const answer = await fetchFn(url, init);
        if (asked.length > 1) await new Promise((ok) => setTimeout(ok, 7_000));
        return answer;
      }) as typeof fetch;
      const done = look({ fetchFn: slowly }).then((found) => ({ found, after: performance.now() - start, questions: asked.length }));
      await vi.advanceTimersByTimeAsync(120_000);
      expect(await done).toMatchObject({ found: LEFT, after: 30_000 });
      expect((await done).found).not.toHaveProperty('past');
      expect(asked).toHaveLength((await done).questions);
    });

    it('gives it a little more time each time', async () => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
      const { look, troubles, asked } = world([]);
      const start = performance.now();
      const when: number[] = [];
      troubles.set(PAST_NODE, Array.from({ length: 4 }, () => () => (when.push(performance.now() - start), new Response('', { status: 429 }))));
      expect((await soon(look())).value).toEqual({ sent: 0, holds: [] });
      expect(when).toEqual([0, 350, 1050, 2100]);
      expect(asked.map((a) => a.url)).toEqual([...Array(4).fill(PAST_NODE), ADDRESS_NODES[0]]);
    });

    it('asks others about the present when it does not even tell that', async () => {
      const broken = [() => new Response('', { status: 500 }), () => { throw new TypeError('no way through'); }, () => Response.json([]), () => Response.json({ id: 0, error: { code: -32601, message: 'no such method' } })];
      for (const trouble of [...broken.map((x) => [x]), [...busy, ...busy]]) {
        const { look, asked, troubles } = world(LIFE);
        troubles.set(PAST_NODE, trouble);
        troubles.set(ADDRESS_NODES[0], [() => new Response('', { status: 503 })]);
        expect((await soon(look())).value).toEqual(LEFT);
        expect(asked.slice(-2).map((a) => a.url)).toEqual(ADDRESS_NODES.slice(0, 2));
      }
    });

    it('tells the present alone when the past is not told to its end, and then nobody else hears of the address', async () => {
      const { asked: whole, look: well } = world(LIFE);
      await soon(well());
      for (let nth = 1; nth < whole.length; nth++) {
        const { look, asked, troubles } = world(LIFE);
        const down = () => new Response('', { status: 500 });
        troubles.set(PAST_NODE, []);
        const queue = { shift: () => (asked.length === nth + 1 ? down : undefined) };
        troubles.set(PAST_NODE, queue as unknown as Array<() => Response>);
        const { past, ...rest } = (await soon(look())).value!;
        expect(rest, `question ${nth}`).toEqual(LEFT);
        // A name that is not told is no reason to give up everything else.
        expect(past, `question ${nth}`).toBeUndefined();
        expect(new Set(asked.map((a) => a.url))).toEqual(new Set([PAST_NODE]));
      }
    });

    it('does not take something else for an answer', async () => {
      for (const [method, odd] of [['eth_getBlockByNumber', {}], ['eth_getBlockByNumber', { transactions: 'none' }], ['eth_getTransactionReceipt', { status: '0x1' }], ['eth_getTransactionReceipt', null], ['eth_getBalance', 'much'], ['eth_getTransactionCount', null]] as const) {
        const { look, answers } = world(LIFE);
        const right = answers[method];
        answers[method] = (p) => (p[1] === 'latest' ? right(p) : odd);
        expect((await soon(look())).value, `${method} ${JSON.stringify(odd)}`).toEqual(LEFT);
      }
    });

    it('says so when nobody answers at all', async () => {
      const { look, asked, troubles } = world([]);
      for (const url of [PAST_NODE, ...ADDRESS_NODES]) troubles.set(url, [() => new Response('', { status: 502 })]);
      expect((await soon(look())).error!.message).toBe('a node refused: 502');
      expect(asked.map((a) => a.url)).toEqual([PAST_NODE, ...ADDRESS_NODES]);
      for (const url of ADDRESS_NODES) troubles.set(url, [() => Response.json([{ id: 0, error: { code: -32601, message: 'no such method' } }])]);
      expect((await soon(look({ past: false }))).error!.message).toBe('no such method');
    });
  });
});

describe('several questions in one', () => {
  it('are read back in their order, and what a contract does not answer stays empty', () => {
    const said = [word(7), '', word(1) + word(2)];
    const places = [0, 64, 96].map((x) => word(96 + x));
    const answer = `0x${word(99)}${word(64)}${word(3)}${places.join('')}${said.map((s) => word(s.length / 2) + s).join('')}`;
    expect(apart(answer, 3)).toEqual({ block: 99, said });
    for (const odd of [undefined, '0x', '0xzz', answer.slice(0, -2), answer.slice(0, 200)]) expect(() => apart(odd, 3), String(odd).slice(0, 20)).toThrow('a node answered with something else');
    expect(() => apart(answer, 2)).toThrow('a node answered with something else');
  });
  it('are written the way the contract wants them', () => {
    // Taken from a question that Multicall3 on BNB Chain has answered.
    expect(together([[MULTICALL, TIME]])).toBe(`0x252dba42${word(32)}${word(1)}${word(32)}${word(MULTICALL)}${word(64)}${word(4)}0f28c97d${'0'.repeat(56)}`);
  });
});
