// The stranger on this page, who looks things up: first a made-up example, then the visitor's own
// practice trades from the chat, and for whoever puts an address in, what BNB Chain says about it.
import { CASH_SYMBOL } from '../../src/core/config';
import { percent } from '../../src/core/format';
import type { Lang } from '../../src/core/lang';
import { type Found, lookUp, whatIsThis } from '../../src/core/onlooker';
import type { PriceSource } from '../../src/core/prices';
import type { Book } from '../../src/core/practice';
import type { Step } from '../../src/core/trail';
import { type Seen, caption, cards, commonPot, example, neverUsed, noAnswer, ownTrades, whatIsThere } from './look';
import { chain } from './page';
import { SITE } from './texts';

const POT = chain.forwarderAddress.toLowerCase();
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const pause = (ms: number) => new Promise<void>((ok) => void setTimeout(ok, ms));

export class Stranger {
  private lang: Lang = 'en';
  /** What is shown, in whichever language the page is in. */
  private shown = example;
  /** The address that was asked about last, and how often one was: an answer to an earlier question comes too late. */
  private address = '';
  private asked = 0;
  private busy = false;
  /** The same for the trades in the chat. Whoever has asked about an address since then wants to see that. */
  private turn = 0;
  /** When the last practice trade was made that has been shown here, and whether it still is. */
  private last?: number;
  private own = false;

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
  async traded(book: Book, worth: (symbols: string[]) => Promise<Record<string, number>>, clock: (at: number) => string): Promise<void> {
    const trades = (book.trail ?? []).filter((s): s is Step & Required<Pick<Step, 'paid' | 'got'>> => s.kind === 'trade' && !!s.paid && !!s.got).reverse();
    if (!trades.length || (trades[0].at === this.last && !this.own)) return;
    const me = ++this.turn;
    const prices = await worth(book.positions.map((p) => p.symbol));
    if (me !== this.turn) return;
    this.last = trades[0].at;
    const came = book.given!;
    const now = book.cash + book.positions.reduce((sum, p) => sum + p.amount * (prices[p.symbol] ?? 0), 0);
    const holds = [...book.positions.map(({ symbol, amount }) => ({ symbol, amount })), { symbol: CASH_SYMBOL, amount: book.cash }];
    this.show((lang) => ownTrades(lang, { came, trades: trades.map((t) => ({ ...t, at: clock(t.at) })), holds, change: percent((now / came - 1) * 100) }), true);
  }

  private show(what: (lang: Lang) => Seen, own = false): void {
    this.shown = what;
    this.own = own;
    const seen = what(this.lang);
    el('whose').innerHTML = caption(seen);
    el('answers').innerHTML = cards(this.lang, seen);
    el('answers').style.setProperty('--n', String(seen.rows.length));
    this.drawn();
  }

  private complain(text: string): void {
    el('oops').textContent = text;
    el('oops').classList.toggle('gone', !text);
    el('address').toggleAttribute('aria-invalid', !!text);
  }

  private async search(text: string): Promise<void> {
    const { odd } = SITE[this.lang].look;
    const field = el<HTMLInputElement>('address');
    const pasted = whatIsThis(text);
    if (pasted.is !== 'address') {
      // A secret does not stay in the field for somebody else to see.
      if (pasted.is === 'words' || pasted.is === 'key') field.value = '';
      this.complain(pasted.is === 'length' ? odd.length(text.trim().length - 2) : odd[pasted.is]);
      return;
    }
    const { address } = pasted;
    const me = ++this.asked;
    this.turn++;
    this.complain('');
    field.value = this.address = address;
    // On a phone the keyboard goes, and the answer has room.
    if (matchMedia('(pointer: coarse)').matches) field.blur();
    this.asking(true);
    const [found, prices] = await Promise.all([
      lookUp(address, chain, { past: address !== POT }).catch(() => undefined),
      // Without prices the answer lacks one line, so they are not waited for long.
      Promise.race([this.prices.prices(chain.tokens.map((t) => t.symbol)), pause(3_000)]).then((prices) => prices ?? {}, () => ({})),
    ]);
    if (me !== this.asked) return;
    this.asking(false);
    this.show((lang) => (!found ? noAnswer(lang, address) : address === POT ? commonPot(lang, address, found, prices) : unused(found) ? neverUsed(lang, address) : whatIsThere(lang, address, found, prices)));
    el('find').scrollIntoView();
  }
}

/** Nobody has ever sent anything to it, nor from it. */
const unused = ({ holds, sent, past }: Found): boolean => !holds.length && !sent && !!past && past.since === undefined;
