// How much money lies in AnomaPay and lay there before, and that asking for it does not tell the node
// whom it is about. What is made of that: company.test.ts.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { company } from '../src/core/company.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { CrowdReader, type Mark, blocksAt } from '../src/core/crowd.js';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES } from '../src/core/nodes.js';
import { nodes } from './counted.js';

const chain = chainOf(SNAPSHOT);
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 23, 7);
const HEAD = 140_980_500;
const PACE = 450;

/** Somebody does something every 30,000 blocks, that is some six times a day, and adds eight records. */
const [EVERY, FIRST] = [30_000, 5_250];
const totalAt = (block: number) => 8 * (Math.floor((block - FIRST) / EVERY) + 1);
/** One block every 0.45 seconds. */
function world() {
  let head = HEAD;
  const at = (block: number) => T0 + (block - HEAD) * PACE;
  const chainNodes = nodes({ head: () => head, at, total: totalAt });
  const now = () => at(head);
  const reader = (o = {}) => new CrowdReader(chain, { fetchFn: chainNodes.fetchFn, nodes: [{ url: 'http://one', most: 50 }, { url: 'http://two', most: 5 }], now, ...o });
  return { ...chainNodes, now, reader, pass: (ms: number) => (head += Math.round(ms / PACE)) };
}
const blocksOf = (asked: Array<{ blocks: Array<number | 'latest'> }>) => asked.flatMap((a) => a.blocks);
afterEach(() => vi.useRealTimers());

describe('the question to a public node', () => {
  it('is the same for everybody: it depends on the time of day and on nothing else', async () => {
    const { reader, asked } = world();
    await reader().read();
    const first = blocksOf(asked.splice(0));
    await reader().read();
    expect(blocksOf(asked)).toEqual(first);
    expect(first.slice(0, 141)).toEqual(['latest', ...blocksAt(HEAD)]);
  });

  it('is about all coins there are, now and once a day, and about the cash in between: never about those that somebody has', async () => {
    const { reader, asked } = world();
    await reader().read();
    const all = chain.tokens.map((t) => t.symbol);
    for (const { blocks, coins } of asked) blocks.forEach((b, i) => expect(coins[i], `block ${b}`).toEqual(b === 'latest' || b % 192_000 === 0 ? all : ['USDT']));
    // How much there is at one address alone, and that is AnomaPay's.
    expect(new Set(asked.flatMap((a) => a.whose))).toEqual(new Set([chain.forwarderAddress.toLowerCase()]));
  });

  it('tells the time of the newest block each time a node names it, and only then', async () => {
    const heard: number[] = [];
    const { reader, pass, now } = world();
    const r = reader({ onTime: (at: number) => heard.push(at) });
    await r.read();
    expect(heard).toEqual([now()]);
    pass(8 * MIN);
    await r.read();
    expect(heard).toHaveLength(1);
    pass(2 * MIN);
    await r.read();
    expect(heard).toHaveLength(2);
    expect(Math.abs(heard[1] - now())).toBeLessThan(1000);
    // What somebody else has counted says nothing about now.
    await reader({ onTime: (at: number) => heard.push(at), first: async () => [{ at: T0 - HOUR, total: 5 }] }).read();
    expect(heard).toHaveLength(2);
  });

  it('is asked again when the clock was set back, and an old count is not used for a new one', async () => {
    const { fetchFn, asked } = world();
    let now = T0;
    let answers = true;
    const r = new CrowdReader(chain, { fetchFn: ((...a) => (answers ? fetchFn(...a) : Promise.reject(new TypeError('Failed to fetch')))) as typeof fetch, nodes: [{ url: 'http://one', most: 50 }], now: () => now });
    await r.read();
    asked.length = 0;
    now += 8 * MIN;
    await r.read();
    expect(asked).toEqual([]);
    expect(r.marks).toBeDefined();
    now -= 3 * HOUR;
    expect(r.marks).toBeUndefined();
    await r.read();
    expect(asked.length).toBeGreaterThan(0);
    now -= 3 * HOUR;
    answers = false;
    await expect(r.read()).rejects.toThrow();
    expect(r.marks).toBeUndefined();
  });

  it('says since when nobody has been able to count them: since the last count, or since it was tried first', async () => {
    const { fetchFn } = world();
    let [now, answers] = [T0, false];
    const r = new CrowdReader(chain, { fetchFn: ((...a) => (answers ? fetchFn(...a) : Promise.reject(new TypeError('Failed to fetch')))) as typeof fetch, nodes: [{ url: 'http://one', most: 50 }], now: () => now });
    const later = async (ms: number) => ((now += ms), await r.read().catch(() => undefined), r.countedAt - T0);
    expect([await later(HOUR), await later(HOUR)]).toEqual([0, 0]);
    answers = true;
    expect(await later(HOUR)).toBe(3 * HOUR);
    answers = false;
    expect([await later(30 * HOUR), r.marks]).toEqual([3 * HOUR, undefined]);
  });

  it('is about one block every six hours for five weeks, and about others only where a record was added in between', async () => {
    const blocks = blocksAt(HEAD);
    expect(blocks).toEqual(Array.from({ length: 140 }, (_, i) => 140_976_000 - (139 - i) * 48_000));
    expect((HEAD - blocks[0]) * PACE).toBeGreaterThan(34 * DAY);
    // Everybody who asks within the same six hours begins with the same blocks. The newest ones may not have reached every node.
    expect(blocksAt(141_024_199)).toEqual(blocks);
    expect(blocksAt(141_024_200)).not.toEqual(blocks);
    // A chain that is younger than that is counted from its first step on.
    expect(blocksAt(100_000)).toEqual([48_000, 96_000]);

    // One step in all that time, and one ten minutes ago.
    const steps = [140_500_777, 140_979_250];
    const { fetchFn, asked } = nodes({ head: () => HEAD, at: (b) => T0 + (b - HEAD) * PACE, total: (b) => 100 + 8 * steps.filter((s) => s <= b).length });
    const marks = await new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 }).read();
    const closer = blocksOf(asked).slice(141) as number[];
    expect([...closer].sort((a, b) => a - b)).toEqual([140_499_000, 140_500_000, 140_501_000, 140_502_000, 140_505_000, 140_508_000, 140_520_000, 140_532_000, 140_979_000, 140_980_000]);
    // Only what says something is handed on: right before and right after each of them, and all coins once a day.
    expect(marks.map((m) => HEAD + (m.at - T0) / PACE).map(Math.round).filter((b) => b % 192_000)).toEqual([134_304_000, 140_500_000, 140_501_000, 140_979_000, 140_980_000, HEAD]);
    expect(marks).toHaveLength(6 + 35);
  });

  it('goes to one node in as few parts as it takes, and to the next when that one fails', async () => {
    const { reader, asked, down } = world();
    await reader().read();
    expect(new Set(asked.map((a) => a.url))).toEqual(new Set(['http://one']));
    expect(Math.max(...asked.map((a) => a.blocks.length))).toBe(50);
    // The newest one, and four rounds of looking closer: none of them has more than one part that is not full.
    expect(asked.length).toBeLessThanOrEqual(1 + 4 + blocksOf(asked).length / 50);
    expect(new Set(asked.map((a) => a.contract))).toEqual(new Set([chain.protocolAdapterAddress.toLowerCase()]));
    asked.length = 0;
    down.add('http://one');
    expect((await reader().read()).at(-1)!.total).toBe(totalAt(HEAD));
    const second = asked.filter((a) => a.url === 'http://two');
    expect(Math.max(...second.map((a) => a.blocks.length))).toBe(5);
    expect(blocksOf(second).slice(0, 141)).toEqual(['latest', ...blocksAt(HEAD)]);
    down.add('http://two');
    await expect(reader().read()).rejects.toEqual(new Error('a node refused: 503'));
  });

  it('is asked again of another node when one has forgotten the past and answers for today', async () => {
    const { reader, asked, forgetful } = world();
    forgetful.add('http://one');
    const marks = await reader().read();
    expect(marks[0].total).toBeLessThan(marks.at(-1)!.total);
    expect(asked.at(-1)!.url).toBe('http://two');
  });

  it('is asked again of another node when one answers with something that is no count', async () => {
    const { fetchFn, now } = world();
    const strange = (answer: object) => {
      const asked: string[] = [];
      const reader = new CrowdReader(chain, {
        now,
        nodes: [{ url: 'http://strange', most: 50 }, { url: 'http://two', most: 50 }],
        fetchFn: (async (url: string, init: RequestInit) => {
          asked.push(url);
          return url === 'http://strange' ? Response.json([{ id: 0, ...answer }]) : fetchFn(url, init);
        }) as typeof fetch,
      });
      return { reader, asked };
    };
    const usual = await world().reader().read();
    const length = (n: number) => n.toString(16).padStart(64, '0');
    for (const answer of [{ result: '0x' }, { result: `0x${[7, 64, 2, 64, 128, 31, 5, 32, 9].map(length).join('')}` }, { error: { message: 'busy' } }, {}]) {
      const { reader, asked } = strange(answer);
      expect(await reader.read()).toEqual(usual);
      expect(asked.slice(0, 2)).toEqual(['http://strange', 'http://two']);
    }
  });

  it('goes no further with a node that answers none of them, and is over after three rounds', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout'] });
    const { fetchFn, now, asked } = world();
    /** They tell what is there now, and nothing of the past. */
    const refused: Record<string, number> = { 'http://one': 0, 'http://two': 0 };
    const reader = new CrowdReader(chain, {
      now,
      nodes: [{ url: 'http://one', most: 5 }, { url: 'http://two', most: 50 }],
      fetchFn: (async (url: string, init: RequestInit) => (String(init.body).includes('"latest"') ? fetchFn(url, init) : (refused[url]!++, new Response('busy', { status: 429 })))) as typeof fetch,
    });
    const failed = expect(reader.read()).rejects.toThrow('a node refused: 429');
    // Of the 28 parts that the first node would get, it is asked for the 24 that go out at the same moment. The second one gets three.
    await vi.advanceTimersByTimeAsync(399);
    expect([asked.length, refused]).toEqual([1, { 'http://one': 24, 'http://two': 3 }]);
    await vi.advanceTimersByTimeAsync(1);
    expect(refused).toEqual({ 'http://one': 48, 'http://two': 6 });
    await vi.advanceTimersByTimeAsync(799);
    expect(refused).toEqual({ 'http://one': 48, 'http://two': 6 });
    await vi.advanceTimersByTimeAsync(60_000);
    expect(refused).toEqual({ 'http://one': 72, 'http://two': 9 });
    await failed;
  });

  it('has an answer although one node spoils one answer in a hundred, and the other one knows nothing of the past', async () => {
    const { fetchFn, now } = world();
    let [asked, spoiled] = [0, 0];
    const reader = new CrowdReader(chain, {
      now,
      nodes: [{ url: 'http://one', most: 5 }, { url: 'http://two', most: 50 }],
      fetchFn: (async (url: string, init: RequestInit) => {
        const parts = JSON.parse(String(init.body)) as Array<{ id: number }>;
        if (url === 'http://two') return new Response('busy', { status: 429 });
        const said = [(await (await fetchFn(url, init)).json()) as { id: number }].flat();
        const bad = (asked += parts.length) >= 100 * (spoiled + 1);
        spoiled += Number(bad);
        return Response.json(said.map((x, i) => (bad && !i ? { id: x.id, error: { code: -32601, message: 'the method eth_call does not exist' } } : x)));
      }) as typeof fetch,
    });
    expect(await reader.read()).toEqual(await world().reader().read());
    expect(spoiled).toBeGreaterThan(3);
  });

  it('never goes to those who are asked about a deposit address', async () => {
    const asked: string[] = [];
    const deaf = (async (url: string) => (asked.push(url), new Response('{}'))) as unknown as typeof fetch;
    await expect(new CrowdReader(chain, { fetchFn: deaf }).read()).rejects.toThrow();
    const operator = (url: string) => new URL(url).hostname.split('.').slice(-2).join('.');
    const about = new Set([...asked, ...RECORD_NODES].map(operator));
    expect(about.size).toBe(2);
    for (const url of [...ADDRESS_NODES, PAST_NODE]) expect(about).not.toContain(operator(url));
  });
});

describe('the money that lies there', () => {
  it('comes with the count: the cash at every mark, every coin at the newest and at one a day', async () => {
    const lies = (symbol: string, block: number) => (symbol === 'USDT' ? 1838.627302938 : symbol === 'NVDAB' ? (block > HEAD - 400_000 ? 10.991 : 0) : symbol === 'XAUM' ? undefined : 0.0005);
    const { fetchFn } = nodes({ head: () => HEAD, at: (b) => T0 + (b - HEAD) * PACE, total: (b) => Math.floor(b / 1000), there: lies });
    const marks = await new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 }).read();
    // Of the cash a small change counts. Of the others five figures are plenty.
    expect(new Set(marks.map((m) => m.there!.USDT))).toEqual(new Set([1838.6273]));
    const whole = marks.filter((m) => 'NVDAB' in m.there!);
    expect([whole.length, whole.at(-1)!.at]).toEqual([36, T0]);
    expect(whole.slice(1).every((m, i) => m.at - whole[i].at <= DAY)).toBe(true);
    // Nothing of it is nothing, which is not the same as a coin that does not answer.
    expect([whole[0].there!.NVDAB, whole.at(-1)!.there!.NVDAB, 'XAUM' in whole.at(-1)!.there!]).toEqual([0, 10.991, false]);
    expect(Object.keys(whole.at(-1)!.there!)).toHaveLength(chain.tokens.length - 1);
  });

  it('is counted anew when AnomaPay moves it to another address', async () => {
    const { asked, fetchFn, now, pass } = world();
    const moving = { ...chain };
    const r = new CrowdReader(moving, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now });
    await r.read();
    asked.length = 0;
    pass(10 * MIN);
    moving.forwarderAddress = `0x${'cd'.repeat(20)}`;
    await r.read();
    expect(blocksOf(asked).length).toBeGreaterThan(100);
    expect(new Set(asked.flatMap((a) => a.whose))).toEqual(new Set([`0x${'cd'.repeat(20)}`]));
  });
});

describe('the count', () => {
  it('is kept for ten minutes, and the past is asked for only once', async () => {
    const { reader, asked, pass } = world();
    const r = reader();
    const marks = await r.read();
    asked.length = 0;
    pass(8 * MIN);
    expect(await r.read()).toBe(marks);
    expect(asked).toEqual([]);
    pass(2 * MIN);
    await r.read();
    expect(blocksOf(asked)).toEqual(['latest']);
    asked.length = 0;
    // Somebody does something three hours later. Only what is new is looked at, and only around it.
    pass(4 * HOUR);
    const later = await r.read();
    const [latest, ...more] = blocksOf(asked) as number[];
    expect(latest).toBe('latest');
    expect(more.length).toBeGreaterThan(2);
    expect(more.length).toBeLessThan(10);
    expect(Math.min(...more)).toBeGreaterThan(HEAD - 5_250);
    expect(later.at(-1)!.total - marks.at(-1)!.total).toBe(8);
  });

  it('is not asked for again after a visit to the page, if the browser has kept it', async () => {
    const { reader, asked, now } = world();
    let kept: unknown;
    const keep = { read: () => JSON.parse(JSON.stringify(kept ?? null)) as unknown, write: (what: unknown) => (kept = what) };
    const marks = await reader({ keep }).read();
    asked.length = 0;
    expect(await reader({ keep }).read()).toEqual(marks);
    expect(blocksOf(asked)).toEqual(['latest']);
    // What somebody else has written there, or an earlier version, or what was about other contracts, is worth nothing.
    const whole = kept as { of: string; known: Array<{ block: number; mark: Mark }> };
    for (const [what, wrong] of Object.entries({
      'nothing of the kind': 7, 'no list': { ...whole, known: {} }, 'other contracts': { ...whole, of: 'another' },
      'no numbers': { ...whole, known: [{ block: 140_976_000, mark: { at: 'now', total: 1, there: { USDT: 1 } } }] }, 'no money': { ...whole, known: [{ block: 140_976_000, mark: { at: now(), total: 1 } }] },
    })) {
      kept = wrong;
      asked.length = 0;
      expect(await reader({ keep }).read(), what).toEqual(marks);
      expect(blocksOf(asked).length, what).toBeGreaterThan(140);
    }
    // In whatever order it lies there.
    kept = { ...whole, known: [...whole.known].reverse() };
    asked.length = 0;
    expect([await reader({ keep }).read(), blocksOf(asked)]).toEqual([marks, ['latest']]);
    // What is said to have been in blocks that are still to come, or longer ago than four months, is left out.
    const there = (block: number): object => ({ block, mark: { at: now() + (block - HEAD) * PACE, total: block > HEAD ? totalAt(HEAD) + 80 : 1, there: { USDT: 1 } } });
    for (const block of [HEAD + 48_000, HEAD - (121 * DAY) / PACE]) {
      kept = { ...whole, known: [...whole.known, there(block)] };
      expect(await reader({ keep }).read()).toEqual(marks);
    }
    // Numbers that cannot be true are found out, and the next look begins anew.
    kept = { ...whole, known: whole.known.map((r, i) => (i === 50 ? { ...r, mark: { ...r.mark, total: 1 } } : r)) };
    const r = reader({ keep });
    await expect(r.read()).rejects.toThrow('do not fit');
    expect(await r.read()).toEqual(marks);
    expect(await reader({ keep }).read()).toEqual(marks);
  });

  it('is asked for once when several want it at the same moment', async () => {
    const { reader, asked } = world();
    await reader().read();
    const once = asked.splice(0).length;
    const r = reader();
    const [a, b] = await Promise.all([r.read(), r.read()]);
    expect(a).toBe(b);
    expect(asked).toHaveLength(once);
  });

  it('can be looked at without asking anybody, and is told for an hour when no node answers', async () => {
    const { reader, asked, down, pass } = world();
    const r = reader();
    expect(r.marks).toBeUndefined();
    const marks = await r.read();
    asked.length = 0;
    expect(r.marks).toBe(marks);
    expect(asked).toEqual([]);
    down.add('http://one').add('http://two');
    pass(50 * MIN);
    expect(await r.read()).toBe(marks);
    pass(11 * MIN);
    expect(r.marks).toBeUndefined();
    await expect(r.read()).rejects.toThrow();
  });

  it('is taken from whoever has counted already, and from a node when they are silent', async () => {
    const { reader, asked, pass, now } = world();
    let given: Mark[] | undefined = [{ at: T0, total: 7 }];
    const r = reader({ first: async () => given });
    expect(await r.read()).toEqual([{ at: T0, total: 7 }]);
    expect(asked).toEqual([]);
    for (const nothing of [undefined, []]) {
      given = nothing;
      pass(20 * MIN);
      expect((await r.read()).at(-1)!.total).toBe(totalAt(HEAD + (now() - T0) / PACE));
    }
    expect((await reader({ first: async () => Promise.reject(new Error('silent')) }).read()).at(-1)!.total).toBeGreaterThan(7);
  });

  it('can be asked for without any node hearing of it, right before a step with real money', async () => {
    const { reader, asked, pass } = world();
    let given: Mark[] | undefined = [{ at: T0, total: 7 }];
    let times = 0;
    const r = reader({ first: async () => (times++, given) });
    expect([await r.quietly(), await r.quietly(), times]).toEqual([given, given, 1]);
    // The bot is silent: what was counted last is good for an hour.
    given = undefined;
    pass(20 * MIN);
    expect(await r.quietly()).toEqual([{ at: T0, total: 7 }]);
    pass(41 * MIN);
    expect(await r.quietly()).toBeUndefined();
    expect(await reader({ first: async () => Promise.reject(new Error('silent')) }).quietly()).toBeUndefined();
    // In a browser there is no bot. What the stranger view has counted there is used.
    const alone = reader({});
    expect(await alone.quietly()).toBeUndefined();
    expect(asked).toEqual([]);
    const marks = await alone.read();
    asked.length = 0;
    pass(20 * MIN);
    expect(await alone.quietly()).toBe(marks);
    expect(asked).toEqual([]);
  });

  it('starts anew when AnomaPay moves to another contract', async () => {
    const { asked, fetchFn, now, pass } = world();
    const moving = { ...chain };
    const r = new CrowdReader(moving, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now });
    await r.read();
    asked.length = 0;
    pass(10 * MIN);
    moving.protocolAdapterAddress = `0x${'ab'.repeat(20)}`;
    await r.read();
    expect(blocksOf(asked).length).toBeGreaterThan(100);
    expect(new Set(asked.map((a) => a.contract))).toEqual(new Set([`0x${'ab'.repeat(20)}`]));
  });

  it('goes back no further than the contract does', async () => {
    // AnomaPay moved to the contract of today in November 2026. Ten days ago there was none here.
    const born = HEAD - (10 * DAY) / PACE;
    const { fetchFn, asked } = nodes({ head: () => HEAD, at: (b) => T0 + (b - HEAD) * PACE, total: (b) => (b < born ? undefined : Math.floor(b / 1000)) });
    const r = new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 });
    const marks = await r.read();
    expect(marks[0].at).toBeGreaterThan(T0 - 10 * DAY);
    expect(marks[0].at).toBeLessThan(T0 - 8 * DAY);
    // Before that nobody knows of anybody, and since then nobody has moved anything.
    expect([company(marks, T0 - 12 * DAY, T0 - HOUR, { symbol: 'USDT', amount: 10 }, []), company(marks, T0 - 12 * DAY, T0 - 11 * DAY, { symbol: 'USDT', amount: 10 }, [])]).toEqual([0, undefined]);
    // That there was nothing is known then, too, and not asked for again.
    asked.length = 0;
    await new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 }).read();
    const whole = blocksOf(asked).length;
    asked.length = 0;
    let now = T0;
    const again = new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => now });
    await again.read();
    now += 10 * MIN;
    await again.read();
    expect(blocksOf(asked)).toHaveLength(whole + 1);
    const never = nodes({ head: () => HEAD, at: () => T0, total: () => undefined });
    await expect(new CrowdReader(chain, { fetchFn: never.fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 }).read()).rejects.toThrow('no such contract');
  });

  it('keeps nothing of numbers that cannot be true', async () => {
    let wrong = true;
    const { fetchFn, asked } = nodes({ head: () => HEAD, at: (b) => T0 + (b - HEAD) * PACE, total: (b) => (wrong && b === 140_976_000 ? 5 : 100 + Math.floor(b / 1000)) });
    const r = new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 });
    await expect(r.read()).rejects.toThrow('do not fit');
    expect(r.marks).toBeUndefined();
    wrong = false;
    asked.length = 0;
    await r.read();
    expect(blocksOf(asked)).toContain(140_976_000);
  });
});
