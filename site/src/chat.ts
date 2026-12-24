// The chat on the web page. This is not a copy of the bot: it runs the same Engine the bot's server
// runs, here in the visitor's browser, with pretend money and live prices. Nothing is sent to a
// server of ours, and everything is forgotten when the page is closed.
import { esc } from '../../miniapp/src/marks';
import { newsFor } from '../../src/bot/covers';
import { type Button, Engine, type Reply } from '../../src/bot/engine';
import { Records } from '../../src/bot/records';
import { coinLabel, coinOf } from '../../src/core/coins';
import type { CrowdReader } from '../../src/core/crowd';
import { uncover } from '../../src/core/html';
import type { Lang } from '../../src/core/lang';
import { DexScreenerPrices } from '../../src/core/market';
import { type PriceSource, PracticePrices } from '../../src/core/prices';
import type { Book } from '../../src/core/practice';
import { lastTrade } from '../../src/core/trail';
import { KEY, message, uncoverAll } from './message';
import { chain } from './page';
import { SITE } from './texts';

/** The prices as they are. */
export const live = new DexScreenerPrices(chain);

/** The visitor's number in this chat. There is only one person here. */
const ME = 1;
const pause = (ms: number) => new Promise<void>((ok) => void setTimeout(ok, ms));
/** Set on this device: nothing on a page should move without need. */
export const still = matchMedia('(prefers-reduced-motion: reduce)');

/**
 * Live prices, which the visitor may push down to see the bot speak up. A coin that has no live
 * price the first time gets an example price and keeps it, so that it never jumps on its own.
 */
class Prices implements PriceSource {
  private made = new PracticePrices();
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

  push(symbol: string, by: number): void {
    this.pushed.set(symbol, (this.pushed.get(symbol) ?? 1) * by);
  }

  async prices(symbols: string[]): Promise<Record<string, number>> {
    const none: Record<string, number> = {};
    const now = await Promise.race([live.prices(symbols).catch(() => none), pause(4_000).then(() => none)]);
    const made = await this.made.prices(symbols);
    const out: Record<string, number> = {};
    for (const s of symbols) {
      if (now[s] !== undefined && !this.example.has(s)) this.last.set(s, now[s]);
      else if (!this.last.has(s) && made[s] !== undefined) {
        this.example.add(s);
        this.last.set(s, made[s]);
      }
      const price = this.last.get(s);
      if (price !== undefined) out[s] = price * (this.pushed.get(s) ?? 1);
    }
    return out;
  }
}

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

  constructor(
    private at: { log: HTMLElement; chips: HTMLElement; prices: HTMLElement },
    lang: Lang,
    crowd: CrowdReader,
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
    // An answer that chat is still working on may be a trade: this one speaks after it.
    if (same) this.line = same.line;
    this.engine = new Engine({ store: this.store, sealer: { seal: (s) => s }, chain, prices: this.prices, mode: 'practice', crowd });
    this.engine.see(ME, lang, Intl.DateTimeFormat().resolvedOptions().timeZone);
    // Drawn again in the other language.
    this.engine.setLang(ME, lang);
    at.log.replaceChildren();
    at.chips.replaceChildren();
  }

  /** The language the bot speaks here. The visitor can change it in the chat, as in Telegram. */
  get lang(): Lang {
    return this.store.user(ME).lang ?? 'en';
  }
  get book(): Book | undefined {
    return this.store.user(ME).practice;
  }
  worth = (symbols: string[]) => this.prices.prices(symbols);

  async start(): Promise<void> {
    void this.prices.warm().then(() => this.tell());
    this.own('/start');
    await this.inTurn(() => this.answer(() => this.engine.onStart(ME, 'practice'), false));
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
        for (const { wipe, wipeAlso = [] } of replies) if (wipe) for (const gone of [mine, ...wipeAlso.map((n) => this.typed[n])]) gone.remove();
        return replies;
      }),
    );
  }

  /** As if the visitor had picked this coin from the bot's list. */
  async pick(symbol: string): Promise<void> {
    this.own(coinLabel(coinOf(symbol, this.lang)));
    await this.inTurn(() => this.answer(async () => (await this.engine.onButton(ME, `buy:c:${symbol}`)).map((r) => ({ ...r, edit: false }))));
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
    const said = await this.engine.tick().catch(() => []);
    if (this.over) return;
    for (const { reply, told } of said) {
      // As on a real phone: nobody has asked for this, so it comes covered.
      const { text, explains } = newsFor(this.store.user(ME), reply.text);
      if (explains) this.store.update(ME, (u) => (u.coverTold = true));
      this.put({ ...reply, text });
      told();
    }
    if (said.length) this.after();
  }

  // ---------- messages ----------

  private own(text: string): HTMLElement {
    if (text !== '/start') this.used = true;
    const el = document.createElement('div');
    el.className = 'm me come';
    el.innerHTML = `<span class="t">${esc(text)}</span>`;
    this.add(el);
    return el;
  }

  /** A line that nobody said: what has just happened on this page. */
  private aside(text: string): void {
    const el = document.createElement('p');
    el.className = 'aside come';
    el.innerHTML = `<span class="t">${esc(text)}</span>`;
    this.add(el);
  }

  private add(el: HTMLElement): void {
    const { log } = this.at;
    log.append(el);
    while (log.children.length > 60) log.firstElementChild!.remove();
    this.show(el);
  }

  /** The end of the conversation, or the top of a message that fills the window. */
  private show(el: HTMLElement): void {
    const { log } = this.at;
    const tall = el.offsetHeight > log.clientHeight - 80;
    log.scrollTo({ top: tall ? el.offsetTop - log.offsetTop - 12 : log.scrollHeight, behavior: log.children.length > 2 && !still.matches ? 'smooth' : 'instant' });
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
      this.add(dots);
    }
    let replies: Reply[] = [];
    try {
      // A real answer takes a moment too. This also keeps the text from jumping under the finger.
      [replies] = await Promise.all([ask(), wait ? pause(pressed ? 160 : 420) : undefined]);
    } catch (e) {
      console.error(e);
      replies = [{ text: SITE[this.lang].chat.failed }];
    }
    dots.remove();
    if (this.over) return;
    for (const r of replies) this.put({ ...r, text: uncover(r.text) }, r.replaces ? this.message(this.store.order(r.replaces)?.messageId) : r.edit ? pressed : undefined);
    this.after();
  }

  private message(id: number | undefined): HTMLElement | undefined {
    return this.at.log.querySelector<HTMLElement>(`[data-id="${id}"]`) ?? undefined;
  }

  /** `instead`: the message this one takes the place of. */
  private put(reply: Reply, instead?: HTMLElement): void {
    const el = document.createElement('div');
    el.className = 'msg come';
    el.dataset.id = instead?.dataset.id ?? String(++this.last);
    if (reply.card) this.store.updateOrder(reply.card, (o) => (o.messageId = Number(el.dataset.id)));
    const text = document.createElement('div');
    text.className = 'm bot';
    text.innerHTML = message(reply.text, SITE[this.lang].paper, true);
    for (const b of text.querySelectorAll<HTMLButtonElement>('.veil')) b.onclick = () => uncoverAll(text);
    for (const b of text.querySelectorAll<HTMLButtonElement>('.say')) b.onclick = () => void this.say(b.dataset.say!);
    el.append(text);
    if (reply.buttons?.length) el.append(this.keys(reply.buttons, el));
    if (instead?.isConnected) {
      this.swap(instead, () => (instead.replaceWith(el), el));
      if (!el.nextElementSibling) this.show(el);
    } else this.add(el);
  }

  private keys(rows: Button[][], el: HTMLElement): HTMLElement {
    const box = document.createElement('div');
    box.className = 'keys';
    for (const row of rows) {
      const line = document.createElement('div');
      for (const b of row) {
        const key = document.createElement('button');
        key.type = 'button';
        key.className = KEY[b.style ?? 'plain'];
        key.innerHTML = `<span class="t">${esc(b.text)}</span>`;
        key.onclick = () => {
          // One press for each message at a time: the second one of a double click asks for nothing new.
          if (box.dataset.pressed) return;
          box.dataset.pressed = '1';
          this.used = true;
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

  private after(): void {
    this.suggest();
    this.tell();
    this.changed();
  }

  /** What kind of prices these are, over the chat, and once in it when they are not the real ones. */
  private tell(): void {
    if (this.over) return;
    const w = SITE[this.lang].chat;
    const { kind } = this.prices;
    this.at.prices.textContent = w.prices[kind];
    if (kind !== 'made' || this.warned) return;
    this.warned = true;
    this.aside(w.madeUp);
  }

  private suggest(): void {
    const w = SITE[this.lang].chat;
    const traded = lastTrade(this.book?.trail ?? []);
    const chip = (text: string, act: () => void, special = false) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      if (special) b.className = 'special';
      b.onclick = act;
      return b;
    };
    const say = (text: string) => chip(text, () => void this.say(text));
    const fall = this.canFall();
    const { chips } = this.at;
    this.swap(chips, () => {
      chips.replaceChildren(
        ...(!traded ? w.first.map(say) : this.pushed ? w.fallen.map(say) : [...(fall ? [chip(w.fall(fall.name, fall.pct), () => void this.push(fall), true)] : []), ...w.traded.map(say)]),
      );
      return chips;
    });
    chips.scrollLeft = 0;
  }

  /** The coin the visitor bought last, and how far it must fall for the bot to speak up. */
  private canFall(): { symbol: string; name: string; pct: number } | undefined {
    const u = this.store.user(ME);
    const held = [...(u.practice?.positions ?? [])].reverse().find((p) => !p.alerted && p.cost > 0);
    if (!held || u.rules.stopLossPct === null) return undefined;
    return { symbol: held.symbol, name: coinLabel(coinOf(held.symbol, this.lang)), pct: Math.round(u.rules.stopLossPct + 2) };
  }

  private push(fall: { symbol: string; name: string; pct: number }): Promise<void> {
    return this.inTurn(async () => {
      const held = this.book?.positions.find((p) => p.symbol === fall.symbol);
      const price = (await this.prices.prices([fall.symbol]))[fall.symbol];
      // Pressed twice, or sold in the meantime.
      if (this.over || this.pushed || !held || price === undefined) return;
      this.pushed = true;
      this.prices.push(fall.symbol, ((1 - fall.pct / 100) * held.cost) / (held.amount * price));
      this.aside(SITE[this.lang].chat.fell(fall.name, fall.pct));
      this.suggest();
      await pause(700);
      if (!this.over) await this.look();
    });
  }
}
