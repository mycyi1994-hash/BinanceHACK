// The answer about an address on the web page, "Now look yourself up": what is told about it, and in which words.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { caption, cards, ownTrades, whatIsThere } from '../site/src/look';
import type { Found } from '../src/core/onlooker';

const ME = '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd';
const DAY = 86_400_000;
const NOW = Date.UTC(2026, 11, 24, 12);
const NOTHING: Found = { holds: [], sent: 0, past: { did: [], came: [] } };
/** What a reader finds on the left card and above it. */
const told = (found: Partial<Found>, prices: Record<string, number> = { PEPE: 0.000004 }, lang: 'en' | 'ko' = 'en', reading = false): string => {
  const seen = whatIsThere(lang, ME, { ...NOTHING, ...found }, prices, reading);
  return `${caption(seen)} ${cards(lang, seen).split('answer hidden')[0]}`.replace(/<[^>]*>/g, ' ').replace(/\u2060/g, '').replace(/\s+/g, ' ');
};

describe('the trades of the chat beside it', () => {
  it('stand there with commas, and without the money that is spent', () => {
    const own = ownTrades('en', { came: 1100, trades: [{ at: '12:00', paid: { symbol: 'USDT', amount: 1100 }, got: { symbol: 'PEPE', amount: 250_000_000 } }], holds: [{ symbol: 'PEPE', amount: 250_000_000 }, { symbol: 'USDT', amount: 0 }], change: '−0.1%' });
    expect(cards('en', own).split('answer hidden')[0].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).toMatch(/Holds now 250,000,000 PEPE [^U]*−0\.1% Money in 1,100 USDT .*12:00 1,100 USDT → 250,000,000 PEPE /);
  });
});

describe('an address that somebody looks up', () => {
  beforeEach(() => void vi.useFakeTimers({ now: NOW }));
  afterEach(() => void vi.useRealTimers());

  it('is said to be empty only if nothing lies there and nothing was ever sent from there', () => {
    for (const reading of [true, false]) expect(told({ past: undefined }, {}, 'en', reading)).toMatch(/^ Nothing there yet 0xabcd…abcd has never sent anything on BNB Chain, and holds none of AnomaPay’s coins\. Below is the example again\. /);
    const somebody: Record<string, Partial<Found>> = {
      'holds something': { holds: [{ symbol: 'WBNB', amount: 0.01 }] },
      'has sent something': { sent: 3 },
      'is a program': { sent: undefined, past: undefined },
    };
    for (const [who, found] of Object.entries(somebody)) {
      expect(told(found), who).not.toMatch(/An example|Nothing there/);
      expect(told(found), who).toMatch(/^ 0xabcd…abcd /);
    }
  });

  it('where nothing is found, each line says so, and no worth is told', () => {
    expect(told({ sent: 3 })).toMatch(/Holds now None found Money in None found Trades and payments None found Whoever finds/);
    expect(told({ sent: 3 }, {}, 'ko')).toMatch(/지금 가진 것 찾은 것 없음 들어온 돈 찾은 것 없음 거래와 송금 찾은 것 없음 /);
  });

  it('where not everything was read, it does not say that there is nothing', () => {
    const past = { since: NOW - 40 * DAY, did: [], came: [] };
    expect(told({ sent: 9, past: { ...past, glance: true, didOf: 6 } })).toMatch(/Money in None where we looked Trades and payments None in the last 6 transactions /);
    expect(told({ sent: 9, past: { ...past, glance: true, didOf: 6 } }, {}, 'ko')).toMatch(/들어온 돈 찾아본 곳에는 없음 거래와 송금 최근 기록 6건에는 없음 /);
    const got = [{ at: NOW - DAY, paid: [], got: [{ symbol: 'USDT', amount: 5 }] }];
    expect(told({ sent: 9, past: { ...past, glance: true, came: got, did: [{ ...got[0], paid: got[0].got, got: [] }] } })).not.toMatch(/None (where|in)/);
  });

  it('while the past is being read, it says that, and what is known already stands above', () => {
    const now = { sent: 3, holds: [{ symbol: 'USDT', amount: 5 }], past: undefined };
    expect(told(now, undefined, 'en', true)).toMatch(/^ 0xabcd…abcd What it did before is being read… This was read from BNB Chain just now\. See all of it on BscScan What anyone finds there Holds now 5 USDT Worth At least \$5\.00 Money in Looking… Trades and payments Looking… Whoever/);
    // Nobody can be asked about it, or there is nothing to ask: then those lines are missing, and it says why.
    expect(told(now)).toMatch(/^ 0xabcd…abcd The past cannot be read right now, .* Holds now 5 USDT Worth At least \$5\.00 Whoever/);
    expect(told({ ...now, sent: undefined })).toMatch(/^ 0xabcd…abcd This is the address of a program, a smart contract\. .* Holds now 5 USDT Worth At least \$5\.00 Whoever/);
  });

  it('above it stands since when it is in use, and how often something was sent from there', () => {
    const facts = (found: Partial<Found>, lang?: 'ko') => /^ 0xabcd…abcd (.*?) ?(This was read|방금 BNB)/.exec(told({ holds: [{ symbol: 'USDT', amount: 5 }], ...found }, {}, lang))![1];
    const past = { since: NOW - 40 * DAY, did: [], came: [] };
    expect(facts({ sent: 1284, past })).toBe('In use since November 2026. It has sent 1,284 transactions.');
    expect(facts({ sent: 1, past }, 'ko')).toBe('2026년 11월부터 쓰였습니다. 직접 남긴 기록은 1건입니다.');
    expect(facts({ sent: 1, past: { did: [], came: [] } })).toBe('It has sent one transaction.');
    expect(facts({ sent: 0, past })).toBe('In use since November 2026. Nothing was ever sent from there.');
    // Somebody else fetched it, who was allowed to.
    expect(facts({ sent: 0, past: { ...past, did: [{ at: NOW, paid: [{ symbol: 'USDT', amount: 5 }], got: [] }] } })).toBe('In use since November 2026.');
  });

  it('of what was swept together in one go, the first three coins are named', () => {
    const legs = (n: number) => ['ETH', 'SOL', 'LINK', 'DOT', 'ADA'].slice(0, n).map((symbol) => ({ symbol, amount: 2 }));
    const did = (n: number, lang?: 'ko') => told({ sent: 9, past: { did: [{ at: NOW - DAY, paid: legs(n), got: [] }], came: [] } }, {}, lang);
    expect(did(3)).toMatch(/ 2 ETH \+ 2 SOL \+ 2 LINK sent /);
    expect(did(5)).toMatch(/ 2 ETH \+ 2 SOL \+ 2 LINK and 2 more sent /);
    expect(did(5, 'ko')).toMatch(/ 2 LINK 외 2가지 보냄 /);
  });

  it('a coin stays in one line with its amount, unless the two are too long for that', () => {
    const say = (legs: Array<[string, number]>) => whatIsThere('en', ME, { ...NOTHING, sent: 9, past: { did: [{ at: NOW, paid: legs.map(([symbol, amount]) => ({ symbol, amount })), got: [] }], came: [] } }, {}).rows.at(-1)!.lines[0].text;
    expect(say([['USDT', 5], ['TSLAB', 0.002798]])).toBe('5\u00a0USDT + 0.002798\u00a0Tesla sent');
    expect(say([['BABYDOGE', 123_456_789_012]])).toMatch(/^123,456,789,012 \S/);
  });

  it('dollars are written like money, and coins as they are counted', () => {
    expect(told({ holds: [{ symbol: 'USDT', amount: 57.3 }, { symbol: 'PEPE', amount: 1_000_000 }] })).toMatch(/Holds now 57\.30 USDT 1,000,000 PEPE Worth At least \$61\.30 /);
  });

  it('what is worth less than a cent is not put in dollars', () => {
    expect(told({ holds: [{ symbol: 'PEPE', amount: 2000 }] })).toMatch(/Holds now 2,000 PEPE Money in/);
    expect(told({ holds: [{ symbol: 'PEPE', amount: 2500 }] })).toMatch(/Holds now 2,500 PEPE Worth At least \$0\.01 /);
  });

  it('a day of the last months stands without its year, and an older one with it', () => {
    const got = (days: number) => told({ sent: 1, past: { since: NOW - 900 * DAY, did: [], came: [{ at: NOW - days * DAY, paid: [], got: [{ symbol: 'USDT', amount: 5 }] }] } });
    expect(got(20)).toMatch(/Money in Dec \d, \d\d:\d\d 5 USDT /);
    expect(got(400)).toMatch(/Money in Nov (19|20), 2025 5 USDT /);
  });

  it('whatever a coin is called, its name stays text', () => {
    const html = cards('en', whatIsThere('en', ME, { ...NOTHING, holds: [{ symbol: '<img src=x>', amount: 2 }] }, {}));
    expect(html).toMatch(/2 &[^<;]+;img src=x&/);
    expect(html).not.toContain('<img');
  });
});
