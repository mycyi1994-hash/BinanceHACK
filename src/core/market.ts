// Live prices from DexScreener's public API (no key, not limited by region), by token address.
// It says what things are worth: to the bot, the phone and the web page. The price an order really gets always
// comes from AnomaPay's own quote on the phone, never from here.
import type { ChainSettings, TokenInfo } from './config.js';
import { inTime } from './patience.js';
import type { PriceSource } from './prices.js';

export const PRICE_URL = 'https://api.dexscreener.com';

/** One pool, as far as it is used here. Any part of it may be missing, or be something else. */
interface Pair {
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
}
/** The page of a pool. */
const pageOf = (pool: unknown) => (typeof pool === 'string' && /^0x[\da-f]{40,64}$/i.test(pool) ? `https://dexscreener.com/bsc/${pool.toLowerCase()}` : undefined);
const known = (change: unknown) => (Number.isFinite(change) ? (change as number) : undefined);

/** A price this many times higher or lower than the last one has to be read twice before it counts. */
const JUMP = 1.5;
const farApart = (a: number, b: number) => a > b * JUMP || b > a * JUMP;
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

  /** Returns for how many of these coins there was a price. Nothing: that was no answer. */
  private async read(tokens: TokenInfo[]): Promise<number | undefined> {
    const pairs = await inTime(8_000, async (signal) => {
      const res = await this.fetchFn(`${PRICE_URL}/tokens/v1/bsc/${tokens.map((t) => t.address).join(',')}`, { signal });
      return res.ok ? ((await res.json()) as unknown) : undefined;
    });
    if (!Array.isArray(pairs)) return undefined;
    const best = new Map<string, Market & { liquidity: number }>();
    const symbolOf = new Map(tokens.map((t) => [t.address.toLowerCase(), t.symbol]));
    const pools = new Map<string, Set<string>>();
    // One odd entry among them must not cost the others.
    for (const p of pairs as Array<Pair | null>) {
      const address = String(p?.baseToken?.address).toLowerCase();
      const price = Number(p?.priceUsd);
      const liquidity = Number(p?.liquidity?.usd) || 0;
      // Several pools trade the same token: trust the deepest one.
      if (price > 0 && price < Infinity && liquidity >= (best.get(address)?.liquidity ?? 0)) best.set(address, { price, liquidity, day: known(p?.priceChange?.h24), hour: known(p?.priceChange?.h1), chart: pageOf(p?.pairAddress) });
      const symbol = symbolOf.get(address);
      if (symbol && typeof p?.pairAddress === 'string') pools.set(symbol, (pools.get(symbol) ?? new Set()).add(p.pairAddress.toLowerCase()));
    }
    for (const [symbol, named] of pools) this.pools.set(symbol, named);
    const found = [...best].flatMap(([address, m]) => (symbolOf.has(address) ? [{ symbol: symbolOf.get(address)!, m }] : []));
    const jumps = found.filter(({ symbol, m }) => {
      const last = this.cache.get(symbol);
      return last && this.age(last.at) < ALL_WRONG_MS && farApart(m.price, last.price);
    });
    if (jumps.length > 3 && jumps.length > found.length / 2) return undefined;
    for (const { symbol, m } of found) if (this.believes(symbol, m.price)) this.cache.set(symbol, { price: m.price, day: m.day, hour: m.hour, chart: m.chart, at: this.now() });
    return found.length;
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
