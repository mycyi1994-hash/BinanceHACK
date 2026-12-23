// Stand-ins for the count of hidden records.
import type { Mark } from '../src/core/crowd.js';

const HALF_AN_HOUR = 1_800_000;

/** What the bot has at hand: everybody else adds `perHour` records from `since` on, and for eight days before that nobody adds any. They are counted every half hour and just now. */
export const counter = (now: () => number, since: number, perHour: number): { readonly marks: Mark[] } => ({
  get marks() {
    const at = (t: number): Mark => ({ at: t, total: 11_000 + Math.max(0, Math.floor(((t - since) / 3600_000) * perHour)) });
    const marks: Mark[] = [];
    for (let t = Math.ceil((since - 8 * 86_400_000) / HALF_AN_HOUR) * HALF_AN_HOUR; t < now(); t += HALF_AN_HOUR) marks.push(at(t));
    return [...marks, at(now())];
  },
});

const word = (n: number) => n.toString(16).padStart(64, '0');

/**
 * Nodes of a chain whose newest block is `head()`, with a time and a count for every block; no count
 * where AnomaPay's contract was not there yet. Notes who was asked for which blocks.
 */
export function nodes(o: { head: () => number; at: (block: number) => number; total: (block: number) => number | undefined }) {
  const asked: Array<{ url: string; contract: string; blocks: Array<number | 'latest'> }> = [];
  const down = new Set<string>();
  /** Nodes that keep only the newest state: they answer for that and do not say so. */
  const forgetful = new Set<string>();
  const fetchFn = (async (url: string, init: { body: string }) => {
    const calls = JSON.parse(init.body) as Array<{ id: number; method: string; params: [{ to: string; data: string }, string] }>;
    asked.push({ url, contract: `0x${calls[0].params[0].data.slice(10 + 64 * 4 + 24, 10 + 64 * 5)}`, blocks: calls.map(({ params }) => (params[1] === 'latest' ? 'latest' : Number(params[1]))) });
    if (down.has(url)) return new Response('busy', { status: 503 });
    const answers = calls.map(({ id, params }) => {
      const block = params[1] === 'latest' || forgetful.has(url) ? o.head() : Number(params[1]);
      const [total, at] = [o.total(block), Math.floor(o.at(block) / 1000)];
      return { id, result: `0x${(total === undefined ? [block, 64, 2, 64, 96, 0, 32, at] : [block, 64, 2, 64, 128, 32, total, 32, at]).map(word).join('')}` };
    });
    // The answers of a batch may come in any order, and one alone without a list, as bsc.api.pocket.network does it.
    return new Response(JSON.stringify(answers.length === 1 && url !== 'http://two' ? answers[0] : answers.reverse()));
  }) as unknown as typeof fetch;
  return { asked, down, forgetful, fetchFn };
}
