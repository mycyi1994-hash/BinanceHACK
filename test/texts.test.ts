// The words on the screens: both languages say something everywhere, and every letter can be drawn.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { PHONE } from '../miniapp/src/texts';
import { type Problem, Trouble, explain, reassure } from '../miniapp/src/trouble';
import { message } from '../site/src/message';
import { SITE } from '../site/src/texts';
import { WORDS } from '../src/bot/texts.js';
import { ApiError, PendingError } from '../src/core/anomapay.js';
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
      const shown = message(said, SITE[lang].paper, true);
      expect(textOf(shown)).toContain(textOf(said).split('\n')[0]);
      // The example that sends itself says what is written on it.
      expect(textOf(/data-say="([^"]*)"/.exec(shown)![1])).toBe(textOf(/<code>(.*?)<\/code>/.exec(said)![1]));
    }
    // The public record's slip has a name on the left and what stands there on the right, whichever way the bot sets them apart.
    const rows = (text: string) => [...message(`<blockquote>${text}</blockquote>`, SITE.en.paper).matchAll(/<div class="kv[^"]*">([^]*?)<\/div>/g)].map(([, row]) => [...row.matchAll(/<(span|b)[^>]*>([^<]*)/g)].map(([, , part]) => part.trim()).filter(Boolean));
    expect(rows('Coin, amount, time: public\nTrader  Ada')).toEqual([['Coin, amount, time', 'public'], ['Trader', 'Ada']]);
    // What a stranger to the program could put in stays text.
    expect(message('&#60;img src=x onerror=1&#62; <img src=x> &bad;', SITE.en.paper)).toBe('<span class="t">&#60;img src=x onerror=1&#62; &lt;img src=x&gt; &amp;bad;</span>');
  });

  it('every coin that can be held or bought has a sign of its own, and so has a coin without a description', () => {
    const coins = [...chainOf(SNAPSHOT).tokens.map((t) => t.symbol), 'NEWCOIN'];
    expect(coins.filter((symbol) => !signs.has(coinOf(symbol).emoji.replace('\ufe0f', '')))).toEqual([]);
  });
});

describe('what a failure says about the money', () => {
  const known = { coin: 'PEPE', have: '1', wanted: '2', fee: '1 USDT', most: '5 PEPE', contracts: 'x', reason: '', text: 'Over your limit.', status: 503 };
  // Every text there is, and those that need a number or a word of somebody else's.
  const codes = [...Object.keys(PHONE.en.trouble).filter((k) => k !== 'server'), 'refused'];
  const errors: Array<[name: string, e: unknown]> = [
    ...codes.map((code): [string, unknown] => [code, new Trouble({ code, ...known } as unknown as Problem)]),
    ...[400, 404, 429, 451, 500, 503].map((status): [string, unknown] => [`AnomaPay: ${status}`, new ApiError('/x', status, 'no')]),
  ];
  /** Whatever is said here about what has become of the money. */
  const about = { en: [/nothing was sent/gi, /your money is /gi, /nothing about your money/gi], ko: [/보내지 않았/g, /돈은 (그대로|아직|입금)/g, /돈에는 아무 일도/g] };

  for (const lang of ['en', 'ko'] as const) it(`${lang}: it is said, and it is said once`, () => {
    for (const [name, e] of errors) for (const after of ['step', 'look'] as const) {
      const text = reassure(e, lang, after, false);
      const times = about[lang].map((one) => text.match(one)?.length ?? 0);
      expect(Math.max(...times), `${name}, ${after}: ${text}`).toBe(['busy', 'tied', 'overtaken'].includes(name) ? 0 : 1);
      // What went wrong is still there, and comes last.
      expect(text.endsWith(explain(e, lang)), `${name}, ${after}: ${text}`).toBe(true);
      // Looking sends nothing.
      if (after === 'look' && !explain(e, lang).match(about[lang][0])) expect(times[0], `${name}: ${text}`).toBe(0);
      expect(reassure(e, lang, after, true), name).toBe(explain(e, lang));
    }
    // A step that failed and a look that failed are not the same.
    const { step, look } = PHONE[lang].failed.money;
    const busy = new ApiError('/x', 429, 'no');
    expect((['step', 'look'] as const).map((after) => reassure(busy, lang, after, false))).toEqual([step, look].map((word) => `${word} ${PHONE[lang].trouble.crowded}`));
    // It may have been sent, or it may not.
    for (const id of ['', 'x']) expect(reassure(new PendingError(id), lang, 'step', false)).toBe(explain(new PendingError(id), lang));
  });
});
