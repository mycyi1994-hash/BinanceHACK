// The words on the screens: both languages say something everywhere, and every letter can be drawn.
import { readFileSync } from 'node:fs';
import { describe, expect, it, vi } from 'vitest';
import { PHONE, onDevice } from '../miniapp/src/texts';
import { type Problem, Trouble, aftermath, explain, priceGone, reassure } from '../miniapp/src/trouble';
import { message } from '../site/src/message';
import { SITE } from '../site/src/texts';
import { WORDS } from '../src/bot/texts.js';
import { ApiError, PendingError } from '../src/core/anomapay.js';
import { coinOf } from '../src/core/coins.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';
import { HOME_PAGE, REPORT, SOURCE } from '../src/core/places.js';
import { SHARED } from '../src/core/shared-words.js';
import type { Link } from '../src/core/trail.js';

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

  // 사기 is buying and also fraud, 삽니다 is "buys" and also "lives". Both were put right once and came back with new buttons.
  it('no Korean text has a word for buying that says something else', () => {
    const said = [PHONE.ko, SITE.ko, WORDS.ko, SHARED.ko].flatMap((words) => flat(words));
    expect(said.filter(([, text]) => /사기(?! 전에)|승인하셔야 [삽팝]니다/.test(text))).toEqual([]);
  });

  it.each([['en', /phone/i], ['ko', /폰/]] as const)('at a computer nothing in the app is called a phone, but for the phones that are ones (%s)', (lang, phone) => {
    const [usual, there] = [flat(PHONE[lang]), flat(onDevice(lang))];
    expect(there.map(([p]) => p)).toEqual(usual.map(([p]) => p));
    expect(usual.filter(([, text]) => phone.test(text)).length).toBeGreaterThan(40);
    // Beside the app stands how to open it on a phone, and Telegram's app is on one, too.
    expect(there.filter(([p, text]) => phone.test(text) && !p.startsWith('desk.')).map(([p]) => p)).toEqual(['trouble.noStorageHere']);
    expect(there.find(([p]) => p === 'trouble.noStorageHere')).toEqual(usual.find(([p]) => p === 'trouble.noStorageHere'));
    // A Korean particle goes by how the word before it ends. And in a longer word, as that for an iPhone, it would be no device.
    expect(there.filter(([, text]) => /기기(?:은|이|을|과|이나|이거나|으로)(?![가-힣])/.test(text))).toEqual([]);
    expect(usual.filter(([, text]) => /[가-힣]폰/.test(text))).toEqual([]);
  });

  it('a device is what the app says in a wide window, and nowhere else', async () => {
    const say = async (wide?: boolean) => {
      vi.resetModules();
      vi.stubGlobal('matchMedia', wide === undefined ? undefined : (query: string) => ({ matches: wide && query === '(min-width: 700px) and (min-height: 640px)' }));
      const [{ wordsIn }, { Trouble: Again, explain: said }] = [await import('../miniapp/src/texts'), await import('../miniapp/src/trouble')];
      return [wordsIn('ko').lock.offerSub, wordsIn('en').known.mine, wordsIn('ko').order.noAccountSub, wordsIn('en').known.chooseWhose('phone', 'X'), said(new Again({ code: 'notLocked' }), 'en')];
    };
    const [phone, computer] = [
      ['앱을 열 때마다 폰이 지문이나 얼굴, 폰 비밀번호로 확인합니다. 잠그지 않으면 이 폰을 든 사람은 누구나 돈을 보고 쓸 수 있습니다.', 'On this phone', '주문은 계좌 열쇠가 있는 곳에서만 승인할 수 있습니다. 다른 폰이거나, 이 폰의 다른 브라우저일 수 있습니다.', 'If you choose “X”, the Telegram account <b>phone</b> sees it. If that is not yours, do not choose it.', 'Your phone did not confirm that it is you, so nothing was locked. Nothing has changed.'],
      ['앱을 열 때마다 기기가 지문이나 얼굴, 기기 비밀번호로 확인합니다. 잠그지 않으면 이 기기를 든 사람은 누구나 돈을 보고 쓸 수 있습니다.', 'On this device', '주문은 계좌 열쇠가 있는 곳에서만 승인할 수 있습니다. 다른 기기거나, 이 기기의 다른 브라우저일 수 있습니다.', 'If you choose “X”, the Telegram account <b>phone</b> sees it. If that is not yours, do not choose it.', 'Your device did not confirm that it is you, so nothing was locked. Nothing has changed.'],
    ];
    expect([await say(), await say(false), await say(true)]).toEqual([phone, phone, computer]);
    vi.unstubAllGlobals();
  });

  it('the verdict right before a yes says who could tell, in both languages', () => {
    const heads = (lang: 'en' | 'ko') => Object.values(SHARED[lang].eye.head);
    expect(heads('ko').filter((head) => !/남이/.test(head))).toEqual([]);
    expect(heads('en').filter((head) => !/to you|people/.test(head))).toEqual([]);
  });

  // Telegram sends a message with an open tag back, and then the person hears nothing at all.
  it.each(['en', 'ko'] as const)('every text of the bot closes the tags it opens (%s)', (lang) => {
    const count = (text: string, tag: RegExp) => text.match(tag)?.map((found) => found.replace(/[</\s>]/g, '')).sort().join() ?? '';
    const all = flat(WORDS[lang]);
    expect(all.filter(([, text]) => /<b>/.test(text)).length).toBeGreaterThan(40);
    expect(all.filter(([, text]) => count(text, /<[a-z-]+(?=[\s>])/g) !== count(text, /<\/[a-z-]+>/g))).toEqual([]);
  });

  // What scripts/fonts.py has cut in: all letters in the first line, the signs of the coins in the second, and in the third what an English screen can draw.
  const [letters, signs, english] = readFileSync(new URL('../miniapp/src/fonts/glyphs.txt', import.meta.url), 'utf8').split('\n').map((line) => new Set(line));

  it('the cut-down fonts have every letter that the phone app, the web page with its chat and the film can show', () => {
    const coins = chainOf(SNAPSHOT).tokens.flatMap((t) => (['en', 'ko'] as const).flatMap((lang) => { const c = coinOf(t.symbol, lang); return [c.short, c.name]; }));
    const film = readFileSync(new URL('../scripts/film/lines.json', import.meta.url), 'utf8');
    const shown = [...[PHONE, SITE, WORDS].flatMap((words) => flat(words).map(([, text]) => text)), ...coins, film].join('');
    // Emoji, arrows and Chinese coin names come from the phone's own fonts.
    const needed = [...new Set(shown)].filter((c) => /[\u0020-\u024f\uac00-\ud7a3\u2013-\u2026]/.test(c));
    expect(needed.filter((c) => !letters.has(c))).toEqual([]);
    // An English screen has no Korean letters at hand, apart from those of the word 한국어.
    const inEnglish = new Set([PHONE.en, SITE.en, WORDS.en].flatMap((words) => flat(words).map(([, text]) => text)).join(''));
    expect(needed.filter((c) => inEnglish.has(c) && !english.has(c))).toEqual([]);
    expect([[...'→≈한국어'].filter((c) => !english.has(c)), [...'계좌가'].filter((c) => english.has(c))]).toEqual([[], []]);
  });

  it('the way out for somebody whose 24 words are known goes by the names that the places have on the phone', () => {
    for (const lang of ['en', 'ko'] as const) {
      const { settings, out } = PHONE[lang];
      const steps = WORDS[lang].notMe.split('\n').slice(-3).join('\n');
      for (const name of [settings.head, settings.manage, settings.second, settings.others, out.mine]) expect(steps).toContain(name);
    }
  });

  it('the web page and the code are where the README says', () => {
    const read = (file: string) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
    for (const place of [HOME_PAGE, SOURCE]) expect(read('README.md')).toContain(place);
    const { homepage, repository } = JSON.parse(read('package.json')) as { homepage: string; repository: { url: string } };
    expect([homepage, repository.url]).toEqual([HOME_PAGE, `git+${SOURCE}.git`]);
  });

  it('where to tell of a hole is a file of this project, and names a way with and without GitHub’s button for it', () => {
    const files = `${SOURCE}/blob/HEAD/`;
    expect(REPORT.startsWith(files)).toBe(true);
    const says = readFileSync(new URL(`../${REPORT.slice(files.length)}`, import.meta.url), 'utf8');
    expect(says).toContain('has a button **Report a vulnerability**');
    const form = /If there is no such button, use \[this form\]\(https:\/\/github\.com\/[^)]*\/issues\/new\?template=([\w.]+)\)/.exec(says)?.[1];
    expect(readFileSync(new URL(`../.github/ISSUE_TEMPLATE/${form}`, import.meta.url), 'utf8')).toContain('say only that you have found something');
  });

  it('the time between two steps is told in minutes, then in hours, then in days', () => {
    const after = (minutes: number): Link => {
      const earlier = { kind: 'in' as const, at: 0, got: { symbol: 'USDT', amount: 10 } };
      return { earlier, later: { ...earlier, at: minutes * 60_000 }, tie: { level: 'easy', clue: 'soon', minutes } };
    };
    const told = (['en', 'ko'] as const).map((lang) => [0, 1, 89, 90, 2879, 2880, 4000].map((minutes) => SHARED[lang].eye.clue(after(minutes))));
    expect(told[0]).toEqual(['1 minute', '1 minute', '89 minutes', '2 hours', '48 hours', '2 days', '3 days'].map((gap) => `${gap} after the deposit`));
    expect(told[1]).toEqual(['1분', '1분', '89분', '2시간', '48시간', '2일', '3일'].map((gap) => `입금 ${gap} 뒤`));
  });

  it('the web page’s chat shows what the bot wrote, letter for letter, whatever signs a coin has in its name', () => {
    for (const lang of ['en', 'ko'] as const) for (const { symbol } of chainOf(SNAPSHOT).tokens) {
      const c = coinOf(symbol, lang);
      const said = WORDS[lang].pickPlanEvery(c, 5);
      const shown = message(said, SITE[lang].paper, true);
      // What stays on one line there has another kind of space, see `bound`.
      expect(textOf(shown).replaceAll('\u00a0', ' ')).toContain(textOf(said).split('\n')[0]);
      // The example that sends itself says what is written on it.
      expect(textOf(/data-say="([^"]*)"/.exec(shown)![1])).toBe(textOf(/<code>(.*?)<\/code>/.exec(said)![1]));
    }
    // The public record's slip has a name on the left and what stands there on the right, whichever way the bot sets them apart. By itself, a word has a capital letter.
    const rows = (text: string) => [...message(`<blockquote>${text}</blockquote>`, SITE.en.paper).matchAll(/<div class="kv[^"]*">([^]*?)<\/div>/g)].map(([, row]) => [...row.matchAll(/<(span|b)[^>]*>([^<]*)/g)].map(([, , part]) => part.trim()).filter(Boolean));
    expect(rows('Coin, amount, time: public\nTrader  Ada')).toEqual([['Coin, amount, time', 'Public'], ['Trader', 'Ada']]);
    // What an ordinary bot would have written is no line of that page. It looks out from behind, on a red one.
    const [black, red] = message('<blockquote>Coin, amount, time: public\nTrader: ███ (hidden)\nAn ordinary bot: your address</blockquote>', SITE.en.paper).split('<div class="paper s naked">');
    expect([black, red].map((x) => textOf(x.replaceAll('<', ' <')).replace(/\s+/g, ' ').trim())).toEqual(['Coin, amount, time Public Trader', 'An ordinary bot Your address']);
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
  /** Of these nobody can say what has become of the money. */
  const unknown = ['busy', 'tied', 'overtaken', 'lateMaybe', 'oneOfTwo', 'thisOneNot', 'theFirstWent', 'itsMoneyMoved', 'itsMoneyHeld'];
  /** Whatever is said here about what has become of the money. */
  const about = { en: [/nothing was sent/gi, /your money is /gi, /nothing about your money/gi], ko: [/보내지 않았/g, /돈은 (그대로|아직|입금)/g, /돈에는 아무 일도/g] };

  for (const lang of ['en', 'ko'] as const) it(`${lang}: it is said, and it is said once`, () => {
    for (const [name, e] of errors) for (const after of ['step', 'look'] as const) {
      const text = reassure(e, lang, after, false);
      const times = about[lang].map((one) => text.match(one)?.length ?? 0);
      expect(Math.max(...times), `${name}, ${after}: ${text}`).toBe(unknown.includes(name) ? 0 : 1);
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

  /** Where the money is, said once: right under the headline of a step that did not go through. */
  const where = { en: /Your money is [^.]*\./g, ko: /돈은 (?:그대로|아직|입금)[^.]*\./g };
  for (const lang of ['en', 'ko'] as const) it(`${lang}: where a step has failed, it stands on a line of its own and not in the reason as well`, () => {
    for (const [name, e] of errors) {
      const { money, why } = aftermath(e, lang, false);
      expect(money.match(where[lang])?.[0] ?? '', `${name}: ${money}`).toBe(money);
      expect([Boolean(money), why.match(where[lang])], `${name}: ${money} | ${why}`).toEqual([!unknown.includes(name), null]);
      // Nothing of the reason is lost, and it still says something without that sentence.
      const own = explain(e, lang);
      expect(why.length, name).toBeGreaterThan(8);
      expect(own.includes(money) ? own.replace(money, '').replace(/\s+/g, ' ').trim() : own, name).toBe(why);
      // Pretend money is nowhere to begin with.
      expect(aftermath(e, lang, true), name).toEqual({ money: '', why: own });
    }
    // More exact than "where it was": it never left the deposit address.
    const late = new Trouble({ code: 'failed', reason: 'Deadline expired', step: 'add' });
    expect(aftermath(late, lang, false).money).toBe({ en: 'Your money is still at your deposit address.', ko: '돈은 입금 주소에 그대로 있습니다.' }[lang]);
    expect(aftermath(new PendingError('x'), lang, false)).toEqual({ money: '', why: explain(new PendingError('x'), lang) });
  });

  it('a price that AnomaPay finds too short for its work is a price that is gone, and nothing is wrong with its server', () => {
    for (const body of [{ error: 'SWAP_QUOTE_EXPIRED' }, { code: 'SWAP_QUOTE_EXPIRED', message: 'x' }, { errors: { detail: 'swap_quote_expired' } }]) {
      const e = new ApiError('/transactions/bsc', 422, body);
      expect(priceGone(e), JSON.stringify(body)).toBe(true);
      expect(explain(e, 'en')).toBe(PHONE.en.trouble.failedPrice);
    }
    for (const body of [null, undefined, { error: 'refused' }]) expect(priceGone(new ApiError('/transactions/bsc', 422, body)), JSON.stringify(body)).toBe(false);
  });

  it('a new price helps only where the price was what it failed on', () => {
    const failed = (reason: string, step?: 'buy' | 'sell' | 'send' | 'add') => new Trouble({ code: 'failed', reason, step });
    expect((['buy', 'sell', 'send', 'add', undefined] as const).map((step) => priceGone(failed('Slippage too high', step)))).toEqual([true, true, false, false, true]);
    expect([failed('proof rejected', 'buy'), new Trouble({ code: 'offline' }), new ApiError('/x', 503, 'deadline'), new Error('slippage')].map(priceGone)).toEqual([false, false, false, false]);
  });
});
