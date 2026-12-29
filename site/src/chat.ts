// The chat on the web page. This is not a copy of the bot: it runs the same Engine the bot's server
// runs, here in the visitor's browser, with pretend money and live prices. Nothing is sent to a
// server of ours, and everything is forgotten when the page is closed.
import { bound, esc, icon } from '../../miniapp/src/marks';
import { coveredFor } from '../../src/bot/covers';
import { type Button, Engine, type Reply } from '../../src/bot/engine';
import { sameAgain } from '../../src/bot/ordering';
import { press } from '../../src/bot/presses.js';
import { type Order, Records } from '../../src/bot/records';
import { coinLabel, coinOf } from '../../src/core/coins';
import { SNAPSHOT_AT } from '../../src/core/config';
import type { CrowdReader } from '../../src/core/crowd';
import { uncover } from '../../src/core/html';
import type { Lang } from '../../src/core/lang';
import { DexScreenerPrices } from '../../src/core/market';
import { pause } from '../../src/core/patience';
import type { Book } from '../../src/core/practice';
import { type PriceSource, MadeUpPrices } from '../../src/core/prices';
import { lastTrade } from '../../src/core/trail';
import { KEY, message, uncoverAll } from './message';
import { FALL, type Fall, chain } from './page';
import { SITE } from './texts';

/** The prices as they are. */
export const live = new DexScreenerPrices(chain);

/** The visitor's number in this chat. There is only one person here. */
const ME = 1;
/** A text as it stands in a bubble or on a button. */
const written = (text: string) => `<span class="t">${bound(esc(text))}</span>`;
/** Set on this device: nothing on a page should move without need. */
export const still = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Live prices, which the visitor may push down to see the bot speak up. A coin that has no live
 * price the first time gets an example price and keeps it, so that it never jumps on its own.
 */
class Prices implements PriceSource {
  private made = new MadeUpPrices();
  private last = new Map<string, number>();
  private example = new Set<string>();
  private pushed = new Map<string, number>();
  private reached = false;

  /** What may be said about them: nothing yet, all of them live, or some made up for this page. */
  get kind(): 'none' | 'live' | 'made' {
    return this.example.size ? 'made' : this.reached || this.last.size ? 'live' : 'none';
  }

  /** Asks for the whole list ahead of the first question, which is then answered at once. */
  async warm(): Promise<void> {
    const now = await live.prices(chain.tokens.map((t) => t.symbol)).catch(() => ({}));
    this.reached = Object.keys(now).length > 0;
  }

  coinAt = (pool: string): string | undefined => live.coinAt(pool);

  push(symbol: string, by: number): void {
    this.pushed.set(symbol, (this.pushed.get(symbol) ?? 1) * by);
  }

  /** What was said last, without asking anybody. */
  get told(): Record<string, number> {
    return Object.fromEntries([...this.last].map(([symbol, price]) => [symbol, price * (this.pushed.get(symbol) ?? 1)]));
  }

  async prices(symbols: string[]): Promise<Record<string, number>> {
    const none: Record<string, number> = {};
    const now = await Promise.race([live.prices(symbols).catch(() => none), pause(4_000).then(() => none)]);
    const made = await this.made.prices(symbols);
    for (const s of symbols)
      if (now[s] !== undefined && !this.example.has(s)) this.last.set(s, now[s]);
      else if (!this.last.has(s) && made[s] !== undefined) {
        this.example.add(s);
        this.last.set(s, made[s]);
      }
    const { told } = this;
    return Object.fromEntries(symbols.flatMap((s) => (told[s] === undefined ? [] : [[s, told[s]]])));
  }
}

/** What is worth doing next, in the order in which it is worth doing. `need`: an order that a wished-for fall waits for. `read`: what the bot has found out about a sale. `joins`: the bot warns, because the money has only just come in. */
type Next = 'order' | 'joins' | 'approve' | 'need' | 'sell' | 'read' | 'others' | 'fall' | 'look';
/** What is told stands further up: in the last message, or above the chat. */
const UP = new Set<Next>(['joins', 'approve', 'need', 'sell', 'read', 'others']);

export class Chat {
  private store: Records;
  private prices: Prices;
  private engine: Engine;
  /** Answers come one after the other, the way Telegram hands messages to the bot. A line sent meanwhile waits its turn. */
  private line: Promise<void> = Promise.resolve();
  private waiting = 0;
  private pushed: boolean;
  /** Nothing is shown here any more. "gone": the chat was started over, so what still waits its turn is dropped. "handed": another one goes on with the same money. */
  private over?: 'gone' | 'handed';
  /** The number of the last message from the bot. */
  private last = 0;
  /** What the visitor typed. */
  private typed: HTMLElement[] = [];
  /** The visitor has done something here. */
  private used: boolean;
  /** They were told that these are example prices. */
  private warned = false;
  /** They have seen this chat the way others see it. */
  private looked: boolean;
  /** What the button says with which the last card offers to have others put in as much. */
  private early?: string;
  /** They asked for a fall before they had anything that could fall. */
  private wished: boolean;
  /** What the line above the chips says, and what it says no more: whoever did something else than that knows their way. */
  private next?: Next;
  private enough?: Next;

  constructor(
    private at: { log: HTMLElement; guide: HTMLElement; chips: HTMLElement; prices: HTMLElement },
    lang: Lang,
    crowd: Pick<CrowdReader, 'marks'>,
    /** Where the bot is in Telegram, once somebody answers there. */
    bot: string | undefined,
    /** Called after every answer. */
    private changed: () => void,
    /** The chat before the page was drawn in another language. The same person goes on, with their money, trades and alerts. */
    before?: Chat,
  ) {
    const same = before?.used ? before : undefined;
    if (before) before.over = same ? 'handed' : 'gone';
    this.store = same?.store ?? new Records();
    this.prices = same?.prices ?? new Prices();
    this.pushed = same?.pushed ?? false;
    this.used = same !== undefined;
    this.looked = same?.looked ?? false;
    this.wished = same?.wished ?? false;
    // An answer that chat is still working on may be a trade: this one speaks after it.
    if (same) this.line = same.line;
    this.engine = new Engine({ store: this.store, sealer: { seal: (s) => s }, chain, prices: this.prices, mode: 'practice', crowd, onPage: { bot }, oldList: () => SNAPSHOT_AT });
    this.engine.see(ME, lang, Intl.DateTimeFormat().resolvedOptions().timeZone);
    // Drawn again in the other language.
    this.engine.setLang(ME, lang);
    for (const part of [at.log, at.guide, at.chips]) part.replaceChildren();
    if (same) this.use();
  }

  /** The language the bot speaks here. The visitor can change it in the chat, as in Telegram. */
  get lang(): Lang {
    return this.store.user(ME).lang ?? 'en';
  }
  get book(): Book | undefined {
    return this.store.user(ME).practice;
  }
  /** The prices this chat last went by, with the fall that the visitor made. */
  get rates(): Record<string, number> {
    return this.prices.told;
  }

  async start(): Promise<void> {
    void this.prices.warm().then(() => this.steady(() => this.tell()));
    this.own('/start');
    await this.inTurn(() => this.answer(async () => [...(await this.engine.onStart(ME, 'practice')), ...(await this.anew())], false));
  }

  /** What still waited for a yes in the chat before this one is asked for again: its card was in the other language, and has gone with it. */
  private async anew(): Promise<Reply[]> {
    const cards: Reply[] = [];
    for (const order of this.open()) {
      await this.engine.onButton(ME, `no:${order.id}`);
      cards.push(...(await this.engine.onButton(ME, sameAgain(this.store.user(ME), order))));
    }
    return cards;
  }

  /** The chat is started over. */
  stop(): void {
    this.over = 'gone';
  }

  async say(text: string): Promise<void> {
    const line = text.trim();
    if (!line) return;
    const mine = this.own(line);
    await this.inTurn(() =>
      this.answer(async () => {
        const replies = await this.engine.onText(ME, line, this.typed.push(mine) - 1);
        for (const { wipe, wipeAlso = [] } of replies) if (wipe) for (const gone of [mine, ...wipeAlso.map((n) => this.typed[n])]) gone?.remove();
        return replies;
      }),
    );
  }

  /** As if the visitor had picked this coin from the bot's list. */
  async pick(symbol: string): Promise<void> {
    this.own(coinLabel(coinOf(symbol, this.lang)));
    await this.inTurn(() => this.answer(async () => (await this.engine.onButton(ME, `buy:c:${symbol}`)).map((r) => ({ ...r, edit: false }))));
  }

  /** What would fall if the visitor asked for it, bought or not. Nothing, once something has fallen, or when the bot was told to say nothing about it. */
  get falls(): Fall | undefined {
    if (this.pushed || this.store.user(ME).rules.stopLossPct === null) return undefined;
    return this.canFall() ?? FALL;
  }

  /** The visitor wants to see the bot speak first. What they do not have yet they order now, and approve themselves; then it falls. */
  async drop(): Promise<void> {
    const fall = this.canFall();
    if (fall) return this.push(fall);
    if (!this.falls) return;
    // Pressed twice, and the order is on its way.
    const again = this.wished && this.waiting > 0;
    this.wished = true;
    if (!again && !this.open().length) return this.say(SITE[this.lang].chat.first[0]);
    this.steady(() => this.suggest(false));
  }

  /** The visitor looks at all of this the way others see it. */
  others(): void {
    this.looked = true;
    this.steady(() => this.suggest(false));
  }

  /** Runs what the bot does on its own: price alerts, stop lines, scheduled buys. */
  async tick(): Promise<void> {
    if (!this.waiting) await this.inTurn(() => this.look());
  }

  private inTurn(act: () => Promise<void>): Promise<void> {
    this.waiting++;
    return (this.line = this.line.then(() => (this.over === 'gone' ? undefined : act())).catch((e) => console.error(e)).finally(() => this.waiting--));
  }

  private async look(): Promise<void> {
    const said = await this.engine.tick().catch((e) => (console.error(e), []));
    if (this.over || !said.length) return;
    const put = this.steady(() => said.map(({ reply, told }) => {
      // As on a real phone: nobody has asked for this, so it comes covered.
      const { text, explains } = coveredFor(this.store.user(ME), reply.text);
      if (explains) this.store.update(ME, (u) => (u.coverTold = true));
      const el = this.put({ ...reply, text });
      told();
      return el;
    }));
    this.after(false, put);
  }

  /** From here on somebody talks with the bot, so its answers are read out. Its greeting would only talk into what is being read. */
  private use(): void {
    this.used = true;
    for (const part of [this.at.log, this.at.guide]) part.ariaLive = 'polite';
  }

  // ---------- messages ----------

  private own(text: string): HTMLElement {
    if (text !== '/start') this.use();
    const el = document.createElement('div');
    el.className = 'm me come';
    el.innerHTML = written(text);
    this.show(this.add(el));
    return el;
  }

  /** A line that nobody said: what has just happened on this page. */
  private aside(text: string): HTMLElement {
    const el = document.createElement('p');
    el.className = 'aside come';
    el.innerHTML = written(text);
    return this.add(el);
  }

  private add(el: HTMLElement): HTMLElement {
    const { log } = this.at;
    log.append(el);
    while (log.children.length > 60) log.firstElementChild!.remove();
    return el;
  }

  /**
   * Changes something in the chat or around it, and leaves it where it stood. When messages and the parts below them
   * change in the same breath, WebKit comes out at the top of the chat, or close to it.
   */
  private steady<T>(change: () => T): T {
    const { log } = this.at;
    const at = log.scrollTop;
    const made = change();
    if (log.scrollTop < at) log.scrollTop = at;
    return made;
  }

  /** The end of the conversation, or the top of a message that fills the window. Of an order the button counts, which stands at its end. */
  private show(el: HTMLElement): void {
    const { log } = this.at;
    const begins = log.children.length < 3;
    const tall = el.offsetHeight > log.clientHeight - 80 && !el.querySelector('.go');
    log.scrollTo({ top: begins ? 0 : tall ? el.offsetTop - log.offsetTop - 26 : log.scrollHeight, behavior: begins || still.matches ? 'instant' : 'smooth' });
  }

  /** Whoever goes by keyboard stays where they were when buttons are put in the place of others. */
  private swap(from: HTMLElement, put: () => HTMLElement): void {
    const here = from.contains(document.activeElement);
    const to = put();
    if (here) to.querySelector('button')?.focus({ preventScroll: true });
  }

  private async answer(ask: () => Promise<Reply[]>, wait = true, pressed?: HTMLElement): Promise<void> {
    const dots = document.createElement('div');
    if (!pressed && wait) {
      dots.className = 'm bot typing';
      dots.setAttribute('aria-label', SITE[this.lang].chat.typing);
      dots.innerHTML = '<i></i><i></i><i></i>';
      this.show(this.add(dots));
    }
    let replies: Reply[] = [];
    try {
      // A real answer takes a moment too. This also keeps the text from jumping under the finger.
      [replies] = await Promise.all([ask(), wait ? pause(pressed ? 160 : 420) : undefined]);
    } catch (e) {
      console.error(e);
      replies = [{ text: SITE[this.lang].chat.failed }];
    }
    if (this.over) return dots.remove();
    this.after(true, this.steady(() => {
      dots.remove();
      return replies.map((r) => this.put({ ...r, text: uncover(r.text) }, r.replaces ? this.message(this.store.order(r.replaces)?.messageId) : r.edit ? pressed : undefined));
    }));
  }

  private message(id: number | undefined): HTMLElement | undefined {
    return this.at.log.querySelector<HTMLElement>(`[data-id="${id}"]`) ?? undefined;
  }

  /** `instead`: the message this one takes the place of. */
  private put(reply: Reply, instead?: HTMLElement): HTMLElement {
    const el = document.createElement('div');
    el.className = 'msg come';
    el.dataset.id = instead?.dataset.id ?? String(++this.last);
    if (reply.card) {
      this.store.updateOrder(reply.card, (o) => (o.messageId = Number(el.dataset.id)));
      this.early = reply.buttons?.flat().find((b) => b.data === press.othersJoin(reply.card))?.text;
    }
    const text = document.createElement('div');
    text.className = 'm bot';
    text.innerHTML = message(reply.text, SITE[this.lang].paper, true);
    for (const b of text.querySelectorAll<HTMLButtonElement>('.veil')) b.onclick = () => uncoverAll(text);
    for (const b of text.querySelectorAll<HTMLButtonElement>('.say')) b.onclick = () => void this.say(b.dataset.say!);
    el.append(text);
    if (reply.buttons?.length) el.append(this.keys(reply.buttons, el));
    if (!instead?.isConnected) return this.add(el);
    this.swap(instead, () => (instead.replaceWith(el), el));
    return el;
  }

  private keys(rows: ReadonlyArray<readonly Button[]>, el: HTMLElement): HTMLElement {
    const box = document.createElement('div');
    box.className = 'keys';
    for (const row of rows) {
      const line = document.createElement('div');
      for (const b of row) {
        const key = document.createElement('button');
        key.type = 'button';
        key.className = KEY[b.style ?? 'plain'];
        key.innerHTML = written(b.text);
        key.onclick = () => {
          // One press for each message at a time: the second one of a double click asks for nothing new.
          if (box.dataset.pressed) return;
          box.dataset.pressed = '1';
          this.use();
          key.classList.add('pressed');
          void this.inTurn(() => this.answer(() => this.engine.onButton(ME, b.data ?? 'menu'), true, el)).then(() => {
            delete box.dataset.pressed;
            key.classList.remove('pressed');
          });
        };
        line.append(key);
      }
      box.append(line);
    }
    return box;
  }

  // ---------- what to try next ----------

  /** `acted`: the visitor did something, and this is the answer. `put`: what has just come into the chat, or taken the place of something there. */
  private after(acted: boolean, put: HTMLElement[]): void {
    this.steady(() => (this.suggest(acted), this.tell()));
    // Only now, when the parts below have the heights they keep. What has changed further up stays where it is.
    const last = put.find((el) => el.isConnected && (!el.nextElementSibling || el.nextElementSibling.matches('.aside')));
    if (last) this.show(last);
    this.changed();
    if (!this.wished || this.open().length) return;
    this.wished = false;
    // Bought, so it falls, once there was time to read that. Or the order was called off, and nothing does.
    const fall = this.canFall();
    if (fall) void pause(1_600).then(() => this.push(fall));
  }

  /** What kind of prices these are, over the chat, and once in it when they are not the real ones. */
  private tell(): void {
    if (this.over) return;
    const w = SITE[this.lang].chat;
    const { kind } = this.prices;
    this.at.prices.innerHTML = bound(w.prices[kind]);
    if (kind !== 'made' || this.warned) return;
    this.warned = true;
    this.aside(w.madeUp);
  }

  /** The orders that wait for a yes. */
  private open(): Order[] {
    return this.store.pending(ME).filter((o) => o.expiresAt > Date.now());
  }

  /** What there is to see here that the visitor has not seen yet. */
  private step(): Next {
    const order = this.open().at(-1);
    // Of a sale the bot has more to say than of a purchase: it knows what was bought before.
    if (order) return this.wished ? 'need' : order.side === 'sell' ? 'read' : this.early ? 'joins' : 'approve';
    if (!lastTrade(this.book?.trail ?? [])) return 'order';
    // The coin has fallen, and the bot has asked whether to sell it.
    if (this.pushed && this.book?.positions.some((p) => p.alerted)) return 'sell';
    if (!this.looked) return 'others';
    return this.canFall() ? 'fall' : 'look';
  }

  private suggest(acted: boolean): void {
    const w = SITE[this.lang].chat;
    const { chips, guide } = this.at;
    const next = this.step();
    if (acted && next === this.next) this.enough = next;
    this.next = next;
    const says = next === this.enough ? undefined : next;
    const line = says ? `<span class="t">${bound(says === 'joins' ? w.guide.joins(this.early!) : w.guide[says])}</span>` : '';
    guide.innerHTML = says === 'look' ? `<a href="#seen">${line}${icon('down', 17)}</a>` : says && UP.has(says) ? line + icon('up', 17) : line;

    const chip = (text: string, act: () => void, kind = '') => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = bound(esc(text));
      b.className = kind;
      b.onclick = act;
      return b;
    };
    const say = (text: string) => chip(text, () => void this.say(text));
    const fall = this.canFall();
    this.swap(chips, () => {
      const suggested = (!lastTrade(this.book?.trail ?? []) ? w.first : this.pushed ? w.fallen : w.traded).map(say);
      if (fall) suggested.unshift(chip(w.fall(this.nameOf(fall), fall.pct), () => void this.push(fall), 'special'));
      // The one that the line above is about.
      if (says === 'order' || says === 'fall') suggested[0]?.classList.add('now');
      chips.replaceChildren(...suggested);
      return chips;
    });
    chips.scrollLeft = 0;
  }

  private nameOf(fall: Fall): string {
    return coinLabel(coinOf(fall.symbol, this.lang));
  }

  /** The coin the visitor bought last, and how far it must fall for the bot to speak up. This can be tried once. */
  private canFall(): Fall | undefined {
    if (this.pushed) return undefined;
    const u = this.store.user(ME);
    const held = [...(u.practice?.positions ?? [])].reverse().find((p) => !p.alerted && p.cost > 0);
    if (!held || u.rules.stopLossPct === null) return undefined;
    return { symbol: held.symbol, pct: Math.round(u.rules.stopLossPct + 2) };
  }

  private push(fall: Fall): Promise<void> {
    return this.inTurn(async () => {
      const held = this.book?.positions.find((p) => p.symbol === fall.symbol);
      const price = (await this.prices.prices([fall.symbol]))[fall.symbol];
      // Pressed twice, or sold in the meantime.
      if (this.over || this.pushed || !held || price === undefined) return;
      this.pushed = true;
      this.prices.push(fall.symbol, ((1 - fall.pct / 100) * held.cost) / (held.amount * price));
      this.after(true, [this.aside(SITE[this.lang].chat.fell(this.nameOf(fall), fall.pct))]);
      await pause(700);
      if (!this.over) await this.look();
    });
  }
}
