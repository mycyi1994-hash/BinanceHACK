// The conversation, without Telegram: text or a button press goes in, messages come out.
// Keeping it free of the chat transport lets the tests and the terminal preview drive it directly.
//
// Rules this file keeps:
// - The bot never trades on its own. Every order is shown first and needs the person's approval.
// - The person's own limits are checked before an order is even offered.
// - Pretend money and real money never mix. Each person has one book for each, every order says
//   which one it belongs to, and every message about pretend money says so.
import { type Coin, type Shelf, coinLabel, coinOf, shelfOf } from '../core/coins.js';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, tradableTokens } from '../core/config.js';
import type { Crowd } from '../core/crowd.js';
import { amount, cash } from '../core/format.js';
import { GOOD_COMPANY } from '../core/hiding.js';
import { type Lang, langOf, zoneOf } from '../core/lang.js';
import { reconcile } from '../core/ledger.js';
import { type Intent, parseIntent } from '../core/orders.js';
import type { Leg, PublicRecord } from '../core/outside.js';
import { newBook, practiceQuote, practiceSend, practiceTrade, topUp } from '../core/practice.js';
import type { PriceSource } from '../core/prices.js';
import { type LineHit, type Rules, DEFAULT_RULES, checkBuy, lineHits } from '../core/rules.js';
import { type Every, type Plan, type PlanTime, type PriceAlert, alertsReached, dayIn, isZone, nextDue } from '../core/schedule.js';
import { type Step, type Verdict, assess, lastTrade, remember } from '../core/trail.js';
import { type Money, type Order, type Records, type UserRecord, type ViewKeys, newOrderId, newShortId } from './records.js';
import { WORDS, type Words, dateText } from './texts.js';

export interface Button {
  text: string;
  /** Sent back to the bot when pressed. */
  data?: string;
  /** Opens the phone screens at this address instead. */
  webApp?: string;
  /** Opens a web page. */
  url?: string;
  /** Puts this text on the phone's clipboard. */
  copy?: string;
  /** green, red or blue, in chat apps that know button colours. */
  style?: 'success' | 'danger' | 'primary';
}

export interface Reply {
  /** Telegram HTML. */
  text: string;
  buttons?: Button[][];
  /** Take the place of the message whose button was pressed, instead of adding another one. */
  edit?: boolean;
  /** This message shows that order: where it stands is remembered. */
  card?: string;
  /** Take the place of the message that shows that order. */
  replaces?: string;
}

/** What the phone and the chat show in the stranger's view. */
export interface EyeData {
  practice: boolean;
  /** Newest first. */
  steps: Step[];
  crowd?: Crowd;
  verdict?: Verdict;
  /** The last trade as a public node shows it, searched for the person's own address. */
  record?: PublicRecord & { hash: string };
}

/** What the phone may ask an order for when a button of the bot's own message opened it. */
export interface Ask {
  plan?: string;
  sell?: string;
  /** Percent of the holding. */
  share?: number;
  practice?: boolean;
}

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
  /** Counts AnomaPay's hidden records, for the stranger's view. */
  crowd?: { read(): Promise<Crowd>; between(from: number, to: number): Promise<number> };
  /** Reads a transaction from a public node and searches it for these addresses. */
  lookUp?: (hash: string, mine: string[]) => Promise<PublicRecord>;
  now?: () => number;
}

interface Offer {
  order?: Order;
  reply: Reply;
}

const ORDER_LIFETIME_MS = 60_000;
/** After the phone trades or sends out, arriving cash is not announced as a deposit for this long. */
const QUIET_AFTER_MOVE_MS = 3 * 60_000;
/** A sent order that the chain still does not show after this long is closed as not done. */
const SENT_ORDER_PATIENCE_MS = 10 * 60_000;
/** The phone's report and the chain's picture of the same trade are matched within this time. */
const SAME_TRADE_MS = 15 * 60_000;
/** A scheduled buy that is later than this (the bot was off) waits for its next turn. */
const PLAN_TOO_LATE_MS = 6 * 3600_000;
const TX_HASH = /^0x[0-9a-f]{64}$/i;
const MAX_ALERTS = 20;
const MAX_PLANS = 10;

/** First page of the coin list. */
const POPULAR = ['PEPE', 'TSLAB', 'WBNB', 'NVDAB', 'FLOKI', 'XAUM', 'ETH', 'QQQB'];
/** Amounts many people use: a trade of 10 says less about you than one of 13.37. */
export const COMMON_AMOUNTS = [5, 10, 25, 50];
const RULE_CHOICES: Record<keyof Rules, number[]> = { maxPerTrade: [30, 50, 100, 300], maxPerDay: [100, 300, 500, 1000], stopLossPct: [5, 10, 20, 30], takeProfitPct: [20, 50, 100, 200] };

type Purpose = 'buy' | 'alert' | 'plan';

const rowsOf = <T>(items: T[], perRow: number): T[][] => Array.from({ length: Math.ceil(items.length / perRow) }, (_, i) => items.slice(i * perRow, (i + 1) * perRow));

/** The answer if it comes in time, otherwise nothing. */
const within = <T>(ms: number, job: Promise<T> | undefined): Promise<T | undefined> =>
  Promise.race([Promise.resolve(job).catch(() => undefined), new Promise<undefined>((ok) => void setTimeout(() => ok(undefined), ms).unref?.())]);

export class Engine {
  private store: Records;
  private sealer: EngineOptions['sealer'];
  private chain: ChainSettings;
  private prices: PriceSource;
  private mode: 'practice' | 'live';
  private miniAppUrl?: string;
  private o: EngineOptions;
  private now: () => number;
  /** When the crowd was last counted for someone who waits for a better moment. */
  private crowdAskedAt = new Map<number, number>();
  /** Public records already read, by transaction. They never change. */
  private records = new Map<string, PublicRecord>();

  constructor(o: EngineOptions) {
    this.o = o;
    this.store = o.store;
    this.sealer = o.sealer;
    this.chain = o.chain;
    this.prices = o.prices;
    this.mode = o.mode;
    this.miniAppUrl = o.miniAppUrl?.replace(/\/$/, '');
    this.now = o.now ?? Date.now;
  }

  // ---------- who is talking, and about which money ----------

  private lang = (u: UserRecord): Lang => u.lang ?? 'en';
  private words = (u: UserRecord): Words => WORDS[this.lang(u)];
  private zone = (u: UserRecord): string => u.tz ?? zoneOf(this.lang(u));
  private coin = (u: UserRecord, symbol: string): Coin => coinOf(symbol, this.lang(u), this.chain.tokens.find((t) => t.symbol === symbol));
  private token = (symbol: string | undefined): TokenInfo | undefined => tradableTokens(this.chain).find((t) => t.symbol === symbol && t.symbol !== CASH_SYMBOL);
  private phone = (query: string): string | undefined => (this.miniAppUrl ? `${this.miniAppUrl}/${query}` : undefined);

  hasAccount = (u: UserRecord): boolean => Boolean(u.account?.payAddress);
  practising = (u: UserRecord): boolean => Boolean(u.practice) && (u.practising === true || this.mode === 'practice');
  private ready = (u: UserRecord): boolean => this.practising(u) || this.hasAccount(u);
  /** The person's cash, holdings and past steps: the pretend ones or the real ones. */
  private money = (u: UserRecord, practice: boolean): Money => (practice ? u.practice! : u);
  private tag = (u: UserRecord, practice: boolean): string => (practice ? this.words(u).practiceTag : '');
  private priceOf = async (symbol: string): Promise<number | undefined> => (await this.prices.prices([symbol]).catch(() => ({}) as Record<string, number>))[symbol];

  /** Called for every message and button: takes the language of the person's Telegram the first time. */
  see(userId: number, languageTag?: string): void {
    const u = this.store.user(userId);
    if (u.lang && !u.blocked) return;
    this.store.update(userId, (x) => {
      x.lang ??= langOf(languageTag);
      x.blocked = undefined;
    });
  }

  /** The phone reports its time zone, so "every day at 9" means the person's nine o'clock. */
  setZone(userId: number, zone: string): void {
    const u = this.store.user(userId);
    if (zone.length > 60 || u.tz === zone || !isZone(zone)) return;
    this.store.update(userId, (x) => {
      x.tz = zone;
      for (const p of x.plans ?? []) p.nextAt = nextDue(p, zone, this.now());
    });
  }

  setLang(userId: number, lang: Lang): void {
    this.store.update(userId, (x) => (x.lang = lang));
  }

  // ---------- what the person does in the chat ----------

  /** `payload` comes from a link such as t.me/bot?start=practice. */
  async onStart(userId: number, payload = ''): Promise<Reply[]> {
    const u = this.store.user(userId);
    if (payload === 'practice' && !this.practising(u)) return [this.startPractice(u)];
    return [this.ready(u) ? this.menu(u) : this.welcome(u)];
  }

  async onText(userId: number, text: string): Promise<Reply[]> {
    const u = this.store.user(userId);
    const w = this.words(u);
    let intent = parseIntent(this.chain, text);
    if (intent.kind === 'unknown' && this.o.understand && this.ready(u)) {
      // The helper only names what was asked. The order still goes through the same limits and approval.
      intent = (await this.o.understand(text).catch(() => null)) ?? intent;
    }
    switch (intent.kind) {
      case 'menu':
        return this.onStart(userId);
      case 'help':
        return [this.help(u)];
      case 'tokens':
        return [this.list(u)];
      case 'practice':
        return [this.startPractice(u)];
      case 'language':
        return [this.changeLang(u, /한국어|한글|korean/i.test(text) ? 'ko' : /english|영어/i.test(text) ? 'en' : undefined)];
      default:
    }
    if (!this.ready(u)) return [this.welcome(u, w.noAccount)];
    const practice = this.practising(u);
    switch (intent.kind) {
      case 'buy':
        return [(await this.makeBuy(u, intent.token, Number(intent.spend), 'user', practice)).reply];
      case 'sell':
        return [(await this.makeSell(u, intent.token, intent.fraction, 'user', practice)).reply];
      case 'pick':
        if (intent.side === 'sell') return [intent.token ? await this.pickShare(u, intent.token) : await this.pickHolding(u)];
        return [intent.token ? await this.pickAmount(u, intent.token) : this.pickCoin(u, 'buy')];
      case 'alert':
        return [await this.setAlert(u, intent.token, intent)];
      case 'plan':
        return [this.setPlan(u, intent.token, Number(intent.spend), intent)];
      case 'balance':
        return [await this.balance(u)];
      case 'eye':
        return [await this.eye(u)];
      case 'deposit':
        return [this.deposit(u)];
      case 'withdraw':
        return [this.withdraw(u)];
      case 'rules':
        return [this.rules(u)];
      case 'alerts':
        return [this.alerts(u)];
      case 'plans':
        return [this.plans(u)];
      case 'unknown':
        return [this.unknown(u, intent.reason, intent.word)];
    }
  }

  /** A pressed button. The answer takes the place of the message the button was on. */
  async onButton(userId: number, data: string): Promise<Reply[]> {
    const reply = await this.press(this.store.user(userId), data);
    return [{ ...reply, edit: true }];
  }

  private async press(u: UserRecord, data: string): Promise<Reply> {
    const w = this.words(u);
    const [action, a, b, c, d] = data.split(':');
    switch (action) {
      case 'menu':
        return this.ready(u) ? this.menu(u) : this.welcome(u);
      case 'lang':
        return this.changeLang(u, a === 'ko' || a === 'en' ? a : undefined);
      case 'practice':
        return a === 'off' ? this.leavePractice(u) : a === 'top' ? this.addPretendMoney(u) : this.startPractice(u);
      case 'help':
        return this.help(u);
      case 'tokens':
        return this.list(u);
      default:
    }
    if (!this.ready(u)) return this.welcome(u, w.noAccount);
    const practice = this.practising(u);
    const token = this.token(b);
    switch (action) {
      case 'bal':
        return this.balance(u);
      case 'eye':
        return this.eye(u);
      case 'wait':
        return this.waitForCrowd(u);
      case 'dep':
        return this.deposit(u);
      case 'wd':
        return this.withdraw(u);
      case 'pick':
        if (a === 'buy' || a === 'alert' || a === 'plan') return this.pickCoin(u, a, b as Shelf | undefined);
        break;
      case 'buy':
        if (!a) return this.pickCoin(u, 'buy');
        if (a === 'c' && token) return this.pickAmount(u, token);
        if (a === 'a' && token && Number(c) > 0) return (await this.makeBuy(u, token, Number(c), 'user', practice)).reply;
        break;
      case 'sell':
        if (!a) return this.pickHolding(u);
        if (a === 'c' && token) return this.pickShare(u, token);
        if (a === 'f' && token && Number(c) > 0 && Number(c) <= 100) {
          // The bot's own alerts name the book they are about: it may be the real one while practising.
          const pretend = d === 'r' ? false : d === 'p' ? true : practice;
          if (pretend ? u.practice : this.hasAccount(u)) return (await this.makeSell(u, token, Number(c) / 100, d ? 'stop' : 'user', pretend)).reply;
        }
        break;
      case 'keep': {
        const kept = this.token(a);
        return kept ? { text: w.kept(this.coin(u, kept.symbol)) } : { text: w.oldButton };
      }
      case 'alerts':
        return this.alerts(u);
      case 'alert':
        if (a === 'c' && token) return this.pickAlertLine(u, token);
        if (a === 'p' && token && Number(c)) return this.setAlert(u, token, { pct: Math.abs(Number(c)), when: Number(c) > 0 ? 'above' : 'below' });
        if (a === 'del') {
          this.store.update(u.id, (x) => (x.alerts = x.alerts?.filter((q) => q.id !== b)));
          return this.alerts(u);
        }
        break;
      case 'plans':
        return this.plans(u);
      case 'plan':
        if (a === 'c' && token) return this.pickPlanAmount(u, token);
        if (a === 'a' && token && Number(c) > 0) return this.pickPlanEvery(u, token, Number(c));
        if (a === 'e' && token && Number(c) > 0 && (d === 'day' || d === 'week' || d === 'month')) return this.setPlan(u, token, Number(c), this.firstTime(u, d));
        if (a === 'go') return (await this.offerPlan(u, b)).reply;
        if (a === 'skip') return { text: w.planSkipped };
        if (a === 'del') {
          this.store.update(u.id, (x) => (x.plans = x.plans?.filter((q) => q.id !== b)));
          return c ? { text: w.planStopped } : this.plans(u);
        }
        break;
      case 'rules':
        return this.rules(u);
      case 'rule':
        return this.ruleChoices(u, a as keyof Rules);
      case 'set':
        return this.setRule(u, a as keyof Rules, b === 'off' ? null : Number(b)) ? { ...this.rules(u), text: w.ruleSet + this.rules(u).text } : { text: w.oldButton };
      case 'ok':
        return (await this.approvePractice(u.id, a)).reply;
      case 'no':
        return this.cancel(u, a);
      default:
    }
    return { text: w.oldButton, buttons: [[{ text: w.b.menu, data: 'menu' }]] };
  }

  // ---------- first contact, language, practice ----------

  private welcome(u: UserRecord, text?: string): Reply {
    const { b, start } = this.words(u);
    const create = this.mode === 'live' ? this.phone('?screen=create') : undefined;
    return {
      text: text ?? start(this.mode === 'practice'),
      buttons: [
        [{ text: b.tryIt, data: 'practice:on', style: 'primary' }],
        ...(create ? [[{ text: b.openReal, webApp: create }]] : []),
        [{ text: b.otherLang, data: 'lang' }],
      ],
    };
  }

  private changeLang(u: UserRecord, to?: Lang): Reply {
    this.setLang(u.id, to ?? (this.lang(u) === 'ko' ? 'en' : 'ko'));
    return this.ready(u) ? this.menu(u, this.words(u).languageSet) : this.welcome(u);
  }

  private startPractice(u: UserRecord): Reply {
    const fresh = this.store.update(u.id, (x) => {
      x.practising = true;
      x.practice ??= { ...newBook(this.now()), spent: { day: '', amount: 0 } };
    });
    const { b, practiceOn } = this.words(u);
    const list = this.pickCoin(fresh, 'buy');
    const leave = this.mode === 'live' && this.hasAccount(u) ? [{ text: b.practiceOff, data: 'practice:off' }] : [];
    return { text: practiceOn(fresh.practice!.cash), buttons: [...list.buttons!.slice(0, -1), [{ text: b.menu, data: 'menu' }, ...leave]] };
  }

  private leavePractice(u: UserRecord): Reply {
    const fresh = this.store.update(u.id, (x) => (x.practising = false));
    return this.hasAccount(fresh) ? this.menu(fresh, this.words(u).practiceOff) : this.welcome(fresh);
  }

  private addPretendMoney(u: UserRecord): Reply {
    if (!this.practising(u)) return this.startPractice(u);
    const fresh = this.store.update(u.id, (x) => Object.assign(x.practice!, topUp(x.practice!, this.now())));
    return this.menu(fresh, this.words(u).practiceToppedUp(fresh.practice!.cash));
  }

  private menu(u: UserRecord, first = ''): Reply {
    const { b, menu } = this.words(u);
    const practice = this.practising(u);
    const wallet = this.phone('');
    const real = this.mode === 'live' ? this.phone('?screen=create') : undefined;
    return {
      text: `${this.tag(u, practice)}${first ? `${first}\n\n` : ''}${menu}`,
      buttons: [
        ...(wallet ? [[{ text: b.wallet, webApp: wallet, style: 'primary' as const }]] : []),
        [{ text: b.buy, data: 'buy', style: 'success' }, { text: b.sell, data: 'sell', style: 'danger' }],
        [{ text: b.balance, data: 'bal' }, { text: b.eye, data: 'eye' }],
        [{ text: b.alerts, data: 'alerts' }, { text: b.plans, data: 'plans' }],
        [{ text: b.add, data: 'dep' }, { text: b.out, data: 'wd' }],
        [{ text: b.limits, data: 'rules' }, { text: b.help, data: 'help' }, { text: b.otherLang, data: 'lang' }],
        ...(practice && !this.hasAccount(u) ? (real ? [[{ text: b.openReal, webApp: real }]] : []) : [[practice ? { text: b.practiceOff, data: 'practice:off' } : { text: b.practiceOn, data: 'practice:on' }]]),
      ],
    };
  }

  private toMenu = (u: UserRecord): Button[] => [{ text: this.words(u).b.menu, data: 'menu' }];

  private help(u: UserRecord): Reply {
    return { text: this.words(u).help, buttons: [this.toMenu(u)] };
  }

  private unknown(u: UserRecord, reason: string, word?: string): Reply {
    const w = this.words(u);
    const list = [{ text: w.b.tradeList, data: 'tokens' }];
    switch (reason) {
      case 'no-token':
        return { text: w.noToken(word), buttons: [list] };
      case 'not-tradable':
        return { text: w.notTradable(word ?? ''), buttons: [list] };
      case 'cash-token':
        return { text: w.cashToken, buttons: [list] };
      case 'no-amount':
        return { text: w.noAmount };
      default:
        return { text: w.unclear, buttons: [this.toMenu(u)] };
    }
  }

  // ---------- choosing without typing ----------

  private list(u: UserRecord): Reply {
    const { b, list } = this.words(u);
    const shelf = (s: Shelf) => shelfOf(this.chain, s, this.lang(u)).map((c) => `${c.emoji} ${coinLabel(c).replace(/&/g, '&amp;')}`).join('  ');
    return { text: list(shelf('meme'), shelf('stock'), shelf('coin')), buttons: this.ready(u) ? [[{ text: b.buy, data: 'buy', style: 'success' }, { text: b.menu, data: 'menu' }]] : [this.toMenu(u)] };
  }

  private pickCoin(u: UserRecord, purpose: Purpose, shelf?: Shelf): Reply {
    const w = this.words(u);
    const inShelf = shelf === 'meme' || shelf === 'stock' || shelf === 'coin';
    const coins = inShelf ? shelfOf(this.chain, shelf, this.lang(u)) : POPULAR.filter((s) => this.token(s)).map((s) => this.coin(u, s));
    const shelves: Array<[Shelf, string]> = [['meme', w.b.memes], ['stock', w.b.stocks], ['coin', w.b.coins]];
    const title = { buy: w.pickCoin, alert: w.pickAlertCoin, plan: w.pickPlanCoin }[purpose];
    return {
      text: this.tag(u, this.practising(u)) + title,
      buttons: [
        ...rowsOf(coins.map((c) => ({ text: `${c.emoji} ${coinLabel(c)}`, data: `${purpose}:c:${c.symbol}` })), 2),
        shelves.map(([s, text]) => ({ text: s === shelf ? `• ${text}` : text, data: `pick:${purpose}:${s}` })),
        [inShelf ? { text: w.b.back, data: `pick:${purpose}` } : { text: w.b.menu, data: purpose === 'buy' ? 'menu' : `${purpose}s` }],
      ],
    };
  }

  /** The most a buy may spend right now: what is there, and what the limits still allow. */
  private room(u: UserRecord, practice: boolean): number {
    const { maxPerTrade, maxPerDay } = u.rules;
    const m = this.money(u, practice);
    return Math.min(m.cash, maxPerTrade ?? Infinity, maxPerDay === null ? Infinity : maxPerDay - this.spentToday(u, m));
  }

  private async pickAmount(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = this.words(u);
    const practice = this.practising(u);
    const room = this.room(u, practice);
    const fits = (list: number[]) => list.filter((n) => n <= room);
    const amounts = fits(COMMON_AMOUNTS).length ? fits(COMMON_AMOUNTS) : fits([1, 2, 3]);
    return {
      text: this.tag(u, practice) + w.pickAmount(this.coin(u, token.symbol), await this.priceOf(token.symbol), this.money(u, practice).cash),
      buttons: [
        amounts.length ? amounts.map((n) => ({ text: `${n} ${CASH_SYMBOL}`, data: `buy:a:${token.symbol}:${n}` })) : [practice ? { text: w.b.topUp, data: 'practice:top' } : { text: w.b.add, data: 'dep' }],
        [{ text: w.b.back, data: 'pick:buy' }, { text: w.b.alertMe, data: `alert:c:${token.symbol}` }],
      ],
    };
  }

  private async pickHolding(u: UserRecord): Promise<Reply> {
    const w = this.words(u);
    const practice = this.practising(u);
    const { positions } = this.money(u, practice);
    if (positions.length === 0) return { text: this.tag(u, practice) + w.nothingToSell, buttons: [[{ text: w.b.buy, data: 'buy', style: 'success' }, { text: w.b.menu, data: 'menu' }]] };
    const prices = await this.prices.prices(positions.map((p) => p.symbol)).catch(() => ({}) as Record<string, number>);
    const value = (p: { symbol: string; amount: number }) => (prices[p.symbol] ?? 0) * p.amount;
    const rows = [...positions].sort((x, y) => value(y) - value(x)).map((p) => {
      const c = this.coin(u, p.symbol);
      return [{ text: `${c.emoji} ${coinLabel(c)}  ${prices[p.symbol] === undefined ? amount(p.amount) : `${cash(value(p))} ${CASH_SYMBOL}`}`, data: `sell:c:${p.symbol}` }];
    });
    return { text: this.tag(u, practice) + w.pickSell, buttons: [...rows, this.toMenu(u)] };
  }

  private async pickShare(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = this.words(u);
    const practice = this.practising(u);
    const c = this.coin(u, token.symbol);
    const held = this.money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held) return { text: this.tag(u, practice) + w.notHeld(c), buttons: [[{ text: w.b.balance, data: 'bal' }, { text: w.b.menu, data: 'menu' }]] };
    const px = await this.priceOf(token.symbol);
    return {
      text: this.tag(u, practice) + w.pickShare(c, held.amount, px === undefined ? undefined : held.amount * px),
      buttons: [
        [25, 50].map((n) => ({ text: `${n}%`, data: `sell:f:${token.symbol}:${n}` })).concat({ text: w.b.all, data: `sell:f:${token.symbol}:100` }),
        [{ text: w.b.back, data: 'sell' }],
      ],
    };
  }

  // ---------- orders ----------

  private spentToday(u: UserRecord, m: Money): number {
    return m.spent.day === dayIn(this.zone(u), this.now()) ? m.spent.amount : 0;
  }

  /** Adds a buy to (or takes it back from) what was spent today. Sells do not count. */
  private countBuy(u: UserRecord, m: Money, spend: number): void {
    m.spent = { day: dayIn(this.zone(u), this.now()), amount: Math.max(0, this.spentToday(u, m) + spend) };
  }

  /** Checks the limits and prices a buy. Without `order`, the reply says why there is none. */
  private async makeBuy(u: UserRecord, token: TokenInfo, spend: number, reason: Order['reason'], practice: boolean): Promise<Offer> {
    const w = this.words(u);
    const c = this.coin(u, token.symbol);
    const tag = this.tag(u, practice);
    if (!(spend > 0)) return { reply: { text: w.noAmount } };
    const m = this.money(u, practice);
    const spent = this.spentToday(u, m);
    const check = checkBuy(u.rules, spend, spent, m.cash);
    if (!check.ok) {
      const limits = [{ text: w.b.limits, data: 'rules' }];
      if (check.rule === 'balance') return { reply: { text: tag + w.refusedMoney(check.limit, spend), buttons: [[practice ? { text: w.b.topUp, data: 'practice:top' } : { text: w.b.add, data: 'dep' }]] } };
      return { reply: { text: tag + (check.rule === 'maxPerTrade' ? w.refusedTrade(check.limit, spend) : w.refusedDay(check.limit, spent, check.wanted)), buttons: [limits] } };
    }
    const px = await this.priceOf(token.symbol);
    if (px === undefined) return { reply: { text: tag + w.noPrice(c) } };
    const expected = practice ? practiceQuote('buy', spend, px) : spend / px;
    const order = this.newOrder(u.id, 'buy', token.symbol, spend, expected, reason, practice);
    return { order, reply: this.orderCard(u, order, w.buyCard(c, spend, expected, px, Boolean(this.miniAppUrl))) };
  }

  private async makeSell(u: UserRecord, token: TokenInfo, fraction: number, reason: Order['reason'], practice: boolean): Promise<Offer> {
    const w = this.words(u);
    const c = this.coin(u, token.symbol);
    const tag = this.tag(u, practice);
    const held = this.money(u, practice).positions.find((p) => p.symbol === token.symbol);
    if (!held || held.amount <= 0) return { reply: { text: tag + w.notHeld(c) } };
    const px = await this.priceOf(token.symbol);
    if (px === undefined) return { reply: { text: tag + w.noPrice(c) } };
    const units = held.amount * fraction;
    const expected = practice ? practiceQuote('sell', units, px) : units * px;
    const cost = held.cost * fraction;
    const order = this.newOrder(u.id, 'sell', token.symbol, units, expected, reason, practice);
    return { order, reply: this.orderCard(u, order, w.sellCard(c, units, fraction, expected, cost > 0 ? (expected / cost - 1) * 100 : undefined, Boolean(this.miniAppUrl))) };
  }

  private newOrder(userId: number, side: Order['side'], symbol: string, sellAmount: number, expected: number, reason: Order['reason'], practice: boolean): Order {
    const now = this.now();
    const order: Order = { id: newOrderId(), userId, side, symbol, sellAmount: String(sellAmount), expected: String(expected), status: 'pending', reason, createdAt: now, expiresAt: now + ORDER_LIFETIME_MS, ...(practice ? { practice } : {}) };
    this.store.putOrder(order);
    return order;
  }

  /** Approval happens on the phone screen that holds the signing key. In practice that screen is the same. */
  private orderCard(u: UserRecord, order: Order, text: string): Reply {
    const { b } = this.words(u);
    const webApp = this.phone(`?order=${order.id}`);
    return {
      text: this.tag(u, order.practice === true) + text,
      card: order.id,
      buttons: [[webApp ? { text: b.approveOnPhone, webApp, style: 'success' } : { text: b.approve, data: `ok:${order.id}`, style: 'success' }], [{ text: b.cancel, data: `no:${order.id}` }]],
    };
  }

  /** The order, if it can still be approved or cancelled; otherwise what to say. */
  private pendingOrder(u: UserRecord, orderId: string | undefined): Order | Reply {
    const w = this.words(u);
    const order = orderId ? this.store.order(orderId) : undefined;
    if (!order || order.userId !== u.id) return { text: w.orderGone };
    if (order.status !== 'pending') return { text: w.orderClosed };
    if (this.now() > order.expiresAt) {
      this.store.updateOrder(order.id, (o) => (o.status = 'expired'));
      const again = order.side === 'buy' ? `buy:a:${order.symbol}:${order.sellAmount}` : `sell:c:${order.symbol}`;
      return { text: w.orderExpired, buttons: [[{ text: w.b.again, data: again }]] };
    }
    return order;
  }

  /** Fills a practice order at the price of this moment. A real one is signed on the phone, never here. */
  async approvePractice(userId: number, orderId: string | undefined): Promise<{ ok: boolean; received?: number; reply: Reply }> {
    const u = this.store.user(userId);
    const w = this.words(u);
    const order = this.pendingOrder(u, orderId);
    if ('text' in order) return { ok: false, reply: order };
    if (!order.practice || !u.practice) return { ok: false, reply: { text: w.approveOnPhone } };
    const px = await this.priceOf(order.symbol);
    if (px === undefined) return { ok: false, reply: { text: w.noPrice(this.coin(u, order.symbol)) } };
    const given = Number(order.sellAmount);
    try {
      if (order.side === 'buy' && !checkBuy(u.rules, given, this.spentToday(u, u.practice), u.practice.cash).ok) throw new Error('changed');
      const { book, received } = practiceTrade(u.practice, order.side, order.symbol, given, px, this.now());
      const first = !lastTrade(u.practice.trail ?? []);
      this.store.updateOrder(order.id, (o) => (o.status = 'filled'));
      this.store.count('practiceTrades');
      this.store.update(u.id, (x) => {
        x.practice = book;
        if (order.side === 'buy') this.countBuy(x, x.practice, given);
      });
      return { ok: true, received, reply: this.done(u, order.side, order.symbol, given, received, { practice: true, first }) };
    } catch {
      this.store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
      return { ok: false, reply: { text: this.tag(u, true) + w.orderChanged } };
    }
  }

  private cancel(u: UserRecord, orderId: string | undefined): Reply {
    const order = this.pendingOrder(u, orderId);
    if ('text' in order) return order;
    this.store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
    return { text: this.tag(u, order.practice === true) + this.words(u).cancelled, buttons: [this.toMenu(u)] };
  }

  /**
   * "You bought …", followed by the same trade as everybody else sees it.
   * `onChain`: the bot itself saw the trade in the account, so the balance already includes it.
   */
  private done(u: UserRecord, side: 'buy' | 'sell', symbol: string, given: number, received: number, o: { practice?: boolean; first?: boolean; hash?: string; onChain?: boolean }): Reply {
    const w = this.words(u);
    const c = this.coin(u, symbol);
    const coins = `${amount(side === 'buy' ? received : given)} ${c.short}`;
    const money = `${cash(side === 'buy' ? given : received)} ${CASH_SYMBOL}`;
    const line = side === 'buy' ? { paid: money, got: coins } : { paid: coins, got: money };
    return {
      text:
        this.tag(u, o.practice === true) +
        (side === 'buy' ? w.bought(c, received, given) : w.sold(c, given, received)) +
        (o.practice ? w.cashLeft(u.practice!.cash) : o.onChain ? '' : w.soonInBalance) +
        w.record(line, o.practice === true, o.first === true),
      buttons: [
        [{ text: w.b.seeEye, data: 'eye' }],
        ...(o.hash ? [[{ text: w.b.publicRecord, url: `https://bscscan.com/tx/${o.hash}` }]] : []),
        [{ text: w.b.menu, data: 'menu' }],
      ],
    };
  }

  // ---------- what the phone reports ----------

  /** Called when the phone made the keys. The server receives the address and see-only keys, never the signing key. */
  onAccountCreated(userId: number, account: { payAddress: string; depositAddress: string; viewKeys: ViewKeys }): Reply[] {
    const u = this.store.update(userId, (x) => {
      x.account = {
        payAddress: account.payAddress,
        depositAddress: account.depositAddress,
        sealedViewKeys: this.sealer.seal(JSON.stringify(account.viewKeys)),
        createdAt: this.now(),
      };
      // A different account starts with an empty picture; the chain fills it in.
      x.cash = 0;
      x.positions = [];
      x.trail = undefined;
      x.syncedAt = undefined;
      x.waitingTold = undefined;
      x.movedAt = undefined;
      x.waitForCrowd = undefined;
      x.practising = false;
    });
    const w = this.words(u);
    const screen = (name: string, text: string, style?: Button['style']): Button[][] => {
      const webApp = this.phone(`?screen=${name}`);
      return webApp ? [[{ text, webApp, style }]] : [];
    };
    return [{ text: w.accountOpen, buttons: [...screen('backup', w.b.words, 'primary'), [{ text: w.b.add, data: 'dep' }, { text: w.b.menu, data: 'menu' }]] }];
  }

  /**
   * Called the moment AnomaPay takes an order the phone signed. AnomaPay then needs about a
   * minute to make the proof and put the trade on the chain. The phone is not needed for that:
   * the person may close the screen, and the bot reports the outcome when it sees it.
   */
  onOrderSent(userId: number, orderId: string): Reply[] {
    const order = this.store.order(orderId);
    if (!order || order.userId !== userId || order.status !== 'pending' || order.practice) return [];
    const u = this.store.user(userId);
    const held = u.positions.find((p) => p.symbol === order.symbol)?.amount ?? 0;
    this.store.updateOrder(orderId, (o) => {
      o.status = 'sent';
      o.sentAt = this.now();
      o.before = held;
    });
    this.store.update(userId, (x) => {
      x.movedAt = this.now();
      // It is on its way, so a buy counts against today's limit at once.
      if (order.side === 'buy') this.countBuy(x, x, Number(order.sellAmount));
    });
    return [{ text: this.words(u).sent(this.coin(u, order.symbol), order.side), replaces: orderId }];
  }

  /** Called when the phone finished (or failed) a real order. */
  onOrderResult(userId: number, orderId: string, result: { ok: true; received: number; txHash?: string } | { ok: false; error: string; pending?: boolean }): Reply[] {
    const order = this.store.order(orderId);
    if (!order || order.userId !== userId || order.practice) return [];
    const u = this.store.user(userId);
    const w = this.words(u);
    const c = this.coin(u, order.symbol);
    if (order.status === 'filled' && !order.txHash && result.ok && result.txHash && TX_HASH.test(result.txHash)) {
      // The bot saw this order on the chain before the phone reported it. Only the link is new.
      this.store.updateOrder(orderId, (o) => (o.txHash = result.txHash));
      this.store.update(userId, (x) => this.noteHash(x, order.symbol, order.side, result.txHash!));
      return [{ text: w.linkLater, buttons: [[{ text: w.b.publicRecord, url: `https://bscscan.com/tx/${result.txHash}` }]] }];
    }
    if (order.status !== 'pending' && order.status !== 'sent') return [];
    const counted = order.status === 'sent';
    const spend = order.side === 'buy' ? Number(order.sellAmount) : 0;
    if (!result.ok && result.pending) {
      // AnomaPay took the request, but the phone could not learn how it ended. It may still go
      // through, so this is not called a failure, and the person is told not to order again yet.
      const held = u.positions.find((p) => p.symbol === order.symbol)?.amount ?? 0;
      this.store.updateOrder(orderId, (o) => {
        o.status = 'unknown';
        o.sentAt ??= this.now();
        o.before ??= held;
      });
      this.store.update(userId, (x) => {
        x.movedAt = this.now();
        // It may well have gone through, so a buy counts against today's limit (once).
        if (!counted) this.countBuy(x, x, spend);
      });
      return [{ text: w.unknownOutcome(c) }];
    }
    if (!result.ok) {
      this.store.updateOrder(orderId, (o) => (o.status = 'failed'));
      // AnomaPay itself said it failed: nothing was spent, so it no longer counts against the limit.
      if (counted) this.store.update(userId, (x) => this.countBuy(x, x, -spend));
      return [{ text: w.failed(result.error) }];
    }
    return [this.fill(u, order, result.received, result.txHash)];
  }

  /**
   * Books a finished real order. `received` is what came back: coins for a buy, cash for a sell.
   * The balance itself is not taken from the phone's word: it changes when the chain shows it.
   */
  private fill(u: UserRecord, order: Order, received: number, txHash?: string, onChain = false): Reply {
    const given = Number(order.sellAmount);
    // A sent or unknown order was already counted against today's limit when it was sent.
    const counted = order.status === 'sent' || order.status === 'unknown';
    const hash = txHash && TX_HASH.test(txHash) ? txHash : undefined;
    const first = !lastTrade(u.trail ?? []);
    const at = this.now();
    this.store.count('trades');
    this.store.updateOrder(order.id, (o) => {
      o.status = 'filled';
      if (hash) o.txHash = hash;
    });
    this.store.update(u.id, (x) => {
      x.movedAt = at;
      if (!counted && order.side === 'buy') this.countBuy(x, x, given);
      const [gave, got] = order.side === 'buy' ? [CASH_SYMBOL, order.symbol] : [order.symbol, CASH_SYMBOL];
      x.trail = remember(x.trail, { kind: 'trade', at, paid: { symbol: gave, amount: given }, got: { symbol: got, amount: received }, hash });
    });
    return this.done(u, order.side, order.symbol, given, received, { first, hash, onChain });
  }

  /** The newest trade of this coin that has no transaction yet gets one. */
  private noteHash(x: UserRecord, symbol: string, side: 'buy' | 'sell', hash: string): boolean {
    const step = [...(x.trail ?? [])].reverse().find((s) => s.kind === 'trade' && !s.hash && (side === 'buy' ? s.got : s.paid)?.symbol === symbol && this.now() - s.at < SAME_TRADE_MS);
    if (step) step.hash = hash;
    return Boolean(step);
  }

  /**
   * The phone says it has just traded or sent money out by itself, without an order from the chat.
   * Cash that shows up in the next few minutes is then proceeds or change, not a deposit.
   */
  onPhoneMoved(userId: number, did: { out?: Leg; trade?: { paid: Leg; got: Leg; hash?: string } } = {}): void {
    if (!this.hasAccount(this.store.user(userId))) return;
    const at = this.now();
    this.store.update(userId, (x) => {
      x.movedAt = at;
      if (did.out) x.trail = remember(x.trail, { kind: 'out', at, paid: did.out });
      if (did.trade) {
        const { paid, got } = did.trade;
        const hash = did.trade.hash && TX_HASH.test(did.trade.hash) ? did.trade.hash : undefined;
        const side = paid.symbol === CASH_SYMBOL ? 'buy' : 'sell';
        // The chain may have shown it to the bot already; then only the transaction is new.
        const known = [...(x.trail ?? [])].reverse().find((s) => s.kind === 'trade' && s.seen && !s.hash && s.paid?.symbol === paid.symbol && s.got?.symbol === got.symbol && at - s.at < SAME_TRADE_MS);
        if (known) known.hash = hash;
        else {
          this.store.count('trades');
          x.trail = remember(x.trail, { kind: 'trade', at, paid, got, hash });
          if (side === 'buy') this.countBuy(x, x, paid.amount);
        }
      }
    });
  }

  // ---------- practice on the phone screens ----------

  /** A practice trade made on the phone's own trade screen. */
  async practiceTrade(userId: number, side: 'buy' | 'sell', symbol: string, units: number): Promise<{ received: number } | { error: 'not-practising' | 'no-price' | 'not-enough' }> {
    const u = this.store.user(userId);
    if (!u.practice || !this.practising(u) || !this.token(symbol)) return { error: 'not-practising' };
    const px = await this.priceOf(symbol);
    if (px === undefined) return { error: 'no-price' };
    try {
      const { book, received } = practiceTrade(u.practice, side, symbol, units, px, this.now());
      this.store.count('practiceTrades');
      this.store.update(userId, (x) => {
        x.practice = book;
        if (side === 'buy') this.countBuy(x, x.practice, units);
      });
      return { received };
    } catch {
      return { error: 'not-enough' };
    }
  }

  practiceSend(userId: number, symbol: string, units: number, open: boolean, fee = 0): boolean {
    const u = this.store.user(userId);
    if (!u.practice || !this.practising(u)) return false;
    try {
      const book = practiceSend(u.practice, symbol, units, open, this.now(), fee);
      this.store.update(userId, (x) => (x.practice = book));
      return true;
    } catch {
      return false;
    }
  }

  /** The phone turns practice on or off, or asks for more pretend money. */
  practice(userId: number, what: 'on' | 'off' | 'top'): void {
    const u = this.store.user(userId);
    if (what === 'off') this.leavePractice(u);
    else if (what === 'top') this.addPretendMoney(u);
    else this.startPractice(u);
  }

  /** A button under one of the bot's own messages opened the phone: make the order it stands for, at the price of now. */
  async offer(userId: number, ask: Ask): Promise<Offer> {
    const u = this.store.user(userId);
    const w = this.words(u);
    const practice = ask.practice === true;
    if (practice ? !u.practice : !this.hasAccount(u)) return { reply: { text: w.noAccount } };
    if (ask.plan) return this.offerPlan(u, ask.plan);
    const token = this.token(ask.sell);
    const share = ask.share ?? 100;
    if (!token || !(share > 0 && share <= 100)) return { reply: { text: w.oldButton } };
    return this.makeSell(u, token, share / 100, 'stop', practice);
  }

  // ---------- what the chain shows (read with the see-only keys) ----------

  /**
   * Compares what the chain shows now with what the account held when each awaited order was
   * sent. This is how the person hears "bought" even if the phone screen was closed right after
   * signing. The amounts in the message are the chain's, not the phone's.
   */
  private settleAwaited(u: UserRecord, seen: Record<string, number>): Reply[] {
    const out: Reply[] = [];
    for (const order of this.store.awaited(u.id)) {
      const before = order.before ?? 0;
      const now = seen[order.symbol] ?? 0;
      const moved = order.side === 'buy' ? now - before : before - now;
      const least = (order.side === 'buy' ? Number(order.expected) : Number(order.sellAmount)) * 0.5;
      if (moved > 0 && moved >= least) {
        const received = order.side === 'buy' ? moved : Math.max(0, (seen[CASH_SYMBOL] ?? 0) - u.cash);
        out.push(this.fill(u, order, received, undefined, true));
      } else if (order.status === 'sent' && this.now() - (order.sentAt ?? 0) > SENT_ORDER_PATIENCE_MS) {
        this.store.updateOrder(order.id, (o) => (o.status = 'failed'));
        if (order.side === 'buy') this.store.update(u.id, (x) => this.countBuy(x, x, -Number(order.sellAmount)));
        out.push({ text: this.words(u).vanished(this.coin(u, order.symbol)) });
      }
    }
    return out;
  }

  /**
   * Finds a trade in the difference between two pictures: exactly one holding changed and cash
   * moved the other way. If the phone or an order already told of it, it is only confirmed.
   * Otherwise it was made on the phone and the screen was closed: tell the person it is done.
   */
  private async trace(u: UserRecord, seen: Record<string, number>): Promise<Reply[]> {
    const before = (s: string) => u.positions.find((p) => p.symbol === s)?.amount ?? 0;
    const symbols = new Set([...u.positions.map((p) => p.symbol), ...Object.keys(seen)].filter((s) => s !== CASH_SYMBOL));
    const changed = [...symbols].filter((s) => Math.abs((seen[s] ?? 0) - before(s)) > Math.max(seen[s] ?? 0, before(s)) * 1e-9);
    const cashDelta = (seen[CASH_SYMBOL] ?? 0) - u.cash;
    if (changed.length !== 1) return [];
    const [symbol] = changed;
    const delta = (seen[symbol] ?? 0) - before(symbol);
    if (delta * cashDelta >= 0 || this.store.awaited(u.id).some((o) => o.symbol === symbol)) return [];
    const [paid, got]: [Leg, Leg] = delta > 0 ? [{ symbol: CASH_SYMBOL, amount: -cashDelta }, { symbol, amount: delta }] : [{ symbol, amount: -delta }, { symbol: CASH_SYMBOL, amount: cashDelta }];
    const known = [...(u.trail ?? [])].reverse().find((s) => s.kind === 'trade' && !s.seen && s.paid?.symbol === paid.symbol && s.got?.symbol === got.symbol && this.now() - s.at < SAME_TRADE_MS);
    if (known) {
      this.store.update(u.id, () => (known.seen = true));
      return [];
    }
    // A gift and a payment in the same minute could look like a trade. The market price tells them apart.
    const px = await this.priceOf(symbol);
    const worth = px === undefined ? undefined : (Math.abs(delta) * px) / Math.abs(cashDelta);
    if (worth === undefined || worth > 2 || worth < 0.5) return [];
    const first = !lastTrade(u.trail ?? []);
    this.store.count('trades');
    this.store.update(u.id, (x) => {
      x.trail = remember(x.trail, { kind: 'trade', at: this.now(), paid, got, seen: true });
      if (delta > 0) this.countBuy(x, x, paid.amount);
    });
    return [this.done(u, delta > 0 ? 'buy' : 'sell', symbol, paid.amount, got.amount, { first, onChain: true })];
  }

  /**
   * Called with the hidden account's balances as just read from the chain. The chain's amounts
   * replace whatever the bot believed, so a phone cannot make the bot show a balance that is not
   * there. Returns what there is to tell.
   */
  async onBalances(userId: number, seen: Record<string, number>): Promise<Reply[]> {
    const u = this.store.user(userId);
    if (!this.hasAccount(u)) return [];
    // Orders on their way are checked first, against the balance as it was before this reading.
    const news = this.settleAwaited(u, seen);
    news.push(...(await this.trace(u, seen)));
    const grew = Object.keys(seen).filter((s) => s !== CASH_SYMBOL && (seen[s] ?? 0) > (u.positions.find((p) => p.symbol === s)?.amount ?? 0));
    const prices = grew.length ? await this.prices.prices(grew).catch(() => ({}) as Record<string, number>) : {};
    const next = reconcile({ cash: u.cash, positions: u.positions }, seen, CASH_SYMBOL, (s) => prices[s]);
    const at = this.now();
    const arrived = next.cashIn > 0 && !(u.movedAt !== undefined && at - u.movedAt < QUIET_AFTER_MOVE_MS);
    const first = !(u.trail ?? []).some((s) => s.kind === 'in');
    this.store.update(userId, (x) => {
      x.cash = next.cash;
      x.positions = next.positions;
      x.syncedAt = at;
      if (arrived) x.trail = remember(x.trail, { kind: 'in', at, got: { symbol: CASH_SYMBOL, amount: next.cashIn }, seen: true });
    });
    if (!arrived) return news;
    const w = this.words(u);
    return [...news, { text: w.arrived(next.cashIn, next.cash, first), buttons: [[{ text: w.b.buy, data: 'buy', style: 'success' }], [{ text: w.b.waitCrowd, data: 'wait' }]] }];
  }

  /** Called with the amount of cash sitting in the ordinary deposit address. Speaks once per arrival. */
  onDepositWaiting(userId: number, waiting: number): Reply[] {
    const u = this.store.user(userId);
    if (!this.hasAccount(u)) return [];
    const told = waiting.toFixed(4);
    if (u.waitingTold === told) return [];
    this.store.update(userId, (x) => (x.waitingTold = told));
    if (waiting < 0.01) return [];
    const w = this.words(u);
    const webApp = this.phone('?screen=deposit');
    return [{ text: w.waiting(waiting), buttons: webApp ? [[{ text: w.b.moveIn, webApp, style: 'success' }]] : undefined }];
  }

  // ---------- what the bot does on its own: watch and speak first ----------

  /** Run on a timer. Returns what to say to whom. It never trades. */
  async tick(): Promise<Array<{ userId: number; reply: Reply }>> {
    const out: Array<{ userId: number; reply: Reply }> = [];
    const now = this.now();
    const people = this.store.users().filter((u) => !u.blocked && this.ready(u));
    const due = (u: UserRecord) => (u.plans ?? []).filter((p) => p.nextAt <= now);
    // The real account is watched even while the person is practising.
    const books = (u: UserRecord) => [...(this.hasAccount(u) ? [false] : []), ...(this.practising(u) ? [true] : [])];
    // One price request for everybody together.
    const wanted = new Set(people.flatMap((u) => [...books(u).flatMap((b) => this.money(u, b).positions.map((p) => p.symbol)), ...(u.alerts ?? []).map((a) => a.symbol), ...due(u).map((p) => p.symbol)]));
    const prices = wanted.size ? await this.prices.prices([...wanted]).catch(() => ({}) as Record<string, number>) : {};
    for (const u of people) {
      const say = (reply: Reply) => out.push({ userId: u.id, reply });
      for (const practice of books(u)) {
        for (const hit of lineHits(u.rules, this.money(u, practice).positions, (s) => prices[s])) {
          this.store.update(u.id, (x) => {
            const p = this.money(x, practice).positions.find((q) => q.symbol === hit.symbol);
            if (p) p[hit.line === 'stop' ? 'alerted' : 'cheered'] = true;
          });
          say(this.lineAlert(u, hit, practice));
        }
      }
      for (const { alert, price } of alertsReached(u.alerts ?? [], (s) => prices[s])) {
        this.store.update(u.id, (x) => (x.alerts = x.alerts?.filter((a) => a.id !== alert.id)));
        say(this.priceReached(u, alert, price));
      }
      for (const plan of due(u)) {
        const late = now - plan.nextAt > PLAN_TOO_LATE_MS;
        this.store.update(u.id, () => (plan.nextAt = nextDue(plan, this.zone(u), now)));
        if (!late && (plan.practice ? this.practising(u) : this.hasAccount(u))) say(this.planDue(u, plan, prices[plan.symbol]));
      }
      const better = await this.betterMoment(u);
      if (better) say(better);
    }
    return out;
  }

  private lineAlert(u: UserRecord, hit: LineHit, practice: boolean): Reply {
    const w = this.words(u);
    const c = this.coin(u, hit.symbol);
    const line = hit.line === 'stop' ? u.rules.stopLossPct! : u.rules.takeProfitPct!;
    const sell = (text: string, share: number, style?: Button['style']): Button => {
      const webApp = this.phone(`?sell=${encodeURIComponent(hit.symbol)}&share=${share}${practice ? '&practice=1' : ''}`);
      return webApp ? { text, webApp, style } : { text, data: `sell:f:${hit.symbol}:${share}:${practice ? 'p' : 'r'}`, style };
    };
    return {
      text: this.tag(u, practice) + (hit.line === 'stop' ? w.stop : w.profit)(c, hit.changePct, hit.cost, hit.value, line),
      buttons: [[sell(w.b.sellAll, 100, 'danger'), sell(w.b.sellHalf, 50)], [{ text: w.b.keep, data: `keep:${hit.symbol}` }]],
    };
  }

  // ---------- price alerts ----------

  private alerts(u: UserRecord): Reply {
    const w = this.words(u);
    const list = u.alerts ?? [];
    return {
      text: w.alerts(list.map((a, i) => `${i + 1}. ${w.alertLine(this.coin(u, a.symbol), a.when, a.price)}`)),
      buttons: [...rowsOf(list.map((a, i) => ({ text: `✕ ${i + 1}`, data: `alert:del:${a.id}` })), 5), [{ text: w.b.newAlert, data: 'pick:alert' }], this.toMenu(u)],
    };
  }

  private async pickAlertLine(u: UserRecord, token: TokenInfo): Promise<Reply> {
    const w = this.words(u);
    const px = await this.priceOf(token.symbol);
    const c = this.coin(u, token.symbol);
    if (px === undefined) return { text: w.noPrice(c), buttons: [this.toMenu(u)] };
    const chip = (n: number): Button => ({ text: `${n > 0 ? '+' : '−'}${Math.abs(n)}%`, data: `alert:p:${token.symbol}:${n}` });
    return { text: w.pickAlertLine(c, px), buttons: [[-20, -10, -5].map(chip), [5, 10, 20].map(chip), [{ text: w.b.back, data: 'pick:alert' }]] };
  }

  private async setAlert(u: UserRecord, token: TokenInfo, ask: { price?: number; pct?: number; when?: 'above' | 'below' }): Promise<Reply> {
    const w = this.words(u);
    const c = this.coin(u, token.symbol);
    if ((u.alerts ?? []).length >= MAX_ALERTS) return { text: w.tooManyAlerts, buttons: [[{ text: w.b.alerts, data: 'alerts' }]] };
    const px = await this.priceOf(token.symbol);
    if (px === undefined) return { text: w.noPrice(c) };
    const target = ask.price ?? px * (1 + ((ask.when === 'below' ? -1 : 1) * ask.pct!) / 100);
    const when = ask.when ?? (target >= px ? 'above' : 'below');
    if (when === 'above' ? px >= target : px <= target) return { text: w.alertPassed(c, px) };
    const alert: PriceAlert = { id: newShortId(), symbol: token.symbol, when, price: target, from: px, setAt: this.now() };
    this.store.update(u.id, (x) => (x.alerts = [...(x.alerts ?? []), alert]));
    return { text: w.alertSet(w.alertLine(c, when, target), px, (target / px - 1) * 100), buttons: [[{ text: w.b.alerts, data: 'alerts' }, { text: w.b.menu, data: 'menu' }]] };
  }

  private priceReached(u: UserRecord, alert: PriceAlert, now: number): Reply {
    const w = this.words(u);
    const held = [u, u.practice].some((m) => m?.positions.some((p) => p.symbol === alert.symbol));
    return {
      text: w.alertHit(this.coin(u, alert.symbol), alert.price, now, (now / alert.from - 1) * 100),
      buttons: [[{ text: w.b.buy, data: `buy:c:${alert.symbol}`, style: 'success' }, ...(held ? [{ text: w.b.sell, data: `sell:c:${alert.symbol}`, style: 'danger' as const }] : [])]],
    };
  }

  // ---------- scheduled buys ----------

  private plans(u: UserRecord): Reply {
    const w = this.words(u);
    const list = u.plans ?? [];
    return {
      text: w.plans(list.map((p, i) => `${i + 1}. ${w.planLine(this.coin(u, p.symbol), p.amount, w.when(p))}${p.practice ? ' 🧪' : ''}`)),
      buttons: [...rowsOf(list.map((p, i) => ({ text: `✕ ${i + 1}`, data: `plan:del:${p.id}` })), 5), [{ text: w.b.newPlan, data: 'pick:plan' }], this.toMenu(u)],
    };
  }

  private pickPlanAmount(u: UserRecord, token: TokenInfo): Reply {
    const w = this.words(u);
    const amounts = COMMON_AMOUNTS.filter((n) => n <= (u.rules.maxPerTrade ?? Infinity));
    return { text: w.pickPlanAmount(this.coin(u, token.symbol)), buttons: [amounts.map((n) => ({ text: `${n} ${CASH_SYMBOL}`, data: `plan:a:${token.symbol}:${n}` })), [{ text: w.b.back, data: 'pick:plan' }]] };
  }

  /** The three choices all start at nine in the morning; weekly and monthly ones on today's day. */
  private firstTime(u: UserRecord, every: Every): PlanTime {
    const today = new Date(`${dayIn(this.zone(u), this.now())}T00:00:00Z`);
    return { every, hour: 9, minute: 0, ...(every === 'week' ? { weekday: today.getUTCDay() } : every === 'month' ? { monthday: Math.min(28, today.getUTCDate()) } : {}) };
  }

  private pickPlanEvery(u: UserRecord, token: TokenInfo, spend: number): Reply {
    const w = this.words(u);
    const choice = (every: Every): Button[] => [{ text: w.when(this.firstTime(u, every)), data: `plan:e:${token.symbol}:${spend}:${every}` }];
    return { text: w.pickPlanEvery(this.coin(u, token.symbol), spend), buttons: [choice('day'), choice('week'), choice('month'), [{ text: w.b.back, data: `plan:c:${token.symbol}` }]] };
  }

  private setPlan(u: UserRecord, token: TokenInfo, spend: number, time: PlanTime): Reply {
    const w = this.words(u);
    const c = this.coin(u, token.symbol);
    if ((u.plans ?? []).length >= MAX_PLANS) return { text: w.tooManyPlans, buttons: [[{ text: w.b.plans, data: 'plans' }]] };
    if (u.rules.maxPerTrade !== null && spend > u.rules.maxPerTrade) return { text: w.refusedTrade(u.rules.maxPerTrade, spend), buttons: [[{ text: w.b.limits, data: 'rules' }]] };
    const { every, hour, minute, weekday, monthday } = time;
    const practice = this.practising(u);
    const nextAt = nextDue(time, this.zone(u), this.now());
    const plan: Plan = { id: newShortId(), symbol: token.symbol, amount: spend, every, hour, minute, weekday, monthday, nextAt, ...(practice ? { practice } : {}) };
    this.store.update(u.id, (x) => (x.plans = [...(x.plans ?? []), plan]));
    return {
      text: this.tag(u, practice) + w.planSet(w.planLine(c, spend, w.when(plan)), dateText(nextAt, this.zone(u), this.lang(u)), this.zone(u)),
      buttons: [[{ text: w.b.plans, data: 'plans' }, { text: w.b.menu, data: 'menu' }]],
    };
  }

  private planDue(u: UserRecord, plan: Plan, px: number | undefined): Reply {
    const w = this.words(u);
    const practice = plan.practice === true;
    const webApp = this.phone(`?plan=${plan.id}${practice ? '&practice=1' : ''}`);
    return {
      text: this.tag(u, practice) + w.planDue(this.coin(u, plan.symbol), plan.amount, w.when(plan), px),
      buttons: [[webApp ? { text: w.b.approveOnPhone, webApp, style: 'success' } : { text: w.b.buy, data: `plan:go:${plan.id}`, style: 'success' }], [{ text: w.b.skip, data: `plan:skip:${plan.id}` }, { text: w.b.stopPlan, data: `plan:del:${plan.id}:x` }]],
    };
  }

  private async offerPlan(u: UserRecord, id: string | undefined): Promise<Offer> {
    const plan = (u.plans ?? []).find((p) => p.id === id);
    const token = this.token(plan?.symbol);
    if (!plan || !token || (plan.practice && !u.practice)) return { reply: { text: this.words(u).oldButton } };
    return this.makeBuy(u, token, plan.amount, 'plan', plan.practice === true);
  }

  // ---------- balance, money in and out ----------

  private async balance(u: UserRecord): Promise<Reply> {
    const w = this.words(u);
    const practice = this.practising(u);
    if (!practice) {
      // Ask the chain again first; if that fails, the last picture is shown with its age.
      // Wait a few seconds at most, so a slow indexer does not leave the chat hanging.
      await within(6_000, this.o.refresh?.(u.id));
      if (!u.syncedAt) return { text: w.balanceUnread, buttons: [this.toMenu(u)] };
    }
    const m = this.money(u, practice);
    const prices = await this.prices.prices(m.positions.map((p) => p.symbol)).catch(() => ({}) as Record<string, number>);
    const rows = m.positions
      .map((p) => ({ p, value: prices[p.symbol] === undefined ? undefined : p.amount * prices[p.symbol] }))
      .sort((x, y) => (y.value ?? 0) - (x.value ?? 0));
    const total = rows.reduce((sum, r) => sum + (r.value ?? 0), m.cash);
    const lines = [w.cashLine(m.cash), ...rows.map(({ p, value }) => w.holding(this.coin(u, p.symbol), p.amount, value, value !== undefined && p.cost > 0 ? (value / p.cost - 1) * 100 : undefined))];
    const age = practice ? 0 : Math.round((this.now() - u.syncedAt!) / 60_000);
    return {
      text: this.tag(u, practice) + w.balance(total, lines, age > 2 ? age : undefined),
      buttons: [[{ text: w.b.buy, data: 'buy', style: 'success' }, { text: w.b.sell, data: 'sell', style: 'danger' }], [{ text: w.b.seeEye, data: 'eye' }], this.toMenu(u)],
    };
  }

  private deposit(u: UserRecord): Reply {
    const w = this.words(u);
    if (this.practising(u)) return { text: this.tag(u, true) + w.depositPractice, buttons: [[{ text: w.b.topUp, data: 'practice:top', style: 'primary' }], this.toMenu(u)] };
    const address = u.account!.depositAddress;
    const webApp = this.phone('?screen=deposit');
    return { text: w.deposit(address), buttons: [[{ text: w.b.copyAddress, copy: address }], ...(webApp ? [[{ text: w.b.openDeposit, webApp }]] : []), this.toMenu(u)] };
  }

  private withdraw(u: UserRecord): Reply {
    const w = this.words(u);
    const practice = this.practising(u);
    const webApp = this.phone('?screen=withdraw');
    return { text: this.tag(u, practice) + (practice ? w.withdrawPractice : w.withdraw), buttons: [...(webApp ? [[{ text: w.b.openSend, webApp }]] : []), this.toMenu(u)] };
  }

  // ---------- the person's own limits ----------

  private rules(u: UserRecord): Reply {
    const w = this.words(u);
    const r = { ...DEFAULT_RULES, ...u.rules };
    const line = (n: number | null, sign: string) => (n === null ? w.offWord : `${sign}${n}%`);
    return {
      text: w.rules({ trade: w.limit(r.maxPerTrade), day: w.limit(r.maxPerDay), fall: line(r.stopLossPct, '−'), rise: line(r.takeProfitPct, '+') }),
      buttons: [[{ text: w.b.perTrade, data: 'rule:maxPerTrade' }, { text: w.b.perDay, data: 'rule:maxPerDay' }], [{ text: w.b.fall, data: 'rule:stopLossPct' }, { text: w.b.rise, data: 'rule:takeProfitPct' }], this.toMenu(u)],
    };
  }

  private ruleChoices(u: UserRecord, rule: keyof Rules): Reply {
    const w = this.words(u);
    const choices = RULE_CHOICES[rule];
    if (!choices) return { text: w.oldButton };
    const money = rule === 'maxPerTrade' || rule === 'maxPerDay';
    const label = (n: number) => (money ? String(n) : `${rule === 'stopLossPct' ? '−' : '+'}${n}%`);
    return { text: w.ruleAsk[rule], buttons: [choices.map((n) => ({ text: label(n), data: `set:${rule}:${n}` })), [{ text: money ? w.b.noLimit : w.b.off, data: `set:${rule}:off` }], [{ text: w.b.back, data: 'rules' }]] };
  }

  /** False when there is no such limit or the number makes no sense. */
  setRule(u: UserRecord, rule: keyof Rules, value: number | null): boolean {
    if (!Object.hasOwn(RULE_CHOICES, rule) || (value !== null && !(value > 0 && value <= 1_000_000))) return false;
    this.store.update(u.id, (x) => (x.rules[rule] = value));
    return true;
  }

  // ---------- the stranger's view ----------

  /** What the public record gives away about this person, and how easily it could be put together. */
  async eyeData(userId: number): Promise<EyeData> {
    const u = this.store.user(userId);
    const practice = this.practising(u);
    const trail = this.ready(u) ? (this.money(u, practice).trail ?? []) : [];
    const hash = practice ? undefined : lastTrade(trail)?.hash;
    const [crowd, verdict, record] = await Promise.all([
      within(7_000, this.o.crowd?.read()),
      within(7_000, assess(trail, this.now(), this.o.crowd ? (a, b) => this.o.crowd!.between(a, b) : undefined)),
      hash ? within(7_000, this.recordOf(hash, u)) : undefined,
    ]);
    // A slow counter must not cost the verdict: without the count, time and amount still tell something.
    return { practice, steps: [...trail].reverse(), crowd, verdict: verdict ?? (await assess(trail, this.now())), record: record && hash ? { ...record, hash } : undefined };
  }

  private async recordOf(hash: string, u: UserRecord): Promise<PublicRecord | undefined> {
    const known = this.records.get(hash);
    if (known || !this.o.lookUp) return known;
    const record = await this.o.lookUp(hash, [u.account?.depositAddress ?? '']);
    if (this.records.size > 1_000) this.records.clear();
    this.records.set(hash, record);
    return record;
  }

  private async eye(u: UserRecord): Promise<Reply> {
    const w = this.words(u);
    const e = w.eye;
    const d = await this.eyeData(u.id);
    const leg = (l?: Leg) => (l ? `${l.symbol === CASH_SYMBOL ? cash(l.amount) : amount(l.amount)} ${this.coin(u, l.symbol).short}` : '?');
    const when = (at: number) => dateText(at, this.zone(u), this.lang(u));
    const line = (s: Step) => (s.kind === 'in' ? e.in(when(s.at), leg(s.got)) : s.kind === 'out' ? e.out(when(s.at), leg(s.paid)) : e.trade(when(s.at), { paid: leg(s.paid), got: leg(s.got) }));
    const steps = d.steps.slice(0, 6).map(line).join('');
    const verdict = d.verdict ? e.ask(d.verdict.about) + e.level[d.verdict.hiding.level] + e.why(d.verdict.hiding, d.verdict.about) + (d.verdict.hiding.level === 'hard' ? '' : e.better) : '';
    const phone = this.phone('?screen=eye');
    const waiting = !d.practice && d.verdict && d.verdict.hiding.level !== 'hard' && d.steps.some((s) => s.kind === 'in') && !u.waitForCrowd;
    return {
      text:
        this.tag(u, d.practice) + e.head +
        (steps ? (d.practice ? e.practice : e.canFind) + steps : e.nothing) +
        (d.record ? e.checked(d.record.mineFound) : '') +
        verdict + (d.crowd ? e.crowd(d.crowd.total, d.crowd.day) : '') + (d.verdict ? e.rule : ''),
      buttons: [
        ...(phone ? [[{ text: w.b.eyeOnPhone, webApp: phone }]] : []),
        ...(waiting ? [[{ text: w.b.waitCrowd, data: 'wait' }]] : []),
        ...(d.record ? [[{ text: w.b.publicRecord, url: `https://bscscan.com/tx/${d.record.hash}` }]] : []),
        this.toMenu(u),
      ],
    };
  }

  private async waitForCrowd(u: UserRecord): Promise<Reply> {
    this.store.update(u.id, (x) => (x.waitForCrowd = true));
    const crowd = await within(7_000, this.o.crowd?.read());
    return { text: this.words(u).waitCrowdSet(crowd?.day), buttons: [this.toMenu(u)] };
  }

  /** For someone who asked to be told: have enough others used AnomaPay since their money came in? Counted every ten minutes. */
  private async betterMoment(u: UserRecord): Promise<Reply | undefined> {
    const now = this.now();
    if (!u.waitForCrowd || !this.o.crowd || now - (this.crowdAskedAt.get(u.id) ?? 0) < 600_000) return undefined;
    this.crowdAskedAt.set(u.id, now);
    const verdict = await within(7_000, assess(u.trail ?? [], now, (a, b) => this.o.crowd!.between(a, b), true));
    const others = verdict?.hiding.others;
    if (others === undefined || others < GOOD_COMPANY) return undefined;
    this.store.update(u.id, (x) => (x.waitForCrowd = undefined));
    const w = this.words(u);
    return { text: w.goodMoment(others), buttons: [[{ text: w.b.buy, data: 'buy', style: 'success' }, { text: w.b.seeEye, data: 'eye' }]] };
  }

  // ---------- for whoever runs the bot ----------

  /** Numbers only, no names: how many accounts and trades there are. */
  totals(): { accounts: number; trades: number; practising: number; practiceTrades: number } {
    const users = this.store.users();
    return {
      accounts: users.filter(this.hasAccount).length,
      trades: this.store.counted('trades'),
      practising: users.filter((u) => u.practice).length,
      practiceTrades: this.store.counted('practiceTrades'),
    };
  }
}
