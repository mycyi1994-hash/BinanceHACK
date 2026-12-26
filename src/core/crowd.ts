// How much money lies in AnomaPay on BNB Chain, now and at fixed moments before. All of it lies at one
// address, so anyone can read that without a key, and see it grow and shrink when others use it. What
// that says about one's own steps is worked out in company.ts. Along with it goes how many hidden
// records there are: these are only ever added, and that shows whether the answers fit together.
//
// Whoever runs the node that answers must not learn from the question whom it is about. All of
// AnomaPay sees some fifteen steps a day there, so asking "how much was there at 12:10, and how much
// at 12:50?" would name a deposit and the trade that belongs to it. So everybody asks for the same
// moments, whatever they did: first every six hours, and then closer wherever the chain itself shows
// that somebody has done something.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, cashToken, numberOf } from './config.js';
import { type Fetch, A_DAY, MULTICALL, RECORD_NODES, TIME, apart, askNode, balanceAt, together } from './nodes.js';
import { pause } from './patience.js';

/** How many blocks each node lets one question name. The second one lets nobody read everything twice in a row. */
const NODES: Array<{ url: string; most: number }> = [
  { url: RECORD_NODES[0], most: 5 },
  { url: RECORD_NODES[1], most: 50 },
];
/**
 * The blocks asked for are those whose number can be divided by the first of these: one block comes
 * about every 0.45 seconds, so that is one every six hours. Where records were added between two of
 * them, those by the next number are asked for, too, and so on: every ninety minutes, every 23 and
 * every seven and a half. Elsewhere nobody has done anything. In five real weeks that took 1,100
 * blocks out of 6,700, and more than one step in the same few minutes was rare. A coarse look does
 * not only miss a third of what others do, because one puts in what the next one spends. It also
 * misses more the longer ago it was, and then what has been well hidden no longer is.
 */
const STEPS = [48_000, 12_000, 3_000, 1_000] as const;
/** Whoever counts for the first time looks back so far: five weeks. */
const TIMES = 140;
/** What was read is kept for so long: four months. If less were kept, the count would fall again while somebody's money lies there, and what has been well hidden no longer would be. */
const KEPT = 120 * A_DAY;
/** The newest blocks are left out. A node that is a little behind the others does not know them yet. */
const MARGIN = 200;
/** The blocks everybody asks for first at the time of block `head`, oldest first. `since`: up to there everything is known from earlier visits. */
export function blocksAt(head: number, since = Infinity): number[] {
  const last = Math.floor((head - MARGIN) / STEPS[0]);
  const first = Math.max(1, Math.ceil((head - KEPT) / STEPS[0]), Math.min(last - TIMES + 1, Math.ceil(since / STEPS[0])));
  return Array.from({ length: Math.max(0, last - first + 1) }, (_, i) => (first + i) * STEPS[0]);
}
/** The blocks between two others whose number can be divided by `step`. */
function between(from: number, to: number, step: number): number[] {
  const first = Math.floor(from / step) + 1;
  return Array.from({ length: Math.max(0, Math.ceil(to / step) - first) }, (_, i) => (first + i) * step);
}
const cut = <T>(all: T[], size: number): T[][] => Array.from({ length: Math.ceil(all.length / size) }, (_, i) => all.slice(i * size, (i + 1) * size));

/** So many questions are on their way to a node at a time. */
const AT_ONCE = 24;
/** So often a node is asked what it has not answered, after a pause that grows (milliseconds). Then the next one is. */
const TRIES = 3;
const REST_MS = 400;

/** What there was at a moment. */
export interface Mark {
  at: number;
  /** All hidden records. */
  total: number;
  /** What everybody together had in AnomaPay then, by the names of the coins: the cash at every mark, and all coins at the newest and at one a day. */
  there?: Record<string, number>;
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
  // A coin that was not there yet has nothing to say. Then nothing is known of it. Of the cash a small change counts, of the others five figures are plenty: all of it is sent to a phone.
  const figures = (t: TokenInfo) => (t.symbol === CASH_SYMBOL ? 9 : 5);
  const there = coins.flatMap((t, i) => (sums[i]?.length === 64 ? [[t.symbol, Number(numberOf(BigInt(`0x${sums[i]}`), t).toPrecision(figures(t)))] as const] : []));
  return { block, mark: { at: Number(`0x${at}`) * 1000, total: Number(`0x${total}`), there: Object.fromEntries(there) } };
}

/** Between two readings that tell of as many records nobody has done anything. */
const isSame = (a: Reading | undefined, b: Reading | undefined): boolean => a !== undefined && b !== undefined && a.mark?.total === b.mark?.total;
/** Those that follow each other and between which something has happened. */
const changesIn = (all: Reading[]): Array<[Reading, Reading]> => all.slice(1).flatMap((b, i) => (isSame(all[i], b) ? [] : [[all[i]!, b]]));
/** What an earlier visit has left, as far as it has the right form and is about these contracts. */
function keptOf(kept: unknown, of: string): Reading[] {
  const { of: whose, known } = (kept ?? {}) as Partial<Kept>;
  const isReading = (r?: Partial<Reading>) => Number.isSafeInteger(r?.block) && (r?.mark === undefined || [r.mark?.at, r.mark?.total, r.mark?.there?.[CASH_SYMBOL]].every((n) => Number.isFinite(n)));
  return whose === of && Array.isArray(known) && known.every(isReading) ? [...known].sort((a, b) => a.block - b.block) : [];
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
  /** Where what was read is kept from one visit to the next. Anybody may have changed it since. */
  keep?: { read: () => unknown; write: (what: Kept) => void };
}
/** What was read, and of which contracts. */
interface Kept {
  of: string;
  known: Reading[];
}

export class CrowdReader {
  /** What was read before, oldest first: the past does not change, so it is asked for once. Between two that say the same nothing has happened, so what was read there is left out. */
  private known: Reading[] = [];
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
    if (this.of !== of) this.known = keptOf(this.o.keep?.read(), of);
    this.of = of;
    // Where nobody answers even that, nobody has to wait for it to be said.
    const { found: [now], failure } = await this.ask(['latest'], 1);
    if (!now) throw failure;
    if (!now.mark) throw new Error('there is no such contract');
    this.o.onTime?.(now.mark.at);
    this.known = this.known.filter((r) => r.block >= now.block - KEPT && r.block < now.block);
    await this.learn(blocksAt(now.block, this.known.at(-1)?.block), now);
    for (const step of STEPS.slice(1)) await this.learn(changesIn([...this.known, now]).flatMap(([a, b]) => between(a.block, Math.min(b.block, now.block - MARGIN + 1), step)), now);
    const marks = [...this.known, now].flatMap((r) => r.mark ?? []);
    this.last = { marks, at: this.now() };
    return marks;
  }

  /** Reads what there was at these blocks, as far as that is not known. What was answered is kept, also when the rest was not: it need not be asked for again. */
  private async learn(blocks: number[], newest: Reading): Promise<void> {
    const isKnown = (block: number) => {
      const next = this.known.findIndex((r) => r.block >= block);
      return this.known[next]?.block === block || (block % A_DAY !== 0 && isSame(this.known[next - 1], this.known[next]));
    };
    const { found, left, failure } = await this.ask(blocks.filter((b) => !isKnown(b)));
    this.known = [...this.known, ...found].sort((a, b) => a.block - b.block);
    // Records are only ever added. When one of these numbers says otherwise, none of them is kept.
    const fits = [...this.known, newest].every(({ mark }, i, all) => !all[i - 1]?.mark || (mark && mark.at > all[i - 1]!.mark!.at && mark.total >= all[i - 1]!.mark!.total));
    this.known = fits ? this.known.filter((r, i, all) => r.block % A_DAY === 0 || !isSame(all[i - 1], r) || !isSame(r, all[i + 1])) : [];
    if (found.length || !fits) this.o.keep?.write({ of: this.of, known: this.known });
    if (!fits) throw new Error('the counts do not fit together');
    if (left.length) throw failure;
  }

  /** Asks for all of these blocks. What one node does not answer, the next one is asked for. A node now and then refuses one question among many, so after a pause it hears that one again: up to so many `tries`. */
  private async ask(blocks: Block[], tries = TRIES): Promise<{ found: Reading[]; left: Block[]; failure?: unknown }> {
    const found: Reading[] = [];
    let [left, failure] = [blocks, undefined as unknown];
    /** Returns what this node has not answered. */
    const missedBy = (url: string) => async (part: Block[]): Promise<Block[]> => {
      try {
        found.push(...(await this.askNode(url, part)));
        return [];
      } catch (e) {
        failure = e;
        return part;
      }
    };
    for (let turn = 0; turn < tries && left.length; turn++) {
      if (turn) await pause(turn * REST_MS);
      for (const { url, most } of this.nodes) {
        const missed: Block[][] = [];
        let silent = false;
        for (const group of cut(cut(left, most), AT_ONCE)) {
          const not: Block[][] = silent ? group : (await Promise.all(group.map(missedBy(url)))).filter((part) => part.length);
          // Whoever answers none of them is not asked for the rest.
          silent ||= not.length === group.length;
          missed.push(...not);
        }
        left = missed.flat();
      }
    }
    return { found, left, failure };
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
