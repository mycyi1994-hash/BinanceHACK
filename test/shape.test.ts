// One set of colours, corners, light and movements for the app and the web page, as type.test.ts holds one set of type. In
// December 2026 somebody counted: 137 colours, 38 corners, 24 shadows, 46 lengths and 23 kinds of a movement, each of them
// right where it stood. Two cards, one below the other, had different corners, and nobody could have said why.
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const FILES = ['miniapp/src/marks.css', 'miniapp/src/style.css', 'site/src/style.css'];

interface Said {
  of: string;
  what: string;
  how: string;
}
/** Every line of a sheet, without what is told about it, and without its pictures: they have colours of their own. */
const linesOf = (css: string): Said[] =>
  [...css.replace(/\/\*[^]*?\*\/|@import [^;]+;/g, '').replace(/url\("[^"]*"\)/g, 'url()').matchAll(/([^{}]+)\{([^{}]*)\}/g)].flatMap(([, of, all]) =>
    [...all.matchAll(/([\w-]+):\s*([^;]+)/g)].map(([, what, how]) => ({ of: of.trim(), what, how: how.trim() })),
  );
/** What a comma or a space parts, but not one inside of brackets. */
function parted(value: string, at: RegExp): string[] {
  let deep = 0;
  const found = [''];
  for (const c of value) {
    deep += c === '(' ? 1 : c === ')' ? -1 : 0;
    if (deep === 0 && at.test(c)) found.push('');
    else found[found.length - 1] += c;
  }
  return found.map((x) => x.trim()).filter(Boolean);
}
const shown = (some: Said[]) => some.map(({ of, what, how }) => `${of} { ${what}: ${how} }`);

const sheets = FILES.map((file) => [file, linesOf(read(file))] as const);
/** Where names are given: by day, in the dark, and for whoever asked the system for more contrast. */
const LISTS = [':root', ":root[data-theme='dark']", ":root[data-theme='dark'], .night"];

describe.each(sheets)('the shape of things (%s)', (_, lines) => {
  const of = (what: RegExp) => lines.filter((x) => what.test(x.what));

  it('has every colour in one list, where it has a name', () => {
    const own = lines.filter(({ what, how }) => !what.includes('mask') && /#[\da-f]{3,8}\b|\b(?:rgb|hsl)a?\(|(?<![\w-])(?:white|black)(?![\w-])/i.test(how));
    expect(shown(own.filter((x) => !(x.what.startsWith('--') && LISTS.includes(x.of))))).toEqual([]);
  });

  it('has corners for a card, for what is pressed, for what carries cards, for what lies in one of those, for a word, and round ones', () => {
    // Besides those: the case of a phone, the tail of a bubble, and letters as large as a poster, which are measured by themselves.
    const known = /^(?:0|50%|inherit|\.1[36]em|var\(--(?:r-(?:card|press|carry|in|word|full)|case|tail)\)|calc\((?:var\(--case\) - 11px|40px \+ var\(--out\))\))$/;
    expect(shown(of(/^border(?:-[a-z]+)*-radius$/).filter(({ how }) => !parted(how, /\s/).every((x) => known.test(x))))).toEqual([]);
  });

  it('has two shadows: one page lies on another, and something hangs over the window. The rest are edges', () => {
    const edge = /^(?:inset )?0 0 0 (?:1px|1\.5px|2px|3px|4px|9px|200vmax|calc\(.*\)) var\(--[a-z\d-]+\)$/;
    expect(shown(of(/^box-shadow$/).filter(({ how }) => !parted(how, /,/).every((x) => ['none', 'var(--lies)', 'var(--hangs)'].includes(x) || edge.test(x))))).toEqual([]);
    expect(shown(of(/^(?:text-shadow|filter|backdrop-filter)$/))).toEqual([]);
  });

  it('moves in four lengths and five ways, but for what turns, blinks or tells a story', () => {
    // A wheel, the cursor, the name that is being written, a step on its way, the page until its language is known, what comes out of the wall, three dots, and a word for whoever has waited in vain.
    const stories = ['wheel .8s', 'blink 1.1s', 'written .7s', '--full 1s', 'hold 3s', 'come-out 1s', 'wait 1s', 'under 0s', 'visibility 0s', 'late 0s'];
    const known = (x: string) => x === 'none' || stories.some((s) => x.startsWith(s)) || /^(?:[a-z-]+ )?var\(--(?:t-(?:press|change|travel|glass)|breath)\)(?: |$)/.test(x);
    const moves = of(/^(?:transition|animation)$/).map((x) => ({ ...x, how: x.how.replace(' !important', '') }));
    expect(shown(moves.filter(({ how }) => !parted(how, /,/).every(known)))).toEqual([]);
    expect(shown(moves.filter(({ how }) => how.includes('cubic-bezier')))).toEqual([]);
  });

  it('is as pale as a finger, a pointer or a rest makes it', () => {
    expect(shown(of(/^opacity$/).filter(({ how }) => !/^(?:0|1|var\(--(?:pressed|pointed|off)\))$/.test(how)))).toEqual([]);
  });

  it('stands apart in steps of four', () => {
    const steps = [0, 2, 4, 8, 12, 16, 20, 24, 32, 40, 48, 64].map((n) => (n ? `${n}px` : '0'));
    expect(shown(of(/^(?:row-|column-)?gap$/).filter(({ how }) => !parted(how, /\s/).every((x) => steps.includes(x) || x === 'clamp(40px, 6vw, 96px)')))).toEqual([]);
  });
});

it('a name has one meaning, and each that is used has been given', () => {
  const given = (some: Said[]) => new Set(some.filter(({ what }) => what.startsWith('--')).map(({ what }) => what));
  const all = sheets.flatMap(([, lines]) => lines);
  const listed = given(all.filter((x) => LISTS.includes(x.of)));
  // On a ground of its own a part of the screen may have other colours, and a wide window another shape. That is all.
  const apart = ['bg', 'card', 'line', 'ink', 'grey', 'panel', 'up', 'mid', 'down', 'pill', 'on-pill', 'slab', 'side', 'along', 'across'].map((x) => `--${x}`);
  const isWhole = (x: Said) => LISTS.includes(x.of) || parted(x.of, /,/).every((s) => /^:root(?:\[[^\]]*\]|:[a-z-]+\([^)]*\))*$/.test(s));
  const twice = all.filter((x) => listed.has(x.what) && !isWhole(x) && !apart.includes(x.what));
  expect(shown(twice)).toEqual([]);
  // The app itself measures these, or Telegram does, and tells the style sheet.
  const code = ['miniapp/src/', 'miniapp/src/screens/', 'site/src/'].flatMap((folder) => readdirSync(new URL(`../${folder}`, import.meta.url)).filter((f) => f.endsWith('.ts')).map((f) => read(folder + f))).join();
  const used = new Set(all.flatMap(({ how }) => [...how.matchAll(/var\((--[\w-]+)/g)].map(([, name]) => name)));
  expect([...used].filter((name) => !given(all).has(name) && !name.startsWith('--tg-') && !code.includes(name))).toEqual([]);
});

it('no rule takes a movement away that another one gives to the same thing', () => {
  // The switch between your eyes and everybody else's did not glide for four days, because a rule about its colour stood after the one about its place.
  const moves = sheets.flatMap(([, lines]) => lines).filter(({ what, how }) => what === 'transition' && !how.startsWith('none'));
  /** What a rule is about in the end: `.homebar .seg::before` is about `.seg::before`. */
  const subject = (selector: string) => parted(selector, /[\s>+~]/).at(-1)!;
  /** The classes, states and names that something must have for a rule, each by itself. */
  const asks = (selector: string): string[] => subject(selector).match(/::?[\w-]+(?:\([^)]*\))?|\[[^\]]*\]|[.#]?[\w-]+|\*/g) ?? [];
  const names = (how: string) => parted(how, /,/).map((x) => (x.split(/\s/)[0] ?? '').replace(/^background-color$/, 'background'));
  const each = moves.flatMap((x) => parted(x.of, /,/).map((selector) => ({ selector, asks: asks(selector), names: names(x.how) })));
  const element = (all: string[]) => all.find((x) => x.startsWith('::')) ?? '';
  // Of what has no name but "button", only its surroundings tell which one it is.
  const named = each.filter((a) => a.asks.some((x) => /^[.#]/.test(x)));
  const lost = named.flatMap((a) =>
    each
      .filter((b) => b.selector !== a.selector && element(a.asks) === element(b.asks) && a.asks.every((x) => b.asks.includes(x)) && !a.names.every((x) => b.names.includes(x)))
      .map((b) => `${b.selector} moves ${b.names.join(', ')}, and no longer ${a.names.join(', ')} as ${a.selector} says`),
  );
  expect(lost).toEqual([]);
});

it('the code waits exactly as long as the screen moves', () => {
  const long = (name: string) => Number.parseFloat(sheets[0][1].find(({ what }) => what === `--t-${name}`)!.how) * 1000;
  const waits = (path: string, name: string) => Number(new RegExp(`const ${name} = (\\d+);`).exec(read(path))![1]);
  expect([waits('miniapp/src/line.ts', 'LEAVE_MS'), waits('miniapp/src/nav.ts', 'COMES_MS'), waits('miniapp/src/discreet.ts', 'SLIDE'), waits('miniapp/src/marks.ts', 'TURN_MS')]).toEqual([long('change'), long('travel'), long('travel'), long('glass')]);
});
