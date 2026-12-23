// Small building blocks of the screens, as HTML. Two of them carry the whole idea: yellow marks
// what only you see, and the black bar marks what everybody else gets to see of you.
import { type Coin, coinLabel, coinOf } from '../../src/core/coins';
import { type TokenInfo, CASH_SYMBOL } from '../../src/core/config';
import { amount, cash, held } from '../../src/core/format';
import { barOf, esc, icon, type Icon, kv } from './marks';
import { state, t } from './state';

export { esc, icon, type Icon, kv };

/** The other way round, for places that take plain text. */
export const plain = (html: string) => new DOMParser().parseFromString(html.replace(/<br\s*\/?>/g, ' '), 'text/html').body.textContent ?? '';

/** The black bar. For a screen reader it says "hidden". */
export const bar = (width?: number) => barOf(t().paper.hidden, width);
/** A grey shimmer where a value is still on its way. */
export const wait = (width = 5) => `<i class="wait" style="width:${width}em"></i>`;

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

/** A notice that is one sentence and nothing more. */
export const remark = (name: Icon, text: string, kind?: 'warn' | 'bad') => `<div class="note sentence${kind ? ` ${kind}` : ''}">${icon(name)}<span>${text}</span></div>`;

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

/** The amount alone: "10", "2,311,904", "0.0237". */
export const figure = (n: number, symbol: string): string => (symbol === CASH_SYMBOL ? cash(n) : amount(n));
/** "10 USDT", "2,311,904 PEPE", "0.0237 Tesla": the amount with the name people use for it. */
export const leg = (n: number, symbol: string): string => `${figure(n, symbol)} ${label(coin(symbol))}`;
/** The same for what somebody has: never rounded up, or typing that very number would be "more than you have". */
export const owned = (n: number, symbol: string): string => `${symbol === CASH_SYMBOL ? held.cash(n) : held.amount(n)} ${label(coin(symbol))}`;
/** Which money this is about. Stands on every screen that asks for a yes. */
export const kindOfMoney = (practice: boolean): string => `<span class="kindof${practice ? ' pretend' : ''}">${practice ? t().review.kinds.practice : t().review.kinds.real}</span>`;

/** A small sum such as a fee: never rounded to nothing. */
export const small = (n: number, symbol: string): string => `${n > 0 && n < 1 ? amount(n) : figure(n, symbol)} ${label(coin(symbol))}`;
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
