// Live prices from DexScreener's public API (no key, not limited by region), by token address.
// Used by the bot server for balances and stop alerts. The price an order really gets always
// comes from AnomaPay's own quote on the phone, never from here.
import type { ChainSettings, TokenInfo } from './config.js';
import { inTime } from './patience.js';
import type { PriceSource } from './prices.js';

interface Pair {
  baseToken: { address: string };
  priceUsd?: string;
  liquidity?: { usd?: number };
  priceChange?: { h24?: number };
}

/** A price older than this is not shown as current. */
const LASTS_MS = 5 * 60_000;

export interface Market {
  price: number;
  /** Change over the last 24 hours in percent, when the source knows it. */
  day?: number;
}

/** A price this many times higher or lower than the last one has to be read twice before it counts. */
const JUMP = 1.5;
const farApart = (a: number, b: number) => a > b * JUMP || b > a * JUMP;

export class DexScreenerPrices implements PriceSource {
  private cache = new Map<string, Market & { at: number }>();
  /** Prices that jumped, by coin, until the next reading says whether that was so. */
  private doubted = new Map<string, number>();
  /** When the whole list was last read without a gap. */
  private readAt = -Infinity;
  /** Since when that does not succeed, if it does not. */
  troubledSince?: number;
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

  /** In both directions: a clock that was set back must not keep old prices alive. */
  private age(at: number): number {
    return Math.abs(this.now() - at);
  }

  async market(symbols: string[]): Promise<Record<string, Market>> {
    if (symbols.length && this.age(this.readAt) > this.maxAgeMs) await (this.reading ??= this.readAll().finally(() => (this.reading = undefined)));
    const out: Record<string, Market> = {};
    for (const symbol of symbols) {
      const hit = this.cache.get(symbol);
      if (hit && this.age(hit.at) <= LASTS_MS) out[symbol] = { price: hit.price, day: hit.day };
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
    const came = await Promise.all(calls.map((tokens) => this.read(tokens).catch(() => false)));
    if (came.every(Boolean)) {
      this.readAt = this.now();
      this.troubledSince = undefined;
    } else this.troubledSince ??= this.now();
  }

  private async read(tokens: TokenInfo[]): Promise<boolean> {
    const pairs = await inTime(8_000, async (signal) => {
      const res = await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${tokens.map((t) => t.address).join(',')}`, { signal });
      return res.ok ? ((await res.json()) as Pair[]) : undefined;
    });
    if (!pairs) return false;
    const best = new Map<string, Market & { liquidity: number }>();
    for (const p of pairs) {
      const address = p.baseToken.address.toLowerCase();
      const price = Number(p.priceUsd);
      const liquidity = p.liquidity?.usd ?? 0;
      // Several pools trade the same token: trust the deepest one.
      if (price > 0 && liquidity >= (best.get(address)?.liquidity ?? 0)) best.set(address, { price, liquidity, day: p.priceChange?.h24 });
    }
    for (const t of tokens) {
      const found = best.get(t.address.toLowerCase());
      if (found && this.believes(t.symbol, found.price)) this.cache.set(t.symbol, { price: found.price, day: found.day, at: this.now() });
    }
    return true;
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
