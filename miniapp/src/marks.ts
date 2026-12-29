// Small pieces of HTML that the phone app and the web page draw the same way. Their look is in
// marks.css: lime is what only you see, black glass what everybody else gets to see of you.
import { type Level, FEW } from '../../src/core/hiding';
import { esc, textOf } from '../../src/core/html';

export { esc };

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
  blind: 'M9.8 5.8A8.7 8.7 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-2.5 3.2M6.2 7.7A15.4 15.4 0 0 0 2.5 12S6 18.5 12 18.5c1.8 0 3.3-.6 4.6-1.4M10.2 10.3a2.5 2.5 0 0 0 3.5 3.5M4 4l16 16',
  bell: 'M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0',
  mute: 'M8.2 6.4A6 6 0 0 1 18 11v3.5M6.6 8.4A6 6 0 0 0 6 11v5l-1.5 2H16M10 20.5a2.2 2.2 0 0 0 4 0M4 4l16 16',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  set: 'M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  key: 'M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2',
  del: 'M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5',
  search: 'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4',
  pen: 'M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3',
  alert: 'M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01',
  bang: 'M12 4.5v9.5M12 19.5h.01',
  wait: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2',
  up: 'M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5',
  again: 'M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5',
  play: 'M8 5.8v12.4L18 12z',
  menu: 'M4 8.5h16M4 15.5h16',
  share: 'M12 15V4m0 0L8.2 7.8M12 4l3.8 3.8M8 10.5H6V20h12v-9.5h-2',
  scan: 'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16',
} as const;
export type Icon = keyof typeof PATHS;

/** Korean words of one syllable that lean on the one before them, as in "할 수", "본 것", "산 뒤에". All others go with the next, unless that is a number: "한 번", "안 됩니다", "더 보기". Before a number only "만 18세" does. */
const LEANS = /^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/;
const together = (a: string, b: string): boolean => LEANS.test(b) || (/24개$/.test(a) && b.startsWith('단어')) || (/BNB$/.test(a) && b.startsWith('Chain')) || (/^[“‘(]?\p{Script=Hangul}$/u.test(a) && !LEANS.test(a) && (a === '만' || !/^\d/.test(b))) || (/\d$/.test(a) && /^\p{L}/u.test(b));
/** So wide a group may get, as a multiple of the size of its letters. More would not fit on the line of somebody who has made the text as large as it gets. */
const WIDEST = 7.2;
const widthOf = (text: string): number => [...text].reduce((n, c) => n + (/\p{Script=Hangul}/u.test(c) ? 0.87 : /\p{Lu}/u.test(c) ? 0.72 : /[\p{Ll}\d]/u.test(c) ? 0.63 : 0.3), 0);
/** `goesOn`: the text begins with the rest of a word, as after "<b>승인</b>". */
function held(text: string, goesOn: boolean): string {
  const [first = '', ...rest] = text.split(' ');
  let [all, group, before] = [first, first, goesOn ? '' : first];
  for (const word of rest) {
    const stays = together(before, word) && widthOf(`${group} ${word}`) <= WIDEST;
    all += `${stays ? '\u00a0' : ' '}${word}`;
    group = stays ? `${group} ${word}` : word;
    before = word;
  }
  return all;
}
/**
 * The browsers of iPhones as Apple made them from April to October 2026 end a line after any punctuation mark, so also
 * within "0.5%", of which "5%" then stands on the next line. (WebKit 311090 to 324360 with `word-break: keep-all`, see
 * https://bugs.webkit.org/show_bug.cgi?id=327360.) They do not where a text ends, nor in one of nothing but Latin letters
 * and numbers, if the HTML holds a comment: without one they take a faster way, on which every text counts as Korean
 * where a single letter is. So a text is cut there, by an empty comment that nobody sees, and a number is a text of its
 * own with one in front of it, which is still read out in one piece.
 */
export function cut(text: string): string {
  const CUT = '<!---->';
  const MARK = /[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/u;
  let [all, before] = ['', ''];
  for (const [run] of text.matchAll(/[\n -\xff]+|[^\n -\xff]+/g)) {
    const latin = run < '\u0100';
    const whole = latin && MARK.test(run);
    // Where the one before has ended with a mark, or either of the two is a number with a mark in it.
    const apart = whole || (before !== '' && (MARK.test(before.slice(-1) + run.slice(0, 1)) || (!latin && MARK.test(before))));
    all += `${apart ? CUT : ''}${latin ? run : run.replace(new RegExp(MARK, 'gu'), `$&${CUT}`)}`;
    before = run;
  }
  return all;
}
let torn: boolean | undefined;
/** Whether this browser is one of those. */
export function tears(): boolean {
  if (typeof document === 'undefined') return false;
  if (torn === undefined) {
    const box = document.body.appendChild(document.createElement('p'));
    box.style.cssText = 'position: absolute; width: 0; word-break: keep-all; overflow-wrap: normal';
    const high = (text: string) => ((box.textContent = text), box.offsetHeight);
    torn = high('0,0→') > high('0o0→');
    box.remove();
  }
  return torn;
}
/**
 * What belongs together stays on one line: what Korean adds to a word (browsers would end the line after a quotation
 * mark, a bracket or a percent sign), its many words of one syllable, a number and what is counted, and the two ends
 * of a shortened address.
 */
export const bound = (html: string): string =>
  html.replace(/(<[^>]*>|^)([^<]+)/g, (_, tag: string, text: string) => {
    const whole = held(text, tag.startsWith('</')).replace(/[”’)%](?=\p{Script=Hangul})|…(?=[\p{L}\d])/gu, '$&\u2060');
    return tag + (tears() ? cut(whole) : whole);
  });

/** The slogan, with a word in it that is struck out. Drawn in pieces, it would be read out in pieces. */
export const slogan = (html: string, className = ''): string => `<h1${className && ` class="${className}"`} aria-label="${esc(textOf(html))}">${html}</h1>`;

/** What only shows the way on is drawn finer than what says something. */
const FINE: Icon[] = ['chev', 'dn', 'out', 'share'];
/**
 * `size`: beside text of the usual size. Whoever has set larger text gets larger signs, too. However large it is, its line is as
 * strong as those of the bold words next to it. `stamp`: it stands for itself, on a ground of its own, and is stronger.
 */
export const icon = (name: Icon, size = 24, stamp = false) => {
  const line = stamp ? size / 8 : Math.min(FINE.includes(name) ? 1.6 : 2, size / 8);
  return `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${size};stroke-width:${Number(((line * 24) / size).toFixed(2))}"><path d="${PATHS[name]}"/></svg>`;
};

/**
 * How well trades of some sums of cash would be hidden: one column for each, as high as so many others have put in as much.
 * With enough of them black glass lies over all of it. `said`: the same for whoever listens. Then the columns are large and
 * have their numbers above them.
 */
export function chart(columns: ReadonlyArray<{ amount: number; level: Level; others?: number; uncounted?: true }>, said?: string): string {
  // As long as nobody can say how full a column is, it is no empty one: it has no line at its foot.
  const each = columns.map(({ amount, level, others, uncounted }) => `<span data-level="${uncounted ? 'unknown' : level}" style="--part:${(Math.min(others ?? 0, FEW) / FEW) * 100}%">${said ? `<b>${others ?? '–'}</b>` : ''}<i></i>$${amount}</span>`);
  return `<span class="sums${said ? ' large' : ''}" style="--of:${columns.length}" ${said ? `role="img" aria-label="${said}"` : 'aria-hidden="true"'}>${each.join('')}</span>`;
}

/** A value that nobody gets to read. `label` is what a screen reader says instead. */
export const barOf = (label: string, width = 9.2) => `<i class="bar" role="img" aria-label="${label}" style="width:calc(${width}em * var(--zoom, 1))"></i>`;

export const kv = (label: string, value: string, id = '') => `<div class="kv"${id ? ` id="${id}"` : ''}><span>${label}</span><span>${value}</span></div>`;

/**
 * A coin of black glass with its sign, drawn by the font "Coin Faces". Without a sign it is what a
 * hidden coin looks like to others. `as`: 's' next to a word, 'l' where it stands for itself.
 */
export const discOf = (sign = '', as = '') =>
  // Without the character that asks for a coloured picture: our signs are of one colour.
  `<span class="disc${as ? ` ${as}` : ''}" aria-hidden="true">${sign ? `<i>${sign.replace(/\ufe0f/g, '')}</i>` : ''}</span>`;

/**
 * What stands on a page of the public record: a headline with something on its left and on its right, and the lines.
 * `twin`: what stands on the left of the other page that lies at the same place. So both headlines take one line, or both two.
 */
export const onPage = (left: string, right: string, rows: Array<[label: string, value: string]>, twin = ''): string =>
  `<div class="cap"><span${twin && ` data-twin="${esc(textOf(twin))}"`}>${left}</span><span class="num">${right}</span></div>${rows.map(([k, v]) => kv(k, v)).join('')}`;

/** One of two pages that lie one behind the other. */
interface Side {
  /** What both of them say. */
  same: string;
  /** The line that looks out below: what it is about, what its page is called while it lies behind, and who it was. */
  whose: string;
  name: string;
  who: string;
}
/**
 * The same step twice, one page right behind the other: black as the public record shows it, red as an ordinary bot
 * leaves it. All that is different looks out below, and a press there lays that page on top. The styles go by the
 * order of these parts. `at`: which page lies on top. `as`: how it comes in. `press`: what the line of a page is to
 * the screen it stands on.
 */
export function twoPages(sides: [black: Side, red: Side], { at = 0, as = 'draw', id = '', press = () => '' }: { at?: number; as?: string; id?: string; press?: (to: number) => string } = {}): string {
  const page = ({ same, whose, name, who }: Side, i: number) => `<div class="paper${i ? ' naked' : ''}"><div class="same" aria-hidden="${i !== at}">${same}</div>
      <button type="button" class="apart" data-at="${i}"${press(i)}${i === at ? ' disabled' : ''}><span><span>${whose}</span><span>${name}</span></span>${who}</button></div>`;
  return `<div class="${['twice', as].filter(Boolean).join(' ')}"${id && ` id="${id}"`} data-at="${at}">${sides.map(page).join('')}</div>`;
}

/** For as long as one page is drawn out from behind the other, a second press is the rest of the first one. */
const TURN_MS = 550;
let turnedAt = -TURN_MS;
export function mayTurn(): boolean {
  if (performance.now() - turnedAt < TURN_MS) return false;
  turnedAt = performance.now();
  return true;
}
/**
 * Two pages, one of them looking out from behind the other: a press on that strip draws its page out and lays it on
 * top. Whoever goes by keyboard goes on at the strip that looks out then.
 */
export function layOnTop(strip: HTMLButtonElement): void {
  const both = strip.closest<HTMLElement>('.twice')!;
  const at = strip.dataset.at!;
  const here = both.contains(document.activeElement);
  both.classList.add('swapped');
  both.dataset.at = at;
  both.querySelectorAll('.same').forEach((x, i) => x.setAttribute('aria-hidden', String(String(i) !== at)));
  const next = [...both.querySelectorAll<HTMLButtonElement>('.apart')].find((x) => x !== strip)!;
  next.disabled = false;
  if (here) next.focus({ preventScroll: true });
  strip.disabled = true;
  sayFront(both);
}

/** What somebody hears of a part of the page: a bar says its own word. */
const heard = (e: Element): string =>
  (e.getAttribute('aria-label') ?? [...e.childNodes].map((n) => (n instanceof Element ? ` ${heard(n)} ` : n.textContent)).join('')).replace(/\s+/g, ' ').trim();
let said: ReturnType<typeof setTimeout> | undefined;
/** Says something to those who listen. Once it is heard it goes again: it would be read out once more at the end of the page, and an amount in it may be covered by then. */
export function aloud(words: string): void {
  const box = document.getElementById('aloud')!;
  clearTimeout(said);
  box.textContent = words;
  if (words) said = setTimeout(() => (box.textContent = ''), 5000);
}
/** Whoever listens is on the strip of the other page after a press, so the one that lies on top now is read out: its name, all that it says, and who. */
export function sayFront(both: HTMLElement): void {
  const [same, strip] = both.children[Number(both.dataset.at)]?.children ?? [];
  const [names, who] = strip?.children ?? [];
  if (same && names?.firstElementChild && who) aloud([...[...same.children].map(heard), `${heard(names.firstElementChild)} ${heard(who)}`].join('. '));
}

/** What the app is known by: a speech bubble, and in it a line that nobody can read. */
export const BUBBLE = 'M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z';
export const LINE = 'M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z';
export const logo = (size = 30) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><path d="${BUBBLE}" fill="#c4fc50"/><path d="${LINE}" fill="#131313"/></svg>`;
