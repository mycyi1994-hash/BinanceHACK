import { describe, expect, it } from 'vitest';
import { coinLabel, coinOf, shelfOf } from '../src/core/coins.js';
import { CASH_SYMBOL, SNAPSHOT, chainOf, findToken, tradableTokens } from '../src/core/config.js';
import { parseIntent } from '../src/core/intent.js';
import type { PlanTime } from '../src/core/schedule.js';
import type { Intent, Question } from '../src/core/wishes.js';

const chain = chainOf(SNAPSHOT);
const timeText = (t: PlanTime) => `${t.every}${t.weekday !== undefined ? ` d${t.weekday}` : ''}${t.monthday !== undefined ? ` m${t.monthday}` : ''} ${t.hour}:${String(t.minute).padStart(2, '0')}`;
/** The intent in one short line, so a table of sentences stays readable. */
const line = (i: Intent): string => {
  switch (i.kind) {
    case 'buy': return `buy ${i.token.symbol} ${i.spend}`;
    case 'sell': return `sell ${i.token.symbol} ${Number(i.fraction.toFixed(4))}`;
    case 'plan': return `plan ${i.token.symbol} ${i.spend} ${timeText(i.time)}`;
    case 'pick': return ['pick', i.purpose, i.token?.symbol, i.spend, i.fraction, i.shelf, i.time && timeText(i.time)].filter(Boolean).join(' ');
    case 'alert': return `alert ${i.token.symbol} ${i.when ?? '?'} ${i.pct ? `${i.pct}%` : i.price}${i.move ? ' move' : ''}${i.odd ? ` (${i.odd.join(' ')})` : ''}`;
    case 'when': return `when ${i.side} ${i.token.symbol} ${i.when ?? '?'} ${i.pct ? `${i.pct}%` : i.price}${i.ofCost ? ' of cost' : ''}`;
    case 'unsure': return `sure? ${line(i.guess)}${i.odd.length ? ` (${i.odd.join(' ')})` : ''}`;
    case 'cancel': return `cancel${i.token ? ` ${i.token.symbol}` : ''}`;
    case 'about': return `about ${i.topic}`;
    case 'coin': return `coin ${i.token.symbol}`;
    case 'unknown': return `? ${i.reason}${i.word ? ` ${i.word}` : ''}`;
    default: return i.kind;
  }
};
const read = (text: string, asked?: Question): string => line(parseIntent(chain, text, asked));
const table = (rows: Array<[string, string]>) => expect(rows.map(([said]) => [said, read(said)])).toEqual(rows);

describe('a long word without spaces', () => {
  it('is not cut up in the same way again and again', () => {
    let looked = 0;
    const counted = { ...chain, get tokens() { return (looked++, chain.tokens); } };
    const said = Array(12).fill('반정도반정도반정도반정도반정도반정도반정도반정뷁').join(' ').slice(0, 300);
    expect(line(parseIntent(counted, said))).toBe('? unclear');
    // It took 481,056 looks into the list of coins once: a quarter of a second in which the bot answered nobody.
    expect(looked).toBeLessThan(10_000);
  });
});

describe('reading an order', () => {
  it('takes other ways of saying the same for the same', () => {
    table([
      ['do not buy pepe', 'cancel PEPE'], ['you should not sell my pepe', 'cancel PEPE'],
      ['1일마다 페페 5달러', 'plan PEPE 5 day 9:00'], ['1주일마다 페페 5달러', 'plan PEPE 5 week d1 9:00'],
      ['alert me when pepe is higher than 0.00001', 'alert PEPE above 0.00001'], ['tell me when pepe is at least 0.00001', 'alert PEPE above 0.00001'],
      ['alert me when pepe is lower than 0.00001', 'alert PEPE below 0.00001'], ['tell me when pepe is at most 0.00001', 'alert PEPE below 0.00001'],
      ['sell ½ of my pepe', 'sell PEPE 0.5'], ['sell 1⁄2 of my pepe', 'sell PEPE 0.5'], ['sell 1/2 of my pepe', 'sell PEPE 0.5'],
      ['withdraw', 'withdraw'], ['/withdraw', 'withdraw'], ['출금', 'withdraw'],
      ['sell all 100% of my pepe', 'sell PEPE 1'], ['sell all 50% of my pepe', 'pick sell PEPE'],
      ['buy 5 zorp every day', '? no-token zorp'], ['매일 5달러 zorp 사줘', '? no-token zorp'],
    ]);
    for (const [many, ...said] of [[1, 'buy a share of tesla', 'buy one share of tesla', '테슬라 한 주 사줘', '테슬라 1주 사줘'], [2, 'buy two shares of tesla', '테슬라 두 주 사줘']] as const) {
      for (const text of said) expect(parseIntent(chain, text), text).toMatchObject({ kind: 'pick', purpose: 'buy', token: { symbol: 'TSLAB' }, many });
    }
  });

  it('understands buys and sells in English', () => {
    table([
      ['buy 10 PEPE', 'buy PEPE 10'],
      ['Buy $10 of pepe', 'buy PEPE 10'],
      ['buy pepe for 12.5 usdt', 'buy PEPE 12.5'],
      ['get me 10 dollars of tesla', 'buy TSLAB 10'],
      ['ape 25 into floki!', 'buy FLOKI 25'],
      ['buy 20 bucks of NVDA', 'buy NVDAB 20'],
      ['buy NVDA with 20 tether', 'buy NVDAB 20'],
      ['buy 1,000 usdt of bnb', 'buy WBNB 1000'],
      ['buy s&p 500 for 10', 'buy SPYB 10'],
      ['buy 10 $PEPE', 'buy PEPE 10'],
      ['buy 10 pepe/usdt', 'buy PEPE 10'],
      ['/buy@AnomaEASYbot 10 pepe', 'buy PEPE 10'],
      ['buy 10 baby doge', 'buy BABYDOGE 10'],
      ['put 10 usdt into pepe', 'buy PEPE 10'],
      ['can you please buy 10 usdt of pepe for me', 'buy PEPE 10'],
      ['swap 10 usdt to pepe', 'buy PEPE 10'],
      ['sell all PEPE', 'sell PEPE 1'],
      ['sell half my pepe', 'sell PEPE 0.5'],
      ['sell half of all my pepe', 'sell PEPE 0.5'],
      ['sell 10% of all my pepe', 'sell PEPE 0.1'],
      ['sell a third of pepe', 'sell PEPE 0.3333'],
      ['sell 25% of tsla', 'sell TSLAB 0.25'],
      ['dump everything floki', 'sell FLOKI 1'],
      ['convert all my pepe to usdt', 'sell PEPE 1'],
    ]);
  });

  it('understands buys and sells in Korean', () => {
    table([
      ['페페 30달러어치 사', 'buy PEPE 30'],
      ['30달러 페페 사줘', 'buy PEPE 30'],
      ['베이비도지를 5 usdt 매수', 'buy BABYDOGE 5'],
      ['베이비 도지 5달러 사줘', 'buy BABYDOGE 5'],
      ['테슬라 10달러 사자', 'buy TSLAB 10'],
      ['나스닥 100 10달러어치 사줘', 'buy QQQB 10'],
      ['나스닥 100달러 사줘', 'buy QQQB 100'],
      ['비엔비 10달러 사줘', 'buy WBNB 10'],
      ['페페10달러사줘', 'buy PEPE 10'],
      ['페페 10달러치 사줄 수 있어요? ㅋㅋ', 'buy PEPE 10'],
      ['10달러를 페페로 바꿔줘', 'buy PEPE 10'],
      ['페페 전부 팔아', 'sell PEPE 1'],
      ['페페전부팔아줘', 'sell PEPE 1'],
      ['남은 페페 다 팔아', 'sell PEPE 1'],
      ['페페 절반 팔아줘', 'sell PEPE 0.5'],
      ['페페 절반 매도합니다', 'sell PEPE 0.5'],
      ['페페 절반 판매해줘', 'sell PEPE 0.5'],
      ['페페 30% 매도', 'sell PEPE 0.3'],
      ['페페 30% 매도하겠습니다', 'sell PEPE 0.3'],
      ['페페 30% 팔아주면 좋겠다', 'sell PEPE 0.3'],
      ['페페 50퍼 팔아', 'sell PEPE 0.5'],
      ['페페 3분의 1 팔아', 'sell PEPE 0.3333'],
      ['페페 전부 usdt로 바꿔줘', 'sell PEPE 1'],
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
      ['페페 12,5% 팔아', '? no-amount'],
      ['buy 2,5 bnb every day at 9', '? no-amount'],
      ['매일 2,5달러 페페', '? no-amount'],
      ['alert link above 21,5', '? no-amount'],
      ['비앤비 1,5 넘으면 알려줘', '? no-amount'],
    ]);
  });

  it('asks for what is missing, and keeps what was said', () => {
    table([
      ['buy', 'pick buy'], ['사줘', 'pick buy'], ['사기', 'pick buy'], ['구매', 'pick buy'], ['sell', 'pick sell'], ['팔기', 'pick sell'], ['판매', 'pick sell'],
      ['buy pepe', 'pick buy PEPE'], ['페페 사줘', 'pick buy PEPE'], ['pepe', 'pick buy PEPE'], ['페페 가격 알려줘', 'pick buy PEPE'],
      ['buy 10 usdt', 'pick buy 10'], ['10달러', 'pick buy 10'], ['주식 사고 싶어', 'pick buy stock'], ['buy some memecoins', 'pick buy meme'],
      ['sell pepe', 'pick sell PEPE'], ['페페 팔아', 'pick sell PEPE'], ['sell half', 'pick sell 0.5'], ['다 팔아', 'pick sell 1'],
      ['비앤비 알림', 'pick alert WBNB'], ['alert me', 'pick alert'],
      ['buy bnb every day', 'pick plan WBNB day 9:00'], ['매일 9시 페페 사줘', 'pick plan PEPE day 9:00'], ['정기적으로 비앤비 5달러 사줘', 'pick plan WBNB 5'],
    ]);
  });

  it('says what it cannot do instead of doing something else', () => {
    table([
      ['buy 10 dogecoin', '? no-token dogecoin'],
      ['도지코인 10달러 사', '? no-token 도지코인'],
      ['buy btc 20', '? no-token btc'],
      ['sell usdt', '? cash-token'],
      ['buy 5 pepe and 10 tesla', '? one-at-a-time'],
      ['페페랑 테슬라 사줘', '? one-at-a-time'],
      ['페페 10달러 테슬라 20달러 사줘', '? one-at-a-time'],
      ['sell all pepe and buy tesla', '? one-at-a-time'],
      ['페페 전부 팔아서 테슬라 사줘', '? one-at-a-time'],
      ['swap pepe to bnb', '? one-at-a-time'],
      ['비앤비로 페페 사줘', '? one-at-a-time'],
      ['buy 5 bnb of pepe', '? one-at-a-time'],
      ['sell everything except pepe', '? one-at-a-time'],
      ['페페 빼고 전부 팔아', '? one-at-a-time'],
      ['buy 10 pepe and alert me at +5%', '? one-at-a-time'],
      ['페페 5000 원 사', '? only-usdt'],
      ['페페 5만원 사줘', '? only-usdt'],
      ['buy 10 eur of pepe', '? only-usdt'],
      ['can you trade for me', '? alone'],
      ['자동매매 돼?', '? alone'],
      ['buy pepe if you can', '? alone'],
      ['what is the weather', '? unclear'],
      ['', '? unclear'],
    ]);
  });

  it('knows the plain words for each screen', () => {
    table([
      ['balance', 'balance'], ['잔고', 'balance'], ['/balance', 'balance'], ['내 수익 얼마야', 'balance'], ['내 잔고는 얼마야?', 'balance'], ['페페 얼마나 있어?', 'balance'],
      ['what others see', 'eye'], ['stranger', 'eye'], ['남의 눈', 'eye'], ['who can see my trades', 'eye'],
      ['입금', 'deposit'], ['입금 주소 알려줘', 'deposit'], ['add money', 'deposit'], ['나 입금할래', 'deposit'], ['50달러 입금할게', 'deposit'], ['i want to make a deposit', 'deposit'], ['출금', 'withdraw'], ['출금 좀 하려고', 'withdraw'], ['send', 'withdraw'], ['limits', 'rules'], ['raise my daily limit to 500', 'rules'], ['change settings', 'rules'], ['규칙', 'rules'], ['하루 한도 500으로 올려줘', 'rules'], ['내 한도 얼마야', 'rules'], ['설정 바꿔줘', 'rules'], ['stop loss 10%', 'rules'], ['손절 걸어줘', 'rules'],
      ['alerts', 'alerts'], ['알림', 'alerts'], ['plans', 'plans'], ['예약', 'plans'], ['예약 구매', 'plans'], ['예약 매수', 'plans'], ['stocks', 'tokens'], ['목록', 'tokens'], ['뭐 살 수 있어', 'tokens'],
      ['help', 'help'], ['?', 'help'], ['how does this work', 'help'], ['사용법', 'help'], ['hi', 'menu'], ['안녕', 'menu'], ['menu', 'menu'], ['practice', 'practice'], ['연습', 'practice'], ['연습 그만', 'leave'], ['stop practice', 'leave'],
      ['한국어', 'language'], ['switch to english', 'language'], ['thanks!', 'thanks'], ['고마워', 'thanks'], ['delete my data', 'forget'],
    ]);
  });
});

describe('an order is made only when every word was understood', () => {
  const orders = ['buy 10 usdt of pepe', 'sell half of my pepe', 'buy 5 bnb every day at 9', '페페 10달러 사줘', '페페 절반 팔아줘', '매일 9시 비앤비 5달러 사줘'];
  const with_ = (text: string, more: string) => text.split(' ').map((_, i, all) => [...all.slice(0, i), more, ...all.slice(i)].join(' ')).concat(`${text} ${more}`);

  it('asks "did I read that right?" when a word is new, wherever it stands', () => {
    for (const order of orders) {
      expect(['buy', 'sell', 'plan'], order).toContain(parseIntent(chain, order).kind);
      for (const word of ['zorp', '뷁뷁', 'pronto', '빨랑'])
        for (const text of with_(order, word)) expect(['unsure', 'unknown', 'pick'], text).toContain(parseIntent(chain, text).kind);
    }
  });
  it('makes none when any word says no', () => {
    for (const order of orders)
      for (const word of ["don't", 'never', 'cancel', '안', '취소', '하지 마', 'ㄴㄴ'])
        for (const text of with_(order, word)) expect(['buy', 'sell', 'plan', 'unsure'], text).not.toContain(parseIntent(chain, text).kind);
  });
  it('is not put off by words that say nothing', () => {
    for (const order of orders)
      for (const word of ['please', 'now', '좀', '지금', 'ㅋㅋ']) {
        // Inside "9시" or "every day" nobody puts one, so the ends will do.
        for (const text of [`${word} ${order}`, `${order} ${word}`]) expect(read(text), text).toBe(read(order));
      }
  });
  it('names what it did not understand', () => {
    table([
      ['buy 10 pepe pronto', 'sure? buy PEPE 10 (pronto)'],
      ['페페 10달러 빨랑 사줘', 'sure? buy PEPE 10 (빨랑)'],
      ['how do I sell all my pepe', 'sure? sell PEPE 1 (how)'],
      ['그거 말고 페페 10달러 사줘', 'sure? buy PEPE 10 (말고)'],
      ['buy 3 pepe for $20', 'sure? buy PEPE 20'],
      ['buy 10-20 usdt of pepe', 'sure? buy PEPE 20'],
      ['페페 10달러', 'sure? buy PEPE 10'],
      ['페페 10달러 매수했어', 'sure? buy PEPE 10 (매수했어)'],
    ]);
  });
});

describe('sentences that are easy to misread', () => {
  it('never takes "don’t buy" or "not this one" for an order', () => {
    table([
      ["don't buy pepe 10", 'cancel PEPE'], ['do not sell all pepe', 'cancel PEPE'], ['never buy 10 pepe', 'cancel PEPE'], ['cancel buy 10 pepe', 'cancel PEPE'],
      ['페페 10달러 사지 마', 'cancel PEPE'], ['페페 팔지마', 'cancel PEPE'], ['페페 안 사', 'cancel PEPE'], ['페페 안 살래요', 'cancel PEPE'], ['페페 사면 안돼', 'cancel PEPE'], ['사기 싫어', 'cancel'],
      ['cancel', 'cancel'], ['no', 'no'], ['취소', 'cancel'], ['아니요', 'no'],
      ['cancel buy 10 bnb every day', 'plans'], ['매일 비앤비 5달러 취소', 'plans'], ['비앤비 1000 알림 꺼줘', 'alerts'], ['turn off all alerts', 'alerts'],
    ]);
  });
  it('never takes a condition for an order', () => {
    table([
      ['sell pepe if it drops 10%', 'when sell PEPE below 10%'],
      ['sell all pepe if it falls 20%', 'when sell PEPE below 20%'],
      ['페페 10% 떨어지면 팔아줘', 'when sell PEPE below 10%'],
      ['비앤비 800달러 되면 10달러 사줘', 'when buy WBNB ? 800'],
      ['10달러 사줘 비앤비 800 되면', 'when buy WBNB ? 800'],
      ['비앤비 1000 넘으면 사줘', 'when buy WBNB above 1000'],
      ['when link hits 20 buy 10', 'when buy LINK ? 20'],
      ['buy 10 bnb at market if it drops to 800', 'when buy WBNB below 800'],
      ['buy link at 18 for 50', 'when buy LINK ? 18'],
      // Two of them in one sentence: neither is dropped without a word.
      ['sell half my pepe at 2x and the rest at 5x', '? one-step'],
      ['sell half of pepe at 2x, rest at 3x', '? one-step'],
      ['buy 10 pepe at 0.000008 and 10 at 0.000007', '? one-step'],
      ['sell pepe at 0.00002 or 0.00003', '? one-step'],
      ['sell all pepe if it falls 10% or rises 50%', '? one-step'],
      ['페페 2배 되면 절반 팔고 5배 되면 나머지 팔아줘', '? one-step'],
      ['페페 2배 되면 절반, 3배 되면 전부 팔아줘', '? one-step'],
      ['페페 10% 내리면 팔고 50% 오르면 팔아줘', '? one-step'],
      ['sell pepe if it hits 0.00002 or falls to 0.000005', '? one-step'],
      ['sell pepe at +50% or -20%', '? one-step'],
      ['sell pepe at 2x or -50%', '? one-step'],
      ['sell bnb at $1000 or $1100', '? one-step'],
      ['sell half my bnb at $1,000 and half at $1,100', '? one-step'],
      ['buy $10 bnb at 800 or 700', '? one-step'],
      ['sell half pepe now and the rest at 2x', '? one-step'],
      ['sell half at 2x and the rest at 5x', '? one-step'],
      ['비앤비 1000달러나 1100달러에 팔아줘', '? one-step'],
      ['비앤비 1000 또는 1100에 팔아줘', '? one-step'],
      ['비앤비 800에 10달러, 700에 20달러 사줘', '? one-step'],
      ['페페 2배, 3배, 5배에 나눠서 팔아줘', '? one-step'],
      ['페페 지금 절반 팔고 2배 되면 나머지 팔아줘', '? one-step'],
      ['페페 절반은 지금 팔고 나머지는 2배 되면 팔아줘', '? one-step'],
      ['페페 절반 팔고 2배 되면 전부 팔아줘', '? one-step'],
      ['sell half my pepe and sell all at 2x', '? one-step'],
      ['buy bnb at 800', 'when buy WBNB ? 800'],
      ['limit buy 10 bnb at 800', 'when buy WBNB ? 800'],
      ['비앤비 800달러에 사줘', 'when buy WBNB ? 800'],
      ['지정가 800에 비앤비 10달러 사줘', 'when buy WBNB ? 800'],
      ['limit order', '? alone'], ['지정가 주문', '? alone'],
      ['convert all my pepe to usdt when it hits 0.00001', 'when sell PEPE ? 0.00001'],
    ]);
    // "로" is what one pays with, not what the coin costs.
    expect(read('페페 10달러로 사줘')).toBe('buy PEPE 10');
  });

  it('takes one step for one, in however many words it is said, and what is kept for no second one', () => {
    const later = (text: string) => {
      const x = parseIntent(chain, text);
      return x.kind === 'when' ? [x.side, x.token.symbol, x.price ?? `${x.pct}%`, x.when ?? '?', x.amount ?? x.share ?? 'open'].join(' ') : line(x);
    };
    for (const [text, means] of [
      ['if bnb drops down to 800 buy $10', 'buy WBNB 800 below 10'],
      ['buy $20 of pepe if it dips down 20%', 'buy PEPE 20% below 20'],
      ['sell half my pepe if it pumps up 100%', 'sell PEPE 100% above 50'],
      ['sell pepe if and when it doubles', 'sell PEPE 100% above open'],
      ['sell all my bnb if it goes above 1000 or higher', 'sell WBNB 1000 above 100'],
      ['when bnb hits 800, buy 10', 'buy WBNB 800 ? 10'],
      ['buy $1,000 of bnb at 800', 'buy WBNB 800 ? 1000'],
      ['sell half my pepe at 2x and keep the rest', 'sell PEPE 100% above open'],
      ['sell half pepe at 2x and let the rest ride', 'sell PEPE 100% above 50'],
      ['sell the rest of my pepe at 2x', 'sell PEPE 100% above open'],
      ['페페 1000000 0.00002에 팔아줘', 'sell PEPE 0.00002 ? open'],
      ['비앤비 0.5 1000 넘으면 팔아줘', 'sell WBNB 1000 above open'],
      ['비앤비 800 되면, 10달러 사줘', 'buy WBNB 800 ? 10'],
      ['페페 2배 되면 절반 팔고 나머지는 놔둬', 'sell PEPE 100% above 50'],
      ['페페 절반 팔고 싶어 2배 되면 팔아줘', 'sell PEPE 100% above 50'],
      // "만약" only announces what is waited for.
      ['만약 페페가 10% 오르면 절반 팔아줘', 'sell PEPE 10% above 50'],
      ['만약에 비앤비가 800까지 떨어지면 10달러 사줘', 'buy WBNB 800 below 10'],
      ['페페 만약 10% 떨어지면 전부 팔아줘', 'sell PEPE 10% below 100'],
    ] as const) expect(later(text), text).toBe(means);
  });

  it('buys now where only the wish to be told waits, and asks for one after the other', () => {
    table([
      ['buy $10 pepe and tell me when it doubles', '? one-at-a-time'],
      ['buy $10 pepe and alert me at 0.00002', '? one-at-a-time'],
      ['페페 10달러 사고 2배 되면 알려줘', '? one-at-a-time'],
      ['페페 전부 팔고 다시 0.000005 되면 알려줘', '? one-at-a-time'],
      ['비앤비 10달러 사고 1000달러 되면 알려줘', '? one-at-a-time'],
      // These are one wish.
      ['remind me to buy 10 bnb when it hits 800', 'when buy WBNB ? 800'],
      ['비앤비 800 되면 10달러 사라고 알려줘', 'when buy WBNB ? 800'],
      ['i want to buy pepe, tell me when it hits 0.000002', 'when buy PEPE ? 0.000002'],
      ['i want to buy $10 of pepe, tell me when it hits 0.000002', 'when buy PEPE ? 0.000002'],
      ['페페 10달러 사고 싶은데 0.000002 되면 알려줘', 'when buy PEPE ? 0.000002'],
      ['페페 사고 싶은데 0.000002 되면 알려줘', 'when buy PEPE ? 0.000002'],
      ['buy 10 bnb when it hits 800 and tell me', 'when buy WBNB ? 800'],
    ]);
  });

  it('takes so many of a coin for no amount of money, also at a price', () => {
    const amount = (text: string) => { const x = parseIntent(chain, text); return x.kind === 'when' ? x.amount : line(x); };
    expect(['buy 0.01 bnb at 800', 'buy 1 tesla share at 400', '비앤비 0.01 800에 사줘', '테슬라 1주 400에 사줘', 'buy 10 bnb at 800', 'buy $0.5 bnb at 800'].map(amount)).toEqual([undefined, undefined, undefined, undefined, 10, 0.5]);
  });

  it('goes on reading the same words when a stock comes to the list whose ticker is one of them', () => {
    const [stock] = chain.tokens.filter((t) => t.kind === 'bstock');
    const more = { ...chain, tokens: [...chain.tokens, ...['COINB', 'NOWB', 'ALLB', 'COSTB', 'BTCB'].map((symbol, i) => ({ ...stock!, symbol, name: `${symbol} stock`, address: `0x${String(i + 1).repeat(40)}` }))] };
    const words = ['buy $10 of that coin', 'sell half of the coin', 'buy $10 of pepe coin', 'buy $10 pepe now', 'sell all pepe', 'how much does pepe cost', 'buy $10 of pepe', 'sell everything', 'coins'];
    expect(words.map((x) => line(parseIntent(more, x)))).toEqual(words.map((x) => line(parseIntent(chain, x))));
    // By their names they are found all the same.
    expect(['buy $10 of coinbase', '코인베이스 10달러 사줘', 'buy $10 of btc', 'buy $10 of COINB'].map((x) => line(parseIntent(more, x)))).toEqual(['buy COINB 10', 'buy COINB 10', 'buy BTCB 10', 'buy COINB 10']);
  });

  it('knows a name of two words from the first of them', () => {
    table([
      ['이더리움 클래식 10달러 사줘', '? no-token 이더리움클래식'],
      ['buy $10 of bitcoin cash', '? no-token bitcoincash'],
      ['buy $10 of Baby Doge Coin', 'buy BABYDOGE 10'],
      ['이더리움 10달러 사줘', 'buy ETH 10'],
    ]);
  });
  it('never takes another day or hour for now', () => {
    table([
      ['at 9 buy 10 pepe', '? time'], ['내일 9시에 페페 10달러 사줘', '? time'], ['buy 10 pepe tomorrow', '? time'], ['오늘 저녁 8시에 페페 10달러 사줘', '? time'],
      ['buy pepe every day for 10 days', '? time'],
    ]);
  });
  it('sees the wish to buy only where it is one', () => {
    table([
      ['회사 어디야', '? unclear'], ['사람 있어요?', 'about what'], ['이사 갔어', '? unclear'], ['반사', '? word 반사'], ['페페 샀어', '? unclear'],
      ['페페 10달러 사고 싶어', 'buy PEPE 10'], ['페페 10달러 살게', 'buy PEPE 10'], ['페페 10달러 살까?', 'buy PEPE 10'],
    ]);
  });
  it('sells what is left over when told what to keep', () => {
    table([
      ['sell all pepe but 10%', 'sell PEPE 0.9'], ['sell all but 10% of pepe', 'sell PEPE 0.9'], ['페페 10%만 남기고 다 팔아', 'sell PEPE 0.9'], ['페페 절반만 남기고 팔아', 'sell PEPE 0.5'],
      ['sell everything except 100 pepe', 'pick sell PEPE'], ['sell 0% pepe', 'pick sell PEPE'], ['sell 150% pepe', 'pick sell PEPE'], ['sell -50% pepe', 'pick sell PEPE'],
    ]);
  });
  it('takes back what somebody takes back while they are writing: "10, not 20" is an order for 10', () => {
    table([
      ...['buy pepe 10 usdt not 20', 'buy 10 usdt of pepe, not 20', 'buy 10 not 20 usdt of pepe', 'buy not 20 but 10 usdt of pepe', 'buy 10 usdt pepe instead of 20', 'buy 10 rather than 20 usdt of pepe', 'buy pepe 10 not 20 not 30',
        'buy pepe 20 usdt, no 10', 'buy pepe 20 usdt, no wait 10', 'buy pepe for $20, sorry, $10', 'buy pepe 20 usdt i mean 10', 'buy 20 usdt of pepe, make it 10', 'buy 20 pepe actually 10',
        '페페 20 말고 10달러 구매', '페페 10달러 사줘 20달러 말고', '페페 20달러말고 10달러 사줘', '페페 20달러로 말고 10달러로 사줘', '페페 20달러 구매 아니 10달러', '페페 20달러가 아니라 10달러 사줘', '페페 20불 사줘 아 아니다 10불'].map((said): [string, string] => [said, 'buy PEPE 10']),
      ['sell half my pepe, not all', 'sell PEPE 0.5'], ['페페 전부 말고 절반만 팔아줘', 'sell PEPE 0.5'], ['sell 20 not 30% of my pepe', 'sell PEPE 0.2'],
      ['buy 10 pepe instead of tesla', 'buy PEPE 10'], ['buy floki not baby doge', 'pick buy FLOKI'], ['페페 말고 비앤비 10달러 사', 'buy WBNB 10'], ['플로키 아니 페페 10달러 사줘', 'buy PEPE 10'],
      ['buy 5 bnb every day at 9 not 10', 'plan WBNB 5 day 9:00'], ['buy 10 usdt of pepe when it drops 5% not 10%', 'when buy PEPE below 5%'],
      // A unit that is said only once is that of both. It belongs to the one that is meant in its place, and to no other.
      ['buy 10 pepe when it drops 5 not 10%', 'when buy PEPE below 5%'], ['buy pepe not 20 but 10 usdt when it drops 5%', 'when buy PEPE below 5%'], ['페페 5% 내리면 20달러 말고 10 사줘', 'when buy PEPE below 5%'], ['페페 5% 내리면 20달러 아니 10 사줘', 'when buy PEPE below 5%'],
      // This "but" only leads over to it. On its own it says "all but 30%", which is 70%.
      ['sell 30% of my pepe but not all', 'sell PEPE 0.3'], ['sell 10% of my pepe, but not 20%', 'sell PEPE 0.1'], ['sell not all of my pepe but only 10%', 'sell PEPE 0.1'], ['sell pepe, not all of it but 30%', 'sell PEPE 0.3'],
      ['sell 30% of my pepe but actually a quarter', 'sell PEPE 0.25'], ['sell all but 10% of my pepe, not 20%', 'sell PEPE 0.9'], ['sell all but 30% of my pepe', 'sell PEPE 0.7'], ['sell my pepe, not all, keep 20%', 'sell PEPE 0.8'],
      // "100 PEPE" counts coins, whatever unit the other one has. No percent, and no dollars.
      ['sell 100 pepe, not 50%', 'pick sell PEPE'], ['sell pepe 20 not 50%', 'sell PEPE 0.2'],
    ]);
    for (const [text, bare] of [['buy 1 bnb not 10 usdt', true], ['buy 1000 pepe instead of 10 usdt', true], ['buy pepe 10 not 20 usdt', undefined]] as const) expect(parseIntent(chain, text), text).toMatchObject({ kind: 'buy', ...(bare && { bare }) });
    // Either of the two may be meant, so neither is ordered.
    for (const text of ['buy 10 pepe, no bnb', 'sell all my pepe, no bnb', 'sell all my pepe but not 10%']) expect(['buy', 'sell'], text).not.toContain(parseIntent(chain, text).kind);
    expect(read('buy pepe, no wait, floki for 10 usdt')).toBe('buy FLOKI 10');
    // Nothing is named in its place, so it is asked for. A no to everything stays one, and what makes no sense is no order.
    for (const text of ['buy pepe not 20', '페페 20달러 말고', '페페 20달러 말고 사줘']) expect(read(text), text).toBe('pick buy PEPE');
    for (const text of ['buy not pepe', 'buy 10 pepe not 10', 'buy pepe not pepe 10', "don't buy 20 pepe"]) expect(read(text), text).toBe('cancel PEPE');
    // As an answer to "How much?".
    const asked: Question = { purpose: 'buy', token: findToken(chain, 'PEPE')! };
    for (const [text, is] of [['10 not 20', 'buy PEPE 10'], ['20 말고 10', 'buy PEPE 10'], ['no, 10', 'buy PEPE 10'], ['아니 10달러', 'buy PEPE 10'], ['not 20', 'pick buy PEPE'], ['20 말고', 'pick buy PEPE'], ['no', 'no'], ['아니', 'no']]) expect(read(text!, asked), text).toBe(is);
    // What stands a word away from it is not what is taken back.
    for (const text of ['buy 10 pepe, I actually have 20', 'buy 20 pepe and wait 10']) expect(read(text), text).toBe('pick buy PEPE');
  });
  it('sells shares only, and asks when an amount was named', () => {
    for (const text of ['페페 매도합니다', '페페 조금만 매도합니다', '페페 10달러어치 매도합니다', '페페 1000개 매도합니다', '페페 1000개 다 팔아', '페페 $10 전부 매도', 'sell 100 pepe, all of it', 'get rid of 10 pepe']) expect(read(text), text).toBe('pick sell PEPE');
    for (const text of ['페페 다 팔아', '페페 다팔아줘', '페페 다 매도합니다', '페페 전량 매도합니다', '0x25d887ce7a35172c62febfd67a1856f20faebb00 전부 팔아']) expect(read(text), text).toBe('sell PEPE 1');
  });
  it('asks for the amount when it is not clearly money', () => {
    for (const text of ['buy 10 20 pepe', 'buy 0 pepe', 'buy -10 pepe', 'buy 0.5 pepe', 'buy 1k pepe', 'buy 1000 shares of pepe', 'buy pepe with 50 % of my usdt', 'all in pepe', '페페 올인', 'buy ten pepe', 'buy 12345678901234567 pepe', 'buy pepe for $0.12345678901234567']) expect(read(text), text).toBe('pick buy PEPE');
  });
  it('finds the wish inside a polite sentence, and a command with the bot’s name behind it', () => {
    for (const text of ['잔고 보여줘', '내 잔고 확인', 'show me my balance', 'my balance', 'what do I have?', '/balance@AnomaEASYbot', '잔고 알려줘']) expect(read(text), text).toBe('balance');
    expect(read('알림 보여줘')).toBe('alerts');
  });
  it('may have the number and the coin written together, but no Latin word is ever taken apart', () => {
    table([
      ['buy 10pepe', 'buy PEPE 10'], ['buy pepe10', 'buy PEPE 10'], ['buy $10pepe', 'buy PEPE 10'], ['페페10달러사', 'buy PEPE 10'],
      ['buy10pepe', 'buy PEPE 10'], ['buy10 pepe', 'buy PEPE 10'], ['buy$10 pepe', 'buy PEPE 10'], ['sell50%pepe', 'sell PEPE 0.5'],
      ['buy 10 pepepepe', '? no-token pepepepe'], ['buy 10 pepeusdt', '? no-token pepeusdt'], ['buy 10 pepebnb', '? no-token pepebnb'], ['buy 10 superpepe', '? no-token superpepe'],
    ]);
  });

  it('is not confused by words every object knows, nor by a very long text', () => {
    for (const text of ['buy 10 constructor', 'buy 10 __proto__', 'alert toString above 5']) expect(parseIntent(chain, text), text).toMatchObject({ kind: 'unknown', reason: 'no-token' });
    expect(read(`buy 10 pepe ${'please '.repeat(60)}`)).toBe('? unclear');
  });
  it('knows no coin by a name that is also an ordinary word of an order', () => {
    const none = { ...chain, tokens: [] };
    const words = ['buy', 'sell', 'all', 'half', 'at', 'to', 'if', 'when', 'every', 'day', 'night', 'price', 'alert', '사', '팔아', '전부', '알림', '매일', '밤'];
    for (const w of words) {
      expect(findToken(chain, w), w).toBeUndefined();
      expect(parseIntent(none, `buy 10 ${w} zorp`).kind, w).not.toBe('buy');
    }
  });
});

describe('what people write every day', () => {
  it('money that comes back out of a coin is a sale, money out of the wallet is not', () => {
    table([
      ['take everything out of pepe', 'sell PEPE 1'], ['pull half my money out of pepe', 'sell PEPE 0.5'], ['get me out of pepe', 'pick sell PEPE'], ['take my profits from pepe', 'pick sell PEPE'],
      ['get 10 usdt out of my balance into pepe', 'buy PEPE 10'], ['get 10 out of my wallet for pepe', 'buy PEPE 10'], ['buy 10 pepe out of my wallet', 'buy PEPE 10'],
    ]);
  });

  it('an arrow stands for a swap', () => {
    table([
      ['10 usdt -> pepe', 'buy PEPE 10'], ['10달러 → 페페', 'buy PEPE 10'], ['half my pepe => cash', 'sell PEPE 0.5'], ['pepe → usdt', 'pick sell PEPE'], ['pepe -> tesla', '? one-at-a-time'],
      ['alert bnb -> 900', 'alert WBNB ? 900'], ['bnb -> 10', 'sure? buy WBNB 10'],
    ]);
  });

  it('a question about money is neither an order nor an alert', () => {
    table([['10달러면 페페 얼마나 사?', 'pick buy PEPE'], ['페페 5달러면 충분해', '? unclear'], ['페페 10달러면 돼', 'coin PEPE'], ['페페 10달러면 몇 개야?', 'coin PEPE']]);
  });

  it('a number may belong to a name, and a name may have four words', () => {
    table([['buy s&p-500 for 10', 'buy SPYB 10'], ['에스앤피 500으로 10달러 사줘', 'buy SPYB 10'], ['buy s&p 500 for 4,705, thanks', 'buy SPYB 4705'], ['buy 10 world liberty financial usd', 'buy USD1 10']]);
  });

  it('shares have many names, and so do buying and selling', () => {
    table([
      ['sell three quarters of my pepe', 'sell PEPE 0.75'], ['sell a third of my pepe', 'sell PEPE 0.3333'], ['sell one half of my pepe', 'sell PEPE 0.5'],
      ['페페 10달러 사려고', 'buy PEPE 10'], ['페페 전부 팔려고요', 'sell PEPE 1'], ['페페 10달러 사 놔', 'buy PEPE 10'], ['페페 전부 정리해줘', 'sell PEPE 1'],
      ['buy 10 pepe ty', 'buy PEPE 10'], ['buy 10 pepe <3 <3', 'buy PEPE 10'], ['buy € 50 of pepe', '? only-usdt'],
    ]);
  });

  it('whoever asks what a coin is worth right now is told, and not asked when to be told', () => {
    table([
      ['페페 얼마인지 알려줘', 'pick buy PEPE'], ['비앤비 얼마인지 말해줘', 'pick buy WBNB'], ['페페 지금 얼만지 알려줘', 'pick buy PEPE'], ['페페 값 좀 알려줘', 'pick buy PEPE'], ['tell me how much pepe is', 'pick buy PEPE'], ['tell me what bnb is worth', 'pick buy WBNB'], ['금값 얼마야', 'pick buy XAUM'], ['비앤비가격', 'pick buy WBNB'],
      ['얼마인지 알려줘', 'pick buy'],
      // These are for later.
      ['페페 얼마 되면 알려줘', 'pick alert PEPE'], ['페페 값이 오르면 알려줘', 'pick alert PEPE'], ['페페 가격 0.00001 알려줘', 'alert PEPE ? 0.00001'], ['가격 알림', 'alerts'],
    ]);
    // What the bot had asked about is what is meant.
    const asked: Question = { purpose: 'buy', token: findToken(chain, 'PEPE')! };
    for (const text of ['얼마인지 알려줘', 'tell me how much it is']) expect(parseIntent(chain, text, asked), text).toMatchObject({ kind: 'pick', purpose: 'buy', token: { symbol: 'PEPE' } });
    for (const text of ['페페 100만개 얼마인지 알려줘', '페페 1000000 얼마야', 'how much is 1000000 pepe?', 'how much are 1m pepe worth?', 'can you tell me what 1000000 pepe are worth?']) {
      expect(parseIntent(chain, text), text).toMatchObject({ kind: 'pick', purpose: 'buy', token: { symbol: 'PEPE' }, many: 1_000_000 });
    }
  });

  it('a day of the month, and a quarter, have more than one name', () => {
    table([['buy 5 bnb every 15th', 'plan WBNB 5 month m15 9:00'], ['buy 5 bnb every 15th of the month', 'plan WBNB 5 month m15 9:00'], ['페페 사분의 일 팔아줘', 'sell PEPE 0.25'], ['페페 4분의 1 팔아줘', 'sell PEPE 0.25']]);
  });

  it('every coin is read like any other, by each of its names', () => {
    const same = (x: unknown, was: string) => JSON.stringify(x, (k, v) => (k === 'token' ? v.symbol === was : v));
    const say = ['X', 'buy 10 X', 'buy 1000000 X', 'sell half my X', 'X 10달러 사줘', 'X 얼마인지 알려줘', 'how much is X', 'how much is my X worth', 'X 10% 오르면 알려줘', 'X market cap', 'X 다 팔아줘', 'buy 5 X every day at 9', 'X 있어?', 'is X a good buy?', 'X 1000개 사줘'];
    const other: string[] = [];
    for (const t of tradableTokens(chain).filter((x) => x.symbol !== CASH_SYMBOL)) {
      const [en, ko] = [coinOf(t.symbol, 'en', t), coinOf(t.symbol, 'ko', t)];
      for (const name of new Set([t.symbol, t.symbol.toLowerCase(), en.short, en.name, ko.name])) {
        other.push(...say.filter((s) => same(parseIntent(chain, s.replace('X', name)), t.symbol) !== same(parseIntent(chain, s.replace('X', 'PEPE')), 'PEPE')).map((s) => s.replace('X', name)));
      }
    }
    expect(other).toEqual([]);
  });

  it('once and later is not on offer, and is never left out without a word', () => {
    for (const text of ['30분 뒤에 페페 10달러 사줘', '페페 10달러 1시간 후에 사줘', '페페 30분 뒤에 사줘', '3일 뒤에 페페 팔아줘', 'buy 10 pepe in 30 minutes', 'buy 10 pepe tonight']) expect(read(text), text).toBe('? time');
  });

  it('there are many ways to ask for an alert', () => {
    table([
      ['비앤비 급등하면 알려줘', 'pick alert WBNB'], ['비앤비 7% 급등하면 알려줘', 'alert WBNB above 7%'], ['비앤비 7% 급락하면 알려줘', 'alert WBNB below 7%'], ['비앤비 800달러보다 싸지면 알려줘', 'alert WBNB below 800'], ['tell me if tesla costs 300', 'alert TSLAB ? 300'], ['alert me once pepe has gone up 10%', 'alert PEPE above 10%'],
      ['i want to know when bnb hits 900', 'alert WBNB ? 900'], ['set a tesla alert at 300', 'alert TSLAB ? 300'], ['set up an alert for tesla at 300', 'alert TSLAB ? 300'],
    ]);
  });

  it('two days in one sentence are more than one schedule, and 금 is gold behind another day', () => {
    table([
      ['buy 5 bnb every single day', 'plan WBNB 5 day 9:00'], ['매주 금 5달러 테슬라 사줘', 'plan TSLAB 5 week d5 9:00'], ['매주 월 금 5달러 사줘', 'plan XAUM 5 week d1 9:00'], ['매주 월 금 테슬라 5달러 사줘', '? time'],
      ['매달 마지막 날 페페 5달러 사줘', '? time'],
    ]);
  });
});

describe('an answer to the bot’s own question', () => {
  const pepe = findToken(chain, 'PEPE')!;
  const answers = (asked: Question, rows: Array<[string, string]>) => expect(rows.map(([said]) => [said, read(said, asked)])).toEqual(rows);

  it('completes a buy', () => {
    answers({ purpose: 'buy', token: pepe }, [['15', 'buy PEPE 15'], ['15달러', 'buy PEPE 15'], ['10달러요', 'buy PEPE 10'], ['0.5', 'buy PEPE 0.5'], ['20 please', 'buy PEPE 20'], ['tesla', 'pick buy TSLAB'], ['tesla 20', 'buy TSLAB 20'], ['50%', 'pick buy PEPE'], ['2,5', '? no-amount'], ['15 dogecoin', '? no-token dogecoin'], ['zorp', '? word zorp']]);
    answers({ purpose: 'buy', spend: '10' }, [['테슬라', 'buy TSLAB 10'], ['pepe', 'buy PEPE 10'], ['pepe 20', 'buy PEPE 20'], ['tesla?', 'buy TSLAB 10'], ['zorp', '? no-token zorp']]);
  });
  it('completes a sale', () => {
    answers({ purpose: 'sell', token: pepe }, [['30', 'sell PEPE 0.3'], ['30%', 'sell PEPE 0.3'], ['절반이요', 'sell PEPE 0.5'], ['all', 'sell PEPE 1'], ['다', 'sell PEPE 1'], ['150', 'pick sell PEPE'], ['10달러', 'pick sell PEPE']]);
    answers({ purpose: 'sell', fraction: 0.5 }, [['페페', 'sell PEPE 0.5'], ['all pepe', 'sell PEPE 1']]);
  });
  it('completes an alert and a scheduled buy', () => {
    // "My PEPE" is an answer here, and only without a question before it the wish to see what one has.
    answers({ purpose: 'sell' }, [['내 페페', 'pick sell PEPE'], ['my pepe please', 'pick sell PEPE'], ['all of my pepe', 'sell PEPE 1'], ['how is my pepe doing?', 'balance']]);
    answers({ purpose: 'sell', token: pepe }, [['내 페페 전부', 'sell PEPE 1'], ['내 거 반', 'sell PEPE 0.5'], ['max', 'sell PEPE 1'], ['최대한', 'sell PEPE 1']]);
    // What the coin is worth stands in the question itself, so that is shown once more.
    for (const purpose of ['buy', 'sell', 'alert'] as const) answers({ purpose, token: pepe }, [['얼마인지 알려줘', `pick ${purpose} PEPE`], ['지금 얼마야?', `pick ${purpose} PEPE`], ['how much is it', `pick ${purpose} PEPE`]]);
    answers({ purpose: 'alert', token: pepe }, [['오르면', 'pick alert PEPE'], ['떨어지면', 'pick alert PEPE']]);
    answers({ purpose: 'alert', token: pepe }, [['0.00002', 'alert PEPE ? 0.00002'], ['+5%', 'alert PEPE above 5%'], ['10% 떨어지면', 'alert PEPE below 10%'], ['5%', 'pick alert PEPE']]);
    answers({ purpose: 'plan', token: pepe }, [['10', 'pick plan PEPE 10'], ['10달러 매일 9시', 'plan PEPE 10 day 9:00']]);
    answers({ purpose: 'plan', token: pepe, spend: '10' }, [['매주 월요일', 'plan PEPE 10 week d1 9:00'], ['every day at 8pm', 'plan PEPE 10 day 20:00'], ['9시', '? time']]);
    answers({ purpose: 'plan', token: pepe, time: { every: 'day', hour: 9, minute: 0 } }, [['10', 'plan PEPE 10 day 9:00']]);
  });
  it('is no answer when it is a sentence of its own', () => {
    answers({ purpose: 'buy', token: pepe, spend: '10' }, [['sell all tesla', 'sell TSLAB 1'], ['balance', 'balance'], ['no', 'no'], ['취소', 'cancel'], ['buy tesla', 'pick buy TSLAB'], ['hello there', 'menu'], ['what a nice day it is', '? unclear'], ['fees?', 'about cost']]);
  });
});

describe('an answer that says once more what is to be done', () => {
  const [pepe, tesla] = [findToken(chain, 'PEPE')!, findToken(chain, 'TSLA')!];
  const answers = (asked: Question, rows: Array<[string, string]>) => expect(rows.map(([said]) => [said, read(said, asked)])).toEqual(rows);

  it('is about the coin that was asked about', () => {
    answers({ purpose: 'buy', token: pepe }, [['buy 10', 'buy PEPE 10'], ['10달러 사줘', 'buy PEPE 10'], ['buy it for 10', 'buy PEPE 10'], ['buy 20 every monday', 'plan PEPE 20 week d1 9:00']]);
    answers({ purpose: 'sell', token: pepe }, [['sell all', 'sell PEPE 1'], ['sell half of it', 'sell PEPE 0.5'], ['다 팔아줘', 'sell PEPE 1'], ['반만 팔아줘', 'sell PEPE 0.5'], ['50% 팔아줘', 'sell PEPE 0.5']]);
    answers({ purpose: 'alert', token: tesla }, [['alert me at 500', 'alert TSLAB ? 500'], ['500 되면 알려줘', 'alert TSLAB ? 500'], ['10% 떨어지면 알려줘', 'alert TSLAB below 10%']]);
    // Another wish, or another coin, is one of its own.
    answers({ purpose: 'buy', token: pepe }, [['sell all', 'pick sell 1'], ['buy 10 tesla', 'buy TSLAB 10']]);
  });

  it('means coins by a number beside the name of a coin, not percent', () => {
    answers({ purpose: 'sell', token: pepe }, [['50', 'sell PEPE 0.5'], ['50%', 'sell PEPE 0.5'], ['50 pepe', 'pick sell PEPE'], ['100 link', 'pick sell LINK'], ['1 bnb', 'pick sell WBNB']]);
  });

  it('is not passed over because an amount was named before', () => {
    answers({ purpose: 'buy', spend: '25' }, [['pepe', 'buy PEPE 25'], ['pepe half', 'sure? buy PEPE 25'], ['1m tsla', 'sure? buy TSLAB 25'], ['테슬라 1주', 'sure? buy TSLAB 25']]);
  });

  it('gives the direction of an alert whose percentage came without one', () => {
    answers({ purpose: 'alert', token: pepe }, [['10%', 'pick alert PEPE'], ['10% 움직이면', 'pick alert PEPE']]);
    answers({ purpose: 'alert', token: pepe, pct: 10 }, [['up', 'alert PEPE above 10%'], ['내리면', 'alert PEPE below 10%'], ['up or down', 'pick alert PEPE'], ['20% down', 'alert PEPE below 20%']]);
  });
});

describe('money that comes back out of a coin', () => {
  it('is a sale, whatever the verb: what they want to have is USDT', () => {
    table([
      ['put 20 dollars of pepe back into usdt', 'pick sell PEPE'],
      ['put $20 of pepe into usdt', 'pick sell PEPE'],
      ['put 100 pepe back in usdt', 'pick sell PEPE'],
      ['put 20 dollars of my tesla into cash', 'pick sell TSLAB'],
      ['put all my pepe into usdt', 'sell PEPE 1'],
      ['invest 50 bnb in usdt', 'pick sell WBNB'],
      ['get me 50 usdt for my bnb', 'pick sell WBNB'],
      ['get $50 for my tesla', 'pick sell TSLAB'],
      ['buy 50 usdt with bnb', 'pick sell WBNB'],
      ['buy back 50 usdt with tesla', 'pick sell TSLAB'],
      ['buy usdt with all my bnb', 'sell WBNB 1'],
      ['all pepe to usdt', 'sell PEPE 1'],
      ['half my pepe to usdt', 'sell PEPE 0.5'],
      ['bnb to usdt', 'pick sell WBNB'],
      ['pepe to cash', 'pick sell PEPE'],
      ['i want out of pepe', 'pick sell PEPE'],
      ['swap to usdt', 'pick sell'],
      ['convert everything to usdt', 'pick sell 1'],
      ['swap everything back to usdt', 'pick sell 1'],
      ['move half my pepe to usdt', 'sell PEPE 0.5'],
      ["i'm out of tesla", 'pick sell TSLAB'],
      ['페페 전부 달러로', 'sell PEPE 1'],
      ['페페 다 usdt로', 'sell PEPE 1'],
      ['페페 현금으로', 'pick sell PEPE'],
      ['페페로 USDT 사줘', 'pick sell PEPE'],
      ['페페에서 10달러 빼줘', 'pick sell PEPE'],
    ]);
  });

  it('is asked back when the sentence can be meant either way', () => {
    table([
      ['get 50 usdt for bnb', 'sure? buy WBNB 50'],
      ['buy 10 dollars for pepe', 'sure? buy PEPE 10'],
    ]);
  });

  it('and money that goes into one stays a purchase', () => {
    table([
      ['put 10 usdt into pepe', 'buy PEPE 10'],
      ['buy pepe with 10 usdt', 'buy PEPE 10'],
      ['buy pepe for 10 dollars', 'buy PEPE 10'],
      ['get 10 dollars worth of pepe', 'buy PEPE 10'],
      ['swap 10 usdt for pepe', 'buy PEPE 10'],
      ['invest 10 dollars in tesla', 'buy TSLAB 10'],
      ['i am out of money', '? unclear'],
      ['페페 10달러 사줘', 'buy PEPE 10'],
      ['페페로 10달러 사줘', 'buy PEPE 10'],
    ]);
  });
});

describe('a number that may be two, or none', () => {
  it('makes no order', () => {
    table([
      ['buy 10² pepe', '? no-amount'],
      ['buy 10 010 pepe', '? no-amount'],
      ['sell half of half my pepe', 'pick sell PEPE'],
      ['sell 0.00000000000000000000000001% of my pepe', 'pick sell PEPE'],
      ['buy s&p 500 100 dollars', 'buy SPYB 100'],
    ]);
  });
});

describe('the way people write', () => {
  it('has the endings of a chat', () => {
    table([
      ['페페 10달러 사셈', 'buy PEPE 10'], ['페페 10달러 사줘여', 'buy PEPE 10'], ['페페 10달러 사주세여', 'buy PEPE 10'], ['페페 10달러 추매', 'buy PEPE 10'], ['페페 10달러 더 사줘', 'buy PEPE 10'],
      ['페페 반 팔아줘여', 'sell PEPE 0.5'], ['페페 다 털어줘', 'sell PEPE 1'], ['가진거 다 팔아줘', 'pick sell 1'], ['페페 20% 더 떨어지면 알려줘', 'alert PEPE below 20%'],
      ['페페 거의 다 팔아줘', 'sell PEPE 0.97'], ['sell almost all my pepe', 'sell PEPE 0.97'],
    ]);
  });

  it('ends a loss or takes a profit by selling. With a number it is a line to be told of', () => {
    table([
      ['테슬라 손절해줘', 'pick sell TSLAB'], ['페페 반 익절해줘', 'sell PEPE 0.5'], ['take profit on pepe', 'pick sell PEPE'],
      ['페페 손절', 'pick sell PEPE'], ['페페 익절!!', 'pick sell PEPE'], ['페페 풀매도', 'sell PEPE 1'],
      // A loss and a profit are told from what one has paid. "If it falls" is told from now.
      ['페페 손절 10%', 'when sell PEPE below 10% of cost'], ['페페 -20% 손절', 'when sell PEPE below 20% of cost'], ['페페 100% 손절', 'rules'], ['페페 2배에 익절', 'when sell PEPE above 100% of cost'], ['take profit on pepe at 50%', 'when sell PEPE above 50% of cost'], ['페페 20% 떨어지면 팔아줘', 'when sell PEPE below 20%'], ['stop loss on pepe', 'rules'], ['손절', 'rules'],
    ]);
  });

  it('hears what is to be done at a price: for how much, how much of it, or only which way', () => {
    const later = (text: string) => {
      const i = parseIntent(chain, text);
      return i.kind === 'when' ? [i.token.symbol, i.side, i.amount ?? i.share, i.pct ? `${i.when} ${i.pct}%${i.ofCost ? ' of cost' : ''}` : `${i.limit ? 'limit' : (i.when ?? '?')} ${i.price}`].filter((x) => x !== undefined).join(' ') : line(i);
    };
    const rows: Array<[string, string]> = [
      ['buy $10 PEPE at 0.0000025', 'PEPE buy 10 limit 0.0000025'], ['buy 10 PEPE if it falls 10%', 'PEPE buy 10 below 10%'], ['when LINK hits 20 buy 10', 'LINK buy 10 ? 20'],
      ['if PEPE hits 0.00001 sell 50%', 'PEPE sell 50 ? 0.00001'], ['sell half my PEPE at 0.00001', 'PEPE sell 50 limit 0.00001'], ['sell all my PEPE when it doubles', 'PEPE sell 100 above 100% of cost'],
      ['페페 0.0000025에 10달러 사줘', 'PEPE buy 10 limit 0.0000025'], ['페페 30% 오르면 전부 팔아줘', 'PEPE sell 100 above 30%'], ['페페 20% 오르면 50% 팔아줘', 'PEPE sell 50 above 20%'],
      ['페페 두 배 되면 절반 팔아줘', 'PEPE sell 50 above 100% of cost'], ['비앤비 800달러 되면 10달러 사줘', 'WBNB buy 10 ? 800'],
      // What was left open stays open, and is asked when the price is there.
      ['buy BNB when it is at 800', 'WBNB buy ? 800'], ['페페 30% 오르면 팔아줘', 'PEPE sell above 30%'], ['buy 1 share of tesla when it hits 300', 'TSLAB buy ? 300'], ['sell everything except 10% of PEPE if it rises 20%', 'PEPE sell above 20%'],
      ['alert me when PEPE doubles', 'alert PEPE above 100%'],
      // Less than a hundredth of a percent is no share, and a sign makes no amount.
      ['if PEPE hits 0.00001 sell 0.001%', 'PEPE sell ? 0.00001'], ['buy -10 PEPE if it falls 10%', 'PEPE buy below 10%'],
      // So many times what one has paid, as those say it who trade every day.
      ['sell half my PEPE at 2x', 'PEPE sell 50 above 100% of cost'], ['sell pepe at x3', 'PEPE sell above 200% of cost'], ['sell all my pepe at 1.5x', 'PEPE sell 100 above 50% of cost'], ['take profit on pepe at 2x', 'PEPE sell 100 above 100% of cost'],
      ['페페 2배에 절반 팔아줘', 'PEPE sell 50 above 100% of cost'], ['페페 세 배 가면 전부 팔아', 'PEPE sell 100 above 200% of cost'], ['페페 10배에 다 팔아줘', 'PEPE sell 100 above 900% of cost'],
      ['sell half my pepe at +50%', 'PEPE sell 50 above 50% of cost'], ['페페 -20%에 다 팔아줘', 'PEPE sell 100 below 20% of cost'], ['buy $10 pepe at -10%', 'PEPE buy 10 below 10%'],
      ['페페 3배 되면 알려줘', 'alert PEPE above 200%'], ['alert me when pepe hits 3x', 'alert PEPE above 200%'],
      // With borrowed money nothing is bought here, and once the whole is no more than the whole.
      ['buy pepe 2x', '? time'], ['페페 1배에 팔아', 'pick sell PEPE'], ['페페 50% 팔아', 'sell PEPE 0.5'],
      // Without a sign it is a share of what is there.
      ['페페 50%에 팔아', 'sell PEPE 0.5'], ['sell pepe at 50%', 'sell PEPE 0.5'],
    ];
    expect(rows.map(([text]) => [text, later(text)])).toEqual(rows);
  });

  it('asks the commonest things in many ways', () => {
    table([
      ['이거 안전해?', 'about safe'], ['이거 사기 아냐?', 'about safe'], ['is this legit?', 'about safe'], ['남들이 뭐 봐?', 'eye'], ['who sees my trades', 'eye'],
      ['나 지금 얼마 벌었어', 'balance'], ['내 돈 얼마', 'balance'], ['what’s my pnl', 'balance'], ['돈 어떻게 넣어', 'deposit'], ['how do i add money', 'deposit'], ['살만한거 추천해줘', 'about advice'],
      ['홈', 'menu'], ['back', 'menu'], ['main menu', 'menu'], ['처음으로', 'menu'],
    ]);
  });

  it('hears a "not" however it is said, and buys and sells nothing then', () => {
    table([
      ['do not buy 10 pepe', 'cancel PEPE'], ['will not buy 10 pepe', 'cancel PEPE'], ['you should not buy 10 pepe', 'cancel PEPE'], ['please do not sell my pepe', 'cancel PEPE'], ['never mind', 'no'],
    ]);
  });

  it('knows a half by its sign, a share of a company by the word, and "more than" as a line', () => {
    table([
      ['sell ½ of my pepe', 'sell PEPE 0.5'], ['sell 1⁄2 of my pepe', 'sell PEPE 0.5'], ['PEPE 10달러 1일마다 사줘', 'plan PEPE 10 day 9:00'],
      ['tell me when PEPE is more than 0.00001', 'alert PEPE above 0.00001'], ['tell me when PEPE is less than 0.00001', 'alert PEPE below 0.00001'],
      ['withdraw 20 usdt', 'withdraw'], ['20달러 출금', 'withdraw'],
    ]);
    const many = (said: string) => parseIntent(chain, said) as Extract<Intent, { kind: 'pick' }>;
    expect(['buy one share of tesla', '테슬라 한 주 사줘', 'buy two shares of tesla', '테슬라 두 주 사줘'].map((x) => [many(x).token?.symbol, many(x).many])).toEqual([['TSLAB', 1], ['TSLAB', 1], ['TSLAB', 2], ['TSLAB', 2]]);
  });

  it('takes an amount of money or of coins for no share of what is held, when it is to be sold later', () => {
    for (const said of ['sell 20 dollars of pepe when it doubles', 'sell 20 pepe when it hits 0.00002']) expect(parseIntent(chain, said), said).not.toHaveProperty('share');
    expect(parseIntent(chain, 'sell 20% of my pepe when it doubles')).toMatchObject({ kind: 'when', side: 'sell', share: 20 });
  });

  it('says thanks, and no', () => {
    table([['고맙습니다', 'thanks'], ['땡큐', 'thanks'], ['thx bro', 'thanks'], ['사지 마', 'no'], ['안살래', 'no'], ['하지 마세요', 'no'], ['나중에', 'no'], ['don’t', 'no'], ['forget it', 'no'], ['not now', 'no'], ['nvm', 'no'], ['no thanks', 'no']]);
  });
});

describe('reading an alert', () => {
  it('takes a price or a move from now', () => {
    table([
      ['tell me when PEPE hits 0.000005', 'alert PEPE ? 0.000005'],
      ['alert me when BNB reaches 800', 'alert WBNB ? 800'],
      ['alert me when BNB is above 1,000', 'alert WBNB above 1000'],
      ['alert BNB below 800', 'alert WBNB below 800'],
      ['tell me when bnb drops to 800', 'alert WBNB below 800'],
      ['notify me if bnb drops 5%', 'alert WBNB below 5%'],
      ['alert pepe +20%', 'alert PEPE above 20%'],
      ['alert pepe -10%', 'alert PEPE below 10%'],
      ['페페 0.000005 되면 알려줘', 'alert PEPE ? 0.000005'],
      ['비앤비 1000 넘으면 알려줘', 'alert WBNB above 1000'],
      ['비앤비 800달러로 떨어지면 알려줘', 'alert WBNB below 800'],
      ['비앤비가 5% 떨어지면 알려줘', 'alert WBNB below 5%'],
      ['테슬라 10% 오르면 알려줘', 'alert TSLAB above 10%'],
      ['alert bnb 800', 'alert WBNB ? 800'],
    ]);
  });
  it('knows a move of so many dollars from a price', () => {
    table([
      ['비앤비 10달러 오르면 알려줘', 'alert WBNB above 10 move'],
      ['tell me when bnb drops $50', 'alert WBNB below 50 move'],
      ['notify me if tesla goes up by 30 dollars', 'alert TSLAB above 30 move'],
      ['notify me if tesla goes up to 300', 'alert TSLAB above 300'],
    ]);
  });
  it('asks when the coin, the price or the direction is missing, and names words it does not know', () => {
    table([
      ['alert me when it moons', '? no-token moons'], ['페페 알려줘', 'pick alert PEPE'], ['alert pepe 5%', 'pick alert PEPE'], ['비앤비 5% 오르거나 내리면 알려줘', 'pick alert WBNB'],
      ['alert me if bnb falls below 700 or rises above 900', 'pick alert WBNB'], ['alert me when bnb is 800 pronto', 'alert WBNB ? 800 (pronto)'], ['매일 9시에 비앤비 가격 알려줘', '? time'],
    ]);
  });
});

describe('reading a scheduled buy', () => {
  it('takes the day and the time in both languages', () => {
    table([
      ['buy 10 BNB every day at 9', 'plan WBNB 10 day 9:00'],
      ['buy $5 of pepe daily at 21:30', 'plan PEPE 5 day 21:30'],
      ['every monday at 8pm buy 20 tesla', 'plan TSLAB 20 week d1 20:00'],
      ['buy 20 tesla mondays at 8pm', 'plan TSLAB 20 week d1 20:00'],
      ['buy 50 nasdaq 100 every month on the 5th', 'plan QQQB 50 month m5 9:00'],
      ['$5/day bnb', 'plan WBNB 5 day 9:00'],
      ['buy 5 bnb every day at half past 3 pm', 'plan WBNB 5 day 15:30'],
      ['매일 9시 10달러 비앤비 사줘', 'plan WBNB 10 day 9:00'],
      ['하루에 10달러씩 비앤비 사줘', 'plan WBNB 10 day 9:00'],
      ['매일 저녁 8시 반에 페페 5달러씩 사줘', 'plan PEPE 5 day 20:30'],
      ['매주 금요일 오후 3시 테슬라 20달러', 'plan TSLAB 20 week d5 15:00'],
      ['월요일마다 테슬라 20달러 사줘', 'plan TSLAB 20 week d1 9:00'],
      ['매달 25일에 나스닥 50달러 사', 'plan QQQB 50 month m25 9:00'],
    ]);
  });
  it('knows every day of the week, in both languages', () => {
    const days = [['sunday', 'sun', '일요일', '일'], ['monday', 'mon', '월요일', '월'], ['tuesday', 'tue', '화요일', '화'], ['wednesday', 'wed', '수요일', '수'], ['thursday', 'thu', '목요일', '목'], ['friday', 'fri', '금요일', '금'], ['saturday', 'sat', '토요일', '토']];
    days.forEach(([long, short, ko, tiny], n) => {
      for (const said of [`buy 5 bnb every ${long}`, `buy 5 bnb every ${short}`, `매주 ${ko} 비앤비 5달러 사줘`, `매주 ${tiny} 비앤비 5달러 사줘`]) expect(read(said), said).toBe(`plan WBNB 5 week d${n} 9:00`);
    });
  });

  it('asks when two days of the month are named, and makes no plan for one of them', () => {
    table([['buy 5 bnb every month on the 1st and the 15th', '? time'], ['buy 5 bnb on the 1st and 15th of every month', '? time'], ['매월 1일 15일 비앤비 5달러', '? time']]);
  });

  it('knows the parts of the day', () => {
    table([
      ['매일 오후 3:30 비앤비 5달러', 'plan WBNB 5 day 15:30'], ['매일 저녁 8:30 비앤비 5달러 사줘', 'plan WBNB 5 day 20:30'], ['매일 정오에 비앤비 5달러 사줘', 'plan WBNB 5 day 12:00'],
      ['매일 자정 비앤비 5달러', 'plan WBNB 5 day 0:00'], ['매일 자정 12시에 비앤비 5달러 사줘', 'plan WBNB 5 day 0:00'], ['buy 5 bnb every day at 12 midnight', 'plan WBNB 5 day 0:00'], ['매일 자정 3시에 비앤비 5달러 사줘', '? time'], ['매일 24시 비앤비 5달러 사줘', 'plan WBNB 5 day 0:00'], ['매일 낮 11시 비앤비 5달러 사줘', 'plan WBNB 5 day 11:00'],
      ['매일 밤 12시 비앤비 5달러', 'plan WBNB 5 day 0:00'], ['매일 밤 10시 비앤비 5달러', 'plan WBNB 5 day 22:00'], ['매일 새벽 2시 비앤비 5달러', 'plan WBNB 5 day 2:00'], ['매일 아침 비앤비 5달러', 'plan WBNB 5 day 9:00'],
      ['buy 5 bnb every day at 9 p.m.', 'plan WBNB 5 day 21:00'], ['buy 5 bnb every day at noon', 'plan WBNB 5 day 12:00'], ['buy 5 bnb every day at 12am', 'plan WBNB 5 day 0:00'], ['every evening buy 5 pepe', 'plan PEPE 5 day 19:00'],
    ]);
  });
  it('says so when it cannot keep to the time, instead of choosing another', () => {
    for (const text of [
      'buy 5 bnb every 2 days', 'buy 5 bnb every other day', 'twice a day buy 5 bnb', 'buy 5 bnb every weekday', 'buy 10 pepe every day at 25:00', '매일 오전 13시 비앤비 5달러',
      '매주 월요일 화요일 비앤비 5달러 사줘', '매주 월수금 비앤비 5달러', '3일마다 비앤비 5달러', '이틀에 한 번 비앤비 5달러', '1시간마다 비앤비 5달러', '매달 31일 금 10달러 사', '매월 말일 비앤비 5달러', 'sell 50% pepe every week',
    ]) expect(read(text), text).toBe('? time');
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
  it('can be bought and sold by every name it is shown under, and by the name AnomaPay has for it', () => {
    for (const t of tradableTokens(chain).filter((t) => t.symbol !== CASH_SYMBOL))
      for (const lang of ['en', 'ko'] as const) {
        const c = coinOf(t.symbol, lang, t);
        for (const name of new Set([c.symbol, c.short, c.name, coinLabel(c), t.name])) {
          expect([`buy ${name} 10 usdt`, `buy 10 usdt of ${name}`, `${name} 10달러 사줘`].map((said) => read(said)), name).toEqual(Array(3).fill(`buy ${c.symbol} 10`));
          expect([`sell half of my ${name}`, `${name} 절반 팔아`].map((said) => read(said)), name).toEqual(Array(2).fill(`sell ${c.symbol} 0.5`));
        }
      }
  });
  it('is not taken for another one whose name begins the same way', () => {
    table([
      ['buy 10 usdt of world liberty financial', 'buy WLFI 10'],
      ['buy 10 usdt of world liberty financial usd', 'buy USD1 10'],
      ['나스닥 etf를 10달러 사줘', 'buy QQQB 10'],
    ]);
  });
});

describe('thousands and millions', () => {
  it('of dollars are money when the sign stands there, and of anything else they are asked about', () => {
    for (const [text, spend] of [['buy $1k pepe', '1000'], ['buy $1.5k of pepe', '1500'], ['buy pepe for $2k', '2000'], ['buy $1m pepe', '1000000']]) expect(parseIntent(chain, text), text).toMatchObject({ kind: 'buy', token: { symbol: 'PEPE' }, spend });
    expect(parseIntent(chain, 'alert bnb above $1k')).toMatchObject({ kind: 'alert', token: { symbol: 'WBNB' }, price: 1000, when: 'above' });
    expect(parseIntent(chain, 'buy 1k pepe')).toMatchObject({ kind: 'pick', purpose: 'buy', many: 1000 });
  });
});

describe('a rhythm that the bot does not keep', () => {
  it.each(['buy 10 usdt of pepe every other day', 'buy 10 usdt of pepe every weekday', 'buy 10 usdt of pepe every weekend', 'buy 10 usdt of pepe 3 times a week', 'buy 10 usdt of pepe every two weeks', '페페 10달러 이틀마다 사줘', '페페 10달러 3시간마다 사줘'])('is asked about, and nothing is bought once instead: %s', (text) => {
    expect(parseIntent(chain, text)).toEqual({ kind: 'unknown', reason: 'time' });
  });
  it('and an amount may stand apart from its sign', () => {
    for (const text of ['buy 10 $ of pepe', 'buy $ 10 of pepe', 'buy 10 $ pepe', '페페 10 $ 사줘']) expect(parseIntent(chain, text), text).toMatchObject({ kind: 'buy', token: { symbol: 'PEPE' }, spend: '10' });
  });
});

describe('a text that was made to hold the bot up', () => {
  // Built by a tool that looks for the text a pattern is slowest with. The first of them once kept everybody waiting for nine seconds.
  const made: Array<[string, string, string]> = [
    ['궁금한', '점많n', '\tx'], ['설정 내려A', '줘m', '\tx'], ['돈어디', '있거', '\nx'], ['진짜돈', '할래', '\tx'], ['숨', '있\u0000', ' ㅋ x'], ['', '금돈', '금충충충충충'], ['', 't-why do see-', ''],
    ['0', '<3', 'ㅋ'], ['', ' 주식', 'x'], ['A', '-W', 'x'], ['if ', 'l ', 'x'], ['잔', '지에서 기', ' x'], ['', 't매', '\u0000'],
  ];
  it.each([300, 4096])('is read within a moment, however it is written (%i letters, and Telegram lets no more through)', (length) => {
    for (const [begins, again, ends] of made) {
      const text = begins + again.repeat(Math.floor((length - begins.length - ends.length) / again.length)) + ends;
      const began = performance.now();
      const intent = parseIntent(chain, text);
      expect(performance.now() - began, `${begins}${again}…`).toBeLessThan(1_000);
      if (length > 300) expect(intent).toEqual({ kind: 'unknown', reason: 'unclear' });
    }
  });
});
