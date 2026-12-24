// What anybody finds out about an address, asked of a made-up chain that answers like the real nodes.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { inGroups } from '../src/core/format.js';
import { ADDRESS_NODES, BNB_OF, MULTICALL, PAST_NODE, TIME, apart, together, word } from '../src/core/nodes.js';
import { lookUp, whatIsThis } from '../src/core/onlooker.js';

const chain = chainOf(SNAPSHOT);
const ME = '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd';
const SHOP = '0x2222222222222222222222222222222222222222';
const contract = (symbol: string) => chain.tokens.find((t) => t.symbol === symbol)!.address.toLowerCase();
/** A coin that is on no list. */
const CAKE = '0x0e09fabb73bd3ade0a17ecc321fd13a19e81ce82';
const T0 = Date.UTC(2026, 11, 20, 12);
const hex = (n: number | bigint) => `0x${n.toString(16)}`;
/** Whole coins as the smallest units of a coin with 18 decimals. */
const wei = (n: number, decimals = 18) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

interface Move {
  coin: string;
  from: string;
  to: string;
  n: number;
  decimals?: number;
  /** What the coin calls itself. */
  name?: string;
  /** Nobody knows how much it is. */
  unknown?: boolean;
}
interface Tx {
  from?: string;
  to?: string;
  bnb?: number;
  moves?: Move[];
  /** BNB that a contract pays out to the address: it leaves no transfer behind. */
  back?: number;
}
const pay = (coin: string, n: number, to = SHOP, more = {}): Move => ({ coin, from: ME, to, n, ...more });
const get = (coin: string, n: number, from = SHOP, more = {}): Move => ({ coin, from, to: ME, n, ...more });

/** A chain with these transactions, oldest first, one an hour. */
function world(txs: Tx[], o: { holds?: Record<string, bigint>; bnb?: bigint; code?: string; count?: number } = {}) {
  const asked: Array<{ url: string; methods: string[] }> = [];
  const troubles = new Map<string, Array<() => Response>>();
  const all = txs.map((t, i) => ({ from: ME, to: SHOP, ...t, block: 141_000_000 + 8000 * i, hash: `0x${(i + 1).toString(16).padStart(64, '0')}`, at: T0 + i * 3_600_000 }));
  const transfers = all.flatMap((t) => {
    const same = { blockNum: hex(t.block), hash: t.hash, metadata: { blockTimestamp: new Date(t.at).toISOString() } };
    return [
      { ...same, from: t.from, to: t.to, value: t.bnb ?? 0, asset: 'BNB', category: 'external', rawContract: { value: hex(wei(t.bnb ?? 0)), address: null, decimal: '0x12' } },
      ...(t.moves ?? []).map((m) => ({ ...same, from: m.from, to: m.to, value: m.unknown ? null : m.n, asset: m.name ?? 'any name', category: 'erc20', rawContract: { value: hex(wei(m.n, m.decimals)), address: m.coin, decimal: hex(m.decimals ?? 18) } })),
    ];
  });
  const answers: Record<string, (p: any[]) => unknown> = {
    eth_getTransactionCount: () => hex(o.count ?? all.filter((t) => t.from === ME).length),
    eth_getCode: () => o.code ?? '0x',
    // BNB after that block, on top of a lot.
    eth_getBalance: ([, block]) => hex(10n ** 20n + all.filter((t) => t.block <= Number(block)).reduce((sum, t) => sum + wei(t.back ?? 0) - 21_000n * 10n ** 8n, 0n)),
    eth_call: ([{ data }]) => {
      const many = chain.tokens.length + 1;
      expect(data).toBe(together([[MULTICALL, BNB_OF + word(ME)], ...chain.tokens.map((t): [string, string] => [t.address, `70a08231${word(ME)}`])]));
      const units = [o.bnb ?? 0n, ...chain.tokens.map((t) => o.holds?.[t.symbol] ?? 0n)];
      return `0x${word(141_000_000)}${word(64)}${word(many)}${units.map((_, i) => word(32 * many + 64 * i)).join('')}${units.map((u) => word(32) + word(`0x${u.toString(16)}`)).join('')}`;
    },
    alchemy_getAssetTransfers: ([q]) => {
      const found = transfers.filter((t) => (!q.fromAddress || t.from === q.fromAddress) && (!q.toAddress || t.to === q.toAddress) && q.category.includes(t.category) && (!q.excludeZeroValue || t.value !== 0));
      return { transfers: (q.order === 'desc' ? found.reverse() : found).slice(0, Number(q.maxCount)) };
    },
  };
  const fetchFn = (async (url: string, init: { body: string }) => {
    const questions = JSON.parse(init.body) as Array<{ id: number; method: string; params: any[] }>;
    asked.push({ url, methods: questions.map((q) => q.method) });
    const trouble = troubles.get(url)?.shift();
    if (trouble) return trouble();
    return Response.json(questions.map(({ id, method, params }) => ({ id, result: answers[method](params) })).reverse());
  }) as unknown as typeof fetch;
  return { asked, troubles, answers, look: (more = {}) => lookUp(ME.toUpperCase().replace('X', 'x'), chain, { fetchFn, ...more }) };
}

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
      { from: SHOP, to: ME, bnb: 0.05 },
      { from: SHOP, to: contract('USDT'), moves: [get(contract('USDT'), 100)] },
      { moves: [pay(contract('USDT'), 3), get(contract('PEPE'), 742_500)] },
      { moves: [pay(contract('USDT'), 25), get(CAKE, 8.1, SHOP, { name: 'CAKE' })] },
      { bnb: 0.01, moves: [get(contract('FLOKI'), 12_345, SHOP, { decimals: 9 })] },
      { moves: [] },
      { moves: [pay(contract('USDT'), 40)] },
    ]);
    const at = (i: number) => T0 + i * 3_600_000;
    const usdt = (amount: number) => ({ symbol: 'USDT', amount });
    expect(await look()).toEqual({
      sent: 5,
      holds: [],
      past: {
        since: T0,
        did: [
          { at: at(6), paid: [usdt(40)], got: [] },
          { at: at(4), paid: [{ symbol: 'WBNB', amount: 0.01 }], got: [{ symbol: 'FLOKI', amount: 12_345 }] },
          { at: at(3), paid: [usdt(25)], got: [{ symbol: 'CAKE', amount: 8.1 }] },
        ],
        came: [
          { at: at(1), paid: [], got: [usdt(100)] },
          { at: at(0), paid: [], got: [{ symbol: 'WBNB', amount: 0.05 }] },
        ],
      },
    });
    // Only where nothing came back it is asked once more: was that sold for BNB?
    expect(asked.map((a) => a.url)).toEqual([PAST_NODE, PAST_NODE]);
    expect(asked[1].methods).toEqual(['eth_getBalance', 'eth_getBalance']);
  });

  it('tells what lies there now, with BNB in both its forms as one', async () => {
    const { look } = world([], { bnb: 5n * 10n ** 17n, holds: { WBNB: 25n * 10n ** 16n, USDT: 1_234_567n * 10n ** 13n, FLOKI: 1_500_000_000n } });
    expect((await look()).holds).toEqual([{ symbol: 'USDT', amount: 12.34567 }, { symbol: 'WBNB', amount: 0.75 }, { symbol: 'FLOKI', amount: 1.5 }]);
  });

  it('sees what was sold for BNB, although BNB from a contract leaves no transfer', async () => {
    const { look } = world([{ moves: [pay(CAKE, 8.1, SHOP, { name: 'CAKE' })], back: 0.0213 }, { moves: [pay(CAKE, 2, SHOP, { name: 'CAKE' })] }]);
    const [last, first] = (await look()).past!.did;
    expect(last.got).toEqual([]);
    expect(first).toMatchObject({ paid: [{ symbol: 'CAKE', amount: 8.1 }], got: [{ symbol: 'WBNB', amount: expect.closeTo(0.0213, 5) }] });
  });

  it('counts a coin that comes straight back only once', async () => {
    const { look } = world([{ moves: [pay(contract('USDT'), 10), get(contract('USDT'), 0.5), get(contract('PEPE'), 5)] }, { moves: [pay(contract('USDT'), 10), get(contract('USDT'), 10), pay(contract('PEPE'), 7), get(contract('PEPE'), 7)] }]);
    expect((await look()).past!.did.map(({ paid, got }) => ({ paid, got }))).toEqual([{ paid: [{ symbol: 'USDT', amount: 9.5 }], got: [{ symbol: 'PEPE', amount: 5 }] }]);
  });

  it('knows since when an address is in use, whichever way the first money went', async () => {
    const [comes, goes] = [{ from: SHOP, moves: [get(contract('USDT'), 100)] }, { moves: [pay(contract('USDT'), 40)] }];
    expect((await world([comes, goes]).look()).past!.since).toBe(T0);
    expect((await world([goes, comes]).look()).past!.since).toBe(T0);
  });

  it('tells the last three times that money came in, too', async () => {
    const { look } = world([1, 2, 3, 4, 5].map((n) => ({ from: SHOP, moves: [get(contract('USDT'), n)] })));
    expect((await look()).past!.came.map((d) => d.got[0].amount)).toEqual([5, 4, 3]);
  });

  it('says how many transfers it has read when there may be older ones, for each direction by itself', async () => {
    // Strangers send coins to every address that is known. Sixty of them, and the first money is out of sight.
    const gifts = (n: number) => Array.from({ length: n }, () => ({ from: SHOP, moves: [get(CAKE, 1, SHOP, { name: 'visit-us.example' })] }));
    const first = { from: SHOP, moves: [get(contract('USDT'), 100)] };
    const paid = { moves: [pay(contract('USDT'), 40)] };
    expect((await world([first, paid, ...gifts(60)]).look()).past).toMatchObject({ came: [], cameOf: 60 });
    expect((await world([first, paid, ...gifts(60)]).look()).past).not.toHaveProperty('didOf');
    const few = (await world([first, paid, ...gifts(58)]).look()).past!;
    expect([few.came.length, few.cameOf, few.didOf]).toEqual([1, undefined, undefined]);
    const many = (await world(Array.from({ length: 60 }, () => paid)).look()).past!;
    expect([many.did.length, many.cameOf, many.didOf]).toEqual([3, undefined, 60]);
  });

  it('tells nothing of the crumbs that a trade leaves behind', async () => {
    const crumbs = [get(contract('USDT'), 0.00001), get(contract('WBNB'), 0.00001)];
    const { look } = world([{ moves: [pay(contract('USDC'), 25), get(CAKE, 8.1, SHOP, { name: 'CAKE' }), ...crumbs] }, { moves: crumbs }]);
    expect((await look()).past).toMatchObject({ did: [{ paid: [{ symbol: 'USDC', amount: 25 }], got: [{ symbol: 'CAKE', amount: 8.1 }] }], came: [] });
  });

  it('does not take a change of form for a trade, nor money sent to oneself', async () => {
    const { look } = world([{ to: contract('WBNB'), bnb: 0.5 }, { to: ME, bnb: 0.5 }, { moves: [{ coin: contract('USDT'), from: ME, to: ME, n: 5 }] }]);
    expect((await look()).past).toMatchObject({ did: [], came: [] });
  });

  it('leaves out what strangers write into the record of an address', async () => {
    const { look } = world([
      // A coin of their own that claims to have been sent from here.
      { from: SHOP, moves: [pay(CAKE, 205, SHOP, { name: 'UЅDТ' })] },
      { from: SHOP, moves: [pay(CAKE, 205, SHOP, { name: 'CAKE' })] },
      // A gift nobody asked for, and dust.
      { from: SHOP, moves: [get(CAKE, 1_000_000, SHOP, { name: 'claim-now' })] },
      { from: SHOP, moves: [get(contract('USDT'), 0.00001)] },
      { from: SHOP, to: ME, bnb: 0.00001 },
      // Dust along with a coin of their own.
      { from: SHOP, moves: [get(contract('USDT'), 0.00001), pay(CAKE, 3, SHOP, { name: 'CAKE' })] },
    ]);
    expect((await look()).past).toMatchObject({ did: [], came: [] });
  });

  it('calls a coin by its contract when its name is made to mislead', async () => {
    for (const name of ['USDT', 'usdt', '$PEPE', 'BNB', 'UЅDТ', 'visit t.me/gift', 'claim.xyz', '', 'ABCDEFGHIJKLM', '\u202eTDSU']) {
      const { look } = world([{ moves: [pay(CAKE, 205, SHOP, { name })] }]);
      expect((await look()).past!.did[0].paid, name).toEqual([{ symbol: CAKE, amount: 0 }]);
    }
    // Nor does it say how much there is of a coin that does not tell, or that has made up a number without end.
    for (const more of [{ unknown: true }, { n: 1e15 }]) {
      const { look } = world([{ moves: [{ ...pay(CAKE, 205, SHOP, { name: 'CAKE' }), ...more }] }]);
      expect((await look()).past!.did[0].paid, JSON.stringify(more)).toEqual([{ symbol: CAKE, amount: 0 }]);
    }
    for (const name of ['CAKE', '$WIF', 'Cake-LP', '币安火种', '도지2']) {
      const { look } = world([{ moves: [pay(CAKE, 205, SHOP, { name })] }]);
      expect((await look()).past!.did[0].paid, name).toEqual([{ symbol: name, amount: 205 }]);
    }
  });

  it('goes on without a transfer that makes no sense', async () => {
    const { look, answers, asked } = world([{ moves: [pay(contract('USDT'), 40)] }]);
    const whole = answers.alchemy_getAssetTransfers;
    const odd = (t: any) => [null, 7, {}, { ...t, category: 'external', value: null }, { ...t, category: 'external', value: '40' }, { ...t, metadata: undefined }, { ...t, metadata: { blockTimestamp: 'soon' } }, { ...t, rawContract: null }, { ...t, rawContract: { address: '0x12', value: '0x1' } }, { ...t, rawContract: { ...t.rawContract, value: 'much' } }];
    answers.alchemy_getAssetTransfers = (p) => ({ transfers: (whole(p) as { transfers: any[] }).transfers.flatMap((t) => (t.category === 'erc20' ? [...odd(t), { ...t, blockNum: 'x' }] : [t])) });
    expect((await look()).past).toMatchObject({ did: [{ at: T0, paid: [{ symbol: 'USDT', amount: 40 }], got: [] }], came: [] });
    // Without the number of the block nobody can be asked what lay there before and after it.
    expect(asked).toHaveLength(1);
  });

  it('gives no number of transactions for a contract, but for an address that borrows the code of one', async () => {
    expect((await world([], { code: '0x6080604052', count: 1 }).look()).sent).toBeUndefined();
    expect((await world([], { code: `0xef0100${'ab'.repeat(20)}`, count: 7 }).look()).sent).toBe(7);
    expect(await world([]).look()).toEqual({ sent: 0, holds: [], past: { did: [], came: [] } });
  });

  it('asks nobody about the past when only the present is wanted', async () => {
    const { look, asked } = world([{ moves: [pay(contract('USDT'), 3)] }], { holds: { USDT: 10n ** 18n } });
    expect(await look({ past: false })).toEqual({ sent: 1, holds: [{ symbol: 'USDT', amount: 1 }] });
    expect(asked.map((a) => a.url)).toEqual([ADDRESS_NODES[0]]);
  });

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

    it('asks again a little later while the node is too busy', async () => {
      const { look, asked, troubles } = world([{ moves: [pay(contract('USDT'), 40)] }]);
      troubles.set(PAST_NODE, [...busy]);
      expect((await soon(look())).value!.past!.did).toHaveLength(1);
      expect(asked.map((a) => a.url)).toEqual(Array(5).fill(PAST_NODE));
    });

    it('gives it a little more time each time', async () => {
      vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance'] });
      const { look, troubles, asked } = world([]);
      const start = performance.now();
      const at: number[] = [];
      troubles.set(PAST_NODE, Array.from({ length: 4 }, () => () => (at.push(performance.now() - start), new Response('', { status: 429 }))));
      expect((await soon(look())).value).toEqual({ sent: 0, holds: [] });
      expect(at).toEqual([0, 350, 1050, 2100]);
      expect(asked.map((a) => a.url)).toEqual([...Array(4).fill(PAST_NODE), ADDRESS_NODES[0]]);
    });

    it('asks others about the present when nobody knows the past', async () => {
      const broken = [() => new Response('', { status: 500 }), () => { throw new TypeError('no way through'); }, () => Response.json([]), () => Response.json({ id: 0, error: { code: -32601, message: 'no such method' } })];
      for (const trouble of [...broken.map((x) => [x]), [...busy, ...busy]]) {
        const { look, asked, troubles } = world([{ moves: [pay(contract('USDT'), 40)] }], { holds: { USDT: 10n ** 18n } });
        troubles.set(PAST_NODE, trouble);
        troubles.set(ADDRESS_NODES[0], [() => new Response('', { status: 503 })]);
        expect((await soon(look())).value).toEqual({ sent: 1, holds: [{ symbol: 'USDT', amount: 1 }] });
        expect(asked.slice(-2).map((a) => a.url)).toEqual(ADDRESS_NODES.slice(0, 2));
        expect(asked.at(-1)!.methods).not.toContain('alchemy_getAssetTransfers');
      }
    });

    it('does not take half an answer about the past for all of it', async () => {
      for (const nth of [0, 1, 2, 3, 4])
        for (const half of [null, {}, { transfers: 'none' }]) {
          const { look, answers, asked } = world([{ moves: [pay(contract('USDT'), 40)] }]);
          const whole = answers.alchemy_getAssetTransfers;
          let n = 0;
          answers.alchemy_getAssetTransfers = (p) => (n++ === nth ? half : whole(p));
          expect((await soon(look())).value, `${nth} ${JSON.stringify(half)}`).toEqual({ sent: 1, holds: [] });
          expect(asked.map((a) => a.url)).toEqual([PAST_NODE, ADDRESS_NODES[0]]);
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

    it('leaves a sale for BNB as it is when the balances of that time are not told', async () => {
      const { look, answers } = world([{ moves: [pay(CAKE, 8.1, SHOP, { name: 'CAKE' })], back: 0.0213 }]);
      answers.eth_getBalance = () => null;
      expect((await soon(look())).value!.past!.did).toEqual([{ at: T0, paid: [{ symbol: 'CAKE', amount: 8.1 }], got: [] }]);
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
