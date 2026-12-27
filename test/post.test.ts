// What the bot says by itself arrives, however long Telegram or the person keep it waiting.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { Engine } from '../src/bot/engine.js';
import { Post } from '../src/bot/post.js';
import { Records } from '../src/bot/records.js';
import type { Reply, Word } from '../src/bot/reply.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createBot } from '../src/bot/telegram.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { PlayedAccount } from './played-account.js';
import { phoneOf } from './played-phone.js';

const NOW = Date.UTC(2026, 11, 23, 5, 5);
const MINUTE = 60_000;

beforeEach(() => void vi.useFakeTimers({ now: NOW }));
afterEach(() => void vi.useRealTimers());

/** A chat for each person, and a Telegram that takes a message or does not. */
function setup(store: Records = new Records()) {
  for (const id of [5, 6]) store.meet(id);
  const chats: Array<[userId: number, text: string]> = [];
  const asked: string[] = [];
  const trouble: string[] = [];
  /** How often in a row a chat had not been reached, each time it was not. */
  const row: number[] = [];
  /** How Telegram is at the moment, or for this one message. */
  const telegram = { is: 'well' as 'well' | 'down' | 'closed', of: (_text: string): 'well' | 'down' | 'closed' | undefined => undefined, takes: 0, answers: 0 };
  const post = new Post(store, async (userId, { text }, first, wanted) => {
    // A message waits for its turn, then it is on its way, and then Telegram says whether it has it.
    if (telegram.takes) await new Promise((ok) => setTimeout(ok, telegram.takes));
    if (!wanted()) return false;
    asked.push(`${first ? 'first' : 'after'} ${text}`);
    if (telegram.answers) await new Promise((ok) => setTimeout(ok, telegram.answers));
    const is = telegram.of(text) ?? telegram.is;
    if (is === 'down') throw new Error('no line');
    if (is === 'closed') return store.update(userId, (x) => (x.blocked = true)), false;
    chats.push([userId, text]);
    return true;
  }, (e, times) => void (trouble.push((e as Error).message), row.push(times)));
  const said = (id = 5) => chats.filter(([to]) => to === id).map(([, text]) => text);
  /** So many rounds, half a minute from each other. */
  const rounds = async (n: number) => {
    for (let i = 0; i < n; i++) {
      await vi.advanceTimersByTimeAsync(MINUTE / 2);
      post.round();
      await vi.advanceTimersByTimeAsync(0);
    }
  };
  const word = (text: string, o: Partial<Word> = {}): Word & { told: ReturnType<typeof vi.fn<() => void>> } => ({ userId: 5, about: text, reply: { text }, ...o, told: vi.fn(o.told) });
  return { store, post, telegram, said, asked, trouble, row, rounds, word };
}
const news = (...texts: string[]): Reply[] => texts.map((text) => ({ text }));
const soon = () => vi.advanceTimersByTimeAsync(0);

describe('what somebody looks for in their chat at this moment', () => {
  it('is tried at once, also in a chat that rests and while another one is on its way, and says whether it is there', async () => {
    const { post, said, telegram, word } = setup();
    telegram.is = 'down';
    post.say([word('an alert')]);
    await soon();
    // This chat is left alone now. But the person sits in front of a page that asks for the digits.
    expect(await post.atOnce(5, { text: '1234' })).toBe(false);
    telegram.is = 'well';
    telegram.answers = 100;
    const both = [post.atOnce(5, { text: '5678' }), post.atOnce(5, { text: '9012' })];
    await vi.advanceTimersByTimeAsync(100);
    expect([await Promise.all(both), said()]).toEqual([[true, true], ['5678', '9012']]);
    telegram.is = 'closed';
    const last = post.atOnce(5, { text: '3456' });
    await vi.advanceTimersByTimeAsync(100);
    expect(await last).toBe(false);
  });

  it('is waited for before the bot ends', async () => {
    const { post, said, telegram } = setup();
    telegram.answers = 100;
    let over = false;
    void post.atOnce(5, { text: '1234' });
    void post.idle().then(() => (over = true));
    await vi.advanceTimersByTimeAsync(99);
    expect(over).toBe(false);
    await vi.advanceTimersByTimeAsync(1);
    expect([over, said()]).toEqual([true, ['1234']]);
  });
});

describe('what has happened to somebody’s money', () => {
  it('is told at once, and only once', async () => {
    const { post, said, store, rounds, asked } = setup();
    post.tell(5, news('a', 'b'));
    post.tell(6, news('c'));
    await soon();
    expect([said(5), said(6)]).toEqual([['a', 'b'], ['c']]);
    // It goes ahead of alerts.
    expect(asked).toEqual(['first a', 'first c', 'first b']);
    expect(store.user(5).unsaid).toBeUndefined();
    await rounds(5);
    expect(said()).toHaveLength(2);
    // Nothing to say is no reason to note anything.
    const saved = vi.spyOn(store, 'update');
    post.tell(5, []);
    expect(saved).not.toHaveBeenCalled();
  });

  it('is kept until the chat has it, in the order in which it happened, and holds nobody else up', async () => {
    const { post, said, telegram, store, rounds, trouble } = setup();
    telegram.of = (text) => (text === 'a' ? 'down' : undefined);
    post.tell(5, news('a', 'b'));
    post.tell(6, news('c'));
    await soon();
    expect([said(5), said(6), trouble]).toEqual([[], ['c'], ['no line']]);
    expect(store.user(5).unsaid).toEqual([{ at: NOW, reply: { text: 'a' } }, { at: NOW, reply: { text: 'b' } }]);
    // More of it joins the line.
    post.tell(5, news('d'));
    await rounds(1);
    expect(said()).toEqual([]);
    telegram.of = () => undefined;
    await rounds(3);
    expect(said()).toEqual(['a', 'b', 'd']);
    await rounds(3);
    expect(said()).toHaveLength(3);
  });

  it('that does not get through is counted for each chat, from one again after it did', async () => {
    const { post, word, said, telegram, rounds, row } = setup();
    telegram.is = 'down';
    // Two things that fail in a chat at the same moment are one failure of that chat.
    post.tell(5, news('a'));
    post.say([word('b')]);
    post.tell(6, news('c'));
    await soon();
    expect(row).toEqual([1, 1, 1]);
    await rounds(3);
    expect(row).toEqual([1, 1, 1, 2, 2, 3, 3]);
    telegram.is = 'well';
    await rounds(4);
    expect([said(5), said(6)]).toEqual([['a'], ['c']]);
    telegram.is = 'down';
    post.tell(5, news('d'));
    await soon();
    expect(row.at(-1)).toBe(1);
  });

  it('that comes while other news of the same person is on its way goes out right after it', async () => {
    const { post, said, telegram } = setup();
    telegram.answers = 200;
    post.tell(5, news('a'));
    await vi.advanceTimersByTimeAsync(100);
    post.tell(5, news('b'));
    post.here(5);
    await vi.advanceTimersByTimeAsync(300);
    expect(said()).toEqual(['a', 'b']);
  });

  it('is tried less and less often while nothing gets through, but at least every ten minutes', async () => {
    const { post, telegram, asked, rounds, said } = setup();
    telegram.is = 'down';
    post.tell(5, news('a'));
    await soon();
    const tries: number[] = [];
    for (let half = 1; half <= 120; half++) {
      await rounds(1);
      while (asked.length - 1 > tries.length) tries.push(half / 2);
    }
    // After so many minutes. A message of which only the answer is lost each time does not come all the time.
    expect(tries).toEqual([0.5, 1.5, 3.5, 7, 14, 24, 34, 44, 54]);
    telegram.is = 'well';
    await rounds(20);
    expect(said()).toHaveLength(1);
    // From then on it is as if nothing had been.
    telegram.is = 'down';
    post.tell(5, news('b'));
    await soon();
    telegram.is = 'well';
    await rounds(1);
    expect(said()).toHaveLength(2);
  });

  it('waits for somebody who has blocked the bot until they write again, and says then when it was', async () => {
    const { post, telegram, store, said, asked, rounds } = setup();
    store.update(6, (u) => Object.assign(u, { lang: 'ko' }));
    telegram.is = 'closed';
    for (const id of [5, 6]) post.tell(id, news('<b>Sold</b>\nall of it'));
    await soon();
    await rounds(20);
    // Nobody knocks at a closed door.
    expect(asked).toHaveLength(2);
    post.tell(5, news('and bought'));
    await soon();
    expect(asked).toHaveLength(2);
    telegram.is = 'well';
    for (const id of [5, 6]) {
      store.update(id, (u) => (u.blocked = undefined));
      post.here(id);
    }
    await soon();
    // Ten minutes later "sold" would sound like just now, so the time stands right below it. What has happened since then needs none.
    expect(said(5)).toEqual(['<b>Sold</b>\n<i>That was on <tg-time unix="1798002300" format="Dt">Dec 23, 05:05 UTC</tg-time>. I could not tell you sooner.</i>\nall of it', 'and bought']);
    expect(said(6)).toEqual(['<b>Sold</b>\n<i>12월 23일 14:05에 있었던 일입니다. 이제야 알려 드립니다.</i>\nall of it']);
  });

  it('says when it was also if the bot itself has learned of it late', async () => {
    const { post, said, store } = setup();
    store.update(5, (u) => (u.tz = 'Europe/Paris'));
    post.tell(5, [{ text: 'a', happened: NOW - 3 * 60 * MINUTE }, { text: 'b', happened: NOW - 9 * MINUTE }]);
    await soon();
    expect(said()).toEqual(['a\n<i>That was on Dec 23, 03:05. I could not tell you sooner.</i>', 'b']);
  });

  it('comes at once when the person writes, however long the bot would still have waited', async () => {
    const { post, telegram, said, rounds } = setup();
    telegram.is = 'down';
    post.tell(5, news('a'));
    await soon();
    await rounds(20);
    telegram.is = 'well';
    post.here(5);
    await soon();
    expect(said()).toHaveLength(1);
  });

  it('is told after a restart if the bot ended before it could', async () => {
    const folder = mkdtempSync(join(tmpdir(), 'post-'));
    try {
      const open = () => new Store(join(folder, 'store.json'), new Sealer('a phrase of enough length'));
      const before = setup(open());
      before.telegram.is = 'down';
      const reply: Reply = { text: 'a', replaces: 'order', buttons: [[{ text: 'Menu', data: '+menu' }]] };
      before.post.tell(5, [reply]);
      await soon();
      (before.store as Store).flush();
      const after = setup(open());
      expect(after.store.user(5).unsaid).toEqual([{ at: NOW, reply }]);
      after.post.round();
      await soon();
      expect([after.said(), after.store.user(5).unsaid]).toEqual([['a'], undefined]);
    } finally {
      rmSync(folder, { recursive: true });
    }
  });

  it('is not told any more once the person is forgotten or has taken the account away, even if it is on its way', async () => {
    for (const [what, left] of [['remove', []], ['dropAccount', ['the end']]] as const) {
      const { post, store, telegram, said, rounds } = setup();
      telegram.takes = 200;
      post.tell(5, news('a', 'b'));
      await vi.advanceTimersByTimeAsync(100);
      store[what](5);
      // What is said about that very step does arrive. To somebody who is unknown now, nothing does.
      post.tell(5, news('the end'));
      await vi.advanceTimersByTimeAsync(1000);
      await rounds(2);
      expect(said(), what).toEqual(left);
      expect(store.has(5), what).toBe(what !== 'remove');
    }
  });

  it('is kept for each person in the newest twenty only', async () => {
    const { post, store, said, telegram } = setup();
    store.update(5, (u) => (u.blocked = true));
    for (let i = 0; i < 25; i++) post.tell(5, news(String(i)));
    expect(store.user(5).unsaid).toHaveLength(20);
    telegram.is = 'well';
    store.update(5, (u) => (u.blocked = undefined));
    post.here(5);
    await soon();
    expect(said()).toEqual(Array.from({ length: 20 }, (_, i) => String(i + 5)));
  });
});

describe('alerts and other things of the moment', () => {
  it('count as told once they stand in the chat, and not before', async () => {
    const { post, word, telegram, said, asked, trouble } = setup();
    const [there, not, shut] = [word('a'), word('b', { userId: 6 }), word('c')];
    telegram.of = (text) => (text === 'b' ? 'down' : text === 'c' ? 'closed' : undefined);
    post.say([there, not]);
    await soon();
    post.say([shut]);
    await soon();
    expect([there, not, shut].map((w) => w.told.mock.calls.length)).toEqual([1, 0, 0]);
    expect(said()).toEqual(['a']);
    expect(asked).toEqual(['after a', 'after b', 'after c']);
    expect(trouble).toEqual(['no line']);
  });

  it('are not said twice while they are on their way, and the round does not wait for them', async () => {
    const { post, word, telegram, said } = setup();
    telegram.takes = 40_000;
    const first = word('a', { about: 'alert 1' });
    // Nothing to wait for: the next round, the next person.
    expect(post.say([first])).toBeUndefined();
    await vi.advanceTimersByTimeAsync(MINUTE / 2);
    const [again, other, others] = [word('a, a little later', { about: 'alert 1' }), word('b', { about: 'alert 2' }), word('c', { about: 'alert 1', userId: 6 })];
    post.say([again, other, others]);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect([said(5), said(6)]).toEqual([['a', 'b'], ['c']]);
    expect(first.told).toHaveBeenCalledTimes(1);
    expect(again.told).not.toHaveBeenCalled();
    // It can be said again later: a line may be crossed a second time.
    post.say([word('d', { about: 'alert 1' })]);
    await vi.advanceTimersByTimeAsync(MINUTE);
    expect(said()).toEqual(['a', 'b', 'd']);
  });

  it('leave a chat alone for a while that takes nothing, and several failures at the same moment are one', async () => {
    const { post, word, telegram, asked, said } = setup();
    telegram.is = 'down';
    post.say([word('a'), word('b'), word('c')]);
    await soon();
    expect(asked).toHaveLength(3);
    post.say([word('a')]);
    post.tell(5, news('d'));
    await soon();
    expect(asked).toHaveLength(3);
    telegram.is = 'well';
    await vi.advanceTimersByTimeAsync(MINUTE / 2);
    post.say([word('a')]);
    await soon();
    expect(said()).toEqual(['a']);
  });

  it('are not said to somebody who is gone, and one that goes wrong here does not silence its kind', async () => {
    const { post, store, word, telegram, said, asked } = setup();
    telegram.takes = 200;
    const late = [word('a'), word('b', { userId: 6 })];
    post.say(late);
    store.remove(5);
    store.update(6, (u) => (u.blocked = true));
    await vi.advanceTimersByTimeAsync(1000);
    expect([asked, late.map((w) => w.told.mock.calls.length)]).toEqual([[], [0, 0]]);

    store.meet(5);
    const caught = new Promise((ok) => process.once('unhandledRejection', ok));
    post.say([word('c', { told: () => { throw new Error('a mishap'); } })]);
    await vi.advanceTimersByTimeAsync(1000);
    expect(await caught).toEqual(new Error('a mishap'));
    telegram.takes = 0;
    // It stands there. Nobody is to read it every half minute because the bot cannot note that.
    for (const [hours, times] of [[0.01, 1], [5.9, 1], [0.2, 2]] as const) {
      await vi.advanceTimersByTimeAsync(hours * 60 * MINUTE);
      post.say([word('c')]);
      await soon();
      expect(said()).toEqual(Array(times).fill('c'));
    }
  });
});

describe('the whole bot, while Telegram does not take a message', () => {
  beforeAll(() => initSdkNode());

  /** Person 7 with 100 USDT in the hidden account, and the parts of the bot put together as in main.ts. */
  async function whole() {
    const [store, sealer, prices] = [new Records(), new Sealer(), new MadeUpPrices()];
    const chain = chainOf(SNAPSHOT);
    const engine = new Engine({ store, sealer, chain, prices, mode: 'live', appUrl: 'https://example.test/' });
    const { bot, announce, idle } = createBot('1:TEST', engine, store, { botInfo: { id: 1, is_bot: true, first_name: 'b', username: 'b' } as never, apartMs: 0, onHere: (id) => post.here(id) });
    const post = new Post(store, announce, () => undefined);
    let node = 0n;
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: {} as never, post, readDeposits: async (owners) => ({ at: Date.now(), balances: owners.map(() => node) }) });
    const telegram = { is: 'well' as 'well' | 'down' | 'blocked' | 'flood' };
    /** What stands in the chat, as plain text. */
    const chat: string[] = [];
    bot.api.config.use(async (_ask, method, payload: any) => {
      if (telegram.is === 'down') throw new Error('network');
      if (telegram.is === 'blocked') return { ok: false, error_code: 403, description: 'Forbidden: bot was blocked by the user' } as never;
      if (telegram.is === 'flood') return { ok: false, error_code: 429, description: 'Too Many Requests: retry after 90', parameters: { retry_after: 90 } } as never;
      if (/^(send|edit)Message/.test(method)) chat.push(payload.text.replace(/<[^>]+>/g, ''));
      return { ok: true, result: { message_id: 100 + chat.length } } as never;
    });
    const seed = newSeed();
    const keyring = keyringFromSeed(seed);
    engine.onAccount(7, { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) });
    const account = new PlayedAccount();
    account.receive('USDT', 100);
    /** As the watcher does when it has read the account. */
    const read = async () => post.tell(7, await engine.onBalances(7, ...account.look()));
    /** Half a minute of the bot's rounds. */
    const rounds = async (n: number) => {
      for (let i = 0; i < n; i++) {
        await vi.advanceTimersByTimeAsync(MINUTE / 2);
        await read();
        await watcher.lookAtDeposits();
        post.say(await engine.tick());
        post.round();
        await vi.advanceTimersByTimeAsync(0);
      }
    };
    await read();
    await rounds(1);
    expect(chat.join()).toContain('Now in your hidden account\n100 USDT\n');
    chat.length = 0;
    const write = async (text: string) => {
      const answered = bot.handleUpdate({ update_id: 1, message: { message_id: 1, date: 0, chat: { id: 7, type: 'private' }, from: { id: 7, is_bot: false, first_name: 'M', language_code: 'en' }, text } } as never).then(idle);
      await vi.advanceTimersByTimeAsync(10);
      await answered;
    };
    return { store, engine, prices, account, telegram, chat, rounds, read, write, holds: (n: bigint) => (node = n * 10n ** 18n), phone: phoneOf(engine, store, 7) };
  }

  it('warns of money that has left the account as soon as Telegram takes it', async () => {
    const { account, telegram, chat, rounds } = await whole();
    account.pay('USDT', 40);
    telegram.is = 'down';
    // The phone has said nothing of it for two minutes: then it is a warning.
    await rounds(6);
    telegram.is = 'well';
    await rounds(8);
    expect(chat).toEqual([expect.stringMatching(/Did you send this money\?\n\n40 USDT left your hidden account/)]);
  });

  it('tells of an order that was filled and of money that came in, one after the other', async () => {
    const { store, engine, account, telegram, chat, rounds, phone } = await whole();
    const [card] = await engine.onText(7, 'buy 10 pepe');
    const order = new URL(card.buttons![0][0].webApp!).searchParams.get('order')!;
    phone.send(order);
    account.trade(...phone.trade(order));
    account.receive('USDT', 50);
    telegram.is = 'flood';
    await rounds(3);
    expect([chat, store.order(order)!.status]).toEqual([[], 'filled']);
    telegram.is = 'well';
    await rounds(4);
    expect(chat).toEqual([expect.stringMatching(/Your purchase is done/), expect.stringMatching(/Now in your hidden account\n50 USDT\. /)]);
  });

  it('tells of money at the deposit address, but not of money that has moved on by then', async () => {
    const { telegram, chat, rounds, holds } = await whole();
    telegram.is = 'down';
    holds(50n);
    await rounds(4);
    telegram.is = 'well';
    await rounds(6);
    expect(chat).toEqual([expect.stringMatching(/Your deposit has arrived\n\n50 USDT is still/)]);
    telegram.is = 'down';
    holds(70n);
    await rounds(4);
    holds(0n);
    telegram.is = 'well';
    await rounds(6);
    expect(chat).toHaveLength(1);
  });

  it('keeps an alert that was reached, and a question of a scheduled buy, for somebody who has the bot blocked for a moment', async () => {
    const { store, prices, telegram, chat, rounds, write } = await whole();
    await write('alert pepe above 0.00002');
    await write('buy 5 bnb every day at 5:07');
    expect(store.user(7).plans).toHaveLength(1);
    chat.length = 0;
    prices.set('PEPE', 0.000021);
    telegram.is = 'blocked';
    await rounds(2 * 65);
    expect(store.user(7)).toMatchObject({ blocked: true, alerts: [{ symbol: 'PEPE' }] });
    expect(store.user(7).plans![0].nextAt).toBeLessThan(Date.now());
    telegram.is = 'well';
    // Meanwhile the price has turned.
    prices.set('PEPE', 0.000015);
    await rounds(2);
    expect(chat).toEqual([]);
    await write('menu');
    await rounds(1);
    expect(chat.join('\n')).toMatch(/PEPE[^]*above[^]*BNB/);
    // An hour later "now" is the price of now, and it says when the other one was there.
    expect(chat.find((t) => t.startsWith('🔔'))).toMatch(/^🔔 PEPE reached 0\.00002 USDT\nThat was on Dec 23, 05:06 UTC\. I could not tell you sooner\.\n\nNow 0\.000015 USDT, [+−][\d.]+% since you set this\salert\./);
    expect(store.user(7)).toMatchObject({ blocked: undefined, alerts: [] });
  });

  it('tells what happened while somebody had it blocked, with the time, once they write again', async () => {
    const { store, account, telegram, chat, rounds, write } = await whole();
    account.receive('USDT', 7);
    telegram.is = 'blocked';
    await rounds(1);
    expect(store.user(7).blocked).toBe(true);
    telegram.is = 'well';
    await rounds(2 * 60);
    expect(chat).toEqual([]);
    await write('menu');
    expect(chat).toHaveLength(2);
    expect(chat.find((t) => t.includes('7 USDT'))).toMatch(/^💵 Now in your hidden account\nThat was on Dec 23, 05:05 UTC\. I could not tell you sooner\.\n7 USDT\. /);
  });
});

it('the end waits for what is on its way, and for nothing that does not get through', async () => {
  const { post, word, telegram, said } = setup();
  telegram.takes = 200;
  telegram.of = (text) => (text === 'c' ? 'down' : undefined);
  post.tell(5, news('a', 'b'));
  post.tell(6, news('c', 'd'));
  post.say([word('e')]);
  let over = false;
  void post.idle().then(() => (over = true));
  await vi.advanceTimersByTimeAsync(300);
  expect(over).toBe(false);
  await vi.advanceTimersByTimeAsync(300);
  expect([over, said().sort(), said(6)]).toEqual([true, ['a', 'b', 'e'], []]);
});
