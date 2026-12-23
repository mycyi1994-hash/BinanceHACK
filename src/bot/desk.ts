// What every part of the conversation needs to know: who is talking, in which language, and about
// which money. The parts themselves are in the files next to this one.
import { type Coin, coinOf } from '../core/coins.js';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, tradableTokens } from '../core/config.js';
import type { Mark } from '../core/crowd.js';
import { type Lang, zoneOf } from '../core/lang.js';
import type { Intent } from '../core/orders.js';
import type { PublicRecord } from '../core/outside.js';
import type { PriceSource } from '../core/prices.js';
import { dayBegan } from '../core/schedule.js';
import type { Money, Records, UserRecord } from './records.js';
import type { Button } from './reply.js';
import { WORDS, type Words } from './texts.js';

export interface EngineOptions {
  store: Records;
  /** Encrypts the see-only keys before they are kept. */
  sealer: { seal(plain: string): string };
  chain: ChainSettings;
  prices: PriceSource;
  /** practice: pretend money only. live: real accounts too; their orders are signed on the phone. */
  mode: 'practice' | 'live';
  /** Public https address of the phone screens. Without it, practice orders are approved in the chat. */
  miniAppUrl?: string;
  /** Re-reads this person's hidden balance from the chain before it is shown. */
  refresh?: (userId: number) => Promise<unknown>;
  /** Optional: turns a sentence the built-in reader did not understand into an order. It never trades. */
  understand?: (text: string) => Promise<Intent | null>;
  /** How many hidden records AnomaPay held at certain moments, as counted lately. Looking here asks nobody. */
  crowd?: { readonly marks: Mark[] | undefined };
  /** Reads a transaction from a public node and searches it for these addresses. Only when the person asks for it. */
  lookUp?: (hash: string, mine: string[]) => Promise<PublicRecord>;
  now?: () => number;
  /** Between 0 and 1, like Math.random. */
  random?: () => number;
}

const QUARTER_MS = 15 * 60_000;
/** Longer than any day, in whatever time zone. */
const TWO_DAYS_MS = 2 * 86_400_000;

export function openDesk(o: EngineOptions) {
  const { store, sealer, chain, prices, mode } = o;
  const miniAppUrl = o.miniAppUrl?.replace(/\/$/, '');
  const clock = o.now ?? Date.now;
  const random = o.random ?? Math.random;

  const lang = (u: UserRecord): Lang => u.lang ?? 'en';
  const words = (u: UserRecord): Words => WORDS[lang(u)];
  const zone = (u: UserRecord): string => u.tz ?? zoneOf(lang(u));
  const coin = (u: UserRecord, symbol: string): Coin => coinOf(symbol, lang(u), chain.tokens.find((t) => t.symbol === symbol));
  const tokenOf = (symbol: string | undefined): TokenInfo | undefined => tradableTokens(chain).find((t) => t.symbol === symbol && t.symbol !== CASH_SYMBOL);
  const screen = (query: string): string | undefined => (miniAppUrl ? `${miniAppUrl}/${query}` : undefined);

  /** A copy of the bot for practice only has nothing to do with real accounts, even if its file knows some. */
  const hasAccount = (u: UserRecord): boolean => mode === 'live' && Boolean(u.account?.payAddress);
  const practising = (u: UserRecord): boolean => Boolean(u.practice) && (u.practising === true || mode === 'practice');
  const ready = (u: UserRecord): boolean => practising(u) || hasAccount(u);
  /** The person's cash, holdings and past steps: the pretend ones or the real ones. */
  const money = (u: UserRecord, practice: boolean): Money => (practice ? u.practice! : u);
  const bookTag = (u: UserRecord, practice: boolean): string => (practice ? words(u).practiceTag : '');
  /** Which money a button is about. It stays with the button, whatever the person switches to later. */
  const markOf = (practice: boolean): 'p' | 'r' => (practice ? 'p' : 'r');
  /** Prices in cash. A coin whose price is not to be had is left out. */
  const pricesOf = async (symbols: string[]): Promise<Record<string, number>> => (symbols.length ? prices.prices(symbols).catch(() => ({})) : {});
  const priceOf = async (symbol: string): Promise<number | undefined> => (await pricesOf([symbol]))[symbol];
  const toMenu = (u: UserRecord): Button[] => [{ text: words(u).b.menu, data: 'menu' }];
  /**
   * The chat never names a deposit address: only the phone works it out from its key. So nobody can
   * slip in an address of theirs, not even somebody who has got hold of this server.
   */
  const toDeposit = (u: UserRecord): Button => ({ text: words(u).b.add, webApp: screen('?screen=deposit') });
  const toSend = (u: UserRecord): Button => ({ text: words(u).b.out, webApp: screen('?screen=withdraw') });

  /** What was spent on buys since midnight, where the person is now. */
  function spentToday(u: UserRecord, m: Money): number {
    const midnight = dayBegan(zone(u), clock());
    return m.spent.reduce((sum, s) => (s.at >= midnight ? sum + s.amount : sum), 0);
  }

  /** Notes a buy made at `at`, or takes one back. Sells do not count. */
  function countBuy(m: Money, spend: number, at = clock()): void {
    const quarter = at - (at % QUARTER_MS);
    const amount = (m.spent.find((s) => s.at === quarter)?.amount ?? 0) + spend;
    const others = m.spent.filter((s) => s.at !== quarter && clock() - s.at < TWO_DAYS_MS);
    m.spent = amount > 0 ? [...others, { at: quarter, amount }] : others;
  }

  return { o, store, sealer, chain, mode, miniAppUrl, clock, random, lang, words, zone, coin, tokenOf, screen, hasAccount, practising, ready, money, bookTag, markOf, pricesOf, priceOf, toMenu, toDeposit, toSend, spentToday, countBuy };
}

export type Desk = ReturnType<typeof openDesk>;
