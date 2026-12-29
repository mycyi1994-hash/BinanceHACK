// The phone app's dealings with its account and with the bot: opening, changing and removing an
// account, who may watch it, and what happens when somebody does not answer. The keys and
// addresses are made by AnomaPay's own toolkit; the servers and Telegram are played.
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { isTraded, moversOf } from '../miniapp/src/holdings.js';
import type { Balances } from '../miniapp/src/purse.js';
import type { Me } from '../miniapp/src/state.js';
import type { TelegramStorage } from '../miniapp/src/telegram.js';
import { leg } from '../miniapp/src/ui.js';
import type { Wallet } from '../miniapp/src/wallet.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { newSeed } from '../src/core/account.js';
import { company } from '../src/core/company.js';
import { SNAPSHOT, chainOf, findToken, toUnits } from '../src/core/config.js';
import type { Mark } from '../src/core/crowd.js';

/** `login`: the page is open in the phone's browser, and Telegram has signed that it is this person. `forgotten`: the app has dropped that. */
const phone = vi.hoisted(() => ({ inTelegram: true, login: undefined as string | undefined, forgotten: false, user: '7', tag: 'ko-KR', stores: [] as unknown[] }));
vi.mock('../miniapp/src/opened.js', () => ({
  get login() {
    return phone.login;
  },
  forgetLogin: () => void (phone.forgotten = true),
}));
vi.mock('../miniapp/src/telegram.js', () => ({
  get inTelegram() {
    return phone.inTelegram;
  },
  get withBot() {
    return phone.inTelegram || phone.login !== undefined;
  },
  tg: { initData: 'signed-by-telegram' },
  telegramUser: () => (phone.inTelegram || phone.login ? { id: phone.user, name: 'M' } : undefined),
  languageTag: () => phone.tag,
  telegramStores: () => phone.stores,
  buzz: () => undefined,
}));
vi.mock('../miniapp/src/nav.js', () => ({ lock: () => undefined, toast: () => undefined }));

type Asked = { path: string; method: string; headers: Record<string, string>; body: any };
type Answer = [status: number, data: unknown] | 'silence' | 'down';
const chain = chainOf(SNAPSHOT);
const usdt = findToken(chain, 'USDT')!;
const rules: Me['rules'] = { maxPerTrade: 100, maxPerDay: 300, takeProfitPct: null, stopLossPct: null };
const me = (part: Partial<Me> = {}): Me => ({ mode: 'live', lang: 'en', practising: false, hasAccount: false, payAddress: null, rules, covered: true, waiting: false, paysGas: false, practice: null, ...part });

let kept: Map<string, string>;
let page: { lang?: string };
const bot = { asked: [] as Asked[], answer: ((_q) => [200, me()]) as (q: Asked) => Answer | Promise<Answer> };
/** What AnomaPay's settings answer with: how it is found out whether it opens here. */
let anomaPay: number | 'silence';

const json = (data: unknown, status = 200) => new Response(typeof data === 'string' ? data : JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
async function served(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const never = () => new Promise<Response>(() => undefined);
  const url = String(input);
  if (!url.startsWith('/api/')) return anomaPay === 'silence' ? never() : json(anomaPay === 200 ? SNAPSHOT : { message: 'service not available in your region' }, anomaPay);
  const q: Asked = { path: url, method: init?.method ?? 'GET', headers: init?.headers as Record<string, string>, body: init?.body ? JSON.parse(String(init.body)) : undefined };
  bot.asked.push(q);
  const answer = await bot.answer(q);
  if (answer === 'silence') return never();
  if (answer === 'down') throw new TypeError('Failed to fetch');
  return json(answer[1], answer[0]);
}

/** The app as it is after it was opened. Doing this again is closing and opening it: only the phone's memory stays. */
async function open() {
  vi.resetModules();
  const [session, link, balance, arrivals, { state }, job, { Trouble }, talk, { PendingError }] = await Promise.all([
    import('../miniapp/src/session.js'), import('../miniapp/src/link.js'), import('../miniapp/src/balance-now.js'), import('../miniapp/src/arrivals.js'), import('../miniapp/src/state.js'), import('../miniapp/src/job.js'), import('../miniapp/src/trouble.js'), import('../miniapp/src/bot.js'), import('../src/core/anomapay.js'),
  ]);
  return { ...session, ...link, ...balance, ...arrivals, state, job, Trouble, talk, PendingError };
}
const paths = () => bot.asked.map((q) => q.path);
/** From here on the bot answers when the test says so, and in the order that it wants. */
function held() {
  const open: Array<{ q: Asked; say: (...answer: [number, unknown]) => void }> = [];
  bot.answer = (q) => new Promise((ok) => open.push({ q, say: (...answer) => ok(answer) }));
  return open;
}
const problem = (code: string) => expect.objectContaining({ problem: expect.objectContaining({ code }) });

beforeAll(() => initSdkNode());
beforeEach(() => {
  kept = new Map();
  page = {};
  Object.assign(phone, { inTelegram: true, login: undefined, forgotten: false, user: '7', tag: 'ko-KR', stores: [] });
  Object.assign(bot, { asked: [], answer: () => [200, me()] });
  anomaPay = 200;
  vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k), key: (i: number) => [...kept.keys()][i] ?? null, get length() { return kept.size; } });
  vi.stubGlobal('document', { documentElement: page });
  vi.stubGlobal('fetch', served);
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('opening the app', () => {
  it('speaks the phone’s language, then the one chosen here, then the one the bot knows', async () => {
    const app = await open();
    app.ownLang();
    expect([app.state.lang, page.lang]).toEqual(['ko', 'ko']);
    app.setLang('en');
    expect(bot.asked.at(-1)).toMatchObject({ path: '/api/settings', method: 'POST', body: { lang: 'en' }, headers: { 'x-telegram-init-data': 'signed-by-telegram' } });
    const again = await open();
    again.ownLang();
    expect(again.state.lang).toBe('en');
    bot.answer = () => [200, me({ lang: 'ko' })];
    await again.meet();
    expect(again.state.lang).toBe('ko');
    // A bot that has not met this person yet has nothing to say about it.
    bot.answer = () => [200, me({ lang: null })];
    await again.meet();
    expect(again.state.lang).toBe('ko');
  });

  it('keeps the language that was chosen here while the bot did not hear it, and tells the bot again', async () => {
    const NOTE = 'lang-untold-v1';
    const app = await open();
    app.ownLang();
    bot.answer = () => 'down';
    app.setLang('en');
    // The bot still believes in Korean. This phone knows better.
    bot.answer = (q) => (q.path === '/api/settings' ? 'down' : [200, me({ lang: 'ko' })]);
    for (let i = 0; i < 2; i++) {
      const again = await open();
      again.ownLang();
      await again.meet();
      expect(again.state.lang).toBe('en');
      expect(bot.asked.at(-1)).toMatchObject({ path: '/api/settings', body: { lang: 'en' } });
      expect(kept.has(NOTE)).toBe(true);
    }
    bot.answer = () => [200, me({ lang: 'ko' })];
    const heard = await open();
    heard.ownLang();
    await heard.meet();
    await vi.waitFor(() => expect(kept.has(NOTE)).toBe(false));
    expect(heard.state.lang).toBe('en');
    // From now on the bot's word counts again. It may have been changed on another phone.
    const later = await open();
    later.ownLang();
    await later.meet();
    expect(later.state.lang).toBe('ko');
    // Changed twice in a row: the yes to the first change is no yes to the second.
    const answers = held();
    later.setLang('en');
    later.setLang('ko');
    await vi.waitFor(() => expect(answers).toHaveLength(2));
    answers[0].say(200, { ok: true });
    await new Promise((ok) => setTimeout(ok, 20));
    expect(kept.has(NOTE)).toBe(true);
    answers[1].say(200, { ok: true });
    await vi.waitFor(() => expect(kept.has(NOTE)).toBe(false));
    // In a browser there is nobody to be told.
    phone.inTelegram = false;
    (await open()).setLang('en');
    expect(kept.has(NOTE)).toBe(false);
  });

  it('does not wait for a silent bot, and then goes by what this phone remembers', async () => {
    vi.useFakeTimers();
    bot.answer = () => 'silence';
    kept.set('practising-v1', '1');
    const app = await open();
    const met = app.meet();
    await vi.advanceTimersByTimeAsync(3_900);
    expect(app.state.practice).toBeNull();
    await vi.advanceTimersByTimeAsync(200);
    await met;
    expect(app.state).toMatchObject({ me: null, practice: { practice: true } });
  });

  it('does without a bot whose answer makes no sense, whatever that says it is', async () => {
    const book = { cash: 5, positions: [], trail: [] };
    const odd = [
      {}, [], '<html>Your app is starting…</html>', null, { ok: true }, me({ mode: 'demo' as never }), me({ lang: 'de' as never }), { ...me(), lang: undefined }, { ...me(), practising: undefined }, me({ practising: 'yes' as never }),
      me({ payAddress: '<b>x</b>' }), me({ payAddress: 7 as never }), { ...me(), payAddress: undefined }, { ...me(), rules: undefined }, me({ rules: {} as never }), me({ rules: { ...rules, maxPerDay: '<img src=x>' as never } }),
      { ...me(), practice: undefined }, me({ practice: {} as never }), me({ practice: { ...book, cash: '5' as never } }), me({ practice: { ...book, positions: null as never } }), me({ practice: { ...book, trail: {} as never } }),
    ];
    for (const answer of odd) {
      bot.answer = () => [200, answer];
      const app = await open();
      await app.meet();
      expect([app.state.me, app.state.lang, app.state.practice], JSON.stringify(answer)).toEqual([null, 'en', null]);
      await expect(app.setRule('maxPerDay', 100), JSON.stringify(answer)).rejects.toEqual(problem('botDown'));
      expect(app.state.me).toBeNull();
    }
    for (const right of [me(), me({ lang: null }), me({ mode: 'practice', practising: true, practice: book as never, lang: 'ko' }), me({ hasAccount: true, payAddress: '3xYz' })]) {
      bot.answer = () => [200, right];
      const app = await open();
      await app.meet();
      expect([app.state.me, !!app.state.practice]).toEqual([right, right.practising]);
    }
  });

  it('asks nobody in an ordinary browser', async () => {
    phone.inTelegram = false;
    const app = await open();
    await app.meet();
    await app.startPractising();
    const again = await open();
    await again.meet();
    expect(again.state.practice).not.toBeNull();
    again.stopPractising();
    await app.meet();
    app.stopPractising();
    const third = await open();
    await third.meet();
    expect(third.state.practice).toBeNull();
    app.setLang('en');
    expect(await app.linkBot()).toBe('none');
    expect([bot.asked, app.state.me, app.notWatched()]).toEqual([[], null, false]);
  });

  it('leaves practice at once, and tells the bot later if it was silent just then', async () => {
    const app = await open();
    bot.answer = () => [200, me({ practising: true })];
    await app.startPractising();
    expect(app.state.practice).not.toBeNull();
    bot.answer = () => 'down';
    app.stopPractising();
    expect(app.state.practice).toBeNull();
    await vi.waitFor(() => expect(bot.asked.at(-1)?.body).toEqual({ do: 'off' }));
    // The bot still believes in practice. This phone knows better.
    bot.answer = (q) => [200, me({ practising: q.path === '/api/me' })];
    const again = await open();
    await again.meet();
    expect(again.state.practice).toBeNull();
    await vi.waitFor(() => expect(again.state.me?.practising).toBe(false));
    expect(kept.has('left-practice-v1')).toBe(false);
  });

  it('does not end a practice that was begun in the chat after it was left here, when only the bot’s answer had got lost', async () => {
    vi.useFakeTimers({ now: Date.UTC(2026, 11, 26) });
    try {
      const left = async () => {
        const app = await open();
        bot.answer = () => [200, me({ practising: true, practisingFor: 0 })];
        await app.startPractising();
        // The bot hears it, and the page is closed before its answer is there.
        bot.answer = () => 'down';
        app.stopPractising();
        await vi.advanceTimersByTimeAsync(3600_000);
        bot.asked = [];
      };
      const comes = async (practisingFor: number) => {
        const again = await open();
        bot.answer = (q) => [200, me({ practising: q.path === '/api/me', practisingFor })];
        await again.meet();
        await vi.advanceTimersByTimeAsync(0);
        return [again.state.practice !== null, paths()];
      };
      await left();
      expect(await comes(60_000)).toEqual([true, ['/api/me']]);
      // One that is older than the leaving is over.
      await left();
      expect(await comes(2 * 3600_000)).toEqual([false, ['/api/me', '/api/practice']]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('does not tell the bot later that practice was left when the person has gone back into it since', async () => {
    const app = await open();
    bot.answer = () => [200, me({ practising: true })];
    await app.startPractising();
    bot.answer = () => 'down';
    app.stopPractising();
    await vi.waitFor(() => expect(bot.asked.at(-1)?.body).toEqual({ do: 'off' }));
    bot.answer = () => [200, me({ practising: true })];
    await app.startPractising();
    bot.asked = [];
    const again = await open();
    await again.meet();
    expect(again.state.practice).not.toBeNull();
    expect(paths()).toEqual(['/api/me']);
  });

  it('does not change to pretend money when the person has gone on before the bot said yes, and has the bot change back', async () => {
    const app = await open();
    await app.meet();
    const answers = held();
    let there = true;
    const wish = app.startPractising(() => there);
    await vi.waitFor(() => expect(answers).toHaveLength(1));
    there = false;
    answers[0].say(200, me({ practising: true }));
    expect(await wish).toBe(false);
    expect([app.state.practice, kept.has('practising-v1')]).toEqual([null, false]);
    await vi.waitFor(() => expect(answers.map((a) => a.q.body)).toEqual([{ do: 'on' }, { do: 'off' }]));
    // Closed before the bot has heard: then it is told the next time.
    expect(kept.has('left-practice-v1')).toBe(true);
    answers[1].say(200, me());
    await vi.waitFor(() => expect([kept.has('left-practice-v1'), app.state.me?.practising]).toEqual([false, false]));
  });

  it('keeps the practice that was asked for last, even if the yes to an earlier wish comes after it', async () => {
    const app = await open();
    await app.meet();
    const answers = held();
    const given = app.startPractising(() => false);
    const meant = app.startPractising(() => true);
    await vi.waitFor(() => expect(answers).toHaveLength(2));
    answers[1].say(200, me({ practising: true }));
    expect(await meant).toBe(true);
    answers[0].say(200, me({ practising: true }));
    expect(await given).toBe(false);
    expect(app.state.practice).not.toBeNull();
    expect(answers).toHaveLength(2);
    expect(kept.has('left-practice-v1')).toBe(false);
  });

  it('takes what the bot says about the person in the order of the questions, not of the answers', async () => {
    const app = await open();
    await app.meet();
    const wallet = await app.newAccount();
    const answers = held();
    const limit = (n: number) => me({ rules: { ...rules, maxPerTrade: n } });
    const now = () => [app.state.me?.rules.maxPerTrade, app.state.me?.hasAccount];
    const [first, second, third] = [app.askBot(), app.setRule('maxPerTrade', 50), app.linkBot()];
    await vi.waitFor(() => expect(answers).toHaveLength(3));
    answers[1].say(200, limit(50));
    await second;
    expect(now()).toEqual([50, false]);
    // Asked before the limit was changed, answered after it.
    answers[0].say(200, limit(100));
    await first;
    expect(now()).toEqual([50, false]);
    answers[2].say(200, { ok: true });
    await third;
    expect(now()).toEqual([50, true]);
    // An answer that never comes, or comes broken, holds up none of those behind it.
    const [lost, next] = [app.askBot().catch((e) => e), app.askBot()];
    await vi.waitFor(() => expect(answers).toHaveLength(5));
    answers[4].say(200, me({ hasAccount: true, payAddress: wallet.payAddress }));
    await next;
    answers[3].say(502, '<html>');
    expect(await lost).toEqual(problem('botDown'));
    expect(now()).toEqual([100, true]);
    // The bot took this account, and looks after another one by the time of the next question.
    const [linked, later] = [app.linkBot(), app.askBot()];
    await vi.waitFor(() => expect(answers).toHaveLength(7));
    const about = (path: string) => answers.slice(5).find((a) => a.q.path === path)!;
    about('/api/me').say(200, me({ hasAccount: true, payAddress: 'another' }));
    await later;
    about('/api/account').say(200, { ok: true });
    await linked;
    expect(app.state.me?.payAddress).toBe('another');
  });
});

describe('the account on this phone', () => {
  it('is opened once, however often somebody presses, and found again the next time', async () => {
    const app = await open();
    await app.findAccount();
    expect(app.state).toMatchObject({ wallet: null, missing: undefined });
    const first = await app.newAccount();
    expect((await app.newAccount()).payAddress).toBe(first.payAddress);
    const again = await open();
    await again.findAccount();
    expect(again.state).toMatchObject({ kept: 'browser', wallet: { payAddress: first.payAddress } });
    // As the first version kept it. Another name or form would lock people out.
    expect(kept.get('seed-v1')).toMatch(/^0x[0-9a-f]{64}$/);
  });

  it('is known by the place that keeps its key, for what the app says of that depends on it', async () => {
    const held = new Map<string, string>();
    const place = {
      getItem: (name, cb) => cb?.(null, held.get(name) ?? null),
      setItem: (name, value, cb) => (held.set(name, value), cb?.(null, true)),
      removeItem: (name, cb) => (held.delete(name), cb?.(null, true)),
    } satisfies TelegramStorage;
    phone.stores = [['secure', place]];
    const made = await (await open()).newAccount();
    const app = await open();
    await app.findAccount();
    expect(app.state).toMatchObject({ kept: 'secure', wallet: { payAddress: made.payAddress, practice: false } });
    expect(kept.get('seed-v1')).toBeUndefined();
    // Once an account is open, none is missing.
    app.state.missing = 'silent';
    await app.openWallet(newSeed());
    expect(app.state.missing).toBeUndefined();
  });

  it('is known to be empty when its key was made here, and not when its 24 words were typed in', async () => {
    const app = await open();
    const first = await app.newAccount();
    expect(first.extent).toEqual({ made: 0, used: 0 });
    // Another window finds the account that is here by now, with all that is known of it.
    kept.set(`seen-v1-${first.payAddress.slice(-12)}`, '{"made":3,"used":1}');
    expect((await (await open()).newAccount()).extent).toEqual({ made: 3, used: 1 });
    expect((await app.secondAccount()).extent).toEqual({ made: 0, used: 0 });
    expect((await app.openWallet(newSeed())).extent).toBeUndefined();
  });

  it('is called "silent", never "none", when the place for keys does not answer', async () => {
    vi.useFakeTimers();
    const mute = () => undefined;
    phone.stores = [['secure', { getItem: mute, setItem: mute, removeItem: mute } satisfies TelegramStorage]];
    const app = await open();
    const found = app.findAccount();
    await vi.advanceTimersByTimeAsync(6_000);
    await found;
    expect(app.state).toMatchObject({ wallet: null, missing: 'silent' });
  });

  it('is not said to be gone when the place that keeps its key does not let go of it', async () => {
    const app = await open();
    const made = await app.newAccount();
    vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: () => { throw new Error('denied'); } });
    await expect(app.removeAccount(made)).rejects.toEqual(problem('keySilent'));
    expect([app.state.wallet?.payAddress, kept.has('seed-v1')]).toEqual([made.payAddress, true]);
  });

  it('is not promised when nothing on this phone keeps the key', async () => {
    const app = await open();
    vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); }, removeItem: () => undefined });
    await expect(app.newAccount()).rejects.toEqual(problem('noStorageHere'));
    expect(app.state.wallet).toBeNull();
    // A place of Telegram's that gives no answer may hold one that is only out of reach.
    vi.useFakeTimers();
    const mute = () => undefined;
    phone.stores = [['secure', { getItem: mute, setItem: mute, removeItem: mute } satisfies TelegramStorage]];
    const refused = expect(app.newAccount()).rejects.toEqual(problem('keySilent'));
    await vi.advanceTimersByTimeAsync(20_000);
    await refused;
    phone.stores = [];
    vi.useRealTimers();
    phone.inTelegram = false;
    await expect(app.newAccount()).rejects.toEqual(problem('noStorage'));
  });

  it('stands next to others: each can be opened again, and each knows by itself whether its words were checked', async () => {
    const app = await open();
    const a = await app.newAccount();
    app.setWordsChecked();
    expect(app.lastOpen(a)).toBeUndefined();
    const change = Date.now();
    const b = await app.secondAccount();
    expect(b.payAddress).not.toBe(a.payAddress);
    // Addresses tell nobody which account is which. The day each was open last does.
    expect(app.lastOpen(a)).toBeGreaterThanOrEqual(change);
    expect(app.lastOpen(b)).toBeUndefined();
    expect(app.wordsChecked()).toBe(false);
    app.setWordsChecked();
    const rest = async () => (await app.otherAccounts()).wallets;
    expect((await rest()).map((w) => w.payAddress)).toEqual([a.payAddress]);
    await app.openWallet(a.seed);
    expect(app.state.wallet!.payAddress).toBe(a.payAddress);
    expect(app.wordsChecked()).toBe(true);
    expect((await rest()).map((w) => w.payAddress)).toEqual([b.payAddress]);
    // Taking one off the phone leaves the other alone, and takes along what was noted about it.
    const [tail, others] = [a, b].map((w) => w.payAddress.slice(-12));
    for (const w of [a, b]) app.expectMoney(w.payAddress);
    // By its tail, whatever is noted under it. So a name that is added one day goes along, too.
    for (const name of ['spent-v1', 'coming-v1', 'on-its-way-v1', 'some-new-thing-v3']) for (const of of [tail, others]) kept.set(`${name}-${of}`, '{}');
    kept.set('notes-v1', JSON.stringify({ one: { kind: 'trade', at: 1, of: tail }, two: { kind: 'trade', at: 2, of: others }, old: { kind: 'trade', at: 0 } }));
    expect(app.lastOpen(b)).toBeGreaterThanOrEqual(app.lastOpen(a)!);
    await app.removeAccount(a);
    expect(app.state.wallet).toBeNull();
    expect([app.lastOpen(a), typeof app.lastOpen(b)]).toEqual([undefined, 'number']);
    const noted = kept.get('put-aside-v1')!;
    kept.set('put-aside-v1', noted.replace(/:\d+/, ':"soon"'));
    expect([kept.get('put-aside-v1'), app.lastOpen(b)]).toEqual([expect.stringContaining('soon'), undefined]);
    kept.set('put-aside-v1', noted);
    expect([...kept].filter(([name, value]) => `${name}${value}`.includes(tail))).toEqual([]);
    expect(Object.keys(JSON.parse(kept.get('notes-v1')!))).toEqual(['two']);
    expect(['expecting-v1', 'spent-v1', 'coming-v1', 'on-its-way-v1', 'some-new-thing-v3'].filter((name) => !kept.has(`${name}-${others}`))).toEqual([]);
    const [left] = await rest();
    await app.openWallet(left.seed);
    expect(app.state.wallet!.payAddress).toBe(b.payAddress);
    expect(app.wordsChecked()).toBe(true);
  });

  it('is not changed or removed while a step is on its way, and takes what is open about it along', async () => {
    const app = await open();
    const a = await app.newAccount();
    let end!: (e: unknown) => void;
    const paid = { symbol: 'USDT', amount: 10 };
    app.job.start({ what: { kind: 'buy', paid, got: { symbol: 'PEPE', amount: 1 } }, practice: false, account: a.payAddress }, async (_step, { handing }) => {
      await handing!({ used: ['u'], made: ['m'] });
      return new Promise((_, not) => (end = not));
    });
    await vi.waitFor(() => expect(end).toBeDefined());
    for (const change of [() => app.secondAccount(), () => app.openWallet(a.seed), () => app.removeAccount(a)]) await expect(change()).rejects.toEqual(problem('busy'));
    end(new app.PendingError(''));
    await vi.waitFor(() => expect(app.job.job()?.end).toMatchObject({ pending: true }));
    // Nobody knows yet how it ended. That is a matter of the first account, not of the second.
    await app.secondAccount();
    expect(app.job.job()).toBeUndefined();
    await app.openWallet(a.seed);
    expect(app.job.job()).toMatchObject({ account: a.payAddress, what: { paid }, end: { pending: true } });
    await app.removeAccount(a);
    expect(app.job.job()).toBeUndefined();
  });
});

describe('a page that another bot has opened', () => {
  // Telegram keeps its storages apart for each bot. What this page lays there would lie in the drawer of that bot.
  it('keeps no key, and is told to close', async () => {
    const drawer = new Map<string, string>();
    phone.stores = [['secure', {
      getItem: (k: string, cb: (e: null, v: string | null) => void) => cb(null, drawer.get(k) ?? null),
      setItem: (k: string, v: string, cb: (e: null, ok: boolean) => void) => (drawer.set(k, v), cb(null, true)),
      removeItem: (k: string, cb: (e: null, ok: boolean) => void) => (drawer.delete(k), cb(null, true)),
    }]];
    const app = await open();
    let told = 0;
    app.talk.whenForeign(() => told++);
    const lies = () => [...kept.keys(), ...drawer.keys()].filter((k) => k.startsWith('seed'));
    for (const [answer, code] of [[[401, { error: 'bad-signature' }], 'otherBot'], [[401, { error: 'expired' }], 'signedOut'], [[503, '<html>'], 'botDown']] as Array<[[number, unknown], string]>) {
      bot.answer = () => answer;
      await app.meet();
      told = 0;
      for (const make of [() => app.newAccount(), () => app.openWallet(newSeed())]) await expect(make(), code).rejects.toEqual(problem(code));
      expect([app.state.wallet, lies(), told > 0]).toEqual([null, [], code === 'otherBot']);
    }
    // Nor while it is not known whose page this is.
    bot.answer = () => 'down';
    await expect(app.newAccount()).rejects.toEqual(problem('botDown'));
    expect(lies()).toEqual([]);
    bot.answer = () => [200, me()];
    await app.newAccount();
    expect([app.state.kept, lies()]).toEqual(['secure', ['seed-v1-in', 'seed-v1']]);
    // Known once, the bot need not be there for the next account.
    bot.answer = () => 'down';
    await app.secondAccount();
    expect(told).toBe(0);
  });

  it('is no matter in a browser, where there is no bot and no drawer', async () => {
    phone.inTelegram = false;
    const app = await open();
    await app.newAccount();
    expect([bot.asked, app.state.kept]).toEqual([[], 'browser']);
  });
});

describe('what the bot may watch', () => {
  const linked = (q: Asked): [number, unknown] => (q.path === '/api/account' ? [200, { ok: true }] : [200, me()]);

  it('is this account, with view-only keys and never the one that signs', async () => {
    bot.answer = linked;
    const app = await open();
    await app.meet();
    const wallet = await app.newAccount();
    expect(app.notWatched()).toBe(true);
    expect(await app.linkBot()).toBe('linked');
    const { body } = bot.asked.at(-1)!;
    expect(Object.keys(body).sort()).toEqual(['backedUp', 'depositAddress', 'payAddress', 'replace', 'viewKeys']);
    // Nobody has written down the words of an account that is this new, and the bot will say so.
    expect(body).toMatchObject({ backedUp: false, replace: false });
    const said = JSON.stringify(body).toLowerCase();
    const secrets = [wallet.seed, wallet.keyring.authorityKeyPair.privateKey].map((x) => Buffer.from(x as unknown as Uint8Array).toString('hex'));
    for (const secret of secrets) {
      expect(secret).toHaveLength(64);
      expect(said).not.toContain(secret);
    }
    expect([app.botWatches(), app.notWatched()]).toEqual([true, false]);
  });

  it('is not taken from an account it watches already, unless the person says so', async () => {
    bot.answer = (q) => (q.path === '/api/account' ? (q.body.replace ? [200, { ok: true }] : [409, { error: 'account-exists', payAddress: 'an-older-one' }]) : [200, me()]);
    const app = await open();
    await app.meet();
    await app.newAccount();
    expect(await app.linkBot()).toBe('other');
    expect([app.otherWatched(), app.botWatches()]).toEqual(['an-older-one', false]);
    // Now it is known, and the keys stay here instead of being sent just to be refused.
    const before = bot.asked.length;
    expect(await app.linkBot()).toBe('other');
    expect(bot.asked).toHaveLength(before);
    expect(await app.linkBot(true)).toBe('linked');
    expect(app.otherWatched()).toBeUndefined();
  });

  it('is refused for a reason, and that reason is what the person hears', async () => {
    const app = await open();
    await app.newAccount();
    for (const [answer, code] of [
      // Telegram's sign-in is good for a day. "Slow" would send somebody into trying for ever.
      [[401, { error: 'expired' }], 'signedOut'],
      [[429, { error: 'slow-down' }], 'tooMany'],
      [[502, {}], 'botDown'],
    ] as Array<[[number, unknown], string]>) {
      bot.answer = () => answer;
      await expect(app.linkBot()).rejects.toMatchObject({ problem: { code } });
    }
    expect(app.botWatches()).toBe(false);
  });

  it('gets nothing where the bot only does practice', async () => {
    bot.answer = () => [200, me({ mode: 'practice' })];
    const app = await open();
    await app.meet();
    await app.newAccount();
    expect([await app.linkBot(), app.notWatched(), paths()]).toEqual(['none', false, ['/api/me']]);
  });

  it('is offered again when the bot did not take it, and no more after a no, for each account by itself', async () => {
    const app = await open();
    const first = await app.newAccount();
    bot.answer = () => 'down';
    await app.linkQuietly();
    bot.answer = linked;
    /** The app is opened again, and says whether it still offers this. */
    const again = async () => {
      const next = await open();
      const before = bot.asked.length;
      await Promise.all([next.meet(), next.findAccount()]);
      // Nothing is made up for behind the person's back: the bot hears no more than hello.
      expect(bot.asked.slice(before).map((q) => q.path)).toEqual(['/api/me']);
      return next;
    };
    const second = await again();
    expect([second.botWatches(), second.notWatched()]).toEqual([false, true]);
    await second.linkBot();
    expect([second.botWatches(), second.notWatched()]).toEqual([true, false]);
    await second.unlinkBot();
    expect(bot.asked.at(-1)).toMatchObject({ path: '/api/unwatch', method: 'POST' });
    const third = await again();
    expect([third.botWatches(), third.notWatched()]).toEqual([false, false]);
    // That was said of this account. Another one is a question of its own, and does not undo the answer.
    await third.secondAccount();
    expect(third.notWatched()).toBe(true);
    third.leaveUnlinked();
    expect(third.notWatched()).toBe(false);
    await third.openWallet(first.seed);
    expect(third.notWatched()).toBe(false);
    // Somebody else's Telegram did not say no.
    phone.user = '8';
    expect(third.notWatched()).toBe(true);
    phone.user = '7';
    // Taken off this phone and brought back, it begins anew.
    await third.removeAccount(third.state.wallet!);
    await third.openWallet(first.seed);
    expect(third.notWatched()).toBe(true);
  });

  it('hears that the 24 words are safe, so that it does not send the person there', async () => {
    bot.answer = linked;
    const app = await open();
    await app.meet();
    await app.newAccount();
    app.setWordsChecked();
    await app.linkBot();
    expect(bot.asked.at(-1)!.body).toMatchObject({ backedUp: true });
  });

  it('is not believed in a browser just because the bot says so: there, anybody can open this page in their own name', async () => {
    const app = await open();
    const wallet = await app.newAccount();
    bot.answer = () => [200, me({ hasAccount: true, payAddress: wallet.payAddress })];
    await app.askBot();
    expect(app.botWatches()).toBe(false);
    // Inside Telegram's own storage the key can only be there for this very person.
    app.state.kept = 'secure';
    expect(app.botWatches()).toBe(true);
    // The keys were given to one person. Somebody else's sign-in is not them.
    app.leaveUnlinked();
    expect(app.botWatches()).toBe(true);
    phone.user = '8';
    expect(app.botWatches()).toBe(false);
  });
});

describe('what the bot answers', () => {
  it('becomes something a person can act on', async () => {
    const { talk } = await open();
    for (const [answer, expected] of [
      [[401, { error: 'expired' }], { code: 'signedOut' }],
      [[429, {}], { code: 'tooMany' }],
      [[409, { error: 'no-price' }], { code: 'noQuote' }],
      [[503, { error: 'not-told' }], { code: 'digitsLost' }],
      [[409, { error: 'refused', text: 'Over your limit' }], { code: 'refused', text: 'Over your limit' }],
      [[502, '<html>Bad gateway</html>'], { code: 'botDown', status: 502 }],
    ] as Array<[[number, unknown], object]>) {
      bot.answer = () => answer;
      await expect(talk.ask('/api/x', {})).rejects.toMatchObject({ problem: expected });
    }
  });

  it('is blamed on the phone’s own connection only where the phone itself says that it has none', async () => {
    const { talk } = await open();
    const { diagnostics } = await import('../miniapp/src/log.js');
    bot.answer = () => 'down';
    const said = [];
    for (const navigator of [undefined, {}, { onLine: true }, { onLine: false }]) {
      vi.stubGlobal('navigator', navigator);
      said.push(await talk.ask('/api/x').catch(String));
    }
    expect(said).toEqual(['Trouble: botDown 503', 'Trouble: botDown 503', 'Trouble: botDown 503', 'TypeError: Failed to fetch']);
    // Why there was no answer stands in the log.
    expect(diagnostics()).toContain('/api/x -> no answer: TypeError: Failed to fetch');
  });

  it('is asked for in a way that lasts when the app is closed in the same moment, if there is something to tell the bot', async () => {
    const { talk } = await open();
    const sent: RequestInit[] = [];
    vi.stubGlobal('fetch', (input: string, init: RequestInit) => (sent.push(init), served(input, init)));
    await talk.ask('/api/me');
    await talk.ask('/api/sent', { order: 'abcdef' });
    expect(sent.map(({ method, keepalive }) => [method, keepalive])).toEqual([['GET', false], ['POST', true]]);
  });

  it('is not all that the log knows: what nobody has caught stands there, too', async () => {
    const [{ diagnostics }, { logTheUnforeseen }] = [await import('../miniapp/src/log.js'), await import('../miniapp/src/trouble.js')];
    const page = new EventTarget();
    logTheUnforeseen(page as unknown as Window);
    page.dispatchEvent(Object.assign(new Event('error'), { error: new RangeError('too deep') }));
    page.dispatchEvent(Object.assign(new Event('error'), { message: 'Script error.' }));
    page.dispatchEvent(Object.assign(new Event('unhandledrejection'), { reason: `it was 0x${'ab'.repeat(32)}` }));
    // And of a key, not more than its beginning.
    expect(diagnostics().split('\n').slice(-3).map((l) => l.slice(13))).toEqual(['unforeseen: RangeError: too deep', 'unforeseen: Script error.', 'unforeseen: it was 0xababab…']);
  });

  it('is waited for fifteen seconds when it is needed, and four when it is not', async () => {
    vi.useFakeTimers();
    bot.answer = () => 'silence';
    const { talk } = await open();
    const needed = talk.ask('/api/x').catch((e) => e.problem);
    let soon: unknown = 'waiting';
    void talk.askSoon('/api/limit', {}).then((x) => (soon = x));
    await vi.advanceTimersByTimeAsync(4_100);
    expect(soon).toBeUndefined();
    await vi.advanceTimersByTimeAsync(11_000);
    expect(await needed).toEqual({ code: 'botDown', status: 503 });
  });
});

describe('in the phone’s browser, where the address says who has opened the page', () => {
  beforeEach(() => void Object.assign(phone, { inTelegram: false, login: 'id=7&hash=ab' }));

  it('the bot is asked in the name of that sign-in, and pretend money lies with the bot', async () => {
    const app = await open();
    await app.meet();
    expect(bot.asked.at(-1)).toMatchObject({ path: '/api/me', method: 'GET', headers: { 'x-telegram-login': 'id=7&hash=ab' } });
    expect(bot.asked.at(-1)!.headers).not.toHaveProperty('x-telegram-init-data');
    expect(await app.startPractising()).toBe(true);
    expect(bot.asked.at(-1)).toMatchObject({ path: '/api/practice', method: 'POST', body: { do: 'on' } });
  });

  it('an account is shown to the bot only with the digits from the chat, for this link may be somebody else’s', async () => {
    const app = await open();
    const wallet = await app.newAccount();
    expect(app.needsDigits).toBe(true);
    await app.askForDigits();
    expect(paths().at(-1)).toBe('/api/code');
    bot.answer = (q) => (q.body?.code === '0042' ? [200, { ok: true }] : [401, { error: q.body?.code ? 'wrong-code' : 'no-code' }]);
    await expect(app.linkBot(false, '1111')).rejects.toEqual(problem('wrongDigits'));
    await expect(app.linkBot()).rejects.toEqual(problem('digitsOver'));
    expect(app.botWatches()).toBe(false);
    app.state.me = me();
    expect(await app.linkBot(false, '0042')).toBe('linked');
    expect(app.state.me).toMatchObject({ hasAccount: true, payAddress: wallet.payAddress });
    expect(app.botWatches()).toBe(true);
    // None of this is a reason to forget who is here.
    expect(phone.forgotten).toBe(false);
  });

  it('a sign-in that the bot does not take, or no longer, is forgotten, and the person hears what to do', async () => {
    for (const [error, code] of [['expired', 'signedOut'], ['bad-signature', 'otherBot'], ['malformed', 'signedOut']] as const) {
      phone.forgotten = false;
      const app = await open();
      bot.answer = () => [401, { error }];
      await expect(app.askBot(), error).rejects.toMatchObject({ problem: { code } });
      expect(phone.forgotten, error).toBe(true);
    }
    // The bot knows who is here. It only wants them to have signed in a moment ago, before it shows an account to somebody new.
    phone.forgotten = false;
    const later = await open();
    bot.answer = () => [401, { error: 'not-fresh' }];
    await expect(later.askBot()).rejects.toMatchObject({ problem: { code: 'signedOut' } });
    expect(phone.forgotten).toBe(false);
    // Nobody has said who is here: they did not agree to it, or came by themselves.
    phone.login = undefined;
    const app = await open();
    bot.answer = () => [401, { error: 'expired' }];
    await expect(app.talk.ask('/api/order/abcdef')).rejects.toEqual(problem('signedIn'));
  });
});

describe('the balance on the screen', () => {
  const empty: Balances = { chain, bySymbol: new Map(), owned: new Map(), unspent: [], own: new Map(), synced: true, settling: false, torn: false, past: [], costs: new Map() };
  /** An account in which everything can be used. */
  const holds = (...units: Array<[string, bigint]>) => ({ bySymbol: new Map(units), owned: new Map(units) });
  /** An account whose readings the test decides. */
  function played(app: Awaited<ReturnType<typeof open>>, cash = 0, pepe = 0, payAddress = 'a-hidden-account') {
    const wallet = {
      payAddress,
      proof: 'shows that it holds the account',
      learnOf: vi.fn((_known: readonly string[]) => undefined),
      forServer: () => ({ payAddress, depositAddress: wallet.depositAddresses[0]!, viewKeys: {} }),
      depositAddresses: [`0x${'d'.repeat(40)}`],
      depositNo: 0,
      knowsAddresses: true,
      findAddresses: vi.fn(async (_token: unknown, _known?: readonly string[]) => false),
      moneyAt: async (_: unknown, isDust: (units: bigint) => boolean, only?: number) => {
        const { tokenBalance: units } = await wallet.waiting(only);
        return isDust(units) ? undefined : { no: only ?? 0, units };
      },
      chain: vi.fn(async () => chain),
      balances: vi.fn(async (): Promise<Balances> => ({ ...empty, ...holds(...([['USDT', cash], ['PEPE', pepe]] as const).flatMap(([symbol, n]): Array<[string, bigint]> => (n ? [[symbol, toUnits(String(n), 18)]] : []))) })),
      waiting: vi.fn(async (_no?: number) => ({ tokenBalance: 0n, gasBalance: 0n, allowance: 0n, approvalCost: 0n })),
    };
    app.state.wallet = wallet as unknown as Wallet;
    return wallet;
  }

  it('is read again when it is old or something has changed, and is then said to be behind', async () => {
    vi.useFakeTimers();
    const app = await open();
    const wallet = played(app, 10);
    const [a, b] = await Promise.all([app.look(3000), app.look(3000)]);
    expect(a).toBe(b);
    expect(a.picture.total).toBe(10);
    await vi.advanceTimersByTimeAsync(2_000);
    await app.look(3000);
    expect(wallet.balances).toHaveBeenCalledTimes(1);
    app.balancesChanged();
    // It fits neither the time before the step nor the one after it: so nobody says how much of it is tied up.
    expect(app.lastLook()?.bal).toMatchObject({ settling: true, torn: true });
    // Until the new reading is there, the old one stays on the screen. It does not go blank.
    const next = app.look(3000);
    expect(app.lastLook()?.picture.total).toBe(10);
    await next;
    expect([wallet.balances.mock.calls.length, app.lastLook()?.bal.settling]).toEqual([2, false]);
    // A reading that failed is not kept.
    wallet.balances.mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await vi.advanceTimersByTimeAsync(4_000);
    await expect(app.look(3000)).rejects.toThrow();
    expect(app.lastLook()?.picture.total).toBe(10);
    await app.look(3000);
    expect(wallet.balances).toHaveBeenCalledTimes(4);
    // A clock that is put back does not keep it new for hours.
    vi.setSystemTime(Date.now() - 3 * 3600_000);
    await app.look(3000);
    expect(wallet.balances).toHaveBeenCalledTimes(5);
    // Another account starts from nothing, also while its first reading is on its way.
    played(app, 5);
    const first = app.look(3000);
    expect(app.lastLook()).toBeUndefined();
    await first;
    expect(app.lastLook()?.picture.total).toBe(5);
  });

  it('shows how things were before a step or how they are after it, and never a mixture of the two', async () => {
    const [cash, pepe] = [(n: number): [string, bigint] => ['USDT', toUnits(String(n), 18)], (n: number): [string, bigint] => ['PEPE', toUnits(String(n), 18)]];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => json(String(input).includes('dexscreener') ? [{ baseToken: { address: chain.tokens.find((x) => x.symbol === 'PEPE')!.address }, priceUsd: '0.5', liquidity: { usd: 9 }, priceChange: { h1: 1, h24: 2 } }] : []));
    const app = await open();
    const wallet = played(app, 100);
    const reads = async (part: Partial<Balances>) => {
      wallet.balances.mockResolvedValue({ ...empty, ...part });
      app.balancesChanged();
      const { bal, picture, usable } = await app.look();
      expect(app.lastLook()!.bal).toBe(bal);
      return [picture.total, picture.tied, picture.holdings.map((h) => [h.symbol, h.amount, h.free]), usable.holdings.map((h) => [h.symbol, h.amount])];
    };
    const past = [{ kind: 'in' as const, at: 1, got: { symbol: 'USDT', amount: 100 } }];
    expect(await reads({ ...holds(cash(100)), past })).toEqual([100, 0, [['USDT', 100, 100]], [['USDT', 100]]]);
    // Handed over: the whole record is tied up, though only a part of it is spent.
    expect(await reads({ owned: new Map([cash(100)]), bySymbol: new Map([cash(30)]), settling: true, past })).toEqual([100, 70, [['USDT', 100, 30]], [['USDT', 30]]]);
    // Through, and what it has made is not there yet. The money would seem to be gone.
    expect(await reads({ ...holds(cash(30)), settling: true, torn: true })).toEqual([100, 70, [['USDT', 100, 30]], [['USDT', 30]]]);
    expect([app.lastLook()!.bal.past, app.lastLook()!.seen.past]).toEqual([[], past]);
    // Somebody has sent a coin in the meantime. It is not on the screen yet, but it can be sold already, and it has its price.
    expect(await reads({ ...holds(cash(30), pepe(5)), settling: true, torn: true })).toEqual([100, 70, [['USDT', 100, 30]], [['USDT', 30], ['PEPE', 5]]]);
    expect((await app.look(3000)).usable.holdings[1]).toMatchObject({ price: 0.5, value: 2.5 });
    // And now it is.
    expect(await reads(holds(cash(80), pepe(39)))).toEqual([99.5, 0, [['USDT', 80, 80], ['PEPE', 39, 39]], [['USDT', 80], ['PEPE', 39]]]);
    // A coin is tied up at what it is worth.
    expect(await reads({ owned: new Map([cash(80), pepe(39)]), bySymbol: new Map([cash(80), pepe(9)]), settling: true })).toEqual([99.5, expect.closeTo(15, 9), [['USDT', 80, 80], ['PEPE', 39, 9]], [['USDT', 80], ['PEPE', 9]]]);

    // Opened in the middle of it, there is nothing better to show, and nothing from somebody else's account either.
    played(app, 0, 0, 'another').balances.mockResolvedValue({ ...empty, ...holds(cash(30)), settling: true, torn: true });
    expect((await app.look()).picture).toMatchObject({ total: 30, tied: 0 });
  });

  it('knows which coins on offer have moved most in a day, up or down', async () => {
    const market = { PEPE: { price: 1, day: -4 }, TSLAB: { price: 2, day: 3.9, hour: 1 }, FLOKI: { price: 3 }, WBNB: { price: 4, day: 11 }, USDT: { price: 1, day: 50 }, NVDAB: { price: 5, day: 0.1 } };
    const without = { ...chain, tokens: chain.tokens.map((x) => (x.symbol === 'WBNB' ? { ...x, swapProviders: [] } : x)) };
    expect(moversOf(chain, market).map((q) => [q.symbol, q.day, q.hour])).toEqual([['WBNB', 11, undefined], ['PEPE', -4, undefined], ['TSLAB', 3.9, 1], ['NVDAB', 0.1, undefined]]);
    expect(moversOf(without, market).map((q) => q.symbol)).toEqual(['PEPE', 'TSLAB', 'NVDAB']);
    expect(moversOf(chain, {})).toEqual([]);
  });

  it('asks for the same prices whether there are coins, only money or nothing at all in it', async () => {
    const asked: string[] = [];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      if (String(input).includes('dexscreener')) asked.push(String(input));
      return json([]);
    });
    const seen: string[] = [];
    for (const [cash, pepe] of [[0, 0], [10, 0], [10, 1000]]) {
      const app = await open();
      played(app, cash, pepe);
      asked.length = 0;
      await app.look();
      await vi.waitFor(() => expect(asked.length).toBeGreaterThan(1));
      seen.push(asked.join(' '));
    }
    expect(new Set(seen).size).toBe(1);
    // While the account is still being read, too, where this phone knows already what can be traded.
    const early = await open();
    Object.assign(played(early), { likely: chain, balances: () => new Promise(() => undefined) });
    asked.length = 0;
    void early.look();
    await vi.waitFor(() => expect(asked.join(' ')).toBe(seen[0]));
    // Nobody waits for prices that nothing on the screen needs.
    vi.stubGlobal('fetch', () => new Promise(() => undefined));
    const app = await open();
    played(app, 10);
    const soon = await Promise.race([app.look(), new Promise<undefined>((ok) => setTimeout(ok, 700))]);
    expect(soon?.picture.total).toBe(10);
    // Nor for one that nobody can name.
    app.balancesChanged();
    played(app, 10).balances.mockResolvedValue({ ...empty, ...holds(['USDT', toUnits('10', 18)], [`0x${'5a'.repeat(20)}`, 7n]) });
    const again = await Promise.race([app.look(), new Promise<undefined>((ok) => setTimeout(ok, 700))]);
    expect(again?.picture.holdings).toHaveLength(2);
  });

  it('holds a coin that is on no list, too, but asks nobody for its price, and makes up nothing', async () => {
    const [contract, asked] = [`0x${'5a'.repeat(20)}`, [] as string[]];
    vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
      asked.push(String(input));
      return json([]);
    });
    const app = await open();
    const wallet = played(app, 10);
    wallet.balances.mockResolvedValue({ ...empty, ...holds(['USDT', toUnits('10', 18)], [contract, 7n], ['PEPE', toUnits('5', 18)]) });
    const { picture } = await app.look();
    expect(picture).toMatchObject({ total: 10, unpriced: true });
    expect(picture.holdings.map((h) => [h.symbol, h.price, h.value, h.cost])).toEqual([['USDT', 1, 10, undefined], [contract, undefined, undefined, undefined], ['PEPE', undefined, undefined, undefined]]);
    await vi.waitFor(() => expect(asked.length).toBeGreaterThan(1));
    expect(asked.join(' ').toLowerCase()).not.toContain('5a5a5a5a');
    // Wherever a step with it is told, there is no number either.
    expect([leg(7e-18, contract), leg(10, 'USDT')]).toEqual(['? 0x5a5a…5a5a', '10 USDT']);
    // Whoever looks goes by the settings that this reading was made with, not by those of another question.
    const other = { ...chain, tokens: [...chain.tokens.map((t) => (t.symbol === 'PEPE' ? { ...t, swapProviders: [] } : t)), { ...usdt, symbol: 'NEWCOIN', address: contract }] };
    wallet.balances.mockResolvedValue({ ...empty, chain: other, ...holds(['NEWCOIN', toUnits('5', 18)], ['USDT', 1n], ['PEPE', 1n], [`0x${'5b'.repeat(20)}`, 7n]) });
    app.balancesChanged();
    const next = await app.look();
    expect(next.chain).toBe(other);
    expect(next.picture.holdings.map((h) => [h.symbol, isTraded(h)])).toEqual([['USDT', false], ['NEWCOIN', true], ['PEPE', false], [`0x${'5b'.repeat(20)}`, false]]);
    expect(wallet.chain).not.toHaveBeenCalled();
  });

  it('is not asked for at the deposit address without a reason, because whoever answers learns of the interest', async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000 });
    const app = await open();
    const rich = played(app, 10);
    await app.lookForMoney(await app.look());
    expect(rich.waiting).not.toHaveBeenCalled();
    const { payAddress } = app.state.wallet!;
    app.expectMoney(payAddress);
    rich.waiting.mockResolvedValue({ tokenBalance: toUnits('25', 18), gasBalance: 0n, allowance: 0n, approvalCost: 0n });
    await app.lookForMoney(await app.look());
    expect([app.arrived(), app.arrivedAt()]).toEqual([toUnits('25', 18), rich.depositAddresses[0]]);
    // At most once a minute.
    await app.lookForMoney(await app.look());
    expect(rich.waiting).toHaveBeenCalledTimes(1);
    app.moneyMovedIn(payAddress);
    expect(app.arrived()).toBe(0n);
    // The deposit screen was looked at once more. Crumbs are not worth a word.
    app.expectMoney(payAddress);
    await vi.advanceTimersByTimeAsync(61_000);
    rich.waiting.mockResolvedValue({ tokenBalance: 10n ** 15n, gasBalance: 0n, allowance: 0n, approvalCost: 0n });
    await app.lookForMoney(await app.look());
    expect([rich.waiting.mock.calls.length, app.arrived()]).toEqual([2, 0n]);
    await vi.advanceTimersByTimeAsync(3 * 86_400_000);
    await app.lookForMoney(await app.look());
    expect(rich.waiting).toHaveBeenCalledTimes(2);
    // An empty account is waiting for money by itself.
    const poor = played(app, 0, 0, 'another-account');
    await app.lookForMoney(await app.look());
    expect(poor.waiting).toHaveBeenCalledTimes(1);
  });

  it('is asked of the bot first, which looks at everybody\'s addresses at once, and of a node only when that is not enough', async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000 });
    const app = await open();
    const wallet = played(app, 10);
    const [mine] = wallet.depositAddresses as [string];
    const all = { known: [mine], seen: [mine], holding: [] as string[], ago: 20_000 };
    let word: unknown = all;
    const asked: Array<{ path: string; body: unknown }> = [];
    bot.answer = ({ path, body }) => (asked.push({ path, body }), [200, word]);
    app.state.me = me({ hasAccount: true, payAddress: wallet.payAddress }) as never;
    app.state.kept = 'secure';
    const says = async (other: unknown = all) => ((word = other), app.botSays(app.state.wallet!));
    // It shows that it holds the account, and names no address.
    expect([await says(), asked]).toEqual([{ says: 'nothing' }, [{ path: '/api/arrived', body: { proof: wallet.proof } }]]);
    expect(JSON.stringify(asked)).not.toContain(mine);
    // On the home screen too: no node hears of the address.
    app.expectMoney(wallet.payAddress);
    await app.lookForMoney(await app.look());
    expect([wallet.waiting.mock.calls.length, app.arrived()]).toEqual([0, 0n]);
    // Something has come: the phone looks for itself, and only there.
    expect(await says({ ...all, holding: [mine] })).toEqual({ says: 'look', no: 0 });
    // A look that is old, an answer that makes no sense, and a bot that knows of none.
    for (const other of [{ ...all, ago: 90_000 }, { ...all, ago: undefined }, { ...all, holding: undefined }, { ...all, seen: 'all' }, { ...all, known: [1] }, {}]) expect(await says(other), JSON.stringify(other)).toEqual({ says: 'look' });
    // And once in ten minutes in any case: the bot may be wrong. The screen asks every few seconds, and that does not put it off. Until a node has answered, it is not believed again.
    for (let i = 0; i < 118; i++, await vi.advanceTimersByTimeAsync(5000)) expect(await says(), `after ${i * 5} s`).toEqual({ says: 'nothing' });
    await vi.advanceTimersByTimeAsync(11_000);
    expect([await says(), await says()]).toEqual([{ says: 'look', no: 0 }, { says: 'look', no: 0 }]);
    app.hasLooked();
    expect(await says()).toEqual({ says: 'nothing' });
    // A look from the home screen is one as well.
    await vi.advanceTimersByTimeAsync(10 * 60_000 + 1000);
    expect(await says()).toEqual({ says: 'look', no: 0 });
    await app.lookForMoney(await app.look());
    expect([wallet.waiting.mock.calls, await says()]).toEqual([[[0]], { says: 'nothing' }]);
    // A bot that does not watch this account is not asked.
    asked.length = 0;
    app.state.me = null;
    expect([await says(), await app.knownToBot(app.state.wallet!), asked]).toEqual([{ says: 'look' }, undefined, []]);
  });

  it('is asked of a bot that hears first which addresses there are, once, and that says which another phone has made', async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000 });
    const app = await open();
    const wallet = played(app);
    const [mine, next] = [wallet.depositAddresses[0]!, `0x${'e'.repeat(40)}`];
    const asked: string[] = [];
    let known = [mine];
    bot.answer = ({ path }) => (asked.push(path), [200, path === '/api/arrived' ? { known, seen: known, holding: [], ago: 1000 } : {}]);
    app.state.me = me({ hasAccount: true, payAddress: wallet.payAddress }) as never;
    app.state.kept = 'secure';
    // It knows them all.
    await app.botSays(app.state.wallet!);
    expect(asked).toEqual(['/api/arrived']);
    // One that was made here without its hearing of it: it is told, and not at each question.
    wallet.depositAddresses.push(next);
    for (let i = 0; i < 3; i++) await app.botSays(app.state.wallet!);
    await vi.advanceTimersByTimeAsync(100);
    expect(asked.filter((x) => x !== '/api/arrived')).toEqual(['/api/account']);
    // What it knows and this phone does not is handed to the account.
    known = [mine, next, 'one more'];
    await app.botSays(app.state.wallet!);
    expect(wallet.learnOf.mock.lastCall).toEqual([known]);
  });

  it('is waited for anew after the bot was started again', async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000 });
    const app = await open();
    const wallet = played(app);
    const all = wallet.depositAddresses;
    let seen: string[] = [];
    bot.answer = () => [200, { known: all, seen, holding: [], ago: 1000 }];
    app.state.me = me({ hasAccount: true, payAddress: wallet.payAddress }) as never;
    app.state.kept = 'secure';
    const says = () => app.botSays(app.state.wallet!);
    expect(await says()).toEqual({ says: 'soon' });
    seen = all;
    expect(await says()).toEqual({ says: 'nothing' });
    // An hour later it has just begun, and has seen nobody's yet. It takes another moment.
    app.hasLooked();
    await vi.advanceTimersByTimeAsync(3_600_000);
    seen = [];
    expect(await says()).toEqual({ says: 'soon' });
    await vi.advanceTimersByTimeAsync(46_000);
    expect(await says()).toEqual({ says: 'look' });
  });

  it('is waited for a while where the bot has not come to an address yet that was made a moment ago', async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000 });
    const app = await open();
    const wallet = played(app);
    const [mine, next] = [wallet.depositAddresses[0]!, `0x${'e'.repeat(40)}`];
    let word: object = { known: [mine], seen: [], holding: [] };
    bot.answer = () => [200, word];
    app.state.me = me({ hasAccount: true, payAddress: wallet.payAddress }) as never;
    app.state.kept = 'secure';
    // Nobody has looked yet. The home screen asks no node, and tries again soon.
    await app.lookForMoney(await app.look());
    expect([await app.botSays(app.state.wallet!), wallet.waiting.mock.calls.length]).toEqual([{ says: 'soon' }, 0]);
    word = { known: [mine], seen: [mine], holding: [mine], ago: 1000 };
    wallet.waiting.mockResolvedValue({ tokenBalance: toUnits('25', 18), gasBalance: 0n, allowance: 0n, approvalCost: 0n });
    await vi.advanceTimersByTimeAsync(16_000);
    await app.lookForMoney(await app.look());
    expect([wallet.waiting.mock.calls, app.arrived()]).toEqual([[[0]], toUnits('25', 18)]);
    // What the phone has seen itself stays, whatever an older look of the bot's says.
    word = { known: [mine], seen: [mine], holding: [], ago: 80_000 };
    await vi.advanceTimersByTimeAsync(61_000);
    await app.lookForMoney(await app.look());
    // It looks again where it lies, and nowhere else.
    expect([app.arrived(), wallet.waiting.mock.calls]).toEqual([toUnits('25', 18), [[0], [0]]]);
    // One address more: the bot has all but this one. After three quarters of a minute the phone stops waiting.
    wallet.depositAddresses.push(next);
    expect(await app.botSays(app.state.wallet!)).toEqual({ says: 'soon' });
    await vi.advanceTimersByTimeAsync(44_000);
    expect(await app.botSays(app.state.wallet!)).toEqual({ says: 'soon' });
    await vi.advanceTimersByTimeAsync(2000);
    expect(await app.botSays(app.state.wallet!)).toEqual({ says: 'look' });
  });

  it('is asked of the bot again where an answer has not come, and of a node only when none has come for a while', async () => {
    vi.useFakeTimers({ now: 1_800_000_000_000 });
    const app = await open();
    const wallet = played(app);
    const all = { known: wallet.depositAddresses, seen: wallet.depositAddresses, holding: [], ago: 1000 };
    app.state.me = me({ hasAccount: true, payAddress: wallet.payAddress }) as never;
    app.state.kept = 'secure';
    /** One look after the other, five seconds apart: in each the bot answers, says something odd, or says nothing. */
    const says = async (...how: Array<'yes' | 'odd' | 'down' | 'page'>) => {
      const heard: string[] = [];
      for (const x of how) {
        // A page of somebody else in front of the bot is no answer of its.
        bot.answer = () => (x === 'down' ? 'down' : [200, x === 'yes' ? all : x === 'page' ? 'yes' : {}]);
        heard.push((await app.botSays(app.state.wallet!)).says);
        await vi.advanceTimersByTimeAsync(5000);
      }
      return heard.join();
    };
    expect(await says('down', 'down', 'yes', 'down', 'page', 'down', 'down', 'down')).toBe('slow,slow,nothing,slow,slow,slow,look,look');
    // An answer that tells nothing is one all the same: there is nothing to wait for.
    expect(await says('yes', 'down', 'down', 'odd', 'down', 'down', 'down', 'down')).toBe('nothing,slow,slow,look,slow,slow,slow,look');
    // The home screen asks no node either, and tries again soon.
    expect(await says('yes')).toBe('nothing');
    bot.answer = () => 'down';
    await app.lookForMoney(await app.look());
    expect(wallet.waiting).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(16_000);
    await app.lookForMoney(await app.look());
    expect(wallet.waiting).toHaveBeenCalledTimes(1);
    // Nor does one hear of a new address because of that.
    let left = 1;
    bot.answer = () => (left-- > 0 ? 'down' : [200, all]);
    expect(await app.knownToBot(app.state.wallet!)).toEqual(wallet.depositAddresses);
    left = 2;
    expect(await app.knownToBot(app.state.wallet!)).toBeUndefined();
  });

  it('is looked for at all addresses that the bot knows of, where the account came in by its 24 words', async () => {
    const app = await open();
    const wallet = played(app);
    wallet.knowsAddresses = false;
    bot.answer = () => [200, { known: ['a', 'b'], seen: [], holding: [] }];
    app.state.me = me({ hasAccount: true, payAddress: wallet.payAddress }) as never;
    app.state.kept = 'secure';
    await app.lookForMoney(await app.look());
    expect(wallet.findAddresses.mock.calls.map(([, known]) => known)).toEqual([['a', 'b']]);
  });

  it('is not asked for at the deposit address while the person practises', async () => {
    const app = await open();
    const wallet = played(app);
    app.expectMoney(wallet.payAddress);
    bot.answer = () => [200, me({ practising: true, practice: { cash: 100, positions: [], trail: [] } as never })];
    await app.startPractising();
    await app.lookForMoney(await app.look());
    expect(wallet.waiting).not.toHaveBeenCalled();
  });

  it('is looked at again soon after a clock was put right, and not for longer than three days because of a wrong one', async () => {
    const TODAY = 1_800_000_000_000;
    vi.useFakeTimers({ now: TODAY + 400 * 86_400_000 });
    const app = await open();
    const wallet = played(app, 10);
    app.expectMoney(wallet.payAddress);
    await app.lookForMoney(await app.look());
    expect(wallet.waiting).toHaveBeenCalledTimes(1);
    vi.setSystemTime(Date.now() - 3600_000);
    await app.lookForMoney(await app.look());
    expect(wallet.waiting).toHaveBeenCalledTimes(2);
    // It was written down more than a year ahead. That is no reason to ask about the address for a year.
    vi.setSystemTime(TODAY);
    await app.lookForMoney(await app.look());
    expect(wallet.waiting).toHaveBeenCalledTimes(2);
  });

  describe('and the money at the deposit address', () => {
    const there = (n: string) => ({ tokenBalance: toUnits(n, 18), gasBalance: 0n, allowance: 0n, approvalCost: 0n });
    beforeEach(() => void vi.useFakeTimers({ now: 1_800_000_000_000 }));

    it('is not said to be there any more once it was moved in, also when a node answers late', async () => {
      const app = await open();
      const wallet = played(app, 10);
      app.expectMoney(wallet.payAddress);
      let answer!: (x: ReturnType<typeof there>) => void;
      wallet.waiting.mockReturnValueOnce(new Promise((ok) => (answer = ok)));
      const asked = app.lookForMoney(await app.look());
      app.moneyMovedIn(wallet.payAddress);
      // It looked before the money was moved.
      answer(there('50'));
      await asked;
      expect(app.arrived()).toBe(0n);
      // Nor does anybody ask again: nothing is expected now.
      await vi.advanceTimersByTimeAsync(61_000);
      await app.lookForMoney(await app.look());
      expect([wallet.waiting.mock.calls.length, app.arrived()]).toEqual([1, 0n]);
    });

    it('is not said to be there any more once another window has moved it in', async () => {
      const app = await open();
      const wallet = played(app, 10);
      app.expectMoney(wallet.payAddress);
      wallet.waiting.mockResolvedValue(there('50'));
      await app.lookForMoney(await app.look());
      expect(app.arrived()).toBe(toUnits('50', 18));
      const other = await open();
      other.moneyMovedIn(wallet.payAddress);
      await app.lookForMoney(await app.look());
      expect(app.arrived()).toBe(0n);
    });

    it('is a matter of each account by itself: nobody is asked about one because of another', async () => {
      const app = await open();
      const [one, two] = [played(app, 10, 0, 'account-one'), played(app, 10, 0, 'account-two')];
      app.expectMoney(one.payAddress);
      await app.lookForMoney(await app.look());
      expect(two.waiting).not.toHaveBeenCalled();
      app.state.wallet = one as unknown as Wallet;
      one.waiting.mockResolvedValue(there('50'));
      await app.lookForMoney(await app.look());
      expect(app.arrived()).toBe(toUnits('50', 18));
      app.state.wallet = two as unknown as Wallet;
      expect(app.arrived()).toBe(0n);
      // Money that went into the second one says nothing about the first.
      app.moneyMovedIn(two.payAddress);
      app.state.wallet = one as unknown as Wallet;
      expect(app.arrived()).toBe(toUnits('50', 18));
    });
  });

  it('learns before money is sent whether AnomaPay opens here, and does not take silence for a no', async () => {
    const app = await open();
    anomaPay = 451;
    expect(await app.turnedAway()).toBe(true);
    for (anomaPay of [200, 503]) expect(await app.turnedAway()).toBe(false);
    vi.useFakeTimers();
    anomaPay = 'silence';
    const asked = app.turnedAway();
    await vi.advanceTimersByTimeAsync(4_100);
    expect(await asked).toBe(false);
  });
});

describe('the count of the others', () => {
  it('does not take this account for one of them, whichever of its addresses the money came from, and tells nobody', async () => {
    const [HOUR, T0] = [3600_000, 1_800_000_000_000];
    vi.useFakeTimers({ now: T0 });
    const app = await open();
    const wallet = await app.newAccount();
    const name = (no: number) => wallet.depositAddresses[no]!.slice(2, 10).toLowerCase();
    await wallet.newAddress(usdt, []);
    /** Somebody else has put 100 in once, and this account from each of its addresses. */
    const list = (...whose: string[]): Mark[] => [[], ...whose.map((who): Array<[string, number]> => [[who, 100]])].map((by, i, all) => ({ at: T0 - (all.length - 1 - i) * 30 * HOUR, total: 100 + i, there: { USDT: 5_000 + 100 * i }, by }));
    let marks = list(name(0), '0000aaaa', name(1));
    bot.answer = () => [200, { marks }];
    const others = (told?: Mark[]) => told && company(told, 0, T0, { symbol: 'USDT', amount: 100 }, []);
    const said = await app.countNow(chain, false);
    expect(others(said)).toBe(1);
    // For a last look, too. As long as nothing has changed it is the very same list: whoever has it already need not draw anew.
    expect(await app.countedFor(chain, false)).toBe(said);
    expect(app.lastCount(false)?.marks).toBe(said);
    // The pretend account has none of these addresses.
    expect(others(await app.countNow(chain, true))).toBe(3);
    // One that is taken into use later is known from then on. The bot is asked for the list, and hears nothing of whose they are.
    await wallet.newAddress(usdt, []);
    expect(wallet.depositAddresses).toHaveLength(3);
    marks = list(name(2), '0000aaaa', '0000bbbb');
    await vi.advanceTimersByTimeAsync(HOUR);
    expect(others(await app.countNow(chain, false))).toBe(2);
    const asked = bot.asked.filter((q) => q.path === '/api/crowd');
    expect([asked.length, asked.some((q) => q.method !== 'GET' || q.body)]).toEqual([2, false]);
    // For another account on this phone the first one is somebody else, from its first look at the same list.
    expect(others(app.lastCount(false)?.marks)).toBe(1);
    await app.secondAccount();
    await app.newAccount();
    expect(others(app.lastCount(false)?.marks)).toBe(3);
  });
});

describe('an account that the bot is not to look into', () => {
  it('is all that the bot hears of it: that there is one', async () => {
    const app = await open();
    await app.meet();
    await app.newAccount();
    const { wallet } = app.state;
    bot.asked = [];
    app.leaveUnlinked();
    await vi.waitFor(() => expect(paths()).toEqual(['/api/apart']));
    expect(bot.asked[0]!.body).toEqual({});
    expect(JSON.stringify(bot.asked)).not.toContain(wallet!.payAddress);
    expect([app.notWatched(), app.botWatches()]).toEqual([false, false]);
    // One that it looks after already is not made into that behind the person's back.
    app.state.me = me({ hasAccount: true, payAddress: 'another' });
    bot.asked = [];
    expect([await app.leaveUnlinked(), paths()]).toEqual([true, []]);
  });
});

describe('what the bot has not heard', () => {
  /** The phone's browser with an account whose keys the bot has from another one. */
  const elsewhere = async () => {
    Object.assign(phone, { inTelegram: false, login: 'signed-by-telegram' });
    const app = await open();
    const { payAddress } = await app.newAccount();
    bot.answer = () => [200, me({ hasAccount: true, payAddress })];
    await app.askBot();
    bot.asked = [];
    return { app, payAddress };
  };
  const again = async () => {
    const app = await open();
    await app.meet();
    await app.findAccount();
    bot.asked = [];
    await app.tellAgain();
    return app;
  };

  it('is that it is to keep away: with a "no" it takes out the keys that it has, or is told so at each opening until it answers', async () => {
    const { app, payAddress } = await elsewhere();
    expect([app.isLookedInto(), app.botWatches(), app.notWatched()]).toEqual([true, false, true]);
    // It gives no answer to that.
    const watching = bot.answer;
    bot.answer = (q) => (q.path === '/api/unwatch' ? 'down' : watching(q));
    expect([await app.leaveUnlinked(), paths()]).toEqual([false, ['/api/unwatch']]);
    expect((await again()).isLookedInto()).toBe(true);
    expect(paths()).toEqual(['/api/unwatch']);
    // Now it does.
    bot.answer = (q) => (q.path === '/api/unwatch' ? [200, me()] : [200, me({ hasAccount: true, payAddress })]);
    expect((await again()).isLookedInto()).toBe(false);
    expect(paths()).toEqual(['/api/unwatch']);
    bot.answer = () => [200, me()];
    await again();
    expect(paths()).toEqual([]);
  });

  it('is that there is an account it does not know, if it could not be told at once', async () => {
    Object.assign(phone, { inTelegram: false, login: 'signed-by-telegram' });
    const app = await open();
    await app.meet();
    await app.newAccount();
    bot.answer = (q) => (q.path === '/api/apart' ? 'down' : [200, me()]);
    expect(await app.leaveUnlinked()).toBe(false);
    // Somebody else has signed in here since. This is no business of theirs.
    phone.user = '8';
    await again();
    expect(paths()).toEqual([]);
    phone.user = '7';
    bot.answer = () => [200, me()];
    for (const heard of [['/api/apart'], []]) {
      await again();
      expect(paths()).toEqual(heard);
    }
  });

  it('is where money comes in now, as long as it looks after the account', async () => {
    const { app, payAddress } = await elsewhere();
    expect(await app.linkBot()).toBe('linked');
    const { wallet } = app.state;
    wallet!.useAddress(1);
    bot.answer = (q) => (q.path === '/api/account' ? 'down' : [200, me({ hasAccount: true, payAddress })]);
    await app.linkQuietly();
    bot.answer = (q) => (q.path === '/api/account' ? [200, { ok: true, known: true }] : [200, me({ hasAccount: true, payAddress })]);
    const next = await again();
    expect(bot.asked).toMatchObject([{ path: '/api/account', body: { payAddress, depositAddress: next.state.wallet!.depositAddresses[1], older: [next.state.wallet!.depositAddresses[0]] } }]);
    await again();
    expect(paths()).toEqual([]);
    // In the chat it was told to forget the account. Then it is not given it again behind the person's back.
    next.state.wallet!.useAddress(0);
    bot.answer = () => [200, me()];
    await again();
    expect(paths()).toEqual([]);
  });
});

describe('the lock on the account', () => {
  /** What the phone asks with. `says`: whether it knows the person, asked by asked. `atOnce`: it gives the secret out when the passkey is made. */
  const guard = { secrets: new Map<string, Uint8Array>(), asked: [] as string[], says: (_n: number): boolean => true, atOnce: true, has: true };
  const hex = (b: BufferSource) => Buffer.from(b instanceof ArrayBuffer ? new Uint8Array(b) : (b as Uint8Array)).toString('hex');
  /** As WebAuthn wants it: for the same passkey and the same salt the same secret, and none for another. */
  const secretFor = async (id: string, salt: BufferSource) => crypto.subtle.digest('SHA-256', Buffer.from(hex(guard.secrets.get(id)! as BufferSource) + hex(salt)));
  const asks = (what: string) => {
    guard.asked.push(what);
    if (!guard.says(guard.asked.length)) throw Object.assign(new Error('The operation either timed out or was not allowed.'), { name: 'NotAllowedError' });
  };
  const card = (id: Uint8Array, prf: unknown) => ({ rawId: id.buffer, getClientExtensionResults: () => ({ prf }) });
  const credentials = {
    async create({ publicKey: q }: { publicKey: PublicKeyCredentialCreationOptions }) {
      asks('make');
      expect(q.authenticatorSelection).toEqual({ authenticatorAttachment: 'platform', residentKey: 'required', userVerification: 'required' });
      const id = crypto.getRandomValues(new Uint8Array(16));
      guard.secrets.set(hex(id), crypto.getRandomValues(new Uint8Array(32)));
      return card(id, guard.has ? { enabled: true, ...(guard.atOnce && { results: { first: await secretFor(hex(id), q.extensions!.prf!.eval!.first) } }) } : undefined);
    },
    async get({ publicKey: q }: { publicKey: PublicKeyCredentialRequestOptions }) {
      asks('open');
      expect(q.userVerification).toBe('required');
      const id = hex(q.allowCredentials![0]!.id);
      if (!guard.secrets.has(id)) throw Object.assign(new Error('No passkeys available'), { name: 'NotAllowedError' });
      return card(Buffer.from(id, 'hex'), { results: { first: await secretFor(id, q.extensions!.prf!.eval!.first) } });
    },
  };
  beforeEach(() => {
    Object.assign(phone, { inTelegram: false });
    Object.assign(guard, { secrets: new Map(), asked: [], says: () => true, atOnce: true, has: true });
    vi.stubGlobal('navigator', { credentials, language: 'ko-KR' });
    // It has a list of all passkeys, takes out what it is told is of no use, and hands the list on to the next phone.
    vi.stubGlobal('PublicKeyCredential', {
      isUserVerifyingPlatformAuthenticatorAvailable: async () => true,
      signalUnknownCredential: async ({ rpId, credentialId }: { rpId: string; credentialId: string }) => void (rpId === location.hostname && guard.secrets.delete(hex(Buffer.from(credentialId, 'base64url')))),
    });
    vi.stubGlobal('location', { hostname: 'app.example' });
  });
  /** Everything that this browser keeps, to look for a key that lies open. */
  const all = () => [...kept].map(([k, v]) => `${k}=${v}`).join('\n');
  const keyOf = (w: Wallet) => Buffer.from(w.seed).toString('hex');

  it('keeps the key only locked, and opens it again when the phone knows the person', async () => {
    for (const atOnce of [true, false]) {
      kept.clear();
      guard.asked = [];
      guard.atOnce = atOnce;
      const app = await open();
      const wallet = await app.newAccount();
      expect(await app.canLock()).toBe(true);
      expect(all()).toContain(keyOf(wallet));
      await app.lockAccount();
      // Once to make it, and once to see that it opens.
      expect(guard.asked).toEqual(['make', 'open']);
      expect([app.state.kept, app.state.wallet]).toEqual(['locked', wallet]);
      expect(all()).not.toContain(keyOf(wallet));
      const later = await open();
      await later.findAccount();
      expect(later.state).toMatchObject({ wallet: null, missing: 'locked' });
      await later.unlockAccount();
      expect(later.state).toMatchObject({ kept: 'locked', missing: undefined, wallet: { payAddress: wallet.payAddress } });
      expect(all()).not.toContain(keyOf(wallet));
      // Somebody else has picked up the open phone: they do not get it off.
      const before = all();
      guard.asked = [];
      guard.says = () => false;
      await expect(later.unlockForGood()).rejects.toEqual(problem('stillLocked'));
      expect([all(), later.state.kept, guard.asked]).toEqual([before, 'locked', ['open']]);
      guard.says = () => true;
      // Taken off again, it is kept as before.
      await later.unlockForGood();
      expect([kept.get('seed-v1'), kept.has('locked-v1'), later.state.kept]).toEqual([`0x${keyOf(wallet)}`, false, 'browser']);
      const last = await open();
      await last.findAccount();
      expect(last.state).toMatchObject({ kept: 'browser', wallet: { payAddress: wallet.payAddress } });
    }
  });

  it('changes nothing when the phone does not confirm it, cannot do it, or the browser keeps nothing', async () => {
    const app = await open();
    const wallet = await app.newAccount();
    const before = all();
    const refuses = async (code: string) => {
      await expect(app.lockAccount(), code).rejects.toEqual(problem(code));
      expect([all(), app.state.kept, app.state.wallet]).toEqual([before, 'browser', wallet]);
      // Nor is a passkey left among the phone's passwords that opens nothing.
      expect(guard.secrets.size, code).toBe(0);
      guard.asked = [];
    };
    guard.says = () => false;
    await refuses('notLocked');
    // The passkey was made, and then the person pressed "Cancel".
    guard.says = (n) => n === 1;
    await refuses('notLocked');
    guard.atOnce = false;
    await refuses('notLocked');
    guard.says = () => true;
    guard.has = false;
    await refuses('noLock');
    Object.assign(guard, { has: true, atOnce: true });
    const full = vi.fn(() => { throw new Error('QuotaExceededError'); });
    const { setItem } = localStorage;
    Object.assign(localStorage, { setItem: full });
    await refuses('noStorage');
    Object.assign(localStorage, { setItem });
    // Another secret than the first time: then it would never open again.
    const { get } = credentials;
    credentials.get = async (q) => (guard.secrets.forEach((_, id) => guard.secrets.set(id, crypto.getRandomValues(new Uint8Array(32)))), get(q));
    await refuses('noLock');
    credentials.get = get;
    // The lock is on, but the open key cannot be taken away.
    const { removeItem } = localStorage;
    Object.assign(localStorage, { removeItem: (k: string) => void (k === 'seed-v1' || removeItem(k)) });
    await refuses('keySilent');
    Object.assign(localStorage, { removeItem });
    vi.stubGlobal('PublicKeyCredential', undefined);
    expect(await app.canLock()).toBe(false);
  });

  it('does not open without the person, with a passkey that is gone, or when something else lies there', async () => {
    const app = await open();
    const wallet = await app.newAccount();
    await app.lockAccount();
    const [locked] = JSON.parse(kept.get('locked-v1')!);
    const again = async (change?: object) => {
      if (change) kept.set('locked-v1', JSON.stringify([{ ...locked, ...change }]));
      const next = await open();
      await next.findAccount();
      return next;
    };
    const closed = await again();
    guard.says = () => false;
    await expect(closed.unlockAccount()).rejects.toEqual(problem('notOpened'));
    guard.says = () => true;
    for (const [what, change] of Object.entries({ box: `0x${'ab'.repeat(48)}`, iv: `0x${'ab'.repeat(12)}`, salt: `0x${'ab'.repeat(32)}`, of: 'another account', id: `0x${'ab'.repeat(16)}` })) {
      const next = await again({ [what]: change });
      expect(next.state.missing, what).toBe('locked');
      await expect(next.unlockAccount(), what).rejects.toEqual(problem('notOpened'));
      expect(next.state.wallet, what).toBeNull();
    }
    // That is no lock of ours. Then there is simply no account here.
    for (const odd of [{ v: 2 }, { box: 'x' }, { iv: 5 }, { of: undefined }]) expect((await again(odd)).state.missing, JSON.stringify(odd)).toBeUndefined();
    // The 24 words open it all the same, and then no lock is left that nobody can open.
    const last = await again({});
    await last.openWallet(wallet.seed as Uint8Array<ArrayBuffer>);
    expect([last.state.wallet?.payAddress, last.state.kept, kept.has('locked-v1')]).toEqual([wallet.payAddress, 'browser', false]);
  });

  type App = Awaited<ReturnType<typeof open>>;
  const again = async (): Promise<App> => {
    const app = await open();
    await app.findAccount();
    return app;
  };
  const wordsOf = (w: Wallet) => w.seed as Uint8Array<ArrayBuffer>;
  /** The keys that can be had from what this browser keeps: those that lie open, and those that the phone opens for its owner. */
  async function canBeHad(): Promise<{ lying: string[]; locked: string[] }> {
    const { unlock, lockedOnes } = await import('../miniapp/src/lock.js');
    const lying = [kept.get('seed-v1') ?? '', ...(JSON.parse(kept.get('seed-v1-before') ?? '[]') as string[])].filter(Boolean).map((x) => x.slice(2));
    const { says, asked } = guard;
    guard.says = () => true;
    const locked = [];
    for (const of of lockedOnes()) locked.push(Buffer.from(await unlock(of)).toString('hex'));
    Object.assign(guard, { says, asked });
    return { lying: lying.sort(), locked };
  }

  it('is there for every account by itself: whatever is done to one, the others stay as they are', async () => {
    const app = await open();
    const first = await app.newAccount();
    await app.lockAccount();
    // The next time somebody comes in with the words of another account, and locks that one as well.
    const next = await again();
    expect(next.lockedBeside()).toEqual([next.tail(first)]);
    const second = await next.openWallet(newSeed());
    expect([next.state.kept, next.lockedBeside()]).toEqual(['browser', [next.tail(first)]]);
    const both = async () => ({ ...(await canBeHad()) });
    const before = all();
    for (const [what, how] of Object.entries({ 'not at all': () => false, 'not the second time': (n: number) => n === 1 })) {
      guard.asked = [];
      guard.says = how;
      await expect(next.lockAccount(), what).rejects.toEqual(problem('notLocked'));
      expect(all(), what).toBe(before);
    }
    guard.says = () => true;
    const { setItem } = localStorage;
    Object.assign(localStorage, { setItem: () => { throw new Error('QuotaExceededError'); } });
    await expect(next.lockAccount()).rejects.toEqual(problem('noStorage'));
    Object.assign(localStorage, { setItem });
    expect(all()).toBe(before);
    await next.lockAccount();
    expect(await both()).toEqual({ lying: [], locked: [keyOf(second), keyOf(first)] });
    // The one that was used last is the one that opens here. The other one is opened from the settings, and stays locked, too.
    const later = await again();
    expect(later.state.missing).toBe('locked');
    await later.unlockAccount();
    expect(later.state.wallet?.payAddress).toBe(second.payAddress);
    await later.unlockAccount(later.tail(first));
    expect(later.state).toMatchObject({ kept: 'locked', wallet: { payAddress: first.payAddress } });
    expect([later.lockedBeside(), await both()]).toEqual([[later.tail(second)], { lying: [], locked: [keyOf(first), keyOf(second)] }]);
    // The words of the one that is open change nothing. Those of the other one take its lock off, for they are typed when it does not open.
    expect(await later.openWallet(wordsOf(first))).toBe(later.state.wallet);
    expect(await both()).toEqual({ lying: [], locked: [keyOf(first), keyOf(second)] });
    await later.openWallet(wordsOf(second));
    expect(later.state).toMatchObject({ kept: 'browser', wallet: { payAddress: second.payAddress } });
    expect(await both()).toEqual({ lying: [keyOf(second)], locked: [keyOf(first)] });
    // From an open one to a locked one: the open one is put aside, or it would be the one that opens the next time.
    await later.unlockAccount();
    expect((await later.otherAccounts()).wallets.map((w) => w.payAddress)).toEqual([second.payAddress]);
    expect((await again()).state).toMatchObject({ wallet: null, missing: 'locked' });
    // Taken off this phone, it is gone, and only it.
    await later.removeAccount(later.state.wallet!);
    expect(await both()).toEqual({ lying: [keyOf(second)], locked: [] });
    expect(later.state).toMatchObject({ wallet: null, missing: undefined });
  });

  it('opens on a new phone that has got everything from the old one, whatever is done to the old one afterwards', async () => {
    const what: Record<string, (app: App, wallet: Wallet) => Promise<unknown>> = {
      'taken off this phone': (app, wallet) => app.removeAccount(wallet),
      'its lock taken off': (app) => app.unlockForGood(),
      'opened with its 24 words': async (app, wallet) => app.secondAccount().then(() => app.openWallet(wordsOf(wallet))),
    };
    for (const [name, does] of Object.entries(what)) {
      const old = (kept = new Map());
      const app = await open();
      const wallet = await app.newAccount();
      await app.lockAccount();
      const handedOn = new Map(old);
      await does(app, wallet);
      expect(old.has('locked-v1'), name).toBe(false);
      kept = handedOn;
      const next = await again();
      expect(next.state.missing, name).toBe('locked');
      await next.unlockAccount();
      expect(next.state, name).toMatchObject({ kept: 'locked', wallet: { payAddress: wallet.payAddress } });
    }
  });

  it('is not put on a second time, and gives back an account that was only covered while a step went on', async () => {
    const app = await open();
    const wallet = await app.newAccount();
    await app.lockAccount();
    const before = all();
    guard.asked = [];
    // Had this gone wrong half-way, no key would be left: this one lies nowhere open.
    guard.says = () => false;
    await app.lockAccount();
    expect([guard.asked, all(), app.state.kept]).toEqual([[], before, 'locked']);
    guard.says = () => true;
    app.job.start({ what: { kind: 'add', amount: { symbol: 'USDT', amount: 5 } }, practice: false, account: wallet.payAddress }, () => new Promise(() => undefined));
    await vi.waitFor(() => expect(app.job.underWay()).toBe(true));
    await app.unlockAccount();
    expect([app.state.wallet === wallet, app.job.underWay(), guard.asked]).toEqual([true, true, ['open']]);
  });

  it('says that an account is locked here when the open one goes from the phone', async () => {
    const app = await open();
    const first = await app.newAccount();
    await app.lockAccount();
    const second = await app.secondAccount();
    expect(app.lockedBeside()).toEqual([app.tail(first)]);
    await app.removeAccount(second);
    expect(app.state).toMatchObject({ wallet: null, missing: 'locked' });
    await app.unlockAccount();
    expect(app.state.wallet?.payAddress).toBe(first.payAddress);
  });

  it('does not take a lock that was cut off half-way for one, and leaves what it cannot read where it is', async () => {
    const app = await open();
    const wallet = await app.newAccount();
    const later = { v: 2, of: 'made by a later version' };
    kept.set('locked-v1', JSON.stringify([later]));
    const { get } = credentials;
    // The app is closed while the phone asks for the second time.
    credentials.get = () => new Promise(() => undefined);
    void app.lockAccount();
    await vi.waitFor(() => expect(JSON.parse(kept.get('locked-v1')!)).toHaveLength(2));
    credentials.get = get;
    const next = await again();
    expect(next.state).toMatchObject({ kept: 'browser', wallet: { payAddress: wallet.payAddress } });
    expect(next.lockedBeside()).toEqual([]);
    await next.lockAccount();
    await next.unlockForGood();
    expect(JSON.parse(kept.get('locked-v1')!)).toEqual([later]);
  });

  it('never loses a key, whatever is done in which order, and leaves none of a locked account lying open', async () => {
    let seed = 20261227;
    const any = (n: number) => (seed = (seed * 48271) % 2147483647) % n;
    const oneOf = <T>(list: readonly T[]): T => list[any(list.length)]!;
    /** What should be: every account that was not taken off, and whether it is locked. */
    const accounts = new Map<string, { wallet: Wallet; locked: boolean }>();
    let app = await open();
    const inUse = () => app.state.wallet && accounts.get(app.state.wallet.payAddress);
    const add = (wallet: Wallet) => accounts.set(wallet.payAddress, { wallet, locked: false });
    const others = (locked: boolean) => [...accounts.values()].filter((x) => x.locked === locked && x !== inUse());
    const done: string[] = [];
    const moves: Record<string, () => Promise<unknown> | undefined> = {
      new: async () => add(await app.secondAccount()),
      words: async () => {
        const x = accounts.size && oneOf([...accounts.values()]);
        if (!x) return;
        const open = x === inUse();
        await app.openWallet(wordsOf(x.wallet));
        if (!open) x.locked = false;
      },
      lock: async () => {
        const x = inUse();
        guard.asked = [];
        const [stops, full] = [any(4), any(5) === 0];
        guard.says = (n) => n !== stops;
        const { setItem } = localStorage;
        if (full) Object.assign(localStorage, { setItem: () => { throw new Error('QuotaExceededError'); } });
        if (x) await app.lockAccount().then(() => (x.locked = true), () => undefined);
        Object.assign(localStorage, { setItem });
        guard.says = () => true;
      },
      unlock: async () => {
        const x = inUse();
        if (x?.locked) await app.unlockForGood().then(() => (x.locked = false));
      },
      beside: async () => {
        const [x] = others(true);
        if (x) await app.unlockAccount(app.tail(x.wallet));
      },
      other: async () => {
        const [x] = others(false);
        if (x) await app.openWallet(wordsOf(x.wallet));
      },
      remove: async () => {
        const x = inUse();
        if (!x || accounts.size < 3) return;
        await app.removeAccount(x.wallet);
        accounts.delete(x.wallet.payAddress);
      },
      reopen: async () => {
        const was = inUse();
        app = await again();
        if (!was) return;
        // The one that was in use is the one that opens.
        if (was.locked) {
          expect(app.state, done.join(' ')).toMatchObject({ wallet: null, missing: 'locked' });
          await app.unlockAccount();
        }
        expect(app.state.wallet?.payAddress, done.join(' ')).toBe(was.wallet.payAddress);
      },
    };
    add(await app.newAccount());
    for (let i = 0; i < 160; i++) {
      const move = oneOf(Object.keys(moves));
      done.push(move);
      await moves[move]!();
      const { lying, locked } = await canBeHad();
      const should = [...accounts.values()];
      const names = (yes: boolean) => should.filter((x) => x.locked === yes).map((x) => keyOf(x.wallet)).sort();
      expect({ lying: [...new Set(lying)], locked: [...locked].sort() }, done.slice(-8).join(' ')).toEqual({ lying: names(false), locked: names(true) });
      expect(app.state.kept === 'locked', done.slice(-8).join(' ')).toBe(!!inUse()?.locked && !!app.state.wallet);
    }
    expect(new Set(done).size).toBe(Object.keys(moves).length);
  });
});
