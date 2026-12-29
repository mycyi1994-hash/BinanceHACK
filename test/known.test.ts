// Whom the bot knows. Somebody who writes, presses or decides something is known from then on.
// Nothing else makes a person, so whatever was still under way when they asked to be forgotten does
// not bring them back.
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { type PhoneApiOptions, type PhoneRequest, phoneApi } from '../src/bot/phone-api.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Watcher } from '../src/bot/watcher.js';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { DEFAULT_RULES } from '../src/core/rules.js';
import { bought } from './bought.js';

const HER = 5;
const chain = chainOf(SNAPSHOT);
const text = (r: Reply[]) => r.map((x) => x.text).join('\n---\n');
const newAccount = () => {
  const seed = newSeed();
  const keyring = keyringFromSeed(seed);
  return { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) };
};

function setup(o: Partial<PhoneApiOptions> = {}, store = new Store()) {
  const prices = new MadeUpPrices();
  const sealer = new Sealer();
  const engine = new Engine({ store, sealer, chain, prices, mode: 'live', appUrl: 'https://example.test' });
  const told: string[] = [];
  const api = phoneApi({ engine, store, mode: 'live', tell: (userId, replies) => void told.push(...replies.map((r) => `${userId}: ${r.text}`)), ...o });
  /** The phone asks, with a Korean Telegram around it. */
  const ask = async (route: string, body: object = {}, q: Partial<PhoneRequest> = {}) => {
    const [status, answer] = await api[route]({ userId: HER, body: body as Record<string, unknown>, id: 'x', languageTag: 'ko', zone: 'Asia/Seoul', signedAgo: 0, ...q });
    return { status, body: answer as any };
  };
  /** Somebody who has asked to be forgotten a moment ago. */
  const forget = async () => {
    const [button] = (await engine.onText(HER, '/forget'))[0].buttons!;
    return engine.onButton(HER, button[0].data!);
  };
  return { store, engine, prices, sealer, api, ask, told, forget };
}

beforeAll(() => initSdkNode());
afterEach(() => vi.useRealTimers());

/** All that a phone may ask or report without deciding anything. */
const LOOKS: Record<string, object[]> = {
  'GET /api/me': [{}],
  'GET /api/crowd': [{}],
  'GET /api/prices': [{}],
  'POST /api/here': [{}],
  'POST /api/arrived': [{}, { proof: 'x' }],
  'POST /api/want': [{}, { word: 'no coin' }, { word: 'a:b' }],
  'POST /api/wait': [{}, { order: 'x' }, { stop: true }],
  'POST /api/record': [{}],
  'POST /api/unwatch': [{}],
  'POST /api/apart': [{}],
  'POST /api/planned': [{}, { drop: 'x' }],
  'POST /api/sync': [{}, { id: 'a', ago: 0, state: 'done', got: { symbol: 'USDT', amount: 50 } }],
  'POST /api/limit': [{ spend: 5000 }, { spend: 5000, practice: true }],
  'POST /api/gas': [{}],
  'POST /api/offer': [{ plan: 'x' }, { less: 'x' }, { sell: 'PEPE', share: 100 }, { sell: 'PEPE', share: 100, practice: true }],
  'POST /api/practice': [{ do: 'off' }, { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 }, { do: 'send', symbol: 'USDT', amount: 5 }, { do: 'nonsense' }],
  'POST /api/settings': [{ lang: 'ko', rules: { maxPerTrade: -5 } }],
  // Inside Telegram there are no digits to ask for.
  'POST /api/code': [{}],
  'POST /api/account': [{}],
  'GET /api/order/:id': [{}],
  'POST /api/order/:id/approve': [{}],
  'POST /api/order/:id/take': [{ id: 'a', ago: 0, got: { symbol: 'PEPE', amount: 5 } }],
  'POST /api/order/:id/back': [{ id: 'a' }],
  'POST /api/order/:id/result': [{ id: 'a', ago: 0, state: 'done', got: { symbol: 'PEPE', amount: 5 } }],
};

describe('a phone', () => {
  it('leaves nothing behind by looking and reporting, whatever it asks', async () => {
    const { api, ask, store, told } = setup();
    expect(Object.keys(LOOKS).sort()).toEqual(Object.keys(api).sort());
    for (const [route, bodies] of Object.entries(LOOKS)) {
      for (const body of bodies) {
        await ask(route, body);
        expect(store.users(), `${route} ${JSON.stringify(body)}`).toEqual([]);
      }
    }
    expect(told).toEqual([]);
    expect((await ask('GET /api/me')).body).toMatchObject({ lang: null, hasAccount: false, practising: false, rules: DEFAULT_RULES, practice: null });
  });

  it.each<[string, string, () => object]>([
    ['chooses a language', 'POST /api/settings', () => ({ lang: 'en' })],
    ['sets a limit', 'POST /api/settings', () => ({ rules: { maxPerTrade: 30 } })],
    ['opens an account', 'POST /api/account', newAccount],
    ['starts to practise', 'POST /api/practice', () => ({ do: 'on' })],
    ['asks for more pretend money', 'POST /api/practice', () => ({ do: 'top' })],
    ['waits for a coin', 'POST /api/want', () => ({ word: 'WIF' })],
  ])('makes its person known when it %s, with the language of their Telegram and their time zone', async (_, route, body) => {
    const { ask, store } = setup();
    const sent = body();
    expect((await ask(route, sent)).status).toBe(200);
    expect(store.user(HER)).toMatchObject({ lang: 'lang' in sent ? 'en' : 'ko', tz: 'Asia/Seoul' });
    // From now on merely looking counts as being there: the time zone goes with them.
    await ask('GET /api/me', {}, { zone: 'Europe/Berlin' });
    expect(store.user(HER).tz).toBe('Europe/Berlin');
    // But a browser that deletes the key of whoever does nothing there does not take a look for something. So nor does the bot: it wants to hear of a tap.
    expect(store.user(HER).tappedAt).toBeUndefined();
    await ask('POST /api/here');
    expect(store.user(HER).tappedAt).toBeCloseTo(Date.now(), -4);
  });

  it('puts the chat into practice and out of it, as the phone says', async () => {
    const { ask, store } = setup();
    for (const [word, is] of [['on', true], ['off', false], ['on', true], ['on', true], ['off', false], ['off', false]] as const) {
      expect((await ask('POST /api/practice', { do: word })).body, word).toMatchObject({ practising: is });
      expect(store.user(HER).practising ?? false, word).toBe(is);
    }
  });

  it('changes all of the limits or none, and none to something that cannot be meant', async () => {
    const { ask, store } = setup();
    await ask('POST /api/settings', { lang: 'en', rules: { maxPerTrade: 1_000_000, maxPerDay: null, stopLossPct: 99, takeProfitPct: 0.5 } });
    const before = structuredClone(store.user(HER));
    expect(before.rules).toEqual({ maxPerTrade: 1_000_000, maxPerDay: null, stopLossPct: 99, takeProfitPct: 0.5 });
    for (const bad of [{ stopLossPct: 100 }, { takeProfitPct: 0 }, { maxPerDay: 1_000_001 }, { maxPerDay: '100' }, { maxPerDay: [] }, { maxPerDay: true }, { maxPerDay: Number.NaN }, { maxPerDay: undefined }, { constructor: 5 }, { cash: 5 }]) {
      expect((await ask('POST /api/settings', { lang: 'ko', rules: { maxPerTrade: 40, ...bad } })).status, JSON.stringify(bad)).toBe(400);
      expect(store.user(HER)).toEqual(before);
    }
  });
});

describe('being forgotten', () => {
  it('happens after asking once, and takes orders and all else along, of this person only', async () => {
    const { engine, store, forget } = setup();
    for (const id of [HER, 6]) {
      engine.onAccount(id, newAccount());
      store.update(id, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
      await engine.onText(id, 'buy 10 pepe');
    }
    const [ask] = await engine.onText(HER, '/forget');
    expect(ask.text).toContain('Your money is not touched');
    expect(store.user(HER).account).toBeDefined();
    expect(text(await forget())).toContain('I know nothing about you any more');
    expect([store.has(HER), store.pending(HER), store.pending(6).length, store.user(6).cash]).toEqual([false, [], 1, 100]);
  });

  it('is not called done while the disk still holds what was known, and neither is the end of watching', async () => {
    const folder = mkdtempSync(join(tmpdir(), 'known-'));
    const store = new Store(join(folder, 'data', 'store.json'));
    store.onTrouble = () => undefined;
    const { engine, forget } = setup({}, store);
    for (const [lang, stays] of [['en', 'an older copy is still there'], ['ko', '예전 사본이 아직 남아 있습니다']] as const) {
      for (const diskIsBack of [false, true]) {
        engine.onAccount(HER, newAccount());
        engine.setLang(HER, lang);
        const real = await engine.onText(HER, lang === 'en' ? 'every day buy 10 usdt of pepe' : '매일 pepe 10달러 사줘');
        expect(store.user(HER).plans, text(real)).toHaveLength(1);
        if (diskIsBack) mkdirSync(join(folder, 'data'));
        else rmSync(join(folder, 'data'), { recursive: true });
        const ended = text(engine.stopWatching(HER));
        // Buys that were set up went with it: there is nobody to buy for.
        expect([ended.includes(stays), store.user(HER).plans, store.has(HER)]).toEqual([!diskIsBack, [], true]);
        expect(text(await forget()).includes(stays)).toBe(!diskIsBack);
        expect(store.has(HER)).toBe(false);
      }
    }
    rmSync(folder, { recursive: true });
  });

  it('is understood in both languages', async () => {
    const { engine } = setup();
    for (const said of ['forget me', 'delete my data', '내 정보 모두 지우기', '내 정보 지워줘', '탈퇴']) expect((await engine.onText(9, said))[0].buttons![0][0].data, said).toBe('forget:yes');
  });

  it('is not undone by an app that is still open, which goes on looking and reporting', async () => {
    const { engine, store, ask, forget, told } = setup();
    engine.see(HER, 'en');
    await engine.onStart(HER, 'practice');
    await forget();
    for (const [route, bodies] of Object.entries(LOOKS)) for (const body of bodies) await ask(route, body);
    expect([store.users(), told]).toEqual([[], []]);
  });

  it('starts anew with the digits that connect an account from the browser: the ones from before are gone', async () => {
    const said: string[] = [];
    const { ask, store, forget } = setup({ say: async (userId, reply) => !!said.push(`${userId}: ${reply.text}`) });
    const digits = () => /<code>(\d{4})<\/code>/.exec(said.at(-1)!)![1];
    expect((await ask('POST /api/code', {}, { byLogin: true })).status).toBe(200);
    expect(store.user(HER)).toMatchObject({ lang: 'ko', tz: 'Asia/Seoul' });
    const before = digits();
    await forget();
    expect((await ask('POST /api/account', { ...newAccount(), code: before }, { byLogin: true })).body).toEqual({ error: 'no-code' });
    expect(store.users()).toEqual([]);
  });

  it('is not undone by what was waiting for a price, or for its message to arrive', async () => {
    const { engine, store, prices, ask, forget } = setup();
    engine.see(HER, 'en');
    await engine.onStart(HER, 'practice');
    await ask('POST /api/practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 });
    await engine.onText(HER, 'alert pepe above 0.00002');
    prices.set('PEPE', 0.000021);
    const [word] = await engine.tick();
    expect(word.reply.text).toContain('PEPE');
    const [card] = await engine.onText(HER, 'buy 5 pepe');

    // The price list takes its time from here on.
    let answer = () => {};
    const waiting = new Promise<void>((ok) => (answer = ok));
    const read = prices.prices.bind(prices);
    prices.prices = async (symbols) => (await waiting, read(symbols));
    const late = [ask('POST /api/practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10 }), ask('POST /api/practice', { do: 'send', symbol: 'PEPE', amount: 1000 }), ask('POST /api/order/:id/approve', {}, { id: card.card! }), engine.tick()];
    await forget();
    answer();
    const [trade, send, yes, words] = (await Promise.all(late)) as any[];
    expect(yes).toMatchObject({ status: 409, body: { error: 'refused' } });
    expect([trade.body, send.body, words]).toEqual([{ error: 'not-practising' }, { error: 'not-practising' }, []]);
    word.told();
    expect(store.users()).toEqual([]);
  });

  it('is not undone by an order that is put down a moment later', async () => {
    const { engine, store, forget } = setup();
    engine.onAccount(HER, newAccount());
    store.update(HER, (u) => Object.assign(u, { cash: 100, syncedAt: 1 }));
    await engine.onText(HER, 'buy 10 pepe');
    const [order] = store.pending(HER);
    await forget();
    store.putOrder(order);
    expect([store.order(order.id), store.pending(HER)]).toEqual([undefined, []]);
  });

  it('takes along what was asked last, and the answers that are kept for a phone that asks twice', async () => {
    const { engine, store, ask, forget } = setup();
    const trade = (userId: number) => ask('POST /api/practice', { do: 'trade', side: 'buy', symbol: 'PEPE', amount: 10, id: 'first' }, { userId });
    const HIM = Number(`${HER}5`);
    for (const userId of [HER, HIM]) {
      await ask('POST /api/practice', { do: 'on' }, { userId });
      await trade(userId);
    }
    // The bot has just asked how much, so a mere number is an answer.
    await engine.onText(HER, 'buy pepe');
    await forget();
    await ask('POST /api/practice', { do: 'on' });
    expect(text(await engine.onText(HER, '7'))).not.toMatch(/7 USDT/);
    // The same name as before, and yet a new trade.
    await trade(HER);
    expect(store.user(HER).practice!.positions).toHaveLength(1);
    // His number begins like hers. Nothing of his is gone.
    await trade(HIM);
    expect(bought(store.user(HIM).practice!)).toBe(10);
  });

  it('ends the looks at the chain that were planned', async () => {
    vi.useFakeTimers();
    const { engine, store, sealer, forget } = setup();
    const watcher = new Watcher({ store, sealer, engine, chain, indexer: {} as never, post: {} as never });
    const looks: number[] = [];
    watcher.syncUser = async (id) => (looks.push(id), true);
    for (const id of [HER, 6]) {
      engine.onAccount(id, newAccount());
      watcher.soon(id);
    }
    await forget();
    // The app is still open, and says that something has changed.
    watcher.here(HER);
    await vi.advanceTimersByTimeAsync(5 * 60_000);
    expect(new Set(looks)).toEqual(new Set([6]));
    expect([...(watcher as any).lastHere.keys()]).toEqual([6]);
    // Looks that were made, or called off, are not kept in mind.
    expect((watcher as any).planned.size).toBe(0);
  });
});
