// A money step on its way, seen from the phone: what is written down and when, what the bot hears of
// it, and how its end is found out after the app was closed or nobody answered. The account, the bot
// and the screen are played; everything in between is the app's own code.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Plan } from '../miniapp/src/job.js';
import type { Balances, Done, SendOptions, Step } from '../miniapp/src/purse.js';
import type { Wallet } from '../miniapp/src/wallet.js';
import type { Step as Past } from '../src/core/trail.js';

const seen = vi.hoisted(() => ({ bot: [] as Array<{ path: string; body: any }>, botIs: 'well' as 'well' | 'silent' | 'down', locks: [] as boolean[], toasts: [] as string[] }));
vi.mock('../miniapp/src/nav.js', () => ({ lock: (yes: boolean) => seen.locks.push(yes), toast: (html: string) => seen.toasts.push(html) }));
vi.mock('../miniapp/src/telegram.js', async (original) => ({ ...(await original<object>()), inTelegram: true, telegramUser: () => ({ id: '7', name: 'M' }), telegramStores: () => [], buzz: () => undefined }));
vi.mock('../miniapp/src/bot.js', async (original) => ({
  ...(await original<object>()),
  ask: (path: string, body: unknown) => {
    seen.bot.push({ path, body });
    if (seen.botIs === 'silent') return new Promise(() => undefined);
    return seen.botIs === 'down' ? Promise.reject(new Error('Failed to fetch')) : Promise.resolve({});
  },
}));

const NOW = Date.UTC(2026, 11, 22, 12);
const ME = `${'x'.repeat(40)}my-account-1`;
const SLIP = 'on-its-way-v1-my-account-1';
const kept = new Map<string, string>();
const slip = () => JSON.parse(kept.get(SLIP) ?? 'null');

/** The app as it is after it was opened. Doing this again is closing and opening it: only the browser's memory stays. */
async function open(lang: 'en' | 'ko' = 'en') {
  vi.resetModules();
  const [job, { state }, { PendingError }, { Trouble }] = await Promise.all([import('../miniapp/src/job.js'), import('../miniapp/src/state.js'), import('../src/core/anomapay.js'), import('../miniapp/src/trouble.js')]);
  const wallet = { payAddress: ME, outcome: vi.fn<Wallet['outcome']>(), balances: vi.fn<Wallet['balances']>() };
  Object.assign(state, { lang, wallet, kept: 'secure', me: { mode: 'live', lang, practising: false, hasAccount: true, payAddress: ME, rules: {}, practice: null } });
  return { ...job, wallet: wallet as typeof wallet & Wallet, PendingError, Trouble };
}
type App = Awaited<ReturnType<typeof open>>;

const buy = { kind: 'buy' as const, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 2_000_000 } };
const plan = (part: Partial<Plan> = {}): Plan => ({ what: buy, practice: false, account: ME, fee: 0.03, ...part });
/** A step whose moments the test decides itself. */
function handmade(app: App, part: Partial<Plan> = {}) {
  let end!: { ok: (done: Done) => void; not: (e: unknown) => void };
  let step!: Step;
  let options!: SendOptions;
  const run = (s: Step, o: SendOptions) => {
    [step, options] = [s, o];
    return new Promise<Done>((ok, not) => (end = { ok, not }));
  };
  const job = app.start(plan(part), run);
  const handOver = (used = ['u1'], made = ['m1', 'm2']) => options.handing!({ used, made, fee: 0.031 });
  const settle = async (work: () => void) => {
    work();
    await vi.advanceTimersByTimeAsync(0);
  };
  return { job, step, handOver, accept: () => settle(() => options.accepted!('req-1')), ok: (done: Done = { txHash: '0xfeed', fee: 0.031 }) => settle(() => end.ok(done)), not: (e: unknown) => settle(() => end.not(e)) };
}
const balance = (part: Partial<Balances>): Balances => ({ bySymbol: new Map(), unspent: [], listed: new Set(), synced: true, settling: false, past: [], costs: new Map(), ...part });
/** What the chain shows of that buy, twenty seconds after it began. */
const onChain: Past = { kind: 'trade', at: NOW + 20_000, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 2_000_000 }, hash: '0xbeef' };
const words = () => seen.bot.map((x) => x.body.state);

beforeEach(() => {
  vi.useFakeTimers({ now: NOW });
  kept.clear();
  Object.assign(seen, { bot: [], botIs: 'well', locks: [], toasts: [] });
  vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('a money step that goes well', () => {
  it('is written down before it is handed over, told to the bot once AnomaPay has it, and tidied away at the end', async () => {
    const app = await open();
    const s = handmade(app);
    // Until something is handed over there is nothing to find again, and the screen cannot be left by accident.
    expect([slip(), seen.locks, app.underWay()]).toEqual([null, [true], true]);
    s.handOver();
    expect(slip()).toEqual({ what: buy, fee: 0.031, at: NOW, used: ['u1'], made: ['m1', 'm2'] });
    expect(seen.bot).toEqual([]);

    await s.accept();
    expect(slip().requestId).toBe('req-1');
    expect(seen.locks).toEqual([true, false]);
    // The bot can recognise the trade on the chain by what it gives, what it brings and what leaves the account.
    expect(seen.bot).toEqual([{ path: '/api/sync', body: { id: String(NOW), ago: 0, state: 'going', paid: buy.paid, got: buy.got, leaves: 10.031, hash: undefined, reason: undefined } }]);
    expect(app.job()).toMatchObject({ accepted: true, told: true });

    s.step('pending', 45);
    expect(app.job()).toMatchObject({ stage: 'pending', expect: 45, since: NOW });
    await vi.advanceTimersByTimeAsync(41_000);
    s.step('proofGeneration');
    // Another stage does not start the count anew.
    expect(app.job()).toMatchObject({ stage: 'proofGeneration', expect: 45, since: NOW });
    await s.ok();
    expect(s.job.end).toMatchObject({ ok: true, hash: '0xfeed', seconds: 41 });
    expect(slip()).toBeNull();
    expect(words()).toEqual(['going', 'done']);
    expect(seen.bot[1].body).toMatchObject({ id: String(NOW), ago: 41_000, hash: '0xfeed' });
    // The fee and the seconds are not on the chain, so this phone notes them.
    expect(JSON.parse(kept.get('notes-v1')!).feed).toMatchObject({ kind: 'trade', paid: 10, fee: { symbol: 'USDT', amount: 0.031 }, seconds: 41 });
    // No screen shows it, so it is said in one line, and then it is over.
    expect(seen.toasts).toEqual([expect.stringContaining('Bought')]);
    expect([app.job(), app.underWay()]).toEqual([undefined, false]);
  });

  it('stays on the screen that shows it, and goes by the order’s own number if it came from the chat', async () => {
    const app = await open();
    const page = { live: true } as Parameters<App['watch']>[0];
    const told = vi.fn();
    app.watch(page, told);
    const s = handmade(app, { order: 'a/b' });
    s.handOver();
    await s.accept();
    await s.ok();
    expect(seen.bot.map((x) => x.path)).toEqual(['/api/order/a%2Fb/result', '/api/order/a%2Fb/result']);
    expect(seen.toasts).toEqual([]);
    expect(app.job()?.end?.ok).toBe(true);
    expect(told.mock.calls.length).toBeGreaterThan(1);
  });

  it('tells the bot of money put in, sent in the open and sent inside AnomaPay what a stranger could know of it', async () => {
    const wallet = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as const };
    for (const [what, body] of [
      [{ kind: 'add', amount: { symbol: 'USDT', amount: 5 } }, { got: { symbol: 'USDT', amount: 5 } }],
      [{ kind: 'send', sent: { symbol: 'USDT', amount: 5 }, to: wallet }, { paid: { symbol: 'USDT', amount: 5 }, leaves: 5.031, open: true }],
      [{ kind: 'send', sent: { symbol: 'USDT', amount: 5 }, to: { kind: 'anomapay', payAddress: 'somebody' } }, { paid: { symbol: 'USDT', amount: 5 }, leaves: 5.031, open: false }],
    ] as Array<[Plan['what'], object]>) {
      seen.bot.length = 0;
      const s = handmade(await open(), { what });
      s.handOver();
      await s.accept();
      const { id, ago, state, ...said } = seen.bot[0].body;
      expect(JSON.parse(JSON.stringify(said))).toEqual(body);
      // Where it went is nobody's business but this phone's.
      expect(JSON.stringify(seen.bot)).not.toMatch(/1111|somebody/);
      await s.ok();
    }
  });

  it('with pretend money leaves no trace, here or at the bot', async () => {
    const s = handmade(await open(), { practice: true, account: undefined });
    s.handOver();
    await s.accept();
    await s.ok({ received: 1_900_000 });
    expect(s.job).toMatchObject({ end: { ok: true }, what: { got: { amount: 1_900_000 } } });
    expect([kept.size, seen.bot]).toEqual([0, []]);
  });
});

describe('a money step that goes wrong', () => {
  it('before it was handed over has changed nothing: nothing is kept, the bot hears nothing, and the next one may start', async () => {
    const app = await open();
    const s = handmade(app);
    await s.not(new app.Trouble({ code: 'noQuote' }));
    expect(s.job).toMatchObject({ handed: false, end: { ok: false, pending: false } });
    expect([slip(), seen.bot, seen.locks]).toEqual([null, [], [true, false]]);
    expect(() => handmade(app)).not.toThrow();
  });

  it('is told to the bot with the reason, in the person’s language', async () => {
    const app = await open('ko');
    const s = handmade(app);
    s.handOver();
    await s.accept();
    await s.not(new app.Trouble({ code: 'failed', reason: 'slippage <b>' }));
    expect(words()).toEqual(['going', 'failed']);
    expect(seen.bot[1].body.reason).toBe('가는 동안 가격이 너무 많이 움직여 AnomaPay가 처리하지 않았습니다. 돈은 그대로 있습니다.');
    expect(slip()).toBeNull();
  });

  it('and whose outcome nobody knows stays written down, and is never called failed', async () => {
    const app = await open();
    const s = handmade(app);
    s.handOver();
    await s.not(new app.PendingError('(no answer)'));
    expect(s.job.end).toMatchObject({ ok: false, pending: true });
    expect(words()).toEqual(['unknown']);
    expect(slip()).toMatchObject({ made: ['m1', 'm2'] });
    // It is not put away either: the home screen keeps showing it.
    app.clearJob();
    expect(app.job()).toBe(s.job);
  });

  it('does not wait for a bot that is silent or down', async () => {
    for (const botIs of ['silent', 'down'] as const) {
      Object.assign(seen, { botIs });
      const s = handmade(await open());
      s.handOver();
      await s.accept();
      // Until it is known whether the bot heard, nothing is promised.
      if (botIs === 'silent') expect(s.job.told).toBeUndefined();
      await vi.advanceTimersByTimeAsync(3_100);
      expect(s.job.told).toBe(false);
      await s.ok();
      expect(s.job.end?.ok).toBe(true);
    }
  });
});

describe('only one money step at a time', () => {
  it('in this window, and in another one for as long as that may still be waiting', async () => {
    const app = await open();
    const s = handmade(app);
    expect(() => handmade(app)).toThrow(app.Trouble);
    s.handOver();
    const second = await open();
    expect(() => handmade(second)).toThrow(second.Trouble);
    // Practice has nothing to do with it.
    expect(() => handmade(second, { practice: true, account: undefined })).not.toThrow();
    vi.setSystemTime(NOW + 6 * 60_000 + 1);
    expect(() => handmade(app)).toThrow();
    const later = await open();
    expect(() => handmade(later)).not.toThrow();
  });
});

describe('after the app was closed in between', () => {
  /** Handed over, perhaps accepted, and then the app was closed. */
  async function left(accepted: boolean, part: Partial<Plan> = {}, made?: string[]): Promise<App> {
    const s = handmade(await open(), part);
    s.handOver(['u1'], made);
    if (accepted) await s.accept();
    seen.bot.length = 0;
    return open();
  }

  it('asks AnomaPay how it ended, tells the bot once more, and does not claim to know how long it took', async () => {
    const app = await left(true, { order: 'o1' });
    app.wallet.outcome.mockResolvedValue({ txHash: '0xfeed' });
    vi.setSystemTime(NOW + 90_000);
    app.resume(app.wallet);
    expect(app.job()).toMatchObject({ what: buy, order: 'o1', fee: 0.031, startedAt: NOW, accepted: true, resumed: true, stage: 'pending' });
    const job = app.job()!;
    await vi.advanceTimersByTimeAsync(0);
    expect(app.wallet.outcome).toHaveBeenCalledWith(expect.objectContaining({ requestId: 'req-1', used: ['u1'], made: ['m1', 'm2'], at: NOW }), expect.any(Function));
    expect(job.end).toMatchObject({ ok: true, hash: '0xfeed', seconds: undefined });
    expect(words()).toEqual(['going', 'done']);
    expect(slip()).toBeNull();
  });

  it('without an answer from AnomaPay it finds the trade in the account itself, by the names known beforehand', async () => {
    const app = await left(false);
    app.resume(app.wallet);
    expect(app.job()?.end).toMatchObject({ ok: false, pending: true });
    app.hear(app.wallet, balance({ listed: new Set(['something', 'else']) }));
    expect(app.job()?.end).toMatchObject({ pending: true });
    vi.setSystemTime(NOW + 50_000);
    const job = app.job()!;
    app.hear(app.wallet, balance({ listed: new Set(['m2']), past: [{ ...onChain, at: NOW - 86_400_000, hash: '0xold' }, onChain] }));
    expect(job.end).toEqual({ ok: true, at: NOW + 20_000, hash: '0xbeef', seconds: 20 });
    expect(slip()).toBeNull();
    expect(seen.bot.at(-1)!.body).toMatchObject({ state: 'done', hash: '0xbeef' });
  });

  it('knows a payment of everything by what is gone, because nothing new is made for this account', async () => {
    const send = { kind: 'send' as const, sent: { symbol: 'USDT', amount: 5 }, to: { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as const } };
    const app = await left(false, { what: send }, []);
    for (const still of [{ listed: new Set(['u1']) }, { synced: false }]) {
      app.hear(app.wallet, balance(still));
      expect(app.job()?.end).toMatchObject({ ok: false, pending: true });
    }
    app.hear(app.wallet, balance({}));
    expect(seen.bot.at(-1)!.body.state).toBe('done');
    expect(slip()).toBeNull();
  });

  it('gives up after half an hour, but not while the account is only half read', async () => {
    const app = await left(false);
    app.resume(app.wallet);
    const job = app.job()!;
    vi.setSystemTime(NOW + 31 * 60_000);
    app.hear(app.wallet, balance({ synced: false }));
    expect(job.end).toMatchObject({ pending: true });
    app.hear(app.wallet, balance({}));
    expect(job.end).toMatchObject({ ok: false, pending: false, error: { problem: { code: 'vanished' } } });
    expect([slip(), seen.bot.at(-1)!.body.state]).toEqual([null, 'failed']);
  });

  it('asks again on request, and lets the first good answer count', async () => {
    const app = await left(true);
    app.wallet.outcome.mockRejectedValue(new app.PendingError('req-1'));
    app.wallet.balances.mockResolvedValue(balance({}));
    app.resume(app.wallet);
    await vi.advanceTimersByTimeAsync(0);
    const job = app.job()!;
    expect(job.end).toMatchObject({ pending: true });
    await app.askAgain(app.wallet);
    expect(app.wallet.outcome).toHaveBeenLastCalledWith(expect.objectContaining({ requestId: 'req-1' }), expect.any(Function), 0);
    expect(job.end).toMatchObject({ pending: true });
    app.wallet.outcome.mockResolvedValue({ txHash: '0xfeed' });
    await app.askAgain(app.wallet);
    expect(job.end).toMatchObject({ ok: true, hash: '0xfeed' });
    expect(words().filter((x) => x === 'done')).toHaveLength(1);
  });

  it('hears of the end from the account and from AnomaPay, and only the first one counts', async () => {
    const app = await open();
    const s = handmade(app);
    s.handOver();
    await s.accept();
    // The account has it already, but its history does not show the trade itself yet: only an older one like it.
    app.hear(app.wallet, balance({ listed: new Set(['m1']), past: [{ ...onChain, at: NOW - 86_400_000, hash: '0xold' }] }));
    expect(s.job.end).toEqual({ ok: true, at: NOW, hash: undefined, seconds: undefined });
    await s.not(new app.Trouble({ code: 'failed', reason: 'late' }));
    expect(s.job.end?.ok).toBe(true);
    expect(words()).toEqual(['going', 'done']);
  });

  it('leaves a step alone that another account, or another window, has on its way', async () => {
    const app = await open();
    const s = handmade(app);
    s.handOver();
    await s.not(new app.PendingError('(no answer)'));
    const other = { payAddress: `${'x'.repeat(40)}another-one1` } as Wallet;
    const theirs = (at: number, made: string[]) => JSON.stringify({ what: buy, at, used: [], made });
    kept.set('on-its-way-v1-another-one1', theirs(NOW, ['m9']));
    app.hear(other, balance({ listed: new Set(['m9']) }));
    expect(s.job.end).toMatchObject({ pending: true });
    kept.set(SLIP, theirs(NOW + 5000, ['m9']));
    app.hear(app.wallet, balance({ listed: new Set(['m9']) }));
    expect(s.job.end).toMatchObject({ pending: true });
    expect(words()).toEqual(['unknown']);
    // With the other account open, its own step is the one to look after.
    app.letGo();
    app.hear(other, balance({}));
    expect(app.job()).toMatchObject({ account: other.payAddress, end: { pending: true } });
  });

  it('takes up nothing of another account, and nothing that makes no sense', async () => {
    const app = await left(true);
    app.resume({ payAddress: `${'x'.repeat(40)}another-one1` } as Wallet);
    expect(app.job()).toBeUndefined();
    for (const junk of ['', '{', '[]', '{"at":1}', '{"at":"1","what":{"kind":"buy"},"used":[],"made":[]}', '{"at":1,"what":{"kind":"buy"},"used":[1],"made":[]}']) {
      kept.set(SLIP, junk);
      app.resume(app.wallet);
      expect(app.job(), junk).toBeUndefined();
    }
  });
});
