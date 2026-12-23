// The conversation, without Telegram: text or a button press goes in, messages come out.
// Keeping it free of the chat transport lets the tests and the terminal preview drive it directly.
//
// Rules this file keeps:
// - The bot never trades on its own. Every order is shown first and needs the person's approval.
// - The person's own limits are checked before an order is even offered.
// - Pretend money and real money never mix. Each person has one book for each, every order says
//   which one it belongs to, and every message about pretend money says so.
import { type Intent, parseIntent } from '../core/orders.js';
import { type Lang, langOf } from '../core/lang.js';
import type { Rules } from '../core/rules.js';
import { type Shelf } from '../core/coins.js';
import { isZone, nextDue } from '../core/schedule.js';
import type { Step } from '../core/trail.js';
import { chainNews } from './chain-news.js';
import { choosing } from './choosing.js';
import { type Desk, type EngineOptions, openDesk } from './desk.js';
import { type EyeData, eyeView } from './eye.js';
import { menus } from './menus.js';
import { type Ask, type Offer, type Ordering, ordering } from './ordering.js';
import { phoneNews } from './phone-news.js';
import type { UserRecord } from './records.js';
import type { Reply, Word } from './reply.js';
import { standing } from './standing.js';
import { underWay } from './under-way.js';

export type { EngineOptions } from './desk.js';
export type { EyeData } from './eye.js';
export type { Ask } from './ordering.js';
export type { OrderWord, StepWord } from './phone-news.js';
export type { Button, Reply, Word } from './reply.js';

type Phone = ReturnType<typeof phoneNews>;

export class Engine {
  private readonly desk: Desk;
  private readonly choose: ReturnType<typeof choosing>;
  private readonly menus: ReturnType<typeof menus>;
  private readonly orders: Ordering;
  private readonly look: ReturnType<typeof eyeView>;
  private readonly standing: ReturnType<typeof standing>;
  private readonly phone: ReturnType<typeof phoneNews>;
  private readonly chain: ReturnType<typeof chainNews>;

  constructor(o: EngineOptions) {
    this.desk = openDesk(o);
    this.choose = choosing(this.desk);
    this.menus = menus(this.desk, this.choose);
    this.orders = ordering(this.desk);
    this.look = eyeView(this.desk);
    this.standing = standing(this.desk, this.orders, this.look.betterMoment);
    const way = underWay(this.desk);
    this.phone = phoneNews(this.desk, this.orders, way);
    this.chain = chainNews(this.desk, this.orders, way);
  }

  hasAccount = (u: UserRecord): boolean => this.desk.hasAccount(u);
  practising = (u: UserRecord): boolean => this.desk.practising(u);

  /** Called for every message and button: takes the language of the person's Telegram the first time. */
  see(userId: number, languageTag?: string): void {
    const u = this.desk.store.user(userId);
    if (u.lang && !u.blocked) return;
    this.desk.store.update(userId, (x) => {
      x.lang ??= langOf(languageTag);
      x.blocked = undefined;
    });
  }

  /** The phone reports its time zone, so "every day at 9" means the person's nine o'clock. */
  setZone(userId: number, zone: string): void {
    const u = this.desk.store.user(userId);
    if (zone.length > 60 || u.tz === zone || !isZone(zone)) return;
    this.desk.store.update(userId, (x) => {
      x.tz = zone;
      for (const p of x.plans ?? []) p.nextAt = nextDue(p, zone, this.desk.clock());
    });
  }

  setLang(userId: number, lang: Lang): void {
    this.menus.setLang(userId, lang);
  }

  // ---------- what the person does in the chat ----------

  /** `payload` comes from a link such as t.me/bot?start=practice. */
  async onStart(userId: number, payload = ''): Promise<Reply[]> {
    const u = this.desk.store.user(userId);
    if (payload === 'practice' && !this.desk.practising(u)) return [this.menus.startPractice(u)];
    return [this.desk.ready(u) ? this.menus.menu(u) : this.menus.welcome(u)];
  }

  async onText(userId: number, text: string): Promise<Reply[]> {
    const u = this.desk.store.user(userId);
    const w = this.desk.words(u);
    let intent = parseIntent(this.desk.chain, text);
    if (intent.kind === 'unknown' && this.desk.o.understand && this.desk.ready(u)) {
      // The helper only names what was asked. The order still goes through the same limits and approval.
      intent = (await this.desk.o.understand(text).catch(() => null)) ?? intent;
    }
    switch (intent.kind) {
      case 'menu':
        return this.onStart(userId);
      case 'help':
        return [this.menus.help(u)];
      case 'tokens':
        return [this.choose.list(u)];
      case 'practice':
        return [this.menus.startPractice(u)];
      case 'forget':
        return [this.menus.askForget(u)];
      case 'language':
        return [this.menus.changeLang(u, /한국어|한글|korean/i.test(text) ? 'ko' : /english|영어/i.test(text) ? 'en' : undefined)];
      default:
    }
    if (!this.desk.ready(u)) return [this.menus.welcome(u, w.noAccount)];
    const practice = this.desk.practising(u);
    switch (intent.kind) {
      case 'buy':
        return [(await this.orders.makeBuy(u, intent.token, Number(intent.spend), practice)).reply];
      case 'sell':
        return [(await this.orders.makeSell(u, intent.token, intent.fraction, practice)).reply];
      case 'pick':
        if (intent.side === 'sell') return [intent.token ? await this.choose.pickShare(u, intent.token) : await this.choose.pickHolding(u)];
        return [intent.token ? await this.choose.pickAmount(u, intent.token) : this.choose.pickCoin(u, 'buy')];
      case 'alert':
        return [await this.standing.setAlert(u, intent.token, intent)];
      case 'plan':
        return [this.standing.setPlan(u, intent.token, Number(intent.spend), intent, practice)];
      case 'balance':
        return [await this.menus.balance(u)];
      case 'eye':
        return [await this.look.eye(u)];
      case 'deposit':
        return [this.menus.deposit(u)];
      case 'withdraw':
        return [this.menus.withdraw(u)];
      case 'rules':
        return [this.menus.rules(u)];
      case 'alerts':
        return [this.standing.alerts(u)];
      case 'plans':
        return [this.standing.plans(u)];
      case 'unknown':
        return [this.menus.unknown(u, intent.reason, intent.word)];
    }
  }

  /** A pressed button. The answer takes the place of the message the button was on. */
  async onButton(userId: number, data: string): Promise<Reply[]> {
    const reply = await this.press(this.desk.store.user(userId), data);
    return [{ ...reply, edit: true }];
  }

  private async press(u: UserRecord, data: string): Promise<Reply> {
    const w = this.desk.words(u);
    const [action, a, b, c, d, e] = data.split(':');
    switch (action) {
      case 'menu':
        return this.desk.ready(u) ? this.menus.menu(u) : this.menus.welcome(u);
      case 'lang':
        return this.menus.changeLang(u, a === 'ko' || a === 'en' ? a : undefined);
      case 'practice':
        return a === 'off' ? this.menus.leavePractice(u) : a === 'top' ? this.menus.addPretendMoney(u) : this.menus.startPractice(u);
      case 'help':
        return this.menus.help(u);
      case 'tokens':
        return this.choose.list(u);
      case 'forget':
        return a === 'yes' ? this.menus.forget(u) : this.menus.askForget(u);
      default:
    }
    if (!this.desk.ready(u)) return this.menus.welcome(u, w.noAccount);
    const token = this.desk.tokenOf(b);
    // A button that leads to an order says which money it is about: pretend or real. It keeps to
    // that, whatever the person has switched to since.
    const bookOf = (mark?: string): boolean | undefined => (mark === 'p' && u.practice ? true : mark === 'r' && this.desk.hasAccount(u) ? false : undefined);
    switch (action) {
      case 'bal':
        return this.menus.balance(u);
      case 'eye':
        return this.look.eye(u);
      case 'wait':
        return this.look.waitForCrowd(u);
      case 'dep':
        return this.menus.deposit(u);
      case 'wd':
        return this.menus.withdraw(u);
      case 'pick':
        if (a === 'buy' || a === 'alert' || a === 'plan') return this.choose.pickCoin(u, a, b as Shelf | undefined);
        break;
      case 'buy':
        if (!a) return this.choose.pickCoin(u, 'buy');
        if (a === 'c' && token) return this.choose.pickAmount(u, token);
        if (a === 'a' && token && Number(c) > 0) {
          const practice = bookOf(d);
          if (practice !== undefined) return (await this.orders.makeBuy(u, token, Number(c), practice)).reply;
        }
        break;
      case 'sell':
        if (!a) return this.choose.pickHolding(u);
        if (a === 'c' && token) return this.choose.pickShare(u, token);
        if (a === 'f' && token && Number(c) > 0 && Number(c) <= 100) {
          const practice = bookOf(d);
          if (practice !== undefined) return (await this.orders.makeSell(u, token, Number(c) / 100, practice)).reply;
        }
        break;
      case 'keep': {
        const kept = this.desk.tokenOf(a);
        return kept ? { text: w.kept(this.desk.coin(u, kept.symbol)) } : { text: w.oldButton };
      }
      case 'alerts':
        return this.standing.alerts(u);
      case 'alert':
        if (a === 'c' && token) return this.standing.pickAlertLine(u, token);
        if (a === 'p' && token && Number(c)) return this.standing.setAlert(u, token, { pct: Math.abs(Number(c)), when: Number(c) > 0 ? 'above' : 'below' });
        if (a === 'del') {
          this.desk.store.update(u.id, (x) => (x.alerts = x.alerts?.filter((q) => q.id !== b)));
          return this.standing.alerts(u);
        }
        break;
      case 'plans':
        return this.standing.plans(u);
      case 'plan':
        if (a === 'c' && token) return this.standing.pickPlanAmount(u, token);
        if (a === 'a' && token && Number(c) > 0) {
          const practice = bookOf(d);
          if (practice !== undefined) return this.standing.pickPlanEvery(u, token, Number(c), practice);
        }
        if (a === 'e' && token && Number(c) > 0 && (d === 'day' || d === 'week' || d === 'month')) {
          const practice = bookOf(e);
          if (practice !== undefined) return this.standing.setPlan(u, token, Number(c), this.standing.firstTime(u, d), practice);
        }
        if (a === 'go') return (await this.standing.offerPlan(u, b)).reply;
        if (a === 'skip') return { text: w.planSkipped };
        if (a === 'del') {
          this.desk.store.update(u.id, (x) => (x.plans = x.plans?.filter((q) => q.id !== b)));
          return c ? { text: w.planStopped } : this.standing.plans(u);
        }
        break;
      case 'rules':
        return this.menus.rules(u);
      case 'rule':
        return this.menus.ruleChoices(u, a as keyof Rules);
      case 'set':
        return this.menus.setRule(u, a as keyof Rules, b === 'off' ? null : Number(b)) ? { ...this.menus.rules(u), text: w.ruleSet + this.menus.rules(u).text } : { text: w.oldButton };
      case 'ok':
        return (await this.orders.approvePractice(u.id, a)).reply;
      case 'no':
        return this.orders.cancel(u, a);
      default:
    }
    return { text: w.oldButton, buttons: [[{ text: w.b.menu, data: 'menu' }]] };
  }

  // ---------- what the phone screens ask for and report ----------

  /** The phone turns practice on or off, or asks for more pretend money. */
  practice(userId: number, what: 'on' | 'off' | 'top'): void {
    const u = this.desk.store.user(userId);
    if (what === 'off') this.menus.leavePractice(u);
    else if (what === 'top') this.menus.addPretendMoney(u);
    else this.menus.startPractice(u);
  }

  /** A button under one of the bot's own messages opened the phone: make the order it stands for, at the price of now. */
  async offer(userId: number, ask: Ask): Promise<Offer> {
    const u = this.desk.store.user(userId);
    if (ask.practice === true ? !u.practice : !this.desk.hasAccount(u)) return { reply: { text: this.desk.words(u).noAccount } };
    return ask.plan ? this.standing.offerPlan(u, ask.plan) : this.orders.offerSale(u, ask);
  }

  stopWatching = (userId: number): Reply[] => this.menus.stopWatching(this.desk.store.user(userId));
  setRule = (u: UserRecord, rule: keyof Rules, value: number | null): boolean => this.menus.setRule(u, rule, value);
  openOrder: Ordering['openOrder'] = (userId, orderId) => this.orders.openOrder(userId, orderId);
  approvePractice: Ordering['approvePractice'] = (userId, orderId) => this.orders.approvePractice(userId, orderId);
  practiceTrade: Ordering['practiceTrade'] = (userId, side, symbol, units) => this.orders.practiceTrade(userId, side, symbol, units);
  practiceSend: Ordering['practiceSend'] = (userId, symbol, units, open) => this.orders.practiceSend(userId, symbol, units, open);
  onAccount: Phone['onAccount'] = (userId, account, swap) => this.phone.onAccount(userId, account, swap);
  onOrder: Phone['onOrder'] = (userId, orderId, word) => this.phone.onOrder(userId, orderId, word);
  onStep: Phone['onStep'] = (userId, word) => this.phone.onStep(userId, word);
  eyeData = (userId: number): Promise<EyeData> => this.look.eyeData(userId);

  // ---------- what the chain shows, and what the bot says by itself ----------

  /** `seen`: what the account holds, `steps`: everything it did to get there. Both as just read from the chain. */
  onBalances = (userId: number, seen: Record<string, number>, steps: Step[]): Promise<Reply[]> => this.chain.onBalances(userId, seen, steps);
  onDepositWaiting = (userId: number, waiting: number): Reply[] => this.chain.onDepositWaiting(userId, waiting);
  /** Run on a timer. Returns what to say to whom, and what to call once it was said. It never trades. */
  tick = (): Promise<Word[]> => this.standing.tick();
  /** The same for those who asked to hear of a better moment to trade. Counting takes a while, so it has a slower timer. */
  moments = (): Promise<Word[]> => this.standing.moments();

  // ---------- for whoever runs the bot ----------

  /** Numbers only, no names: how many accounts and trades there are. */
  totals(): { accounts: number; trades: number; practising: number; practiceTrades: number } {
    const users = this.desk.store.users();
    return {
      accounts: users.filter(this.desk.hasAccount).length,
      trades: this.desk.store.counted('trades'),
      practising: users.filter((u) => u.practice).length,
      practiceTrades: this.desk.store.counted('practiceTrades'),
    };
  }
}
