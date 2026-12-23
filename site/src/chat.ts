// The chat on the web page. This is not a copy of the bot: it runs the same Engine the bot's server
// runs, here in the visitor's browser, with pretend money and live prices. Nothing is sent to a
// server of ours, and everything is forgotten when the page is closed.
import { esc } from '../../miniapp/src/marks';
import { type Button, Engine, type Reply } from '../../src/bot/engine';
import { Records } from '../../src/bot/records';
import { coinLabel, coinOf } from '../../src/core/coins';
import type { CrowdReader } from '../../src/core/crowd';
import type { Lang } from '../../src/core/lang';
import { DexScreenerPrices } from '../../src/core/market';
import { type PriceSource, PracticePrices } from '../../src/core/prices';
import type { Book } from '../../src/core/practice';
import { type Step, lastTrade } from '../../src/core/trail';
import { message } from './message';
import { chain } from './page';
import { SITE } from './texts';

/** The visitor's number in this chat. There is only one person here. */
const ME = 1;
const pause = (ms: number) => new Promise<void>((ok) => void setTimeout(ok, ms));

/**
 * Live prices, which the visitor may push down to see the bot speak up. A coin that has no live
 * price the first time gets an example price and keeps it, so that it never jumps on its own.
 */
class Prices implements PriceSource {
  private live = new DexScreenerPrices(chain);
  private made = new PracticePrices();
  private last = new Map<string, number>();
  private example = new Set<string>();
  private pushed = new Map<string, number>();

  /** True once any price shown was not a live one. */
  get invented(): boolean {
    return this.example.size > 0;
  }

  push(symbol: string, by: number): void {
    this.pushed.set(symbol, (this.pushed.get(symbol) ?? 1) * by);
  }

  async prices(symbols: string[]): Promise<Record<string, number>> {
    const none: Record<string, number> = {};
    const now = await Promise.race([this.live.prices(symbols).catch(() => none), pause(4_000).then(() => none)]);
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
  private store = new Records();
  private prices = new Prices();
  private engine: Engine;
  private busy = false;
  private pushed = false;
  /** Set when the chat was started over: answers still on their way belong to nobody. */
  private over = false;
  /** The number of the last message from the bot. */
  private last = 0;

  constructor(
    private at: { log: HTMLElement; chips: HTMLElement; prices: HTMLElement },
    lang: Lang,
    crowd: CrowdReader,
    /** Called after every answer. `trade` is set when the visitor has just traded. */
    private changed: (trade?: Step) => void,
  ) {
    this.engine = new Engine({ store: this.store, sealer: { seal: (s) => s, fits: () => true }, chain, prices: this.prices, mode: 'practice', crowd });
    this.engine.see(ME, lang);
    this.engine.setZone(ME, Intl.DateTimeFormat().resolvedOptions().timeZone);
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
    this.own('/start');
    await this.answer(() => this.engine.onStart(ME, 'practice'), false);
  }

  /** The chat was started over or the page is drawn anew. */
  stop(): void {
    this.over = true;
  }

  async say(text: string): Promise<void> {
    if (!text.trim() || this.busy) return;
    const mine = this.own(text.trim());
    await this.answer(async () => {
      const replies = await this.engine.onText(ME, text.trim());
      if (replies.some((r) => r.wipe)) mine.remove();
      return replies;
    });
  }

  /** As if the visitor had picked this coin from the bot's list. */
  async pick(symbol: string): Promise<void> {
    if (this.busy) return;
    this.own(coinLabel(coinOf(symbol, this.lang)));
    await this.answer(async () => (await this.engine.onButton(ME, `buy:c:${symbol}`)).map((r) => ({ ...r, edit: false })));
  }

  /** Runs what the bot does on its own: price alerts, stop lines, scheduled buys. */
  async tick(): Promise<void> {
    if (this.busy) return;
    const said = await this.engine.tick().catch(() => []);
    if (this.over) return;
    for (const { reply, told } of said) {
      this.put(reply);
      told();
    }
    if (said.length) this.after();
  }

  // ---------- messages ----------

  private own(text: string): HTMLElement {
    const el = document.createElement('div');
    el.className = 'm me come';
    el.innerHTML = `<span class="t">${esc(text)}</span>`;
    this.add(el);
    return el;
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
    log.scrollTo({ top: tall ? el.offsetTop - log.offsetTop - 12 : log.scrollHeight, behavior: log.children.length > 2 ? 'smooth' : 'auto' });
  }

  private async answer(ask: () => Promise<Reply[]>, wait = true, pressed?: HTMLElement): Promise<void> {
    this.busy = true;
    const before = lastTrade(this.book?.trail ?? []);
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
    } finally {
      // Whatever happened: the box must not stay locked.
      dots.remove();
      this.busy = false;
    }
    if (this.over) return;
    for (const r of replies) this.put(r, r.replaces ? this.message(this.store.order(r.replaces)?.messageId) : r.edit ? pressed : undefined);
    const now = lastTrade(this.book?.trail ?? []);
    this.after(now && now !== before ? now : undefined);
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
    text.innerHTML = message(reply.text, SITE[this.lang].paper.hidden, true);
    for (const b of text.querySelectorAll<HTMLButtonElement>('.say')) b.onclick = () => void this.say(b.dataset.say!);
    el.append(text);
    if (reply.buttons?.length) el.append(this.keys(reply.buttons, el));
    if (instead?.isConnected) {
      instead.replaceWith(el);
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
        // Yellow stays with the one button that moves money.
        if (b.data?.startsWith('ok:')) key.className = 'go';
        key.innerHTML = `<span class="t">${esc(b.text)}</span>`;
        key.onclick = () => {
          if (this.busy) return;
          key.classList.add('pressed');
          void this.answer(() => this.engine.onButton(ME, b.data ?? 'menu'), true, el);
        };
        line.append(key);
      }
      box.append(line);
    }
    return box;
  }

  // ---------- what to try next ----------

  private after(trade?: Step): void {
    this.suggest();
    this.at.prices.textContent = SITE[this.lang].chat[this.prices.invented ? 'made' : 'live'];
    this.changed(trade);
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
    this.at.chips.replaceChildren(
      ...(!traded ? w.first.map(say) : this.pushed ? w.fallen.map(say) : [...(fall ? [chip(w.fall(fall.name, fall.pct), () => void this.push(fall), true)] : []), ...w.traded.map(say)]),
    );
    this.at.chips.scrollLeft = 0;
  }

  /** The coin the visitor bought last, and how far it must fall for the bot to speak up. */
  private canFall(): { symbol: string; name: string; pct: number } | undefined {
    const u = this.store.user(ME);
    const held = [...(u.practice?.positions ?? [])].reverse().find((p) => !p.alerted && p.cost > 0);
    if (!held || u.rules.stopLossPct === null) return undefined;
    return { symbol: held.symbol, name: coinLabel(coinOf(held.symbol, this.lang)), pct: Math.round(u.rules.stopLossPct + 2) };
  }

  private async push(fall: { symbol: string; name: string; pct: number }): Promise<void> {
    if (this.busy) return;
    this.busy = true;
    this.pushed = true;
    const held = this.book!.positions.find((p) => p.symbol === fall.symbol)!;
    const price = (await this.prices.prices([fall.symbol]))[fall.symbol];
    this.busy = false;
    if (this.over || price === undefined) return;
    this.prices.push(fall.symbol, ((1 - fall.pct / 100) * held.cost) / (held.amount * price));
    const note = document.createElement('p');
    note.className = 'aside come';
    note.innerHTML = `<span class="t">${esc(SITE[this.lang].chat.fell(fall.name, fall.pct))}</span>`;
    this.add(note);
    this.suggest();
    await pause(700);
    if (!this.over) await this.tick();
  }
}
