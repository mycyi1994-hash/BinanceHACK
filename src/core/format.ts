// Number formatting, shared by the chat and the phone so both show the same figure the same way.

const trim = (s: string) => (s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s);
const commas = (s: string) => {
  const [whole, frac] = s.split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac ? `.${frac}` : '');
};

/** A number as a person would type it, for a machine to read back: no commas, and never like 5e-7. */
export const plain = (n: number): string => n.toLocaleString('en-US', { useGrouping: false, maximumFractionDigits: 18 });

/** Cash amounts: at most two decimals. */
export function cash(n: number): string {
  return commas(trim(n.toFixed(2)));
}

/** Money with a dollar sign: always two decimals, so a column of them lines up. */
export function dollars(n: number): string {
  if (n > 0 && n < 0.01) return '<$0.01';
  return `${n < 0 ? '−' : ''}$${commas(Math.abs(n).toFixed(2))}`;
}

/** Token amounts: whole numbers when large, more decimals when small. */
export function amount(n: number): string {
  if (n >= 1000) return commas(Math.floor(n).toString());
  if (n >= 1) return commas(trim(n.toFixed(4)));
  return price(n);
}

/** Prices: four meaningful digits, never in exponent form. */
export function price(n: number): string {
  if (n <= 0 || !Number.isFinite(n)) return '0';
  if (n >= 1000) return commas(trim(n.toFixed(2)));
  const decimals = Math.min(18, Math.max(2, 3 - Math.floor(Math.log10(n))));
  return commas(trim(n.toFixed(decimals)));
}

/** A change in percent, with its sign. */
export function percent(n: number): string {
  const s = trim(Math.abs(n).toFixed(1));
  return s === '0' ? '0%' : `${n > 0 ? '+' : '−'}${s}%`;
}

export function shortAddress(a: string): string {
  return a.length > 16 ? `${a.slice(0, 6)}…${a.slice(-6)}` : a;
}
