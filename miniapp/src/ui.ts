// Small building blocks of the screens, as HTML. Two of them carry the whole idea: yellow marks
// what only you see, and the black bar marks what everybody else gets to see of you.
import { type Coin, coinLabel, coinOf } from '../../src/core/coins';
import { type TokenInfo, CASH_SYMBOL, exactUnits } from '../../src/core/config';
import { amount, cash } from '../../src/core/format';
import { state, t } from './state';

/** Makes a value from outside safe to put into HTML, also inside an attribute. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
/** The other way round, for places that take plain text. */
export const plain = (html: string) => new DOMParser().parseFromString(html.replace(/<br\s*\/?>/g, ' '), 'text/html').body.textContent ?? '';

const PATHS = {
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  down: 'M12 4v15m0 0 6.5-6.5M12 19l-6.5-6.5',
  out: 'M6 18 18 6m0 0H8.5M18 6v9.5',
  back: 'M15 5l-7 7 7 7',
  chev: 'M9 6l6 6-6 6',
  dn: 'M7 10l5 5 5-5',
  x: 'M6 6l12 12M18 6 6 18',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  copy: 'M9 9h10v10H9zM5 15V5h10',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  del: 'M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5',
  swap: 'M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5',
  search: 'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4',
  pen: 'M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3',
  alert: 'M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01',
  wait: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2',
} as const;
export type Icon = keyof typeof PATHS;
export const icon = (name: Icon, size = 24, stroke = 2) =>
  `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${size}px;height:${size}px;stroke-width:${stroke}"><path d="${PATHS[name]}"/></svg>`;

/** The black bar. For a screen reader it says "hidden". */
export const bar = (width = 9.2) => `<i class="bar" role="img" aria-label="${t().paper.hidden}" style="width:${width}em"></i>`;
/** A grey shimmer where a value is still on its way. */
export const wait = (width = 5) => `<i class="wait" style="width:${width}em"></i>`;

export const kv = (label: string, value: string, id = '') => `<div class="kv"${id ? ` id="${id}"` : ''}><span>${label}</span><span>${value}</span></div>`;

/** A page of the public record: always white paper, whoever looks at it. */
export const paper = (rows: Array<[label: string, value: string]>, o: { left?: string; right?: string; small?: boolean; id?: string } = {}) =>
  `<div class="paper${o.small ? ' s' : ''}"${o.id ? ` id="${o.id}"` : ''}>${o.small ? '' : `<div class="cap"><span>${o.left ?? t().paper.cap}</span><span class="num">${o.right ?? t().paper.anyone}</span></div>`}${rows.map(([k, v]) => kv(k, v)).join('')}</div>`;

export type PillKind = 'main' | 'go' | 'soft' | 'bare';
/** `go` is yellow and reserved for the one button that moves money. */
export const pill = (id: string, text: string, kind: PillKind = 'main', disabled = false) =>
  `<button id="${id}" class="pill${kind === 'main' ? '' : ` ${kind}`}"${disabled ? ' disabled' : ''}>${text}</button>`;

/** A notice. With `act` it can be pressed, see `Page.acts`. */
export const note = (name: Icon, title: string, o: { sub?: string; kind?: 'warn' | 'bad'; act?: string } = {}) =>
  `<${o.act ? `button data-do="${o.act}"` : 'div'} class="note${o.kind ? ` ${o.kind}` : ''}">${icon(name)}<span><b>${title}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>${o.act ? icon('chev', 18) : ''}</${o.act ? 'button' : 'div'}>`;

/** Two choices next to each other with a thumb that slides between them. */
export const segments = (id: string, labels: [string, string], at: 0 | 1, extra = '') =>
  `<div class="seg ${extra}" id="${id}" data-at="${at}">${labels.map((l, i) => `<button data-at="${i}" aria-pressed="${i === at}">${l}</button>`).join('')}</div>`;

export const steps = (rows: Array<{ text: string; sub?: string; at: 'done' | 'now' | 'next' }>) =>
  `<ol class="line">${rows.map((r) => `<li class="${r.at}"${r.at === 'now' ? ' aria-current="step"' : ''}>${r.text}${r.sub ? `<small>${r.sub}</small>` : ''}</li>`).join('')}</ol>`;

/** The top of a screen. In a browser it holds the way back; Telegram has its own arrow for that. */
export const topRow = (o: { back?: boolean; middle?: string; right?: string } = {}) =>
  `<div class="top"><span>${o.back ? `<button id="back" class="round" aria-label="${t().back}">${icon('back')}</button>` : ''}</span><span>${o.middle ?? ''}</span><span>${o.right ?? ''}</span></div>`;

// ---------- coins and amounts ----------

export const coin = (symbol: string, token?: TokenInfo): Coin => coinOf(symbol, state.lang, token);
export const disc = (c: Coin, small = false) => `<span class="disc${small ? ' s' : ''}" aria-hidden="true">${c.emoji}</span>`;
export const label = (c: Coin) => esc(coinLabel(c));

export const numberOf = (units: bigint, token: TokenInfo) => Number(exactUnits(units, token.decimals));
/** "10 USDT", "2,311,904 PEPE", "0.0237 Tesla": the amount with the name people use for it. */
export const leg = (n: number, symbol: string): string => `${symbol === CASH_SYMBOL ? cash(n) || '0' : amount(n)} ${label(coin(symbol))}`;
/** A small sum such as a fee: never rounded to nothing. */
export const small = (n: number, symbol: string): string => `${n > 0 && n < 1 ? amount(n) : symbol === CASH_SYMBOL ? cash(n) : amount(n)} ${label(coin(symbol))}`;
/** A share such as a fee's: "0.3%". */
export const share = (part: number): string => (part > 0 && part < 0.001 ? '<0.1%' : `${(part * 100).toFixed(part < 0.1 ? 1 : 0).replace(/\.0$/, '')}%`);

/** An address in groups of four, so it can be compared by eye. */
export const grouped = (address: string) => `<span class="addr">${(address.match(/.{1,4}/g) ?? []).map((g) => `<i>${esc(g)}</i>`).join('')}</span>`;

const two = (n: number) => String(n).padStart(2, '0');
/** "2026-12-22 18:42", in the phone's own time. */
export const stamp = (at: number): string => {
  const d = new Date(at);
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())} ${two(d.getHours())}:${two(d.getMinutes())}`;
};
/** "today 18:42" or "22 Dec 18:42" / "12월 22일 18:42". */
export const when = (at: number, clock = true): string => {
  const d = new Date(at);
  const day = d.toDateString() === new Date().toDateString() ? t().today : d.toLocaleDateString(state.lang === 'ko' ? 'ko-KR' : 'en-GB', { day: 'numeric', month: state.lang === 'ko' ? 'long' : 'short' });
  return clock ? `${day} ${two(d.getHours())}:${two(d.getMinutes())}` : day;
};
