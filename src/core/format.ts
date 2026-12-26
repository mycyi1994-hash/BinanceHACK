// How numbers, sums and bytes are written, shared by the chat and the phone so both show the same thing the same way.
import type { Lang } from './lang.js';

/** Bytes as text: two hex digits for each, or base64. */
export const hexOf = (bytes: Uint8Array): string => Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
export const base64 = (bytes: Uint8Array): string => btoa(String.fromCharCode(...bytes));
/** A name that nobody can guess, made of so many random bytes. */
export const randomName = (bytes: number): string => hexOf(crypto.getRandomValues(new Uint8Array(bytes)));

/** Without the noughts at the end of a fraction: "1.50" is "1.5", and "100.00" is "100". */
const trim = (s: string) => s.replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
/** Sets the thousands apart: "1234.5" becomes "1,234.5", and "1234.", which somebody is still typing, "1,234.". */
export const commas = (s: string): string => {
  const [whole = '', frac] = s.split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac === undefined ? '' : `.${frac}`);
};

const PLAIN = new Intl.NumberFormat('en-US', { useGrouping: false, maximumFractionDigits: 18 });
/** A number as a person would type it, for a machine to read back: no commas, and never like 5e-7. */
export const plain = (n: number): string => PLAIN.format(n);

/** Cuts off instead of rounding. The hair on top is for sums such as 0.1 + 0.2, which computers get slightly wrong. */
const down = (n: number, decimals: number) => Math.floor(n * 10 ** decimals * (1 + 1e-12)) / 10 ** decimals;

/** Two digits for an hour, a minute, a day or a month: 9 is "09". */
export const pad = (n: number) => String(n).padStart(2, '0');

/** Cash amounts, written the way money is: 10, but 19.90. */
export function cash(n: number): string {
  // Less than a cent is not nothing.
  if (n > 0 && n < 0.01) return trim(n.toFixed(decimalsOf(n, 2)));
  return commas(n.toFixed(2).replace(/\.00$/, ''));
}

/** Money with a dollar sign: always two decimals, so a column of them lines up. */
export function dollars(n: number): string {
  if (n > 0 && n < 0.01) return '<$0.01';
  return `${n < 0 ? '−' : ''}$${commas(Math.abs(n).toFixed(2))}`;
}

/** Decimals that leave a number so many meaningful digits. There are two at least, and never more than a coin has. */
const decimalsOf = (n: number, digits = 4) => Math.min(18, Math.max(2, digits - 1 - Math.floor(Math.log10(n))));
/** Four meaningful digits, never in exponent form. */
const exact = (n: number) => (n > 0 && Number.isFinite(n) ? commas(trim(n.toFixed(decimalsOf(n)))) : '0');

/** Token amounts: whole numbers when large, more decimals when small. */
export function amount(n: number): string {
  if (n >= 1000) return commas(Math.floor(n).toString());
  return n >= 1 ? commas(trim(n.toFixed(4))) : exact(n);
}

/** Prices: four meaningful digits, and never a single decimal, as money is written: 880, but 421.10. */
export const price = (n: number): string => exact(n).replace(/\.\d$/, '$&0');

/**
 * What somebody has, in the same style but never rounded up: a person who types the number that
 * is shown must not hear that it is more than there is.
 */
export const held = {
  cash: (n: number): string => cash(down(n, n > 0 && n < 0.01 ? decimalsOf(n, 2) : 2)),
  amount: (n: number): string => amount(n >= 1000 || !(n > 0) ? n : down(n, n >= 1 ? 4 : decimalsOf(n))),
  dollars: (n: number): string => dollars(n >= 0.01 ? down(n, 2) : n),
};

/** What very large amounts are counted in, the largest first. Koreans count by ten thousands, so they have others. */
const UNITS: Record<Lang, Array<[of: number, name: string]>> = { en: [[1e12, 'T'], [1e9, 'B']], ko: [[1e12, '조'], [1e8, '억']] };
/**
 * What somebody has, for one row of a list. Of the cheapest coins a few dollars buy a thousand millions. Nobody reads that
 * many digits, and next to the name of the coin there is no room for them. Whoever opens the row finds all of them.
 */
export function brief(n: number, lang: Lang): string {
  const unit = n >= 1e9 && UNITS[lang].find(([of]) => n >= of);
  if (!unit) return held.amount(n);
  const many = n / unit[0];
  return `${amount(down(many, many >= 100 ? 0 : many >= 10 ? 1 : 2))}${unit[1]}`;
}

/** A change in percent, with its sign. */
export function percent(n: number): string {
  const s = commas(trim(Math.abs(n).toFixed(1)));
  return s === '0' ? '0%' : `${n > 0 ? '+' : '−'}${s}%`;
}

/** The end of an account's address: enough to tell one person's accounts apart. */
export const tailOf = (address: string): string => address.slice(-12);

/** Both ends of an address, which is enough to know it again: four signs of each, not counting the "0x" that all have. */
export const shortAddress = (a: string): string => `${a.slice(0, a.startsWith('0x') ? 6 : 4)}…${a.slice(-4)}`;
/** Plainly made up. It stands wherever an address has to be shown and there is none to show. */
export const EXAMPLE_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';
/** The trade that is shown where nobody has made one yet. */
export const EXAMPLE_TRADE = { paid: '3 USDT', got: '742,500 PEPE' };
/** All of it, in groups of four. The first and the last one are what the short form shows. */
export const inGroups = (a: string): string[] => a.match(/^0x.{4}|.{1,4}/g) ?? [];
/** The way back: an address that was copied in groups, or that a mail has broken in two. Signs that nobody sees go as well. */
export const inOnePiece = (text: string): string => text.replace(/[\s\u200B-\u200D\u2060]/g, '');
