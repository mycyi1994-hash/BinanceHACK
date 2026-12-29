// Small building blocks of the screens, as HTML. Two materials carry the whole idea: lime is what
// only you see, and black glass is what everybody else gets to see of you.
import { type Coin, coinLabel, coinOf } from '../../src/core/coins';
import { type TokenInfo, CASH_SYMBOL, isNameless } from '../../src/core/config';
import { amount, brief, cash, dollars, held, inGroups, pad, percent } from '../../src/core/format';
import { textOf } from '../../src/core/html';
import { datesIn, yearOf } from '../../src/core/lang';
import { cap } from '../../src/core/shared-words';
import { now } from './clock';
import { type Icon, barOf, bound, discOf, esc, icon, kv, logo, onPage, slogan } from './marks';
import { state, t } from './state';

export { bound, esc, icon, type Icon, kv, logo, slogan };

/** A value that nobody gets to read. For a screen reader it says "hidden". */
export const bar = (width?: number) => barOf(t().paper.hidden, width);
/** A value that everybody gets to read, and that says who it was. */
export const open = (text: string) => `<span class="open">${text}</span>`;
/** A grey shimmer where a value is still on its way. */
export const wait = (width = 5) => `<i class="wait" style="width:${width}em"></i>`;
/** The same for a whole screen that can say nothing yet. */
export const wheel = '<i class="wheel" aria-hidden="true"></i>';
/** What a screen that says one thing is about, in a ring. There is no room for a triangle in it as well, so of that only its mark stands there. */
export const sign = (name: Icon, kind: 'warn' | 'bad' | 'calm') => `<span class="stampmark ${kind}mark">${icon(name === 'alert' ? 'bang' : name, 30, true)}</span>`;

/** A page of the public record, as everybody else gets it. `plain`: without its headline, where the screen has already said what it is. */
export const paper = (rows: Array<[label: string, value: string]>, o: { left?: string; right?: string; plain?: boolean } = {}) =>
  `<div class="paper">${o.plain ? rows.map(([k, v]) => kv(k, v)).join('') : onPage(o.left ?? t().paper.cap, o.right ?? t().paper.anyone, rows)}</div>`;

/**
 * The same in two lines, for a step that is not made yet: on the left what everybody will be able
 * to read of it, on the right what nobody will. `#tell` takes how easily somebody could still tell who it was.
 */
export const glance = (inTheOpen: string, hidden: string, width: number): string =>
  `<section class="paper glance"><div class="both"><div><h2>${t().paper.seen}</h2><b>${inTheOpen}</b></div><div><small>${hidden}</small>${bar(width)}</div></div><div id="tell" aria-live="polite"></div></section>`;

/** The page of a step before it is made. The time is in the open as well, and it is what gives people away most often. */
export const paperToBe = (rows: Array<[label: string, value: string]>) => paper([[t().paper.time, t().paper.soon], ...rows], { plain: true });

export type PillKind = 'main' | 'go' | 'soft' | 'bare' | 'alarm';
/** `go` is lime and kept for the one button that moves money. `alarm` is red and takes something away. */
export const pill = (id: string, text: string, kind: PillKind = 'main', disabled = false) =>
  `<button id="${id}" class="pill${kind === 'main' ? '' : ` ${kind}`}"${disabled ? ' disabled' : ''}>${text}</button>`;

/** Rows that belong together, on one card. */
export const group = (rows: string[], as = '') => `<div class="group${as && ` ${as}`}">${rows.join('')}</div>`;

/** What a yes would mean, one thing in each row, with its sign in front: a sentence, or a line with more below it. */
export const facts = (rows: Array<readonly [sign: Icon, title: string, sub?: string]>) =>
  group(rows.map(([sign, title, sub]) => `<div class="row fact">${icon(sign)}<span>${sub ? `<b>${title}</b><small>${sub}</small>` : title}</span></div>`));

/** A notice. With `act` it can be pressed, see `Page.acts`. */
export const note = (name: Icon, title: string, o: { sub?: string; kind?: 'warn' | 'bad'; act?: string } = {}) =>
  `<${o.act ? `button data-do="${o.act}"` : 'div'} class="note${o.kind ? ` ${o.kind}` : ''}">${icon(name)}<span><b>${title}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>${o.act ? (o.act === 'again' ? icon('again', 20) : icon('chev', 18)) : ''}</${o.act ? 'button' : 'div'}>`;

/** A notice that is a sentence or two and nothing more. */
export const remark = (name: Icon, text: string, kind?: 'warn' | 'bad') => `<div class="note sentence${kind ? ` ${kind}` : ''}">${icon(name)}<span>${sentences(text)}</span></div>`;

/** An account that lies somewhere else, what carries it here, and the place that is still empty. `again`: a picture of what has been said above it. */
export const carried = ([there, what]: [string, string], by: string, [here, nothing]: [string, string], again = false) =>
  `<div class="carried"${again ? ' aria-hidden="true"' : ''}><div class="there"><span>${there}</span><b>${what}</b></div><span class="by">${icon('down', 18)}${by}</span><div class="here"><span>${here}</span><span>${nothing}</span></div></div>`;

/** Two choices next to each other with a thumb that slides between them. */
export const segments = (id: string, name: string, labels: [string, string], at: 0 | 1, extra = '') =>
  `<div class="seg${extra && ` ${extra}`}" id="${id}" role="group" aria-label="${name}" data-at="${at}">${labels.map((l, i) => `<button data-at="${i}" aria-pressed="${i === at}">${l}</button>`).join('')}</div>`;

const wayBack = () => `<button id="back" class="round" aria-label="${t().back}">${icon('back')}</button>`;
/** The top of a screen. In a browser it holds the way back; Telegram has its own arrow for that. With nothing in it, it takes no room. */
export const topRow = (o: { back?: boolean; left?: string; middle?: string; right?: string } = {}) => {
  const left = o.back ? wayBack() : (o.left ?? '');
  return left || o.middle || o.right ? `<div class="top"><span>${left}</span><span>${o.middle ?? ''}</span><span>${o.right ?? ''}</span></div>` : '';
};

/** Whose screen it is, for one that has nothing else at its top. */
export const brand = (): string => `<span class="brand">${logo(30)}AnomaEASY</span>`;

// ---------- coins and amounts ----------

export const coin = (symbol: string, token?: TokenInfo): Coin => coinOf(symbol, state.lang, token);
export const disc = (c: Coin, as = '') => discOf(c.emoji, as);
/** No coin, only a sign: money that came in or went out. */
export const flat = (name: Icon) => `<span class="disc flat" aria-hidden="true">${icon(name)}</span>`;
export const label = (c: Coin) => esc(coinLabel(c));

/** The amount alone: "10", "2,311,904", "0.0237". Of a coin that is on no list nobody knows how much a number of it is. */
export const figure = (n: number, symbol: string): string => (isNameless(symbol) ? '?' : symbol === CASH_SYMBOL ? cash(n) : amount(n));
/** "10 USDT", "2,311,904 PEPE", "0.0237 Tesla": the amount with the name people use for it. */
export const leg = (n: number, symbol: string): string => `${figure(n, symbol)} ${label(coin(symbol))}`;
/** The same for what somebody has: never rounded up, or typing that very number would be "more than you have". `named`: where the coin is called something else than usual. */
export const owned = (n: number, symbol: string, named = label(coin(symbol))): string => `${symbol === CASH_SYMBOL ? held.cash(n) : held.amount(n)} ${named}`;
/** The same in a row of a list, where very large amounts are written short. */
export const inRow = (n: number, symbol: string): string => (isNameless(symbol) || symbol === CASH_SYMBOL ? figure(n, symbol) : brief(n, state.lang));
/** And of what somebody has. */
export const heldInRow = (n: number, symbol: string): string => (symbol === CASH_SYMBOL ? held.cash(n) : brief(n, state.lang));
/** The top of a screen that asks for a yes, all on one line: the way back where one is needed, the title, and which money it is about. */
export const titled = (back: boolean, title: string, practice: boolean): string =>
  `<div class="titled${back ? ' top' : ''}">${back ? wayBack() : ''}<h1>${title}</h1><span class="kindof${practice ? ' pretend' : ''}">${practice ? t().review.kinds.practice : t().review.kinds.real}</span></div>`;

/** A small sum such as a fee: never rounded to nothing. `named`: as above. */
export const small = (n: number, symbol: string, named = label(coin(symbol))): string => `${n > 0 && n < 1 ? amount(n) : figure(n, symbol)} ${named}`;
/** Money that was won or lost: "+$1.34", "−$1.34". */
export function signed(n: number): string {
  const cents = Math.round(n * 100) / 100;
  return cents ? `${cents > 0 ? '+' : ''}${dollars(cents)}` : '$0.00';
}
/** A change in percent, in its colour. No change has none. */
export function change(pct: number): string {
  const text = percent(pct);
  return text === '0%' ? `<span>${text}</span>` : `<span class="${pct < 0 ? 'down' : 'up'}">${text}</span>`;
}
/**
 * Short things next to each other with a dot between them. Where a line ends between two of them there is none: it is
 * drawn on the space, which the browser drops there, see `.dotted`. The dot in the text is for those who listen.
 * In larger text the things stand below each other. So each of them may begin a line, and begins like one.
 */
export const dotted = (...parts: string[]): string => {
  const said = parts.filter(Boolean).map(cap);
  return said.length > 1 ? `<span class="dotted">${said.map((x) => `<span>${x}</span>`).join('<i> <i>·\u00a0</i></i>')}</span>` : (said[0] ?? '');
};
/** What a sale has brought over what the coins had cost. */
export const outcomeOf = (got: number, cost: number): string => dotted(signed(got - cost), change((got / cost - 1) * 100));
/** A share such as a fee's: "0.3%". */
export const share = (part: number): string => (part > 0 && part < 0.001 ? '&lt;0.1%' : `${(part * 100).toFixed(part < 0.1 ? 1 : 0).replace(/\.0$/, '')}%`);

/** About how wide a text is: how many signs it has, a Korean letter for one and a half. */
export const signsOf = (text: string): number => [...text].reduce((n, c) => n + (c > '\u1100' ? 1.5 : 1), 0);
/** A figure at the right of a row: at the largest letters a long one is a little smaller, so that it stays in its row. */
export const firm = (figure: string) => `<b style="--signs:${signsOf(textOf(figure))}">${figure}</b>`;
/** A coin in a list: its face and its name with a small line below it, and on the right what the list is about. Without `act` it is only there to be read. `opens`: with an arrow, in a list where every row has one. `said`: what whoever listens hears of it instead. */
export const coinRow = (c: Coin, o: { act?: string; with?: string; sub: string; figure: string; below?: string; opens?: boolean; said?: string }) =>
  `<${o.act ? `button data-do="${o.act}" data-with="${esc(o.with ?? '')}"${o.said ? ` aria-label="${esc(o.said)}"` : ''}` : 'div'} class="coin${o.opens ? ' opens' : ''}">${disc(c)}<span><b>${label(c)}</b><span class="sub num">${o.sub}</span></span><span class="r num">${firm(o.figure)}${o.below ? `<span class="sub">${o.below}</span>` : ''}</span>${o.opens ? icon('chev', 18) : ''}</${o.act ? 'button' : 'div'}>`;

/** A coin to choose in a list. The check stands behind the name of the one that is chosen already, so that the figures on the right stay in one column. */
export const choice = (c: Coin, on: boolean, sub: string, right = '') =>
  `<button class="coin${on ? ' on' : ''}" data-do="choose" data-with="${esc(c.symbol)}"${on ? ' aria-current="true"' : ''}>${disc(c)}<span><b>${label(c)}${on ? icon('check', 17) : ''}</b><span class="sub num">${sub}</span></span>${right && `<span class="r num">${right}</span>`}</button>`;

/** One side of a deal: what it is called, how much, and of what. `token`: a pill that may be a button. */
export const side = (o: { name: string; right?: string; figure: string; token: string; below?: string }) =>
  `<div class="leg"><div class="label"><div>${o.name}</div>${o.right ?? ''}</div>${o.figure}${o.token}${o.below ?? ''}</div>`;
export const token = (c: Coin) => `<span class="token">${disc(c, 's')}${label(c)}</span>`;

/** As small as the smallest print gets, in pixels. */
const SMALL = 12;
/** Below this part of its size, an amount next to its coin is no longer the first thing that one sees. */
const TINY = 0.6;
/**
 * Long numbers get smaller instead of running into what stands next to them. An amount that would be tiny then gets a line
 * of its own. While it is being typed that may not push the keys away from under the finger, unless it would be cut off.
 */
export function fit(box: HTMLElement): void {
  const leg = box.closest('.leg');
  leg?.classList.remove('tall');
  if (shrink(box) > TINY || !leg) return;
  const cut = box.scrollWidth > box.clientWidth;
  const long = () => (leg.closest('.entering') ? document.documentElement.scrollHeight : 0);
  const before = long();
  leg.classList.add('tall');
  if (!cut && long() > before) leg.classList.remove('tall');
  shrink(box);
}
/** As far as it has to. Comes back with the part of its size that is left. */
function shrink(box: HTMLElement): number {
  box.dataset.fit = '';
  box.style.setProperty('--fit', '1');
  const least = Math.min(1, SMALL / parseFloat(getComputedStyle(box).fontSize));
  // Letters do not shrink exactly in step with their size on every phone, so it is measured after every step.
  let scale = 1;
  while (scale > least && box.scrollWidth > box.clientWidth) {
    scale = Math.max(least, (scale * box.clientWidth) / box.scrollWidth - 0.01);
    box.style.setProperty('--fit', String(scale));
  }
  return scale;
}
/** A line of small print gets smaller, too, so that it stays one line. Where nobody could read it any more it takes a second one. */
export function keepLine(box: HTMLElement): void {
  shrink(box);
  if (box.scrollWidth > box.clientWidth) delete box.dataset.fit;
}
/** A sum as it stands on the screen: "$1,234.50". */
const SUM = /^\$[\d,]+(\.\d+)?$/;
/** As long as the figures take to roll over, see `.roll` in style.css. */
const ROLL_MS = 350;
/**
 * A sum that was `was` a moment ago rolls over into what stands in `box` now, upwards when it is more and downwards when it is
 * less, and only from the first figure that is another. So the eye is told that it has changed, and in which direction.
 */
export function roll(box: HTMLElement, was: string): void {
  const now = box.textContent!;
  if (was === now || !SUM.test(was) || !SUM.test(now)) return;
  const [before, after] = [was, now].map((x) => Number(x.replace(/[$,]/g, ''))) as [number, number];
  let same = 0;
  while (was[same] === now[same]) same += 1;
  const html = box.innerHTML;
  // What was there is drawn by the styles, so that nobody reads or hears it as a part of the new sum.
  box.innerHTML = `${esc(now.slice(0, same))}<span class="roll${after < before ? ' less' : ''}"><span data-was="${esc(was.slice(same))}">${esc(now.slice(same))}</span></span>`;
  const rolling = box.lastElementChild!;
  setTimeout(() => {
    if (rolling.parentElement === box) box.innerHTML = html;
  }, ROLL_MS);
}

/** As high as what stands in it, so that nothing in it ever lies behind what is in its corners. */
export function grow(field: HTMLTextAreaElement): void {
  // The page around it stays as long as it is until the field is measured. Shorter for a moment, it
  // would jump to its top, and the button that a finger lies on would no longer be under it.
  const around = field.parentElement!;
  around.style.minHeight = `${around.offsetHeight}px`;
  field.style.height = '';
  field.style.height = `${field.scrollHeight}px`;
  around.style.minHeight = '';
}
/**
 * So many letters fit on a line at least, each as wide as it is high. With fewer, the longest words would be torn
 * apart. On the narrowest phone that still lets the text become twice as large, on all others larger than that.
 */
const FEWEST = 9;
/** How high a letter is at least, in pixels: whoever wants smaller text gets it, but the smallest words here do not fall below 11. */
const LOWEST = 15.6;

/**
 * People make the text of their phone larger, up to three times. What stands next to each other then has to stand
 * below each other, and the style sheet asks `data-text` whether it is time for that: `big` where fewer than 20
 * letters fit on a line, `huge` below 15 or so. Between them lie the sizes that phones really offer, on all widths from
 * 320 to 430 pixels: Android 1.15, 1.3, 1.5, 1.8 and 2 times, the iPhone 1.12, 1.24, 1.35, 1.65 and up to 3.1 times.
 * A letter is measured for it, because in the web views of Android the phone's setting enlarges the letters and
 * nothing else: a length in em or rem stays as it was, so no query in the style sheet would ever notice.
 */
function sizeText(letter: HTMLElement): void {
  // As wide as the person has set a letter to be, and as high as it is drawn: not the same where only letters grow.
  const { width, height } = letter.getBoundingClientRect();
  const line = Math.min(window.innerWidth, 430);
  const high = Math.min(Math.max(height, LOWEST), line / FEWEST);
  const onALine = line / high;
  const root = document.documentElement;
  root.style.fontSize = high === height ? '' : `${(width * high) / height}px`;
  // With text of the usual size a phone 320 pixels wide holds as few letters as a wider one with larger text. For that phone the style sheet has rules of its own, and all of it fits.
  if (onALine > (high > 17.5 ? 20 : 18.5)) delete root.dataset.text;
  else root.dataset.text = onALine > 15.5 ? 'big' : 'huge';
  root.style.setProperty('--em', `${high}px`);
  root.style.setProperty('--zoom', String(height / width));
}
/** Larger text, a font that comes late or a phone that is turned changes what fits. */
export function keepFitting(): void {
  const set = document.createElement('span');
  set.id = 'letter';
  set.innerHTML = '<i>0</i>';
  set.ariaHidden = 'true';
  document.body.append(set);
  const letter = set.querySelector('i')!;
  const again = () => {
    sizeText(letter);
    document.querySelectorAll<HTMLElement>('[data-fit]').forEach(fit);
    document.querySelectorAll<HTMLTextAreaElement>('.ask .field').forEach(grow);
  };
  new ResizeObserver(again).observe(letter);
  window.addEventListener('resize', again);
  document.fonts.addEventListener('loadingdone', again);
  sizeText(letter);
}

/** Two short sentences in the middle of a screen: where they do not fit on one line, each has its own. Of more it makes a paragraph like any other. */
export const sentences = (text: string): string => {
  const said = text.split('. ');
  return said.length === 2 && !text.includes('<') ? `<span class="one">${said[0]}.</span> <span class="one">${said[1]}</span>` : text;
};

/** The last piece is the one that is looked at most. With letters of any size it never stands alone on a line, for the one before it goes along. */
function groups(list: string[]): string {
  const pieces = list.map((g) => `<i>${esc(g)}</i>`);
  return `<span class="addr">${pieces.slice(0, -2).join('')}<span>${pieces.slice(-2).join('')}</span></span>`;
}
/** An address that can be compared by eye. */
export const grouped = (address: string) => groups(inGroups(address));
/** The two ends of an address of two hundred characters. Nobody compares all of it, and nobody can make one that is the same in sixteen places. */
export const ends = (address: string) => groups([...inGroups(address.slice(0, 8)), '…', ...inGroups(address.slice(-8))]);
/** All of it, for whoever wants to. The same pieces are bold, and the last eight letters stay together, or the last line could be a single one. */
export function inFull(address: string): string {
  const first = inGroups(address)[0] ?? '';
  return `<span class="long"><i>${esc(first)}</i>${esc(address.slice(first.length, -8))}<span>${esc(address.slice(-8, -4))}<i>${esc(address.slice(-4))}</i></span></span>`;
}

// ---------- days and times, on the phone's own clock ----------

/** "18:42". */
export const timeOf = (at: number): string => `${pad(new Date(at).getHours())}:${pad(new Date(at).getMinutes())}`;
/** "2026-12-22 18:42", for a spreadsheet. */
export const stamp = (at: number): string => {
  const d = new Date(at);
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${timeOf(at)}`;
};
/** "Dec 22" / "12월 22일", and with its year when that is long ago. */
export const dateOf = (at: number): string => datesIn(state.lang, { ...yearOf(at, now()), month: state.lang === 'ko' ? 'long' : 'short', day: 'numeric' }).format(at);
/** "Today", "Yesterday", or the date. */
export const dayOf = (at: number): string => {
  const [day, before] = [new Date(now()), new Date(now())];
  before.setDate(day.getDate() - 1);
  const on = new Date(at).toDateString();
  return on === day.toDateString() ? t().today : on === before.toDateString() ? t().yesterday : dateOf(at);
};
/** "Dec 22, 18:42" / "12월 22일 18:42", the way the chat writes it. */
export const momentOf = (at: number): string => `<span class="moment">${dateOf(at)}${state.lang === 'ko' ? '' : ','} ${timeOf(at)}</span>`;
/** The same in a list of what happened: "Today 18:42" is quicker to read. */
export const whenOf = (at: number): string => (dayOf(at) === t().today ? `<span class="moment">${t().today} ${timeOf(at)}</span>` : momentOf(at));
