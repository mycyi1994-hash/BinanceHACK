// How many others there are, and that asking for it does not tell the node whom it is about.
import { describe, expect, it } from 'vitest';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { CrowdReader, type Mark, blocksAt, crowdOf, daysFor } from '../src/core/crowd.js';
import { RECORDS_PER_DEPOSIT, RECORDS_PER_TRADE } from '../src/core/hiding.js';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES } from '../src/core/nodes.js';
import { type Step, assess, company } from '../src/core/trail.js';
import { nodes } from './counted.js';

const chain = chainOf(SNAPSHOT);
const MIN = 60_000;
const HOUR = 60 * MIN;
const DAY = 24 * HOUR;
const T0 = Date.UTC(2026, 11, 23, 7);
const HEAD = 140_980_500;
const PACE = 450;

/** One block every 0.45 seconds, one new record every 1,000 blocks: 192 in a day. */
function world() {
  let head = HEAD;
  const at = (block: number) => T0 + (block - HEAD) * PACE;
  const chainNodes = nodes({ head: () => head, at, total: (block) => Math.floor(block / 1000) });
  const now = () => at(head);
  const reader = (o = {}) => new CrowdReader(chain, { fetchFn: chainNodes.fetchFn, nodes: [{ url: 'http://one', most: 50 }, { url: 'http://two', most: 5 }], now, ...o });
  return { ...chainNodes, now, reader, pass: (ms: number) => (head += Math.round(ms / PACE)) };
}
const blocksOf = (asked: Array<{ blocks: Array<number | 'latest'> }>) => asked.flatMap((a) => a.blocks);

describe('the question to a public node', () => {
  it('is the same for everybody: it depends on the time of day and on nothing else', async () => {
    const { reader, asked } = world();
    await reader().read();
    const first = blocksOf(asked.splice(0));
    await reader().read();
    expect(blocksOf(asked)).toEqual(first);
    expect(first).toEqual(['latest', ...blocksAt(HEAD)]);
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

  it('names whole steps of the grid only: every half hour for a day, every two hours for a week, every day for five weeks', () => {
    const blocks = blocksAt(HEAD);
    expect(blocks).toEqual([...blocks].sort((a, b) => a - b));
    expect(blocks.every((b) => b % 4_000 === 0)).toBe(true);
    const gaps = blocks.slice(1).map((b, i) => ({ back: (HEAD - b) * PACE, gap: (b - blocks[i]) * PACE }));
    for (const { back, gap } of gaps) expect(gap).toBeLessThanOrEqual(back < DAY - 2 * HOUR ? 30 * MIN : back < 7 * DAY - DAY ? 2 * HOUR : DAY);
    expect((HEAD - blocks[0]) * PACE).toBeGreaterThan(34 * DAY);
    expect(blocks.length).toBeLessThan(150);
    // The newest blocks may not have reached every node.
    expect(HEAD - blocks.at(-1)!).toBeGreaterThanOrEqual(200);
    // Everybody who asks within the same half hour asks for the same blocks.
    expect(blocksAt(140_980_300)).toEqual(blocksAt(140_984_199));
    expect(blocksAt(140_984_200)).not.toEqual(blocksAt(140_984_199));
    // A chain that is younger than that is counted from its first step on.
    expect(blocksAt(9_000)).toEqual([4_000, 8_000]);
  });

  it('goes to one node in as few parts as it takes, and to the next when that one fails', async () => {
    const { reader, asked, down } = world();
    await reader().read();
    expect(asked.map((a) => a.url)).toEqual(Array(4).fill('http://one'));
    expect(Math.max(...asked.map((a) => a.blocks.length))).toBe(50);
    expect(new Set(asked.map((a) => a.contract))).toEqual(new Set([chain.protocolAdapterAddress.toLowerCase()]));
    asked.length = 0;
    down.add('http://one');
    expect(crowdOf(await reader().read()).total).toBe(140_980);
    const second = asked.filter((a) => a.url === 'http://two');
    expect(Math.max(...second.map((a) => a.blocks.length))).toBe(5);
    expect(blocksOf(second)).toEqual(['latest', ...blocksAt(HEAD)]);
    down.add('http://two');
    await expect(reader().read()).rejects.toThrow('a node refused: 503');
  });

  it('is asked again of another node when one has forgotten the past and answers for today', async () => {
    const { reader, asked, forgetful } = world();
    forgetful.add('http://one');
    const marks = await reader().read();
    expect(crowdOf(marks)).toMatchObject({ day: expect.any(Number) });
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
    // Five figures are plenty.
    expect(new Set(marks.map((m) => m.there!.USDT))).toEqual(new Set([1838.6]));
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

describe('about how long it takes until there are enough others', () => {
  const crowd = (day: number) => ({ total: 11_000, day, week: 200 });
  it('weighs the last day against a usual one, so that neither a holiday nor a rush is taken for the rule', () => {
    expect(daysFor(100, crowd(30))).toBeCloseTo(100 / 30, 6);
    // A day with four times as much as usual halves the time, and one with a quarter of it doubles it.
    expect([daysFor(100, crowd(120)), daysFor(100, crowd(7.5))].map((d) => d! / (100 / 30))).toEqual([expect.closeTo(0.5, 6), expect.closeTo(2, 6)]);
    expect([daysFor(0, crowd(30)), daysFor(-5, crowd(30))]).toEqual([0, 0]);
  });
  it('is not said after a day on which nobody came', () => expect(daysFor(100, crowd(0))).toBeUndefined());
});

describe('the count', () => {
  it('gives the total, the last day and the last week, never more than there were', async () => {
    const { reader } = world();
    const { total, day, week } = crowdOf(await reader().read());
    expect(total).toBe(140_980);
    // 192 a day. What the first half hour of the day and the first two hours of the week hold may be missing.
    expect(day).toBeGreaterThanOrEqual(188);
    expect(day).toBeLessThanOrEqual(192);
    expect(week).toBeGreaterThanOrEqual(7 * 192 - 17);
    expect(week).toBeLessThanOrEqual(7 * 192);
  });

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
    pass(HOUR);
    const later = await r.read();
    const [latest, ...more] = blocksOf(asked);
    expect(latest).toBe('latest');
    expect(more).toHaveLength(2);
    expect(later.at(-1)!.total - marks.at(-1)!.total).toBe(Math.floor((HEAD + (70 * MIN) / PACE) / 1000) - Math.floor(HEAD / 1000));
  });

  it('is asked for once when several want it at the same moment', async () => {
    const { reader, asked } = world();
    const r = reader();
    const [a, b] = await Promise.all([r.read(), r.read()]);
    expect(a).toBe(b);
    expect(asked).toHaveLength(4);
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
      expect(crowdOf(await r.read()).total).toBe(Math.floor((HEAD + (now() - T0) / PACE) / 1000));
    }
    expect(crowdOf(await reader({ first: async () => Promise.reject(new Error('silent')) }).read()).total).toBeGreaterThan(7);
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
    expect(crowdOf(marks).week).toBeGreaterThan(1_300);
    expect(company(marks, T0 - 12 * DAY, T0 - HOUR, [])).toBeLessThan(10 * 192);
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

describe('how many others there were between two moments', () => {
  /** Small, repeatable chance. */
  const dice = (seed: number) => () => ((seed = (seed * 48_271) % 2_147_483_647) - 1) / 2_147_483_646;

  it('is never said to be more than there were, whatever the marks and the own steps', () => {
    const chance = dice(20_261_223);
    let counted = 0;
    let alone = 0;
    for (let round = 0; round < 3_000; round++) {
      const span = (0.2 + chance() * 60) * HOUR;
      const start = T0 - span - chance() * 9 * DAY;
      const perHour = chance() * 6;
      const others = Array.from({ length: Math.round((span / HOUR + 40) * perHour) }, () => start - 20 * HOUR + chance() * (span + 40 * HOUR));
      // The own steps stand on the chain up to a minute and a half before the time the bot wrote down.
      const late = () => chance() * 90_000;
      const own: Array<{ on: number; step: Step }> = [
        { on: start, step: { kind: 'in', at: start + late(), got: { symbol: 'USDT', amount: 100 } } },
        ...(chance() < 0.5 ? [{ on: start + span * chance(), step: { kind: 'trade' as const, at: 0 } }] : []),
        { on: start + span, step: { kind: 'trade' as const, at: start + span + late() } },
      ];
      for (const o of own) o.step.at ||= o.on + late();
      const records = [...others, ...own.flatMap(({ on, step }) => Array<number>(step.kind === 'in' ? RECORDS_PER_DEPOSIT : RECORDS_PER_TRADE).fill(on))];
      const blocks = blocksAt(HEAD).map((b) => T0 + (b - HEAD) * PACE).concat(T0);
      const marks = blocks.map((at) => ({ at, total: 5_000 + records.filter((r) => r <= at).length }));
      const [from, to] = [own[0].step.at, own.at(-1)!.step.at];
      const said = company(marks, from, to, own.map((o) => o.step));
      const real = others.filter((r) => r > start && r <= to).length;
      if (said === undefined) continue;
      counted += 1;
      expect(said, `round ${round}`).toBeLessThanOrEqual(real);
      if (said < 5) alone += 1;
    }
    expect(counted).toBeGreaterThan(1_500);
    expect(alone).toBeGreaterThan(100);
  });

  const every = (ms: number, total: (hour: number) => number): Mark[] => Array.from({ length: 2 * DAY / ms + 1 }, (_, i) => T0 - 2 * DAY + i * ms).map((at) => ({ at, total: total((at - T0) / HOUR) }));
  const steady = every(30 * MIN, (h) => Math.floor(1_000 + 4 * h));

  it('counts between the marks that lie within, and takes the own records off', () => {
    // From 9:50 to 14:10 before: marks at 9:30 … 5:00 lie within, 4 an hour.
    const [from, to] = [T0 - 9 * HOUR - 50 * MIN, T0 - 4 * HOUR - 50 * MIN];
    expect(company(steady, from, to, [])).toBe(18);
    expect(company(steady, from, to, [{ kind: 'trade', at: T0 - 7 * HOUR }, { kind: 'in', at: T0 - 6 * HOUR }, { kind: 'trade', at: T0 - 20 * HOUR }])).toBe(13);
    // More of the own than were counted: nobody else then, not fewer than nobody.
    expect(company(steady, T0 - 2 * HOUR, T0 - HOUR, [{ kind: 'trade', at: T0 - 1.4 * HOUR }, { kind: 'trade', at: T0 - 1.6 * HOUR }])).toBe(0);
  });

  it('says nothing about a time too short to hold two marks, unless next to nothing was added around it', () => {
    const busy = every(30 * MIN, (h) => Math.floor(1_000 + 40 * h));
    const [from, to] = [T0 - 3 * HOUR + 2 * MIN, T0 - 3 * HOUR + 25 * MIN];
    expect(company(busy, from, to, [])).toBeUndefined();
    // Two were added in the half hour around it. Whether within the time that is asked about, nobody knows.
    expect(company(steady, from, to, [])).toBe(0);
    // The time since the newest mark is not known either.
    expect(company(steady, T0 + MIN, T0 + 9 * MIN, [])).toBeUndefined();
    expect(company(steady, T0 - 40 * MIN, T0 + 9 * MIN, [])).toBe(2);
    expect(company([{ at: T0, total: 5 }], T0 - DAY, T0, [])).toBeUndefined();
  });

  it('leads to a word that is careful where nobody could count', () => {
    const came = (before: number): Step[] => [{ kind: 'in', at: T0 - before, got: { symbol: 'USDT', amount: 100 } }];
    const said = (hours: number, marks?: Mark[]) => {
      const v = assess(came(hours * HOUR), T0, { marks })!;
      return [v.level, v.way[0].tie.clue, v.way[0].tie.others];
    };
    expect(said(5)).toEqual(['easy', 'soon', undefined]);
    expect(said(7)).toEqual(['possible', 'few', undefined]);
    expect(said(7, steady)).toEqual(['possible', 'few', 27]);
    expect(said(1, steady)).toEqual(['easy', 'alone', 3]);
  });

  it('takes nothing off for trades with pretend money: they are not among the records', () => {
    const trail: Step[] = [{ kind: 'in', at: T0 - 9 * HOUR, got: { symbol: 'USDT', amount: 100 } }, ...[7, 5, 3].map((h): Step => ({ kind: 'trade', at: T0 - h * HOUR, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 1 } }))];
    // From the deposit to the last trade, six hours: three trades and the deposit are the own ones.
    const others = (practice: boolean) => assess(trail, T0, { marks: steady, practice })!.way[0].tie.others;
    expect([others(false), others(true)]).toEqual([24 - 13, 24]);
  });
});
