// Thousands of sentences that nobody has written down, put together by chance from what people say. The
// clear ones have to be read rightly. And whatever else comes in, with words left out, turned round or
// thrown together, no order may come of it that was not asked for: that is the one mistake that costs money.
import { isDeepStrictEqual } from 'node:util';
import { describe, expect, it } from 'vitest';
import { coinOf } from '../src/core/coins.js';
import { type TokenInfo, CASH_SYMBOL, SNAPSHOT, chainOf, findToken, tradableTokens } from '../src/core/config.js';
import { parseIntent } from '../src/core/intent.js';
import type { Intent } from '../src/core/wishes.js';
import { type Chance, chanceOf, seeds } from './chance.js';

const chain = chainOf(SNAPSHOT);
const COINS = tradableTokens(chain).filter((t) => t.symbol !== CASH_SYMBOL && coinOf(t.symbol).shelf !== 'cash');
/** Names with a number of their own, or of several words, stand between other words only where that is plain. */
const plain = (name: string) => /^[\p{L}$]+$/u.test(name);
const namesOf = (t: TokenInfo, lang: 'en' | 'ko'): string[] => [t.symbol, coinOf(t.symbol).short, coinOf(t.symbol, lang).name].filter((n) => plain(n) && findToken(chain, n) === t);

/** An amount of money, and how it may be written. */
function cash(c: Chance, lang: 'en' | 'ko'): { n: string; text: string } {
  const n = c.pick(['5', '10', '12.5', '25', '100', '1000', '3', '7.25']);
  const typed = n === '1000' && c.some(0.5) ? '1,000' : n;
  return { n, text: c.pick(lang === 'en' ? [`$${typed}`, `${typed}$`, `${typed} usdt`, `${typed}USDT`, `${typed} dollars`, `${typed} bucks`, `${typed} usd`] : [`${typed}달러`, `${typed} 달러`, `${typed}불`, `${typed} USDT`, `$${typed}`, `${typed}usdt`]) };
}
/** Written the way people write: capitals, a little more or less space, something friendly before and after. */
function worn(c: Chance, text: string, lang: 'en' | 'ko'): string {
  const [before, after] = lang === 'en' ? [['', '', 'hey ', 'please ', 'ok, '], ['', '', '!', ' please', ' now', ' thanks', '...', ' 🙏']] : [['', '', '저기 ', '지금 '], ['', '', '!', '~', ' ㅎㅎ', ' 부탁해', ' 🙏', '요'.slice(1)]];
  const said = c.pick(before) + text + c.pick(after);
  const cased = c.some(0.2) ? said.toUpperCase() : c.some(0.2) ? said[0]!.toUpperCase() + said.slice(1) : said;
  return c.some(0.2) ? cased.replace(/ /g, '  ') : cased;
}

type Clear = { text: string; want: Record<string, unknown> };
const SHARES: Record<'en' | 'ko', Array<[string, number]>> = {
  en: [['all', 1], ['half', 0.5], ['50%', 0.5], ['a quarter', 0.25], ['30%', 0.3], ['1/3', 1 / 3], ['everything', 1]],
  ko: [['전부', 1], ['다', 1], ['절반', 0.5], ['반', 0.5], ['50%', 0.5], ['30퍼센트', 0.3], ['몽땅', 1], ['3분의 1', 1 / 3]],
};
const TIMES: Record<'en' | 'ko', Array<[string, hour: number, minute: number]>> = {
  en: [['9am', 9, 0], ['9:30 pm', 21, 30], ['21:30', 21, 30], ['noon', 12, 0], ['7 pm', 19, 0]],
  ko: [['아침 9시', 9, 0], ['오후 3시 30분', 15, 30], ['21:30', 21, 30], ['저녁 8시', 20, 0], ['밤 10시 반', 22, 30], ['정오', 12, 0]],
};
const DAYS = { en: ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'], ko: ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'] };

/** A sentence that says plainly what is wanted, and what that is. */
function clear(c: Chance, lang: 'en' | 'ko'): Clear {
  const token = c.pick(COINS);
  const name = c.pick(namesOf(token, lang));
  const { n, text: money } = cash(c, lang);
  const [share, fraction] = c.pick(SHARES[lang]);
  const buys = { kind: 'buy', token, spend: n };
  const sells = { kind: 'sell', token, fraction };
  const [at, hour, minute] = c.pick(TIMES[lang]);
  const weekday = c.whole(0, 6);
  const monthday = c.whole(1, 28);
  const price = c.pick([0.5, 20, 800, 1000]);
  const pct = c.pick([5, 10, 25]);
  const en = (): Clear => {
    switch (c.pick(['buy', 'buy', 'buy', 'sell', 'sell', 'plan', 'alert', 'when'] as const)) {
      case 'buy': return { want: buys, text: c.pick([`buy ${money} of ${name}`, `buy ${money} ${name}`, `buy ${name} for ${money}`, `buy me ${money} worth of ${name}`, `i want to buy ${money} of ${name}`, `can you buy ${money} of ${name}`, `get me ${money} of ${name}`, `put ${money} into ${name}`, `swap ${money} to ${name}`, `purchase ${name}, ${money}`, `grab ${money} ${name}`]) };
      case 'sell': return { want: sells, text: c.pick([`sell ${share} of my ${name}`, `sell ${share} ${name}`, `dump ${share} of the ${name}`, `swap ${share} of my ${name} to usdt`, `please sell ${share} of ${name}`]) };
      case 'plan': {
        const [every, time] = c.pick([['every day', { every: 'day' }], ['daily', { every: 'day' }], [`every ${DAYS.en[weekday]}`, { every: 'week', weekday }], [`every month on the ${monthday}th`, { every: 'month', monthday }]] as Array<[string, object]>);
        return { want: { kind: 'plan', token, spend: n, time: { ...time, hour, minute } }, text: c.pick([`buy ${money} of ${name} ${every} at ${at}`, `${every} at ${at} buy ${money} of ${name}`]) };
      }
      case 'alert': return c.some(0.5)
        ? { want: { kind: 'alert', token, price, when: 'above' }, text: c.pick([`tell me when ${name} is above $${price}`, `alert me if ${name} goes over ${price}`, `notify me once ${name} rises above ${price} dollars`]) }
        : { want: { kind: 'alert', token, pct, when: 'below' }, text: c.pick([`alert me when ${name} drops ${pct}%`, `let me know if ${name} falls by ${pct}%`, `ping me when ${name} is down ${pct}%`]) };
      case 'when': return { want: { kind: 'when', side: 'buy', amount: Number(n), token, price, when: 'below' }, text: c.pick([`buy ${money} of ${name} when it falls below $${price}`, `if ${name} drops below ${price}, buy ${money}`]) };
    }
  };
  const ko = (): Clear => {
    switch (c.pick(['buy', 'buy', 'buy', 'sell', 'sell', 'plan', 'alert', 'when'] as const)) {
      case 'buy': return { want: buys, text: c.pick([`${name} ${money} 사줘`, `${name} ${money} 매수`, `${name} ${money} 구매해줘`, `${money}어치 ${name} 사줘`, `${name} ${n}달러만 담아줘`, `${name} ${money} 살래`, `${name} ${money}어치 사주세요`, `${money} ${name} 사`]) };
      case 'sell': return { want: sells, text: c.pick([`${name} ${share} 팔아줘`, `${name} ${share} 매도`, `${name} ${share} 판매해줘`, `내 ${name} ${share} 정리해줘`, `${name} ${share} 팔아`]) };
      case 'plan': {
        const [every, time] = c.pick([['매일', { every: 'day' }], [`매주 ${DAYS.ko[weekday]}`, { every: 'week', weekday }], [`매달 ${monthday}일`, { every: 'month', monthday }]] as Array<[string, object]>);
        return { want: { kind: 'plan', token, spend: n, time: { ...time, hour, minute } }, text: c.pick([`${every} ${at}에 ${name} ${money} 사줘`, `${name} ${every} ${at} ${money} 구매`]) };
      }
      case 'alert': return c.some(0.5)
        ? { want: { kind: 'alert', token, price, when: 'above' }, text: c.pick([`${name} ${price}달러 넘으면 알려줘`, `${name} ${price}불 이상이면 알림`, `${name} ${price}달러 돌파하면 알려주세요`]) }
        : { want: { kind: 'alert', token, pct, when: 'below' }, text: c.pick([`${name} ${pct}% 떨어지면 알려줘`, `${name} ${pct}퍼센트 내리면 알림 줘`, `${name} ${pct}% 하락하면 알려줘`]) };
      case 'when': return { want: { kind: 'when', side: 'buy', amount: Number(n), token, price, when: 'below' }, text: `${name} ${price}달러 밑으로 떨어지면 ${money} 사줘` };
    }
  };
  return lang === 'en' ? en() : ko();
}

describe('a sentence that says plainly what is wanted', () => {
  it.each(seeds(12))('is read rightly, whichever way it is put, spelled and dressed up (%i)', (seed) => {
    const c = chanceOf(seed);
    const wrong: string[] = [];
    for (let i = 0; i < 250; i++) {
      const lang = c.pick(['en', 'ko'] as const);
      const { text, want } = clear(c, lang);
      const said = worn(c, text, lang);
      const got = parseIntent(chain, said) as Intent & Record<string, unknown>;
      for (const [key, is] of Object.entries(want)) {
        const has = got[key];
        const same = typeof is === 'number' ? typeof has === 'number' && Math.abs(has - is) < 1e-9 : isDeepStrictEqual(has, is);
        if (!same) {
          const short = (x: unknown) => JSON.stringify((x as TokenInfo | undefined)?.symbol ?? x)?.slice(0, 80);
          wrong.push(`${said} | ${key}: ${short(has)} in place of ${short(is)}`);
          break;
        }
      }
    }
    expect(wrong).toEqual([]);
  });
});

/** What a word that is thrown in stands for, so that it is known here, without asking the reader, what the sentence holds. */
type Holds = 'buy' | 'sell' | 'coin' | 'other coin' | 'money' | 'number' | 'share' | 'except' | 'no' | 'rather' | 'foreign' | 'if' | 'later' | 'unknown' | 'nothing';
const WORDS: Record<'en' | 'ko', Record<Exclude<Holds, 'coin' | 'other coin' | 'money' | 'share'>, string[]>> = {
  en: {
    buy: ['buy', 'get', 'grab', 'purchase'], sell: ['sell', 'dump', 'unload'], number: ['10', '7', '250'], except: ['but', 'but', 'except'],
    no: ["don't", 'not', 'not', 'never', 'cancel', 'stop'], rather: ['no', 'sorry', 'actually'], foreign: ['won', 'euros', 'yen'], if: ['if', 'when', 'unless'], later: ['tomorrow', 'later', 'tonight'],
    unknown: ['brother', 'yesterday', 'lamp', 'sushi', 'whale', 'shib', 'doge2'], nothing: ['please', 'some', 'the', 'my', 'now', 'of', 'for'],
  },
  ko: {
    buy: ['사줘', '매수', '구매해줘', '사'], sell: ['팔아줘', '매도', '팔아'], number: ['10', '7', '250'], except: ['빼고', '제외하고'],
    no: ['사지마', '말고', '말고', '안', '취소', '그만'], rather: ['아니', '아니다', '아니라'], foreign: ['원', '만원', '유로'], if: ['되면', '오르면', '떨어지면'], later: ['내일', '나중에', '다음주'],
    unknown: ['형님', '어제', '초밥', '고래', '시바', '바보'], nothing: ['좀', '지금', '제발', '내', '바로'],
  },
};

type Word = { kind: Holds; text: string; value?: string | number };
/**
 * What is left of a sentence once it is clear what somebody has taken back in it: "10 not 20", "20 말고 10", "20 no 10".
 * Such a word says something only of its neighbour, and of nothing if that is what stands in its place as well.
 */
function meantBy(words: Word[]): Word[] {
  const group = (w?: Word) => (!w ? '' : ['coin', 'other coin'].includes(w.kind) ? 'coin' : ['money', 'number', 'share'].includes(w.kind) ? 'sum' : '');
  const gone = new Set<Word>();
  const near = (at: number, kind: string) => {
    const of = (w: Word) => !gone.has(w) && group(w) === kind;
    return { before: words.slice(0, at).findLast(of), after: words.slice(at + 1).find(of) };
  };
  const takes = (wrong: Word | undefined, right: Word | undefined, ...marks: Array<Word | undefined>): boolean => {
    if (!wrong || gone.has(wrong) || !group(wrong) || (right ? right.value === wrong.value : group(wrong) === 'coin')) return false;
    for (const w of [wrong, ...marks]) if (w) gone.add(w);
    return true;
  };
  /** "30% but not all", "not all but 30%": then it says nothing of its own. */
  const but = (at: number) => {
    const w = words.slice(0, Math.max(at, 0)).findLast((x) => !gone.has(x) && x.kind !== 'nothing');
    return w?.text === 'but' ? w : undefined;
  };
  for (let again = true; again; ) {
    again = words.some((w, i) => {
      if (gone.has(w)) return false;
      const [before, next] = [words[i - 1], words[i + 1]];
      if (w.text === 'not') {
        const { before: said, after } = near(i + 1, group(next));
        const instead = after && but(words.indexOf(after));
        const right = instead ? after : said ?? after;
        return !(but(i) && right?.value === 1) && takes(next, right, w, but(i), instead);
      }
      if (w.text === '말고') return takes(before, near(i - 1, group(before)).after ?? near(i - 1, group(before)).before, w);
      if (w.kind !== 'rather') return false;
      let last = i;
      while (words[last + 1]?.kind === 'rather') last++;
      const right = words[last + 1];
      if (!group(right) || gone.has(right!)) return false;
      const marks = words.slice(i, last + 1);
      // "10 PEPE, no BNB" may as well mean that no BNB is wanted.
      if (group(right) === 'coin' && marks.every((m) => m.text === 'no')) return false;
      if (takes(near(i, group(right)).before, right, ...marks, but(i))) return true;
      if (i > 0 || group(right) !== 'sum') return false;
      for (const m of marks) gone.add(m);
      return true;
    });
  }
  return words.filter((w) => !gone.has(w));
}

describe('words thrown together', () => {
  it.each(seeds(12))('make no order that was not asked for (%i)', (seed) => {
    const c = chanceOf(seed);
    const wrong: string[] = [];
    let orders = 0;
    for (let i = 0; i < 1_500; i++) {
      const lang = c.pick(['en', 'ko'] as const);
      const token = c.pick(COINS);
      const other = c.pick(COINS.filter((t) => t !== token));
      const kinds: Holds[] = Array.from({ length: c.whole(2, 6) }, () => c.pick(['buy', 'buy', 'sell', 'coin', 'coin', 'coin', 'other coin', 'money', 'money', 'number', 'share', 'share', 'except', 'no', 'rather', 'foreign', 'if', 'later', 'unknown', 'nothing', 'nothing'] as const));
      const words = kinds.map((kind): Word => {
        if (kind === 'coin' || kind === 'other coin') return { kind, text: c.pick(namesOf(kind === 'coin' ? token : other, lang)), value: kind };
        if (kind === 'share') {
          const [text, value] = c.pick(SHARES[lang]);
          return { kind, text, value };
        }
        const { n, text } = kind === 'money' ? cash(c, lang) : { n: '', text: c.pick(WORDS[lang][kind]) };
        return { kind, text, ...((kind === 'money' || kind === 'number') && { value: Number(n || text) }) };
      });
      const text = words.map((w) => w.text).join(' ');
      const meant = meantBy(words);
      /** The amounts and the shares that are meant. The same one twice is one. */
      const [amounts, shares] = (['amount', 'share'] as const).map((what) => new Set(meant.filter((w) => (what === 'share' ? w.kind === 'share' : w.kind === 'money' || w.kind === 'number')).map((w) => w.value as number))) as [Set<number>, Set<number>];
      const got = parseIntent(chain, text);
      // "Of all" is no share: "10% of all my PEPE".
      if (/\bof all\b/i.test(text)) continue;
      const has = (...some: Holds[]) => meant.some((w) => some.includes(w.kind));
      const say = (what: string) => wrong.push(`${text} | ${what}: ${JSON.stringify({ ...got, token: undefined })}`);
      if (got.kind !== 'buy' && got.kind !== 'sell') continue;
      orders++;
      if (got.token !== (has('coin') ? token : other) || (has('coin') && has('other coin'))) say('another coin, or one of two');
      if (has('no', 'rather', 'foreign', 'unknown', 'later')) say('a word that says otherwise, or that nobody knows, is passed over');
      if (has('if')) say('it depends on something');
      if (has('buy') && has('sell')) say('both ways at once');
      if (got.kind === 'buy' ? has('sell') : has('buy')) say('the wrong way round');
      if (got.kind === 'buy') {
        if (has('share')) say('a share of what?');
        if (has('except')) say('all but what?');
        if (amounts.size !== 1 || !amounts.has(Number(got.spend))) say('one amount of several, or none that was named');
      } else {
        if (has('money', 'number')) say('an amount is passed over');
        // "All but 30%" is 70%, and so is "but 30%".
        const named = [...shares].filter((x) => !has('except') || x !== 1).map(Number);
        if (named.length !== 1 || Math.abs((has('except') ? 1 - named[0]! : named[0]!) - got.fraction) > 1e-9) say('one share of several, or none that was named');
      }
    }
    expect(wrong).toEqual([]);
    // Some of it does make sense.
    expect(orders).toBeGreaterThan(5);
  });
});

describe('a clear sentence that has come to harm', () => {
  /** One word is missing, two stand the wrong way round, or a letter is another one. The numbers stay as they are. */
  function harmed(c: Chance, text: string): string {
    const words = text.split(' ');
    const at = c.whole(0, words.length - 1);
    switch (c.pick(['missing', 'missing', 'turned', 'typo'] as const)) {
      case 'missing': return words.filter((_, i) => i !== at).join(' ');
      case 'turned': return at ? [...words.slice(0, at - 1), words[at]!, words[at - 1]!, ...words.slice(at + 1)].join(' ') : text;
      case 'typo': {
        const word = [...words[at]!];
        const i = c.whole(0, word.length - 1);
        if (/[\d$%.,/:]/.test(word[i]!)) return text;
        word[i] = /[a-z]/i.test(word[i]!) ? String.fromCharCode(97 + c.whole(0, 25)) : c.pick(['가', '이', '고', '구', '파', '미', '서']);
        // "BNC" for "BNB" is the right name of another coin. Whoever writes that has written what they did not mean, and nobody can tell.
        const [named, meant] = [word.join(''), words[at]!].map((x) => findToken(chain, x));
        return named && named !== meant ? text : [...words.slice(0, at), word.join(''), ...words.slice(at + 1)].join(' ');
      }
    }
  }

  it.each(seeds(12))('makes the order that was meant, or none (%i)', (seed) => {
    const c = chanceOf(seed);
    const wrong: string[] = [];
    let same = 0;
    for (let i = 0; i < 600; i++) {
      const { text, want } = clear(c, c.pick(['en', 'ko'] as const));
      const said = harmed(c, text);
      const got = parseIntent(chain, said);
      if (got.kind !== 'buy' && got.kind !== 'sell') continue;
      const meant = got.kind === want.kind && got.token === want.token && (got.kind === 'buy' ? got.spend === want.spend : Math.abs(got.fraction - (want.fraction as number)) < 1e-9);
      if (meant) same++;
      else wrong.push(`${text} -> ${said} | ${JSON.stringify({ ...got, token: got.token.symbol })}`);
    }
    expect(wrong).toEqual([]);
    expect(same).toBeGreaterThan(60);
  });
});
