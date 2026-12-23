// Typed sentences in the chat, from the words to what the bot does: what it asks back, what it
// remembers of its own question, and what it never takes for an order.
import { describe, expect, it } from 'vitest';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { Sealer, Store } from '../src/bot/store.js';
import { newSeed } from '../src/core/account.js';
import { seedToWords } from '../src/core/backup.js';
import { SNAPSHOT, chainOf, findToken, tradableTokens } from '../src/core/config.js';
import type { Intent } from '../src/core/orders.js';
import { PRACTICE_PRICES, PracticePrices } from '../src/core/prices.js';

const chain = chainOf(SNAPSHOT);
const PEPE = findToken(chain, 'PEPE')!;
const START = Date.UTC(2026, 11, 22, 3);
const ME = 1;

const said = (replies: Reply[]) => replies.map((r) => r.text).join('\n---\n');
const keys = (replies: Reply[]) => (replies.at(-1)?.buttons ?? []).flat().map((b) => b.data ?? '');
/** The orders that wait for a yes, in one short line each. */
const waiting = (store: Store) => store.pending(ME).map((o) => `${o.side} ${o.symbol} ${o.side === 'buy' ? o.sellAmount : Math.round(Number(o.sellAmount))}`);

async function talk(o: Partial<EngineOptions> & { lang?: 'en' | 'ko'; practice?: boolean } = {}) {
  let now = START;
  const { lang = 'en', practice = true, ...rest } = o;
  const store = new Store();
  const prices = new PracticePrices();
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'practice', now: () => now, ...rest });
  engine.see(ME, lang);
  if (practice) await engine.onStart(ME, 'practice');
  const say = (text: string) => engine.onText(ME, text);
  const press = (data: string) => engine.onButton(ME, data);
  /** Buys with pretend money, through to the end. */
  const buy = async (text: string) => {
    const [card] = await say(text);
    await press(`ok:${card.card}`);
  };
  return { store, prices, engine, say, press, buy, wait: (ms: number) => (now += ms) };
}

describe('a sentence the bot is not sure about', () => {
  it('is read back, and becomes an order only after a yes', async () => {
    const { store, say, press } = await talk();
    const asked = await say('buy 10 pepe pronto');
    expect(said(asked)).toContain('Did I read that right?');
    expect(said(asked)).toContain('Buy Pepe (PEPE) for 10 USDT');
    expect(said(asked)).toContain('What I do not know: “pronto”');
    expect(waiting(store)).toEqual([]);
    expect(said(await press('drop'))).toContain('Cancelled');
    expect(waiting(store)).toEqual([]);
    const yes = await press(keys(await say('buy 10 pepe pronto'))[0]);
    expect(yes[0]).toMatchObject({ edit: true });
    expect(yes[0].card).toBeTruthy();
    expect(waiting(store)).toEqual(['buy PEPE 10']);
  });

  it('is read back for sales and scheduled buys too, in Korean as well', async () => {
    const { store, say, press, buy } = await talk({ lang: 'ko' });
    await buy('페페 10달러 사줘');
    const sale = await say('페페 절반 빨랑 팔아줘');
    expect(said(sale)).toContain('이렇게 읽은 것이 맞나요?');
    expect(said(sale)).toContain('50% 판매');
    expect(said(sale)).toContain('모르는 말: “빨랑”');
    await press(keys(sale)[0]);
    // Exactly half, 531,915, would be easy to find again next to what was bought.
    expect(waiting(store)).toEqual(['sell PEPE 530000']);
    const plan = await say('매주 월요일 저녁 8시 꼬박 비앤비 5달러 사줘');
    expect(store.user(ME).plans ?? []).toEqual([]);
    await press(keys(plan)[0]);
    expect(store.user(ME).plans).toMatchObject([{ symbol: 'WBNB', amount: 5, every: 'week', weekday: 1, hour: 20, minute: 0, practice: true }]);
  });

  it('does not let a strange word write into the message', async () => {
    const { say } = await talk();
    expect(said(await say('buy 10 pepe <b>now'))).not.toMatch(/“[^”]*<b>/);
    expect(said(await say(`buy 10 pepe ${'x'.repeat(200)}`))).toContain(`“${'x'.repeat(30)}”`);
  });
});

describe('the bot’s own question', () => {
  it('is answered by typing, step by step', async () => {
    const { store, say } = await talk();
    expect(said(await say('buy'))).toContain('What would you like to buy');
    expect(said(await say('tesla'))).toContain('How much would you like to spend?');
    expect((await say('15'))[0].card).toBeTruthy();
    expect(waiting(store)).toEqual(['buy TSLAB 15']);
  });

  it('goes on from what a button has asked, and keeps the amount through the coin list', async () => {
    const { store, say, press } = await talk();
    await press('buy:c:PEPE');
    expect((await say('12.5'))[0].card).toBeTruthy();
    const list = await say('buy for 10 dollars');
    expect(said(list)).toContain('What would you like to buy for 10 USDT?');
    expect(keys(list)).toContain('buy:a:PEPE:10:p');
    // Another shelf of the list still knows it.
    const shelf = await press('pick:buy:stock:10:');
    expect(said(shelf)).toContain('for 10 USDT');
    expect(keys(shelf)).toContain('buy:a:NVDAB:10:p');
    expect((await say('nvidia'))[0].card).toBeTruthy();
    expect(waiting(store)).toEqual(['buy PEPE 12.5', 'buy NVDAB 10']);
  });

  it('is forgotten after ten minutes, after any other message, and when the money changes', async () => {
    const { store, say, press, wait } = await talk({ mode: 'live', miniAppUrl: 'https://example.test/' });
    await press('buy:c:PEPE');
    wait(11 * 60_000);
    expect(said(await say('15'))).toContain('did not understand');
    await press('buy:c:PEPE');
    await say('balance');
    expect(said(await say('15'))).toContain('did not understand');
    await press('buy:c:PEPE');
    // The phone may have switched practice off in the meantime.
    store.update(ME, (u) => {
      u.practising = false;
      u.account = { payAddress: 'x', depositAddress: `0x${'a'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
    });
    expect(said(await say('15'))).toContain('did not understand');
    expect(waiting(store)).toEqual([]);
  });

  it('stays open after a buy that was refused', async () => {
    const { store, say } = await talk();
    expect(said(await say('buy 150 pepe'))).toContain('100 USDT');
    await say('20');
    expect(waiting(store)).toEqual(['buy PEPE 20']);
  });

  it('about a sale takes a share, and "sell half" asks for the coin only when there are several', async () => {
    const { store, say, buy, press } = await talk();
    expect(said(await say('sell half'))).toContain('nothing to sell');
    await buy('buy 20 pepe');
    await say('sell half');
    // Of 2,127,660, as a number that somebody could have typed.
    const half = 1_100_000;
    expect(waiting(store)).toEqual([`sell PEPE ${half}`]);
    await say('cancel');
    await buy('buy 10 tesla');
    const which = await say('sell half');
    expect(said(which)).toContain('What would you like to sell 50% of?');
    expect(keys(which).slice(0, 2).sort()).toEqual(['sell:f:PEPE:50:p', 'sell:f:TSLAB:50:p']);
    await say('pepe');
    expect(waiting(store)).toEqual([`sell PEPE ${half}`]);
    await say('cancel');
    await press('sell:c:PEPE');
    await say('25');
    expect(waiting(store)).toEqual(['sell PEPE 530000']);
  });

  it('about a scheduled buy keeps the time that was said until the rest is there', async () => {
    const { store, say, press } = await talk();
    const list = await say('buy every monday at 8pm');
    expect(said(list)).toContain('buy regularly');
    expect(keys(list)).toContain('plan:s:WBNB::w1-2000:p');
    const shelf = await press(keys(list).find((k) => k.startsWith('pick:plan:coin'))!);
    expect(keys(shelf)).toContain('plan:s:AAVE::w1-2000:p');
    expect(said(await press('plan:s:AAVE::w1-2000:p'))).toContain('How much each time?');
    expect(said(await say('7'))).toMatch(/every Monday around 20:00/i);
    expect(store.user(ME).plans).toMatchObject([{ symbol: 'AAVE', amount: 7, every: 'week', weekday: 1, hour: 20 }]);
  });

  it('about an alert takes a price or a move', async () => {
    const { store, say, press } = await talk();
    await press('alert:c:WBNB');
    await say('+5%');
    await say('bnb alert');
    await say('1000');
    expect(store.user(ME).alerts).toMatchObject([{ symbol: 'WBNB', when: 'above' }, { symbol: 'WBNB', when: 'above', price: 1000 }]);
  });
});

describe('what is never made into an order', () => {
  it('a buy "at" a price or "when" something happens: the bot sets an alert and says that it goes no further', async () => {
    const { store, say } = await talk();
    const px = PRACTICE_PRICES.WBNB;
    for (const text of [`buy bnb at ${Math.round(px * 0.9)}`, `sell bnb when it is above ${Math.round(px * 1.2)}`, 'buy pepe if it drops 10%']) {
      expect(said(await say(text)), text).toMatch(/I never trade by myself[\s\S]+(I will tell you|Alert)/);
    }
    expect(store.user(ME).alerts).toHaveLength(3);
    expect(waiting(store)).toEqual([]);
  });

  it('a price that cannot be meant: "PEPE at 10" is read back as 10 USDT of it', async () => {
    const { store, say, press } = await talk({ lang: 'ko' });
    const asked = await say('페페 10달러에 사줘');
    expect(said(asked)).toContain('페페 (PEPE) 10 USDT어치 구매');
    expect(store.user(ME).alerts ?? []).toEqual([]);
    await press(keys(asked)[0]);
    expect(waiting(store)).toEqual(['buy PEPE 10']);
  });

  it('a second order, another currency, another day, a wish to be traded for', async () => {
    const { store, say } = await talk();
    expect(said(await say('buy 5 pepe and 10 tesla'))).toContain('One order at a time');
    expect(said(await say('buy 5000 won of pepe'))).toContain('I count in USDT');
    expect(said(await say('buy 10 pepe tomorrow'))).toContain('every day, every week or every month');
    expect(said(await say('trade for me'))).toContain('I never trade by myself');
    expect(waiting(store)).toEqual([]);
    expect(store.user(ME).plans ?? []).toEqual([]);
  });
});

describe('an alert', () => {
  it('takes "up 10 dollars" for a distance, and for a price where a coin costs about that', async () => {
    const { store, say } = await talk();
    await say('tell me when bnb goes up 10 dollars');
    await say('tell me when link drops 5 dollars');
    await say('tell me when link drops to 5 dollars');
    const near = PRACTICE_PRICES.LINK;
    await say(`tell me when link goes up ${Math.ceil(near * 1.5)} dollars`);
    const [bnb, link, to, up] = store.user(ME).alerts!;
    expect(bnb.price).toBeCloseTo(PRACTICE_PRICES.WBNB + 10, 6);
    expect(link.price).toBeCloseTo(near - 5, 6);
    expect(to.price).toBe(5);
    expect(up.price).toBe(Math.ceil(near * 1.5));
  });

  it('asks when the price is very far away, and sets it after a yes', async () => {
    const { store, say, press } = await talk();
    const asked = await say('alert pepe above 5');
    expect(said(asked)).toContain('far away from the price now');
    expect(store.user(ME).alerts ?? []).toEqual([]);
    await press(keys(asked)[0]);
    expect(store.user(ME).alerts).toMatchObject([{ symbol: 'PEPE', when: 'above', price: 5 }]);
  });

  it('names what it did not understand, and offers to trade when the price is there already', async () => {
    const { store, say } = await talk();
    expect(said(await say('alert bnb above 5000 pronto'))).toContain('“pronto”');
    expect(store.user(ME).alerts).toHaveLength(1);
    const there = await say('alert bnb above 5');
    expect(said(there)).toContain('already there');
    expect(keys(there)).toContain('buy:c:WBNB');
  });
});

describe('"cancel", typed', () => {
  it('closes every order that waits, or only those of one coin, and says so on their cards', async () => {
    const { store, say } = await talk();
    const cards = [await say('buy 10 pepe'), await say('buy 20 tesla'), await say('buy 5 bnb')].map(([r]) => r.card!);
    cards.forEach((id, i) => store.updateOrder(id, (o) => (o.messageId = 100 + i)));
    const one = await say("don't buy tesla");
    expect(one.map((r) => r.replaces)).toEqual([cards[1], undefined]);
    expect(waiting(store)).toEqual(['buy PEPE 10', 'buy WBNB 5']);
    const rest = await say('no');
    expect(rest.map((r) => r.replaces)).toEqual([cards[0], cards[2], undefined]);
    expect(said(rest)).toContain('Cancelled');
    expect(waiting(store)).toEqual([]);
    expect(store.user(ME).practice!.cash).toBe(100);
  });

  it('says that nothing waits, or that it is too late', async () => {
    const { store, say, press, wait } = await talk({ lang: 'ko' });
    const none = await say('취소');
    expect(said(none)).toContain('기다리는 주문이 없습니다');
    expect(keys(none)).toEqual(['alerts', 'plans', 'menu']);
    // An order whose three minutes are over is not waiting any more.
    await say('페페 10달러 사줘');
    wait(4 * 60_000);
    expect(said(await say('취소'))).toContain('기다리는 주문이 없습니다');
    store.update(ME, (u) => (u.going = [{ id: 'step-1', at: START, state: 'going', since: START }]));
    expect(said(await say('취소'))).toContain('이미 나가서 멈출 수 없습니다');
    // Lists are shown for what stands in lists.
    expect(said(await say('비앤비 1000 알림 꺼줘'))).toBe(said(await press('alerts')));
    expect(said(await say('매일 비앤비 5달러 취소'))).toBe(said(await press('plans')));
  });
});

describe('the secret of an account, typed into the chat', () => {
  const words = seedToWords(newSeed());
  const key = `0x${'5e'.repeat(32)}`;

  it('is recognised in any form, answered first, and kept nowhere', async () => {
    const heard: string[] = [];
    const { store, say, press } = await talk({ understand: async (t) => (heard.push(t), null) });
    await press('buy:c:PEPE');
    const kept = () => JSON.stringify((store as unknown as { data: unknown }).data);
    const before = kept();
    const list = words.split(' ');
    const forms = [words, words.toUpperCase(), list.map((w, i) => `${i + 1}. ${w}`).join('\n'), `my words: ${words}`, list.slice(0, 12).join(', '), key, key.slice(2), `key ${key}`];
    for (const text of forms) {
      const [reply] = await say(text);
      expect(reply.text, text.slice(0, 20)).toContain('I deleted your message');
      expect(reply.wipe, text.slice(0, 20)).toContain('Please delete your message now');
    }
    expect(heard).toEqual([]);
    // Not one letter of it, and nothing else either: what is kept is the same as before.
    expect(kept()).toBe(before);
  });

  it('is recognised before somebody has an account too', async () => {
    const { say } = await talk({ practice: false, lang: 'ko' });
    expect(said(await say(words))).toContain('보내신 글을 지웠습니다');
  });

  it('is not seen in an order, an address, a link or a chat', async () => {
    const { say } = await talk();
    for (const text of ['buy 10 usdt of pepe', '0x25d887ce7a35172c62febfd67a1856f20faebb00', `https://bscscan.com/tx/${key}`, 'can you please tell me what the best coin to buy is right now because I have no idea']) {
      expect((await say(text))[0].wipe, text).toBeUndefined();
    }
  });
});

describe('the optional helper', () => {
  const helped = (read: (text: string) => Intent | null = () => ({ kind: 'buy', token: PEPE, spend: '30' })) => {
    const heard: string[] = [];
    return { heard, understand: async (t: string) => (heard.push(t), read(t)) };
  };

  it('is asked only about what the bot cannot read, and what it reads is shown first', async () => {
    const { heard, understand } = helped();
    const { store, say, press } = await talk({ understand });
    for (const text of ['balance', 'buy 10 pepe', 'cancel', "don't buy pepe", 'buy 5 pepe and 10 tesla', 'buy 2,5 pepe', 'buy bnb at 800', 'buy 5000 won of pepe']) await say(text);
    expect(heard).toEqual([]);
    const asked = await say('grab thirty smackers of the frog');
    expect(heard).toEqual(['grab thirty smackers of the frog']);
    expect(said(asked)).toContain('Buy Pepe (PEPE) for 30 USDT');
    expect(said(asked)).toContain('Claude read it for me');
    expect(waiting(store)).toEqual([]);
    await press(keys(asked)[0]);
    expect(waiting(store)).toEqual(['buy PEPE 30']);
    expect(said(await say('help'))).toContain('goes to Claude');
  });

  it('is asked so many times a day and no more, by one person and by all together', async () => {
    const { heard, understand } = helped(() => null);
    const { engine, say, wait } = await talk({ understand });
    for (let i = 0; i < 40; i++) await say(`hmm ${'z'.repeat(i + 1)}`);
    expect(heard).toHaveLength(15);
    wait(86_400_000);
    for (let user = 2; user < 60; user++) {
      engine.see(user, 'en');
      await engine.onStart(user, 'practice');
      for (let i = 0; i < 15; i++) await engine.onText(user, `hmm ${'z'.repeat(i + 1)}`);
    }
    expect(heard).toHaveLength(515);
  });

  it('is not mentioned where nobody has switched it on, and never needed', async () => {
    const { say } = await talk();
    expect(said(await say('help'))).not.toContain('Claude');
    const failing = await talk({ understand: async () => { throw new Error('down'); } });
    expect(said(await failing.say('grab thirty smackers of the frog'))).toContain('is not on AnomaPay’s list');
  });
});

describe('small talk', () => {
  it('is answered shortly, and practice can be left by saying so', async () => {
    const { say } = await talk();
    expect(said(await say('thank you'))).toBe('You are welcome.');
    const { store, say: tell } = await talk({ mode: 'live', miniAppUrl: 'https://example.test/' });
    expect(store.user(ME).practising).toBe(true);
    await tell('stop practice');
    expect(store.user(ME).practising).toBe(false);
  });
});

describe('every button made from a typed sentence', () => {
  it('stays within Telegram’s 64 bytes, for every coin and the longest amount', async () => {
    const { say } = await talk({ mode: 'live', miniAppUrl: 'https://example.test/' });
    const amount = '1234567.12345678';
    for (const { symbol } of tradableTokens(chain).filter((t) => t.symbol !== 'USDT')) {
      for (const text of [`buy ${symbol} for ${amount} usdt pronto`, `buy ${symbol} for ${amount} usdt every month on the 28th at 23:59 pronto`, `alert ${symbol} above ${amount}`, `buy ${symbol} every month on the 28th at 23:59`, `alert ${symbol}`]) {
        for (const data of keys(await say(text))) expect(Buffer.byteLength(data), `${text} → ${data}`).toBeLessThanOrEqual(64);
      }
    }
    for (const text of [`buy for ${amount} usdt`, `buy for ${amount} usdt every month on the 28th at 23:59`]) for (const data of keys(await say(text))) expect(Buffer.byteLength(data), data).toBeLessThanOrEqual(64);
  });
});
