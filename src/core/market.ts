// Live prices from DexScreener's public API (no key, not limited by region), by token address.
// It says what things are worth: to the bot, the phone and the web page. The price an order really gets always
// comes from AnomaPay's own quote on the phone, never from here.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL } from './config.js';
import { inTime } from './patience.js';
import type { PriceSource } from './prices.js';

export const PRICE_URL = 'https://api.dexscreener.com';

/** One pool, as far as it is used here. Any part of it may be missing, or be something else. */
interface Pair {
  dexId?: unknown;
  pairAddress?: unknown;
  baseToken?: { address?: unknown };
  priceUsd?: unknown;
  liquidity?: { usd?: unknown };
  priceChange?: { h1?: unknown; h24?: unknown };
}

/** A price older than this is not shown as current. */
const LASTS_MS = 5 * 60_000;

export interface Market {
  price: number;
  /** Change over the last 24 hours and over the last hour in percent, when the source knows it. */
  day?: number;
  hour?: number;
  /** The page where its chart can be seen. */
  chart?: string;
  /** Made up, because no real one came. Only pretend money is ever counted in such a price. */
  example?: boolean;
}
/** The page of a pool. */
const pageOf = (pool: unknown) => (typeof pool === 'string' && /^0x[\da-f]{40,64}$/i.test(pool) ? `https://dexscreener.com/bsc/${pool.toLowerCase()}` : undefined);
const known = (change: unknown) => (Number.isFinite(change) ? (change as number) : undefined);

/** What one pool says of the coin at this address. */
interface Says extends Market {
  liquidity: number;
  /** The exchange it belongs to, unless that is one of the two large ones. */
  small?: string;
}
/** Most of what is traded on this chain is traded there. */
const LARGE: unknown[] = ['pancakeswap', 'uniswap'];
function saidBy(p: Pair | null, address: string): Says | undefined {
  const price = Number(p?.priceUsd);
  if (String(p?.baseToken?.address).toLowerCase() !== address.toLowerCase() || !(price > 0 && price < Infinity)) return undefined;
  return { price, day: known(p?.priceChange?.h24), hour: known(p?.priceChange?.h1), chart: pageOf(p?.pairAddress), liquidity: Number(p?.liquidity?.usd) || 0, small: typeof p?.dexId === 'string' && !LARGE.includes(p.dexId) ? p.dexId || 'without a name' : undefined };
}
const deepest = (a: Says, b: Says) => b.liquidity - a.liquidity;
/** What a closer look at a coin has shown. `sure`: more than one pool says so. Without `m` it is not known what is true. */
interface Closer {
  at: number;
  m?: Says;
  sure: boolean;
}

/** A price this many times higher or lower than the last one has to be read twice before it counts. */
const JUMP = 1.5;
const farApart = (a: number, b: number, by = JUMP) => a > b * by || b > a * by;
/** A coin that is said to have moved by more than this (percent) in a day is looked at more closely. */
const MUCH = 25;
/** So many dollars have to lie in a pool before its price says something, and this many times higher or lower is not the same price. */
const [DEEP, ALIKE] = [5_000, 1.1];
/** Where one pool holds more than so many times as much as all of the large exchanges together, these may be the forgotten ones. */
const OUTWEIGHS = 10;
/** So long (milliseconds) a closer look is good for. */
const CLOSER_MS = 60_000;
/** Coins, stocks and gold never jump all at once. When they seem to, the list is wrong, and for so long it is not believed. */
const ALL_WRONG_MS = 6 * 3600_000;

export class DexScreenerPrices implements PriceSource {
  private cache = new Map<string, Market & { at: number }>();
  /** Prices that jumped, by coin, until the next reading says whether that was so. */
  private doubted = new Map<string, number>();
  /** When the whole list was last read without a gap. */
  private readAt = -Infinity;
  /** Since when that does not succeed, if it does not. */
  troubledSince?: number;
  /** The coins of the list that have no price, and since when. */
  private gaps = new Map<string, number>();
  /** Of each coin, the pools that the last answer named. */
  private pools = new Map<string, Set<string>>();
  /** What came out of the last closer look at a coin. */
  private closer = new Map<string, Closer>();
  private reading?: Promise<void>;

  constructor(
    private chain: ChainSettings,
    // Wrapped, not stored bare: a browser refuses `fetch` called as a method of another object.
    private fetchFn: typeof fetch = (input, init) => fetch(input, init),
    private maxAgeMs = 20_000,
    private now: () => number = Date.now,
  ) {}

  async prices(symbols: string[]): Promise<Record<string, number>> {
    return Object.fromEntries(Object.entries(await this.market(symbols)).map(([symbol, m]) => [symbol, m.price]));
  }

  noneSince(symbol: string): number | undefined {
    return this.gaps.get(symbol);
  }

  coinAt(pool: string): string | undefined {
    const address = pool.toLowerCase();
    return [...this.pools].find(([, pools]) => pools.has(address))?.[0];
  }

  chartOf(symbol: string): string | undefined {
    return this.cache.get(symbol)?.chart;
  }

  /** In both directions: a clock that was set back must not keep old prices alive. */
  private age(at: number): number {
    return Math.abs(this.now() - at);
  }

  async market(symbols: string[]): Promise<Record<string, Market>> {
    if (symbols.length && this.age(this.readAt) > this.maxAgeMs) await (this.reading ??= this.readAll().finally(() => (this.reading = undefined)));
    const out: Record<string, Market> = {};
    for (const symbol of symbols) {
      const hit = this.cache.get(symbol);
      if (hit && this.age(hit.at) <= LASTS_MS) out[symbol] = { price: hit.price, day: hit.day, hour: hit.hour, chart: hit.chart };
    }
    return out;
  }

  /**
   * Always the whole list, in the same order for everybody. Asking only for the coins an account
   * holds would tell the price source what is in it.
   */
  private async readAll(): Promise<void> {
    // The endpoint takes at most 30 addresses per call.
    const calls = Array.from({ length: Math.ceil(this.chain.tokens.length / 30) }, (_, i) => this.chain.tokens.slice(i * 30, i * 30 + 30));
    // One part that does not come must not cost the others, nor the prices read a minute ago.
    const came = await Promise.all(calls.map((tokens) => this.read(tokens).catch(() => undefined)));
    const now = this.now();
    // An answer without a single price is none, whatever it calls itself.
    if (came.every((n) => n !== undefined) && came.some(Boolean)) {
      this.readAt = now;
      this.troubledSince = undefined;
    } else this.troubledSince ??= now;
    for (const { symbol } of this.chain.tokens) {
      const last = this.cache.get(symbol)?.at;
      if (last !== undefined && this.age(last) <= LASTS_MS) this.gaps.delete(symbol);
      else if (!this.gaps.has(symbol)) this.gaps.set(symbol, last ?? now);
    }
  }

  /** The pools behind this address of the source. Nothing: that was no answer. */
  private ask(path: string, ms: number): Promise<Array<Pair | null> | undefined> {
    return inTime(ms, async (signal) => {
      const res = await this.fetchFn(`${PRICE_URL}/${path}`, { signal });
      const pairs: unknown = res.ok ? await res.json() : undefined;
      return Array.isArray(pairs) ? pairs : undefined;
    });
  }

  /** What the pools say of one coin, the deepest first. One odd entry among them must not cost the others. */
  private said(pairs: Array<Pair | null>, { address, symbol }: TokenInfo): Says[] {
    const mine = pairs.filter((p) => String(p?.baseToken?.address).toLowerCase() === address.toLowerCase());
    const named = mine.flatMap((p) => (typeof p?.pairAddress === 'string' ? [p.pairAddress.toLowerCase()] : []));
    if (named.length) this.pools.set(symbol, new Set(named));
    return mine.flatMap((p) => saidBy(p, address) ?? []).sort(deepest);
  }

  /** Returns for how many of these coins there was a price. Nothing: that was no answer. */
  private async read(tokens: TokenInfo[]): Promise<number | undefined> {
    const pairs = await this.ask(`tokens/v1/bsc/${tokens.map((t) => t.address).join(',')}`, 8_000);
    if (!pairs) return undefined;
    const found = tokens.flatMap((token) => {
      const [m] = this.said(pairs, token);
      return m ? [{ token, m }] : [];
    });
    const jumps = found.filter(({ token, m }) => {
      const last = this.cache.get(token.symbol);
      return last && this.age(last.at) < ALL_WRONG_MS && farApart(m.price, last.price);
    });
    if (jumps.length > 3 && jumps.length > found.length / 2) return undefined;
    await Promise.all(found.map(async ({ token, m }) => {
      const { symbol } = token;
      const odd = this.isOdd(symbol, m);
      const closer = odd ? await this.lookCloser(token) : undefined;
      // Where nobody can say more of it, the large exchanges are believed as ever, and the others are not.
      const says = closer ? closer.m : odd && m.small ? undefined : m;
      if (closer?.sure) this.doubted.delete(symbol);
      if (says && (closer?.sure || this.believes(symbol, says.price))) this.cache.set(symbol, { price: says.price, day: says.day, hour: says.hour, chart: says.chart, at: closer?.at ?? this.now() });
    }));
    return found.length;
  }

  /**
   * The list names one pool for each coin, and not always the best one. On December 28, 2026 it said 2,399 dollars for a share
   * and two minutes later 138, and for half an hour a third of its price for another one. Pools of one of the smaller exchanges
   * stood at prices like these, while all others agreed. So a coin is looked at more closely when its pool is of such an
   * exchange, when it is said to have moved a lot, or when it has jumped since the last reading. That is the same for
   * everybody, so it tells the source nothing about what somebody holds.
   */
  private isOdd(symbol: string, m: Says): boolean {
    const last = this.cache.get(symbol);
    return symbol !== CASH_SYMBOL && (!!m.small || Math.abs(m.day ?? 0) > MUCH || (last !== undefined && this.age(last.at) <= LASTS_MS && farApart(m.price, last.price)));
  }

  /**
   * Asks for all pools of a coin and takes the price in the middle of the money: half of it lies in pools that say less, and half
   * in pools that say more. So neither one wrong pool nor a small forgotten one decides. As long as there are pools of the large
   * exchanges, only these are weighed, unless next to nothing lies there. Where that leaves doubt, there is no price rather than
   * a wrong one. Nothing: the source had no answer.
   */
  private async lookCloser(token: TokenInfo): Promise<Closer | undefined> {
    const last = this.closer.get(token.symbol);
    if (last && this.age(last.at) < CLOSER_MS) return last;
    const pairs = await this.ask(`token-pairs/v1/bsc/${token.address}`, 3_000).catch(() => undefined);
    const deep = this.said(pairs ?? [], token).filter((x) => x.liquidity >= DEEP);
    if (!deep.length) return undefined;
    const moneyIn = (pools: Says[]) => pools.reduce((sum, x) => sum + x.liquidity, 0);
    const large = deep.filter((x) => !x.small);
    const weighed = moneyIn(large) * OUTWEIGHS >= deep[0]!.liquidity ? large : deep;
    const money = moneyIn(weighed);
    let below = 0;
    const m = [...weighed].sort((a, b) => a.price - b.price).find((x) => (below += x.liquidity) * 2 >= money)!;
    // Two pools of the same small exchange are wrong together.
    const sure = deep.some((x) => x !== m && !farApart(x.price, m.price, ALIKE) && (!x.small || x.small !== m.small));
    // Nobody else says so, but most of the money of the large exchanges lies there: as good as the list, so a jump is read twice.
    const alone = !sure && !m.small && m.liquidity * 2 >= money;
    const seen: Closer = { at: this.now(), sure, ...((sure || alone) && { m }) };
    if (!alone) this.closer.set(token.symbol, seen);
    return seen;
  }

  /**
   * One mixed-up pool must not wake somebody with "your coin fell by half". So a jump waits for a
   * second reading that says the same, and until then the last price stands with its own age.
   */
  private believes(symbol: string, price: number): boolean {
    const last = this.cache.get(symbol);
    const before = this.doubted.get(symbol);
    const jumped = last !== undefined && this.age(last.at) <= LASTS_MS && farApart(price, last.price);
    if (jumped && (before === undefined || farApart(price, before))) {
      this.doubted.set(symbol, price);
      return false;
    }
    this.doubted.delete(symbol);
    return true;
  }
}
