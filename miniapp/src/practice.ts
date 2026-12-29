// The account behind "pretend money": real prices, the same screens, nothing on the chain. Inside
// Telegram the bot keeps it, so the chat and the phone show the same one. In an ordinary browser
// it lives in this browser. It needs none of AnomaPay's servers, so it also works where AnomaPay
// does not open. Nor does it need the source of the prices, which a blocker may keep away.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import type { SwapQuote } from '../../src/core/anomapay';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, fromUnits, numberOf, toUnits, tokenCalled, withCoins } from '../../src/core/config';
import { plain } from '../../src/core/format';
import type { Market } from '../../src/core/market';
import { pause } from '../../src/core/patience';
import { type Book, isBook, newBook, othersJoin, practiceFee, practiceSend, practiceTrade, topUp } from '../../src/core/practice';
import { MADE_UP_PRICES } from '../../src/core/prices';
import type { Destination } from '../../src/core/transfer';
import { ask, askMe, insist, newName, saidNo } from './bot';
import { now } from './clock';
import { memory } from './memory';
import type { Balances, Done, Priced, PricedSwap, Progress, Purse, SendOptions, Stage, Wanted } from './purse';
import { Trouble } from './trouble';

/** Where a practice account is kept. In every step the fee comes on top of `amount`, in the same coin. */
interface Books {
  /** What the bot has said so far of coins that this version's own list does not have, or has otherwise. */
  readonly coins?: unknown;
  read(): Promise<Book>;
  top(): Promise<void>;
  /** Lets others put in so much each. */
  join(sum: number): Promise<void>;
  /** Returns what came back. `price`: of the coin, as just shown, and `example`: whether it is made up; the bot looks it up again itself. */
  trade(side: 'buy' | 'sell', symbol: string, amount: number, price: number, example: boolean): Promise<number>;
  send(symbol: string, amount: number, price: number, open: boolean): Promise<void>;
  /** What these coins cost here. `real`: the real prices that came to this phone. */
  priced(symbols: string[], real: Prices): Promise<Prices>;
}
type Prices = Record<string, Market>;

/** What the bot was asked to book without ever answering, by the name under which it was asked. */
const unanswered = new Map<string, string>();
/**
 * Asks under a name, so that it is booked once even if the answer got lost and this phone has to
 * ask again. The name stays until there is an answer: the person may try the same once more long after.
 */
async function booked<T>(path: string, what: object = {}): Promise<T> {
  const asked = JSON.stringify([path, what]);
  const id = unanswered.get(asked) ?? newName();
  unanswered.set(asked, id);
  try {
    const answer = await insist<T>(path, { ...what, id }, 16_000);
    unanswered.delete(asked);
    return answer;
  } catch (e) {
    if (saidNo(e)) unanswered.delete(asked);
    throw e;
  }
}

export class ServerBooks implements Books {
  coins?: unknown;

  private act = (what: object) => booked<{ received?: number }>('/api/practice', what);

  async read(): Promise<Book> {
    const { practice, coins } = await askMe('/api/me');
    this.coins = coins;
    if (!practice) throw new Trouble({ code: 'practiceOver' });
    return practice;
  }
  async top() {
    await this.act({ do: 'top' });
  }
  async join(sum: number) {
    await this.act({ do: 'join', amount: sum });
  }
  async trade(side: 'buy' | 'sell', symbol: string, amount: number) {
    return (await this.act({ do: 'trade', side, symbol, amount })).received ?? 0;
  }
  async send(symbol: string, amount: number, _price: number, open: boolean) {
    await this.act({ do: 'send', symbol, amount, open });
  }
  /** The bot books at real prices that it gets itself. Those that do not come to this phone it can tell. */
  async priced(symbols: string[], real: Prices) {
    const missing = symbols.filter((s) => s !== CASH_SYMBOL && !real[s]);
    const { prices } = missing.length ? await ask<{ prices: Record<string, number> }>('/api/prices') : { prices: {} };
    return { ...real, ...Object.fromEntries(missing.flatMap((s) => (prices[s]! > 0 ? [[s, { price: prices[s]! }]] : []))) };
  }
}

const BOOK_KEY = 'practice-v1';

export class BrowserBooks implements Books {
  /** For a browser that keeps nothing: then practice lasts as long as the page is open. */
  private here?: Book;

  async read(): Promise<Book> {
    const book = memory.read(BOOK_KEY) ?? this.here;
    return isBook(book) ? book : this.write(newBook(now()));
  }
  /** `made`: a coin that was just bought at an example price. */
  private write(book: Book, made?: string): Book {
    // Of what is no longer there no price has to be kept.
    const examples = book.positions.map((p) => p.symbol).filter((s) => s === made || book.examples?.includes(s));
    this.here = { ...book, examples };
    memory.write(BOOK_KEY, this.here);
    return this.here;
  }
  async top() {
    this.write(topUp(await this.read(), now()));
  }
  async join(sum: number) {
    this.write(othersJoin(await this.read(), sum, now()));
  }
  async trade(side: 'buy' | 'sell', symbol: string, amount: number, price: number, example: boolean) {
    const { book, received } = practiceTrade(await this.read(), side, symbol, amount, price, now());
    this.write(book, example ? symbol : undefined);
    return received;
  }
  async send(symbol: string, amount: number, price: number, open: boolean) {
    this.write(practiceSend(await this.read(), symbol, amount, open, now(), price));
  }
  /**
   * An example for what has no real price right now. A coin keeps the kind of price that it was bought at: an example
   * stays when the real one comes, and a coin bought at a real one gets no example. Either way it would seem to win or
   * lose half its worth at once, and nothing on the market had moved.
   */
  async priced(symbols: string[], real: Prices) {
    const { positions, examples } = await this.read();
    const held = new Set(positions.map((p) => p.symbol));
    return Object.fromEntries(
      symbols.flatMap((s): Array<[string, Market]> => {
        const price = MADE_UP_PRICES[s];
        const made = price !== undefined && (examples?.includes(s) || (!real[s] && !held.has(s)));
        return made ? [[s, { price, example: true }]] : real[s] ? [[s, real[s]]] : [];
      }),
    );
  }
}

/** The steps of a real trade, much shortened: the screen says so. */
const SHOW: Array<[Stage, number]> = [['signing', 450], ['sending', 550], ['proofGeneration', 1700], ['broadcast', 900]];

/** AnomaPay's settings for practice. The same object as long as the coins are the same: prices are kept by it. */
let known = { said: undefined as string | undefined, chain: withCoins(undefined) };
function settingsWith(coins: unknown): ChainSettings {
  const said = JSON.stringify(coins);
  if (said !== known.said) known = { said, chain: withCoins(coins) };
  return known.chain;
}

/** 100 is 100: the last digits, which a computer gets slightly wrong, are rounded away. The book forgives as much (`practiceFit`). */
const unitsOf = (n: number, token: TokenInfo) => toUnits(plain(Number(Math.max(0, n).toPrecision(13))), token.decimals);

/** Stands where a real quote names who made it. */
const EXAMPLE = 'example';
/** Whether a quote comes from a made-up price. */
export const isExample = ({ provider }: SwapQuote): boolean => provider === EXAMPLE;

export class PracticeWallet implements Purse {
  readonly practice = true;
  /** How long the shortened steps are shown: 1 as listed above, 0 not at all. */
  pace = 1;

  constructor(
    readonly books: Books,
    private pricesOf: (chain: ChainSettings) => { market(symbols: string[]): Promise<Prices> },
  ) {}

  get likely(): ChainSettings {
    return settingsWith(this.books.coins);
  }
  async chain(): Promise<ChainSettings> {
    return this.likely;
  }

  async balances(): Promise<Balances> {
    const book = await this.books.read();
    const chain = this.likely;
    const held = [{ symbol: CASH_SYMBOL, amount: book.cash }, ...book.positions].flatMap(({ symbol, amount }): Array<[string, bigint]> => {
      const token = tokenCalled(chain, symbol);
      return token && amount > 1e-9 ? [[symbol, unitsOf(amount, token)]] : [];
    });
    const owned = new Map(held);
    return {
      chain,
      bySymbol: owned,
      owned,
      unspent: [],
      own: new Map(),
      synced: true,
      settling: false,
      torn: false,
      past: [...(book.trail ?? [])],
      guests: book.guests,
      costs: new Map(book.positions.filter((p) => p.cost > 0).map((p) => [p.symbol, p.cost])),
    };
  }

  async market(symbols: string[]): Promise<Prices> {
    const real = await this.pricesOf(this.likely).market(symbols).catch((): Prices => ({}));
    return this.books.priced(symbols, real).catch(() => real);
  }

  private async priceOf(token: TokenInfo): Promise<Market> {
    if (token.symbol === CASH_SYMBOL) return { price: 1 };
    const found = (await this.market([token.symbol]))[token.symbol];
    if (!found) throw new Trouble({ code: 'noQuote' });
    return found;
  }

  /** Amount and fee that fit the balance together, by the same rules as in the real account (wallet.ts). */
  private fit(token: TokenInfo, wanted: Wanted, bal: Balances, price: number): Priced {
    const have = bal.bySymbol.get(token.symbol) ?? 0n;
    const fee = unitsOf(practiceFee(price), token);
    const said = (units: bigint) => fromUnits(units, token.decimals, 6);
    const asked = typeof wanted === 'object' ? wanted.amount : wanted === 'all' ? have : wanted;
    if (asked <= 0n) throw new Trouble({ code: 'badAmount' });
    if (asked > have) throw new Trouble({ code: 'notEnough', coin: token.symbol, have: said(have) });
    if (asked + fee <= have) return { amount: asked, fee, rest: 0n };
    if (typeof wanted === 'bigint') throw new Trouble({ code: 'feeShort', fee: `${said(fee)} ${token.symbol}` });
    if (fee >= have) throw new Trouble({ code: 'nothingLeft' });
    // "All", or said yes to with a fee that was a hair smaller: the fee comes out of the amount.
    return { amount: have - fee, fee, rest: 0n };
  }

  async prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: Wanted, bal: Balances): Promise<PricedSwap> {
    const buying = sell.symbol === CASH_SYMBOL;
    const { price, example } = await this.priceOf(buying ? buy : sell);
    const fitted = this.fit(sell, wanted, bal, buying ? 1 : price);
    const given = numberOf(fitted.amount, sell);
    const received = unitsOf(buying ? given / price : given * price, buy);
    if (received <= 0n) throw new Trouble({ code: 'nothingLeft' });
    return { ...fitted, quote: { provider: example ? EXAMPLE : 'DexScreener', buyAmount: received.toString(), minBuyAmount: received.toString() }, at: now() };
  }

  /** Plays the steps; `work` is done at the moment a real request would be handed over. */
  private async play(step: Progress, options: SendOptions, work: () => Promise<number | undefined>): Promise<Done> {
    let received: number | undefined;
    step('signing', (SHOW.reduce((sum, [, ms]) => sum + ms, 0) * this.pace) / 1000);
    for (const [stage, ms] of SHOW) {
      step(stage);
      await pause(ms * this.pace);
      if (stage !== 'sending') continue;
      received = await work();
      options.accepted?.('practice');
    }
    return { received };
  }

  async swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, _unspent: AppResource[], step: Progress, options: SendOptions = {}): Promise<Done> {
    const buying = sell.symbol === CASH_SYMBOL;
    const given = numberOf(sellAmount, sell);
    const got = numberOf(BigInt(quote.minBuyAmount), buy);
    // The price behind the quote that was just shown.
    return this.play(step, options, () => this.books.trade(buying ? 'buy' : 'sell', buying ? buy.symbol : sell.symbol, given, buying ? given / got : got / given, isExample(quote)));
  }

  /** An order from the chat: the bot books it and tells the result there. */
  approve(orderId: string, step: Progress, options: SendOptions = {}): Promise<Done> {
    return this.play(step, options, async () => (await booked<{ received?: number }>(`/api/order/${encodeURIComponent(orderId)}/approve`)).received);
  }

  async prepareSend(token: TokenInfo, wanted: Wanted, _to: Destination, bal: Balances): Promise<Priced> {
    return this.fit(token, wanted, bal, (await this.priceOf(token)).price);
  }

  async sendOut(token: TokenInfo, amount: bigint, to: Destination, _unspent: AppResource[], step: Progress, options: SendOptions = {}): Promise<Done> {
    const { price } = await this.priceOf(token);
    return this.play(step, options, async () => {
      await this.books.send(token.symbol, numberOf(amount, token), price, to.kind === 'wallet');
      return undefined;
    });
  }
}
