// Number formatting, shared by the chat and the phone so both show the same figure the same way.

const trim = (s: string) => (s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s);
const commas = (s: string) => {
  const [whole, frac] = s.split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac ? `.${frac}` : '');
};

/** A number as a person would type it, for a machine to read back: no commas, and never like 5e-7. */
export const plain = (n: number): string => n.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 18 });

/** Cuts off instead of rounding. The hair on top is for sums such as 0.1 + 0.2, which computers get slightly wrong. */
const down = (n: number, decimals: number) => Math.floor(n * 10 ** decimals * (1 + 1e-12)) / 10 ** decimals;

/** Cash amounts, written the way money is: 10, but 19.90. */
export function cash(n: number): string {
  return commas(n.toFixed(2).replace(/\.00$/, ''));
}

/** Money with a dollar sign: always two decimals, so a column of them lines up. */
export function dollars(n: number): string {
  if (n > 0 && n < 0.01) return '<$0.01';
  return `${n < 0 ? '−' : ''}$${commas(Math.abs(n).toFixed(2))}`;
}

/** Decimals that leave a number four meaningful digits, and at least two. */
const decimalsOf = (n: number) => Math.min(18, Math.max(2, 3 - Math.floor(Math.log10(n))));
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
  cash: (n: number): string => cash(down(n, 2)),
  amount: (n: number): string => amount(n >= 1000 || !(n > 0) ? n : down(n, n >= 1 ? 4 : decimalsOf(n))),
  dollars: (n: number): string => dollars(n >= 0.01 ? down(n, 2) : n),
};

/** A change in percent, with its sign. */
export function percent(n: number): string {
  const s = trim(Math.abs(n).toFixed(1));
  return s === '0' ? '0%' : `${n > 0 ? '+' : '−'}${s}%`;
}

/** The end of an account's address: enough to tell one person's accounts apart. */
export const tailOf = (address: string): string => address.slice(-12);

export function shortAddress(a: string): string {
  return a.length > 16 ? `${a.slice(0, 6)}…${a.slice(-6)}` : a;
}
