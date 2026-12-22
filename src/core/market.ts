// Live prices from DexScreener's public API (no key, not limited by region), by token address.
// Used by the bot server for balances and stop alerts. The price an order really gets always
// comes from AnomaPay's own quote on the phone, never from here.
import type { ChainSettings } from './config.js';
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
    const tokens = symbols.flatMap((s) => this.chain.tokens.filter((t) => t.symbol === s));
    const stale = tokens.filter((t) => (this.cache.get(t.symbol)?.at ?? 0) < this.now() - this.maxAgeMs);
    // The endpoint takes at most 30 addresses per call.
    for (let i = 0; i < stale.length; i += 30) {
      const batch = stale.slice(i, i + 30);
      const res = await this.fetchFn(`https://api.dexscreener.com/tokens/v1/bsc/${batch.map((t) => t.address).join(',')}`);
      if (!res.ok) continue;
      const best = new Map<string, Market & { liquidity: number }>();
      for (const p of (await res.json()) as Pair[]) {
        const address = p.baseToken.address.toLowerCase();
        const price = Number(p.priceUsd);
        const liquidity = p.liquidity?.usd ?? 0;
        // Several pools trade the same token: trust the deepest one.
        if (price > 0 && liquidity >= (best.get(address)?.liquidity ?? 0)) best.set(address, { price, liquidity, day: p.priceChange?.h24 });
      }
      for (const t of batch) {
        const found = best.get(t.address.toLowerCase());
        if (found) this.cache.set(t.symbol, { price: found.price, day: found.day, at: this.now() });
      }
    }
    const out: Record<string, Market> = {};
    for (const t of tokens) {
      const hit = this.cache.get(t.symbol);
      // A price older than five minutes is not shown as current.
      if (hit && hit.at >= this.now() - 300_000) out[t.symbol] = { price: hit.price, day: hit.day };
    }
    return out;
  }
}
