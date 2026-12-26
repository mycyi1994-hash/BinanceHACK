// Typed sentences in the chat, from the words to what the bot does: what it asks back, what it
// remembers of its own question, and what it never takes for an order.
import { createHash } from 'node:crypto';
import { describe, expect, it, vi } from 'vitest';
import { planButton, timeOf } from '../src/bot/choosing.js';
import { Engine, type EngineOptions, type Reply } from '../src/bot/engine.js';
import { ORDER_LIFETIME_MS } from '../src/bot/records.js';
import { Sealer, Store } from '../src/bot/store.js';
import { WORDS } from '../src/bot/texts.js';
import { seedToWords } from '../src/core/backup.js';
import { SNAPSHOT, chainOf, findToken, tradableTokens } from '../src/core/config.js';
import type { Intent } from '../src/core/orders.js';
import { MADE_UP_PRICES, MadeUpPrices } from '../src/core/prices.js';
import type { PlanTime } from '../src/core/schedule.js';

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
  const prices = new MadeUpPrices();
  const engine = new Engine({ store, sealer: new Sealer(), chain, prices, mode: 'practice', now: () => now, ...rest });
  engine.see(ME, lang);
  if (practice) await engine.onStart(ME, 'practice');
  const say = (text: string, message?: number) => engine.onText(ME, text, message);
  const press = (data: string) => engine.onButton(ME, data);
  /** Buys with pretend money, through to the end. */
  const buy = async (text: string) => {
    const [card] = await say(text);
    await press(`ok:${card.card}`);
  };
  return { store, prices, engine, say, press, buy, wait: (ms: number) => (now += ms) };
}

describe('a practice order that is approved', () => {
  it('is not made when the limits or the money no longer allow it, and says so', async () => {
    for (const change of ['limit', 'money']) {
      const { store, engine, say } = await talk();
      const [card] = await say('buy 10 pepe');
      store.update(ME, (u) => (change === 'limit' ? (u.rules.maxPerTrade = 5) : (u.practice!.cash = 2)));
      const { ok, reply } = await engine.approvePractice(ME, card.card!);
      expect([ok, store.order(card.card!)?.status]).toEqual([false, 'cancelled']);
      expect(reply.text).toContain('changed after I showed this order');
    }
  });

  it('never hides a fault of our own behind that', async () => {
    const { store, engine, say } = await talk();
    const [card] = await say('buy 10 pepe');
    const broken = vi.spyOn(WORDS.en, 'receipt').mockImplementation(() => {
      throw new TypeError('a fault');
    });
    await expect(engine.approvePractice(ME, card.card!)).rejects.toThrow('a fault');
    broken.mockRestore();
    // The trade was made, and the order does not say otherwise.
    expect([store.order(card.card!)?.status, store.user(ME).practice!.cash < 90]).toEqual(['filled', true]);
  });

  it('is only told as "too little money" when that is the reason', async () => {
    const { store, engine } = await talk();
    // Two cents are there, and the fee alone is more.
    store.update(ME, (u) => (u.practice!.cash = 0.02));
    expect(await engine.practiceTrade(ME, 'buy', 'PEPE', 0.02)).toEqual({ error: 'not-enough' });
    expect(await engine.practiceSend(ME, 'USDT', 0.02, true)).toEqual({ error: 'not-enough' });
    store.update(ME, (u) => Object.assign(u.practice!, { cash: 100, positions: null }));
    await expect(engine.practiceTrade(ME, 'buy', 'PEPE', 10)).rejects.toThrow(TypeError);
  });
});

describe('a sentence the bot is not sure about', () => {
  it('is read back, and becomes an order only after a yes', async () => {
    const { store, say, press } = await talk();
    const asked = await say('buy 10 pepe pronto');
    expect(said(asked)).toContain('Did I read that right?');
    expect(said(asked)).toContain('Buy Pepe (PEPE) for 10 USDT');
    expect(said(asked)).toContain('Words I do not know: “pronto”');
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
    const { store, say, press, wait } = await talk({ mode: 'live', appUrl: 'https://example.test/' });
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

  it('and a button can carry any such time: every day, every week, every month', () => {
    const at = { hour: 9, minute: 5 };
    const times: PlanTime[] = [
      { every: 'day', ...at },
      ...[0, 3, 6].map((weekday): PlanTime => ({ every: 'week', weekday, ...at })),
      ...[1, 15, 28].map((monthday): PlanTime => ({ every: 'month', monthday, ...at })),
    ];
    const codeOf = (time?: PlanTime) => planButton('PEPE', 10, time, 'p').split(':')[4];
    expect(times.map(codeOf)).toEqual(['d-0905', 'w0-0905', 'w3-0905', 'w6-0905', 'm1-0905', 'm15-0905', 'm28-0905']);
    expect(times.map((time) => timeOf(codeOf(time)))).toEqual(times);
    // No button of the bot says any of these.
    for (const code of [undefined, codeOf(), 'd', 'd-9', 'd0-0900', 'w-0900', 'w7-0900', 'm0-0900', 'm29-0900', 'd-2400', 'd-0960']) expect(timeOf(code), code).toBeUndefined();
  });

  it('stops at ten of them, and at twenty alerts, and says which number it was', async () => {
    const { store, say } = await talk();
    for (let hour = 1; hour <= 10; hour++) await say(`buy 5 pepe every day at ${hour}:00`);
    expect(said(await say('buy 5 pepe every day at 11:00'))).toContain('up to 10 scheduled buys');
    for (let i = 0; i < 20; i++) await say(`alert bnb ${1000 + i}`);
    expect(said(await say('alert bnb 1100'))).toContain('up to 20');
    expect([store.user(ME).plans!.length, store.user(ME).alerts!.length]).toEqual([10, 20]);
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
  it('a buy "at" a price or "when" something happens: the bot keeps it, and says that it will only ask', async () => {
    const { store, say } = await talk();
    const px = MADE_UP_PRICES.WBNB;
    for (const [text, asks] of [[`buy bnb at ${Math.round(px * 0.9)}`, 'Buy?'], [`sell half my bnb when it is above ${Math.round(px * 1.2)}`, 'Sell half of it?'], ['buy $10 pepe if it drops 10%', 'Buy for 10 USDT?']]) {
      expect(said(await say(text)), text).toMatch(/^(🔶 BNB|🐸 PEPE) (above|below) [\d.,]+ USDT\n\nNow [\d.,]+ USDT\. It has to (rise|fall) another \d+%\.\n\nWhen the price is there, I will ask you: <b>.*<\/b>\nNothing is traded until you approve\.$/);
      expect(said(await say(text)), text).toContain(`<b>${asks}</b>`);
    }
    // Said twice, each of them is there once.
    expect(store.user(ME).alerts).toHaveLength(3);
    expect(said(await say('alerts'))).toMatch(/🔶 BNB below [\d.]+ USDT → buy 🧪\n🔶 BNB above [\d,.]+ USDT → sell half of it 🧪\n🐸 PEPE below [\d.]+ USDT → buy for 10 USDT 🧪/);
    expect(waiting(store)).toEqual([]);
  });

  it('what was to be done at a price is asked when the price is there, one press before the yes', async () => {
    const { store, prices, engine, say, press, buy } = await talk();
    await buy('buy 20 pepe');
    const px = MADE_UP_PRICES.PEPE;
    await say('buy $10 pepe if it falls 20%');
    await say('sell half my pepe if it rises 30%');
    const news = async () => (await engine.tick()).filter((x) => x.about.startsWith('alert'));
    prices.set('PEPE', px * 0.79);
    const [low, ...none] = await news();
    expect(none).toEqual([]);
    // What the bot says by itself covers what somebody wants to buy.
    expect(low.reply.text).toMatch(/^🧪 <i>Practice<\/i>\n\n🔔 <b>PEPE reached [\d.]+ USDT<\/b>\n\nNow [\d.]+ USDT, −21% since you asked\.\n\n<tg-spoiler>Buy for 10 USDT\?<\/tg-spoiler> Nothing is bought until you approve\.$/);
    expect(low.reply.buttons).toEqual([[{ text: 'Buy now', data: 'buy:a:PEPE:10:p', style: 'success' }], [{ text: 'Not now', data: 'drop' }]]);
    low.told();
    expect(await news()).toEqual([]);
    expect(waiting(store)).toEqual([]);
    await press(low.reply.buttons![0][0].data!);
    expect(waiting(store)).toEqual(['buy PEPE 10']);
    prices.set('PEPE', px * 1.31);
    const [high] = await news();
    expect(high.reply.text).toContain('<tg-spoiler>Sell half of it?</tg-spoiler> Nothing is sold until you approve.');
    expect(high.reply.buttons![0]).toEqual([{ text: 'Sell', data: 'sell:f:PEPE:50:p', style: 'success' }]);
    high.told();
    // How much of it was left open, so that is asked now.
    await say('sell my pepe if it rises 10%');
    prices.set('PEPE', px * 1.5);
    const [open] = await news();
    expect(open.reply.buttons![0].map(({ text, data }) => [text, data])).toEqual([['Sell all', 'sell:f:PEPE:100:p'], ['Sell half', 'sell:f:PEPE:50:p']]);
  });

  it('a price to buy at that is there already is offered now, and one that is far away is asked about, with what was to be done', async () => {
    const { store, say, press } = await talk();
    const px = MADE_UP_PRICES.WBNB;
    const [there] = await say(`buy $10 bnb at ${Math.round(px * 1.2)}`);
    expect([there.text, there.buttons![0]]).toEqual([expect.stringContaining('is already there'), [{ text: 'Buy now', data: 'buy:a:WBNB:10:p', style: 'success' }]]);
    // "When it is at" waits for it, whichever way.
    expect(said(await say(`when bnb is at ${Math.round(px * 1.2)} buy $10`))).toContain('It has to rise another 20%');
    const [far] = await say('buy $10 bnb at 3');
    expect(far.text).toContain('far away from the price now');
    await press(far.buttons![0][0].data!);
    expect(store.user(ME).alerts!.at(-1)).toMatchObject({ symbol: 'WBNB', when: 'below', price: 3, then: { side: 'buy', amount: 10 }, practice: true });
    // Whoever sells at a price takes a higher one as well.
    expect(said(await say(`sell half my bnb at ${Math.round(px * 1.3)}`))).toContain('BNB above');
    expect(said(await say(`sell half my bnb at ${Math.round(px * 0.7)}`))).toContain('is already there');
    store.update(ME, (u) => (u.alerts = u.alerts!.slice(0, 2)));
    // More than a buy may spend is said now, and not only when it is too late to change that.
    expect(said(await say(`buy $500 bnb at ${Math.round(px * 0.8)}`))).toContain('Your limit is 100 USDT per buy, and this one is 500 USDT.');
    expect(store.user(ME).alerts).toHaveLength(2);
  });

  it('"stop loss at 20%" counts from what was paid, as the profit and loss does, and says so; "if it falls 20%" counts from now', async () => {
    const { store, prices, say, press } = await talk();
    await press(keys(await say('buy 10 pepe'))[0]);
    const [held] = store.user(ME).practice!.positions;
    const paid = held.cost / held.amount;
    prices.set('PEPE', paid * 1.25);
    expect(said(await say('pepe stop loss 20%'))).toMatch(/It has to fall another 36%\. That is 20% below what you paid\.\n\n/);
    expect(store.user(ME).alerts!.at(-1)!.price / paid).toBeCloseTo(0.8, 9);
    expect(said(await say('take profit on pepe at 50%'))).toMatch(/It has to rise another 20%\. That is 50% above what you paid\./);
    const now = said(await say('sell all my pepe if it falls 10%'));
    expect(now).toContain('It has to fall another 10%.');
    expect(now).not.toContain('what you paid');
    // Past that line already, it is offered at once. And of what somebody does not have, nobody can say what it has cost.
    expect(said(await say('take profit on pepe at 20%'))).toContain('is already there');
    const other = said(await say('tesla stop loss 20%'));
    expect(other).toContain('It has to fall another 20%.');
    expect(other).not.toContain('what you paid');
    // Nor of coins that somebody has sent.
    store.update(ME, (u) => (u.practice!.positions[0].cost = 0));
    expect(said(await say('pepe stop loss 40%'))).toMatch(/It has to fall another 40%\.(?! That is)/);
  });

  it('the same line named once more with something else to do there is still one, and it is the last word that counts', async () => {
    const { store, say, press } = await talk();
    await press(keys(await say('buy 10 pepe'))[0]);
    await say('sell half my pepe if it rises 20%');
    await say('sell all my pepe if it rises 20%');
    expect(store.user(ME).alerts!.map(({ symbol, when, then }) => [symbol, when, then])).toEqual([['PEPE', 'above', { side: 'sell', share: 100 }]]);
    // Asked to be told only, it does not forget what was to be done.
    await say('tell me when pepe rises 20%');
    expect(store.user(ME).alerts!.map(({ then }) => then?.share)).toEqual([100]);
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
    expect(said(await say('buy 5000 won of pepe'))).toContain('All amounts are in USDT');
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
    const near = MADE_UP_PRICES.LINK;
    await say(`tell me when link goes up ${Math.ceil(near * 1.5)} dollars`);
    const [bnb, link, to, up] = store.user(ME).alerts!;
    expect(bnb.price).toBeCloseTo(MADE_UP_PRICES.WBNB + 10, 6);
    expect(link.price).toBeCloseTo(near - 5, 6);
    expect(to.price).toBe(5);
    expect(up.price).toBe(Math.ceil(near * 1.5));
  });

  it('is set once when it is asked for twice, although the price has moved a little, and twice for two different distances', async () => {
    const { store, say, prices } = await talk();
    const set = () => store.user(ME).alerts!.map((a) => Number((a.price - a.from).toFixed(6)));
    await say('tell me when bnb goes up 10 dollars');
    prices.set('WBNB', MADE_UP_PRICES.WBNB * 1.001);
    await say('tell me when bnb goes up 10 dollars');
    expect(set()).toEqual([10]);
    await say('tell me when bnb goes up 12 dollars');
    expect(set()).toEqual([10, 12]);
    // From elsewhere it is another wish.
    prices.set('WBNB', MADE_UP_PRICES.WBNB * 1.008);
    await say('tell me when bnb goes up 10 dollars');
    expect(set()).toEqual([10, 12, 10]);
    await say('tell me when pepe goes up 10%');
    prices.set('PEPE', MADE_UP_PRICES.PEPE * 1.003);
    await say('tell me when pepe goes up 10%');
    await say('tell me when pepe goes up 10.3%');
    expect(store.user(ME).alerts!.slice(3).map((a) => (a.price / a.from - 1).toFixed(4))).toEqual(['0.1000', '0.1030']);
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
    // An order whose time is over is not waiting any more.
    await say('페페 10달러 사줘');
    wait(ORDER_LIFETIME_MS + 1);
    expect(said(await say('취소'))).toContain('기다리는 주문이 없습니다');
    store.update(ME, (u) => (u.going = [{ id: 'step-1', at: START, state: 'going', since: START }]));
    expect(said(await say('취소'))).toContain('이미 나가서 멈출 수 없습니다');
    // Lists are shown for what stands in lists.
    expect(said(await say('비앤비 1000 알림 꺼줘'))).toBe(said(await press('alerts')));
    expect(said(await say('매일 비앤비 5달러 취소'))).toBe(said(await press('plans')));
  });
});

describe('the secret of an account, typed into the chat', () => {
  /** Always the same: what the bot makes of a few words side by side depends on the words. */
  const wordsOf = (no: number) => seedToWords(new Uint8Array(createHash('sha256').update(String(no)).digest())).split(' ');
  const list = wordsOf(0);
  const words = list.join(' ');
  const key = `0x${'5e'.repeat(32)}`;
  /** A bot whose helper is switched on, and may be asked. */
  const watched = async () => {
    const heard: string[] = [];
    const bot = await talk({ understand: async (t) => (heard.push(t), null) });
    await bot.press('claude:on');
    return { ...bot, heard };
  };
  const numbered = (sign: string, between = ' ') => list.map((w, i) => sign.replace('#', String(i + 1)) + w).join(between);

  it('is recognised in any form, answered first, and kept nowhere', async () => {
    const { store, heard, say, press } = await watched();
    await press('buy:c:PEPE');
    const kept = () => JSON.stringify((store as unknown as { data: unknown }).data);
    const before = kept();
    const between = [' ', '\n', '\t', ', ', ',', ' / ', '/', ' | ', '|', '_', '=', ' → ', '-', ' - ', '、', ';', ' \u200b', '\u00a0', '+', '&', ' · '].map((sign) => list.join(sign));
    const forms = [
      ...between, words.toUpperCase(), words.replace(/[a-z]/g, (x) => String.fromCodePoint(x.codePointAt(0)! + 0xfee0)),
      numbered('#. ', '\n'), numbered('#. '), numbered('#.', ''), numbered('#/ '), numbered('(#) '), numbered('#', ''), numbered('• ', '\n'), numbered('* ', '\n'), numbered('[#] ', '\n'),
      JSON.stringify(list), list.map((w) => `"${w}"`).join(' '), list.map((w) => `'${w}'`).join(','), list.map((w) => `“${w}”`).join(' '), list.map((w) => `<li>${w}</li>`).join(''),
      numbered('no. #: '), numbered('#번 '), numbered('단어#: ', '\n'),
      `my words: ${words}`, `/restore ${words}`, `내 단어 ${words}`, `1-12: ${list.slice(0, 12).join(' ')}`, `the first eight are ${list.slice(0, 8).join(' ')}, ok?`, [...list.slice(0, 5), 'abandn', ...list.slice(6, 11), 'abuot'].join(' '),
      key, key.slice(2), `key ${key}`, `${key.slice(2).replace(/(.{4})/g, '$1 ')}`, `my key is 0x${key.slice(2).replace(/(.{8})/g, '$1\n')}`,
    ];
    for (const text of forms) {
      const [reply] = await say(text);
      expect(reply.text, text.slice(0, 40)).toContain('I deleted your message<');
      expect(reply.wipe, text.slice(0, 40)).toContain('Please delete your message now<');
    }
    expect(heard).toEqual([]);
    // Not one letter of it, and nothing else either: what is kept is the same as before.
    expect(kept()).toBe(before);
  });

  it('is recognised before somebody has an account too', async () => {
    const { say } = await talk({ practice: false, lang: 'ko' });
    expect(said(await say(words))).toContain('보내신 글을 지웠습니다');
    // In pieces as well, although whoever has no account is shown the way to one for anything else.
    expect(said(await say(list.slice(0, 5).join(' ')))).toContain('혹시 계좌의 비밀 단어였다면');
    expect((await say(list.slice(5, 10).join(' ')))[0].wipe).toBeTruthy();
    expect(said(await say('뭐라고'))).toContain('아직 계좌가 없습니다');
  });

  it('is not seen in an order, an address, a link or a chat', async () => {
    const { say } = await talk();
    const plain = [
      'buy 10 usdt of pepe', '0x25d887ce7a35172c62febfd67a1856f20faebb00', `https://bscscan.com/tx/${key}`, 'can you please tell me what the best coin to buy is right now because I have no idea',
      'what can you tell me about this coin right now', 'You can have any picture you like, but not that one', 'sell all my pepe and all my bnb and everything else that is there',
    ];
    for (const text of plain) expect((await say(text))[0].wipe, text).toBeUndefined();
  });

  it('is recognised in pieces, and all of them are taken out', async () => {
    const { heard, say } = await watched();
    const six = [0, 6, 12, 18].map((i) => list.slice(i, i + 6).join(' '));
    // Six words may be a sentence. They go nowhere, and the person hears what to do if they were not.
    const [first] = await say(six[0], 501);
    expect(first.wipe).toBeUndefined();
    expect(first.text).toContain('If these were secret words of an account, delete your message now');
    const [second] = await say(six[1], 502);
    expect(second).toMatchObject({ text: expect.stringContaining('I deleted your messages<'), wipe: expect.stringContaining('Please delete your messages now<'), wipeAlso: [501] });
    // Whoever goes on is stopped each time. What is gone already is not taken out again.
    expect((await say(six[2], 503))[0]).toMatchObject({ text: expect.stringContaining('I deleted your message<'), wipeAlso: [] });
    expect(heard).toEqual([]);
  });

  it('is recognised in pieces whatever the words are, also where the bot takes some of them for a request', async () => {
    const { heard, say } = await watched();
    const late: string[] = [];
    let understood = 0;
    for (let no = 1; no <= 400; no++) {
      const all = wordsOf(no);
      await say('buy 10 pepe');
      const pieces = [0, 6, 12, 18].map((i) => all.slice(i, i + 6).join(' '));
      const seen = new Set<number>();
      const missed: number[] = [];
      for (const [i, piece] of pieces.entries()) {
        const [reply] = await say(piece, i);
        if (reply.wipe) for (const n of [i, ...reply.wipeAlso!]) seen.add(n);
        else if (!reply.text.includes('If these were secret words')) missed.push(i);
      }
      understood += missed.length;
      // At most one of the four stays in the chat: a last one that the bot took for a request.
      if (seen.size < 3) late.push(all.join(' '));
    }
    expect(late).toEqual([]);
    expect(understood).toBeGreaterThan(20);
    expect(heard).toEqual([]);
  });

  it('is recognised word by word, with a word the bot knows among them, but not in what people say to it', async () => {
    const { heard, say, press, wait } = await watched();
    const some = ['abandon', 'ability', 'abstract', 'absurd', 'abuse', 'acid', 'acoustic', 'acquire', 'across', 'actress'];
    for (const [i, word] of some.slice(0, 6).entries()) expect((await say(word, i))[0].wipe, word).toBeUndefined();
    // "help" is one of the 2,048 words as well. It gets its answer, and the row goes on; a number does no harm either.
    expect(said(await say('help', 77))).toContain('What you can type');
    await say('7', 78);
    for (const [i, word] of some.slice(6, 9).entries()) expect((await say(word, 6 + i))[0].wipe, word).toBeUndefined();
    expect((await say(some[9], 9))[0]).toMatchObject({ wipe: expect.any(String), wipeAlso: [0, 1, 2, 3, 4, 5, 77, 6, 7, 8] });
    expect(heard).toEqual([]);
    // Any other word in between ends the row, and so do ten minutes.
    const nine = some.slice(0, 9).join(' ').split(' ');
    const row = async () => {
      for (const word of nine) expect((await say(word))[0].wipe, word).toBeUndefined();
    };
    await say('buy 10 pepe');
    await row();
    await say('that was my list');
    await row();
    wait(10 * 60_000 + 1);
    await row();
    // So does being forgotten: it is somebody new who types the tenth.
    await press('forget:yes');
    await press('practice:on');
    expect((await say(some[9]))[0].wipe).toBeUndefined();
  });

  it('is not suspected in a greeting or in an ordinary sentence', async () => {
    const { say } = await talk();
    for (const text of ['is this thing on', 'such a lovely day today', 'you are a funny one']) expect(said(await say(text)), text).toMatch(/I did not understand that\.\n\nTry/);
    expect(said(await say('good morning'))).toContain('What would you like to do?');
    expect(said(await say('what about this one'))).toContain('If these were secret words');
  });

  it('is shown to no helper either when a slip of the pen is among a few words', async () => {
    const { heard, say } = await watched();
    for (const text of ['abandon ability abel about above absent', 'and abandon ability able about above', 'abandon', 'abandon ability', 'zebra zone', words.replace(/ /g, '')]) await say(text);
    expect(heard).toEqual([]);
    await say('put half of my cash into the frog');
    expect(heard).toEqual(['put half of my cash into the frog']);
  });
});

describe('the optional helper', () => {
  const helped = (read: (text: string) => Intent | null = () => ({ kind: 'buy', token: PEPE, spend: '30' })) => {
    const heard: string[] = [];
    return { heard, understand: async (t: string) => (heard.push(t), read(t)) };
  };

  const FROG = 'grab thirty smackers of the frog';

  it('hears nothing before the person has said yes, and then the sentence that was waiting', async () => {
    const { heard, understand } = helped();
    const { store, say, press } = await talk({ understand });
    const question = await say(FROG);
    // The bot's own answer comes first, and its buttons stay.
    expect(said(question)).toMatch(/is not on AnomaPay’s list[\s\S]*May I ask Claude, an AI made by Anthropic/);
    expect(keys(question)).toEqual(['claude:now', 'claude:off', 'tokens']);
    expect(heard).toEqual([]);
    const asked = await press('claude:now');
    expect(heard).toEqual([FROG]);
    expect(asked[0].edit).toBe(true);
    expect(said(asked)).toContain('Buy Pepe (PEPE) for 30 USDT');
    expect(said(asked)).toContain('Claude read it for me');
    expect(waiting(store)).toEqual([]);
    await press(keys(asked)[0]);
    expect(waiting(store)).toEqual(['buy PEPE 30']);
    // Asked once: from now on it goes there at once.
    await say(FROG);
    expect(heard).toEqual([FROG, FROG]);
  });

  it('never hears anything after a no, until the person switches it on under Help', async () => {
    const { heard, understand } = helped();
    const { store, say, press } = await talk({ understand, lang: 'ko' });
    expect(said(await say('개구리 삼십 불어치 담자'))).toContain('Claude에게 물어봐도 될까요?');
    expect(said(await press('claude:off'))).toContain('Claude에게 보내지 않습니다');
    const plain = await say('개구리 삼십 불어치 담자');
    expect(said(plain)).not.toContain('Claude');
    expect(heard).toEqual([]);
    const help = await say('도움말');
    expect(said(help)).toContain('허락하시면');
    expect(keys(help)).toEqual(['ask', 'claude:on', 'menu']);
    expect(said(await press('claude:on'))).toBe('이제 못 읽는 문장은 Claude에게 물어보겠습니다.');
    await say('개구리 삼십 불어치 담자');
    expect(heard).toHaveLength(1);
    expect(keys(await say('도움말'))).toEqual(['ask', 'claude:off', 'menu']);
    // It is part of what is kept about a person, so it goes with them.
    expect(store.user(ME).askClaude).toBe(true);
    await press('forget:yes');
    expect(store.user(ME).askClaude).toBeUndefined();
  });

  it('is not given a sentence that waited too long, or whose writer has left', async () => {
    const { heard, understand } = helped();
    const { say, press, wait } = await talk({ understand });
    await say(FROG);
    wait(10 * 60_000 + 1);
    expect(said(await press('claude:now'))).toBe('From now on I ask Claude when I cannot read a sentence. Please type yours again.');
    /** Somebody who starts anew and has not been asked yet. */
    const anew = async () => {
      await press('forget:yes');
      await press('practice:on');
    };
    await anew();
    await say(FROG);
    await anew();
    await press('claude:now');
    // Switching it on under Help does not send what was asked about before.
    await anew();
    await say(FROG);
    await press('claude:on');
    expect(heard).toEqual([]);
  });

  it('is asked only about what the bot cannot read, and every answer it had a part in says so', async () => {
    let meant: Intent | null = null;
    const { heard, understand } = helped(() => meant);
    const { say, press } = await talk({ understand });
    await press('claude:on');
    for (const text of ['balance', 'buy 10 pepe', 'cancel', "don't buy pepe", 'buy 5 pepe and 10 tesla', 'buy 2,5 pepe', 'buy bnb at 800', 'buy 5000 won of pepe']) await say(text);
    expect(heard).toEqual([]);
    expect(said(await say(FROG))).toMatch(/is not on AnomaPay’s list[\s\S]*I asked Claude as well\. That did not help/);
    meant = { kind: 'balance' };
    expect(said(await say('how much did my frogs make me lose'))).toMatch(/💰[\s\S]*Claude read it for me/);
    expect(heard).toHaveLength(2);
    expect(said(await say('help'))).toContain('A sentence I cannot read goes to Claude');
  });

  it('is not shown anything long or copied, and that costs nobody one of their questions', async () => {
    const { heard, understand } = helped(() => null);
    const { say, press } = await talk({ understand });
    await press('claude:on');
    const kept = [`what is this ${'bla '.repeat(80)}`, `look at 0x${'ab'.repeat(20)} for me`, `open https://example.com/${'a'.repeat(30)} now`, `my old key ${'5Kb8kLf9'.repeat(6)} please`];
    for (let i = 0; i < 5; i++) for (const text of kept) expect(said(await say(text)), text.slice(0, 30)).not.toContain('Claude');
    expect(heard).toEqual([]);
    for (let i = 0; i < 15; i++) await say(`hmm ${'z'.repeat(i + 1)}`);
    expect(heard).toHaveLength(15);
  });

  it('is asked so many times a day and no more, by one person and by all together', async () => {
    const { heard, understand } = helped(() => null);
    const { engine, say, press, wait } = await talk({ understand });
    await press('claude:on');
    for (let i = 0; i < 20; i++) await say(`hmm ${'z'.repeat(i + 1)}`);
    expect(heard).toHaveLength(15);
    wait(86_400_000);
    for (let user = 2; user < 60; user++) {
      engine.see(user, 'en');
      await engine.onStart(user, 'practice');
      await engine.onButton(user, 'claude:on');
      for (let i = 0; i < 15; i++) await engine.onText(user, `hmm ${'z'.repeat(i + 1)}`);
    }
    expect(heard).toHaveLength(515);
  });

  it('is not mentioned where nobody has switched it on, and never needed', async () => {
    const { store, say, press } = await talk();
    expect(said(await say('help'))).not.toContain('Claude');
    expect(said(await say(FROG))).not.toContain('Claude');
    expect(said(await press('claude:now'))).toContain('no longer works');
    expect(store.user(ME).askClaude).toBeUndefined();
    const failing = await talk({ understand: async () => { throw new Error('down'); } });
    await failing.press('claude:on');
    expect(said(await failing.say(FROG))).toMatch(/is not on AnomaPay’s list[\s\S]*That did not help/);
  });

  it('is not needed for an answer either when somebody says yes to it and has used up their questions for today', async () => {
    const { heard, understand } = helped(() => null);
    const { say, press } = await talk({ understand });
    await press('claude:on');
    for (let i = 0; i < 15; i++) await say(`hmm ${'z'.repeat(i + 1)}`);
    expect(heard).toHaveLength(15);
    // Everything is forgotten but how often they have asked. So they are asked for their yes once more.
    await press('forget:yes');
    await press('practice:on');
    expect(said(await say(FROG))).toContain('May I ask Claude');
    const answer = await press('claude:now');
    expect([heard.length, said(answer)]).toEqual([15, expect.stringContaining('is not on AnomaPay’s list')]);
  });
});

describe('a bot without a phone app', () => {
  it('has no button in its menu that leads to one', async () => {
    const { say } = await talk();
    const [menu] = await say('menu');
    expect(said([menu])).toContain('Practice');
    expect(menu.buttons!.flat().filter((b) => !b.data)).toEqual([]);
  });
});

describe('the ten minutes of an order', () => {
  it('last to their very end, and not one moment longer', async () => {
    const { say, press, wait } = await talk();
    const approvedAfter = async (ms: number) => {
      const card = await say('buy 10 pepe');
      wait(ms);
      return said(await press(keys(card)[0]));
    };
    expect(await approvedAfter(ORDER_LIFETIME_MS)).toContain('Your purchase is done');
    expect(await approvedAfter(ORDER_LIFETIME_MS + 1)).toContain('The 10 minutes are over');
  });
});

describe('small talk', () => {
  it('is answered shortly, and practice can be left by saying so', async () => {
    const { say } = await talk();
    expect(said(await say('thank you'))).toBe('You are welcome.');
    const { store, say: tell } = await talk({ mode: 'live', appUrl: 'https://example.test/' });
    expect(store.user(ME).practising).toBe(true);
    await tell('stop practice');
    expect(store.user(ME).practising).toBe(false);
  });
});

describe('every button made from a typed sentence', () => {
  it('stays within Telegram’s 64 bytes, for every coin and the longest amount', async () => {
    const { say } = await talk({ mode: 'live', appUrl: 'https://example.test/' });
    const amount = '1234567.12345678';
    for (const { symbol } of tradableTokens(chain).filter((t) => t.symbol !== 'USDT')) {
      for (const text of [`buy ${symbol} for ${amount} usdt pronto`, `buy ${symbol} for ${amount} usdt every month on the 28th at 23:59 pronto`, `alert ${symbol} above ${amount}`, `buy ${symbol} every month on the 28th at 23:59`, `alert ${symbol}`]) {
        for (const data of keys(await say(text))) expect(Buffer.byteLength(data), `${text} → ${data}`).toBeLessThanOrEqual(64);
      }
    }
    for (const text of [`buy for ${amount} usdt`, `buy for ${amount} usdt every month on the 28th at 23:59`]) for (const data of keys(await say(text))) expect(Buffer.byteLength(data), data).toBeLessThanOrEqual(64);
  });
});
