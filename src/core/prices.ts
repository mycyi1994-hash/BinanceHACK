// Where the bot gets prices for the order preview and the stop alerts.
// Prices are in cash (USDT) per one whole token.

export interface PriceSource {
  /** Prices for the listed symbols. A symbol without a price is left out. */
  prices(symbols: string[]): Promise<Record<string, number>>;
}

/** Made-up prices for practice mode and tests. Not market data. */
export const PRACTICE_PRICES: Record<string, number> = {
  USDT: 1, USDC: 1, USD1: 1, USDe: 1,
  WBNB: 880, ETH: 3900, XAN: 0.031, XAUM: 4180, LINK: 21.4, UNI: 9.8, AAVE: 265, WLFI: 0.19,
  PEPE: 0.0000094, FLOKI: 0.000071, BABYDOGE: 0.0000000012, CHEEMS: 0.0000011, $BANANA: 0.0062,
  MUBARAK: 0.027, TUT: 0.019, BROCCOLI: 0.024, 哈基米: 0.0432, 龙虾: 0.0118, 币安人生: 0.152,
  QQQB: 612, SPCXB: 418, SPYB: 688, CRCLB: 121, MUB: 141, TSLAB: 402, NVDAB: 188, SNDKB: 96,
  MSTRB: 334, GMEB: 27.6, AAPLB: 266, BNCB: 14.2,
};

export class PracticePrices implements PriceSource {
  private table: Record<string, number>;
  constructor(table: Record<string, number> = PRACTICE_PRICES) {
    this.table = { ...table };
  }
  /** Lets a test or the preview move a price, for example to trigger a stop alert. */
  set(symbol: string, price: number): void {
    this.table[symbol] = price;
  }
  async prices(symbols: string[]): Promise<Record<string, number>> {
    const out: Record<string, number> = {};
    for (const s of symbols) if (this.table[s] !== undefined) out[s] = this.table[s];
    return out;
  }
}

/** Live prices from AnomaPay's own price endpoint (US dollars, treated as USDT). Not yet run live. */
export class AnomaPayPrices implements PriceSource {
  constructor(
    private backend: { prices(tokenIds: string[]): Promise<Record<string, number>> },
    private network: string,
    private addressOf: (symbol: string) => string | undefined,
  ) {}
  async prices(symbols: string[]): Promise<Record<string, number>> {
    const ids = new Map<string, string>();
    for (const s of symbols) {
      const a = this.addressOf(s);
      if (a) ids.set(`${this.network}:${a.toLowerCase()}`, s);
    }
    const byId = await this.backend.prices([...ids.keys()]);
    const out: Record<string, number> = {};
    for (const [id, p] of Object.entries(byId)) {
      const symbol = ids.get(id);
      if (symbol !== undefined) out[symbol] = p;
    }
    return out;
  }
}
