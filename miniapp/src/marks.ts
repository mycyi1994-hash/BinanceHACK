// Small pieces of HTML that the phone app and the web page draw the same way. Their look is in
// marks.css: yellow marks what only you see, the black bar what everybody else gets to see of you.

/** Makes a value from outside safe to put into HTML, also inside an attribute. */
export const esc = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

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
  up: 'M12 20V5m0 0-6.5 6.5M12 5l6.5 6.5',
  again: 'M19 12a7 7 0 1 1-2.2-5.1M19 4v4.5h-4.5',
  play: 'M8 5.8v12.4L18 12z',
} as const;
export type Icon = keyof typeof PATHS;
export const icon = (name: Icon, size = 24, stroke = 2) =>
  `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" style="width:${size}px;height:${size}px;stroke-width:${stroke}"><path d="${PATHS[name]}"/></svg>`;

/** The black bar. `label` is what a screen reader says instead. */
export const barOf = (label: string, width = 9.2) => `<i class="bar" role="img" aria-label="${label}" style="width:${width}em"></i>`;

export const kv = (label: string, value: string, id = '') => `<div class="kv"${id ? ` id="${id}"` : ''}><span>${label}</span><span>${value}</span></div>`;
