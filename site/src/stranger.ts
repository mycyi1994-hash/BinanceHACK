// The stranger on this page, who looks things up: first a made-up example, then the visitor's own
// practice trades from the chat, and for whoever puts an address in, what BNB Chain says about it.
import { bound } from '../../miniapp/src/marks';
import { CASH_SYMBOL } from '../../src/core/config';
import { inOnePiece, percent } from '../../src/core/format';
import type { Lang } from '../../src/core/lang';
import { type Found, lookUp, whatIsThis } from '../../src/core/onlooker';
import { pause } from '../../src/core/patience';
import type { Book } from '../../src/core/practice';
import type { PriceSource } from '../../src/core/prices';
import type { Step } from '../../src/core/trail';
import { type Seen, caption, cards, commonPot, example, noAnswer, ownTrades, whatIsThere } from './look';
import { chain } from './page';
import { SITE } from './texts';

const POT = chain.forwarderAddress.toLowerCase();
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

export class Stranger {
  private lang: Lang = 'en';
  /** What is shown, in whichever language the page is in. */
  private shown = example;
  /** The address that was asked about last, and how often one was: an answer to an earlier question comes too late. */
  private address = '';
  private asked = 0;
  private busy = false;
  /** When the last practice trade was made that has been shown here, and whether it still is. */
  private last?: number;
  private own = false;
  /** What stands over the two answers. */
  private caption = '';

  constructor(
    /** Prices as they are, also where the visitor has pushed one down in the chat. */
    private prices: PriceSource,
    /** Leads up to the chat, and buys something there. */
    private tryIt: () => void,
    /** Called after something new was drawn. */
    private drawn: () => void,
  ) {}

  /** The page has just been drawn, for the first time or in another language. */
  begin(lang: Lang): void {
    this.lang = lang;
    this.caption = '';
    const field = el<HTMLInputElement>('address');
    field.value = this.address;
    el<HTMLFormElement>('find').onsubmit = (e) => {
      e.preventDefault();
      void this.search(field.value);
    };
    // What was put in before gives way to what is pasted next.
    field.onfocus = () => field.select();
    field.oninput = () => this.complain('');
    el('pot').onclick = () => {
      field.value = chain.forwarderAddress;
      void this.search(field.value);
    };
    el('whose').onclick = (e) => {
      if ((e.target as Element).closest('#tryit')) this.tryIt();
    };
    this.asking(this.busy);
    this.show(this.shown, this.own);
  }

  private asking(busy: boolean): void {
    this.busy = busy;
    el('go').setAttribute('aria-busy', String(busy));
  }

  /** The chat was started over. */
  forget(): void {
    this.last = undefined;
    if (this.own) this.show(example);
  }

  /** Something has happened in the chat. Whatever was looked up here stays until there is a new trade. */
  traded(book: Book, prices: Record<string, number>, clock: (at: number) => string): void {
    const trades = (book.trail ?? []).filter((s): s is Step & Required<Pick<Step, 'paid' | 'got'>> => s.kind === 'trade' && !!s.paid && !!s.got).reverse();
    const [newest] = trades;
    if (!newest || (newest.at === this.last && !this.own)) return;
    this.last = newest.at;
    const came = book.given!;
    const now = book.cash + book.positions.reduce((sum, p) => sum + p.amount * (prices[p.symbol] ?? 0), 0);
    const holds = [...book.positions.map(({ symbol, amount }) => ({ symbol, amount })), { symbol: CASH_SYMBOL, amount: book.cash }];
    this.show((lang) => ownTrades(lang, { came, trades: trades.map((t) => ({ ...t, at: clock(t.at) })), holds, change: percent((now / came - 1) * 100) }), true);
  }

  /** `more`: only what was still missing is new, so nothing is drawn as if for the first time. */
  private show(what: (lang: Lang) => Seen, own = false, more = false): void {
    this.shown = what;
    this.own = own;
    const seen = what(this.lang);
    // It is read out when it changes, and this happens after every answer in the chat. What the page begins with is no news.
    const over = caption(seen);
    if (this.caption) el('whose').ariaLive = 'polite';
    if (over !== this.caption) el('whose').innerHTML = this.caption = over;
    el('answers').innerHTML = cards(this.lang, seen);
    if (!more) this.drawn();
  }

  private complain(text: string): void {
    el('oops').innerHTML = bound(text);
    el('address').setAttribute('aria-invalid', String(!!text));
  }

  private async search(text: string): Promise<void> {
    const { odd } = SITE[this.lang].look;
    const field = el<HTMLInputElement>('address');
    const pasted = whatIsThis(text);
    if (pasted.is !== 'address') {
      // A secret does not stay in the field for somebody else to see.
      if (pasted.is === 'words' || pasted.is === 'key') field.value = '';
      this.complain(pasted.is === 'length' ? odd.length(inOnePiece(text).length - 2) : odd[pasted.is]);
      return;
    }
    const { address } = pasted;
    const me = ++this.asked;
    this.complain('');
    field.value = this.address = address;
    // On a phone the keyboard goes, and the answer has room.
    if (matchMedia('(pointer: coarse)').matches) field.blur();
    this.asking(true);
    // Without prices the answer lacks one line, so they are not waited for long.
    const priced: Promise<Record<string, number>> = Promise.race([this.prices.prices(chain.tokens.map((t) => t.symbol)), pause(3_000)]).then((prices) => prices ?? {}, () => ({}));
    let told = false;
    const tell = (what: (lang: Lang) => Seen) => {
      this.show(what, false, told);
      // Whoever has gone elsewhere since is not called back.
      const { top, bottom } = el('find').getBoundingClientRect();
      if (!told && bottom > 0 && top < innerHeight) el('find').scrollIntoView();
      told = true;
    };
    // What lies there now is known at once. What it did before takes some seconds.
    const first = (now: Found) => void priced.then((prices) => me === this.asked && this.busy && tell((lang) => whatIsThere(lang, address, now, prices, true)));
    const [found, prices] = await Promise.all([lookUp(address, chain, { past: address !== POT, first }).catch(() => undefined), priced]);
    if (me !== this.asked) return;
    this.asking(false);
    tell((lang) => (!found ? noAnswer(lang, address) : (address === POT ? commonPot : whatIsThere)(lang, address, found, prices)));
  }
}
