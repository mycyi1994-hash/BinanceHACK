// The big number with its own number pad: used for trading and for sending. It never guesses.
// What a finger types is taken digit by digit; what is pasted is taken only if it is plainly a number.
import { type TokenInfo, exactUnits, fromUnits, parseAmount } from '../../src/core/config';
import type { Page } from './nav';
import { state, t } from './state';
import { buzz } from './telegram';
import { icon } from './ui';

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

  constructor(public token: TokenInfo) {}

  clear(token = this.token): void {
    this.token = token;
    this.text = '';
    this.all = this.odd = false;
    this.exact = undefined;
  }

  key(k: string): void {
    const { text } = this;
    // The first press after something that is no number only takes that away again.
    if (this.odd && k === 'del') return void (this.odd = false);
    this.all = this.odd = false;
    this.exact = undefined;
    if (k === 'del') this.text = text.slice(0, -1);
    else if (text.length >= MAX_LENGTH) return;
    else if (k === '.') this.text = text.includes('.') ? text : `${text || '0'}.`;
    // No more decimals than the coin has.
    else if ((text.split('.')[1]?.length ?? 0) >= Math.min(this.token.decimals, 8)) return;
    else this.text = text === '0' ? k : text + k;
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
    if (raw.trim() === '') return this.clear();
    try {
      const units = parseAmount(raw, this.token.decimals);
      this.text = exactUnits(units, this.token.decimals).slice(0, MAX_LENGTH);
      this.exact = units;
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

/** At most four decimals, unless the amount is so small that nothing would be left of it. */
function shown(units: bigint, token: TokenInfo): string {
  const short = fromUnits(units, token.decimals, 4).replace(/,/g, '');
  return Number(short) > 0 ? short : exactUnits(units, token.decimals).slice(0, MAX_LENGTH);
}

const group = (text: string) => {
  const [whole, frac] = text.split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac === undefined ? '' : `.${frac}`);
};

/** `before` and `after`: small signs next to the number, "$" or the coin's name. */
export const amountHtml = (name: string, before = '', after = '') =>
  `<div class="big amount"><small>${before}</small><span class="twin"><span aria-hidden="true">0</span><input id="amount" inputmode="none" autocomplete="off" aria-label="${name}" placeholder="0"></span><small class="unit">${after}</small></div>`;

export const keypadHtml = () =>
  `<div class="keys">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'del'].map((k) => `<button data-key="${k}"${k === 'del' ? ` aria-label="${state.lang === 'ko' ? '지우기' : 'Delete'}"` : ''}>${k === 'del' ? icon('del') : k}</button>`).join('')}</div>`;

/** Connects the number, the pad and the keyboard. Returns a function that draws the number again. */
export function attachAmount(page: Page, a: Amount, changed: () => void): () => void {
  const input = page.el<HTMLInputElement>('amount');
  const twin = input.previousElementSibling as HTMLElement;
  const box = input.closest<HTMLElement>('.amount')!;
  const draw = () => {
    input.value = group(a.text);
    twin.textContent = input.value || '0';
    // Long numbers get smaller instead of running off the screen.
    const width = input.value.length + (box.querySelector('.unit')?.textContent?.length ?? 0) * 0.55;
    box.style.fontSize = `${Math.min(60, Math.max(24, 420 / Math.max(width, 1)))}px`;
  };
  const press = (k: string) => {
    a.key(k);
    draw();
    changed();
  };
  page.root.querySelectorAll<HTMLButtonElement>('[data-key]').forEach((b) =>
    b.addEventListener('click', () => {
      buzz('pick');
      press(b.dataset.key!);
    }),
  );
  input.addEventListener('beforeinput', (e) => {
    // Digits go the same way as on the pad. Everything else goes in as typed and is read as a
    // whole: whoever types "1,5" must see that it was not taken, and never get 15.
    if (a.odd) return;
    if (e.inputType === 'insertText' && e.data && /^[0-9.]$/.test(e.data)) {
      e.preventDefault();
      press(e.data);
    } else if (e.inputType === 'deleteContentBackward' && input.selectionStart === input.selectionEnd) {
      e.preventDefault();
      press('del');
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

export const amountHint = (a: Amount, have: bigint): string => (a.odd ? t().trade.number : a.units > have ? t().trade.notEnough : '');
