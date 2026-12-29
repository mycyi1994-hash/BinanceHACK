// How much money lies in AnomaPay on BNB Chain, now and at fixed moments before. All of it lies at one
// address, so anyone can read that without a key, and see it grow and shrink when others use it. Where
// it has grown, the chain also names the address that the money came from. What all that says about
// one's own steps is worked out in company.ts. Along with it goes how many hidden records there are:
// these are only ever added, and that shows whether the answers fit together.
//
// Whoever runs the node that answers must not learn from the question whom it is about. All of
// AnomaPay sees some fifteen steps a day there, so asking "how much was there at 12:10, and how much
// at 12:50?" would name a deposit and the trade that belongs to it. So everybody asks for the same
// moments, whatever they did: first every six hours, and then closer wherever the chain itself shows
// that money has come or gone.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, cashToken, numberOf } from './config.js';
import { type Fetch, A_DAY, MULTICALL, type NodeCall, RECORD_NODES, TIME, TRANSFER, apart, askNode, askSome, balanceAt, together, word } from './nodes.js';
import { inTime, pause } from './patience.js';

/** How many blocks each node lets one question name. The second one lets nobody read everything twice in a row. */
const NODES: Array<{ url: string; most: number }> = [
  { url: RECORD_NODES[0], most: 5 },
  { url: RECORD_NODES[1], most: 50 },
];
/**
 * Of all nodes that take questions from a web page only this one tells who paid whom five weeks ago. Many machines stand
 * behind its one address. On December 28, 2026 every fourth turned down a thousand blocks at once or lacked one of them, and
 * every twentieth took ten seconds for what the next one knew at once. So each question goes out by itself, so many of them
 * at a time, and up to so often until it is answered.
 */
const WITNESS: string = RECORD_NODES[1];
const LANES = 12;
const TURNS = 5;
/** No machine turns down so few. From the third time on a question is asked in two halves. */
const HALF = 500;
/** It answers sixty questions in a minute. After so many misses in a row it is left alone until the next one. */
const ENOUGH = 20;
/** Nobody waits longer for that. What is still open then is looked for a minute later, and so many times in all. */
const WITNESS_MS = 6_000;
const A_MINUTE = 60_000;
const MINUTES = 5;
/**
 * The blocks asked for are those whose number can be divided by the first of these: one block comes
 * about every 0.45 seconds, so that is one every six hours. Where the cash has changed between two of
 * them, those by the next number are asked for, too, and so on: every ninety minutes, every 23 and
 * every seven and a half. More than one step in the same few minutes is rare. A coarse look does
 * not only miss a third of what others do, because one puts in what the next one spends. It also
 * misses more the longer ago it was, and then what has been well hidden no longer is.
 */
const STEPS = [48_000, 12_000, 3_000, 1_000] as const;
/**
 * Where so many records were added, some money may have come and gone although the cash is the same: a deposit leaves one of
 * them, a trade four. Fewer than that are mostly the grains of dust that programs move. On December 28, 2026 five weeks took
 * 850 blocks this way. With every record looked into they had taken 1,240, and both had found the same.
 */
const MANY = 8;
/**
 * So many blocks at most are asked for closer in one go: those of the last week first, and of all others the newest first.
 * The rest comes a minute later. Otherwise a first visit would ask the more at once the more people use AnomaPay, up to
 * 1,300 times, and a public node turns away whoever asks too much.
 */
const CLOSER = 600;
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

/** Smaller moves of cash than this are fees. */
export const FEES = 0.2;

/** What there was at a moment. */
export interface Mark {
  at: number;
  /** All hidden records. */
  total: number;
  /** What everybody together had in AnomaPay then, by the names of the coins: the cash at every mark, and all coins at the newest and at one a day. */
  there?: Record<string, number>;
  /** The cash that was put in since the mark before: how the address begins that it came from, and how much it was. Left out where the cash has not grown, and where nobody could tell. */
  by?: Payment[];
}
type Payment = [from: string, amount: number];
/** The marks before which cash has come in, whoever put it in. */
export const grownIn = (marks: readonly Mark[]): Mark[] =>
  marks.slice(1).filter((m, i) => (m.there?.[CASH_SYMBOL] ?? 0) - (marks[i]!.there?.[CASH_SYMBOL] ?? Infinity) >= FEES);

const HOUR_MS = 3600_000;
/**
 * Whether such a count may be told as what is so right now. A node that stands still goes on answering, with what was
 * true then. And should AnomaPay move to new contracts, nothing would ever happen at the old ones again. The web page and
 * the practice in the app know no others than those that they were made with.
 */
export function isOfToday(marks: readonly Mark[], now: number): boolean {
  const last = marks.at(-1);
  if (!last || now - last.at > 2 * HOUR_MS) return false;
  const before = marks.findLast(({ at }) => at < last.at - 48 * HOUR_MS);
  return before?.total !== last.total;
}

type Asked = Pick<ChainSettings, 'chain' | 'protocolAdapterAddress' | 'forwarderAddress' | 'genericCallForwarderAddress' | 'tokens'>;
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
const byBlock = (a: Reading, b: Reading) => a.block - b.block;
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
const cashIn = ({ mark }: Reading) => mark?.there?.[CASH_SYMBOL];

/** Asks for all cash that was paid to AnomaPay from one block up to another. */
const paidTo = (chain: Asked, from: number, to: number): NodeCall => ({
  method: 'eth_getLogs',
  params: [{ address: cashToken(chain).address, topics: [TRANSFER, null, `0x${word(chain.forwarderAddress)}`], fromBlock: `0x${from.toString(16)}`, toBlock: `0x${to.toString(16)}` }],
});
/** A payment as a coin has written it down, see `TRANSFER`. */
interface Note {
  topics: string[];
  data: string;
}
/**
 * Who put cash in between two readings, by what a node says was paid to AnomaPay in each part of that time. What a sale in
 * AnomaPay has brought comes from the contract that carries out swaps, and so it is nobody's deposit. Nothing where one of
 * these is no answer, or not all of it: at least as much must have come as there is more. `records`: so many were added.
 */
function paidIn(answers: unknown[], chain: Asked, grown: number, records: number): Payment[] | undefined {
  const isNote = (n?: Partial<Note> | null): n is Note => /^0x0{24}[\da-f]{40}$/i.test(String(n?.topics?.[1])) && /^0x[\da-f]{64}$/i.test(String(n?.data));
  const notes = answers.flat() as Array<Partial<Note> | undefined>;
  if (!notes.every(isNote)) return undefined;
  const all = notes.map(({ topics, data }) => ({ from: topics[1]!.slice(26).toLowerCase(), amount: numberOf(BigInt(data), cashToken(chain)) }));
  if (all.reduce((n, p) => n + p.amount, 0) < grown - 0.01) return undefined;
  const people = all.flatMap(({ from, amount }): Payment[] => (word(from) === word(chain.genericCallForwarderAddress) ? [] : [[from.slice(0, 8), amount]]));
  // Each deposit adds a record. Where more was paid than that, some of it was sent straight to that address, and nobody can say which. So the smallest sums count.
  return people.length > records ? people.sort((a, b) => a[1] - b[1]).slice(0, records) : people;
}
/**
 * Each deposit adds a hidden record. Cash that has come without one was sent straight to that address, by mistake for the
 * most part. Nobody has it in AnomaPay, and it hides nobody. So from then on it is left out.
 */
function withoutStrays(marks: Mark[]): Mark[] {
  let astray = 0;
  return marks.map((m, i) => {
    const [is, was] = [m, marks[i - 1]].map((x) => x?.there?.[CASH_SYMBOL]);
    if (is === undefined) return m;
    if (was !== undefined && is > was && m.total === marks[i - 1]!.total) astray += is - was;
    return astray ? { ...m, there: { ...m.there, [CASH_SYMBOL]: Number((is - astray).toPrecision(9)) } } : m;
  });
}
/** Those that follow each other and between which money has come or gone, or may have. */
const changesIn = (all: Reading[]): Array<[Reading, Reading]> =>
  all.slice(1).flatMap((b, i) => (cashIn(all[i]!) !== cashIn(b) || (b.mark?.total ?? 0) - (all[i]!.mark?.total ?? 0) >= MANY ? [[all[i]!, b]] : []));
/** What an earlier visit has left, as far as it has the right form and is about these contracts. */
function keptOf(kept: unknown, of: string): Reading[] {
  const { of: whose, known } = (kept ?? {}) as Partial<Kept>;
  const isPaid = (by: unknown) => by === undefined || (Array.isArray(by) && by.every((p) => Array.isArray(p) && typeof p[0] === 'string' && Number.isFinite(p[1])));
  const isReading = (r?: Partial<Reading>) => Number.isSafeInteger(r?.block) && (r?.mark === undefined || ([r.mark?.at, r.mark?.total, r.mark?.there?.[CASH_SYMBOL]].every((n) => Number.isFinite(n)) && isPaid(r.mark.by)));
  return whose === of && Array.isArray(known) && known.every(isReading) ? [...known].sort(byBlock) : [];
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
  /** Another limit than `CLOSER`. */
  closer?: number;
  /** Who is asked who put the money in. */
  witness?: string;
  /** Hears of each count when it is handed out, and whenever more of it has come after that, see `goOn`. */
  onCount?: () => void;
}
/** What was read, and of which contracts. */
interface Kept {
  of: string;
  known: Reading[];
}
/** The count at hand. */
interface Counted {
  marks: Mark[];
  at: number;
  /** The newest block of it, if it was made here. Then more of it may come. */
  now?: Reading;
  /** Somebody has been given it. */
  isOut?: boolean;
}

export class CrowdReader {
  /** What was read before, oldest first: the past does not change, so it is asked for once. Between two that say the same nothing has happened, so what was read there is left out. */
  private known: Reading[] = [];
  private of = '';
  private last?: Counted;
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

  /** Since when no node has told, however often it was asked, who put in what has come after this moment. Nothing where that is known of all of it. */
  untoldSince(from: number): number | undefined {
    const first = this.last && grownIn(this.last.marks).find((m) => m.at > from && !m.by);
    return first && Math.max(first.at, this.began);
  }

  /** The counts, oldest first. The last one is of the newest block, at most ten minutes ago. */
  async read(): Promise<Mark[]> {
    const fresh = this.within(FRESH);
    // The next one that is about to be handed out is waited for: a node is just telling who put the money in.
    if (fresh && !this.asking) return fresh;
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
    return this.within(FRESH) ? this.read() : ((await this.handed()) ?? this.marks);
  }

  private async handed(): Promise<Mark[] | undefined> {
    const marks = await this.o.first?.().catch(() => undefined);
    if (!marks?.length) return undefined;
    const last: Counted = { marks, at: this.now() };
    this.last = last;
    void this.askAgain(last);
    return marks;
  }

  /** Whoever has counted may not know yet who put the money in, and be told a minute later. So they are asked again as often as a node would be, see `goOn`. */
  private async askAgain(last: Counted): Promise<void> {
    for (let minute = 1; minute < MINUTES && grownIn(last.marks).some((m) => !m.by); minute++) {
      await pause(A_MINUTE);
      if (this.last !== last) return;
      const marks = await this.o.first?.().catch(() => undefined);
      if (this.last !== last) return;
      if (!marks?.length) continue;
      Object.assign(last, { marks, at: this.now() });
      this.o.onCount?.();
    }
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
    await this.learn(this.news(blocksAt(now.block, this.known.at(-1)?.block)), now);
    const whole = await this.lookCloser(now);
    const last: Counted = { marks: [], at: this.now(), now };
    this.last = last;
    this.tell();
    await inTime(WITNESS_MS, () => this.hearWitness()).catch(() => undefined);
    last.isOut = true;
    this.o.onCount?.();
    void this.goOn(last, whole).catch(() => undefined);
    return last.marks;
  }

  /** Puts all that is known by now into the count at hand, whichever round has brought it. */
  private tell(): void {
    const { last } = this;
    if (!last?.now) return;
    const { now } = last;
    last.marks = withoutStrays([...this.known.filter((r) => r.block < now.block), now].flatMap((r) => r.mark ?? []));
    if (last.isOut) this.o.onCount?.();
  }

  /** Looks closer wherever money has come or gone, or may have. Returns whether that was all, see `CLOSER`. */
  private async lookCloser(now: Reading): Promise<boolean> {
    let left = this.o.closer ?? CLOSER;
    let whole = true;
    for (const from of [now.block - 7 * A_DAY, 0]) {
      for (const step of STEPS.slice(1)) {
        const moved = changesIn([...this.known, now]).filter(([, b]) => b.block > from);
        const closer = this.news(moved.flatMap(([a, b]) => between(a.block, Math.min(b.block, now.block - MARGIN + 1), step)));
        const part = closer.slice(Math.max(0, closer.length - left));
        left -= part.length;
        whole &&= part.length === closer.length;
        await this.learn(part, now);
      }
    }
    return whole;
  }

  /**
   * Whoever has not been told of hides nobody, and where nobody has looked closely, there may be more of them. So both are
   * looked for once a minute after the count was handed out, and then by the next one.
   */
  private async goOn(last: Counted, whole: boolean): Promise<void> {
    for (let minute = 1; minute < MINUTES; minute++) {
      await pause(A_MINUTE);
      // The next count has begun meanwhile, or is made already: on a phone that sleeps a minute may take a night.
      if (this.asking || this.last !== last) return;
      if (!whole) {
        whole = await this.lookCloser(last.now!);
        this.tell();
      }
      await this.hearWitness();
    }
  }

  /**
   * Asks who put the cash in, wherever it has grown and nobody has told yet: the newest first, for on that hangs how well
   * hidden is what came in last. Whatever has come is told at once.
   */
  private async hearWitness(): Promise<void> {
    const open = this.known.slice(1).flatMap((b, i) => {
      const a = this.known[i]!;
      const [grown, records] = [(cashIn(b) ?? 0) - (cashIn(a) ?? Infinity), (b.mark?.total ?? 0) - (a.mark?.total ?? 0)];
      return grown >= FEES && records > 0 && !b.mark!.by && b.block - a.block <= STEPS[3] ? [{ from: a.block, b, grown, records }] : [];
    }).reverse();
    let [next, missed] = [0, 0];
    const hear = async ({ from, b, grown, records }: (typeof open)[number]) => {
      for (let turn = 0; turn < TURNS && missed < ENOUGH && !b.mark!.by; turn++) {
        if (turn) await pause(REST_MS);
        const questions = turn < 2 ? [paidTo(this.chain, from + 1, b.block)] : [paidTo(this.chain, from + 1, from + HALF), paidTo(this.chain, from + HALF + 1, b.block)];
        const by = paidIn(await askSome(this.o.witness ?? WITNESS, questions, this.fetchFn).catch(() => [undefined]), this.chain, grown, records);
        missed = by ? 0 : missed + 1;
        if (!by) continue;
        b.mark = { ...b.mark!, by };
        // Where nodes have contradicted each other meanwhile, all that was read is thrown away. The count at hand then stays as it was.
        if (this.known.includes(b)) this.tell();
      }
    };
    await Promise.all(Array.from({ length: LANES }, async () => {
      while (next < open.length && missed < ENOUGH) await hear(open[next++]!);
    }));
    if (open.length) this.o.keep?.write({ of: this.of, known: this.known });
  }

  /** Those of these blocks of which it is not known yet what there was. */
  private news(blocks: number[]): number[] {
    return blocks.filter((block) => {
      const next = this.known.findIndex((r) => r.block >= block);
      return this.known[next]?.block !== block && (block % A_DAY === 0 || !isSame(this.known[next - 1], this.known[next]));
    });
  }

  /** Reads what there was at these blocks. What was answered is kept, also when the rest was not: it need not be asked for again. */
  private async learn(blocks: number[], newest: Reading): Promise<void> {
    const { found, left, failure } = await this.ask(blocks);
    this.known = [...new Map([...found, ...this.known].map((r) => [r.block, r])).values()].sort(byBlock);
    // Records are only ever added. When one of these numbers says otherwise, none of them is kept. A round that slept may end while the next one is at work, which knows newer blocks.
    const fits = [...this.known.filter((r) => r.block !== newest.block), newest].sort(byBlock).every(({ mark }, i, all) => !all[i - 1]?.mark || (mark && mark.at > all[i - 1]!.mark!.at && mark.total >= all[i - 1]!.mark!.total));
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
