// How much money lies in AnomaPay and lay there before, and that asking for it does not tell the node
// whom it is about. What is made of that: company.test.ts.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { company } from '../src/core/company.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { CrowdReader, type Mark, blocksAt } from '../src/core/crowd.js';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES, TRANSFER } from '../src/core/nodes.js';
import { addressOf, nodes } from './counted.js';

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
function world(head = HEAD) {
  const at = (block: number) => T0 + (block - HEAD) * PACE;
  const chainNodes = nodes({ head: () => head, at, total: totalAt });
  const now = () => at(head);
  const reader = (o = {}) => new CrowdReader(chain, { fetchFn: chainNodes.fetchFn, nodes: [{ url: 'http://one', most: 50 }, { url: 'http://two', most: 5 }], now, closer: Infinity, ...o });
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

  it('is about one block every six hours for five weeks, and about others only where something has happened in between', async () => {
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

  it('looks closer where the cash has changed, or where so many records were added that some may have come and gone', async () => {
    const [dust, paid, swapped] = [140_100_500, 140_300_500, 140_700_500];
    const closerWith = async (total: (b: number) => number, cash: (b: number) => number) => {
      const { fetchFn, asked } = nodes({ head: () => HEAD, at: (b) => T0 + (b - HEAD) * PACE, total, there: (_, b) => cash(b) });
      const marks = await new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], now: () => T0 }).read();
      return { near: [...new Set((blocksOf(asked).slice(141) as number[]).map((b) => [dust, paid, swapped].find((s) => Math.abs(b - s) < 48_000)))], marks };
    };
    // Seven records and no money, five dollars with a single record, and a deposit that was spent again within minutes, with eight.
    const total = (b: number) => 100 + 7 * Number(b >= dust) + Number(b >= paid) + 8 * Number(b >= swapped);
    const { near, marks } = await closerWith(total, (b) => 1000 + 5 * Number(b >= paid) + 9 * Number(b >= swapped && b < swapped + 2_000));
    expect(near).toEqual([paid, swapped]);
    const others = (amount: number) => company(marks, marks[0].at, T0, { symbol: 'USDT', amount }, []);
    expect([others(5), others(9), others(10)]).toEqual([2, 1, 0]);
    expect((await closerWith((b) => 100 + 7 * Number(b >= dust), () => 1000)).near).toEqual([]);
  });

  it('asks for no more than 600 blocks closer in one go, those of the last week first, and goes on with the rest a minute later', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, asked, pass } = world();
    const whole = await reader().read();
    asked.length = 0;
    let more = 0;
    const r = reader({ closer: undefined, onCount: () => more++ });
    const first = await r.read();
    const closer = blocksOf(asked).slice(141) as number[];
    expect(closer).toHaveLength(600);
    // Of the last week everything is known at once. Longer ago some of it is not looked at so closely yet, and that is nothing wrong.
    const lastWeek = (marks: Mark[]) => marks.filter((m) => m.at > T0 - 6 * DAY);
    expect(lastWeek(first)).toEqual(lastWeek(whole));
    expect(first).not.toEqual(whole);
    // Of what lies further back the newest came first: only the oldest four days are left for the next time.
    expect(Math.min(...closer)).toBeGreaterThan(HEAD - 32 * 192_000);
    asked.length = 0;
    await vi.advanceTimersByTimeAsync(59_900);
    expect([asked.length, more]).toEqual([0, 1]);
    const inOneGo: number[] = [];
    for (let i = 0; i < 2; i++) {
      asked.length = 0;
      await vi.advanceTimersByTimeAsync(MIN);
      inOneGo.push(blocksOf(asked).length);
    }
    expect([r.marks, more, inOneGo[0], inOneGo[1]! < 600]).toEqual([whole, 3, 600, true]);
    // Then there is nothing left to look for, neither now nor with the next count.
    asked.length = 0;
    await vi.advanceTimersByTimeAsync(10 * MIN);
    expect(asked).toEqual([]);
    pass(10 * MIN);
    await r.read();
    expect(blocksOf(asked)).toEqual(['latest']);
  });

  it('looks for the rest once only when the next count begins meanwhile, also when both of them are at it', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, asked, fetchFn, pass } = world();
    const whole = await reader().read();
    /** Each answer takes a second. */
    const slow = (async (url: string, init: RequestInit) => (await new Promise((ok) => setTimeout(ok, 1_000)), fetchFn(url, init))) as typeof fetch;
    // The rest is looked for a minute after the count was handed out.
    for (const [after, twice] of [[59_000, false], [61_000, true]] as const) {
      const r = reader({ closer: undefined, fetchFn: slow });
      let handedOut = false;
      void r.read().then(() => (handedOut = true));
      while (!handedOut) await vi.advanceTimersByTimeAsync(500);
      asked.length = 0;
      await vi.advanceTimersByTimeAsync(after);
      expect(asked.length > 0).toBe(twice);
      pass(10 * MIN);
      void r.read();
      await vi.advanceTimersByTimeAsync(10 * MIN);
      const blocks = blocksOf(asked);
      expect([new Set(blocks).size < blocks.length, r.marks!.slice(0, -1)]).toEqual([twice, whole.slice(0, -1)]);
    }
  });

  // The second time the newest block of the old round is one of those that everybody asks for later on.
  it.each([HEAD, 2_937 * 48_000])('holds together on a phone that slept in the middle of it, where the old round goes on in the same moment as the next one begins: %i', async (head) => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, asked, fetchFn, pass } = world(head);
    let [ms, sent] = [0, 0];
    const slow = (async (url: string, init: RequestInit) => (sent++, await new Promise((ok) => setTimeout(ok, ms)), fetchFn(url, init))) as typeof fetch;
    const r = reader({ closer: undefined, fetchFn: slow });
    void r.read();
    await vi.advanceTimersByTimeAsync(1_000);
    // What counts the minute stands still for a night, and goes on in the morning. What the old round asks for then comes when the new one has read newer blocks already.
    pass(20 * HOUR);
    [ms, sent] = [3_000, 0];
    asked.length = 0;
    while (!sent) await vi.advanceTimersByTimeAsync(100);
    ms = 10;
    void r.read();
    await vi.advanceTimersByTimeAsync(1_000);
    const ready = asked.length;
    expect(ready).toBeGreaterThan(3);
    await vi.advanceTimersByTimeAsync(2_000);
    expect(asked.length).toBeGreaterThan(ready);
    await vi.advanceTimersByTimeAsync(10 * MIN);
    // As good as counted anew, all but the oldest days, and nothing of it has to be asked for again.
    const lately = (marks: Mark[]) => marks.filter((m) => m.at > T0 - 30 * DAY);
    expect(lately(r.marks!)).toEqual(lately(await reader().read()));
    asked.length = 0;
    pass(10 * MIN);
    void r.read();
    await vi.advanceTimersByTimeAsync(5 * MIN);
    expect(blocksOf(asked)).toEqual(['latest']);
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
        closer: Infinity,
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
      closer: Infinity,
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

describe('who put the money in', () => {
  const POT = chain.forwarderAddress.toLowerCase();
  const SALE = chain.genericCallForwarderAddress.toLowerCase().slice(2);
  const [ANN, BEN] = [addressOf(0xa), addressOf(0xb)];
  /** Ann puts 5 in, and again two days later. In between Ben puts in 20, somebody sells for 7, and Ben takes 8 out. */
  const PAID: Array<[block: number, from: string, amount: number]> = [[140_100_500, ANN, 5], [140_300_700, BEN, 20], [140_400_500, SALE, 7], [140_500_500, BEN, -8], [140_600_500, ANN, 5]];
  const setup = (o: { paid?: (from: number, to: number) => Array<{ from: string; amount: number }> | undefined; before?: () => number; astray?: typeof PAID } = {}) => {
    let head = HEAD;
    const at = (block: number) => T0 + (block - HEAD) * PACE;
    /** All that has come to that address or left it, also what adds no record. */
    const all = () => [...PAID, ...(o.astray ?? [])];
    const chainNodes = nodes({
      head: () => head, at, total: (b) => (o.before?.() ?? 100) + PAID.filter(([on]) => on <= b).length, there: (_, b) => 1000 + all().reduce((n, [on, , sum]) => n + (on <= b ? sum : 0), 0),
      paid: o.paid ?? ((from, to) => all().flatMap(([on, who, amount]) => (on >= from && on <= to && amount > 0 ? [{ from: who, amount }] : []))),
    });
    const reader = (more = {}) => new CrowdReader(chain, { fetchFn: chainNodes.fetchFn, nodes: [{ url: 'http://one', most: 50 }], witness: 'http://two', now: () => at(head), ...more });
    return { ...chainNodes, reader, pass: (ms: number) => (head += Math.round(ms / PACE)) };
  };
  const named = (marks: Mark[] | undefined) => marks?.flatMap((m) => (m.by ? [m.by] : []));
  const NAMES = [[[ANN.slice(0, 8), 5]], [[BEN.slice(0, 8), 20]], [], [[ANN.slice(0, 8), 5]]];

  it('is asked of one node, and only about the few minutes in which the cash has grown: the same for everybody', async () => {
    const { reader, heard } = setup();
    const marks = await reader().read();
    expect(heard.map((h) => h.url)).toEqual(Array(4).fill('http://two'));
    // The newest first, and each by itself: one of the many machines behind that node may take ten seconds for it.
    expect(heard.map((h) => h.spans)).toEqual([140_600, 140_400, 140_300, 140_100].map((k) => [[k * 1000 + 1, k * 1000 + 1000]]));
    // All that was paid in USDT to the one address of AnomaPay. Nothing else is named.
    expect(new Set(heard.flatMap((h) => h.about))).toEqual(new Set([`${chain.tokens.find((t) => t.symbol === 'USDT')!.address} ${TRANSFER}  0x${POT.slice(2).padStart(64, '0')}`]));
    // Of each address only the beginning is kept. What a sale has brought was put in by nobody.
    expect(named(marks)).toEqual(NAMES);
    const others = (amount: number) => company(marks, marks[0].at, T0, { symbol: 'USDT', amount }, []);
    expect([others(5), others(7), others(20), others(21)]).toEqual([2, 1, 1, 0]);
  });

  it('is asked for once, and kept from one visit to the next', async () => {
    const { reader, heard, pass } = setup();
    let kept: unknown;
    const keep = { read: () => kept, write: (what: unknown) => (kept = JSON.parse(JSON.stringify(what))) };
    const r = reader({ keep });
    await r.read();
    heard.length = 0;
    expect([named(await reader({ keep }).read()), heard]).toEqual([NAMES, []]);
    pass(10 * MIN);
    expect([named(await r.read()), heard]).toEqual([NAMES, []]);
    // Whatever else somebody has written there, it is worth nothing.
    const whole = kept as { of: string; known: Array<{ block: number; mark: Mark }> };
    for (const by of [7, ['x'], [['x', 'much']], [[1, 1]]]) {
      kept = { ...whole, known: whole.known.map((x) => (x.mark.by ? { ...x, mark: { ...x.mark, by } } : x)) };
      heard.length = 0;
      expect(named(await reader({ keep }).read())).toEqual(NAMES);
      expect(heard.length).toBeGreaterThan(0);
    }
  });

  it('is not asked where nobody has looked closely yet: the node tells only of a thousand blocks at a time', async () => {
    const { reader, heard } = setup();
    expect([named(await reader({ closer: 0 }).read()), heard]).toEqual([[], []]);
  });

  it('is not asked where somebody has sent cash straight to that address: no record came with it, nobody has it in AnomaPay, and it hides nobody', async () => {
    const CARL = addressOf(0xc);
    const count = async (...astray: typeof PAID) => {
      const { reader, heard } = setup({ astray });
      const r = reader();
      const marks = await r.read();
      const others = [3, 5, 7, 20, 21, 30].map((amount) => company(marks, marks[0]!.at, T0, { symbol: 'USDT', amount }, []));
      return { others, cash: marks.at(-1)!.there!.USDT, open: r.untoldSince(0), asked: heard.length, names: named(marks) };
    };
    const without = await count();
    expect(without).toEqual({ others: [2, 2, 1, 1, 0, 0], cash: 1029, open: undefined, asked: 4, names: NAMES });
    expect(await count([140_240_300, CARL, 30], [140_700_100, CARL, 40])).toEqual(without);
    // Minutes before or after a deposit the node tells of both, and one record stands for both. Which of them it was nobody can say, so it was the smaller one.
    expect((await count([140_300_900, CARL, 30])).others).toEqual([2, 2, 1, 1, 0, 0]);
    expect((await count([140_300_900, CARL, 4])).others).toEqual([2, 1, 0, 0, 0, 0]);
    // Nor is the node asked where it lies between two deposits that follow each other within minutes.
    PAID.push([140_302_500, ANN, 1]);
    try {
      expect(await count([140_301_500, CARL, 30])).toMatchObject({ others: [2, 2, 1, 1, 0, 0], cash: 1030, asked: 5 });
    } finally {
      PAID.pop();
    }
  });

  const paidFrom = (from: number, to: number) => PAID.flatMap(([on, who, amount]) => (on >= from && on <= to && amount > 0 ? [{ from: who, amount }] : []));

  it('is asked again where the node has left it open, or has told of less than has come', async () => {
    let turn = 0;
    const { reader, heard } = setup({ paid: (from, to) => (from !== 140_300_001 || ++turn > 1 ? paidFrom(from, to) : []) });
    expect(named(await reader().read())).toEqual(NAMES);
    // What it has told of at once it is not asked for again.
    expect(heard.map((h) => h.spans[0]![0])).toEqual([140_600_001, 140_400_001, 140_300_001, 140_100_001, 140_300_001]);
  });

  it('is asked for in two halves from the third time on: some of the many machines behind the node turn down a thousand blocks', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    // Today all of them do so.
    const { reader, heard } = setup({ paid: (from, to) => (to - from < 500 ? paidFrom(from, to) : undefined) });
    const marks = reader().read();
    await vi.advanceTimersByTimeAsync(2_000);
    expect(named(await marks)).toEqual(NAMES);
    expect(heard).toHaveLength(3 * 4);
    expect(heard.slice(8).map((h) => h.spans)).toEqual([140_600, 140_400, 140_300, 140_100].map((k) => [[k * 1000 + 1, k * 1000 + 500], [k * 1000 + 501, k * 1000 + 1000]]));
  });

  it('is left open while the node is silent, and then nobody can say how many there were', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, heard, down } = setup();
    down.add('http://two');
    let more = 0;
    const r = reader({ onCount: () => more++ });
    const marks = r.read();
    await vi.advanceTimersByTimeAsync(3_000);
    expect(named(await marks)).toEqual([]);
    const others = (all: Mark[]) => company(all, all[0].at, T0, { symbol: 'USDT', amount: 5 }, []);
    expect(others(await marks)).toBeUndefined();
    // Five times each, and then it is left alone. A minute later it is there again, and whoever shows the count hears of it.
    await vi.advanceTimersByTimeAsync(50_000);
    expect([heard.length, more]).toEqual([5 * 4, 1]);
    down.clear();
    await vi.advanceTimersByTimeAsync(9_000);
    expect([named(r.marks), named(await r.read()), heard.length, more]).toEqual([NAMES, NAMES, 6 * 4, 5]);
    expect(others(r.marks!)).toBe(2);
  });

  it('is known to be missing since a moment that can be told: when it was first asked for, or when that money came', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, down, pass } = setup();
    const at = (block: number) => T0 + (block - HEAD) * PACE;
    const r = reader();
    expect(r.untoldSince(0)).toBeUndefined();
    // The node is silent from the beginning on. All that was put in before that has been asked for since then.
    down.add('http://two');
    const count = async () => {
      const marks = r.read();
      await vi.advanceTimersByTimeAsync(6_000);
      return marks;
    };
    await count();
    expect([0, at(140_550_000), at(140_700_000)].map((from) => r.untoldSince(from))).toEqual([T0, T0, undefined]);
    // What comes in later is missing since it came, to a few minutes.
    PAID.push([141_041_200, ANN, 9]);
    try {
      pass(20 * HOUR);
      await count();
      expect([0, T0 + MIN].map((from) => r.untoldSince(from))).toEqual([T0, at(141_042_000)]);
      // And once it is told, nothing is missing any more.
      down.clear();
      await vi.advanceTimersByTimeAsync(5 * 60_000);
      expect(r.untoldSince(0)).toBeUndefined();
    } finally {
      PAID.pop();
    }
  });

  it('comes too late for a count that nodes have contradicted meanwhile. The one at hand stays as it was then', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    let before = 100;
    const { reader, fetchFn, pass } = setup({ before: () => before });
    let answer!: () => void;
    const late = new Promise<void>((ok) => (answer = ok));
    const slow = (async (url: string, init: { body: string }) => {
      if (init.body.includes((140_600_001).toString(16))) await late;
      return fetchFn(url, init as never);
    }) as unknown as typeof fetch;
    const r = reader({ fetchFn: slow });
    const count = r.read();
    await vi.advanceTimersByTimeAsync(6_000);
    const marks = await count;
    expect([marks.length > 30, named(marks)]).toEqual([true, NAMES.slice(0, 3)]);
    // Ten minutes later a node tells of fewer records than there have been.
    pass(10 * MIN);
    before = 50;
    expect(await r.read()).toEqual(marks);
    answer();
    await vi.advanceTimersByTimeAsync(100);
    expect(r.marks).toEqual(marks);
  });

  it('is given up after five minutes, until the next count', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, heard, down } = setup();
    down.add('http://two');
    void reader().read();
    await vi.advanceTimersByTimeAsync(3600_000);
    expect(heard).toHaveLength(5 * 5 * 4);
  });

  it('is never asked for more than the node answers in a minute: the newest is known first, and the rest a minute later', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    const many = Array.from({ length: 150 }, (_, i) => ({ on: 140_000_500 + i * 5_000, from: addressOf(0x1000 + i) }));
    const { fetchFn, heard } = nodes({
      head: () => HEAD, at: (b) => T0 + (b - HEAD) * PACE, total: (b) => many.filter(({ on }) => on <= b).length, there: (_, b) => 5 * many.filter(({ on }) => on <= b).length,
      paid: (from, to) => many.flatMap(({ on, from: who }) => (on >= from && on <= to ? [{ from: who, amount: 5 }] : [])),
    });
    const [refused, answered] = [[] as number[], [] as number[]];
    const inThisMinute = (all: number[]) => all.filter((at) => at > Date.now() - 60_000).length;
    // It answers sixty questions in a minute.
    const strict = (async (url: string, init: RequestInit) => {
      if (!String(init.body).includes('eth_getLogs')) return fetchFn(url, init);
      const isTooMuch = inThisMinute(answered) >= 60;
      (isTooMuch ? refused : answered).push(Date.now());
      return isTooMuch ? new Response('too many requests from this address', { status: 429 }) : fetchFn(url, init);
    }) as typeof fetch;
    const r = new CrowdReader(chain, { fetchFn: strict, nodes: [{ url: 'http://one', most: 50 }], witness: 'http://two', closer: Infinity, now: () => T0 });
    const marks = r.read();
    await vi.advanceTimersByTimeAsync(6_000);
    expect(named(await marks)).toEqual(many.slice(-60).map(({ from }) => [[from.slice(0, 8), 5]]));
    expect(inThisMinute(refused)).toBeLessThan(40);
    await vi.advanceTimersByTimeAsync(130_000);
    expect(named(r.marks)).toHaveLength(150);
    // What it has told of once it is not asked for again.
    expect(heard).toHaveLength(150);
  });

  it('keeps nobody waiting longer than six seconds, and tells what comes later when it comes', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, fetchFn } = setup();
    // The last two of the four get stuck, each on a machine that takes a minute, and one of them twice. After four seconds the next one is asked.
    let times = 0;
    const slow = (async (url: string, init: RequestInit) => {
      if (String(init.body).includes('eth_getLogs')) await new Promise((ok) => setTimeout(ok, [2, 3, 4].includes(times++) ? 60_000 : 1_000));
      return fetchFn(url, init);
    }) as typeof fetch;
    const heardOf: number[] = [];
    const r = reader({ fetchFn: slow, onCount: () => heardOf.push(named(r.marks)!.length) });
    const first = r.read();
    await vi.advanceTimersByTimeAsync(6_000);
    expect([named(await first), heardOf]).toEqual([[NAMES[0], NAMES[2], NAMES[3]], [3]]);
    await vi.advanceTimersByTimeAsync(4_000);
    expect([named(r.marks), heardOf]).toEqual([NAMES, [3, 4]]);
  });

  /** The answer of the node is made up at once, and is on its way for so long. */
  const after = (ms: number, fetchFn: typeof fetch) =>
    (async (url: string, init: RequestInit) => {
      const said = await fetchFn(url, init);
      if (String(init.body).includes('eth_getLogs')) await new Promise((ok) => setTimeout(ok, ms));
      return said;
    }) as typeof fetch;

  it('is waited for by everybody who asks meanwhile: a last look must not say that nobody knows, a second before it is known', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, fetchFn, asked } = setup();
    const r = reader({ fetchFn: after(2_000, fetchFn) });
    void r.read();
    await vi.advanceTimersByTimeAsync(1_000);
    expect(named(r.marks)).toEqual([]);
    asked.length = 0;
    const [second, quiet] = [r.read(), r.quietly()];
    await vi.advanceTimersByTimeAsync(1_000);
    expect([named(await second), named(await quiet), asked]).toEqual([NAMES, NAMES, []]);
  });

  it('is asked for by one round at a time, also on a phone that has slept through half a minute of the last one', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, heard, down, pass } = setup();
    down.add('http://two');
    const r = reader();
    void r.read();
    await vi.advanceTimersByTimeAsync(30_000);
    pass(20 * HOUR);
    heard.length = 0;
    void r.read();
    await vi.advanceTimersByTimeAsync(3600_000);
    expect(heard).toHaveLength(5 * 5 * 4);
  });

  it('is asked for again of whoever has counted, as long as they do not know it: a phone hears of it a minute after the bot', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, asked, pass } = setup();
    const all = await reader().read();
    asked.length = 0;
    let [says, turns, more] = ['nobody', 0, 0];
    const first = async () => {
      turns++;
      if (says === 'silent') throw new Error('no answer');
      return says === 'nobody' ? all.map((m) => ({ ...m, by: undefined })) : all;
    };
    const r = reader({ first, onCount: () => more++ });
    expect(named(await r.read())).toEqual([]);
    const minute = async () => (pass(MIN), await vi.advanceTimersByTimeAsync(MIN), [named(r.marks), turns, more]);
    // Once the phone is in a lift. Then the bot still does not know it. And then it does, and nobody has to ask any more.
    says = 'silent';
    expect(await minute()).toEqual([[], 2, 0]);
    says = 'nobody';
    expect(await minute()).toEqual([[], 3, 1]);
    says = 'all';
    expect(await minute()).toEqual([NAMES, 4, 2]);
    expect([await minute(), named(await r.quietly())]).toEqual([[NAMES, 4, 2], NAMES]);
    // Where nobody ever tells, it is over after four times, until the next count. Whoever counts anew meanwhile does not have two of them at it.
    says = 'nobody';
    pass(20 * MIN);
    expect([named(await r.read()), turns]).toEqual([[], 5]);
    for (let i = 0; i < 9; i++) await minute();
    expect(turns).toBe(9);
    pass(20 * MIN);
    await r.read();
    pass(20 * MIN);
    await r.read();
    expect(turns).toBe(11);
    await minute();
    expect(turns).toBe(12);
    expect(asked).toEqual([]);
  });

  it('never mixes what the next count has read already into the one at hand', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, fetchFn, down, pass } = setup();
    // Each answer takes a second, and who it was takes two and a half: then the next count has read some newer blocks, and not all of them.
    let sent = 0;
    const slow = (async (url: string, init: RequestInit) => (String(init.body).includes('eth_getLogs') && sent++, await new Promise((ok) => setTimeout(ok, 1_000)), fetchFn(url, init))) as typeof fetch;
    const r = reader({ fetchFn: after(1_500, slow) });
    down.add('http://two');
    PAID.push([HEAD + 1_500, ANN, 9]);
    try {
      let old: Mark[] | undefined;
      void r.read().then((marks) => (old = marks));
      while (!old) await vi.advanceTimersByTimeAsync(500);
      await vi.advanceTimersByTimeAsync(30_000);
      down.clear();
      // The phone sleeps for half an hour. Then the older round asks who it was, and the next count begins at once.
      pass(30 * MIN);
      sent = 0;
      while (!sent) await vi.advanceTimersByTimeAsync(100);
      void r.read();
      const seen: Mark[][] = [];
      for (let i = 0; i < 100; i++) {
        await vi.advanceTimersByTimeAsync(100);
        seen.push(r.marks!);
      }
      // As long as the next one is not there, the old one has its names, is in order, and ends where it did.
      const [told, end] = [seen.find((marks) => named(marks)!.length)!.map((m) => m.at), old.at(-1)!.at];
      expect([told, told.at(-1)]).toEqual([[...told].sort((a, b) => a - b), end]);
      expect(named(seen.at(-1))).toEqual([...NAMES, [[ANN.slice(0, 8), 9]]]);
    } finally {
      PAID.pop();
    }
  });

  it('gets into the count at hand, whichever round has heard it: on a phone that slept an older one may still be at work', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
    const { reader, fetchFn, down, pass } = setup();
    const r = reader({ fetchFn: after(3_000, fetchFn) });
    down.add('http://two');
    void r.read();
    await vi.advanceTimersByTimeAsync(65_000);
    // The first round is given up, and a minute later the node tells the next one. Before that has heard it all is counted anew, and now the node is silent again.
    down.clear();
    await vi.advanceTimersByTimeAsync(2_000);
    down.add('http://two');
    pass(10 * MIN);
    void r.read();
    await vi.advanceTimersByTimeAsync(3_000);
    expect(named(r.marks)).toEqual(NAMES);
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
    const r = new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], closer: Infinity, now: () => T0 });
    const marks = await r.read();
    expect(marks[0].at).toBeGreaterThan(T0 - 10 * DAY);
    expect(marks[0].at).toBeLessThan(T0 - 8 * DAY);
    // Before that nobody knows of anybody, and since then nobody has moved anything.
    expect([company(marks, T0 - 12 * DAY, T0 - HOUR, { symbol: 'USDT', amount: 10 }, []), company(marks, T0 - 12 * DAY, T0 - 11 * DAY, { symbol: 'USDT', amount: 10 }, [])]).toEqual([0, undefined]);
    // That there was nothing is known then, too, and not asked for again.
    asked.length = 0;
    await new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], closer: Infinity, now: () => T0 }).read();
    const whole = blocksOf(asked).length;
    asked.length = 0;
    let now = T0;
    const again = new CrowdReader(chain, { fetchFn, nodes: [{ url: 'http://one', most: 50 }], closer: Infinity, now: () => now });
    await again.read();
    now += 10 * MIN;
    await again.read();
    expect(blocksOf(asked)).toHaveLength(whole + 1);
    const never = nodes({ head: () => HEAD, at: () => T0, total: () => undefined });
    await expect(new CrowdReader(chain, { fetchFn: never.fetchFn, nodes: [{ url: 'http://one', most: 50 }], closer: Infinity, now: () => T0 }).read()).rejects.toThrow('no such contract');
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
