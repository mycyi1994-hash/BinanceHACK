// Stand-ins for the marks: how much lies in AnomaPay, and how many hidden records there are.
import { type Hex, decodeFunctionData, encodeFunctionResult, pad, parseAbi, toHex } from 'viem';
import { addedUp } from '../src/core/company.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import type { Mark } from '../src/core/crowd.js';
import type { Step } from '../src/core/trail.js';

const HALF_AN_HOUR = 1_800_000;

/** These marks once a node has told who put in what: each time that the cash has grown it was somebody else. `own`: what is among it of one's own. */
export const withNames = (marks: Mark[], own: readonly Step[] = []): Mark[] =>
  marks.map((m, i) => {
    const before = marks[i - 1];
    const [is, was] = [m, before].map((x) => x?.there?.USDT);
    if (!before || is === undefined || was === undefined || is <= was) return { ...m, by: undefined };
    const mine = own.filter((s) => s.at > before.at && s.at <= m.at);
    const theirs = is - was - addedUp(mine)('USDT');
    return { ...m, by: [...(theirs > 0 ? [[`${i}`, theirs] as [string, number]] : []), ...mine.flatMap((s): Array<[string, number]> => (s.kind === 'in' && s.got?.symbol === 'USDT' ? [['me', s.got.amount]] : []))] };
  });

/**
 * What the bot has at hand: from `since` on somebody else puts in `sum` USDT `perHour` times an hour, and for eight days
 * before that nobody does anything. It looks every half hour, right after each of them, and just now.
 */
export const counter = (now: () => number, since: number, perHour: number, sum = 1000): { readonly marks: Mark[] } => ({
  get marks() {
    const each = 3600_000 / perHour;
    const at = (t: number): Mark => {
      const times = Math.max(0, Math.floor((t - since) / each + 1e-6));
      return { at: t, total: 11_000 + times, there: { USDT: 1e7 + sum * times } };
    };
    const when = new Set([now()]);
    for (let t = Math.ceil((since - 8 * 86_400_000) / HALF_AN_HOUR) * HALF_AN_HOUR; t < now(); t += HALF_AN_HOUR) when.add(t);
    for (let t = since + each; perHour && t < now(); t += each) when.add(Math.ceil(t));
    return withNames([...when].sort((a, b) => a - b).map(at));
  },
});

const [SIX_HOURS, CLOSE] = [21_600_000, 450_000];
/** When the reader looks, up to `now`: every six hours for five weeks, and right before and right after everything that has happened, see crowd.ts. */
export function looksAt(now: number, moments: readonly number[]): number[] {
  const last = Math.floor(now / SIX_HOURS);
  const [each, near] = [Array.from({ length: 140 }, (_, i) => (last - i) * SIX_HOURS), moments.filter((m) => m <= now).flatMap((m) => [0, 1].map((k) => (Math.floor(m / CLOSE) + k) * CLOSE))];
  return [...new Set([...each, ...near.filter((at) => at > each.at(-1)! && at < now), now])].sort((a, b) => a - b);
}

const TOGETHER = parseAbi(['function aggregate((address target, bytes callData)[] calls) returns (uint256 blockNumber, bytes[] returnData)']);
const { tokens } = chainOf(SNAPSHOT);
const number = (n: number | bigint): Hex => pad(toHex(BigInt(n)), { size: 32 });

/** An address, out of a number: another one begins otherwise. */
export const addressOf = (n: number): string => n.toString(16).padStart(8, '0').padEnd(40, '7');
interface Paid {
  from: string;
  amount: number;
}

/**
 * Nodes of a chain whose newest block is `head()`, with a time and a count for every block; no count
 * where AnomaPay's contract was not there yet. `there`: how much of a coin lies in AnomaPay at a
 * block, a million of each unless it says so. Notes who was asked for which blocks, for which coins
 * at each of them, and whose. `paid`: who paid cash to AnomaPay from one block to another, unless it
 * says so each time somebody else, and just as much as there is more. That they are asked for is
 * noted in `heard`.
 */
export function nodes(o: { head: () => number; at: (block: number) => number; total: (block: number) => number | undefined; there?: (symbol: string, block: number) => number | undefined; paid?: (from: number, to: number) => Paid[] | undefined }) {
  const asked: Array<{ url: string; contract: string; blocks: Array<number | 'latest'>; coins: string[][]; whose: string[] }> = [];
  const heard: Array<{ url: string; spans: Array<[from: number, to: number]>; about: string[] }> = [];
  const paid = o.paid ?? ((from, to) => {
    const more = o.there ? (o.there('USDT', to) ?? 0) - (o.there('USDT', from - 1) ?? 0) : 0;
    return more > 0 ? [{ from: addressOf(to), amount: more }] : [];
  });
  type Search = { address: string; topics: Array<string | null>; fromBlock: string; toBlock: string };
  const witness = (url: string, questions: Array<{ id: number; params: [Search] }>) => {
    const spans = questions.map(({ params: [{ fromBlock, toBlock }] }): [number, number] => [Number(fromBlock), Number(toBlock)]);
    heard.push({ url, spans, about: [...new Set(questions.map(({ params: [{ address, topics }] }) => [address, ...topics].join(' ')))] });
    if (down.has(url)) return new Response('busy', { status: 503 });
    return Response.json(questions.map(({ id }, i) => {
      const said = paid(...spans[i]!);
      const notes = said?.map(({ from, amount }) => ({ topics: ['0xddf252ad', `0x${from.padStart(64, '0')}`, '0x'], data: number(BigInt(Math.round(amount * 1e6)) * 10n ** 12n) }));
      return said ? { id, result: notes } : { id, error: { code: -32602, message: 'invalid argument 0: block range exceeds maximum 500' } };
    }));
  };
  const down = new Set<string>();
  /** Nodes that keep only the newest state: they answer for that and do not say so. */
  const forgetful = new Set<string>();
  const fetchFn = (async (url: string, init: { body: string }) => {
    if (init.body.includes('"eth_getLogs"')) return witness(url, JSON.parse(init.body) as Array<{ id: number; params: [Search] }>);
    const calls = (JSON.parse(init.body) as Array<{ id: number; method: string; params: [{ to: string; data: Hex }, string] }>).map(({ id, params: [{ data }, at] }) => {
      const parts = decodeFunctionData({ abi: TOGETHER, data }).args[0].map(({ target, callData }) => ({ target: target.toLowerCase(), callData, coin: tokens.find((t) => t.address.toLowerCase() === target.toLowerCase()) }));
      return { id, parts, asked: at === 'latest' ? at : Number(at) };
    });
    const parts = calls.flatMap((c) => c.parts);
    asked.push({
      url,
      contract: parts.find((p) => p.callData === '0xc44956d1')!.target,
      blocks: calls.map((c) => c.asked as number | 'latest'),
      coins: calls.map((c) => c.parts.flatMap((p) => p.coin?.symbol ?? [])),
      whose: [...new Set(parts.filter((p) => p.coin).map((p) => `0x${p.callData.slice(34)}`))],
    });
    if (down.has(url)) return new Response('busy', { status: 503 });
    const answers = calls.map((c) => {
      const block = c.asked === 'latest' || forgetful.has(url) ? o.head() : Number(c.asked);
      const said = c.parts.map(({ callData, coin }): Hex => {
        if (callData === '0x0f28c97d') return number(Math.floor(o.at(block) / 1000));
        if (!coin) return o.total(block) === undefined ? '0x' : number(o.total(block)!);
        const lies = o.there ? o.there(coin.symbol, block) : 1e6;
        return lies === undefined ? '0x' : number(BigInt(Math.round(lies * 1e4)) * 10n ** BigInt(coin.decimals - 4));
      });
      return { id: c.id, result: encodeFunctionResult({ abi: TOGETHER, result: [BigInt(block), said] }) };
    });
    // The answers of a batch may come in any order, and one alone without a list, as bsc.api.pocket.network does it.
    return new Response(JSON.stringify(answers.length === 1 && url !== 'http://two' ? answers[0] : answers.reverse()));
  }) as unknown as typeof fetch;
  return { asked, heard, down, forgetful, fetchFn };
}
