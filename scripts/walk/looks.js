// Runs in the page. Measures the screen that is open and returns what a person would stumble over, one
// line each: things at the very edge, cut off, too small to hit, too faint to read, on top of each other, or
// words torn in two.
// The numbers are those of Apple's Human Interface Guidelines and WCAG 2 AA: a finger needs 44 × 44 points and
// a mouse 28 × 28, text 4.5 : 1 against its ground (3 : 1 when it is large), and nothing smaller than 11 points.
(() => {
  const EDGE = 14, FINGER = matchMedia('(any-pointer: coarse)').matches ? 44 : 28, SMALLEST = 11;
  /** These reach from side to side on purpose. */
  const WIDE = 'html, body, #app, .screen, .hero, .over, .shade, .sheet, .stays, .foot, .splash, .bleed, .bleed > *, .in, .night, .steps, .first, .limits, .coins *, .bar-top, .key *';
  const W = innerWidth;
  const top = document.querySelector('.over .sheet') ?? document.querySelector('.screen') ?? document.body;
  const found = new Set();
  const name = (el) => {
    const said = (el.innerText || el.getAttribute?.('aria-label') || el.placeholder || '').replace(/\s+/g, ' ').trim().slice(0, 28);
    return `${el.id ? '#' + el.id : el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : el.localName}${said ? ` “${said}”` : ''}`;
  };
  const seen = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  /** The bar that stays at the upper edge. Everything else is scrolled away under it. */
  const bar = document.querySelector('.bar-top');
  const under = (el) => (bar && !bar.contains(el) ? bar.getBoundingClientRect().bottom : 0);
  /** Inside something that is pushed sideways with a finger, only part of it has to show. */
  const slides = (el) => { for (let a = el; a && a !== document.body; a = a.parentElement) if (/auto|scroll/.test(getComputedStyle(a).overflowX) && a.scrollWidth > a.clientWidth + 1) return true; return false; };

  /** What is left of a box once everything around it that cuts off what sticks out has done so. */
  const left = (r, el) => {
    let { left: l, right: x, top: t, bottom: b } = r;
    for (let a = el; a && a !== document.body; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (s.overflowX === 'visible' && s.overflowY === 'visible') continue;
      const c = a.getBoundingClientRect();
      if (s.overflowX !== 'visible') [l, x] = [Math.max(l, c.left), Math.min(x, c.right)];
      if (s.overflowY !== 'visible') [t, b] = [Math.max(t, c.top), Math.min(b, c.bottom)];
    }
    return { left: l, right: x, top: t, bottom: b, width: x - l, height: b - t };
  };

  if (document.scrollingElement.scrollWidth > W + 1) found.add(`sideways: the page is ${document.scrollingElement.scrollWidth} wide in a window of ${W}`);

  // ---------- colours ----------
  const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const rgba = (css) => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = css; canvas.fillRect(0, 0, 1, 1); const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data; return [r, g, b, a / 255]; };
  const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
  const light = ([r, g, b]) => { const [x, y, z] = [r, g, b].map((v) => (v /= 255) <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * x + 0.7152 * y + 0.0722 * z; };
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  /** The solid colours of a background that is made of gradients. Of several the first lies on top; one that lets the ground through does not count. */
  const solids = (image) => {
    const layers = [''];
    let depth = 0;
    for (const c of image) {
      depth += c === '(' ? 1 : c === ')' ? -1 : 0;
      if (c === ',' && !depth) layers.push('');
      else layers[layers.length - 1] += c;
    }
    return layers.map((l) => (l.match(/(?:rgba?|color|oklab|oklch)\([^()]*\)/gi) ?? []).map(rgba).filter((c) => c[3] >= 0.995)).find((l) => l.length) ?? [];
  };
  /** What lies behind an element: one colour, or all those of a gradient. Empty when a picture does. */
  const grounds = (el) => {
    const layers = [];
    let deepest = [[255, 255, 255, 1]];
    for (let a = el; a; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (/url\(/.test(s.backgroundImage)) return [];
      const stops = solids(s.backgroundImage);
      if (stops.length) { deepest = stops; break; }
      // The thumb of a switch is drawn under the half that is chosen.
      const thumb = el.matches('.seg > [aria-pressed=true]') && a.matches('.seg') ? rgba(getComputedStyle(a, '::before').backgroundColor) : undefined;
      for (const c of [thumb, rgba(s.backgroundColor)]) if (c?.[3] > 0) layers.push(c);
      if (layers.some((c) => c[3] >= 0.995)) break;
    }
    const last = layers.findIndex((c) => c[3] >= 0.995);
    const above = (last < 0 ? layers : layers.slice(0, last + 1)).reverse();
    return deepest.map((under) => above.reduce((b, f) => over(f, b), under));
  };
  /** The poorest contrast of a colour on what lies behind. */
  const poorest = (colour, el) => Math.min(...grounds(el).map((g) => contrast(over(rgba(colour), g), g)));
  const isLarge = (s) => parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.6 && Number(s.fontWeight) >= 700);
  const tooFaint = (ratio, s) => ratio < (isLarge(s) ? 3 : 4.5) - 0.005;

  // ---------- text ----------
  const lines = [];
  const walk = document.createTreeWalker(top, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode, el = node.parentElement;
    if (!node.textContent.trim() || !el || !seen(el) || el.closest('script, style, noscript, [aria-hidden=true] .ghost, option')) continue;
    const s = getComputedStyle(el), size = parseFloat(s.fontSize);
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const whole of range.getClientRects()) {
      const r = left(whole, el);
      if (r.width < 2 || r.height < 2) continue;
      lines.push({ el, node, r });
      if (!slides(el) && !el.closest('.coins') && (r.left < EDGE - 0.5 || r.right > W - EDGE + 0.5)) found.add(`edge: ${name(el)} stands ${Math.round(Math.min(r.left, W - r.right))} from the side`);
    }
    if (size < SMALLEST) found.add(`tiny: ${name(el)} is ${size} px`);
    // Addresses and the log may break anywhere. A word, a name or a number may not, and what Korean adds to a word stays with it.
    if (!el.closest('.long, .addr, pre, code'))
      for (const word of node.textContent.matchAll(/[\p{L}\p{N}.,$%+−']{3,}|\S[”’)%]\u2060?\p{Script=Hangul}+/gu)) {
        const part = document.createRange();
        part.setStart(node, word.index);
        part.setEnd(node, word.index + word[0].length);
        const tops = [...part.getClientRects()].filter((r) => r.width > 1).map((r) => r.top);
        if (Math.max(...tops) - Math.min(...tops) > size * 0.6) found.add(`torn: “${word[0].slice(0, 24)}” in ${name(el)}`);
      }
    // What lies under glass is not meant to be read.
    if (el.closest('button:disabled, [aria-disabled=true], .secret, .cover, .veil, .shut .chat')) continue;
    const ratio = poorest(s.color, el);
    if (tooFaint(ratio, s)) found.add(`faint: ${name(el)} has ${ratio.toFixed(2)} : 1`);
  }
  for (const f of top.querySelectorAll('input, textarea')) {
    if (!seen(f) || !f.placeholder || f.value || f.closest('.shut')) continue;
    const ratio = poorest(getComputedStyle(f, '::placeholder').color, f);
    if (tooFaint(ratio, getComputedStyle(f))) found.add(`faint: the hint of ${name(f)} has ${ratio.toFixed(2)} : 1`);
  }
  // Two texts on one spot. The ends of a line may touch.
  for (let i = 0; i < lines.length; i++)
    for (let j = i + 1; j < lines.length; j++) {
      const [a, b] = [lines[i], lines[j]];
      // The coins of the first screen stand behind its card on purpose, and older records lie under the newest.
      if (a.node === b.node || a.el.closest('.over') !== b.el.closest('.over') || a.el.closest('.bar-top') !== b.el.closest('.bar-top') || [a, b].some((x) => x.el.closest('.hero .disc, .slips > :not(:last-child)'))) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      const fixed = (x) => { for (let e = x.el; e; e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return true; return false; };
      if (w > 3 && h > Math.min(a.r.height, b.r.height) * 0.45 && fixed(a) === fixed(b)) found.add(`overlap: ${name(a.el)} and ${name(b.el)}`);
    }

  // ---------- boxes and controls ----------
  for (const el of top.querySelectorAll('*')) {
    if (!seen(el)) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const drawn = rgba(s.backgroundColor)[3] > 0.02 || parseFloat(s.borderTopWidth) > 0 || el.localName === 'img';
    if (drawn && !el.matches(WIDE) && !el.closest('.coins') && !slides(el) && !el.closest('svg') && (r.left < EDGE - 6 || r.right > W - EDGE + 6)) found.add(`edge: the box ${name(el)} stands ${Math.round(Math.min(r.left, W - r.right))} from the side`);
    if (/hidden|clip/.test(s.overflowX) && el.scrollWidth > el.clientWidth + 1 && s.textOverflow !== 'ellipsis' && el.innerText?.trim() && !el.matches(WIDE)) found.add(`cut off: ${name(el)} needs ${el.scrollWidth}, has ${el.clientWidth}`);
  }
  for (const el of top.querySelectorAll('button, a[href], input, textarea, select, [data-do], summary')) {
    if (!seen(el) || el.disabled) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.bottom < 0 || r.top > innerHeight) continue;
    // Whatever stands in the middle of a sentence is as high as its line.
    if (getComputedStyle(el).display === 'inline' || (el.parentElement.localName !== 'div' && [...el.parentElement.childNodes].some((n) => n.nodeType === 3 && n.data.trim()))) continue;
    // Half out of its window, it is waiting to be pulled in.
    if (left(r, el.parentElement).height < r.height - 1 || r.top < under(el)) continue;
    const [x, y] = [r.left + r.width / 2, r.top + r.height / 2];
    const hits = (px, py) => { const e = document.elementFromPoint(px, py); return px < 1 || py < 1 || px > W - 1 || py > innerHeight - 1 || (e && (el === e || el.contains(e) || e.control === el || e.closest('label')?.control === el)); };
    const reach = (dx, dy) => { let n = 0; while (n < FINGER / 2 && hits(x + dx * (n + 0.5), y + dy * (n + 0.5))) n += 0.5; return n; };
    if (!hits(x, y)) continue;
    const [w, h] = [reach(-1, 0) + reach(1, 0), reach(0, -1) + reach(0, 1)];
    // A place that begins between two pixels loses one of them here, but not under a finger.
    if (Math.max(w, Math.min(r.width, FINGER)) < FINGER - 1 || h < FINGER - 1) found.add(`small: ${name(el)} can be hit on ${Math.round(Math.max(w, Math.min(r.width, FINGER)))} × ${Math.round(h)}`);
  }
  return [...found];
})()
