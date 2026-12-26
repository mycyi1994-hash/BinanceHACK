// What an address did lately, found without anybody's list of its transactions. Two questions are
// enough, and every node that keeps old blocks answers them: how many transactions had been sent from
// there by this block, and what lay there then? The first number only grows, so a few dozen blocks at
// a time lead to the block of each transaction. In the quiet stretches between them the balances tell
// the rest: what there is more of has come in, and what there is less of was fetched by somebody who
// had been allowed to, like those who carry out a swap that its owner has only signed.
import { type ChainSettings, type Leg, type TokenInfo, isNameless, numberOf } from './config.js';
import { BNB_OF, MULTICALL, type Question, TIME, apart, balanceAt, together, word } from './nodes.js';

/** One transaction, as far as money of this address moved in it. */
export interface Deed {
  at: number;
  paid: Leg[];
  got: Leg[];
}
export interface Past {
  /** When the first transaction was sent from there, to the day. Without one: when the first money came. */
  since?: number;
  /** The last times that something was given, newest first. */
  did: Deed[];
  /** Money that came in, newest first. */
  came: Deed[];
  /** So many transactions were read, and there are older ones. Missing: all of them were. */
  didOf?: number;
  /** The time before those was looked at only here and there, so more may have come in. */
  glance?: true;
}

/** Less than this is no payment: strangers send dust, so that their address turns up in somebody's list. */
const DUST: Record<string, number> = { USDT: 0.1, USDC: 0.1, USD1: 0.1, USDe: 0.1, WBNB: 0.0002 };
/** Of a coin without a name nobody knows how much it is. All that counts there is which way it went. */
const enough = (l: Leg) => isNameless(l.symbol) || (l.amount > 0 && l.amount >= (DUST[l.symbol] ?? 0));
/** So many transactions are read, and so many of each kind are told. */
const READ = 6;
const LAST = 3;
/** So many unlisted coins on one side of a transaction are asked what they are called. Companies sweep hundreds together in one go. */
const NAMED = 3;
/** From this block on there is Multicall3, which tells the time and everything that lies somewhere in one answer. */
const MULTICALL_SINCE = 15_921_452;
/** About a day, and about half a minute: one block comes every 0.45 seconds. */
const A_DAY = 192_000;
const A_MOMENT = 64;
/** So many stretches with different ends are followed at a time. */
const AT_ONCE = 8;

const hex = (n: number): string => `0x${n.toString(16)}`;
export type Ask = (questions: Question[]) => Promise<unknown[]>;

// ---------- what lay there ----------

/** How much of each coin lay somewhere at a block, in its smallest unit. BNB and WBNB are the same money here. */
export interface State {
  block: number;
  at: number;
  units: Map<TokenInfo, bigint>;
}
export const stateAt = (me: string, coins: TokenInfo[], block: number | 'latest'): Question => ({
  method: 'eth_call',
  params: [{ to: MULTICALL, data: together([[MULTICALL, TIME], [MULTICALL, BNB_OF + word(me)], ...coins.map((t) => balanceAt(t.address, me))]) }, block === 'latest' ? block : hex(block)],
});
export function readState(answer: unknown, coins: TokenInfo[]): State {
  const { block, said } = apart(answer, coins.length + 2);
  // A coin that was not there yet has nothing to say, so nobody had any.
  const [at = 0n, bnb = 0n, ...rest] = said.map((x) => BigInt(`0x${x || 0}`));
  return { block, at: Number(at) * 1000, units: new Map(coins.map((t, i) => [t, (rest[i] ?? 0n) + (t.symbol === 'WBNB' ? bnb : 0n)])) };
}
type Sides = Pick<Deed, 'paid' | 'got'>;
/** What was given and what came, without the crumbs. */
function sides(legs: Array<{ gave: boolean; leg: Leg }>): Sides {
  const side = (gave: boolean) => legs.filter((l) => l.gave === gave && enough(l.leg)).map((l) => l.leg);
  return { paid: side(true), got: side(false) };
}
/** What there is less of than before, and what there is more of, as far as both states know the coin. */
const between = (was: State, is: State): Sides =>
  sides(
    [...is.units].flatMap(([token, n]) => {
      const more = n - (was.units.get(token) ?? n);
      return more ? [{ gave: more < 0n, leg: { symbol: token.symbol, amount: numberOf(more < 0n ? -more : more, token) } }] : [];
    }),
  );

// ---------- looking for the block ----------

/** A stretch of the chain, and what was so at its two ends. */
interface Span<T> {
  from: number;
  to: number;
  was: T;
  is: T;
}
interface Search<T> {
  differ: (was: T, is: T) => boolean;
  /** What was so at each of these blocks. */
  look: (blocks: number[]) => Promise<T[]>;
  /** With which of the stretches to go on, of all that have changed something, newest first. */
  keep: (changed: Span<T>[]) => Span<T>[];
  /** So many blocks are named in one go. */
  many: number;
  /** A stretch of so many blocks says it exactly enough. */
  fine: number;
}

/** Blocks inside a stretch, closer together the newer they are: what counts is what happened last. */
function inside({ from, to }: { from: number; to: number }, many: number, head: number): number[] {
  const [near, far] = [Math.log(head - to + 1), Math.log(head - from + 1)];
  const blocks = new Set([Math.floor((from + to) / 2)]);
  for (let i = 1; i < many; i++) {
    const block = head + 1 - Math.round(Math.exp(near + ((far - near) * i) / many));
    if (block > from && block < to) blocks.add(block);
  }
  return [...blocks].sort((a, b) => b - a);
}

/** Cuts stretches into pieces, and goes on with those whose two ends are not the same, until they are short enough. */
async function narrow<T>(spans: Span<T>[], head: number, { differ, look, keep, many, fine }: Search<T>): Promise<Span<T>[]> {
  const sift = (all: Span<T>[]) => keep(all.filter((s) => differ(s.was, s.is)).sort((a, b) => b.to - a.to));
  for (let found = sift(spans); ; ) {
    const wide = found.filter((s) => s.to - s.from > fine);
    if (!wide.length) return found;
    const cuts = wide.map((s) => ({ s, blocks: inside(s, Math.ceil(many / wide.length), head) }));
    const said = await look(cuts.flatMap((c) => c.blocks));
    const pieces = cuts.flatMap(({ s, blocks }) => {
      let newer = { block: s.to, so: s.is };
      return [...blocks.map((block) => ({ block, so: said.shift()! })), { block: s.from, so: s.was }].map((older) => {
        const piece = { from: older.block, to: newer.block, was: older.so, is: newer.so };
        newer = older;
        return piece;
      });
    });
    found = sift([...found.filter((s) => !wide.includes(s)), ...pieces]);
  }
}

// ---------- reading a transaction ----------

const TRANSFER = '0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef';
const small = (x: unknown) => String(x).toLowerCase();
const unitsOf = (x: unknown): bigint => BigInt(String(x ?? 0));

/**
 * What an unlisted coin is called. Anybody can give a coin any name, also one that looks like
 * "USDT", or a whole sentence. So it takes one short word in one script that is no name on the list.
 */
function nameOf(name: string, chain: ChainSettings): string | undefined {
  if (!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(name)) return undefined;
  const plain = (s: string) => s.replace('$', '').toLowerCase();
  return ['BNB', ...chain.tokens.map((t) => t.symbol)].some((s) => plain(s) === plain(name)) ? undefined : name;
}
/** Text as a contract gives it back: its length and then its letters, or, from the oldest ones, 32 bytes of letters. */
function textIn(answer: unknown): string {
  const digits = String(answer).slice(2);
  const [from, size] = digits.length > 64 ? [128, Number(BigInt(`0x${digits.slice(64, 128)}`)) * 2] : [0, 64];
  const bytes = (digits.slice(from, from + Math.min(size, 200)).match(/../g) ?? []).map((b) => parseInt(b, 16));
  return new TextDecoder().decode(Uint8Array.from(bytes)).replace(/\0+$/, '');
}

interface Transaction {
  block: number;
  at: number;
  hash: string;
  to: string;
  value: bigint;
  /** The only one that this address sent in its block. */
  alone: boolean;
}

/** The transactions that this address sent in a block, newest first. */
function sentIn(answer: unknown, me: string, block: number): Transaction[] {
  const { timestamp, transactions } = answer as { timestamp: unknown; transactions: Array<Record<'hash' | 'from' | 'to' | 'value', unknown>> };
  const mine = transactions.filter((t) => small(t.from) === me).reverse();
  return mine.map((t) => ({ block, at: Number(timestamp) * 1000, hash: String(t.hash), to: small(t.to), value: unitsOf(t.value), alone: mine.length === 1 }));
}

// ---------- all of it ----------

/** `now`: what lies there at the newest block. `sent`: how many transactions were sent from there until now. */
export async function pastOf(me: string, chain: ChainSettings, now: State, sent: number, ask: Ask): Promise<Past> {
  const head = now.block;
  const changed = (was: number, is: number) => was !== is;
  /** How many transactions had been sent by which block, as far as that was asked. */
  const counts = new Map([[0, 0], [head, sent]]);
  const countAt = async (blocks: number[]) => {
    const said = (await ask(blocks.map((b) => ({ method: 'eth_getTransactionCount', params: [me, hex(b)] })))).map(Number);
    blocks.forEach((b, i) => counts.set(b, said[i]!));
    return said;
  };
  const own = await narrow([{ from: 0, to: head, was: 0, is: sent }], head, { differ: changed, look: countAt, keep: (s) => s.slice(0, READ), many: 42, fine: 1 });

  /** What a coin that is on no list calls itself, and how it counts. */
  const strange = new Map<string, Promise<{ name?: string; decimals: number }>>();
  const askName = async (contract: string) => {
    const call = (data: string): Question => ({ method: 'eth_call', params: [{ to: contract, data }, 'latest'] });
    const [symbol, decimals] = await ask([call('0x95d89b41'), call('0x313ce567')]).catch(() => []);
    return Number(decimals) <= 36 ? { name: nameOf(textIn(symbol), chain), decimals: Number(decimals) } : { decimals: 0 };
  };

  /** What moved in some transactions: the coins as they were written down, and BNB by what was there before and after. */
  async function deedsOf(txs: Transaction[]): Promise<Deed[]> {
    if (!txs.length) return [];
    const answers = await ask(txs.flatMap((t) => [{ method: 'eth_getTransactionReceipt', params: [t.hash] }, ...[t.block - 1, t.block].map((b) => ({ method: 'eth_getBalance', params: [me, hex(b)] }))]));
    return Promise.all(
      txs.map(async ({ at, to, value, alone }, i): Promise<Deed> => {
        const [slip, before, after] = answers.slice(3 * i) as [{ status: unknown; gasUsed: unknown; effectiveGasPrice: unknown; logs: Array<{ address: string; topics: string[]; data: string }> }, unknown, unknown];
        // One that failed has moved nothing but its fee.
        if (Number(slip.status) !== 1) return { at, paid: [], got: [] };
        const moved = new Map<string, bigint>();
        for (const { address, topics, data } of slip.logs) {
          // A picture is written down under the same name, with a number of its own and no amount.
          if (topics[0] !== TRANSFER || !/^0x[\da-f]{64}$/i.test(data)) continue;
          const [from, into] = [1, 2].map((k) => `0x${small(topics[k]).slice(26)}`);
          const way = (into === me ? 1n : 0n) - (from === me ? 1n : 0n);
          moved.set(small(address), (moved.get(small(address)) ?? 0n) + way * BigInt(data));
        }
        const wbnb = chain.tokens.find((t) => t.symbol === 'WBNB')!;
        const home = wbnb.address.toLowerCase();
        // What a contract pays out in BNB is written down nowhere. It is what is there afterwards and
        // cannot be explained otherwise. BNB that went to its own coin, or came from there, only changed its form.
        if (to !== home) moved.set(home, (moved.get(home) ?? 0n) - value + (alone ? unitsOf(after) - unitsOf(before) + value + unitsOf(slip.gasUsed) * unitsOf(slip.effectiveGasPrice) : 0n));
        const listed = (contract: string) => chain.tokens.find((t) => t.address.toLowerCase() === contract);
        const all = [...moved].filter(([, n]) => n !== 0n);
        const known = all.flatMap(([contract, n]) => {
          const token = listed(contract);
          return token ? [{ gave: n < 0n, leg: { symbol: token.symbol, amount: numberOf(n < 0n ? -n : n, token) } }] : [];
        });
        // Those that are on no list stand behind the others.
        const others = [true, false].flatMap((gave) =>
          all.filter(([contract, n]) => !listed(contract) && n < 0n === gave).map(async ([contract, n], nth) => {
            const { name, decimals } = nth < NAMED ? await (strange.get(contract) ?? strange.set(contract, askName(contract)).get(contract)!) : { name: undefined, decimals: 0 };
            const amount = numberOf(gave ? -n : n, { decimals });
            return { gave, leg: name && amount < 1e15 ? { symbol: name, amount } : { symbol: contract, amount: 0 } };
          }),
        );
        return { at, ...sides([...known, ...(await Promise.all(others))]) };
      }),
    );
  }
  /** The last things that this address did, a few blocks at a time until there are enough of them. */
  async function doings(): Promise<{ read: number; deeds: Deed[] }> {
    const deeds: Deed[] = [];
    let read = 0;
    for (const spans of [own.slice(0, LAST), own.slice(LAST)]) {
      if (!spans.length || deeds.filter((d) => d.paid.length).length >= LAST) break;
      const blocks = await ask(spans.map((s) => ({ method: 'eth_getBlockByNumber', params: [hex(s.to), true] })));
      const txs = blocks.flatMap((b, i) => sentIn(b, me, spans[i]!.to)).slice(0, READ);
      deeds.push(...(await deedsOf(txs)));
      read += txs.length;
    }
    return { read, deeds };
  }

  /** What came and went while nothing was sent from there. */
  async function meanwhile(): Promise<{ deeds: Deed[]; whole: boolean }> {
    const ends = new Map<number, { from: number; to: number }>();
    for (const [block, n] of counts) {
      const s = ends.get(n) ?? { from: block, to: block };
      ends.set(n, { from: Math.min(s.from, block), to: Math.max(s.to, block) });
    }
    const quiet = [...ends.values()].map((s) => ({ ...s, from: Math.max(s.from, MULTICALL_SINCE) })).filter((s) => s.to > s.from).sort((a, b) => b.to - a.to).slice(0, 16);
    const states = new Map([[head, now]]);
    /** The same stretches with every coin that lay there at their ends. */
    const atTheEnds = async (all: Array<{ from: number; to: number }>): Promise<Span<State>[]> => {
      const blocks = [...new Set(all.flatMap((s) => [s.to, s.from]))].filter((b) => !states.has(b));
      if (blocks.length) (await ask(blocks.map((b) => stateAt(me, chain.tokens, b)))).forEach((a, i) => states.set(blocks[i]!, readState(a, chain.tokens)));
      return all.map(({ from, to }) => ({ from, to, was: states.get(from)!, is: states.get(to)! }));
    };
    const spans = await atTheEnds(quiet);
    const moved = (s: Span<State>) => between(s.was, s.is);
    // On the way only those coins are asked for of which there is another amount at the end.
    const coins = chain.tokens.filter((t) => spans.map(moved).some((m) => [...m.paid, ...m.got].some((l) => l.symbol === t.symbol)));
    let whole = true;
    /** The last ones in which something went, and the last ones in which something only came. As long as either is missing, it may be hiding where both happened. */
    const last = (changed: Span<State>[]) => {
      let [went, came] = [0, 0];
      const kept = changed.filter((s) => (moved(s).paid.length ? went++ < LAST || came < LAST : came++ < LAST)).slice(0, AT_ONCE);
      whole &&= kept.length === changed.length;
      return kept;
    };
    const found = await narrow(spans, head, {
      differ: (was, is) => Object.values(between(was, is)).some((legs) => legs.length > 0),
      look: async (at) => (await ask(at.map((b) => stateAt(me, coins, b)))).map((a) => readState(a, coins)),
      keep: last,
      many: 24,
      fine: A_MOMENT,
    });
    // Of a coin that came and was spent again there is as much at the end as before. It is not missed until here.
    const deeds = (await atTheEnds(found)).map((s) => ({ at: s.is.at, ...moved(s) }));
    whole &&= deeds.every((d) => [...d.paid, ...d.got].every((l) => coins.some((t) => t.symbol === l.symbol)));
    // That was everything only if the block of each transaction is known, too, and nothing lay there at the first block that can be asked about.
    whole &&= own.reduce((n, s) => n + s.is - s.was, 0) === sent && ![...(spans.at(-1)?.was.units.values() ?? [])].some((n) => n > 0n);
    return { deeds, whole };
  }

  /** The day of the first transaction. */
  async function firstDay(): Promise<number | undefined> {
    if (!sent) return undefined;
    const known = [...counts].sort(([a], [b]) => a - b);
    const [before, after] = [known.findLast(([, n]) => n === 0), known.find(([, n]) => n > 0)];
    if (!before || !after) return undefined;
    const [first] = await narrow([{ from: before[0], to: after[0], was: before[1], is: after[1] }], head, { differ: changed, look: countAt, keep: (s) => s.slice(-1), many: 12, fine: A_DAY });
    // The numbers of one node may not fit together. Then nobody knows since when it is in use, and all the rest is told.
    if (!first) return undefined;
    const [block] = await ask([{ method: 'eth_getBlockByNumber', params: [hex(first.to), false] }]);
    return Number((block as { timestamp?: unknown }).timestamp) * 1000;
  }

  // The stretches in which nothing was sent are those of the first search, before `firstDay` asks for more.
  const [{ read, deeds }, { deeds: others, whole }, first] = await Promise.all([doings(), meanwhile(), firstDay()]);
  const all = [...deeds, ...others].sort((a, b) => b.at - a.at);
  const did = all.filter((d) => d.paid.length).slice(0, LAST);
  const came = all.filter((d) => !d.paid.length && d.got.length).slice(0, LAST);
  const since = first ?? (whole ? came.at(-1)?.at : undefined);
  return { ...(since !== undefined && { since }), did, came, ...(read < sent && { didOf: read }), ...(!whole && { glance: true }) };
}
