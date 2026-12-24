// Small pieces of HTML that the phone app and the web page draw the same way. Their look is in
// marks.css: lime is what only you see, black glass what everybody else gets to see of you.

export { esc } from '../../src/core/html';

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
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  set: 'M4 7.5h7.5M16.5 7.5H20M4 16.5h3.5M12.5 16.5H20M14 5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM10 14a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  key: 'M15.5 4a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12.3 11.7 4.5 19.5M7 17l2.5 2.5M9.6 14.4l2 2',
  del: 'M9 6h11v12H9l-6-6zM12.5 9.5l4 5m0-5-4 5',
  swap: 'M7 4v15m0 0-3.5-3.5M7 19l3.5-3.5M17 20V5m0 0-3.5 3.5M17 5l3.5 3.5',
  search: 'M11 4.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM16 16l4 4',
  pen: 'M5 19l1-4L16.5 4.5l3 3L9 18zM14 7l3 3',
  alert: 'M12 4.5 21 19.5H3zM12 10v4.5M12 17h.01',
  wait: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4.5l3 2',
  up: 'M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5',
  again: 'M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5',
  play: 'M8 5.8v12.4L18 12z',
  menu: 'M4 8.5h16M4 15.5h16',
  scan: 'M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M4 12h16',
} as const;
export type Icon = keyof typeof PATHS;
/** What Korean adds to a word stays with it: browsers would end the line after a quotation mark, a bracket or a percent sign. */
export const bound = (html: string): string => html.replace(/([”’)%])(?=\p{Script=Hangul})/gu, '$1\u2060');

/** `size`: beside text of the usual size. Whoever has set larger text gets larger signs, too. */
export const icon = (name: Icon, size = 24, stroke = 2) =>
  `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="--i:${size};stroke-width:${stroke}"><path d="${PATHS[name]}"/></svg>`;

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

/** What the app is known by: a speech bubble, and in it a line that nobody can read. */
export const BUBBLE = 'M12 6h40a8 8 0 0 1 8 8v28a8 8 0 0 1-8 8H30L16 60V50h-4a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z';
export const LINE = 'M17 22h30a5 5 0 0 1 5 5v2a5 5 0 0 1-5 5H17a5 5 0 0 1-5-5v-2a5 5 0 0 1 5-5z';
export const logo = (size = 30) => `<svg viewBox="0 0 64 64" width="${size}" height="${size}" aria-hidden="true"><path d="${BUBBLE}" fill="#c4fc50"/><path d="${LINE}" fill="#131313"/></svg>`;
