// The account behind "pretend money": real prices, the same screens, nothing on the chain. Inside
// Telegram the bot keeps it, so the chat and the phone show the same one. In an ordinary browser
// it lives in this browser. It needs none of AnomaPay's servers, so it also works where AnomaPay
// does not open.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import type { SwapQuote } from '../../src/core/anomapay';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, SNAPSHOT, chainOf, exactUnits, fromUnits, toUnits } from '../../src/core/config';
import { type Market, DexScreenerPrices } from '../../src/core/market';
import { type Book, PRACTICE_FEE, newBook, practiceQuote, practiceSend, practiceTrade, topUp } from '../../src/core/practice';
import type { Destination } from '../../src/core/transfer';
import type { Balances, Done, Purse, SendOptions, Stage, Step } from './purse';
import { api } from './telegram';
import { Trouble } from './trouble';

/** Where a practice account is kept. */
export interface Books {
  read(): Promise<Book>;
  top(): Promise<void>;
  /** Returns what came back. `price` is the one just shown; the bot looks it up again itself. */
  trade(side: 'buy' | 'sell', symbol: string, amount: number, price: number): Promise<number>;
  send(symbol: string, amount: number, fee: number, open: boolean): Promise<void>;
}

export class ServerBooks implements Books {
  private async ask(body: object): Promise<{ practice: Book | null; received?: number }> {
    const { status, data } = await api<{ practice: Book | null; received?: number; error?: string }>('/api/practice', body);
    if (status === 200) return data;
    throw new Trouble({ code: data.error === 'no-price' ? 'noQuote' : data.error === 'not-enough' ? 'short' : 'practiceOver' });
  }
  async read(): Promise<Book> {
    const { data } = await api<{ practice?: Book | null }>('/api/me');
    if (!data.practice) throw new Trouble({ code: 'practiceOver' });
    return data.practice;
  }
  async top() {
    await this.ask({ do: 'top' });
  }
  async trade(side: 'buy' | 'sell', symbol: string, amount: number) {
    return (await this.ask({ do: 'trade', side, symbol, amount })).received ?? 0;
  }
  async send(symbol: string, amount: number, fee: number, open: boolean) {
    await this.ask({ do: 'send', symbol, amount, fee, open });
  }
}

const BOOK_KEY = 'practice-v1';

export class BrowserBooks implements Books {
  async read(): Promise<Book> {
    try {
      const book = JSON.parse(localStorage.getItem(BOOK_KEY) ?? '') as Book;
      if (typeof book.cash === 'number' && Array.isArray(book.positions)) return book;
    } catch {
      // Nothing there yet, or not readable: start anew.
    }
    return this.write(newBook(Date.now()));
  }
  private write(book: Book): Book {
    localStorage.setItem(BOOK_KEY, JSON.stringify(book));
    return book;
  }
  async top() {
    this.write(topUp(await this.read(), Date.now()));
  }
  async trade(side: 'buy' | 'sell', symbol: string, amount: number, price: number) {
    const { book, received } = practiceTrade(await this.read(), side, symbol, amount, price, Date.now());
    this.write(book);
    return received;
  }
  async send(symbol: string, amount: number, fee: number, open: boolean) {
    this.write(practiceSend(await this.read(), symbol, amount, open, Date.now(), fee));
  }
}

/** The steps of a real trade, much shortened: the screen says so. */
const SHOW: Array<[Stage, number]> = [['signing', 450], ['sending', 550], ['proofGeneration', 1700], ['broadcast', 900]];

const numberOf = (units: bigint, token: TokenInfo) => Number(exactUnits(units, token.decimals));
/** Rounded down, so that "all" is never a hair more than there is. */
const unitsOf = (n: number, token: TokenInfo) => toUnits(Math.max(0, n * (1 - 1e-12)).toFixed(Math.min(token.decimals, 12)), token.decimals);

export class PracticeWallet implements Purse {
  readonly practice = true;
  /** How long the shortened steps are shown: 1 as listed above, 0 not at all. */
  pace = 1;
  private settings = chainOf(SNAPSHOT);

  constructor(
    readonly books: Books,
    private market: { market(symbols: string[]): Promise<Record<string, Market>> } = new DexScreenerPrices(chainOf(SNAPSHOT)),
  ) {}

  async chain(): Promise<ChainSettings> {
    return this.settings;
  }

  token(chain: ChainSettings, symbol: string): TokenInfo {
    const t = chain.tokens.find((x) => x.symbol === symbol);
    if (!t) throw new Trouble({ code: 'listed', coin: symbol });
    return t;
  }

  async balances(): Promise<Balances> {
    const book = await this.books.read();
    const held = [{ symbol: CASH_SYMBOL, amount: book.cash }, ...book.positions].filter((p) => p.amount > 1e-9 && this.settings.tokens.some((t) => t.symbol === p.symbol));
    return {
      bySymbol: new Map(held.map((p) => [p.symbol, unitsOf(p.amount, this.token(this.settings, p.symbol))])),
      unspent: [],
      synced: true,
      settling: false,
      past: book.trail ?? [],
      costs: new Map(book.positions.filter((p) => p.cost > 0).map((p) => [p.symbol, p.cost])),
    };
  }

  private async priceOf(token: TokenInfo): Promise<number> {
    if (token.symbol === CASH_SYMBOL) return 1;
    const price = (await this.market.market([token.symbol]).catch(() => ({}) as Record<string, Market>))[token.symbol]?.price;
    if (!price) throw new Trouble({ code: 'noQuote' });
    return price;
  }

  /** The practice fee in the token that is given, in its smallest unit. */
  private feeIn(token: TokenInfo, price: number): bigint {
    return unitsOf(PRACTICE_FEE / price, token);
  }

  private amountOf(token: TokenInfo, wanted: bigint | 'all', bal: Balances): { have: bigint; amount: bigint } {
    const have = bal.bySymbol.get(token.symbol) ?? 0n;
    const amount = wanted === 'all' ? have : wanted;
    if (amount <= 0n) throw new Trouble({ code: 'badAmount' });
    if (amount > have) throw new Trouble({ code: 'notEnough', coin: token.symbol, have: fromUnits(have, token.decimals, 6) });
    return { have, amount };
  }

  async prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: bigint | 'all', bal: Balances): Promise<{ sellAmount: bigint; quote: SwapQuote; fee: bigint }> {
    const { amount } = this.amountOf(sell, wanted, bal);
    const buying = sell.symbol === CASH_SYMBOL;
    const price = await this.priceOf(buying ? buy : sell);
    const received = unitsOf(practiceQuote(buying ? 'buy' : 'sell', numberOf(amount, sell), price), buy);
    if (received <= 0n) throw new Trouble({ code: 'nothingLeft' });
    return { sellAmount: amount, quote: { provider: 'DexScreener', buyAmount: received.toString(), minBuyAmount: received.toString() }, fee: this.feeIn(sell, buying ? 1 : price) };
  }

  /** Plays the steps; `work` is done at the moment a real request would be handed over. */
  private async play(step: Step, options: SendOptions, work: () => Promise<number | undefined>): Promise<Done> {
    let received: number | undefined;
    step('signing', (SHOW.reduce((sum, [, ms]) => sum + ms, 0) * this.pace) / 1000);
    for (const [stage, ms] of SHOW) {
      step(stage);
      await new Promise((ok) => setTimeout(ok, ms * this.pace));
      if (stage !== 'sending') continue;
      received = await work();
      options.accepted?.('practice');
    }
    return { received };
  }

  async swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, _unspent: AppResource[], step: Step, options: SendOptions = {}): Promise<Done> {
    const buying = sell.symbol === CASH_SYMBOL;
    const given = numberOf(sellAmount, sell);
    const got = numberOf(BigInt(quote.minBuyAmount), buy);
    // The price behind the quote that was just shown.
    const price = buying ? Math.max(0, given - PRACTICE_FEE) / got : (got + PRACTICE_FEE) / given;
    return this.play(step, options, () => this.books.trade(buying ? 'buy' : 'sell', buying ? buy.symbol : sell.symbol, given, price));
  }

  /** An order from the chat: the bot books it and tells the result there. */
  approve(orderId: string, step: Step, options: SendOptions = {}): Promise<Done> {
    return this.play(step, options, async () => {
      const { status, data } = await api<{ received?: number }>(`/api/order/${encodeURIComponent(orderId)}/approve`, {});
      if (status !== 200) throw new Trouble({ code: 'orderClosed' });
      return data.received;
    });
  }

  async prepareSend(token: TokenInfo, wanted: bigint | 'all', _to: Destination, bal: Balances): Promise<{ amount: bigint; fee: bigint }> {
    const { have, amount } = this.amountOf(token, wanted, bal);
    const fee = this.feeIn(token, await this.priceOf(token));
    if (amount + fee <= have) return { amount, fee };
    if (wanted !== 'all') throw new Trouble({ code: 'feeShort', fee: `${fromUnits(fee, token.decimals, 6)} ${token.symbol}` });
    if (fee >= have) throw new Trouble({ code: 'nothingLeft' });
    return { amount: have - fee, fee };
  }

  async sendOut(token: TokenInfo, amount: bigint, to: Destination, _unspent: AppResource[], step: Step, options: SendOptions = {}): Promise<Done> {
    return this.play(step, options, async () => {
      await this.books.send(token.symbol, numberOf(amount, token), numberOf(options.feeHint ?? 0n, token), to.kind === 'wallet');
      return undefined;
    });
  }
}
