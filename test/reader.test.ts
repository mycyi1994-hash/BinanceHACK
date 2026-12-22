import { describe, expect, it } from 'vitest';
import { SNAPSHOT, chainOf, tradableTokens } from '../src/core/config.js';
import { coinLabel, coinOf, shelfOf } from '../src/core/coins.js';
import { type Intent, parseIntent } from '../src/core/orders.js';

const chain = chainOf(SNAPSHOT);
/** The intent in one short line, so a table of sentences stays readable. */
const read = (text: string): string => {
  const i: Intent = parseIntent(chain, text);
  switch (i.kind) {
    case 'buy': return `buy ${i.token.symbol} ${i.spend}`;
    case 'sell': return `sell ${i.token.symbol} ${i.fraction}`;
    case 'pick': return `pick ${i.side} ${i.token?.symbol ?? '-'}`;
    case 'alert': return `alert ${i.token.symbol} ${i.when ?? '?'} ${i.pct ? `${i.pct}%` : i.price}`;
    case 'plan': return `plan ${i.token.symbol} ${i.spend} ${i.every}${i.weekday !== undefined ? ` d${i.weekday}` : ''}${i.monthday !== undefined ? ` m${i.monthday}` : ''} ${i.hour}:${String(i.minute).padStart(2, '0')}`;
    case 'unknown': return `? ${i.reason}${i.word ? ` ${i.word}` : ''}`;
    default: return i.kind;
  }
};
const table = (rows: Array<[string, string]>) => {
  for (const [said, meant] of rows) expect(read(said), said).toBe(meant);
};

describe('reading an order', () => {
  it('understands buys and sells in English', () => {
    table([
      ['buy 10 PEPE', 'buy PEPE 10'],
      ['Buy $10 of pepe', 'buy PEPE 10'],
      ['buy pepe for 12.5 usdt', 'buy PEPE 12.5'],
      ['get me 10 dollars of tesla', 'buy TSLAB 10'],
      ['ape 25 into floki!', 'buy FLOKI 25'],
      ['buy 20 bucks of NVDA', 'buy NVDAB 20'],
      ['buy 1,000 usdt of bnb', 'buy WBNB 1000'],
      ['buy s&p 500 for 10', 'buy SPYB 10'],
      ['sell all PEPE', 'sell PEPE 1'],
      ['sell half my pepe', 'sell PEPE 0.5'],
      ['sell 25% of tsla', 'sell TSLAB 0.25'],
      ['dump everything floki', 'sell FLOKI 1'],
    ]);
  });

  it('understands buys and sells in Korean', () => {
    table([
      ['페페 30달러어치 사', 'buy PEPE 30'],
      ['30달러 페페 사줘', 'buy PEPE 30'],
      ['베이비도지를 5 usdt 매수', 'buy BABYDOGE 5'],
      ['테슬라 10달러 사자', 'buy TSLAB 10'],
      ['나스닥 100 10달러어치 사줘', 'buy QQQB 10'],
      ['페페 전부 팔아', 'sell PEPE 1'],
      ['페페 절반 팔아줘', 'sell PEPE 0.5'],
      ['페페 30% 매도', 'sell PEPE 0.3'],
      ['PEPE를 12.5 usdt 매수', 'buy PEPE 12.5'],
      ['哈基米 20불 사줘', 'buy 哈基米 20'],
      ['usd1 30달러어치 사', 'buy USD1 30'],
      ['0x25d887ce7a35172c62febfd67a1856f20faebb00 40달러 사', 'buy PEPE 40'],
    ]);
  });

  it('reads "1,000" as one thousand, and never turns a comma into a different amount', () => {
    table([
      ['페페 1,000달러어치 사', 'buy PEPE 1000'],
      ['buy $1,250.5 pepe', 'buy PEPE 1250.5'],
      ['페페, 30달러어치 사', 'buy PEPE 30'],
      ['페페 2,5달러어치 사', '? no-amount'],
      ['페페 1,00달러 사', '? no-amount'],
    ]);
  });

  it('offers buttons when only the coin or the amount is missing', () => {
    table([
      ['buy', 'pick buy -'], ['사줘', 'pick buy -'], ['sell', 'pick sell -'],
      ['buy pepe', 'pick buy PEPE'], ['페페 사줘', 'pick buy PEPE'],
      ['sell pepe', 'pick sell PEPE'], ['페페 팔아', 'pick sell PEPE'],
    ]);
  });

  it('asks again instead of guessing', () => {
    table([
      ['buy 10 dogecoin', '? no-token dogecoin'],
      ['도지코인 10달러 사', '? no-token 도지코인'],
      ['buy 10 usdt', '? cash-token'],
      ['buy 2,5 pepe', '? no-amount'],
      ['what is the weather', '? unclear'],
      ['', '? unclear'],
    ]);
  });

  it('knows the plain words for each screen', () => {
    table([
      ['balance', 'balance'], ['잔고', 'balance'], ['/balance', 'balance'], ['what others see', 'eye'], ['stranger', 'eye'], ['남의 눈', 'eye'],
      ['입금', 'deposit'], ['add money', 'deposit'], ['출금', 'withdraw'], ['send', 'withdraw'], ['limits', 'rules'], ['규칙', 'rules'],
      ['alerts', 'alerts'], ['알림', 'alerts'], ['plans', 'plans'], ['예약', 'plans'], ['stocks', 'tokens'], ['목록', 'tokens'],
      ['help', 'help'], ['hi', 'menu'], ['안녕', 'menu'], ['menu', 'menu'], ['practice', 'practice'], ['연습', 'practice'], ['한국어', 'language'],
    ]);
  });
});

describe('reading an alert', () => {
  it('takes a price or a move from now', () => {
    table([
      ['tell me when PEPE hits 0.000005', 'alert PEPE ? 0.000005'],
      ['alert me when BNB is above 1,000', 'alert WBNB above 1000'],
      ['alert BNB below 800', 'alert WBNB below 800'],
      ['notify me if bnb drops 5%', 'alert WBNB below 5%'],
      ['alert pepe +20%', 'alert PEPE above 20%'],
      ['페페 0.000005 되면 알려줘', 'alert PEPE ? 0.000005'],
      ['비앤비 1000 넘으면 알려줘', 'alert WBNB above 1000'],
      ['비앤비가 5% 떨어지면 알려줘', 'alert WBNB below 5%'],
      ['테슬라 10% 오르면 알려줘', 'alert TSLAB above 10%'],
    ]);
  });
  it('asks again when the coin or the price is missing', () => {
    table([['alert me when it moons', '? no-token moons'], ['페페 알려줘', '? no-amount'], ['alert pepe 5%', '? no-amount']]);
  });
});

describe('reading a scheduled buy', () => {
  it('takes the day and the time in both languages', () => {
    table([
      ['buy 10 BNB every day at 9', 'plan WBNB 10 day 9:00'],
      ['buy $5 of pepe daily at 21:30', 'plan PEPE 5 day 21:30'],
      ['every monday at 8pm buy 20 tesla', 'plan TSLAB 20 week d1 20:00'],
      ['buy 50 nasdaq 100 every month on the 5th', 'plan QQQB 50 month m5 9:00'],
      ['매일 9시 10달러 비앤비 사줘', 'plan WBNB 10 day 9:00'],
      ['매일 저녁 8시 반에 페페 5달러씩 사줘', 'plan PEPE 5 day 20:30'],
      ['매주 금요일 오후 3시 테슬라 20달러', 'plan TSLAB 20 week d5 15:00'],
      ['매달 25일 나스닥 50달러 사', 'plan QQQB 50 month m25 9:00'],
      ['매달 31일 금 10달러 사', 'plan XAUM 10 month m28 9:00'],
    ]);
  });
  it('asks again when the amount is missing or the time makes no sense', () => {
    table([['buy bnb every day', '? no-amount'], ['매일 9시 페페 사줘', '? no-amount']]);
    expect(parseIntent(chain, 'buy 10 pepe every day at 25:00').kind).not.toBe('plan');
  });
});

describe('how coins are shown', () => {
  it('puts every tradable coin on a shelf with a picture and a readable name', () => {
    const shelves = (['meme', 'stock', 'coin', 'cash'] as const).map((s) => shelfOf(chain, s));
    expect(shelves.map((s) => s.length)).toEqual([11, 12, 8, 4]);
    expect(shelves.flat().length).toBe(tradableTokens(chain).length);
    expect(shelves.flat().every((c) => c.emoji !== '🪙')).toBe(true);
  });
  it('names stocks by company and coins by ticker, in the reader’s language', () => {
    expect(coinLabel(coinOf('TSLAB'))).toBe('Tesla');
    expect(coinLabel(coinOf('TSLAB', 'ko'))).toBe('테슬라');
    expect(coinLabel(coinOf('WBNB'))).toBe('BNB');
    expect(coinLabel(coinOf('哈基米'))).toBe('Hajimi');
    expect(coinOf('NEWCOIN').short).toBe('NEWCOIN');
  });
});
