// What people type, paste and tap on the phone: amounts, links from the chat, the 24 words. The
// rule for all of it is that nothing is guessed, and that what is shown is what is used.
import { wordlist } from '@scure/bip39/wordlists/english';
import { describe, expect, it } from 'vitest';
import { Amount, notYet, sharesOf, sumsOf, tipFor, toPlain, toShown, wantedOf } from '../miniapp/src/amount.js';
import { type Balances, isUnsettled } from '../miniapp/src/purse.js';
import { t } from '../miniapp/src/state.js';
import { finishedWordsIn, proposed, putWord, seedToWords, oddWord, wordsIn, wordsToSeed } from '../src/core/backup.js';
import { SNAPSHOT, atLeast, chainOf, exactUnits, findToken, numberOf, parseAmount, toUnits } from '../src/core/config.js';
import { cash, held, inGroups, percent, price, shortAddress } from '../src/core/format.js';
import { MOST } from '../src/core/hiding.js';
import { textOf, esc } from '../src/core/html.js';
import { type Opening, linkTo, openingOf } from '../src/core/links.js';

const usdt = findToken(chainOf(SNAPSHOT), 'USDT')!;
const units = (n: string) => toUnits(n, 18);
/** Presses one key after the other at the end of the number. */
const typed = (keys: string, a = new Amount(usdt)) => {
  for (const k of keys) a.key(k === '<' ? 'del' : k);
  return a;
};

describe('a price', () => {
  it('has four meaningful digits, is written out in full, and never has a single decimal', () => {
    for (const [n, text] of [
      [880, '880'], [421.1, '421.10'], [1234.5, '1,234.50'], [96_123.456, '96,123.46'], [1.5, '1.50'], [0.5, '0.50'], [0.0121, '0.0121'], [0.02, '0.02'], [0.000004333123, '0.000004333'], [0.00000000004321, '0.00000000004321'],
      [0, '0'], [-1, '0'], [Number.NaN, '0'], [Infinity, '0'],
    ] as const) expect(price(n), String(n)).toBe(text);
  });
});

describe('an amount', () => {
  it('is taken key by key', () => {
    for (const [keys, text, worth] of [
      ['12.5', '12.5', '12.5'],
      ['05', '5', '5'],
      ['000', '0', '0'],
      ['.5', '0.5', '0.5'],
      ['1..5', '1.5', '1.5'],
      ['1.', '1.', '1'],
      ['12<3', '13', '13'],
      ['1<<<', '', '0'],
      ['0.123456789', '0.12345678', '0.12345678'],
      ['12345678901234567', '1234567890123456', '1234567890123456'],
    ]) {
      const a = typed(keys);
      expect([a.text, a.units], keys).toEqual([text, units(worth)]);
    }
  });

  it('can be changed in the middle, and says where the cursor belongs then', () => {
    const at = (text: string, k: string, from: number, to = from) => {
      const a = typed(text);
      return [a.key(k, from, to), a.text];
    };
    expect(at('1234', '9', 1)).toEqual([2, '19234']);
    expect(at('1234', 'del', 1, 3)).toEqual([1, '14']);
    expect(at('1234', 'del', 0)).toEqual([0, '1234']);
    // What is left of a number is a number, too.
    expect(at('1.5', 'del', 1)).toEqual([1, '0.5']);
    expect(at('12.5', 'del', 0, 2)).toEqual([1, '0.5']);
    expect(at('5.', 'del', 1)).toEqual([0, '']);
    expect(at('1234', '.', 2)).toEqual([3, '12.34']);
    // Not "01.5".
    expect(at('0.5', '1', 1)).toEqual([1, '1.5']);
    expect(at('0.5', '1', 0)).toEqual([1, '10.5']);
    // In "1,234,567" and "1234567" the same place has two numbers.
    expect([0, 1, 4, 7].map((i) => toShown('1234567', i))).toEqual([0, 1, 5, 9]);
    for (let i = 0; i <= 7; i++) expect(toPlain('1,234,567', toShown('1234567', i))).toBe(i);
    // Somebody is about to type the cents: the dot is there already.
    expect(toShown('1234.', 5)).toBe('1,234.'.length);
  });

  it('that a button puts there is shown rounded down and used exactly', () => {
    const a = new Amount(usdt);
    const have = 123456789012345678901n; // 123.456789012345678901
    a.set(have);
    expect([a.text, a.units]).toEqual(['123.4567', have]);
    // From the next key on it is what stands there.
    a.key('del');
    expect(a.units).toBe(units('123.456'));
    a.set(have, true);
    expect(wantedOf({ amount: a, have, quick: [], about: () => '' })).toBe('all');
    // So small that four decimals would show nothing.
    a.set(units('0.0000123456'));
    expect([a.text, a.units]).toEqual(['0.0000123456', units('0.0000123456')]);
    // What is wiped away is gone, and not only from sight.
    a.set(have, true);
    a.clear();
    expect([a.text, a.units, a.all, a.odd]).toEqual(['', 0n, false, false]);
  });

  it('calls nothing "nearly all" that is not: of a few cents the fee takes too much, and there is no such button', () => {
    const pepe = findToken(chainOf(SNAPSHOT), 'PEPE')!;
    const units = (n: string) => toUnits(n, pepe.decimals);
    const buttons = (have: string, price: number) => sharesOf(units(have), pepe, price).map((q) => q.n);
    // Worth 20 cents, of which AnomaPay takes 5. And then 8 dollars.
    expect([buttons('50000', 0.000004), buttons('2000000', 0.000004)]).toEqual([[25, 50, 100], [25, 50, 100 * MOST, 100]]);
    for (const cents of [30, 60, 100, 250, 500, 5000]) {
      const have = (cents / 100 / 0.000004) * 1.037;
      const most = sharesOf(units(String(Math.round(have))), pepe, 0.000004).find((q) => q.n === 100 * MOST);
      if (most) expect(numberOf(most.units, pepe) / have, `${cents} cents`).toBeGreaterThanOrEqual(0.85);
    }
  });

  it('says that "all" is easy to recognise, where there is something better to choose', () => {
    const units = (n: string) => toUnits(n, usdt.decimals);
    const [have, shares] = [units('100'), sharesOf(units('100'), usdt)];
    expect(tipFor({ have, quick: shares }, have)).toMatch(/easy to recognise|눈에 띄기 쉽습니다/);
    expect([tipFor({ have, quick: shares }, units('50')), tipFor({ have, quick: shares }, 0n), tipFor({ have, quick: sumsOf(usdt, have) }, have), tipFor({ have: 0n, quick: shares }, 0n)]).toEqual(['', '', '', '']);
  });

  it('is a number that somebody could have typed, except for "all"', () => {
    const pepe = findToken(chainOf(SNAPSHOT), 'PEPE')!;
    const shares = (have: bigint, ...of: [typeof pepe, number?]) => sharesOf(have, ...of).map((q) => [q.text, exactUnits(q.units, of[0].decimals)]);
    expect(shares(units('1083127.123456789'), pepe, 0.00001)).toEqual([['≈25%', '270000'], ['≈50%', '540000'], ['Nearly all', '1000000'], ['All', '1083127.123456789']]);
    expect(shares(units('99.945'), usdt)).toEqual([['≈25%', '25'], ['≈50%', '50'], ['Nearly all', '95'], ['All', '99.945']]);
    // Exact to the last digit: a computer's 0.11 has a hair on it.
    expect(shares(units('0.44'), pepe, 100)[0]).toEqual(['≈25%', '0.11']);
    // Nothing but a few cents: there is no "nearly all of it".
    expect(shares(units('0.05'), usdt).map(([name]) => name)).toEqual(['≈25%', '≈50%', 'All']);
  });

  it('of money is offered in round sums that half the world types, and all of it where that makes sense', () => {
    const sums = (all?: bigint) => sumsOf(usdt, all).map((q) => [q.n, q.text, exactUnits(q.units, usdt.decimals)]);
    const round = [[5, '5', '5'], [10, '10', '10'], [25, '25', '25'], [50, '50', '50']];
    expect(sums()).toEqual(round);
    expect(sums(units('33.95'))).toEqual([...round, [100, 'All', '33.95']]);
    // Even when there is nothing: then all of it is nothing.
    expect(sums(0n).at(-1)).toEqual([100, 'All', '0']);
  });

  it('means everything when somebody types all they have, because the fee has to come out of it', () => {
    const entry = (keys: string) => ({ amount: typed(keys), have: units('50'), quick: [], about: () => '' });
    expect(wantedOf(entry('50'))).toBe('all');
    expect(wantedOf(entry('49.99'))).toBe(units('49.99'));
  });

  it('that somebody has may be more in a moment, and then it is said why and looked at again soon', () => {
    const says = (part: Partial<Balances>, have: bigint) => {
      const bal = { synced: true, settling: false, torn: false, owned: new Map([['USDT', 50n]]), ...part } as Balances;
      return [notYet(bal, 'USDT', have), isUnsettled(bal)];
    };
    const { loading, tied } = t().trade;
    expect(says({}, 50n)).toEqual([undefined, false]);
    expect(says({ settling: true }, 20n), 'the rest is tied up in the last step').toEqual([tied, true]);
    expect(says({ settling: true }, 50n), 'nothing of this coin is tied up').toEqual([undefined, true]);
    expect(says({ settling: true, torn: true }, 50n), 'nobody knows how much there will be').toEqual([tied, true]);
    expect(says({ synced: false }, 0n)).toEqual([loading, true]);
  });

  it('that is pasted is taken as a whole or not at all', () => {
    const a = typed('7');
    a.read(' 1,234.50 ');
    expect([a.text, a.units, a.odd]).toEqual(['1234.5', units('1234.5'), false]);
    for (const unclear of ['2,5', '1.000,5', '12 USDT', '1e3', '-3', '99999999999999999']) {
      a.read(unclear);
      expect([a.odd, a.text], unclear).toEqual([true, '1234.5']);
    }
    // The first press of the delete key only takes the odd text away again.
    a.key('del');
    expect([a.odd, a.text]).toEqual([false, '1234.5']);
    // As written in Korean and Japanese texts, and what somebody has not quite finished.
    for (const [raw, text] of [['１，２３４．５', '1234.5'], ['５９８', '598'], ['.5', '0.5'], ['57.', '57']]) {
      a.read(raw);
      expect([a.odd, a.text], raw).toEqual([false, text]);
    }
    a.read('');
    expect([a.text, a.units]).toEqual(['', 0n]);
  });

  it('of money is written the way money is: whole, or with two decimals', () => {
    expect([10, 19.9, 0.5, 1234.5, 2.999, 0.001, 0.0012345].map(cash)).toEqual(['10', '19.90', '0.50', '1,234.50', '3', '0.001', '0.0012']);
  });

  it('of change has its sign, and says no more than it knows', () => {
    expect([4.14, 20, -10.04, 0, 0.04, -0.04, 10_662.2].map(percent)).toEqual(['+4.1%', '+20%', '−10%', '0%', '0%', '0%', '+10,662.2%']);
  });

  it('that somebody has is never shown as more, and one that is needed never as less', () => {
    expect([held.cash(9.999), held.dollars(9.999), held.amount(1.99999), held.amount(0.0123456), held.amount(1234.9)]).toEqual(['9.99', '$9.99', '1.9999', '0.01234', '1,234']);
    expect([held.cash(0.00999), held.cash(0.000051), held.cash(0)]).toEqual(['0.0099', '0.000051', '0']);
    // Not even the smallest there is reads as nothing.
    expect([held.cash(1e-18), cash(1e-18), held.amount(1e-18)]).toEqual(Array(3).fill('0.000000000000000001'));
    // Computers get such sums slightly wrong.
    expect([held.cash(0.1 + 0.2), held.cash(1.1 + 2.2)]).toEqual(['0.30', '3.30']);
    expect([atLeast(units('0.0101'), 18, 2), atLeast(units('0.01'), 18, 2), atLeast(1n, 18, 4)]).toEqual(['0.02', '0.01', '0.0001']);
    expect(parseAmount(atLeast(units('0.123456'), 18, 4), 18)).toBeGreaterThanOrEqual(units('0.123456'));
  });
});

describe('an address', () => {
  it('is shortened in one way everywhere, and its short form is the first and the last group of the whole one', () => {
    const wallet = '0x1234567890abcdef1234567890abcdef12345678';
    expect(shortAddress(wallet)).toBe('0x1234…5678');
    expect(inGroups(wallet)).toEqual(['0x1234', '5678', '90ab', 'cdef', '1234', '5678', '90ab', 'cdef', '1234', '5678']);
    const hidden = `4HpeunQLXZ5N${'x'.repeat(160)}utdVPCvLS5cY`;
    expect([shortAddress(hidden), inGroups(hidden)[0], inGroups(hidden).at(-1), inGroups(hidden).length]).toEqual(['4Hpe…S5cY', '4Hpe', 'S5cY', 46]);
    for (const whole of [wallet, hidden]) expect([inGroups(whole).join(''), `${inGroups(whole)[0]}…${inGroups(whole).at(-1)}`]).toEqual([whole, shortAddress(whole)]);
  });
});

describe('a link from the chat', () => {
  it('leads to a screen, an order or an offer', () => {
    expect(openingOf('?screen=deposit')).toEqual({ practice: false, place: 'deposit' });
    expect(openingOf('?screen=withdraw&practice=1')).toEqual({ practice: true, place: 'withdraw' });
    expect(openingOf('?screen=records')).toEqual({ practice: false, place: 'records' });
    expect(openingOf('?order=abc&screen=deposit')).toEqual({ practice: false, order: 'abc' });
    expect(openingOf('?plan=p1&practice=1')).toEqual({ practice: true, offer: { plan: 'p1' } });
    expect(openingOf('?buy=PEPE&amount=30&practice=1')).toEqual({ practice: true, offer: { buy: 'PEPE', amount: 30 } });
    for (const amount of ['', '0', '-5', 'ten', 'NaN', '1e16']) expect(openingOf(`?buy=PEPE&amount=${amount}`), amount).toEqual({ practice: false, broken: true });
    expect(openingOf('?sell=PEPE&share=50')).toEqual({ practice: false, offer: { sell: 'PEPE', share: 50 } });
    expect(openingOf('?sell=PEPE')).toEqual({ practice: false, offer: { sell: 'PEPE', share: 100 } });
  });

  it('is read the way it was written, whatever it leads to', () => {
    const all: Opening[] = [
      ...(['create', 'practice', 'eye', 'deposit', 'withdraw', 'trade', 'records', 'backup'] as const).map((place) => ({ place, practice: false })),
      { order: 'a1b2', practice: false }, { offer: { plan: 'p1' }, practice: false }, { offer: { buy: '$BANANA', amount: 0.0000001 }, practice: false }, { offer: { sell: '币安人生', share: 12.5 }, practice: false },
    ];
    for (const what of all.flatMap((x) => [x, { ...x, practice: true }])) expect(openingOf(linkTo(what)), linkTo(what)).toEqual(what);
    expect([linkTo(), linkTo({ practice: false }), linkTo({ place: 'eye' }), linkTo({ offer: { buy: 'PEPE', amount: 1e-7 }, practice: true })]).toEqual(['', '', '?screen=eye', '?buy=PEPE&amount=0.0000001&practice=1']);
  });

  it('that cannot be made out sells nothing and opens nothing', () => {
    for (const share of ['', '0', '-5', '101', 'half', 'NaN', '1e9']) expect(openingOf(`?sell=PEPE&share=${share}`), share).toEqual({ practice: false, broken: true });
    for (const query of ['', '?screen=admin', '?screen=__proto__', '?practice=yes']) expect(openingOf(query), query).toEqual({ practice: false, place: undefined });
  });
});

describe('the 24 words', () => {
  it('may be typed the way people write them down', () => {
    const seed = new Uint8Array(32).map((_, i) => i * 7);
    const words = seedToWords(seed).split(' ');
    for (const text of [words.map((w, i) => `${i + 1}. ${w}`).join('\n'), words.map((w) => w.toUpperCase()).join(', '), `(${words.join(') (')})`, words.map((w, i) => `${i + 1}:${w}`).join(' '), words.join(' / '), JSON.stringify(words), words.map((w) => `• “${w}”`).join('\n'), words.join('、')]) {
      expect(wordsIn(text)).toEqual(words);
      expect(wordsToSeed(text)).toEqual(seed);
    }
    expect(oddWord(words)).toBeUndefined();
    expect(oddWord([...words.slice(0, 4), 'abandn', ...words.slice(5)])).toEqual({ place: 5, word: 'abandn' });
  });

  it('are looked at one by one while they are typed, but never before a word is finished', () => {
    const slip = (text: string) => oddWord(finishedWordsIn(text));
    expect(['', 'ab', 'abandn', 'above abandn', '1. above 2. bridg'].map(slip)).toEqual(Array(5).fill(undefined));
    for (const text of ['abandn ', 'abandn,', 'abandn\n', 'abandn 2', 'abandn/', '"abandn"']) expect(slip(text), text).toEqual({ place: 1, word: 'abandn' });
    expect(slip('1. above 2. abandn 3. c')).toEqual({ place: 2, word: 'abandn' });
  });

  it('need not be typed to their end: from the third letter on there are words to choose from', () => {
    expect(['ab', 'abo', 'act', '1. above 2. brid', 'ABOVE BRIG', 'above', 'above '].map((x) => proposed(x))).toEqual([
      { place: 1, words: [] }, { place: 1, words: ['about', 'above'] }, { place: 1, words: ['action', 'actor', 'actress'] }, { place: 2, words: ['bridge'] }, { place: 2, words: ['bright'] }, { place: 1, words: [] }, { place: 1, words: [] },
    ]);
    // Many note the first four letters only. They tell all words of the list apart.
    const long = wordlist.filter((w) => w.length > 4);
    expect(long.filter((w) => proposed(w.slice(0, 4)).words[0] !== w)).toEqual([]);
  });

  it('are proposed for the word at the cursor, wherever that is', () => {
    expect(proposed('above bri candy', 9)).toEqual({ place: 2, words: ['brick', 'bridge', 'brief'] });
    // Inside a word, between two of them and behind one that is finished, nobody is waiting for one.
    expect([proposed('above bridge candy', 9), proposed('above  candy', 6), proposed('act ')].map((p) => p.words)).toEqual([[], [], []]);
  });

  it('are proposed for a slip of the pen: what somebody may have meant, the likeliest first', () => {
    for (const [typed, meant] of [['brigde ', 'bridge'], ['abandn ', 'abandon'], ['recieve ', 'receive'], ['zebraa ', 'zebra'], ['canddy ', 'candy'], ['vandy ', 'candy'], ['reciev', 'receive']]) expect(proposed(typed).words[0], typed).toBe(meant);
    // A short word is like very many others, so there only one slip is forgiven.
    expect([proposed('zzo ').words, proposed('ovn ').words]).toEqual([['zoo'], ['oven', 'own']]);
    // What begins like it comes first, and nothing is proposed twice.
    expect([proposed('acti ').words, proposed('abov ').words]).toEqual([['action', 'act'], ['above']]);
    // The first slip comes before the word that is just being typed.
    expect(proposed('above abandn bri')).toEqual({ place: 2, words: ['abandon'] });
    // Nothing is like this, and it takes no time to find that out.
    expect([proposed('xyzzyx ').words, proposed(`${'a'.repeat(200_000)} `).words]).toEqual([[], []]);
  });

  it('go in place of what was typed, and the cursor stands ready for the next one', () => {
    /** The text with the cursor in it. */
    const put = (typed: string, place: number, word: string) => {
      const { text, cursor } = putWord(typed, place, word);
      return `${text.slice(0, cursor)}|${text.slice(cursor)}`;
    };
    expect([put('1. above 2. brigde ', 2, 'bridge'), put('above bri', 2, 'bridge'), put('above bri\ncandy', 2, 'bridge'), put('abv, bridge', 1, 'above')]).toEqual(['1. above 2. bridge |', 'above bridge |', 'above bridge\n|candy', 'above,| bridge']);
    // Letters as a Japanese keyboard writes them count as one word each, as they do when they are read.
    expect(put('ａｂｏｖｅ brig', 2, 'bridge')).toBe('above bridge |');
  });
});

describe('text from outside', () => {
  it('can neither break out of the page nor out of a message, and comes back unchanged', () => {
    const odd = `<img src=x onerror="a('b')"> & co`;
    expect(esc(odd)).not.toMatch(/[<>"']/);
    expect(textOf(esc(odd))).toBe(odd);
    expect(textOf('<b>Sold</b> 5&nbsp;USDT<br>&lt;fee&gt; &amp; &#8776; &unknown;')).toBe('Sold 5 USDT <fee> & ≈ &unknown;');
  });
});
