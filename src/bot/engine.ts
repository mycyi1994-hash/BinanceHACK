// The conversation, without Telegram: text or a button press goes in, messages come out.
// Keeping it free of the chat transport lets the tests and the terminal preview drive it directly.
//
// Rules this file keeps:
// - The bot never trades on its own. Every order is shown first and needs the person's approval.
// - The person's own limits are checked before an order is even offered.
// - Pretend money and real money never mix. Each person has one book for each, every order says
//   which one it belongs to, and every message about pretend money says so.
import { listed, secretIn } from '../core/backup.js';
import { type TokenInfo, changedCoins, comingAs } from '../core/config.js';
import type { Mark } from '../core/crowd.js';
import { isLost, parseIntent } from '../core/intent.js';
import { type Lang, langOf } from '../core/lang.js';
import type { Topic } from '../core/questions.js';
import { type Rules, isRule, ruleIn } from '../core/rules.js';
import { isZone, nextDue } from '../core/schedule.js';
import type { Step } from '../core/trail.js';
import { type Intent, LEAST_SHARE, type Question } from '../core/wishes.js';
import { alertsOf } from './alerts.js';
import { chainNews } from './chain-news.js';
import { choosing } from './choosing.js';
import { type Desk, type EngineOptions, openDesk } from './desk.js';
import { tradeDone } from './done.js';
import { eyeView } from './eye.js';
import { Lately } from './lately.js';
import { Limiter } from './limiter.js';
import { menus } from './menus.js';
import { type Ask, type Offer, type Ordering, laterOf, ordering } from './ordering.js';
import { phoneNews } from './phone-news.js';
import { plansOf } from './plans.js';
import { type Press, answersBelow, press, readPress } from './presses.js';
import { type Pretend, pretend } from './pretend.js';
import type { UserRecord } from './records.js';
import type { Button, Reply, Word } from './reply.js';
import { rounds } from './rounds.js';
import { underWay } from './under-way.js';
import { wantedOf } from './wanted.js';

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
const HOUR_MS = 3_600_000;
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
  private readonly pretend: Pretend;
  private readonly look: ReturnType<typeof eyeView>;
  private readonly alerts: ReturnType<typeof alertsOf>;
  private readonly wanted: ReturnType<typeof wantedOf>;
  private readonly plans: ReturnType<typeof plansOf>;
  private readonly rounds: ReturnType<typeof rounds>;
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
    const told = tradeDone(this.desk, this.look);
    this.orders = ordering(this.desk, this.look, told);
    this.pretend = pretend(this.desk);
    this.wanted = wantedOf(this.desk);
    this.alerts = alertsOf(this.desk, this.wanted, this.look);
    this.plans = plansOf(this.desk, this.orders);
    this.rounds = rounds(this.desk, { priceReached: this.alerts.priceReached, plan: this.plans, askToTap: this.menus.askToTap, betterMoment: this.look.betterMoment, wantedNews: this.wanted.news });
    const way = underWay(this.desk);
    this.phone = phoneNews(this.desk, this.orders, told, way);
    this.chain = chainNews(this.desk, told, way);
  }

  hasAccount = (u: UserRecord): boolean => this.desk.hasAccount(u);
  practising = (u: UserRecord): boolean => this.desk.practising(u);
  /** How long ago they asked for it (milliseconds). */
  practisingFor = (u: UserRecord): number => this.desk.clock() - (u.practisingSince ?? 0);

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

  /** They have tapped something in the app, in a browser that may delete the key a week later. Kept to the hour: that is all it takes to remind them in time. */
  tapped(userId: number): void {
    const { tappedAt = 0, tapAsked } = this.desk.store.user(userId);
    const now = this.desk.clock();
    if (now - tappedAt > HOUR_MS || tapAsked) this.desk.store.update(userId, (x) => Object.assign(x, { tappedAt: now, tapAsked: undefined }));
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
    if (rule && own !== undefined) return isRule(rule, own) ? this.press(u, press.setRule(rule, own)) : this.menus.ruleChoices(u, rule);
    const said = bare(text);
    const [button, another] = said ? buttons.filter((b) => bare(b.text) === said) : [];
    // "Cancel", typed, is for every order that waits, and not only for the last one.
    if (!button || another || (button.data && readPress(button.data)?.kind === 'cancel')) return undefined;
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
        return [{ ...(await this.answerTo(u, intent.topic)), asks, yes, no, rule }];
      }
      case 'yes': {
        const { question, yes, buttons } = this.open(u);
        if (buttons.some((b) => b.style === 'danger')) return [this.menus.askForget(u, true)];
        return [yes ? await this.press(u, yes) : question ? await this.next(u, question) : this.orders.typedYes(u)];
      }
      case 'no': {
        const { question, no = question && press.drop } = this.open(u);
        return no ? [await this.press(u, no)] : this.orders.cancelOpen(u);
      }
      case 'tokens':
        return [this.choose.list(u, this.wanted.offer(u))];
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
      case 'alert':
        return [await this.alerts.setAlert(u, intent)];
      case 'alerts':
        return [this.alerts.alerts(u)];
      case 'want':
        return [this.wanted.want(u, intent.word)];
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
      case 'when': {
        const reply = await this.alerts.whenThere(u, intent);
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
      case 'plans':
        return [this.plans.plans(u)];
      case 'unknown':
        return [this.menus.unknown(u, intent.reason, intent.word, this.wanted.offerFor(u, intent))];
    }
  }

  private answerTo = async (u: UserRecord, topic: Topic): Promise<Reply> => (topic === 'others' ? this.menus.others(u) : this.menus.answer(u, topic));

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
        if (token && wish.pct) return this.alerts.pickWay(u, token, wish.pct);
        return token ? this.alerts.pickAlertLine(u, token) : this.choose.pickCoin(u, { ...wish, purpose });
      case 'plan':
        return token ? this.plans.planNext(u, token, spend, wish.time, practice) : this.choose.pickCoin(u, { ...wish, purpose });
    }
  }

  /** A pressed button. The answer takes the place of the message the button was on, unless that one is to stay. */
  async onButton(userId: number, data: string): Promise<Reply[]> {
    const u = this.desk.store.meet(userId);
    const reply = await this.press(u, data);
    return this.asking(u, [{ ...reply, ...(!answersBelow(data) && { edit: true }) }]);
  }

  private async press(u: UserRecord, data: string): Promise<Reply> {
    const pressed = readPress(data);
    const token = pressed && 'symbol' in pressed ? this.desk.tokenOf(pressed.symbol) : undefined;
    const said = pressed && (await this.forAnyone(u, pressed, token));
    if (said) return said;
    if (!this.desk.ready(u)) return this.menus.welcome(u, this.desk.words(u).noAccount);
    return (pressed && (await this.forMember(u, pressed, token))) ?? this.desk.leadsNowhere(u, pressed && 'symbol' in pressed ? pressed.symbol : undefined);
  }

  /** What may also be pressed by somebody who has neither an account nor pretend money. `token`: the coin it is about, if that one is traded at the moment. */
  private async forAnyone(u: UserRecord, p: Press, token: TokenInfo | undefined): Promise<Reply | undefined> {
    switch (p.kind) {
      case 'menu':
        return this.desk.ready(u) ? this.menus.menu(u) : this.menus.welcome(u);
      case 'language':
        return this.menus.changeLang(u, p.lang);
      case 'practice':
        return p.what === 'off' ? this.menus.leavePractice(u) : p.what === 'top' ? this.menus.addPretendMoney(u) : this.menus.startPractice(u);
      case 'help':
        return this.menus.help(u);
      case 'questions':
        return p.topic ? this.answerTo(u, p.topic) : this.menus.questions(u);
      case 'tokens':
        return this.choose.list(u, this.wanted.offer(u));
      case 'forget':
        return p.sure ? this.menus.forget(u) : this.menus.askForget(u);
      case 'claude':
        return this.desk.o.understand && this.setClaude(u, p.wish);
      case 'wasMe':
        return this.menus.wasMe(u);
      case 'notMe':
        return this.menus.notMe(u);
      // A price is everybody's to know.
      case 'alerts':
        return this.alerts.alerts(u);
      case 'alertFor':
        return token && this.next(u, { purpose: 'alert', token });
      case 'alertBy':
        return token && this.alerts.setAlert(u, { token, pct: Math.abs(p.pct), when: p.pct > 0 ? 'above' : 'below' });
      case 'alertAt':
        return token && this.alerts.setAlert(u, { token, price: p.price }, { sure: true, then: p.then });
      case 'dropAlert':
        this.alerts.drop(u, p.id);
        return this.alerts.alerts(u);
      case 'want':
        return this.wanted.want(u, p.word);
      case 'pick':
        return p.purpose === 'alert' ? this.choose.pickCoin(u, p) : undefined;
      default:
        return undefined;
    }
  }

  private async forMember(u: UserRecord, p: Press, token: TokenInfo | undefined): Promise<Reply | undefined> {
    const w = this.desk.words(u);
    const { hasAccount, hasBook, toMenu } = this.desk;
    switch (p.kind) {
      case 'more':
        return this.menus.more(u);
      case 'balance':
        return this.menus.balance(u);
      case 'eye':
        return this.look.eye(u);
      case 'search':
        return this.look.searched(u);
      case 'deposit':
        return this.menus.deposit(u);
      case 'withdraw':
        return this.menus.withdraw(u);
      case 'wait':
        return hasAccount(u) ? this.waitForCrowd(u.id, p.order) : undefined;
      case 'waitOn':
        return hasAccount(u) ? this.look.waitForCrowd(u, u.waitSum, u.putOff) : undefined;
      case 'stopWaiting':
        return this.look.stopWaiting(u);
      case 'othersJoin': {
        if (!u.practice) return undefined;
        if (p.order) return this.orders.othersJoin(u, p.order, (sum) => this.menus.letOthersJoin(u, sum));
        const sum = this.look.sumToJoin(u);
        if (sum) this.menus.letOthersJoin(u, sum);
        return this.look.eye(u);
      }
      case 'pick':
        return this.choose.pickCoin(u, p);
      case 'buy':
      case 'sell':
        return p.symbol && !token ? undefined : this.next(u, { purpose: p.kind, token });
      case 'buyFor':
        return token && hasBook(u, p.practice) ? this.next(u, { purpose: 'buy', token, spend: p.spend }, p.practice) : undefined;
      case 'sellShare':
        return token && hasBook(u, p.practice) && p.share >= 100 * LEAST_SHARE && p.share <= 100 ? this.next(u, { purpose: 'sell', token, fraction: p.share / 100 }, p.practice) : undefined;
      case 'drop':
        return { text: w.cancelled, buttons: [toMenu(u)] };
      case 'keep':
        return token && { text: w.kept(this.desk.coin(u, token.symbol)), buttons: [toMenu(u)] };
      case 'plans':
        return this.plans.plans(u);
      case 'planFor':
        return token && hasBook(u, p.practice) ? this.next(u, { purpose: 'plan', token, spend: p.spend, time: p.time }, p.practice) : undefined;
      case 'planNow':
        return (await this.plans.offerPlan(u, p.id)).reply;
      case 'skipPlan':
        return { text: w.planSkipped, buttons: [toMenu(u)] };
      case 'dropPlan':
        this.alerts.drop(u, p.id);
        return this.plans.plans(u);
      case 'stopPlan':
        this.alerts.drop(u, p.id);
        return { text: w.planStopped, buttons: [toMenu(u)] };
      case 'rules':
        return this.menus.settings(u);
      case 'rule':
        return this.menus.ruleChoices(u, p.rule);
      case 'setRule':
        return this.menus.setRule(u, p.rule, p.to) ? this.menus.settings(u, w.ruleSet) : undefined;
      case 'cover':
        this.menus.setCover(u, p.on);
        return this.menus.settings(u, w.ruleSet);
      case 'approve':
        return (await this.orders.approvePractice(u.id, p.order)).reply;
      case 'cancel':
        return this.orders.cancel(u, p.order);
      case 'less':
        return (await this.orders.orderLess(u, p.order, p.sum === undefined ? undefined : Number(p.sum))).reply;
      default:
        return undefined;
    }
  }

  // ---------- what the phone screens ask for and report ----------

  /** The phone turns practice on or off, asks for more pretend money, or lets others put in so much each. */
  practice(userId: number, what: 'on' | 'off' | 'top' | { join: number }): void {
    const u = this.desk.store.user(userId);
    if (what === 'off') this.menus.leavePractice(u);
    else if (what === 'top') this.menus.addPretendMoney(u);
    else if (what === 'on') this.menus.startPractice(u);
    else this.menus.letOthersJoin(u, what.join);
  }

  /** A button under one of the bot's own messages opened the phone: make the order it stands for, at the price of now. */
  async offer(userId: number, ask: Ask): Promise<Offer> {
    const u = this.desk.store.user(userId);
    if (!this.desk.hasBook(u, ask.practice === true)) return { reply: { text: this.desk.words(u).noAccount } };
    return ask.plan ? this.plans.offerPlan(u, ask.plan) : ask.less ? this.orders.orderLess(u, ask.less, ask.amount) : this.orders.offerTrade(u, ask);
  }

  /** "Tell me when I am better hidden." An order that was about to be approved is put off until then. `sum`: of a trade that the phone has put together, so much is held back. */
  waitForCrowd(userId: number, orderId?: string, sum?: number): Reply {
    const u = this.desk.store.user(userId);
    const order = orderId ? this.desk.store.order(orderId) : undefined;
    // What was put off is what can still be cancelled. One that is on its way is not.
    const off = order && !order.practice && this.orders.cancel(u, order.id) && order.status === 'cancelled' ? { ...laterOf(u, order), symbol: order.symbol } : undefined;
    // As much as it is worth, whether it is bought or sold.
    return this.look.waitForCrowd(u, off ? Number(order!.side === 'buy' ? order!.sellAmount : order!.expected) : sum, off);
  }

  stopWatching = (userId: number): Reply[] => this.menus.stopWatching(this.desk.store.user(userId));
  stayApart = (userId: number): void => this.menus.stayApart(this.desk.store.user(userId));
  dropPlanned = (userId: number, id: string): void => this.alerts.drop(this.desk.store.user(userId), id);
  /** The wait to be better hidden: for how much, and the end of it. */
  waitsFor = (u: UserRecord) => this.look.waitsFor(u);
  stopWaiting = (userId: number): void => void this.look.stopWaiting(this.desk.store.user(userId));
  /** Whether it can tell of new coins at the moment. */
  hearsOfCoins = (): boolean => this.wanted.hears();
  /** To hear of this coin once AnomaPay trades it. Says in words why not, if it is not so. */
  want(userId: number, typed: string): Reply | undefined {
    const u = this.desk.store.user(userId);
    const reply = this.wanted.want(u, typed);
    return this.wanted.waitsFor(u, comingAs(typed) ?? '') ? undefined : reply;
  }
  setRule = (userId: number, rule: string, value: number | null): boolean => this.menus.setRule(this.desk.store.user(userId), rule, value);
  setCover = (userId: number, on: boolean): void => this.menus.setCover(this.desk.store.user(userId), on);
  openOrder: Ordering['openOrder'] = (userId, orderId) => this.orders.openOrder(userId, orderId);
  approvePractice: Ordering['approvePractice'] = (userId, orderId) => this.orders.approvePractice(userId, orderId);
  /** For a buy made on the phone's own screens: which of the person's limits it goes over, in words. */
  overLimit(userId: number, spend: number, practice: boolean): string | undefined {
    const u = this.desk.store.user(userId);
    return practice ? u.practice && this.orders.overLimit(u, spend, true) : this.orders.overLimit(u, spend, false);
  }
  practiceTrade: Pretend['practiceTrade'] = (userId, side, symbol, units) => this.pretend.practiceTrade(userId, side, symbol, units);
  practiceSend: Pretend['practiceSend'] = (userId, symbol, units, open) => this.pretend.practiceSend(userId, symbol, units, open);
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
  /** What every coin costs, as it is booked here. Always all of them: the question for one would tell which. */
  prices = (): Promise<Record<string, number>> => this.desk.pricesOf(this.desk.chain.tokens.map((token) => token.symbol));
  /** How much money lay in AnomaPay at certain moments: the same list for everybody. */
  marks = (): Mark[] => this.desk.o.crowd?.marks ?? [];

  // ---------- what the chain shows, and what the bot says by itself ----------

  /** `seen`: what the account holds, `steps`: everything it did to get there. Both as just read from the chain. */
  onBalances = (userId: number, seen: Record<string, number>, steps: Step[]): Promise<Reply[]> => this.chain.onBalances(userId, seen, steps);
  onDepositWaiting = (userId: number, waiting: number): Word[] => this.chain.onDepositWaiting(userId, waiting);
  /** Whether a reading with these steps lacks something that the phone has told of. */
  lacks = (userId: number, steps: Step[]): boolean => this.chain.lacks(userId, steps);
  /** Run on a timer. Returns what to say to whom, and what to call once it was said. It never trades. */
  tick = (): Promise<Word[]> => this.rounds.tick();
  /** The same for those who asked to hear of a better moment to trade: whenever the hidden records were counted anew. */
  moments = (): Word[] => this.rounds.moments();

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
