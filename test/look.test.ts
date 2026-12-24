// The answer about an address on the web page, "Now look yourself up": what is told about it, and in which words.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { caption, cards, ownTrades, whatIsThere } from '../site/src/look';
import type { Found } from '../src/core/onlooker';

const ME = '0xabcdefabcdefabcdefabcdefabcdefabcdefabcd';
const DAY = 86_400_000;
const NOW = Date.UTC(2026, 11, 24, 12);
const NOTHING: Found = { holds: [], sent: 0, past: { did: [], came: [] } };
/** What a reader finds on the left card and above it. */
const told = (found: Partial<Found>, prices: Record<string, number> = { PEPE: 0.000004 }, lang: 'en' | 'ko' = 'en'): string => {
  const seen = whatIsThere(lang, ME, { ...NOTHING, ...found }, prices);
  return `${caption(seen)} ${cards(lang, seen).split('answer hidden')[0]}`.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ');
};

describe('the trades of the chat beside it', () => {
  it('stand there with commas, and without the money that is spent', () => {
    const own = ownTrades('en', { came: 1100, trades: [{ at: '12:00', paid: { symbol: 'USDT', amount: 1100 }, got: { symbol: 'PEPE', amount: 250_000_000 } }], holds: [{ symbol: 'PEPE', amount: 250_000_000 }, { symbol: 'USDT', amount: 0 }], change: '−0.1%' });
    expect(cards('en', own).split('answer hidden')[0].replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')).toMatch(/1,100 USDT .*12:00 1,100 USDT → 250,000,000 PEPE Holds now 250,000,000 PEPE [^U]*−0\.1%/);
  });
});

describe('an address that somebody looks up', () => {
  beforeEach(() => void vi.useFakeTimers({ now: NOW }));
  afterEach(() => void vi.useRealTimers());

  it('is called unused only if nothing ever came or went there', () => {
    const unused = /^ Nothing there yet .* has never been used on BNB Chain/;
    expect(told({})).toMatch(unused);
    const somebody: Record<string, Partial<Found>> = {
      // What a contract pays out in BNB leaves no transfer behind.
      'holds something': { holds: [{ symbol: 'WBNB', amount: 0.01 }] },
      'has sent something': { sent: 3 },
      'got something once': { past: { since: NOW - 40 * DAY, did: [], came: [] } },
      'has a past that nobody can be asked about': { past: undefined },
      'is a contract': { sent: undefined },
    };
    for (const [who, found] of Object.entries(somebody)) {
      expect(told(found), who).not.toMatch(/never been used|An example|Nothing there/);
      expect(told(found), who).toMatch(/^ 0xabcd…abcd /);
    }
  });

  it('where nothing is found, each line says so, and no worth is told', () => {
    expect(told({ sent: 3 })).toMatch(/Money in None found Trades and payments None found Holds now None found Whoever finds/);
    expect(told({ sent: 3 }, {}, 'ko')).toMatch(/들어온 돈 찾은 것 없음 거래와 송금 찾은 것 없음 지금 가진 것 찾은 것 없음 /);
  });

  it('where only the newest transfers were read, it does not say that there is nothing', () => {
    const past = { since: NOW - 40 * DAY, did: [], came: [] };
    expect(told({ past: { ...past, cameOf: 60 } })).toMatch(/Money in None in the last 60 transfers Trades and payments None found /);
    expect(told({ past: { ...past, didOf: 60 } }, {}, 'ko')).toMatch(/들어온 돈 찾은 것 없음 거래와 송금 최근 이체 60건에는 없음 /);
    expect(told({ past: { ...past, cameOf: 60, came: [{ at: NOW - DAY, paid: [], got: [{ symbol: 'USDT', amount: 5 }] }] } })).not.toMatch(/transfers/);
  });

  it('dollars are written like money, and coins as they are counted', () => {
    expect(told({ holds: [{ symbol: 'USDT', amount: 57.3 }, { symbol: 'PEPE', amount: 1_000_000 }] })).toMatch(/Holds now 57\.30 USDT 1,000,000 PEPE Worth At least \$61\.30 /);
  });

  it('what is worth less than a cent is not put in dollars', () => {
    expect(told({ holds: [{ symbol: 'PEPE', amount: 2000 }] })).toMatch(/Holds now 2,000 PEPE Whoever finds/);
    expect(told({ holds: [{ symbol: 'PEPE', amount: 2500 }] })).toMatch(/Holds now 2,500 PEPE Worth At least \$0\.01 /);
  });

  it('a day of the last months stands without its year, and an older one with it', () => {
    const got = (days: number) => told({ past: { since: NOW - 900 * DAY, did: [], came: [{ at: NOW - days * DAY, paid: [], got: [{ symbol: 'USDT', amount: 5 }] }] } });
    expect(got(20)).toMatch(/Money in Dec \d, \d\d:\d\d 5 USDT /);
    expect(got(400)).toMatch(/Money in Nov (19|20), 2025 5 USDT /);
  });

  it('whatever a coin is called, its name stays text', () => {
    const html = cards('en', whatIsThere('en', ME, { ...NOTHING, holds: [{ symbol: '<img src=x>', amount: 2 }] }, {}));
    expect(html).toMatch(/2 &[^<;]+;img src=x&/);
    expect(html).not.toContain('<img');
  });
});
