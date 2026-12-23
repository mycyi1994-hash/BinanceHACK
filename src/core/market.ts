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

export interface Market {
  price: number;
  /** Change over the last 24 hours in percent, when the source knows it. */
  day?: number;
}

export class DexScreenerPrices implements PriceSource {
  private cache = new Map<string, Market & { at: number }>();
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

  async market(symbols: string[]): Promise<Record<string, Market>> {
    if (symbols.length && this.readAt < this.now() - this.maxAgeMs) await (this.reading ??= this.readAll().finally(() => (this.reading = undefined)));
    const out: Record<string, Market> = {};
    for (const symbol of symbols) {
      const hit = this.cache.get(symbol);
      // A price older than five minutes is not shown as current.
      if (hit && hit.at >= this.now() - 300_000) out[symbol] = { price: hit.price, day: hit.day };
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
      if (found) this.cache.set(t.symbol, { price: found.price, day: found.day, at: this.now() });
    }
    return true;
  }
}
