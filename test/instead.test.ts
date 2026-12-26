// What people do in place of what the bot had in mind: they type what stands on a button, name a
// number of coins where an amount is asked for, press a button twice, or late.
import { describe, expect, it, vi } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import { findToken } from '../src/core/config.js';
import { MOST } from '../src/core/hiding.js';
import { chatOf } from './played-chat.js';

type Chat = Awaited<ReturnType<typeof chatOf>>;
/** The orders that wait for a yes. */
const waiting = (w: Chat) => w.store.pending(7).map((o) => `${o.side} ${o.symbol}`);
const buttons = (reply: Reply) => (reply.buttons ?? []).flat();

/** Somebody who has bought 10,000,000 PEPE for 100 USDT. */
async function holder(lang: 'en' | 'ko' = 'en') {
  const w = await chatOf(lang);
  w.account.trade(['USDT', 100], ['PEPE', 10_000_000]);
  await w.read();
  return w;
}

describe('a press that no button of the bot stands for', () => {
  it('sells no more than there is, and no crumbs', async () => {
    const w = await holder();
    for (const pct of [150, 100.0001, 0.001, -5, 0]) {
      await w.press(`sell:f:PEPE:${pct}:r`);
      expect([pct, waiting(w)]).toEqual([pct, []]);
    }
    // The same from a button that opens the phone.
    for (const share of [150, 0.001, -5, 0]) {
      const { order } = await w.engine.offer(7, { sell: 'PEPE', share, practice: false });
      expect([share, order, waiting(w)]).toEqual([share, undefined, []]);
    }
    await w.press('sell:f:PEPE:100:r');
    expect(waiting(w)).toEqual(['sell PEPE']);
  });
});

describe('an answer typed in place of a press', () => {
  it.each([
    ['en', 'pepe 10 dollars', ['yes', 'Yeah!', 'ok', 'Yes, that is right'], ['no', 'No', 'nope', 'not now']],
    ['ko', '페페 10달러', ['네', '응', 'ㅇㅇ', '맞아요', '네, 맞습니다'], ['아니요', 'ㄴㄴ', '사지 마']],
  ] as const)('is the answer to "Did I read that right?" (%s)', async (lang, said, yes, no) => {
    for (const answer of yes) {
      const w = await chatOf(lang);
      await w.say(said);
      expect(waiting(w)).toEqual([]);
      await w.say(answer);
      expect([answer, waiting(w)]).toEqual([answer, ['buy PEPE']]);
    }
    for (const answer of no) {
      const w = await chatOf(lang);
      await w.say(lang === 'ko' ? '테슬라 20달러 사줘' : 'buy 20 tesla');
      await w.say(said);
      const [reply] = await w.say(answer);
      // It is an answer to the question, and leaves the order alone that was there before.
      expect([answer, reply.text, waiting(w)]).toEqual([answer, lang === 'ko' ? '취소했습니다. 아무것도 거래하지 않았습니다.' : 'Cancelled. Nothing was traded.', ['buy TSLAB']]);
      // The same goes for a question that has no button for it.
      await w.say(lang === 'ko' ? '페페 사줘' : 'buy pepe');
      await w.say(answer);
      expect([answer, waiting(w)]).toEqual([answer, ['buy TSLAB']]);
    }
  });

  it('is no approval. The button is shown again for as long as it can be pressed, and not once a phone has taken the order', async () => {
    const w = await chatOf('ko');
    const order = await w.order('페페 10달러 사줘');
    const leads = async (said: string) => buttons((await w.say(said)).at(-1)!).some((b) => b.webApp?.includes(order));
    for (const said of ['승인', '지갑에서 승인하기', '네']) expect(await leads(said), said).toBe(true);
    expect(w.store.order(order)!.status).toBe('pending');
    w.wait(9 * 60_000);
    expect(await leads('승인')).toBe(true);
    w.wait(2 * 60_000);
    expect(await leads('승인')).toBe(false);
    const next = await w.order('페페 10달러 사줘');
    w.phone.take(next);
    expect(buttons((await w.say('승인')).at(-1)!).some((b) => b.webApp?.includes(next))).toBe(false);
  });

  it('is no approval on the web page either, where the button needs no phone', async () => {
    const w = await chatOf('en', { appUrl: undefined });
    await w.press('practice:on');
    const [card] = await w.say('buy 10 pepe');
    const [approve] = buttons(card);
    expect(approve).toMatchObject({ style: 'success', data: `ok:${card.card}` });
    const [again] = await w.say(approve.text);
    expect([w.store.order(card.card!)!.status, buttons(again)[0]]).toEqual(['pending', approve]);
    expect(w.store.user(7).practice!.positions).toEqual([]);
  });

  it('cancels every order that waits, even where the button is only for one', async () => {
    const w = await chatOf();
    await w.order('buy 10 pepe');
    await w.order('buy 10 tesla');
    await w.say('Cancel');
    expect(waiting(w)).toEqual([]);
  });

  it('is a number of their own where a limit is asked for', async () => {
    const w = await chatOf();
    const rules = async (rule: string, said: string) => {
      const [asked] = await w.press(`rule:${rule}`);
      expect(asked.text).toContain('or type your own number');
      const [reply] = await w.say(said);
      return { asked, reply, rules: w.store.user(7).rules };
    };
    expect((await rules('maxPerTrade', '200 usdt')).rules.maxPerTrade).toBe(200);
    expect((await rules('maxPerTrade', '$1,250')).rules.maxPerTrade).toBe(1250);
    expect((await rules('stopLossPct', '-15%')).rules.stopLossPct).toBe(15);
    expect((await rules('takeProfitPct', '75')).rules.takeProfitPct).toBe(75);
    expect((await rules('maxPerDay', 'No limit')).rules.maxPerDay).toBeNull();
    // Percent are no dollars, and no coin falls by more than all of it.
    for (const [rule, said] of [['maxPerTrade', '10%'], ['stopLossPct', '$10'], ['stopLossPct', '120'], ['maxPerTrade', '0']] as const) {
      const before = { ...w.store.user(7).rules };
      const { asked, reply, rules: after } = await rules(rule, said);
      expect([said, after]).toEqual([said, before]);
      if (said === '120' || said === '0') expect({ ...reply, edit: true }).toEqual(asked);
    }
    // Without the question it is no limit.
    await w.say('menu');
    await w.say('50');
    expect(w.store.user(7).rules.maxPerTrade).toBe(1250);
  });

  it('is asked for the direction where a percentage came without one', async () => {
    for (const [lang, ask, pct, way, when] of [['en', 'alert pepe', '10%', 'down', 'below'], ['en', 'alert pepe', '10%', 'Up 10%', 'above'], ['ko', '페페 알림', '10%', '오르면', 'above'], ['ko', '페페 알림', '10% 움직이면', '10% 내리면', 'below']] as const) {
      const w = await chatOf(lang);
      await w.say(ask);
      const [question] = await w.say(pct);
      expect(buttons(question).map((b) => b.data)).toEqual(['alert:p:PEPE:10', 'alert:p:PEPE:-10', 'alert:c:PEPE']);
      await w.say(way);
      expect(w.store.user(7).alerts, way).toMatchObject([{ symbol: 'PEPE', when }]);
    }
  });

  it('may be whatever stands on a button of the last message', async () => {
    const w = await chatOf('ko');
    await w.say('알림');
    expect((await w.say('알림 추가'))[0].text).toContain('어떤 코인');
    await w.say('예약');
    expect((await w.say('예약 추가'))[0].text).toContain('정기적으로');
    // "Sell", under the price of a coin, is about that coin.
    const en = await holder();
    const [without] = await en.say('is pepe safe?');
    expect(without.text).toContain('Price now');
    expect(without.text).not.toContain('chart');
    // Who hears of it when the chart is opened stands above the button that opens it.
    Object.assign(en.prices, { chartOf: () => 'https://dexscreener.com/bsc/0x1' });
    const [withIt] = await en.say('is pepe safe?');
    expect(withIt.text).toContain('If you open the chart, DexScreener sees your IP address and which coin you look at.');
    expect(buttons(withIt).some((b) => b.url === 'https://dexscreener.com/bsc/0x1')).toBe(true);
    expect((await en.say('sell'))[0].text).toMatch(/Pepe[^]*How much would you like to sell/);
    expect((await en.say('back'))[0].text).toContain('What would you like to sell?');
    // Something that opens the phone's screens cannot be typed, but it can be shown.
    const [menu] = await en.say('menu');
    const wallet = buttons(menu).find((b) => b.webApp && b.text.includes('wallet'))!;
    expect(wallet.text).toBe('Open my wallet');
    const [answer] = await en.say('what can go wrong');
    expect(buttons(answer).some((b) => b.text === 'Help' || b.text === '← Menu')).toBe(true);
  });

  it('works below a message that stays in the chat, like the news of a trade', async () => {
    const w = await chatOf();
    await w.press('practice:on');
    const [card] = await w.say('buy 10 pepe');
    await w.press(`ok:${card.card}`);
    expect((await w.say('What others see'))[0].text).toContain('last trade');
  });

  it('shows the button that opens the phone, if nothing else is meant by its words', async () => {
    const w = await chatOf('ko');
    await w.say('메뉴');
    const [reply] = await w.say('내 지갑 열기');
    expect([reply.text, buttons(reply).map((b) => [b.text, b.webApp !== undefined])]).toEqual(['이 버튼을 눌러 주세요. 글로 쓰면 열리지 않습니다.', [['내 지갑 열기', true]]]);
    // "Deposit" is something that the bot can answer.
    const en = await chatOf();
    const add = buttons((await en.say('menu')).at(-1)!).find((b) => b.webApp?.includes('screen=deposit'))!;
    expect(add.text).toBe('Deposit');
    expect((await en.say(add.text))[0].text).toContain('Your deposit address stands only there.');
  });

  it('does not outlive the message with the buttons by more than ten minutes', async () => {
    const w = await chatOf('ko');
    await w.say('메뉴');
    w.wait(11 * 60_000);
    expect((await w.say('내 지갑 열기'))[0].text).not.toContain('이 버튼을 눌러');
  });
});

describe('a number of coins', () => {
  const told = async (lang: 'en' | 'ko', text: string) => (await (await chatOf(lang)).say(text)).at(-1)!;

  it('is told what it costs, and offered when there is room for it', async () => {
    for (const [lang, text, line, button] of [
      ['ko', '테슬라 1주 사줘', 'TSLAB 1개는 약 402 USDT입니다', undefined],
      ['ko', '테슬라 한 주만 사줘', 'TSLAB 1개는 약 402 USDT입니다', undefined],
      ['ko', '페페 100만개 사줘', 'PEPE 1,000,000개는 약 9.40 USDT입니다', 'https://example.test/?buy=PEPE&amount=9.4'],
      ['en', 'buy 2 shares of tesla', '2 TSLAB would cost about 804 USDT', undefined],
      ['en', 'buy 0.1 bnb', '0.1 BNB would cost about 88 USDT', 'https://example.test/?buy=WBNB&amount=88'],
    ] as const) {
      const reply = await told(lang, text);
      expect(reply.text, text).toContain(line);
      expect(buttons(reply).find((b) => b.text.includes('≈'))?.webApp, text).toBe(button);
    }
  });

  it('is told beside a purchase that may have been meant so', async () => {
    expect((await told('en', 'buy 2 tesla')).text).toContain('I read 2 as USDT. 2 TSLAB would cost about 804 USDT.');
    expect((await told('ko', '비앤비 1 사줘')).text).toContain('숫자만 적으셔서 USDT로 읽었습니다. BNB 1개라면 약 880 USDT입니다.');
    for (const text of ['buy 10 tesla', 'buy 2 usdt of tesla', 'buy 2 pepe']) expect((await told('en', text)).text, text).not.toContain('would cost');
  });
});

describe('a sale for an amount, or of a number of coins', () => {
  it('is told what share that is, and offered it', async () => {
    const w = await holder();
    for (const [text, line, button] of [
      ['sell 20 dollars of pepe', '20 USDT is about 21% of that.', '21% ≈ 20 USDT'],
      ['페페 20달러어치 팔아줘', '20 USDT is about 21% of that.', '21% ≈ 20 USDT'],
      ['put 20 dollars of my pepe back into usdt', '20 USDT is about 21% of that.', '21% ≈ 20 USDT'],
      ['sell 1000000 pepe', '1,000,000 PEPE is about 10% of that.', '10% ≈ 1,000,000 PEPE'],
      ['sell 50 pepe', '50 PEPE is less than 0.1% of that.', undefined],
      ['sell $500 of pepe', '500 USDT is more than you have.', undefined],
    ] as const) {
      const [reply] = await w.say(text);
      expect(reply.text, text).toContain(line);
      expect(buttons(reply).find((b) => b.text.includes('≈'))?.text, text).toBe(button);
    }
    // The same as an answer, and pressed.
    await w.say('sell pepe');
    const [reply] = await w.say('20 usdt');
    expect(reply.buttons![0][0].webApp).toMatch(/^https:\/\/example\.test\/\?sell=PEPE&share=21\.\d{1,4}$/);
    // Nothing that can be read in two ways, or that is no amount.
    for (const text of ['sell 10 or 20 dollars of pepe', 'sell -20 usdt of pepe', 'sell pepe']) expect((await w.say(text))[0].text, text).not.toContain('of that.');
  });
});

describe('a button', () => {
  it('for another language means the one it names, pressed twice and long after', async () => {
    for (const [lang, name, other] of [['en', '한국어', 'ko'], ['ko', 'English', 'en']] as const) {
      const w = await chatOf(lang);
      const [more] = await w.press('more');
      const { data } = buttons(more).find((b) => b.text === name)!;
      await w.press(data!);
      await w.press(data!);
      expect(w.store.user(7).lang).toBe(other);
    }
  });

  it('with "nearly all" keeps the order there is until there is another one', async () => {
    const w = await holder();
    const order = await w.order('sell all pepe');
    vi.spyOn(w.prices, 'prices').mockResolvedValueOnce({});
    expect((await w.engine.offer(7, { less: order })).order).toBeUndefined();
    expect(w.store.order(order)!.status).toBe('pending');
    const { order: next } = await w.engine.offer(7, { less: order });
    expect([w.store.order(order)!.status, next!.status, waiting(w)]).toEqual(['cancelled', 'pending', ['sell PEPE']]);
    expect(Number(next!.sellAmount) / 10_000_000).toBeCloseTo(MOST, 2);
  });

  it('with "nearly all" makes no second order when a phone has taken the first one in between', async () => {
    const w = await holder();
    const order = await w.order('sell all pepe');
    vi.spyOn(w.prices, 'prices').mockImplementationOnce(async () => (w.phone.take(order), { PEPE: 0.0000094 }));
    const { order: next, reply } = await w.engine.offer(7, { less: order });
    expect([next, waiting(w)]).toEqual([undefined, []]);
    expect(reply.text).toContain('already on its way');
  });

  it('with "nearly all" makes no sale of a purchase', async () => {
    const w = await holder();
    const order = await w.order('buy 10 pepe');
    await w.engine.offer(7, { less: order });
    expect(waiting(w)).toEqual(['buy PEPE']);
  });

  it('makes no order of nothing, and none of more than there is', async () => {
    const w = await holder();
    expect((await w.engine.offer(7, { sell: 'PEPE', share: 5e-324 })).order).toBeUndefined();
    await w.press('sell:f:PEPE:0.0000001:r');
    await w.press('buy:a:PEPE:Infinity:r');
    await w.press('alert:x:PEPE:1e400');
    expect([waiting(w), w.store.user(7).alerts ?? []]).toEqual([[], []]);
  });

  it('for a better moment does nothing for somebody with pretend money alone', async () => {
    const w = await chatOf();
    w.store.dropAccount(7);
    await w.press('practice:on');
    const [reply] = await w.press('wait:');
    expect(reply.text).toBe('That button no longer works.');
  });
});

describe('the price of a coin', () => {
  it('is told although the limit of the day is used up', async () => {
    const w = await chatOf();
    w.engine.setRule(7, 'maxPerDay', 50);
    await w.tell(w.phone.send(await w.order('buy 50 pepe')));
    const [reply] = await w.say('pepe price');
    expect(reply.text).toContain('Your limit is 50 USDT per day');
    expect(reply.text).toContain('Price now 0.0000094 USDT');
  });
});

// A coin of the list whose sign is long must still fit on a button: Telegram takes 64 bytes and no more.
describe('the longest wish', () => {
  it('has room on its buttons', async () => {
    const w = await holder();
    const token = findToken(w.chain, 'PEPE')!;
    for (const said of ['sell 1234567.123 pepe', 'sell 12.34 dollars of pepe', 'buy 1234567.891 pepe', 'alert pepe 12.3456%']) {
      for (const { data } of (await w.say(said)).flatMap(buttons)) expect(Buffer.byteLength(data ?? ''), `${said}: ${data}`).toBeLessThanOrEqual(64);
    }
    expect(token.symbol).toBe('PEPE');
  });
});
