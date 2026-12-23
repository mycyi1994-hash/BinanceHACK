// The words on the screens: both languages say something everywhere, and every letter can be drawn.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PHONE } from '../miniapp/src/texts';
import { message } from '../site/src/message';
import { SITE } from '../site/src/texts';
import { WORDS } from '../src/bot/texts.js';
import { coinOf } from '../src/core/coins.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';

/** Every text in a nested table, with its path. Texts with gaps are filled with plain stand-ins. */
function flat(table: unknown, path = ''): Array<[path: string, text: string]> {
  if (typeof table === 'string') return [[path, table]];
  if (typeof table === 'function') return [[path, String(table)]];
  return Object.entries(table as object).flatMap(([k, v]) => flat(v, path ? `${path}.${k}` : k));
}

describe('texts', () => {
  for (const [name, words] of [['phone', PHONE], ['bot', WORDS], ['web page', SITE]] as const) {
    const [en, ko] = [flat(words.en), flat(words.ko)];

    it(`${name}: Korean and English have the same entries, and none is empty`, () => {
      expect(ko.map(([p]) => p).sort()).toEqual(en.map(([p]) => p).sort());
      // The headline of the web page: in Korean nothing stands before the covered word.
      expect([...en, ...ko].filter(([p, text]) => !text.trim() && p !== 'hero.two.0')).toEqual([]);
    });

    it(`${name}: no Korean is left in the English texts`, () => {
      expect(en.filter(([p, text]) => /[가-힣]/.test(text) && !/lang/i.test(p))).toEqual([]);
    });
  }

  // What scripts/fonts.py has cut in: letters in the first line, the signs of the coins in the second.
  const [letters, signs] = readFileSync(new URL('../miniapp/src/fonts/glyphs.txt', import.meta.url), 'utf8').split('\n').map((line) => new Set(line));

  it('the cut-down fonts have every letter that the phone app, the web page and the film can show', () => {
    const coins = chainOf(SNAPSHOT).tokens.flatMap((t) => (['en', 'ko'] as const).flatMap((lang) => { const c = coinOf(t.symbol, lang); return [c.short, c.name]; }));
    const film = readFileSync(new URL('../scripts/film/lines.json', import.meta.url), 'utf8');
    const shown = [...[PHONE, SITE].flatMap((words) => flat(words).map(([, text]) => text)), ...coins, film].join('');
    // Emoji, arrows and Chinese coin names come from the phone's own fonts.
    const needed = [...new Set(shown)].filter((c) => /[\u0020-\u024f\uac00-\ud7a3\u2013-\u2026]/.test(c));
    expect(needed.filter((c) => !letters.has(c))).toEqual([]);
  });

  it('the web page’s chat shows what the bot wrote, letter for letter, whatever signs a coin has in its name', () => {
    for (const lang of ['en', 'ko'] as const) for (const { symbol } of chainOf(SNAPSHOT).tokens) {
      const c = coinOf(symbol, lang);
      const said = WORDS[lang].pickPlanEvery(c, 5);
      const shown = message(said, '', true);
      expect(textOf(shown)).toContain(textOf(said).split('\n')[0]);
      // The example that sends itself says what is written on it.
      expect(textOf(/data-say="([^"]*)"/.exec(shown)![1])).toBe(textOf(/<code>(.*?)<\/code>/.exec(said)![1]));
    }
    // What a stranger to the program could put in stays text.
    expect(message('&#60;img src=x onerror=1&#62; <img src=x> &bad;', '')).toBe('<span class="t">&#60;img src=x onerror=1&#62; &lt;img src=x&gt; &amp;bad;</span>');
  });

  it('every coin that can be held or bought has a sign of its own, and so has a coin without a description', () => {
    const coins = [...chainOf(SNAPSHOT).tokens.map((t) => t.symbol), 'NEWCOIN'];
    expect(coins.filter((symbol) => !signs.has(coinOf(symbol).emoji.replace('\ufe0f', '')))).toEqual([]);
  });
});
