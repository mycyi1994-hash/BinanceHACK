// The big number with its own number pad: used for trading and for sending. It never guesses.
// What a finger types is taken digit by digit; what is pasted is taken only if it is plainly a
// number. And what is shown is what is used.
import { type TokenInfo, CASH_SYMBOL, exactUnits, fromUnits, numberOf, parseAmount, toUnits } from '../../src/core/config';
import { commas, held, plain } from '../../src/core/format';
import { MOST, ROUND_AMOUNTS, asTyped, isNearlyAll, nearlyAll } from '../../src/core/hiding';
import { textOf } from '../../src/core/html';
import type { Page } from './nav';
import { type Balances, type Wanted, isTied } from './purse';
import { t } from './state';
import { buzz } from './telegram';
import { bound, coin, esc, fit, heldInRow, icon, label, owned, pill, sentences, side, signsOf } from './ui';

/** Longer numbers do not fit, and nobody means them. */
const MAX_LENGTH = 16;

export class Amount {
  /** What is shown, without thousands separators. */
  text = '';
  /** "Everything": the wallet works out how much that is once it knows the fee. */
  all = false;
  /** The exact value behind a rounded one that a button put there. */
  private exact?: bigint;
  /** Something was pasted that is not plainly a number. */
  odd = false;

  constructor(readonly token: TokenInfo) {}

  clear(): void {
    this.text = '';
    this.all = this.odd = false;
    this.exact = undefined;
  }

  /**
   * One key of the pad or the keyboard, in place of what stands between `from` and `to`. Returns
   * where the cursor belongs afterwards.
   */
  key(k: string, from = this.text.length, to = from): number {
    // The first press after something that is no number only takes that away again.
    if (this.odd && k === 'del') return (this.odd = false), this.text.length;
    this.all = this.odd = false;
    this.exact = undefined;
    const [before, after] = [this.text.slice(0, from), this.text.slice(to)];
    if (k === 'del') {
      const start = from === to ? Math.max(0, from - 1) : from;
      const rest = this.text.slice(0, start) + after;
      // What is left of "1.5" without its 1 is 0.5, and of "1006" it is 6.
      this.text = rest === '.' ? '' : rest.replace(/^\./, '0.').replace(/^0+(?=\d)/, '');
      return Math.max(0, start + this.text.length - rest.length);
    }
    let typed = k;
    if (k === '.') {
      if ((before + after).includes('.')) return from;
      if (!before) typed = '0.';
    }
    // Zeros in front give way to the digit after them.
    const next = (before + typed + after).replace(/^0+(?=\d)/, '');
    // No more decimals than the coin has.
    if (next.length > MAX_LENGTH || (next.split('.')[1]?.length ?? 0) > Math.min(this.token.decimals, 8)) return from;
    this.text = next;
    return Math.max(0, next.length - after.length);
  }

  /** Puts an exact amount there, for example from "25%"; people see it rounded down. */
  set(units: bigint, all = false): void {
    this.text = units > 0n ? shown(units, this.token) : '';
    this.exact = units;
    this.all = all;
    this.odd = false;
  }

  /** Takes a typed or pasted text as a whole. "2,5" is refused, not read as 2.5 or 25. */
  read(raw: string): void {
    this.all = false;
    this.exact = undefined;
    // "５９.８" is written as in Korean and Japanese texts. ".5" and "57." leave no doubt either.
    const said = raw.normalize('NFKC').trim().replace(/^\.(?=\d)/, '0.').replace(/(\d)\.$/, '$1');
    if (said === '') return this.clear();
    try {
      const text = exactUnits(parseAmount(said, this.token.decimals), this.token.decimals);
      // Too long to be shown in full. Decimals can be cut off; a number cannot lose its last digits.
      if (text.replace(/\..*/, '').length > MAX_LENGTH) throw new Error('too long');
      this.text = text.slice(0, MAX_LENGTH).replace(/\.$/, '');
      this.odd = false;
    } catch {
      this.odd = true;
    }
  }

  get units(): bigint {
    if (this.exact !== undefined) return this.exact;
    return this.text === '' ? 0n : parseAmount(this.text.replace(/\.$/, ''), this.token.decimals);
  }
}

/**
 * At most four decimals, and none that a large number has no room for. But of less than one as many as a
 * balance is written with: "You have 0.01136" must not turn into 0.0113. Of an amount so small that
 * nothing would be left of it, all of them.
 */
function shown(units: bigint, token: TokenInfo): string {
  const n = numberOf(units, token);
  const room = MAX_LENGTH - '.'.length - String(units / 10n ** BigInt(token.decimals)).length;
  const decimals = n < 1 && n >= 1e-4 ? held.amount(n).length - '0.'.length : Math.max(0, Math.min(4, room));
  const short = fromUnits(units, token.decimals, decimals).replace(/,/g, '');
  return Number(short) > 0 ? short : exactUnits(units, token.decimals).slice(0, MAX_LENGTH);
}

/** Where a place in the number as it is shown ("1,234") lies in the plain one ("1234"), and the way back. */
export const toPlain = (grouped: string, at: number) => at - (grouped.slice(0, at).match(/,/g)?.length ?? 0);
export const toShown = (plain: string, at: number) => {
  const grouped = commas(plain);
  let i = 0;
  while (i < grouped.length && toPlain(grouped, i) < at) i++;
  return i;
};

const amountHtml = (name: string) =>
  `<div class="figure amount num"><span class="twin"><span aria-hidden="true">0</span><input id="amount" inputmode="none" autocomplete="off" aria-label="${name}" placeholder="0"></span></div>`;

const keypadHtml = () => {
  /** What the sign on a key does not say to those who listen. */
  const names: Record<string, string> = { '.': t().point, del: t().erase };
  return `<div class="keys" role="group" aria-label="${t().pad}">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button data-key="${k}"${names[k] ? ` aria-label="${names[k]}"` : ''}>${k === 'del' ? icon('del') : k}</button>`).join('')}</div>`;
};

/** Connects the number, the pad and the keyboard. Returns a function that draws the number again. */
function attachAmount(page: Page, a: Amount, changed: () => void): () => void {
  const input = page.el<HTMLInputElement>('amount');
  const twin = input.previousElementSibling as HTMLElement;
  const box = input.closest<HTMLElement>('.amount')!;
  const draw = () => {
    input.value = commas(a.text);
    twin.textContent = input.value || '0';
    fit(box);
  };
  const press = (k: string, from?: number, to?: number) => {
    const at = a.key(k, from, to);
    draw();
    if (document.activeElement === input) input.setSelectionRange(toShown(a.text, at), toShown(a.text, at));
    changed();
  };
  page.root.querySelectorAll<HTMLButtonElement>('[data-key]').forEach((b) =>
    b.addEventListener('click', () => {
      buzz('pick');
      press(b.dataset.key!);
    }),
  );
  input.addEventListener('beforeinput', (e) => {
    // Digits go the same way as on the pad, but where the cursor is. Everything else goes in as
    // typed and is read as a whole: whoever types "1,5" must see that it was not taken, and never get 15.
    if (a.odd) return;
    const [from, to] = [input.selectionStart, input.selectionEnd].map((at) => toPlain(input.value, at ?? input.value.length));
    if (e.inputType === 'insertText' && e.data && /^[0-9.]$/.test(e.data)) {
      e.preventDefault();
      press(e.data, from, to);
    } else if (e.inputType === 'deleteContentBackward') {
      e.preventDefault();
      press('del', from, to);
    }
  });
  input.addEventListener('input', () => {
    a.read(input.value);
    if (!a.odd) draw();
    changed();
  });
  draw();
  return draw;
}

// ---------- the number and everything around it ----------

/** Why there may be more of a coin in a moment than the `have` that can be given away now. */
export const notYet = (bal: Balances, symbol: string, have: bigint): string | undefined => (!bal.synced ? t().trade.loading : isTied(bal, symbol, have + 1n) ? t().trade.tied : undefined);

export interface Entry {
  amount: Amount;
  /** All there is of it. */
  have: bigint;
  /** Why it may be more than that in a moment. */
  later?: string;
  /** Quick choices, by the number that stands on them: 25 may be 25 USDT or a quarter. */
  quick: Array<{ n: number; text: string; units: bigint }>;
  /** What stands in `#about` for the amount that is typed (0: none): what it is worth, or what it buys. */
  about: (n: number) => string;
}

/**
 * Shares of what somebody has. They are numbers that could have been typed: whoever sells exactly
 * half of what they bought can be recognised by it. Only "all" cannot be rounded. `price`: of one, in cash.
 */
export function sharesOf(have: bigint, token: TokenInfo, price?: number | null): Entry['quick'] {
  const all = numberOf(have, token);
  const about = (n: number) => toUnits(plain(asTyped((all * n) / 100, token.symbol !== CASH_SYMBOL)), token.decimals);
  const most = mostOf(have, token, price);
  return [
    ...[25, 50].map((n) => ({ n, text: `≈${n}%`, units: about(n) })),
    ...(isNearlyAll(numberOf(most, token), all) ? [{ n: 100 * MOST, text: t().most, units: most }] : []),
    { n: 100, text: t().all, units: have },
  ];
}

/** Which of the quick choices stands there now. Whoever has just 50 finds that twice, as "50" and as "all": then it is the one that was `pressed`. */
const chosenOf = (quick: Entry['quick'], units: bigint, pressed?: number) => {
  const same = quick.filter((q) => units > 0n && q.units === units);
  return same.find((q) => q.n === pressed) ?? same[0];
};
/** "All" is easy to recognise. It is said where there is something better to choose. */
export const tipFor = ({ have, quick }: Pick<Entry, 'have' | 'quick'>, units: bigint): string => (units > 0n && units === have && quick.some((q) => q.n === 100 * MOST) ? t().trade.allTip : '');

/** Not quite all of it, so that nobody recognises the number. Of a few cents it may be a good deal less, see `isNearlyAll`. `price`: of one, in cash. */
export function mostOf(have: bigint, token: TokenInfo, price?: number | null): bigint {
  const all = numberOf(have, token);
  const isCoin = token.symbol !== CASH_SYMBOL;
  return toUnits(plain(nearlyAll(all, isCoin, isCoin ? all * (price ?? 0) : all)), token.decimals);
}

/** Round sums of money: half the world types them, so they say nothing about anybody. `all`: everything there is can be chosen as well. */
export const sumsOf = (cash: TokenInfo, all?: bigint): Entry['quick'] => [
  ...ROUND_AMOUNTS.map((n) => ({ n, text: String(n), units: toUnits(String(n), cash.decimals) })),
  ...(all === undefined ? [] : [{ n: 100, text: t().all, units: all }]),
];

/** What was typed, for the wallet. Whoever types the very number that is shown to them means everything: the fee then comes out of it. */
export function wantedOf({ amount, have }: Entry): Wanted {
  const said = (units: bigint) => owned(numberOf(units, amount.token), amount.token.symbol);
  return amount.all || said(amount.units) === said(have) ? 'all' : amount.units;
}

/**
 * `title`: what is asked, over the number. `token`: the coin, as a button where another one can be
 * chosen. `get`: the other side of a deal, which then holds `#about`. `next`: the button that goes
 * on. `nothing`: what stands there instead when there is nothing to give.
 */
export function entryHtml({ amount: { token }, have, quick, later }: Entry, o: { title: string; token: string; get?: string; next: string; nothing: { text: string; act: string } }): string {
  // The coin itself stands right below. Whoever listens hears it here.
  const says = later ? t().home.free : t().trade.have;
  // Where nothing of it can be given away yet, the button below says why, from the start and only there.
  const all = !have && later ? '' : `<button id="have" class="link have num"${have ? ` aria-label="${esc(says(textOf(owned(numberOf(have, token), token.symbol))))}"` : ' disabled'}>${have ? says(heldInRow(numberOf(have, token), token.symbol)) : o.nothing.text}</button>`;
  // How many amounts there are to choose from, how many stand in the first of two rows, and how wide the widest is.
  const chips = `--n:${quick.length};--half:${Math.ceil(quick.length / 2)};--signs:${Math.max(...quick.map((q) => signsOf(q.text)))}`;
  // What cash is worth goes without saying. An empty line for it would hold the number up in the middle of its box.
  const below = o.get ? '' : `<p id="about" class="worth num${token.symbol === CASH_SYMBOL ? ' gone' : ''}"></p>`;
  return `<div class="pair${o.get ? '' : ' one'}">${side({ name: o.title, right: all, figure: amountHtml(`${o.title}: ${label(coin(token.symbol, token))}`), token: o.token, below })}${o.get ?? ''}</div>
    <p id="tip" class="said center" aria-live="polite"></p>
    <p id="hint" class="quiet" aria-live="assertive" aria-atomic="true"></p><p id="typed" class="quiet" aria-live="polite" aria-atomic="true"></p>
    <div class="chips" id="chips" style="${chips}" role="group" aria-label="${o.title}">${quick.map((q) => `<button class="chip num" data-n="${q.n}" aria-pressed="false">${q.text}</button>`).join('')}</div>
    ${keypadHtml()}<div class="foot">${have || later ? pill('see', o.next, 'main', true) : pill('add', o.nothing.act)}</div>`;
}

/** Brings it to life. Returns a function that works out the lines around the number again, for when a price has come in. */
export function attachEntry(page: Page, e: Entry): () => void {
  const { amount, have, quick } = e;
  const next = page.has<HTMLButtonElement>('see');
  const goesOn = next?.textContent ?? '';
  // "Everything" means what there is now, not what there was when it was pressed.
  if (amount.all) amount.set(have, true);
  let rest: ReturnType<typeof setTimeout> | undefined;
  let pressed: number | undefined;
  /** Both sides of the deal as they stand there, without the pictures: "10 USDT, ≈0.0114 BNB". */
  const both = () => {
    const words = (x: Element | null) => [...(x?.childNodes ?? [])].map((n) => (n instanceof Element && n.matches('.disc') ? '' : n.textContent)).join('');
    return [...page.root.querySelectorAll('.leg')].map((leg) => ['.figure', '.token', '.worth'].map((x) => words(leg.querySelector(x))).filter(Boolean).join(' ')).join(', ');
  };
  const changed = () => {
    // The pad makes no sound of its own. Whoever listens hears the sum once their finger rests.
    clearTimeout(rest);
    rest = setTimeout(() => page.fill('typed', amount.units > 0n && !amount.odd ? both() : ''), 700);
    const units = amount.odd ? 0n : amount.units;
    page.fill('about', e.about(numberOf(units, amount.token)));
    fit(page.el('about'));
    // What is wrong turns red, and the button that cannot be pressed says why. So nothing moves, and no label has to go.
    // Where it only takes a moment nothing is wrong: the button says what is being waited for.
    const waits = !amount.odd && (units > have || !have) && e.later;
    const wrong = amount.odd ? 'odd' : units > have && !waits ? 'much' : '';
    const why = waits || { odd: t().trade.number, much: t().trade.notEnough, '': '' }[wrong];
    page.fill('hint', why);
    page.root.querySelector<HTMLElement>('.pair')!.dataset.wrong = wrong;
    page.el('amount').setAttribute('aria-invalid', String(wrong !== ''));
    if (next) {
      next.disabled = units <= 0n || units > have;
      next.innerHTML = bound(why || goesOn);
      next.classList.toggle('why', wrong !== '');
      next.toggleAttribute('data-busy', Boolean(waits));
    }
    // Said where it is chosen, as long as there is something better to choose. On a low screen the last look says it.
    page.fill('tip', sentences(tipFor(e, units)));
    const chosen = chosenOf(quick, units, pressed);
    for (const b of page.root.querySelectorAll<HTMLButtonElement>('.chip[data-n]')) {
      const one = quick.find((q) => String(q.n) === b.dataset.n)!;
      b.disabled = one.units > have || one.units === 0n;
      b.setAttribute('aria-pressed', String(one === chosen));
    }
  };
  const draw = attachAmount(page, amount, changed);
  const put = (units: bigint) => {
    amount.set(units, units === have);
    buzz('pick');
    draw();
    changed();
  };
  changed();
  page.on('have', () => put(have));
  page.el('chips').addEventListener('click', (click) => {
    const b = (click.target as HTMLElement).closest<HTMLElement>('[data-n]');
    const found = quick.find((q) => String(q.n) === b?.dataset.n);
    pressed = found?.n;
    if (found) put(found.units);
  });
  return changed;
}
