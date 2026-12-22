// Number formatting for chat messages.

const trim = (s: string) => (s.includes('.') ? s.replace(/0+$/, '').replace(/\.$/, '') : s);
const commas = (s: string) => {
  const [whole, frac] = s.split('.');
  return whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',') + (frac ? `.${frac}` : '');
};

/** Cash amounts: at most two decimals. */
export function cash(n: number): string {
  return commas(trim(n.toFixed(2)));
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

export function percent(n: number): string {
  return `${n > 0 ? '+' : ''}${trim(n.toFixed(1))}%`;
}

export function shortAddress(a: string): string {
  return a.length > 16 ? `${a.slice(0, 6)}…${a.slice(-6)}` : a;
}
