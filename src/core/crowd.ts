// How many hidden records AnomaPay holds on BNB Chain, now and at fixed moments before. AnomaPay's
// contract counts them in the open, so anyone can read this without a key. More records means more
// company to hide in.
//
// Whoever runs the node that answers must not learn from the question whom it is about. All of
// AnomaPay sees some fifteen steps a day, so asking "how many were there at 12:10, and how many at
// 12:50?" would name a deposit and the trade that belongs to it. So everybody asks for the same
// moments, whatever they did, and what was added between two of them is worked out here.
import type { ChainSettings } from './config.js';
import { inTime } from './patience.js';

type Fetch = typeof fetch;

/**
 * Public nodes that also answer for past blocks and take questions from a web page, and how many
 * blocks they let one question name. The second one lets nobody read everything twice in a row.
 */
const NODES = [
  { url: 'https://bsc.rpc.sentio.xyz', most: 5 },
  { url: 'https://bsc.api.pocket.network', most: 50 },
];
/**
 * The blocks asked for: the last `times` ones whose number can be divided by `every`. One block
 * comes about every 0.45 seconds, so that is every half hour for a day, every two hours for a week
 * and every day for five weeks.
 */
const GRID = [
  { every: 4_000, times: 48 },
  { every: 16_000, times: 84 },
  { every: 192_000, times: 35 },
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
}

const DAY = 86_400_000;
/** All hidden records, and how many of them the last 24 hours and the last 7 days added. Never more than there were: counted from the first mark within that time. */
export interface Crowd {
  total: number;
  day: number;
  week: number;
}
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

// One question gives both the count and the time of a block: Multicall3, a contract that everybody
// uses to ask several things at once, is asked for commitmentCount() of AnomaPay's contract and for
// its own getCurrentBlockTimestamp().
const MULTICALL = '0xcA11bde05977b3631167028862bE2a173976CA11';
const word = (hex: string | number) => (typeof hex === 'number' ? hex.toString(16) : hex.replace(/^0x/, '').toLowerCase()).padStart(64, '0');
const call = (to: string, data: string) => word(to) + word(64) + word(4) + data.padEnd(64, '0');
const question = (adapter: string) => {
  const calls = [call(adapter, 'c44956d1'), call(MULTICALL, '0f28c97d')];
  return `0x252dba42${word(32)}${word(2)}${word(64)}${word(64 + calls[0].length / 2)}${calls.join('')}`;
};
/** What there was at one block. No mark: AnomaPay's contract was not there yet. */
interface Reading {
  block: number;
  mark?: Mark;
}
/** The answer: the number of the block, then the two answers, each behind its length. */
function read(answer: unknown): Reading {
  const words = typeof answer === 'string' ? (answer.slice(2).match(/.{64}/g) ?? []).map((w) => Number(BigInt(`0x${w}`))) : [];
  const [block, , , , , length, total, , at] = words;
  if (length === 0) return { block };
  if (length !== 32 || at === undefined) throw new Error('a node answered with something else');
  return { block, mark: { at: at * 1000, total } };
}

/** The counts are read again when they are older than this: a clock that strikes every ten minutes always finds them so. */
const FRESH = 540_000;
/** And told for so long when no node answers. They are still true then, only not the newest. */
const USABLE = 3600_000;

export interface CrowdReaderOptions {
  /** Somebody who may have counted already and is asked before any node. */
  first?: () => Promise<Mark[] | undefined>;
  fetchFn?: Fetch;
  nodes?: typeof NODES;
  now?: () => number;
  /** Hears the time of the chain's newest block (milliseconds) whenever a node has just named it. */
  onTime?: (at: number) => void;
}

export class CrowdReader {
  /** What was counted before, and of which contract. The past does not change, so it is asked for once. */
  private known = new Map<number, Mark | undefined>();
  private of = '';
  private last?: { marks: Mark[]; at: number };
  private began: number;
  private asking?: Promise<Mark[]>;
  // Wrapped, not stored bare: a browser refuses `fetch` called as a method of another object.
  private fetchFn: Fetch;
  private nodes: typeof NODES;
  private now: () => number;

  constructor(private chain: Pick<ChainSettings, 'protocolAdapterAddress'>, private o: CrowdReaderOptions = {}) {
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
    // AnomaPay may move to a new contract while the bot runs.
    if (this.of !== this.chain.protocolAdapterAddress) this.known.clear();
    this.of = this.chain.protocolAdapterAddress;
    const [{ block: head, mark: newest }] = await this.ask(['latest']);
    if (!newest) throw new Error('there is no such contract');
    this.o.onTime?.(newest.at);
    const blocks = blocksAt(head);
    const missing = blocks.filter((b) => !this.known.has(b));
    const known = new Map([...this.known, ...(await this.ask(missing)).map(({ block, mark }) => [block, mark] as const)]);
    this.known = new Map(blocks.map((b) => [b, known.get(b)]));
    const marks = [...this.known.values(), newest].filter((m) => m !== undefined);
    // Records are only ever added. When one of these numbers says otherwise, none of them is kept.
    if (marks.some((m, i) => i > 0 && (m.at <= marks[i - 1].at || m.total < marks[i - 1].total))) {
      this.known.clear();
      throw new Error('the counts do not fit together');
    }
    this.last = { marks, at: this.now() };
    return marks;
  }

  /** The same node answers for all of these blocks, or the next one does. */
  private async ask(blocks: Array<number | 'latest'>): Promise<Reading[]> {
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

  private async askNode(url: string, blocks: Array<number | 'latest'>): Promise<Reading[]> {
    const data = question(this.chain.protocolAdapterAddress);
    const body = blocks.map((b, id) => ({ jsonrpc: '2.0', id, method: 'eth_call', params: [{ to: MULTICALL, data }, b === 'latest' ? b : `0x${b.toString(16)}`] }));
    type Answer = { id: number | null; result?: unknown; error?: { message?: string } };
    const answers = await inTime(8_000, async (signal) => {
      const res = await this.fetchFn(url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body), signal });
      if (!res.ok) throw new Error(`a node refused: ${res.status}`);
      // One question alone may be answered without a list around it.
      return [(await res.json()) as Answer | Answer[]].flat();
    });
    return blocks.map((block, id) => {
      const answer = answers.find((a) => a.id === id);
      if (!answer?.result) throw new Error(answer?.error?.message ?? 'a node left an answer out');
      const reading = read(answer.result);
      // A node without the past answers for the present and does not say so.
      if (block !== 'latest' && reading.block !== block) throw new Error('a node answered for another block');
      return reading;
    });
  }
}
