// What the conversation needs from a source of prices (the real one is market.ts), and a table of made-up ones.
// Prices are in cash (USDT) per one whole token.

export interface PriceSource {
  /** Prices for the listed symbols. A symbol without a price is left out. */
  prices(symbols: string[]): Promise<Record<string, number>>;
  /** Since when there has been no price for this coin. Nothing: there is one, or nobody has asked yet. */
  noneSince?(symbol: string): number | undefined;
  /** Which coin is traded in the pool at this address, if a price came from there. */
  coinAt?(pool: string): string | undefined;
  /** Where a coin's chart can be seen: the page of the pool its price came from. */
  chartOf?(symbol: string): string | undefined;
  /** Since when the source as a whole does not answer as it should, if it does not. */
  readonly troubledSince?: number;
}

/** Made-up prices: for tests, for the conversation in the terminal, and for the web page when no real one comes. Not market data. */
export const MADE_UP_PRICES: Record<string, number> = {
  USDT: 1, USDC: 1, USD1: 1, USDe: 1,
  WBNB: 880, ETH: 3900, XAN: 0.031, XAUM: 4180, LINK: 21.4, UNI: 9.8, AAVE: 265, WLFI: 0.19,
  PEPE: 0.0000094, FLOKI: 0.000071, BABYDOGE: 0.0000000012, CHEEMS: 0.0000011, $BANANA: 0.0062,
  MUBARAK: 0.027, TUT: 0.019, BROCCOLI: 0.024, 哈基米: 0.0432, 龙虾: 0.0118, 币安人生: 0.152,
  QQQB: 612, SPCXB: 418, SPYB: 688, CRCLB: 121, MUB: 141, TSLAB: 402, NVDAB: 188, SNDKB: 96,
  MSTRB: 334, GMEB: 27.6, AAPLB: 266, BNCB: 14.2,
};

export class MadeUpPrices implements PriceSource {
  private table = { ...MADE_UP_PRICES };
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
