// The conversation, without Telegram: text or a button press goes in, messages come out.
// Keeping it free of the chat transport lets the tests and the terminal preview drive it directly.
//
// Rules this file keeps:
// - The bot never trades on its own. Every order is shown first and needs the person's approval.
// - The person's own limits are checked before an order is even offered.
// - Pretend money and real money never mix. Each person has one book for each, every order says
//   which one it belongs to, and every message about pretend money says so.
import { listed, secretIn } from '../core/backup.js';
import type { Shelf } from '../core/coins.js';
import { type TokenInfo, changedCoins } from '../core/config.js';
import type { Mark } from '../core/crowd.js';
import { type Lang, langOf } from '../core/lang.js';
import { type Intent, LEAST_SHARE, type Question, isLost, parseIntent } from '../core/orders.js';
import { isTopic } from '../core/questions.js';
import { type Rules, isRule, ruleIn } from '../core/rules.js';
import { isZone, nextDue } from '../core/schedule.js';
import type { Step } from '../core/trail.js';
import { chainNews } from './chain-news.js';
import { choosing, timeOf } from './choosing.js';
import { type Desk, type EngineOptions, openDesk } from './desk.js';
import { eyeView } from './eye.js';
import { Lately } from './lately.js';
import { Limiter } from './limiter.js';
import { menus } from './menus.js';
import { type Ask, type Offer, type Ordering, laterOf, ordering } from './ordering.js';
import { phoneNews } from './phone-news.js';
import type { UserRecord } from './records.js';
import { BELOW, type Button, type Reply, type Word } from './reply.js';
import { standing } from './standing.js';
import { underWay } from './under-way.js';

export type { EngineOptions } from './desk.js';
export type { Button, Reply } from './reply.js';

type Phone = ReturnType<typeof phoneNews>;

/** What the last answer leaves open: what it asks, which button a typed yes and no stand for, which limit a number is for, and all its buttons. */
interface Asked {
  question?: Question;
  yes?: string;
  no?: string;
  rule?: keyof Rules;
  buttons: Button[];
}

/** A question the bot asked waits this long for a typed answer. */
const QUESTION_MS = 10 * 60_000;
const DAY_MS = 86_400_000;
/** So many words of the list, in messages that hold nothing else, are not chance any more. */
const IN_PIECES = 10;

/** A text the way it can be held against what stands on a button: without pictures and signs. */
const bare = (text: string): string => text.toLowerCase().replace(/[^\p{L}\p{N}%]+/gu, ' ').trim();

/**
 * What may be shown to the helper: one short sentence. Nothing that was copied, such as a link, an
 * address or a key, and nothing that looks like the words of an account.
 */
function mayBeShown(text: string): boolean {
  const { words, known } = listed(text);
  return text.length <= 300 && !/\S{31}/.test(text) && known < words * 0.8;
}

export class Engine {
  private readonly desk: Desk;
  private readonly choose: ReturnType<typeof choosing>;
  private readonly menus: ReturnType<typeof menus>;
  private readonly orders: Ordering;
  private readonly look: ReturnType<typeof eyeView>;
  private readonly standing: ReturnType<typeof standing>;
  private readonly phone: ReturnType<typeof phoneNews>;
  private readonly chain: ReturnType<typeof chainNews>;
  /**
   * What each person was asked last, the buttons below it, and about which money: "15" then answers
   * "How much?", "yes" stands for one of the buttons, and so does whatever is written on one.
   */
  private readonly asked: Lately<Asked & { practice: boolean }>;
  /** Words of the list that came in messages of their own, and the numbers of these messages. */
  private readonly pieces: Lately<{ words: number; messages: number[] }>;
  /** The sentence that waits for the answer to "Shall I ask Claude?". */
  private readonly unread: Lately<string>;
  /** Claude reads a sentence only when the built-in reader could not, and only so often: per person, and for everybody together. */
  private readonly helper: { one: Limiter; all: Limiter };

  constructor(o: EngineOptions) {
    this.desk = openDesk(o);
    this.helper = { one: new Limiter(15, DAY_MS, this.desk.clock), all: new Limiter(500, DAY_MS, this.desk.clock) };
    this.asked = new Lately(QUESTION_MS, this.desk.clock);
    this.pieces = new Lately(QUESTION_MS, this.desk.clock);
    this.unread = new Lately(QUESTION_MS, this.desk.clock);
    o.store.whenLeaving((id) => [this.asked, this.pieces, this.unread].forEach((kept) => kept.drop(id)));
    this.choose = choosing(this.desk);
    this.menus = menus(this.desk, this.choose);
    this.look = eyeView(this.desk);
    this.orders = ordering(this.desk, this.look);
    this.standing = standing(this.desk, this.orders, this.look.betterMoment);
    const way = underWay(this.desk);
    this.phone = phoneNews(this.desk, this.orders, way);
    this.chain = chainNews(this.desk, this.orders, way);
  }

  hasAccount = (u: UserRecord): boolean => this.desk.hasAccount(u);
  practising = (u: UserRecord): boolean => this.desk.practising(u);

  /**
   * Called for every message and button, and for what a person decides on the phone. The first time
   * it takes over the language of their Telegram.
   */
  see(userId: number, languageTag?: string, zone = ''): void {
    const u = this.desk.store.meet(userId);
    if (!u.lang || u.blocked) {
      this.desk.store.update(userId, (x) => {
        x.lang ??= langOf(languageTag);
        x.blocked = undefined;
      });
    }
    this.setZone(userId, zone);
  }

  /** The phone reports its time zone, so "every day at 9" means the person's nine o'clock. */
  setZone(userId: number, zone: string): void {
    const u = this.desk.store.user(userId);
    if (zone.length > 60 || u.tz === zone || !isZone(zone)) return;
    this.desk.store.update(userId, (x) => {
      x.tz = zone;
      const now = this.desk.clock();
      // A buy whose hour has struck is still asked for, whatever the clock says there now.
      for (const p of x.plans ?? []) if (p.nextAt > now) p.nextAt = nextDue(p, zone, now);
    });
  }

  setLang(userId: number, lang: Lang): void {
    this.menus.setLang(userId, lang);
  }

  // ---------- what the person does in the chat ----------

  /** `payload` comes from a link such as t.me/bot?start=practice. */
  async onStart(userId: number, payload = ''): Promise<Reply[]> {
    const u = this.desk.store.meet(userId);
    return this.asking(u, [payload === 'practice' && !this.desk.practising(u) ? this.menus.startPractice(u) : this.home(u)]);
  }

  /** `message`: the number this message has in the chat. It comes back if the message has to be taken out later. */
  async onText(userId: number, text: string, message = 0): Promise<Reply[]> {
    const u = this.desk.store.meet(userId);
    // Before anything else sees the text.
    const secret = secretIn(text);
    if (secret) return this.asking(u, [this.menus.secretSeen(u, secret)]);
    const intent = this.read(text, this.open(u).question);
    const earlier = this.inPieces(u.id, text, intent, message);
    if (earlier) return this.asking(u, [this.menus.secretSeen(u, 'words', earlier)]);
    const pressed = await this.typedButton(u, text, intent);
    if (pressed) return this.asking(u, [pressed]);
    return this.asking(u, (await this.askHelper(u, text, intent)) ?? (await this.answer(u, text, intent)));
  }

  private read = (text: string, asked?: Question): Intent => parseIntent(this.desk.chain, text, asked, (pool) => this.desk.o.prices.coinAt?.(pool));

  /**
   * The 24 words may come in pieces: six at a time, or one by one. So the words of messages that
   * hold nothing but words of the list are counted from one to the next. Returns the messages
   * before this one as soon as it is too much for chance. "Help" and "cancel" are in the list too:
   * what the bot understands gets its answer in any case, and is not counted.
   */
  private inPieces(id: number, text: string, intent: Intent, message: number): number[] | undefined {
    const { words, known } = listed(text);
    // Any other word in between ends the row.
    if (known < words) this.pieces.drop(id);
    if (known < words || words === 0) return undefined;
    const lost = intent.kind === 'unknown';
    const before = this.pieces.of(id) ?? { words: 0, messages: [] };
    const all = before.words + (lost ? words : 0);
    const found = lost && all >= IN_PIECES;
    this.pieces.note(id, { words: all, messages: found ? [] : [...before.messages, message] });
    return found ? before.messages : undefined;
  }

  private home = (u: UserRecord): Reply => (this.desk.ready(u) ? this.menus.menu(u) : this.menus.welcome(u));

  /** Notes what the last of these messages asks, and its buttons, for the next thing the person types. */
  private asking(u: UserRecord, replies: Reply[]): Reply[] {
    const { asks: question, yes, no, rule, buttons = [] } = replies.at(-1) ?? {};
    this.asked.note(u.id, { question, yes, no, rule, buttons: buttons.flat(), practice: this.desk.practising(u) });
    return replies;
  }

  private open(u: UserRecord): Asked {
    const open = this.asked.of(u.id);
    return open?.practice === this.desk.practising(u) ? open : { buttons: [] };
  }

  /**
   * What the button does whose words were typed, or a number of one's own after "What is the most one
   * buy may spend?". Nothing is approved or deleted by typing: these two are asked once more.
   */
  private async typedButton(u: UserRecord, text: string, intent: Intent): Promise<Reply | undefined> {
    const { buttons, rule } = this.open(u);
    const own = rule && ruleIn(rule, text);
    if (rule && own !== undefined) return isRule(rule, own) ? this.press(u, `set:${rule}:${own}`) : this.menus.ruleChoices(u, rule);
    const said = bare(text);
    const [button, another] = said ? buttons.filter((b) => bare(b.text) === said) : [];
    // "Cancel", typed, is for every order that waits, and not only for the last one.
    if (!button || another || button.data?.startsWith('no:')) return undefined;
    if (button.style === 'success') return this.orders.typedYes(u);
    if (button.style === 'danger') return this.menus.askForget(u, true);
    return button.data ? this.press(u, button.data) : isLost(intent) ? { text: this.desk.words(u).pressIt, buttons: [[button]] } : undefined;
  }

  /**
   * The built-in reader did not understand, and whoever runs this bot has switched the helper on.
   * The person is asked once whether their sentences may go there. The helper only names what was
   * meant: an order it has read is shown first, as a question. Every answer it had a part in says so.
   */
  private async askHelper(u: UserRecord, text: string, intent: Intent): Promise<Reply[] | undefined> {
    const { understand } = this.desk.o;
    if (!isLost(intent) || !understand || u.askClaude === false || !this.desk.ready(u) || !mayBeShown(text)) return undefined;
    if (!u.askClaude) {
      this.unread.note(u.id, text);
      return (await this.answer(u, text, intent)).slice(0, 1).map((first) => this.menus.offerClaude(u, first));
    }
    if (!this.helper.one.take(u.id) || !this.helper.all.take('all')) return undefined;
    const read = await understand(text).catch(() => null);
    if (read?.kind === 'buy' || read?.kind === 'sell') return [this.choose.confirm(u, read, [], true)];
    const w = this.desk.words(u);
    return (await this.answer(u, text, read ?? intent)).map((r) => ({ ...r, text: r.text + (read ? w.readByClaude : w.claudeToo) }));
  }

  /** The answer to "Shall I ask Claude?", and the switch under Help. */
  private async setClaude(u: UserRecord, wish: string): Promise<Reply> {
    const text = wish === 'now' ? this.unread.of(u.id) : undefined;
    this.unread.drop(u.id);
    this.desk.store.update(u.id, (x) => (x.askClaude = wish !== 'off'));
    if (!text) return this.menus.claudeSet(u, wish);
    const intent = this.read(text);
    const [first] = (await this.askHelper(u, text, intent)) ?? (await this.answer(u, text, intent));
    return first ?? this.home(u);
  }

  private async answer(u: UserRecord, text: string, intent: Intent): Promise<Reply[]> {
    const w = this.desk.words(u);
    switch (intent.kind) {
      case 'menu':
        return [this.home(u)];
      case 'thanks':
        return [{ text: w.thanks }];
      case 'help':
        return [this.menus.help(u)];
      case 'questions':
        return [this.menus.questions(u)];
      case 'about': {
        // Asked in between: what the bot itself has asked is still open afterwards.
        const { question: asks, yes, no, rule } = this.open(u);
        return [{ ...this.menus.answer(u, intent.topic), asks, yes, no, rule }];
      }
      case 'yes': {
        const { question, yes, buttons } = this.open(u);
        if (buttons.some((b) => b.style === 'danger')) return [this.menus.askForget(u, true)];
        return [yes ? await this.press(u, yes) : question ? await this.next(u, question) : this.orders.typedYes(u)];
      }
      case 'no': {
        const { question, no = question && 'drop' } = this.open(u);
        return no ? [await this.press(u, no)] : this.orders.cancelOpen(u);
      }
      case 'tokens':
        return [this.choose.list(u)];
      case 'practice':
        return [this.menus.startPractice(u)];
      case 'forget':
        return [this.menus.askForget(u)];
      case 'language':
        return [this.menus.changeLang(u, /한국|한글|korean/i.test(text) ? 'ko' : /english|영어/i.test(text) ? 'en' : undefined)];
      case 'unknown': {
        const { words, known } = listed(text);
        if (intent.reason === 'unclear' && words >= 3 && known === words) return [this.menus.maybeWords(u)];
        break;
      }
      default:
    }
    if (!this.desk.ready(u)) return [this.menus.welcome(u, w.noAccount)];
    switch (intent.kind) {
      case 'buy':
      case 'sell':
      case 'plan':
        return [await this.next(u, { ...intent, purpose: intent.kind })];
      case 'pick':
        return [await this.next(u, intent)];
      case 'unsure':
        return [this.choose.confirm(u, intent.guess, intent.odd)];
      case 'coin':
        return [await this.choose.about(u, intent.token)];
      case 'alert':
        return [await this.standing.setAlert(u, intent)];
      case 'when': {
        const reply = await this.standing.whenThere(u, intent);
        return ['guess' in reply ? this.choose.confirm(u, reply.guess, intent.odd ?? []) : reply];
      }
      case 'cancel':
        return this.orders.cancelOpen(u, intent.token?.symbol);
      case 'leave':
        return [this.desk.practising(u) && this.desk.mode === 'live' ? this.menus.leavePractice(u) : this.menus.menu(u)];
      case 'balance':
        return [await this.menus.balance(u)];
      case 'eye':
        return [this.look.eye(u)];
      case 'deposit':
        return [this.menus.deposit(u)];
      case 'withdraw':
        return [this.menus.withdraw(u)];
      case 'rules':
        return [this.menus.settings(u)];
      case 'alerts':
        return [this.standing.alerts(u)];
      case 'plans':
        return [this.standing.plans(u)];
      case 'unknown':
        return [this.menus.unknown(u, intent.reason, intent.word)];
    }
  }

  /** Asks for whatever is still missing of a wish. When nothing is, the wish is carried out: an order is shown, a scheduled buy is set. */
  private async next(u: UserRecord, wish: Question, practice = this.desk.practising(u)): Promise<Reply> {
    const { purpose, token, spend, fraction } = wish;
    switch (purpose) {
      case 'buy':
        if (!token) return this.choose.pickCoin(u, { ...wish, purpose });
        return spend ? (await this.orders.makeBuy(u, token, Number(spend), practice, wish.bare)).reply : this.choose.pickAmount(u, token, wish.many);
      case 'sell': {
        const [held, more] = this.desk.money(u, practice).positions;
        // "Sell half": with one coin there, no need to ask which.
        const what = token ?? (fraction && held && !more ? this.desk.tokenOf(held.symbol) : undefined);
        if (!what) return this.choose.pickHolding(u, fraction);
        return fraction ? (await this.orders.makeSell(u, what, fraction, practice)).reply : this.choose.pickShare(u, what, wish);
      }
      case 'alert':
        if (token && wish.pct) return this.standing.pickWay(u, token, wish.pct);
        return token ? this.standing.pickAlertLine(u, token) : this.choose.pickCoin(u, { ...wish, purpose });
      case 'plan':
        return token ? this.standing.planNext(u, token, spend, wish.time, practice) : this.choose.pickCoin(u, { ...wish, purpose });
    }
  }

  /** A pressed button. The answer takes the place of the message the button was on, unless that one is to stay. */
  async onButton(userId: number, data: string): Promise<Reply[]> {
    const u = this.desk.store.meet(userId);
    const reply = await this.press(u, data);
    return this.asking(u, [{ ...reply, ...(!data.startsWith(BELOW) && { edit: true }) }]);
  }

  private async press(u: UserRecord, data: string): Promise<Reply> {
    const w = this.desk.words(u);
    const [action, a = '', b = '', c, d, e] = data.slice(data.startsWith(BELOW) ? BELOW.length : 0).split(':');
    switch (action) {
      case 'menu':
        return this.desk.ready(u) ? this.menus.menu(u) : this.menus.welcome(u);
      case 'lang':
        return this.menus.changeLang(u, a === 'ko' || a === 'en' ? a : undefined);
      case 'practice':
        return a === 'off' ? this.menus.leavePractice(u) : a === 'top' ? this.menus.addPretendMoney(u) : this.menus.startPractice(u);
      case 'help':
        return this.menus.help(u);
      case 'ask':
        return isTopic(a) ? this.menus.answer(u, a) : this.menus.questions(u);
      case 'tokens':
        return this.choose.list(u);
      case 'forget':
        return a === 'yes' ? this.menus.forget(u) : this.menus.askForget(u);
      case 'claude':
        if (this.desk.o.understand) return this.setClaude(u, a);
        break;
      case 'wasme':
        return this.menus.wasMe(u);
      case 'notme':
        return this.menus.notMe(u);
      default:
    }
    if (!this.desk.ready(u)) return this.menus.welcome(u, w.noAccount);
    const token = this.desk.tokenOf(b);
    const more = Number(c) > 0 && Number.isFinite(Number(c)) ? c : undefined;
    // A button that leads to an order says which money it is about: pretend or real. It keeps to
    // that, whatever the person has switched to since.
    const bookOf = (mark?: string): boolean | undefined => (mark === 'p' && u.practice ? true : mark === 'r' && this.desk.hasAccount(u) ? false : undefined);
    switch (action) {
      case 'more':
        return this.menus.more(u);
      case 'bal':
        return this.menus.balance(u);
      case 'eye':
        return this.look.eye(u);
      case 'wait':
        if (!this.desk.hasAccount(u)) break;
        // Asked again under the news that this waited for: what was put off stays put off.
        return a === 'on' ? this.look.waitForCrowd(u, u.putOff) : this.waitForCrowd(u.id, a);
      case 'unwait':
        return this.look.stopWaiting(u);
      case 'week':
        if (!u.practice) break;
        this.menus.letWeekPass(u);
        return a ? this.orders.weekLater(u, a) : this.look.eye(u);
      case 'search':
        return this.look.searched(u);
      case 'dep':
        return this.menus.deposit(u);
      case 'wd':
        return this.menus.withdraw(u);
      case 'pick':
        if (a === 'buy' || a === 'alert' || a === 'plan') return this.choose.pickCoin(u, { purpose: a, shelf: (b || undefined) as Shelf | undefined, spend: more, time: timeOf(d) });
        break;
      case 'buy': {
        const practice = bookOf(d);
        if (!a || (a === 'c' && token)) return this.next(u, { purpose: 'buy', token });
        if (a === 'a' && token && more && practice !== undefined) return this.next(u, { purpose: 'buy', token, spend: more }, practice);
        break;
      }
      case 'sell': {
        const practice = bookOf(d);
        if (!a || (a === 'c' && token)) return this.next(u, { purpose: 'sell', token });
        if (a === 'f' && token && Number(more) >= 100 * LEAST_SHARE && Number(more) <= 100 && practice !== undefined) return this.next(u, { purpose: 'sell', token, fraction: Number(more) / 100 }, practice);
        break;
      }
      case 'drop':
        return { text: w.cancelled, buttons: [[{ text: w.b.menu, data: 'menu' }]] };
      case 'keep': {
        const kept = this.desk.tokenOf(a);
        if (kept) return { text: w.kept(this.desk.coin(u, kept.symbol)), buttons: [this.desk.toMenu(u)] };
        break;
      }
      case 'alerts':
        return this.standing.alerts(u);
      case 'alert':
        if (a === 'c' && token) return this.next(u, { purpose: 'alert', token });
        if (a === 'p' && token && Number(c)) return this.standing.setAlert(u, { token, pct: Math.abs(Number(c)), when: Number(c) > 0 ? 'above' : 'below' });
        if (a === 'x' && token && more) return this.standing.setAlert(u, { token, price: Number(more) }, { sure: true, then: this.standing.laterFrom(d) });
        if (a === 'del') {
          this.standing.drop(u, b);
          return this.standing.alerts(u);
        }
        break;
      case 'plans':
        return this.standing.plans(u);
      case 'plan':
        if (a === 's' && token) {
          const practice = bookOf(e);
          if (practice !== undefined) return this.next(u, { purpose: 'plan', token, spend: more, time: timeOf(d) }, practice);
        }
        if (a === 'go') return (await this.standing.offerPlan(u, b)).reply;
        if (a === 'skip') return { text: w.planSkipped, buttons: [this.desk.toMenu(u)] };
        if (a === 'del') {
          this.standing.drop(u, b);
          return c ? { text: w.planStopped, buttons: [this.desk.toMenu(u)] } : this.standing.plans(u);
        }
        break;
      case 'rules':
        return this.menus.settings(u);
      case 'rule':
        return this.menus.ruleChoices(u, a as keyof Rules);
      case 'set':
        if (this.menus.setRule(u, a, b === 'off' ? null : Number(b))) return this.menus.settings(u, w.ruleSet);
        break;
      case 'cover':
        this.menus.setCover(u, a !== 'off');
        return this.menus.settings(u, w.ruleSet);
      case 'ok':
        return (await this.orders.approvePractice(u.id, a)).reply;
      case 'no':
        return this.orders.cancel(u, a);
      case 'less':
        return (await this.orders.sellLess(u, a)).reply;
      default:
    }
    return this.desk.leadsNowhere(u, b);
  }

  // ---------- what the phone screens ask for and report ----------

  /** The phone turns practice on or off, asks for more pretend money, or lets a week go by there. */
  practice(userId: number, what: 'on' | 'off' | 'top' | 'week'): void {
    const u = this.desk.store.user(userId);
    if (what === 'off') this.menus.leavePractice(u);
    else if (what === 'week') this.menus.letWeekPass(u);
    else if (what === 'top') this.menus.addPretendMoney(u);
    else this.menus.startPractice(u);
  }

  /** A button under one of the bot's own messages opened the phone: make the order it stands for, at the price of now. */
  async offer(userId: number, ask: Ask): Promise<Offer> {
    const u = this.desk.store.user(userId);
    if (ask.practice === true ? !u.practice : !this.desk.hasAccount(u)) return { reply: { text: this.desk.words(u).noAccount } };
    return ask.plan ? this.standing.offerPlan(u, ask.plan) : ask.less ? this.orders.sellLess(u, ask.less) : this.orders.offerTrade(u, ask);
  }

  /** "Tell me when I am better hidden." An order that was about to be approved is put off until then. */
  waitForCrowd(userId: number, orderId?: string): Reply {
    const u = this.desk.store.user(userId);
    const order = orderId ? this.desk.store.order(orderId) : undefined;
    // What was put off is what can still be cancelled. One that is on its way is not.
    const off = order && !order.practice && this.orders.cancel(u, order.id) && order.status === 'cancelled' ? { ...laterOf(u, order), symbol: order.symbol } : undefined;
    return this.look.waitForCrowd(u, off);
  }

  stopWatching = (userId: number): Reply[] => this.menus.stopWatching(this.desk.store.user(userId));
  dropPlanned = (userId: number, id: string): void => this.standing.drop(this.desk.store.user(userId), id);
  setRule = (userId: number, rule: string, value: number | null): boolean => this.menus.setRule(this.desk.store.user(userId), rule, value);
  setCover = (userId: number, on: boolean): void => this.menus.setCover(this.desk.store.user(userId), on);
  openOrder: Ordering['openOrder'] = (userId, orderId) => this.orders.openOrder(userId, orderId);
  approvePractice: Ordering['approvePractice'] = (userId, orderId) => this.orders.approvePractice(userId, orderId);
  /** For a buy made on the phone's own screens: which of the person's limits it goes over, in words. */
  overLimit(userId: number, spend: number, practice: boolean): string | undefined {
    const u = this.desk.store.user(userId);
    return practice ? u.practice && this.orders.overLimit(u, spend, true) : this.orders.overLimit(u, spend, false);
  }
  practiceTrade: Ordering['practiceTrade'] = (userId, side, symbol, units) => this.orders.practiceTrade(userId, side, symbol, units);
  practiceSend: Ordering['practiceSend'] = (userId, symbol, units, open) => this.orders.practiceSend(userId, symbol, units, open);
  onAccount: Phone['onAccount'] = (userId, account, how) => this.phone.onAccount(userId, account, how);
  codeFor: Phone['codeFor'] = (userId, digits) => this.phone.codeFor(userId, digits);
  isWatched: Phone['isWatched'] = (userId, tail) => this.phone.isWatched(userId, tail);
  takeOrder: Phone['takeOrder'] = (userId, orderId, word) => this.phone.takeOrder(userId, orderId, word);
  giveBack: Phone['giveBack'] = (userId, orderId, id) => this.phone.giveBack(userId, orderId, id);
  onOrder: Phone['onOrder'] = (userId, orderId, word) => this.phone.onOrder(userId, orderId, word);
  onStep: Phone['onStep'] = (userId, word) => this.phone.onStep(userId, word);
  /** Is the person's own address in the public record of their last trade? Asks a public node. */
  search = (userId: number): ReturnType<ReturnType<typeof eyeView>['search']> => this.look.search(this.desk.store.user(userId));
  /** What this version's own list of coins has to be changed by: the phone comes with that list, and in practice it asks nobody but the bot. */
  coins = (): TokenInfo[] => changedCoins(this.desk.chain);
  /** How many hidden records there were at certain moments: the same list for everybody. */
  marks = (): Mark[] => this.desk.o.crowd?.marks ?? [];

  // ---------- what the chain shows, and what the bot says by itself ----------

  /** `seen`: what the account holds, `steps`: everything it did to get there. Both as just read from the chain. */
  onBalances = (userId: number, seen: Record<string, number>, steps: Step[]): Promise<Reply[]> => this.chain.onBalances(userId, seen, steps);
  onDepositWaiting = (userId: number, waiting: number): Word[] => this.chain.onDepositWaiting(userId, waiting);
  /** Whether a reading with these steps lacks something that the phone has told of. */
  lacks = (userId: number, steps: Step[]): boolean => this.chain.lacks(userId, steps);
  /** Run on a timer. Returns what to say to whom, and what to call once it was said. It never trades. */
  tick = (): Promise<Word[]> => this.standing.tick();
  /** The same for those who asked to hear of a better moment to trade: whenever the hidden records were counted anew. */
  moments = (): Word[] => this.standing.moments();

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
