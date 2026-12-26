// How many hidden records AnomaPay holds on BNB Chain, now and at fixed moments before, and how much
// money lies there. AnomaPay's contract counts the records in the open, and the money lies at one
// address, so anyone can read both without a key. More of them means more company to hide in.
//
// Whoever runs the node that answers must not learn from the question whom it is about. All of
// AnomaPay sees some fifteen steps a day, so asking "how many were there at 12:10, and how many at
// 12:50?" would name a deposit and the trade that belongs to it. So everybody asks for the same
// moments, whatever they did, and what was added between two of them is worked out here.
import { type ChainSettings, cashToken, numberOf } from './config.js';
import { type Fetch, MULTICALL, RECORD_NODES, TIME, apart, askNode, balanceAt, together } from './nodes.js';

/** How many blocks each node lets one question name. The second one lets nobody read everything twice in a row. */
const NODES: Array<{ url: string; most: number }> = [
  { url: RECORD_NODES[0], most: 5 },
  { url: RECORD_NODES[1], most: 50 },
];
/**
 * The blocks asked for: the last `times` ones whose number can be divided by `every`. One block
 * comes about every 0.45 seconds, so that is every half hour for a day, every two hours for a week
 * and every day for five weeks.
 */
const A_DAY = 192_000;
const GRID = [
  { every: 4_000, times: 48 },
  { every: 16_000, times: 84 },
  { every: A_DAY, times: 35 },
];
/** The newest blocks are left out. A node that is a little behind the others does not know them yet. */
const MARGIN = 200;
/** The blocks everybody asks for at the time of block `head`, oldest first. They change every 4,000 blocks. */
export function blocksAt(head: number): number[] {
  const last = (every: number) => Math.floor((head - MARGIN) / every);
  const blocks = GRID.flatMap(({ every, times }) => Array.from({ length: times }, (_, i) => (last(every) - i) * every));
  return [...new Set(blocks)].filter((b) => b > 0).sort((a, b) => a - b);
}

/** How many hidden records there were in all, at a moment. */
export interface Mark {
  at: number;
  total: number;
  /** What everybody together had in AnomaPay then, by the names of the coins: the cash at every mark, and all coins at the newest and at one a day. */
  there?: Record<string, number>;
}

const DAY = 86_400_000;
/** All hidden records, and how many of them the last 24 hours and the last 7 days added. Never more than there were: counted from the first mark within that time. */
interface Crowd {
  total: number;
  day: number;
  week: number;
}
/** So many hidden records are added on a usual day, going by five weeks up to December 25, 2026. */
const USUAL = 30;
/**
 * About how many days it takes until so many more are there. The last day says little about the
 * next ones, so it is weighed against a usual one. Held against those five weeks that was right to
 * within a factor of two four times out of five, so it is told as a guess. Undefined after a day
 * without any: then nobody can say.
 */
export const daysFor = (records: number, { day }: Crowd): number | undefined => (day > 0 ? Math.max(0, records) / Math.sqrt(day * USUAL) : undefined);

export function crowdOf(marks: Mark[]): Crowd {
  const { at, total } = marks.at(-1)!;
  const since = (ms: number) => total - marks.find((m) => m.at >= at - ms)!.total;
  return { total, day: since(DAY), week: since(7 * DAY) };
}

export type Stretch = [from: Mark, to: Mark];
/**
 * The marks around a time. `inner`: the longest stretch that lies within it, so no more was added
 * in that time than that. `outer`: the shortest one around it. Either is left out when there is none.
 */
export function around(marks: Mark[], from: number, to: number): { inner?: Stretch; outer?: Stretch } {
  const pair = (a?: Mark, b?: Mark): Stretch | undefined => (a && b && a.at < b.at ? [a, b] : undefined);
  return {
    inner: pair(marks.find((m) => m.at >= from), marks.findLast((m) => m.at <= to)),
    outer: pair(marks.findLast((m) => m.at <= from), marks.find((m) => m.at >= to)),
  };
}

type Asked = Pick<ChainSettings, 'chain' | 'protocolAdapterAddress' | 'forwarderAddress' | 'tokens'>;
type Block = number | 'latest';
/** The coins to ask for: now and once a day all of them, whatever anybody holds, and in between the cash alone. */
const coinsAt = (chain: Asked, block: Block) => (block === 'latest' || block % A_DAY === 0 ? chain.tokens : [cashToken(chain)]);
/** One question gives all of it: how many records AnomaPay's contract holds, its commitmentCount(), the time of the block, and how much lies there. */
const question = (chain: Asked, block: Block) => together([[chain.protocolAdapterAddress, 'c44956d1'], [MULTICALL, TIME], ...coinsAt(chain, block).map((t) => balanceAt(t.address, chain.forwarderAddress))]);
/** What there was at one block. No mark: AnomaPay's contract was not there yet. */
interface Reading {
  block: number;
  mark?: Mark;
}
function read(answer: unknown, chain: Asked, asked: Block): Reading {
  const coins = coinsAt(chain, asked);
  const { block, said: [total, at, ...sums] } = apart(answer, 2 + coins.length);
  if (!total) return { block };
  if (total.length !== 64 || at?.length !== 64) throw new Error('a node answered with something else');
  // A coin that was not there yet has nothing to say. Then nothing is known of it. Five figures are plenty, and quickly sent to a phone.
  const there = coins.flatMap((t, i) => (sums[i]?.length === 64 ? [[t.symbol, Number(numberOf(BigInt(`0x${sums[i]}`), t).toPrecision(5))] as const] : []));
  return { block, mark: { at: Number(`0x${at}`) * 1000, total: Number(`0x${total}`), there: Object.fromEntries(there) } };
}

/** The counts are read again when they are older than this: a clock that strikes every ten minutes always finds them so. */
const FRESH = 540_000;
/** And told for so long when no node answers. They are still true then, only not the newest. */
const USABLE = 3600_000;

interface CrowdReaderOptions {
  /** Somebody who may have counted already and is asked before any node. */
  first?: () => Promise<Mark[] | undefined>;
  fetchFn?: Fetch;
  nodes?: typeof NODES;
  now?: () => number;
  /** Hears the time of the chain's newest block (milliseconds) whenever a node has just named it. */
  onTime?: (at: number) => void;
}

export class CrowdReader {
  /** What was counted before, and of which contracts. The past does not change, so it is asked for once. */
  private known = new Map<number, Mark | undefined>();
  private of = '';
  private last?: { marks: Mark[]; at: number };
  private began: number;
  private asking?: Promise<Mark[]>;
  // Wrapped, not stored bare: a browser refuses `fetch` called as a method of another object.
  private fetchFn: Fetch;
  private nodes: typeof NODES;
  private now: () => number;

  constructor(private chain: Asked, private o: CrowdReaderOptions = {}) {
    this.fetchFn = o.fetchFn ?? ((input, init) => fetch(input, init));
    this.nodes = o.nodes ?? NODES;
    this.now = o.now ?? Date.now;
    this.began = this.now();
  }

  /** The last count, if it was made less than `ms` ago. A clock that was set back must not keep it alive, so both directions count. */
  private within(ms: number): Mark[] | undefined {
    return this.last && Math.abs(this.now() - this.last.at) < ms ? this.last.marks : undefined;
  }

  /** What was counted last, if that is not too long ago. Asks nobody. */
  get marks(): Mark[] | undefined {
    return this.within(USABLE);
  }

  /** When they were counted last. As long as they never were: when that was tried for the first time. */
  get countedAt(): number {
    return this.last?.at ?? this.began;
  }

  /** The counts, oldest first. The last one is of the newest block, at most ten minutes ago. */
  async read(): Promise<Mark[]> {
    const fresh = this.within(FRESH);
    if (fresh) return fresh;
    this.asking ??= this.count().finally(() => (this.asking = undefined));
    try {
      return await this.asking;
    } catch (e) {
      if (this.marks) return this.marks;
      throw e;
    }
  }

  /** The same without asking any node: what `first` says, or what was counted last. */
  async quietly(): Promise<Mark[] | undefined> {
    return this.within(FRESH) ?? (await this.handed()) ?? this.marks;
  }

  private async handed(): Promise<Mark[] | undefined> {
    const marks = await this.o.first?.().catch(() => undefined);
    if (!marks?.length) return undefined;
    this.last = { marks, at: this.now() };
    return marks;
  }

  private async count(): Promise<Mark[]> {
    const given = await this.handed();
    if (given) return given;
    // AnomaPay may move to new contracts while the bot runs.
    const of = `${this.chain.protocolAdapterAddress} ${this.chain.forwarderAddress}`;
    if (this.of !== of) this.known.clear();
    this.of = of;
    const [now] = await this.ask(['latest']);
    const newest = now?.mark;
    if (!newest) throw new Error('there is no such contract');
    this.o.onTime?.(newest.at);
    const blocks = blocksAt(now.block);
    const missing = blocks.filter((b) => !this.known.has(b));
    const known = new Map([...this.known, ...(await this.ask(missing)).map(({ block, mark }) => [block, mark] as const)]);
    this.known = new Map(blocks.map((b) => [b, known.get(b)]));
    const marks = [...this.known.values(), newest].filter((m) => m !== undefined);
    // Records are only ever added. When one of these numbers says otherwise, none of them is kept.
    if (marks.some((m, i) => marks.slice(Math.max(0, i - 1), i).some((before) => m.at <= before.at || m.total < before.total))) {
      this.known.clear();
      throw new Error('the counts do not fit together');
    }
    this.last = { marks, at: this.now() };
    return marks;
  }

  /** The same node answers for all of these blocks, or the next one does. */
  private async ask(blocks: Block[]): Promise<Reading[]> {
    let failure: unknown;
    for (const { url, most } of this.nodes) {
      const parts = Array.from({ length: Math.ceil(blocks.length / most) }, (_, i) => blocks.slice(i * most, (i + 1) * most));
      try {
        return (await Promise.all(parts.map((part) => this.askNode(url, part)))).flat();
      } catch (e) {
        failure = e;
      }
    }
    throw failure;
  }

  private async askNode(url: string, blocks: Block[]): Promise<Reading[]> {
    const answers = await askNode(url, blocks.map((b) => ({ method: 'eth_call', params: [{ to: MULTICALL, data: question(this.chain, b) }, b === 'latest' ? b : `0x${b.toString(16)}`] })), this.fetchFn);
    return blocks.map((block, i) => {
      const reading = read(answers[i], this.chain, block);
      // A node without the past answers for the present and does not say so.
      if (block !== 'latest' && reading.block !== block) throw new Error('a node answered for another block');
      return reading;
    });
  }
}
