// What every part of the conversation needs to know: who is talking, in which language, and about
// which money. The parts themselves are in the files next to this one.
import { type Coin, coinOf, quantity } from '../core/coins.js';
import { type ChainSettings, type Leg, type TokenInfo, CASH_SYMBOL, tradableTokens } from '../core/config.js';
import type { Mark } from '../core/crowd.js';
import { plain } from '../core/format.js';
import { asTyped, nearlyAll } from '../core/hiding.js';
import { type Lang, datesIn, zoneOf } from '../core/lang.js';
import { linkTo } from '../core/links.js';
import type { PriceSource } from '../core/prices.js';
import { type Later, dayBegan } from '../core/schedule.js';
import type { Intent } from '../core/wishes.js';
import { press } from './presses.js';
import type { Money, MoneyData, Records, UserRecord } from './records.js';
import type { Button, Reply } from './reply.js';
import { WORDS, type Words, momentText } from './texts.js';

export interface EngineOptions {
  store: Records;
  /** Encrypts the view-only keys before they are kept. */
  sealer: { seal(plain: string): string };
  chain: ChainSettings;
  prices: PriceSource;
  /** practice: pretend money only. live: real accounts too; their orders are signed on the phone. */
  mode: 'practice' | 'live';
  /** Public https address of the phone screens. Without it, practice orders are approved in the chat. */
  appUrl?: string;
  /** Re-reads this person's hidden balance from the chain before it is shown. */
  refresh?: (userId: number) => Promise<unknown>;
  /** Optional: turns a sentence the built-in reader did not understand into an order. It never trades. */
  understand?: (text: string) => Promise<Intent | null>;
  /** How many hidden records AnomaPay held at certain moments, as counted lately. Looking here asks nobody. */
  crowd?: { readonly marks: Mark[] | undefined; readonly countedAt?: number; untoldSince?: (from: number) => number | undefined };
  /** Reads a transaction from a public node and searches it for these addresses. Only when the person asks for it. */
  lookUp?: (hash: string, mine: string[]) => Promise<boolean>;
  now?: () => number;
  /** Between 0 and 1, like Math.random. */
  random?: () => number;
  /** Whether AnomaPay's list of coins can be read from here, so that the bot hears of a new one. */
  hearsOfCoins?: () => boolean;
  /** Of which day the list of coins is, as long as no newer one can be read from here. A coin that is not on it may have come since. */
  oldList?: () => number | undefined;
  /** Only for the chat on the web page. `bot`: where the bot is in Telegram, once somebody answers there. */
  onPage?: { bot?: string };
  /** Hears of what goes wrong here and concerns whoever runs the bot. */
  onTrouble?: (what: string, why?: unknown) => void;
}

const QUARTER_MS = 15 * 60_000;
/** A coin that has had no price for so long will not have one in the next moment either. */
export const GAP_MS = 10 * 60_000;
/** Longer than any day, in whatever time zone. */
const TWO_DAYS_MS = 2 * 86_400_000;


export function openDesk(o: EngineOptions) {
  const { store, sealer, chain, prices, mode } = o;
  const appUrl = o.appUrl?.replace(/\/$/, '');
  const clock = o.now ?? Date.now;
  const random = o.random ?? Math.random;

  const lang = (u: UserRecord): Lang => u.lang ?? 'en';
  const words = (u: UserRecord): Words => WORDS[lang(u)];
  const zone = (u: UserRecord): string => u.tz ?? zoneOf(lang(u));
  /** The same, once it is known. The phone tells it; for somebody who writes Korean it is taken for granted. */
  const knownZone = (u: UserRecord): string | undefined => u.tz ?? (lang(u) === 'ko' ? zoneOf('ko') : undefined);
  /** A moment in words, on the person's own clock. */
  const moment = (u: UserRecord, at: number): string => momentText(at, knownZone(u), lang(u), clock());
  const coin = (u: UserRecord, symbol: string): Coin => coinOf(symbol, lang(u), chain.tokens.find((t) => t.symbol === symbol));
  /** The day of the list, if it is an old one. */
  const listOf = (u: UserRecord): string | undefined => {
    const at = o.oldList?.();
    return at === undefined ? undefined : datesIn(lang(u), { timeZone: 'UTC', dateStyle: 'long' }).format(at);
  };
  const some = (u: UserRecord, leg: Leg): string => quantity(leg.amount, coin(u, leg.symbol));
  const tokenOf = (symbol: string | undefined): TokenInfo | undefined => tradableTokens(chain).find((t) => t.symbol === symbol && t.symbol !== CASH_SYMBOL);
  /** The answer to a button that leads nowhere: it is from an earlier time, or its coin is not traded at the moment. */
  const leadsNowhere = (u: UserRecord, symbol?: string): Reply => {
    const off = !tokenOf(symbol) && chain.tokens.find((t) => t.symbol === symbol && t.symbol !== CASH_SYMBOL);
    return { text: off ? words(u).notTradable(coin(u, off.symbol).short, listOf(u)) : words(u).oldButton, buttons: [toMenu(u)] };
  };
  /** What to press below news of a coin. */
  function tradeButtons(u: UserRecord, symbol: string): Button[][] {
    const { b } = words(u);
    if (!tokenOf(symbol)) return [toMenu(u)];
    const held = [u, u.practice].some((m) => m?.positions.some((p) => p.symbol === symbol));
    return [[{ text: b.buy, data: press.buy(symbol) }, ...(held ? [{ text: b.sell, data: press.sell(symbol) }] : [])]];
  }
  const screen = (what?: Parameters<typeof linkTo>[0]): string | undefined => (appUrl ? `${appUrl}/${linkTo(what)}` : undefined);

  /** A copy of the bot for practice only has nothing to do with real accounts, even if its file knows some. */
  const hasAccount = (u: UserRecord): boolean => mode === 'live' && Boolean(u.account?.payAddress);
  const practising = (u: UserRecord): boolean => Boolean(u.practice) && (u.practising === true || mode === 'practice');
  /** They have an account on their phone, and do not want the bot to look into it. It holds neither a key nor an address of it then, and all it can do is open the wallet at the right place. */
  const isApart = (u: UserRecord): boolean => mode === 'live' && u.apart === true && !hasAccount(u);
  const ready = (u: UserRecord): boolean => practising(u) || hasAccount(u) || isApart(u);
  /** The person's cash, holdings and past steps: the pretend ones or the real ones. */
  const money = (u: UserRecord, practice: boolean): Money => (practice ? u.practice! : u);
  const bookTag = (u: UserRecord, practice: boolean): string => (practice ? words(u).practiceTag : '');
  /** Prices in cash. A coin whose price is not to be had is left out. */
  const pricesOf = async (symbols: string[]): Promise<Record<string, number>> => (symbols.length ? prices.prices(symbols).catch(() => ({})) : {});
  const priceOf = async (symbol: string): Promise<number | undefined> => (await pricesOf([symbol]))[symbol];
  /** Since when a coin has had no price, if that has lasted at least so long (milliseconds). */
  const unpricedSince = (symbol: string, least: number): number | undefined => {
    const since = prices.noneSince?.(symbol);
    return since !== undefined && clock() - since >= least ? since : undefined;
  };
  /** Says that there is no price to go by, and since when if that is not only for the moment. */
  const noPrice = (u: UserRecord, symbol: string): string => {
    const since = unpricedSince(symbol, GAP_MS);
    return words(u).noPrice(coin(u, symbol), since === undefined ? undefined : moment(u, since));
  };
  const toMenu = (u: UserRecord): Button[] => [{ text: words(u).b.menu, data: press.menu }];
  /**
   * The answer as long as the account was never read: nobody can say what is in it, or what others see of it. `again`: the
   * button that asks once more. Where it never is to be read, the wallet has the answer. `there`: the button that opens it
   * at the trade that was asked for.
   */
  const unread = (u: UserRecord, practice: boolean, again: string, there?: Button): Reply | undefined => {
    if (practice || u.syncedAt) return undefined;
    const { b, balanceUnread, notMine } = words(u);
    return isApart(u) ? { text: notMine, buttons: [[there ?? { text: b.wallet, webApp: screen() }], toMenu(u)] } : { text: balanceUnread, buttons: [[{ text: b.again, data: again }], toMenu(u)] };
  };
  /**
   * The chat never names a deposit address: only the phone works it out from its key. So nobody can
   * slip in an address of theirs, not even somebody who has got hold of this server.
   */
  const toDeposit = (u: UserRecord): Button => ({ text: words(u).b.add, webApp: screen({ place: 'deposit' }) });
  const toSend = (u: UserRecord): Button => ({ text: words(u).b.out, webApp: screen({ place: 'withdraw' }) });

  /**
   * A button for a trade that is known down to its amount. On the phone its last look opens at once,
   * at the price of that moment and with everything that is to be said about it. Without one, the
   * order comes as a card in the chat.
   */
  function tradeButton(text: string, symbol: string, { side, amount, share }: Later, practice: boolean): Button {
    const webApp = screen({ offer: side === 'buy' ? { buy: symbol, amount: amount! } : { sell: symbol, share: share! }, practice });
    return webApp ? { text, webApp } : { text, data: side === 'buy' ? press.buyFor(symbol, plain(amount!), practice) : press.sellShare(symbol, share!, practice) };
  }

  /** The buttons for a trade that the person has named before. What they left open is asked: for how much, or all or half of it. */
  function laterButtons(u: UserRecord, symbol: string, later: Later, practice: boolean): Button[] {
    const { b } = words(u);
    const { side, amount, share } = later;
    const sell = (text: string, part: number) => tradeButton(text, symbol, { side, share: part }, practice);
    if (side === 'sell') return share === undefined ? [sell(b.sellAll, 100), sell(b.sellHalf, 50)] : [{ ...sell(appUrl ? b.approveOnPhone : b.sell, share), style: 'success' }];
    if (amount === undefined) return [{ text: b.buy, data: press.buy(symbol) }];
    return [{ ...tradeButton(appUrl ? b.approveOnPhone : b.buyNow, symbol, later, practice), style: 'success' }];
  }

  /** What was spent on buys since midnight, where the person is now. */
  function spentToday(u: UserRecord, m: Money): number {
    const midnight = dayBegan(zone(u), clock());
    return m.spent.reduce((sum, s) => (s.at >= midnight ? sum + s.amount : sum), 0);
  }

  /** The most a buy may spend right now: what is there, and what the limits still allow. */
  function roomFor(u: UserRecord, practice: boolean): number {
    const { maxPerTrade, maxPerDay } = u.rules;
    const m = money(u, practice);
    return Math.min(m.cash, maxPerTrade ?? Infinity, maxPerDay === null ? Infinity : maxPerDay - spentToday(u, m));
  }

  /** The same as an amount that somebody could have typed, with enough left over for AnomaPay's fee. */
  function mostFor(u: UserRecord, practice: boolean): number {
    const { cash } = money(u, practice);
    return Math.min(asTyped(roomFor(u, practice), false, true), nearlyAll(cash, false, cash));
  }

  /** Notes a buy made at `at`, or takes one back. Sells do not count. */
  function countBuy(m: MoneyData, spend: number, at = clock()): void {
    const quarter = at - (at % QUARTER_MS);
    const amount = (m.spent.find((s) => s.at === quarter)?.amount ?? 0) + spend;
    const others = m.spent.filter((s) => s.at !== quarter && clock() - s.at < TWO_DAYS_MS);
    m.spent = amount > 0 ? [...others, { at: quarter, amount }] : others;
  }

  /** Whether they have this money at all: pretend money, or an account. */
  const hasBook = (u: UserRecord, practice: boolean): boolean => (practice ? u.practice !== undefined : hasAccount(u));
  /** The real account is watched even while the person is practising. */
  const books = (u: UserRecord): boolean[] => [...(hasAccount(u) ? [false] : []), ...(practising(u) ? [true] : [])];

  return { o, store, sealer, chain, mode, appUrl, clock, random, lang, words, zone, knownZone, moment, coin, listOf, some, tokenOf, leadsNowhere, tradeButtons, screen, hasAccount, isApart, practising, hasBook, books, ready, money, bookTag, pricesOf, priceOf, unpricedSince, noPrice, toMenu, laterButtons, tradeButton, unread, toDeposit, toSend, spentToday, roomFor, mostFor, countBuy };
}

export type Desk = ReturnType<typeof openDesk>;
