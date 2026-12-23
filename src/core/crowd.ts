// How many hidden records AnomaPay holds on BNB Chain, now and before. AnomaPay's contract counts
// them in the open, so anyone can read this without a key, and reading it says nothing about you:
// the question is the same for everybody. More records means more company to hide in.
import { inTime } from './patience.js';

type Fetch = typeof fetch;

/** Public nodes that also answer for past blocks and accept questions from a web page. */
export const HISTORY_NODES = ['https://bsc.rpc.sentio.xyz', 'https://bsc.api.pocket.network'];
/** commitmentCount() */
const COUNT = '0xc44956d1';

export interface Crowd {
  /** All hidden records so far. */
  total: number;
  /** Added in the last 24 hours and the last 7 days. */
  day: number;
  week: number;
  /** When this was read. */
  at: number;
}

/** Counts are only asked for at full ten minutes, so the node that answers cannot tell which moment somebody was interested in. */
const MARK = 600_000;
/** The full ten minutes that lie between two moments, or nothing if there are none. */
export function marksBetween(from: number, to: number): { from: number; to: number } | undefined {
  const [a, b] = [Math.ceil(from / MARK) * MARK, Math.floor(to / MARK) * MARK];
  return a < b ? { from: a, to: b } : undefined;
}

export class CrowdReader {
  private last?: { crowd: Crowd; head: number; headAt: number; msPerBlock: number };

  constructor(
    private adapter: string,
    // Wrapped, not stored bare: a browser refuses `fetch` called as a method of another object.
    private fetchFn: Fetch = (input, init) => fetch(input, init),
    private nodes = HISTORY_NODES,
    private now: () => number = Date.now,
  ) {}

  private async ask<T>(method: string, params: unknown[]): Promise<T> {
    let failure: unknown;
    for (const node of this.nodes) {
      try {
        const answer = await inTime(8_000, async (signal) => {
          const res = await this.fetchFn(node, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal });
          return (await res.json()) as { result?: T; error?: { message?: string } };
        });
        if (answer.result !== undefined && answer.result !== null) return answer.result;
        failure = new Error(answer.error?.message ?? 'no answer');
      } catch (e) {
        failure = e;
      }
    }
    throw failure;
  }

  private countAt = async (block: number) => Number(BigInt(await this.ask<string>('eth_call', [{ to: this.adapter, data: COUNT }, `0x${block.toString(16)}`])));
  private timeOf = async (block: number) => Number(BigInt((await this.ask<{ timestamp: string }>('eth_getBlockByNumber', [`0x${block.toString(16)}`, false])).timestamp)) * 1000;

  /** The counts, read again when older than ten minutes. */
  async read(): Promise<Crowd> {
    if (this.last && this.now() - this.last.crowd.at < 600_000) return this.last.crowd;
    const head = Number(BigInt(await this.ask<string>('eth_blockNumber', [])));
    const [headAt, before] = await Promise.all([this.timeOf(head), this.timeOf(head - 190_000)]);
    const msPerBlock = (headAt - before) / 190_000;
    const back = (ms: number) => head - Math.round(ms / msPerBlock);
    const [total, day, week] = await Promise.all([this.countAt(head), this.countAt(back(86_400_000)), this.countAt(back(7 * 86_400_000))]);
    const crowd = { total, day: total - day, week: total - week, at: this.now() };
    this.last = { crowd, head, headAt, msPerBlock };
    return crowd;
  }

  /**
   * Records added in the full ten minutes that lie between two moments. That is never more than
   * there really were: whoever reads it must not feel better hidden than they are.
   */
  async between(from: number, to: number): Promise<number> {
    const marks = marksBetween(from, to);
    if (!marks) throw new Error('too short a time to count');
    await this.read();
    const [a, b] = await Promise.all([marks.from, marks.to].map(async (t) => this.countAt(await this.blockAt(t))));
    return Math.max(0, b - a);
  }

  /** The block that was the newest one at a moment, to within a minute. */
  private async blockAt(t: number): Promise<number> {
    const { head, headAt, msPerBlock } = this.last!;
    const from = (block: number, at: number, pace: number) => Math.min(head, block + Math.round((t - at) / pace));
    let block = from(head, headAt, msPerBlock);
    // The pace was measured over the last day. Further back the chain may have had another one, so
    // the time of the block found is looked up, and the pace in between says how far it still is.
    if (headAt - t < 86_400_000) return block;
    let [before, beforeAt] = [head, headAt];
    for (let i = 0; i < 4; i++) {
      const at = await this.timeOf(block);
      if (Math.abs(at - t) < 60_000 || block === before) break;
      const pace = (beforeAt - at) / (before - block);
      [before, beforeAt] = [block, at];
      block = from(block, at, pace);
    }
    return block;
  }
}
