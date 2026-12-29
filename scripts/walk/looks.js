// Runs in the page. Measures the screen that is open and returns what a person would stumble over, one
// line each: things at the very edge, cut off, out of the box they stand on, too small to hit, too faint to read,
// on top of each other, a word torn in two or left alone on a line. And for those who listen or go by keyboard: a place that is lost, a screen without a
// title, a name that says too much, a ring that cannot be seen.
// The numbers are those of Apple's Human Interface Guidelines and WCAG 2 AA: a finger needs 44 × 44 points and
// a mouse 28 × 28, text 4.5 : 1 against its ground (3 : 1 when it is large), and nothing smaller than 11 points.
(() => {
  const EDGE = 14, FINGER = matchMedia('(any-pointer: coarse)').matches ? 44 : 28, SMALLEST = 11;
  /** WebKit counts up to two pixels at the edge of a thing to its neighbour, which is as large for that. Elsewhere one is lost where something begins between two pixels. */
  const LOST = navigator.vendor.startsWith('Apple') ? 2 : 1;
  /** These reach from side to side on purpose. */
  const WIDE = 'html, body, #app, .screen, .hero, .over, .shade, .sheet, .stays, .foot, .splash, .in, .night, .steps, .first, .limits, .coins *, .bar-top, .key *';
  const W = innerWidth;
  const top = document.querySelector('.over .sheet') ?? document.querySelector('.screen') ?? document.body;
  const found = new Set();
  const name = (el) => {
    const said = (el.innerText || el.getAttribute?.('aria-label') || el.placeholder || '').replace(/\s+/g, ' ').trim().slice(0, 28);
    return `${el.id ? '#' + el.id : el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.') : el.localName}${said ? ` “${said}”` : ''}`;
  };
  const seen = (el) => el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
  const sticks = (el) => getComputedStyle(el).position === 'sticky';
  /** What stays at the upper edge. Everything else is scrolled away under it. */
  const bar = [...top.querySelectorAll('.stays')].find(sticks) ?? document.querySelector('.bar-top');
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

  /** The buttons that stay in sight at the lower edge, as long as there is more to come below them. */
  const foot = [...top.querySelectorAll('.foot')].find(sticks);
  const rest = document.querySelector('.over .inner') ?? document.scrollingElement;
  const covered = (r, el) => !!foot && !foot.contains(el) && r.bottom > foot.getBoundingClientRect().top && rest.scrollTop + rest.clientHeight < rest.scrollHeight - 1;

  if (document.scrollingElement.scrollWidth > W + 1) found.add(`sideways: the page is ${document.scrollingElement.scrollWidth} wide in a window of ${W}`);
  // Pulled up by a hair, it looks as if there were more to come. What stands on a screen may be as long as that by chance, but nothing else.
  const longer = document.scrollingElement.scrollHeight - innerHeight, screen = document.querySelector('.screen');
  if (longer > 0 && longer < 4 && screen && screen.getBoundingClientRect().height <= innerHeight + 0.01) found.add(`a hair too long: the page is ${longer} px longer than the window`);

  // ---------- colours ----------
  const canvas = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true });
  const read = (css) => { canvas.clearRect(0, 0, 1, 1); canvas.fillStyle = css; canvas.fillRect(0, 0, 1, 1); const [r, g, b, a] = canvas.getImageData(0, 0, 1, 1).data; return [r, g, b, a / 255]; };
  /** Each colour is read once, and not for every piece of text anew. */
  const known = new Map();
  const rgba = (css) => known.get(css) ?? (known.set(css, read(css)), known.get(css));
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
      // A glass that is waiting to be drawn over the words has no width yet, and is no ground.
      const stops = /^0(px|%)/.test(s.backgroundSize) ? [] : solids(s.backgroundImage);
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
  /** The card, the page or the button that a text stands on: what has a colour or an edge of its own. */
  const boxOf = (el) => {
    for (let a = el; a && a !== document.body && a !== top; a = a.parentElement) {
      const s = getComputedStyle(a);
      if (!s.display.startsWith('inline ') && s.display !== 'inline' && s.display !== 'contents' && (rgba(s.backgroundColor)[3] > 0 || solids(s.backgroundImage).length || (parseFloat(s.borderLeftWidth) && parseFloat(s.borderRightWidth)))) return a.getBoundingClientRect();
    }
    return undefined;
  };
  const lines = [];
  /**
   * What somebody typed or could type, the 24 words, a state as Telegram writes it, and what goes on from the amount
   * in front of it. All else that stands by itself begins with a capital letter.
   */
  const AS_IT_IS = '.words, .choices, #near, .long, .addr, pre, code, .me, [data-say], #chips, #prices, .cases dd';
  /** Whether a text begins something: a line, a cell, a button. In a row, what stands beside bare text goes on with it, and below it does not. */
  const begins = (node) => {
    const runsOn = (x) => x.nodeType === Node.TEXT_NODE || (/^(inline|contents)/.test(getComputedStyle(x).display) && !x.matches('br, .dotted > span'));
    const inRow = (x) => /flex/.test(getComputedStyle(x).display) && getComputedStyle(x).flexDirection.startsWith('row');
    const before = (x) => {
      let b = x.previousSibling;
      // A heading that is broken by hand is one sentence all the same.
      while (b && !b.textContent.trim() && (b.nodeName !== 'BR' || b.parentElement.closest('h1, h2, h3'))) b = b.previousSibling;
      return b;
    };
    let part = node;
    // A sentence can have a part of the line to itself, and what stands before the text in there it goes on with.
    for (; runsOn(part.parentElement); part = part.parentElement) if (before(part) && runsOn(before(part))) return false;
    const box = part.parentElement, inBox = before(part), beside = before(box);
    return !(inBox && (runsOn(inBox) || inRow(box))) && !(beside?.nodeType === Node.TEXT_NODE && inRow(box.parentElement));
  };
  /** Of a text that was cut for the sake of some iPhones, see `cut` in miniapp/src/marks.ts, all the parts; and where a letter of it lies. */
  const COMMENT = Node.COMMENT_NODE, TEXT = Node.TEXT_NODE;
  const goesOnHere = (node) => node.previousSibling?.nodeType === COMMENT && node.previousSibling.previousSibling?.nodeType === TEXT;
  const partsOf = (node) => { const parts = [node]; for (let c = node.nextSibling; c?.nodeType === COMMENT && c.nextSibling?.nodeType === TEXT; c = c.nextSibling.nextSibling) parts.push(c.nextSibling); return parts; };
  const rangeIn = (parts, from, to) => {
    const at = (i, end) => { let k = 0; while (k < parts.length - 1 && (end ? i > parts[k].length : i >= parts[k].length)) i -= parts[k++].length; return [parts[k], i]; };
    const range = document.createRange();
    range.setStart(...at(from, false));
    range.setEnd(...at(to, true));
    return range;
  };
  /** What is meant for the browser, or came out of the program where something was missing, and is no word for a person. */
  const RAW = /<!--|&(?:#?\w+);|\bundefined\b|\bNaN\b|\[object/;
  for (const el of top.querySelectorAll('[aria-label], [aria-valuetext], [placeholder], [title], [alt]'))
    for (const a of ['aria-label', 'aria-valuetext', 'placeholder', 'title', 'alt']) if (RAW.test(el.getAttribute(a) ?? '')) found.add(`raw: ${a} of ${name(el)} says “${el.getAttribute(a).slice(0, 40)}”`);
  const walk = document.createTreeWalker(top, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) {
    const node = walk.currentNode, el = node.parentElement;
    if (!node.textContent.trim() || !el || !seen(el) || el.closest('script, style, noscript, option')) continue;
    const s = getComputedStyle(el), size = parseFloat(s.fontSize);
    if (RAW.test(node.data) && !el.closest('pre, code')) found.add(`raw: ${name(el)} says “${RAW.exec(node.data)[0]}”`);
    // For the ear alone. What the eye sees in its place is painted, see `.dotted`, and is looked at below.
    if (el.matches('.dotted > i > i')) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const whole of range.getClientRects()) {
      const r = left(whole, el);
      if (r.width < 2 || r.height < 2) continue;
      lines.push({ el, node, r });
      const on = boxOf(el);
      if (on && (r.left < on.left - 1 || r.right > on.right + 1)) found.add(`out of its box: ${name(el)} by ${Math.round(Math.max(on.left - r.left, r.right - on.right))}`);
      if (!slides(el) && !el.closest('.coins') && (r.left < EDGE - 0.5 || r.right > W - EDGE + 0.5)) found.add(`edge: ${name(el)} stands ${Math.round(Math.min(r.left, W - r.right))} from the side`);
    }
    // Nothing of it shows: it is for the ear.
    if (lines.at(-1)?.node !== node) continue;
    if (size < SMALLEST) found.add(`tiny: ${name(el)} is ${size} px`);
    if (/^\s*[a-z]/.test(node.textContent) && !el.closest(AS_IT_IS) && node.previousSibling?.nodeName !== 'BR' && !goesOnHere(node) && begins(node)) found.add(`lower case: ${name(el)} begins with “${node.textContent.trim().slice(0, 24)}”`);
    // Addresses and the log may break anywhere. A word, a name or a number may not, and what Korean adds to a word stays with it.
    const parts = partsOf(node), said = parts.map((n) => n.data).join('');
    if (!goesOnHere(node) && !el.closest('.long, .addr, pre, code'))
      for (const word of said.matchAll(/[\p{L}\p{N}.,:…$%+−']{3,}|\S[”’)%]\u2060?\p{Script=Hangul}+/gu)) {
        // Its first and its last letter are asked, not the whole of it: when a line ends in front of a word, Safari counts the gap there to the word.
        const [first, last] = [word.index, word.index + word[0].length - 1].map((i) => [...rangeIn(parts, i, i + 1).getClientRects()].at(-1));
        if (last?.top - first?.top > size * 0.6) found.add(`torn: “${word[0].slice(0, 24)}” in ${name(el)}, from ${Math.round(first.left)}, ${Math.round(first.top)} to ${Math.round(last.left)}, ${Math.round(last.top)}`);
      }
    // Where a line ends, nothing is parted that belongs together, see `bound` in miniapp/src/marks.ts.
    if (!goesOnHere(node) && !el.closest('.long, .addr, pre, code')) {
      const words = [...said.matchAll(/[^\s\u00a0]+/g)];
      // After "<b>승인</b>" it begins with the rest of a word, which is none of its own.
      const goesOn = /^\S/.test(said) && node.previousSibling?.nodeType === 1 && node.previousSibling.nodeName !== 'BR' && getComputedStyle(node.previousSibling).display.startsWith('inline');
      const topOf = (i) => rangeIn(parts, i, i + 1).getBoundingClientRect().top;
      words.slice(1).forEach((next, i) => {
        const [a, b] = [goesOn && !i ? '' : words[i][0], next[0]];
        const leans = /^(?:수(?:는|도|만)?|때(?:는|도|만|마다|까지)?|뒤(?:에|로)?|번(?:에|만|째)?|데|지|중|것\S*)[.,]?$/;
        const parted = leans.test(b) || (/^[“‘(]?\p{Script=Hangul}$/u.test(a) && !leans.test(a) && !/^\d/.test(b)) || (/\d$/.test(a) && /^\p{L}/u.test(b));
        // As wide as this there is not always a line for it, by what it measures or by how `bound` guesses it.
        const guess = [...`${a} ${b}`].reduce((n, c) => n + (/\p{Script=Hangul}/u.test(c) ? 0.87 : /\p{Lu}/u.test(c) ? 0.72 : /[\p{Ll}\d]/u.test(c) ? 0.63 : 0.3), 0);
        const wide = () => [words[i], next].reduce((n, w) => n + rangeIn(parts, w.index, w.index + w[0].length).getBoundingClientRect().width, size / 3);
        if (parted && guess <= 7 && topOf(next.index) - topOf(words[i].index + a.length - 1) > size * 0.6 && wide() < size * 6.8) found.add(`parted: “${a} / ${b}” in ${name(el)}`);
      });
    }
    // A dot between two things belongs between them, not at the end of a line or in front of the next.
    for (const dot of node.textContent.matchAll(/·/g)) {
      const all = document.createTreeWalker(el.closest('p, li, h1, h2, h3, small, button, div') ?? el, NodeFilter.SHOW_TEXT);
      const signs = [];
      while (all.nextNode()) for (const x of all.currentNode.data.matchAll(/\S/gu)) signs.push([all.currentNode, x.index, x[0].length]);
      const at = signs.findIndex(([n, i]) => n === node && i === dot.index);
      const [before, own, after] = [signs[at - 1], signs[at], signs[at + 1]].map((x) => {
        if (!x) return undefined;
        const one = document.createRange();
        one.setStart(x[0], x[1]);
        one.setEnd(x[0], x[1] + x[2]);
        return one.getBoundingClientRect();
      });
      if ([before, after].some((r) => r && r.height && Math.abs((r.top + r.bottom - own.top - own.bottom) / 2) > size * 0.6)) found.add(`dot: a line of ${name(el.closest('p, li, h1, h2, h3, small, button, div') ?? el)} begins or ends with “·”`);
    }
    // What lies under glass is not meant to be read.
    if (el.closest('button:disabled, [aria-disabled=true], .secret, .cover, .veil, .shut .chat')) continue;
    const ratio = poorest(s.color, el);
    if (tooFaint(ratio, s)) found.add(`faint: ${name(el)} has ${ratio.toFixed(2)} : 1`);
  }
  // Whatever is bold is read at one glance. In two lines, as they come, the last can be one short word: if not here, then on a phone a little wider. So `balance` has to share them out.
  const looked = new Set();
  for (const { el } of lines) {
    let box = el;
    while (/^(inline|contents)$/.test(getComputedStyle(box).display)) box = box.parentElement;
    const s = getComputedStyle(box);
    if (looked.has(box) || Number(s.fontWeight) < 700 || (s.textWrapStyle ?? s.textWrap ?? 'balance') === 'balance' || box.closest('.long, .addr, .words, .me, pre, code')) continue;
    looked.add(box);
    // A figure with its name below it is no text of two lines.
    if ([...box.children].some((x) => !/^(inline|contents|none)/.test(getComputedStyle(x).display))) continue;
    const all = [], range = document.createRange();
    range.selectNodeContents(box);
    for (const r of range.getClientRects()) {
      if (r.width < 1 || r.height < 2) continue;
      const line = all.find((x) => Math.abs(x.y - (r.top + r.bottom) / 2) < r.height * 0.6);
      if (line) [line.from, line.to] = [Math.min(line.from, r.left), Math.max(line.to, r.right)];
      else all.push({ y: (r.top + r.bottom) / 2, from: r.left, to: r.right });
    }
    if (all.length > 1) found.add(`left over: ${name(box)} takes ${all.length} lines as they come, of ${all.map((x) => Math.round(x.to - x.from)).join(', ')} px`);
  }
  for (const f of top.querySelectorAll('input, textarea')) {
    if (!seen(f) || !f.placeholder || f.value || f.closest('.shut')) continue;
    const ratio = poorest(getComputedStyle(f, '::placeholder').color, f);
    if (tooFaint(ratio, getComputedStyle(f))) found.add(`faint: the hint of ${name(f)} has ${ratio.toFixed(2)} : 1`);
  }
  // The dot that is painted between two things: on one line with both of them, or not there at all.
  for (const gap of top.querySelectorAll('.dotted > i')) {
    if (!seen(gap)) continue;
    if (getComputedStyle(gap).backgroundImage === 'none' && parseFloat(getComputedStyle(gap.firstElementChild ?? gap).fontSize) < SMALLEST) found.add(`painted dot: none is drawn in ${name(gap.parentElement)}, and none written`);
    const middle = (r) => (r.top + r.bottom) / 2, [before, after] = [[...gap.previousElementSibling.getClientRects()].at(-1), gap.nextElementSibling.getClientRects()[0]];
    for (const r of gap.getClientRects()) if (r.width > 1 && [before, after].some((x) => Math.abs(middle(x) - middle(r)) > r.height * 0.6)) found.add(`painted dot: a line of ${name(gap.parentElement)} begins or ends with one`);
  }
  // The arrow between what is given and what is got lies on both, but on no figure. What letters leave free above and below them does not count.
  for (const el of top.querySelectorAll('.pair .flip')) {
    const r = el.getBoundingClientRect(), ring = /(\d+)px\)?$/.exec(getComputedStyle(el).boxShadow.replace(/rgba?\([^)]*\)/, '').trim())?.[1] ?? 0;
    const [x, y, far] = [r.left + r.width / 2, r.top + r.height / 2, r.width / 2 + Number(ring)];
    for (const { el: text, r: t } of lines) {
      if (el.contains(text)) continue;
      const near = (v, from, to) => Math.max(from - v, 0, v - to);
      if (Math.hypot(near(x, t.left, t.right), near(y, t.top + t.height * 0.22, t.bottom - t.height * 0.24)) < far - 0.5) found.add(`covered: the arrow lies on ${name(text)}`);
    }
  }
  // A camera finds a code by the white around it: four of its squares on every side, in the code's own box, whatever that lies on.
  for (const box of top.querySelectorAll('.qr')) {
    const code = box.querySelector('svg'), dark = box.querySelector('svg path');
    if (!dark || !seen(box)) continue;
    const [r, c] = [box.getBoundingClientRect(), dark.getBoundingClientRect()];
    const square = code.getBoundingClientRect().width / code.viewBox.baseVal.width;
    const free = Math.min(c.left - r.left, r.right - c.right, c.top - r.top, r.bottom - c.bottom) / square;
    if (free < 3.9) found.add(`code: only ${free.toFixed(1)} squares of white around ${name(box)}`);
  }
  // Two texts on one spot. The ends of a line may touch.
  for (let i = 0; i < lines.length; i++)
    for (let j = i + 1; j < lines.length; j++) {
      const [a, b] = [lines[i], lines[j]];
      // The coins of the first screen stand behind its card on purpose, and older records lie under the newest.
      if (a.node === b.node || a.el.closest('.over') !== b.el.closest('.over') || a.el.closest('.bar-top') !== b.el.closest('.bar-top') || [a, b].some((x) => x.el.closest('.hero .disc, .slips > :not(:last-child), .twice .same[aria-hidden=true]'))) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left), h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      const fixed = (x) => { for (let e = x.el; e && !e.matches('.over'); e = e.parentElement) if (/fixed|sticky/.test(getComputedStyle(e).position)) return true; return false; };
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
    // What stands in a row ends where the row's own edge begins. Pushed out by its neighbour, it no longer stands in line with what lies above it.
    const row = el.parentElement, q = getComputedStyle(row);
    if (!/flex|grid/.test(q.display) || /absolute|fixed/.test(s.position) || !el.innerText?.trim() || slides(el)) continue;
    const o = row.getBoundingClientRect(), scale = o.width / (row.offsetWidth || o.width), inner = o.right - (parseFloat(q.paddingRight) + parseFloat(q.borderRightWidth)) * scale;
    // Of a box that nobody sees only the words in it count.
    let end = drawn ? r.right : 0;
    const words = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), range = document.createRange();
    while (!drawn && words.nextNode()) {
      const { data, parentElement: by } = words.currentNode;
      if (!data.trim() || !seen(by)) continue;
      range.selectNodeContents(words.currentNode);
      // Words that are only there to be heard stand in a box that shows nothing of them.
      for (const x of range.getClientRects()) { const shown = left(x, by); if (shown.width > 1) end = Math.max(end, shown.right); }
    }
    const out = Math.round(end + Math.min(0, parseFloat(s.marginRight)) * scale - inner);
    if (out > 1) found.add(`sticks out: ${name(el)} by ${out} at the end of ${name(row)}`);
  }
  for (const el of top.querySelectorAll('button, a[href], input, textarea, select, [data-do], summary')) {
    if (!seen(el) || el.disabled) continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.bottom < 0 || r.top > innerHeight) continue;
    // Whatever stands in the middle of a sentence is as high as its line.
    if (getComputedStyle(el).display === 'inline' || (el.parentElement.localName !== 'div' && [...el.parentElement.childNodes].some((n) => n.nodeType === 3 && n.data.trim()))) continue;
    // Half out of its window, it is waiting to be pulled in.
    if (left(r, el.parentElement).height < r.height - 1 || r.top < under(el) || covered(r, el)) continue;
    // Of what lies half below an open menu, the rest waits until the menu is gone.
    const menu = document.querySelector(':popover-open'), m = menu?.getBoundingClientRect();
    if (m && !menu.contains(el) && r.left < m.right && r.right > m.left && r.top < m.bottom && r.bottom > m.top) continue;
    const hits = (px, py) => { const e = document.elementFromPoint(px, py); return px < 1 || py < 1 || px > W - 1 || py > innerHeight - 1 || (e && (el === e || el.contains(e) || e.control === el || e.closest('label')?.control === el)); };
    /** How wide and how high it can be hit around a point on its middle line. */
    const room = (y, far) => {
      const x = r.left + r.width / 2;
      const reach = (dx, dy) => { let n = 0; while (n < far && hits(x + dx * (n + 0.5), y + dy * (n + 0.5))) n += 0.5; return n; };
      return hits(x, y) ? [Math.max(reach(-1, 0) + reach(1, 0), Math.min(r.width, FINGER)), reach(0, -1) + reach(0, 1)] : [0, 0];
    };
    const enough = ([w, h]) => w >= FINGER - LOST && h >= FINGER - LOST;
    const middle = room(r.top + r.height / 2, FINGER / 2);
    if (!middle[0] || enough(middle)) continue;
    // A high field with a smaller button in its corner is hit above that.
    if (r.height > 2 * FINGER && [0.25, 0.75].some((part) => enough(room(r.top + r.height * part, FINGER)))) continue;
    const [mx, my] = [r.left + r.width / 2, r.top + r.height / 2];
    const missed = [[r.left + 1.5, my], [r.right - 1.5, my], [mx, r.top + 1.5], [mx, r.bottom - 1.5]].find(([px, py]) => !hits(px, py));
    const instead = missed && document.elementFromPoint(...missed);
    found.add(`small: ${name(el)} can be hit on ${middle.map(Math.round).join(' × ')}${instead ? `, at its edge ${name(instead)} is hit` : ''}`);
  }

  // ---------- for those who listen, and those who go by keyboard ----------
  if (document.querySelector('.screen')) {
    if (document.activeElement === document.body) found.add('lost: nothing has the focus');
    /** What a heading is called: by what it points to, by its own words, or by the names in it. */
    const called = (h) => [...(h.getAttribute('aria-labelledby') ?? '').split(' ').map((id) => document.getElementById(id)?.innerText), h.innerText, ...[...h.querySelectorAll('[aria-label]')].map((x) => x.getAttribute('aria-label'))].join(' ').trim();
    const titles = [...document.querySelectorAll('.screen h1')].filter((h) => h.checkVisibility({ visibilityProperty: true }));
    if (titles.length !== 1 || !called(titles[0])) found.add(`title: ${titles.length} of them${titles.length === 1 ? ', without a word' : ''}`);
  }
  // Two words that run on in one line, with only a margin between them, are read out as one. A sign may stand close to its number.
  const pieces = document.createTreeWalker(top, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  /** Whether nothing but what runs on in the line lies between a text and the box. */
  const runsOn = (n, box) => { for (let e = n.parentElement; e !== box; e = e.parentElement) if (getComputedStyle(e).display !== 'inline') return false; return !/flex|grid/.test(getComputedStyle(box).display); };
  for (let n, before; (n = pieces.nextNode()); ) {
    if (n.nodeType === 1 || !n.data.trim()) { if (n.nodeType === 1 ? /^(BR|svg|IMG|INPUT)$/.test(n.nodeName) : /\s/.test(n.data)) before = undefined; continue; }
    if (n.parentElement.closest('[aria-hidden=true], [aria-label], script, style, noscript, .quiet') || !seen(n.parentElement)) continue;
    if (before && /[\p{L}\p{N}%.)”]$/u.test(before.data) && /^[\p{L}\p{N}$“(]/u.test(n.data)) {
      let box = n.parentElement;
      while (!box.contains(before)) box = box.parentElement;
      const [a, b] = [[before, before.length - 1], [n, 0]].map(([text, i]) => { const r = document.createRange(); r.setStart(text, i); r.setEnd(text, i + 1); return r.getBoundingClientRect(); });
      const size = parseFloat(getComputedStyle(n.parentElement).fontSize);
      if (a.width && b.width && Math.abs(a.bottom - b.bottom) < size && b.left - a.right > 0.14 * size && runsOn(before, box) && runsOn(n, box)) found.add(`glued: “${before.data.trim().slice(-20)}” and “${n.data.trim().slice(0, 20)}” stand apart, and are read as one word`);
    }
    before = n;
  }
  for (const el of top.querySelectorAll('[aria-label]')) if (/[0-9A-Za-z]{30}/.test(el.getAttribute('aria-label'))) found.add(`endless: ${name(el)} is one word of ${el.getAttribute('aria-label').length} letters`);
  for (const el of top.querySelectorAll('.cover')) if (el.getAttribute('role') !== 'img') found.add(`read out: ${name(el)} lies under a bar`);
  for (const el of top.querySelectorAll('[aria-pressed=true]')) {
    const other = [...el.parentElement.children].find((x) => x.getAttribute('aria-pressed') === 'false');
    if (!other || !seen(el)) continue;
    // The thumb of a switch counts only where the system leaves it its colour.
    const look = (x) => { const s = getComputedStyle(x), thumb = getComputedStyle(x.parentElement, '::before'); return [s.color, s.backgroundColor, s.borderColor, s.fontWeight, x === el && x.closest('.seg') && thumb.forcedColorAdjust === 'none' ? thumb.backgroundColor : ''].join(); };
    if (look(el) === look(other)) found.add(`same: chosen or not, ${name(el)} looks like ${name(other)}`);
  }
  // The ring around whatever has the keyboard: whole, and 3 : 1 against what it lies on.
  const had = document.activeElement;
  for (const el of top.querySelectorAll('a[href], button, select, summary')) {
    if (!seen(el) || el.disabled || el.closest('[inert]')) continue;
    el.focus({ preventScroll: true });
    if (!el.matches(':focus-visible')) continue;
    const s = getComputedStyle(el), out = parseFloat(s.outlineOffset) + parseFloat(s.outlineWidth);
    if (s.outlineStyle === 'none') { found.add(`ring: none around ${name(el)}`); continue; }
    // It takes the shape of what it goes around. What has no ground of its own, and is no link within a text, gets round corners like everything here.
    const bare = s.backgroundColor === 'rgba(0, 0, 0, 0)' && s.backgroundImage === 'none';
    if (bare && s.display !== 'inline' && parseFloat(s.borderTopLeftRadius) === 0) found.add(`ring: with sharp corners around ${name(el)}`);
    const windows = [];
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) if (getComputedStyle(a).overflowX !== 'visible') windows.push(a);
    // On how many sides it ends too early: at the edge of a box around it, or under what stays at the upper or lower edge.
    const cutOff = () => {
      const r = el.getBoundingClientRect(), boxes = windows.map((a) => a.getBoundingClientRect());
      const upper = [...boxes.map((c) => c.top), ...(bar && !bar.contains(el) && rest.contains(el) && sticks(bar) ? [bar.getBoundingClientRect().bottom] : [])];
      const lower = [...boxes.map((c) => c.bottom), ...(foot && !foot.contains(el) && rest.contains(el) ? [foot.getBoundingClientRect().top] : [])];
      return [Math.max(...boxes.map((c) => c.left)) - (r.left - out), r.right + out - Math.min(...boxes.map((c) => c.right)), Math.max(...upper) - (r.top - out), r.bottom + out - Math.min(...lower)].filter((d) => d > 1).length;
    };
    if (cutOff()) {
      // Whoever comes there by keyboard has it pulled into its window.
      const were = [document.scrollingElement, ...windows].map((a) => [a, a.scrollLeft, a.scrollTop]);
      el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      if (cutOff()) found.add(`ring: cut off on ${cutOff()} sides around ${name(el)}`);
      for (const [a, left, top] of were) a.scrollTo({ left, top, behavior: 'instant' });
    }
    const r = el.getBoundingClientRect();
    // Outside of the button it lies, on each side, on whatever reaches further there than the button does. Where a
    // neighbour begins, as in a switch, one side may be lost in it.
    const reaches = [(b) => r.left - b.left, (b) => b.right - r.right, (b) => r.top - b.top, (b) => b.bottom - r.bottom];
    const ratios = reaches.map((further) => {
      let a = el;
      while (out > 0 && a.parentElement && further(a.getBoundingClientRect()) <= 1) a = a.parentElement;
      return Math.min(...grounds(a).map((g) => contrast(over(rgba(s.outlineColor), g), g)));
    }).sort((a, b) => a - b);
    if (ratios[1] < 3) found.add(`ring: ${ratios[1].toFixed(2)} : 1 around ${name(el)}`);
  }
  if (had && had !== document.body) had.focus({ preventScroll: true });
  else document.activeElement?.blur?.();
  return [...found];
})()
