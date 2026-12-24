// What anybody finds out about an address on BNB Chain: what lies there, since when it is in use, and
// what came in and was traded last. The web page lets people try that with an address of their own.
// All of it comes from public nodes, which answer the same to everybody.
import { type ChainSettings, type Leg, isNameless, numberOf } from './config.js';
import { inOnePiece } from './format.js';
import { ADDRESS_NODES, BNB_OF, Busy, type Fetch, MULTICALL, PAST_NODE, type Question, apart, askNode, balanceAt, together, word } from './nodes.js';
import { pause } from './patience.js';

// ---------- what somebody has put into the field ----------

export type Pasted =
  | { is: 'address'; address: string }
  /** Twelve words or more: they look like the secret words of a wallet. `key`: 64 hex digits, a key or the number of a transaction. */
  | { is: 'nothing' | 'words' | 'key' | 'anomapay' | 'name' | 'length' | 'else' };

/** Never sent anywhere before it is an address. An address may stand in a link or in what a QR code says. */
export function whatIsThis(text: string): Pasted {
  const whole = inOnePiece(text);
  const t = /^(0x[\da-f]*|[\da-f]{64})$/i.test(whole) ? whole : text.trim();
  if (!t) return { is: 'nothing' };
  if (/(^|[^\da-z])(0x)?[\da-f]{64}([^\da-z]|$)/i.test(t)) return { is: 'key' };
  const [, address] = /(?:^|[^\da-z])(0x[\da-f]{40})(?![\da-z])/i.exec(t) ?? [];
  if (address) return { is: 'address', address: address.toLowerCase() };
  if (t.split(/\s+/).filter((w) => /\p{L}/u.test(w)).length >= 12) return { is: 'words' };
  if (/^[1-9A-HJ-NP-Za-km-z]{150,200}$/.test(whole)) return { is: 'anomapay' };
  if (/^0x[\da-f]*$/i.test(t)) return { is: 'length' };
  if (/^[\p{L}\p{N}-]+(\.[\p{L}\p{N}-]+)+$/u.test(t)) return { is: 'name' };
  return { is: 'else' };
}

// ---------- what everybody can see there ----------

/** One transaction, as far as money of this address moved in it. */
export interface Deed {
  at: number;
  paid: Leg[];
  got: Leg[];
}
export interface Found {
  /** Every coin of AnomaPay's list that lies there, and BNB. */
  holds: Leg[];
  /** How many transactions were sent from there. A contract sends none. */
  sent?: number;
  /** Missing when nobody could be asked about the past. */
  past?: {
    /** When the first money came or went. */
    since?: number;
    /** The last transactions that something was given in, newest first. */
    did: Deed[];
    /** And those in which money only came in. */
    came: Deed[];
    /** So many transfers in that direction were read, and there may be older ones. Missing: all of them were. */
    didOf?: number;
    cameOf?: number;
  };
}

/** Less than this is no payment: strangers send dust, so that their address turns up in somebody's list. */
const DUST: Record<string, number> = { USDT: 0.1, USDC: 0.1, USD1: 0.1, USDe: 0.1, WBNB: 0.0002 };
/** So many transfers in either direction are read, and so many of each kind are told. */
const READ = 60;
const LAST = 3;

const hex = (n: number) => `0x${n.toString(16)}`;
/** What a node that is too busy will not answer now, it may answer in a moment. */
async function patiently(ask: () => Promise<unknown[]>): Promise<unknown[]> {
  for (let tries = 1; ; tries++)
    try {
      return await ask();
    } catch (e) {
      if (!(e instanceof Busy) || tries === 4) throw e;
      await pause(350 * tries);
    }
}

/** A transfer as the node tells it. Any part of it may be missing, or be something else. */
interface Transfer {
  hash?: unknown;
  blockNum?: unknown;
  from?: unknown;
  to?: unknown;
  value?: unknown;
  asset?: unknown;
  category?: unknown;
  rawContract?: { value?: unknown; address?: unknown };
  metadata?: { blockTimestamp?: unknown };
}
const listOf = (answer: unknown): Transfer[] => {
  const { transfers } = answer as { transfers?: unknown };
  if (!Array.isArray(transfers)) throw new Error('a node answered with something else');
  return transfers.filter((t) => t && typeof t === 'object');
};
const timeOf = (t: Transfer | undefined): number => Date.parse(String(t?.metadata?.blockTimestamp));

/**
 * What an unlisted coin is called. Anybody can give a coin any name, also one that looks like
 * "USDT", or a whole sentence. So it takes one short word in one script that is no name on the list.
 */
function nameOf(asset: unknown, chain: ChainSettings): string | undefined {
  const name = String(asset);
  if (!/^\$?([A-Za-z\d-]{1,12}|[\p{Script=Han}\p{Script=Hangul}\p{Script=Hiragana}\p{Script=Katakana}\d]{1,12})$/u.test(name)) return undefined;
  const plain = (s: string) => s.replace('$', '').toLowerCase();
  return ['BNB', ...chain.tokens.map((t) => t.symbol)].some((s) => plain(s) === plain(name)) ? undefined : name;
}

/** The coin and the amount of one transfer. BNB and WBNB are the same money here. Nothing: no money moved, or BNB only changed its form. */
function legOf(t: Transfer, chain: ChainSettings): (Leg & { listed: boolean }) | undefined {
  const contract = String(t.rawContract?.address).toLowerCase();
  const value = typeof t.value === 'number' && t.value > 0 ? t.value : 0;
  if (t.category === 'external') {
    const wrapped = [t.from, t.to].some((x) => chain.tokens.some((c) => c.symbol === 'WBNB' && c.address.toLowerCase() === String(x).toLowerCase()));
    return value && !wrapped ? { symbol: 'WBNB', amount: value, listed: true } : undefined;
  }
  const token = chain.tokens.find((c) => c.address.toLowerCase() === contract);
  if (token) {
    const units = String(t.rawContract?.value);
    return /^0x[\da-f]{1,64}$/i.test(units) ? { symbol: token.symbol, amount: numberOf(BigInt(units), token), listed: true } : undefined;
  }
  if (!isNameless(contract)) return undefined;
  const name = value && value < 1e15 ? nameOf(t.asset, chain) : undefined;
  // Of a coin without a name nobody knows how much it is. All that counts is which way it went.
  return { symbol: name ?? contract, amount: name ? value : 1, listed: false };
}

/**
 * The transactions behind the transfers, in the order they are told. Whoever writes a coin can also
 * write that it was sent from any address, and some do, to be taken for somebody else. So a
 * transaction counts if the address itself sent it, or if money of a coin on the list moved in it,
 * which nobody can make up. What came straight back was not paid.
 */
function deedsIn(out: Transfer[], into: Transfer[], own: Set<string>, chain: ChainSettings): Array<Deed & { block: number }> {
  const all = new Map<string, { at: number; block: number; real: boolean; moved: Map<string, number> }>();
  for (const [list, sign] of [[out, -1], [into, 1]] as const)
    for (const t of list) {
      const [hash, at, leg] = [String(t.hash), timeOf(t), legOf(t, chain)];
      if (!leg || !Number.isFinite(at)) continue;
      const deed = all.get(hash) ?? { at, block: Number(t.blockNum), real: own.has(hash), moved: new Map<string, number>() };
      deed.moved.set(leg.symbol, (deed.moved.get(leg.symbol) ?? 0) + sign * leg.amount);
      if (leg.listed && leg.amount >= (DUST[leg.symbol] ?? 0)) deed.real = true;
      all.set(hash, deed);
    }
  return [...all.values()].flatMap(({ at, block, real, moved }) => {
    const side = (sign: number): Leg[] =>
      [...moved].map(([symbol, n]) => ({ symbol, amount: sign * n })).filter((l) => l.amount > 0 && l.amount >= (DUST[l.symbol] ?? 0)).map((l) => (isNameless(l.symbol) ? { ...l, amount: 0 } : l));
    const [paid, got] = [side(-1), side(1)];
    return real && (paid.length || got.length) ? [{ at, block, paid, got }] : [];
  });
}

/** What lies there now: the questions, and what the answers to them mean. */
function present(me: string, chain: ChainSettings) {
  const coins = chain.tokens.map((t) => balanceAt(t.address, me));
  const questions: Question[] = [
    { method: 'eth_call', params: [{ to: MULTICALL, data: together([[MULTICALL, BNB_OF + word(me)], ...coins]) }, 'latest'] },
    { method: 'eth_getTransactionCount', params: [me, 'latest'] },
    { method: 'eth_getCode', params: [me, 'latest'] },
  ];
  const read = ([balances, count, code]: unknown[]): Found => {
    const [bnb, ...rest] = apart(balances, coins.length + 1).said.map((x) => BigInt(`0x${x || 0}`));
    const holds = chain.tokens.map((t, i) => ({ symbol: t.symbol, amount: numberOf(rest[i] + (t.symbol === 'WBNB' ? bnb : 0n), t) })).filter((l) => l.amount > 0);
    // An ordinary address may borrow the code of a contract, and stays an ordinary one: EIP-7702.
    return /^0x(ef0100.*)?$/i.test(String(code)) ? { holds, sent: Number(count) } : { holds };
  };
  return { questions, read };
}

/** Present and past in one go, from the one node that knows both. */
async function withPast(me: string, chain: ChainSettings, fetchFn: Fetch): Promise<Found> {
  const now = present(me, chain);
  const ask = (questions: Question[]) => patiently(() => askNode(PAST_NODE, questions, fetchFn));
  const transfers = (o: object): Question => ({ method: 'alchemy_getAssetTransfers', params: [{ fromBlock: '0x0', toBlock: 'latest', withMetadata: true, excludeZeroValue: true, order: 'desc', maxCount: hex(READ), category: ['external', 'erc20'], ...o }] });
  const answers = await ask([
    ...now.questions,
    transfers({ fromAddress: me }),
    transfers({ toAddress: me }),
    // Every transaction the address has sent itself, also those that move nothing.
    transfers({ fromAddress: me, category: ['external'], excludeZeroValue: false }),
    transfers({ fromAddress: me, order: 'asc', maxCount: '0x1' }),
    transfers({ toAddress: me, order: 'asc', maxCount: '0x1' }),
  ]);
  const [out, into, own, ...ends] = answers.slice(now.questions.length).map(listOf);
  const told = deedsIn(out, into, new Set(own.map((t) => String(t.hash))), chain);
  const did = told.filter((d) => d.paid.length).slice(0, LAST);
  // BNB that a contract pays out leaves no transfer behind. So where something was given and nothing
  // came back, the balance before and after the block tells whether it was sold for BNB.
  const open = did.filter((d) => !d.got.length && d.block > 0);
  const balances = open.length ? await ask(open.flatMap((d) => [d.block - 1, d.block]).map((block) => ({ method: 'eth_getBalance', params: [me, hex(block)] }))).catch(() => []) : [];
  open.forEach((d, i) => {
    const [before, after] = [Number(balances[2 * i]), Number(balances[2 * i + 1])];
    const amount = (after - before) / 1e18;
    if (amount >= DUST.WBNB) d.got.push({ symbol: 'WBNB', amount });
  });
  const since = Math.min(...ends.map((t) => timeOf(t[0])).filter(Number.isFinite));
  const plain = ({ at, paid, got }: Deed): Deed => ({ at, paid, got });
  const came = told.filter((d) => !d.paid.length).slice(0, LAST);
  return {
    ...now.read(answers),
    past: {
      ...(Number.isFinite(since) && { since }),
      did: did.map(plain),
      came: came.map(plain),
      ...(out.length >= READ && { didOf: READ }),
      ...(into.length >= READ && { cameOf: READ }),
    },
  };
}

/**
 * Everything the page shows about an address. One node is asked about all of it. Should that node
 * fail, others are asked about the present alone. `past: false`: only that is wanted.
 */
export async function lookUp(address: string, chain: ChainSettings, { past = true, fetchFn = (i, o) => fetch(i, o) }: { past?: boolean; fetchFn?: Fetch } = {}): Promise<Found> {
  const me = address.toLowerCase();
  const found = past ? await withPast(me, chain, fetchFn).catch(() => undefined) : undefined;
  if (found) return found;
  const now = present(me, chain);
  let trouble: unknown;
  for (const url of ADDRESS_NODES)
    try {
      return now.read(await askNode(url, now.questions, fetchFn));
    } catch (e) {
      trouble = e;
    }
  throw trouble;
}
