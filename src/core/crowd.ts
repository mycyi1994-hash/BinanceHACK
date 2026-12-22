// How many hidden records AnomaPay holds on BNB Chain, now and before. AnomaPay's contract counts
// them in the open, so anyone can read this without a key, and reading it says nothing about you:
// the question is the same for everybody. More records means more company to hide in.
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
      const stop = new AbortController();
      const timer = setTimeout(() => stop.abort(), 8_000);
      try {
        const res = await this.fetchFn(node, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }), signal: stop.signal });
        const answer = (await res.json()) as { result?: T; error?: { message?: string } };
        if (answer.result !== undefined && answer.result !== null) return answer.result;
        failure = new Error(answer.error?.message ?? `no answer (${res.status})`);
      } catch (e) {
        failure = e;
      } finally {
        clearTimeout(timer);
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
   * Records added between two moments. The moments are widened to full ten minutes first, so the
   * node that answers cannot tell which exact block somebody was interested in.
   */
  async between(from: number, to: number): Promise<number> {
    await this.read();
    const { head, headAt, msPerBlock } = this.last!;
    const step = 600_000;
    const block = (t: number) => Math.min(head, head - Math.round((headAt - t) / msPerBlock));
    const [a, b] = await Promise.all([this.countAt(block(Math.floor(from / step) * step)), this.countAt(block(Math.ceil(to / step) * step))]);
    return Math.max(0, b - a);
  }
}
