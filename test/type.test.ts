// One set of type for the app and the web page. In six rounds of small repairs it had grown to five weights, two dozen
// heights of a line and thirteen ways to space letters, each of them right where it stood, and nobody could tell them apart.
// What a text looks like says what part it plays, so there may be only as many looks as there are parts.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const FILES = ['miniapp/src/marks.css', 'miniapp/src/style.css', 'site/src/style.css'];
const rules = FILES.map((file) => [file, readFileSync(new URL(`../${file}`, import.meta.url), 'utf8').replace(/\/\*[^]*?\*\//g, '')] as const);
/** All that is said about this property, each thing once. */
const said = (css: string, property: string) => [...new Set([...css.matchAll(new RegExp(`(?<![\\w-])${property}: ([^;}]+)`, 'g'))].map((m) => m[1].trim()))].sort();

describe('type', () => {
  it.each(rules)('has three weights: 500 is read, 700 is pressed or stands out, 900 is a title or a figure (%s)', (_, css) => {
    // The fonts themselves come with every weight there is.
    expect(said(css, 'font-weight').filter((x) => !['500', '700', '900', 'inherit', '400 900'].includes(x))).toEqual([]);
  });

  it.each(rules)('has one height of a line for each part a text plays (%s)', (_, css) => {
    const heights = ['1', ...['title', 'one', 'read', 'wide', 'huge', 'head'].map((x) => `var(--${x})`)];
    expect(said(css, 'line-height').filter((x) => !heights.includes(x))).toEqual([]);
    for (const font of said(css, 'font').filter((x) => x.includes('/'))) expect(font).toMatch(/\/(?:1|var\(--(?:read|wide)\)) /);
  });

  it.each(rules)('has its letters closer together the larger they are, in four steps (%s)', (_, css) => {
    expect(said(css, 'letter-spacing').filter((x) => !['0', 'inherit', '-.012em', '-.02em', '-.03em', '-.04em'].includes(x))).toEqual([]);
  });

  it('names each of these heights once, and the page two more for what is as large as a poster', () => {
    const all = rules.map(([, css]) => css).join();
    for (const name of ['title', 'one', 'read', 'wide']) expect(all.match(new RegExp(`--${name}: `, 'g')), name).toHaveLength(1);
    // Korean fills its lines from top to bottom, Latin letters do not.
    for (const name of ['huge', 'head']) expect(all.match(new RegExp(`--${name}: `, 'g')), name).toHaveLength(2);
  });
});
