// The words on the screens: both languages say something everywhere, and every letter can be drawn.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PHONE } from '../miniapp/src/texts';
import { WORDS } from '../src/bot/texts.js';
import { coinOf } from '../src/core/coins.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';

/** Every text in a nested table, with its path. Texts with gaps are filled with plain stand-ins. */
function flat(table: unknown, path = ''): Array<[path: string, text: string]> {
  if (typeof table === 'string') return [[path, table]];
  if (typeof table === 'function') return [[path, String(table)]];
  return Object.entries(table as object).flatMap(([k, v]) => flat(v, path ? `${path}.${k}` : k));
}

describe('texts', () => {
  for (const [name, words] of [['phone', PHONE], ['bot', WORDS]] as const) {
    const [en, ko] = [flat(words.en), flat(words.ko)];

    it(`${name}: Korean and English have the same entries, and none is empty`, () => {
      expect(ko.map(([p]) => p).sort()).toEqual(en.map(([p]) => p).sort());
      expect([...en, ...ko].filter(([, text]) => !text.trim())).toEqual([]);
    });

    it(`${name}: no Korean is left in the English texts`, () => {
      expect(en.filter(([p, text]) => /[가-힣]/.test(text) && !/lang/i.test(p))).toEqual([]);
    });
  }

  it('the cut-down font has every letter that the phone app can show', () => {
    const glyphs = new Set(readFileSync(new URL('../miniapp/src/fonts/glyphs.txt', import.meta.url), 'utf8'));
    const coins = chainOf(SNAPSHOT).tokens.flatMap((t) => (['en', 'ko'] as const).flatMap((lang) => { const c = coinOf(t.symbol, lang); return [c.short, c.name]; }));
    const shown = [...flat(PHONE).map(([, text]) => text), ...coins].join('');
    // Emoji, arrows and Chinese coin names come from the phone's own fonts.
    const letters = [...new Set(shown)].filter((c) => /[\u0020-\u024f\uac00-\ud7a3\u2013-\u2026]/.test(c));
    expect(letters.filter((c) => !glyphs.has(c))).toEqual([]);
  });
});
