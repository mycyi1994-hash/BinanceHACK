// What the bot says by itself may pop up on a locked phone, in front of others. Which coin it is
// about and how much of it stands under a cover there, until the person taps it or says that they
// want to read it at once. What somebody has just asked for is never covered.
import { beforeAll, describe, expect, it } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import { Post } from '../src/bot/post.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Store } from '../src/bot/store.js';
import { WORDS } from '../src/bot/texts.js';
import { coinOf } from '../src/core/coins.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { isCovered, textOf } from '../src/core/html.js';
import { asksAt } from '../src/core/schedule.js';
import { type World, chatOf } from './played-chat.js';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
/** A coin that is on no list, by its contract. */
const NAMELESS = `0x${'5a'.repeat(20)}`;

/** What can be read without a tap. */
const bare = (html: string): string => textOf(html.replace(/<tg-spoiler>[^]*?<\/tg-spoiler>/g, '▒'));

beforeAll(() => initSdkNode());

/** Everything that the bot says about somebody's coins without having been asked. */
const EVENTS: Record<string, (w: World) => Promise<void>> = {
  'money at the deposit address': async ({ engine, post }) => (post.say(engine.onDepositWaiting(7, 123.45)), post.idle()),
  'money has come in': async ({ account, read }) => (account.receive('USDT', 123.45), read()),
  'a coin has come in': async ({ account, read }) => (account.receive('PEPE', 1_234_567), read()),
  'a coin without a price has come in': async ({ account, prices, read }) => (prices.set('FLOKI', undefined as never), account.receive('FLOKI', 98_765), read()),
  'a coin that is on no list has come in': async ({ account, read }) => (account.receive(NAMELESS, 5e-10), read()),
  'an order is on its way': async ({ order, phone, tell }) => tell(phone.send(await order('buy 30 pepe'))),
  'an order was filled, by the phone’s word': async ({ order, phone, tell, news }) => {
    const id = await order('buy 30 pepe');
    await tell(phone.send(id));
    news();
    await tell(phone.say(id, { state: 'done', hash: `0x${'ab'.repeat(32)}` }));
  },
  'a sale was filled, by the chain’s word': async ({ order, phone, account, read, wait }) => {
    account.receive('TSLAB', 1.25, 0);
    await read();
    const id = await order('sell all tesla');
    phone.take(id);
    wait(MINUTE);
    account.trade(...phone.trade(id));
    await read();
  },
  'nobody knows how an order ended': async ({ order, phone, tell }) => {
    for (const arrived of [true, false]) {
      const id = await order('buy 25 pepe');
      phone.take(id);
      await tell(phone.say(id, { state: 'unknown', arrived }));
    }
  },
  'an order failed, for a reason that names coins and amounts': async ({ order, phone, tell }) => {
    for (const reason of ['Not enough USDT: 30.05 are needed, 12 are there.', 'Pepe is not traded at the moment.', '1,000 more are needed.', 'The price has moved.']) {
      const id = await order('buy 25 pepe');
      phone.take(id);
      await tell(phone.say(id, { state: 'failed', reason }));
    }
  },
  'steps never showed up on the chain': async ({ engine, order, phone, read, wait, tell, news }) => {
    await tell(phone.send(await order('buy 25 pepe')));
    engine.onStep(7, { id: '1', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 45.5 }, open: true });
    engine.onStep(7, { id: '2', ago: 0, state: 'going', got: { symbol: 'USDT', amount: 20.5 } });
    news();
    wait(11 * MINUTE);
    await read();
  },
  'payments have gone out': async ({ engine, account, read, wait }) => {
    engine.onStep(7, { id: '1', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 45.5 }, leaves: 45.55, open: true });
    engine.onStep(7, { id: '2', ago: 0, state: 'going', paid: { symbol: 'USDT', amount: 77.7 }, leaves: 77.75, open: false });
    wait(MINUTE);
    account.pay('USDT', 45.5, 0.05);
    account.pay('USDT', 77.7, 0.05);
    wait(20_000);
    await read();
  },
  'trades were made elsewhere, and money left without a word': async ({ account, read, wait }) => {
    account.receive('TSLAB', 1.25, 0);
    account.receive('PEPE', 5_000_000, 0);
    await read();
    account.trade(['USDT', 45.5], ['FLOKI', 1_063_000], 0.05);
    account.trade(['TSLAB', 1.25], ['USDT', 512.5]);
    account.trade(['PEPE', 2_000_000], ['FLOKI', 123_456]);
    account.trade(['PEPE', 1_000_000], [NAMELESS, 5e-10]);
    account.pay('USDT', 77.7);
    wait(3 * MINUTE);
    await read();
  },
  'coins of the person have crossed their lines': async ({ account, prices, read, round, news }) => {
    account.trade(['USDT', 45.5], ['PEPE', 5_000_000]);
    account.trade(['USDT', 55.5], ['TSLAB', 0.125]);
    account.trade(['USDT', 5.5], ['FLOKI', 1000]);
    await read();
    news();
    prices.set('PEPE', 0.000001);
    prices.set('TSLAB', 99_999);
    prices.set('FLOKI', 0.000001);
    await round();
  },
  'a scheduled buy is due, with a price, without one, of a coin that is not traded, and too late': async ({ chain, engine, prices, store, round, wait, at }) => {
    for (const coin of ['pepe', 'tesla', 'floki']) await engine.onText(7, `buy 15.5 ${coin} every day at 9`);
    prices.set('TSLAB', undefined as never);
    chain.tokens.find((t) => t.symbol === 'FLOKI')!.swapProviders = [];
    wait(asksAt(store.user(7).plans![0]) - at());
    await round();
    prices.set('TSLAB', 400);
    wait(24 * HOUR + 7 * HOUR);
    await round();
  },
  'the price of a coin stays away': async ({ account, prices, read, round, news, at, wait }) => {
    account.trade(['USDT', 45.5], ['PEPE', 5_000_000]);
    account.trade(['USDT', 55.5], ['TSLAB', 0.125]);
    await read();
    news();
    const since = at();
    Object.assign(prices, { noneSince: () => since });
    wait(31 * MINUTE);
    await round();
  },
  'a practice order was approved on the phone': async ({ engine, tell }) => {
    await engine.onText(7, 'practice');
    const [card] = await engine.onText(7, 'buy 15.5 pepe');
    await tell([(await engine.approvePractice(7, card.card!)).reply]);
  },
  'something of long ago': async ({ account, store, read, post, wait }) => {
    store.update(7, (u) => (u.blocked = true));
    account.receive('USDT', 123.45);
    await read();
    wait(HOUR);
    store.update(7, (u) => (u.blocked = undefined));
    post.here(7);
    await post.idle();
  },
};

/** Numbers that tell nothing of what somebody has: when something was, how long something takes, a line that they have drawn themselves, the steps of a list. */
const HARMLESS = [
  /Dec \d+, \d\d:\d\d( UTC)?/g, /around \d\d:\d\d/g, /\d+ minutes/g, /Step \d of 3/g, /24 words/g,
  /\d+월 \d+일 \d\d:\d\d/g, /\d\d:\d\d쯤/g, /\d+분이 지나도|1분쯤|1분 안/g, /\d단계/g, /24개 단어/g,
  /(?<![\d.−+])(10|50)%/g, /^\d\. /gm,
];

describe('what the bot says by itself', () => {
  it.each(['en', 'ko'] as const)('names no coin and no amount outside a cover, whatever has happened (%s)', async (lang) => {
    const names = chainOf(SNAPSHOT).tokens.flatMap((t) => (['en', 'ko'] as const).flatMap((l) => [t.symbol, coinOf(t.symbol, l).short, coinOf(t.symbol, l).name]));
    // Letters or not, a name stands by itself.
    const named = new RegExp(`(?<![\\p{L}\\p{N}$])(${[...new Set(names)].map((n) => n.replace(/[$()]/g, '\\$&')).join('|')}|0x[0-9a-f]+)(?![\\p{L}\\p{N}])`, 'u');
    expect(named.test('🐸 Pepe (PEPE)')).toBe(true);
    let covered = 0;
    for (const [event, happens] of Object.entries(EVENTS)) {
      const world = await chatOf(lang);
      world.news();
      await happens(world);
      const news = world.came();
      expect(news.length, event).toBeGreaterThan(0);
      for (const { text, buttons } of news) {
        const open = bare(text);
        const at = `${event}: ${open}`;
        expect(isCovered(text), at).toBe(true);
        expect(open.match(named)?.[0], at).toBeUndefined();
        expect(HARMLESS.reduce((left, h) => left.replace(h, ''), open).match(/\d+/)?.[0], at).toBeUndefined();
        // It says in its first line what has happened, and that line has no holes.
        const [head] = open.split('\n').filter((line) => !/^🧪/.test(line) && line);
        expect(head, at).toMatch(/^\p{Extended_Pictographic}\uFE0F? .{8,}/u);
        expect(head, at).not.toContain('▒');
        // Nor does a button below it give away what is covered above.
        for (const label of buttons?.flat().map((b) => b.text) ?? []) expect(named.test(label) || /\d/.test(label), `${at}: ${label}`).toBe(false);
        covered++;
      }
    }
    expect(covered).toBeGreaterThan(30);
  });

  it('says no more in the open when a price is there at which something was to be sold than when it was to be bought', () => {
    for (const lang of ['en', 'ko'] as const) {
      const [buy, sell] = (['buy', 'sell'] as const).map((side) => bare(WORDS[lang].laterDue(coinOf('PEPE', lang), 0.00002, 0.000021, 12, side === 'buy' ? { side, amount: 10 } : { side, share: 50 })));
      expect(sell).toBe(buy);
    }
  });

  it('is open where it says nothing about what somebody has: an alert that they have set', async () => {
    const { engine, prices, round, news } = await chatOf();
    await engine.onText(7, 'alert pepe above 0.00002');
    prices.set('PEPE', 0.000021);
    news();
    await round();
    expect(news()).toEqual([expect.stringMatching(/PEPE[^]*0\.000021/)]);
  });

  it.each([
    ['en', /\n\n<i>I cover coins and amounts, so that nobody reads them on your lock screen\. Tap to see them\. You can change this in the settings\.<\/i>$/],
    ['ko', /\n\n<i>잠긴 화면에서[^<]*설정[^<]*<\/i>$/],
  ] as const)('%s: explains the cover once, below the first covered message that has arrived', async (lang, HINT) => {
    const store = new Store();
    store.meet(7);
    store.update(7, (u) => (u.lang = lang));
    const chat: string[] = [];
    let line: 'down' | 'closed' | 'well' = 'down';
    const post = new Post(store, async (_user, { text }) => {
      await new Promise((ok) => setTimeout(ok, 1));
      if (line === 'down') throw new Error('no line');
      return line === 'well' && !!chat.push(text);
    }, () => undefined);
    const secret = (n: number) => ({ userId: 7, about: `a ${n}`, reply: { text: `<b>Something</b>\n<tg-spoiler>${n}</tg-spoiler>` }, told: () => undefined });
    // It did not arrive: Telegram was away, or this person has closed the chat. So it has not been explained.
    for (const how of ['down', 'closed'] as const) {
      line = how;
      post.say([secret(1)]);
      await post.idle();
      expect([chat, store.user(7).coverTold]).toEqual([[], undefined]);
      post.here(7);
    }
    line = 'well';
    post.say([{ ...secret(2), reply: { text: 'open' } }, secret(3), secret(4)]);
    await post.idle();
    expect(chat.map((t) => HINT.test(t))).toEqual([false, true, false]);
    expect(store.user(7).coverTold).toBe(true);
    post.tell(7, [secret(5).reply]);
    await post.idle();
    expect(chat.at(-1)).toBe('<b>Something</b>\n<tg-spoiler>5</tg-spoiler>');
  });

  it('is open for somebody who wants to read it at once, and covered again when they change their mind', async () => {
    const { engine, account, read, news, store } = await chatOf();
    const settings = async (data: string) => (await engine.onButton(7, data))[0];
    const switchOf = (r: Reply) => r.buttons!.flat().filter((b) => b.data?.startsWith('cover:')).map((b) => [b.text, b.data]);
    const comes = async () => (news(), account.receive('USDT', 12), await read(), news()[0]);
    const before = await settings('rules');
    expect(before.text).toContain('Cover coins and amounts: on');
    expect(switchOf(before)).toEqual([['Show amounts openly', 'cover:off']]);
    expect(isCovered(await comes())).toBe(true);
    const open = await settings('cover:off');
    expect(open.text).toMatch(/^Changed\.\n\n⚙️ <b>Settings<\/b>[^]*Cover coins and amounts: off/);
    expect(open.edit).toBe(true);
    expect(switchOf(open)).toEqual([['Cover amounts', 'cover:on']]);
    const text = await comes();
    expect(text).toContain('Now in your hidden account</b>\n12 USDT. You have 1,024 USDT to spend.\n');
    expect([isCovered(text), text.includes('lock screen')]).toEqual([false, false]);
    expect(await settings('cover:on')).toMatchObject({ text: expect.stringContaining('Cover coins and amounts: on') });
    expect([isCovered(await comes()), store.user(7).openly]).toEqual([true, undefined]);
    // The phone has the same switch.
    engine.setCover(7, false);
    expect(isCovered(await comes())).toBe(false);
  });
});

describe('a moment in the chat', () => {
  const NINE = Date.UTC(2026, 11, 22, 9) / 1000;
  const plan = async (w: World) => (await w.engine.onText(7, 'buy 5 pepe every day at 9'))[0].text;

  it('is told in the person’s own time once the phone has said which one that is, with the zone by its usual name', async () => {
    const w = await chatOf('en');
    w.engine.setZone(7, 'America/New_York');
    expect(await plan(w)).toContain('First time: Dec 22, 09:00 (Eastern Standard Time), or up to an hour later.');
    expect(await plan(w)).not.toMatch(/UTC|tg-time|America\//);
  });

  it('is handed to Telegram until then, which knows the reader’s time, and says UTC to a Telegram that cannot do that', async () => {
    const w = await chatOf('en');
    const text = await plan(w);
    expect(text).toContain(`First time: <tg-time unix="${NINE}" format="Dt">Dec 22, 09:00 UTC</tg-time>, or up to an hour later.`);
    expect(text).toContain('I count in UTC until you have opened the app once. After that I count in your own time.');
    // Without a wallet to open there is nothing to promise.
    const alone = await chatOf('en', { appUrl: undefined, mode: 'practice' });
    await alone.engine.onText(7, 'practice');
    expect(await plan(alone)).not.toContain('I count in UTC');
  });

  it('is told in Korean time to whoever speaks Korean, until their phone says otherwise', async () => {
    const w = await chatOf('ko');
    expect(await plan(w)).toMatch(/첫 번째: 12월 23일 09:00부터 한 시간 안 \((대한민국|한국) 표준시\)/);
    w.engine.setZone(7, 'America/New_York');
    expect(await plan(w)).toContain('첫 번째: 12월 22일 09:00부터 한 시간 안 (미 동부 표준시)');
  });
});
