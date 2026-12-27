// A money step on its way, seen from the phone: what is written down and when, what the bot hears of
// it, and how its end is found out after the app was closed or nobody answered. The account, the bot
// and the screen are played; everything in between is the app's own code.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Task } from '../miniapp/src/job.js';
import type { Balances, Done, Progress, SendOptions } from '../miniapp/src/purse.js';
import type { Wallet } from '../miniapp/src/wallet.js';
import type { Trace } from '../src/core/balance.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';
import { DEFAULT_RULES } from '../src/core/rules.js';

type Answer = [status: number, body: object] | 'silent' | 'down';
const seen = vi.hoisted(() => ({ locks: [] as boolean[], toasts: [] as string[], after: [] as string[], felt: [] as string[] }));
vi.mock('../miniapp/src/nav.js', () => ({ lock: (yes: boolean) => seen.locks.push(yes), toast: (html: string) => seen.toasts.push(html) }));
vi.mock('../miniapp/src/telegram.js', async (original) => ({ ...(await original<object>()), inTelegram: true, withBot: true, telegramUser: () => ({ id: '7', name: 'M' }), telegramStores: () => [], buzz: (kind: string) => void seen.felt.push(kind) }));

const NOW = Date.UTC(2026, 11, 22, 12);
const MINUTE = 60_000;
const ME = `${'x'.repeat(40)}my-account-1`;
const SLIP = 'on-its-way-v1-my-account-1';

// ---------- the bot ----------

/** Everything it was asked, and what it answers. */
const bot = { heard: [] as Array<{ path: string; body: any }>, answer: undefined as unknown as (path: string, body: any) => Answer };
const words = () => bot.heard.flatMap((x) => x.body?.state ?? []);
const paths = () => bot.heard.map((x) => x.path);
const askBot = async (path: string, { body, signal }: { body?: string; signal: AbortSignal }) => {
  const said = body === undefined ? undefined : JSON.parse(body);
  bot.heard.push({ path, body: said });
  const answer = bot.answer(path, said);
  if (answer === 'down') throw new TypeError('Failed to fetch');
  if (answer === 'silent') return new Promise<never>((_, not) => signal.addEventListener('abort', () => not(new Error('aborted'))));
  return new Response(JSON.stringify(answer[1]), { status: answer[0] });
};

// ---------- the browser ----------

const kept = new Map<string, string>();
/** A browser may refuse to keep anything. */
let keeps = true;
const slips = () => JSON.parse(kept.get(SLIP) ?? '[]');

/** What browsers have so that only one window at a time does something. Shared by all windows. */
const turns = new Set<string>();
const locks = {
  request: async (name: string, _: { ifAvailable: true }, work: (lock: object | null) => unknown) => {
    if (turns.has(name)) return work(null);
    turns.add(name);
    try {
      return await work({ name });
    } finally {
      turns.delete(name);
    }
  },
};
const browser = (more: object) => vi.stubGlobal('navigator', { language: 'en', languages: ['en'], ...more });

/** The app in one more window. All of them have the same browser, and so the same memory. */
async function another(lang: 'en' | 'ko' = 'en') {
  vi.resetModules();
  // Named here and not above: every window needs its own.
  vi.doMock('../miniapp/src/balance-now.js', async (original) => ({ ...(await original<object>()), balancesChanged: () => void seen.after.push('balance read anew') }));
  vi.doMock('../miniapp/src/arrivals.js', async (original) => ({ ...(await original<object>()), moneyMovedIn: (account: string) => void seen.after.push(`money moved into ${account.slice(-12)}`) }));
  const [job, closing, { state }, { PendingError, NOT_KNOWN }, { Trouble, explain }] = await Promise.all([
    import('../miniapp/src/job.js'), import('../miniapp/src/closing.js'), import('../miniapp/src/state.js'), import('../src/core/anomapay.js'), import('../miniapp/src/trouble.js'),
  ]);
  const wallet = { payAddress: ME, outcome: vi.fn<Wallet['outcome']>(), balances: vi.fn<Wallet['balances']>() };
  Object.assign(state, { lang, wallet, kept: 'secure', me: { mode: 'live', lang, practising: false, hasAccount: true, payAddress: ME, rules: DEFAULT_RULES, practice: null } });
  return { ...job, ...closing, state, wallet: wallet as typeof wallet & Wallet, PendingError, NOT_KNOWN, Trouble, explain };
}
type App = Awaited<ReturnType<typeof another>>;
/** The app as it is after it was opened. Doing this again is closing and opening it: only the browser's memory stays. */
function open(lang?: 'en' | 'ko') {
  turns.clear();
  return another(lang);
}

// ---------- the account and its steps ----------

const buy = { kind: 'buy' as const, paid: { symbol: 'USDT', amount: 10 }, got: { symbol: 'PEPE', amount: 2_000_000 } };
const task = (part: Partial<Task> = {}): Task => ({ what: buy, practice: false, account: ME, fee: 0.03, ...part });
const settled = () => vi.advanceTimersByTimeAsync(0);

/** A step whose moments the test decides itself. */
async function handmade(app: App, part: Partial<Task> = {}, name = '') {
  let end!: { ok: (done: Done) => void; not: (e: unknown) => void };
  let step!: Progress;
  let options: SendOptions | undefined;
  const run = (s: Progress, o: SendOptions) => {
    [step, options] = [s, o];
    return new Promise<Done>((ok, not) => (end = { ok, not }));
  };
  const job = app.start(task(part), run);
  await settled();
  const settle = async (work: () => void) => {
    work();
    await settled();
  };
  return {
    job, step,
    /** Whether it has come so far that something is signed. */
    began: () => options !== undefined,
    handOver: async (used = [`u1${name}`], made = [`m1${name}`, `m2${name}`]) => {
      await options!.handing!({ used, made, fee: 0.031 });
      await settled();
    },
    accept: (requestId = 'req-1') => settle(() => options!.accepted!(requestId)),
    ok: (done: Done = { txHash: '0xfeed', fee: 0.031 }) => settle(() => end.ok(done)),
    not: (e: unknown) => settle(() => end.not(e)),
  };
}

const balance = (own: Record<string, Trace> = {}, part: Partial<Balances> = {}): Balances => ({ chain: chainOf(SNAPSHOT), bySymbol: new Map(), owned: new Map(), unspent: [], of: ME, own: new Map(Object.entries(own)), synced: true, settling: false, torn: false, past: [], costs: new Map(), ...part });
/** The transaction that the buy went through in, twenty seconds after it began. */
const itself = { hash: '0xbeef', at: NOW + 20_000 };
const other = { hash: '0x0ther', at: NOW + 30_000 };

beforeEach(() => {
  vi.useFakeTimers({ now: NOW });
  kept.clear();
  turns.clear();
  keeps = true;
  Object.assign(seen, { locks: [], toasts: [], after: [], felt: [] });
  Object.assign(bot, { heard: [], answer: () => [200, { ok: true }] });
  vi.stubGlobal('fetch', askBot);
  browser({ locks });
  vi.stubGlobal('localStorage', {
    getItem: (k: string) => kept.get(k) ?? null,
    setItem: (k: string, v: string) => {
      if (!keeps) throw new Error('QuotaExceededError');
      kept.set(k, v);
    },
    removeItem: (k: string) => void kept.delete(k),
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('a payment that is made again while nobody knows what has become of it', () => {
  const to = { kind: 'wallet' as const, address: `0xAb${'1'.repeat(38)}` as `0x${string}` };
  const pay = { kind: 'send' as const, sent: { symbol: 'USDT', amount: 40 }, to };
  /** The first one, handed over while the line broke. */
  async function first(app: App) {
    const s = await handmade(app, { what: pay }, 'a');
    await s.handOver();
    await s.not(new app.PendingError(''));
    return s;
  }
  /** The second one, which uses up the very record that the first one has taken. Its change is a record of its own. */
  async function second(app: App) {
    vi.setSystemTime(NOW + MINUTE);
    const like = app.openLike(pay)!;
    const s = await handmade(app, { what: pay, repeats: like.ids }, 'b');
    await s.handOver(like.used);
    return s;
  }

  it('is known by its amount, its coin and its address, and nothing else is taken for it', async () => {
    const app = await open();
    expect(app.openLike(pay)).toBeUndefined();
    const { job } = await first(app);
    expect(app.openLike({ ...pay, to: { ...to, address: to.address.toLowerCase() as `0x${string}` } })).toEqual({ ids: [job.id], used: ['u1a'] });
    const others = [{ ...pay, sent: { symbol: 'USDT', amount: 41 } }, { ...pay, sent: { symbol: 'PEPE', amount: 40 } }, { ...pay, to: { ...to, address: `0xAb${'2'.repeat(38)}` as `0x${string}` } }, { ...pay, to: { kind: 'anomapay' as const, payAddress: to.address } }, buy];
    for (const what of others) expect(app.openLike(what), JSON.stringify(what)).toBeUndefined();
  });

  it('is the same one whether it is to arrive as BNB or as WBNB: only one of the two may go out', async () => {
    const app = await open();
    const asBnb = { kind: 'send' as const, sent: { symbol: 'WBNB', amount: 0.05 }, to: { ...to, plain: true as const } };
    const s = await handmade(app, { what: asBnb }, 'a');
    await s.handOver();
    await s.not(new app.PendingError(''));
    expect(app.openLike({ ...asBnb, to })).toEqual({ ids: [s.job.id], used: ['u1a'] });
  });

  it('is over with the first one when it goes through, for that can never go out any more', async () => {
    const app = await open();
    await first(app);
    const s = await second(app);
    expect(slips()).toHaveLength(2);
    await s.accept();
    await s.ok();
    expect([s.job.end, slips(), app.isOpen(), app.openLike(pay)]).toMatchObject([{ ok: true }, [], false, undefined]);
    // The account shows it a moment later, and still says nothing of the first one.
    app.hear(balance({ u1a: { made: { hash: '0x1', at: 0 }, spent: itself }, m1b: { made: itself } }));
    expect([slips(), app.isOpen()]).toEqual([[], false]);
  });

  it('does not call the money safe when it comes to nothing itself, and goes on looking for the first one, also after the app was closed', async () => {
    const app = await open();
    const { job } = await first(app);
    const s = await second(app);
    await s.not(new app.Trouble({ code: 'failed', reason: 'nullifier exists' }));
    expect(s.job.end).toMatchObject({ ok: false, pending: false, error: { problem: { code: 'thisOneNot' } } });
    expect(app.explain((s.job.end as { error: unknown }).error, 'en')).toMatch(/Both can never go out/);
    expect(slips().map((x: any) => x.id)).toEqual([job.id]);
    expect(app.isOpen()).toBe(true);
    const again = await open();
    again.resume();
    await settled();
    expect(again.job()).toMatchObject({ id: job.id, end: { pending: true } });
    again.hear(balance({ m1a: { made: itself } }));
    expect([slips(), bot.heard.at(-1)!.body]).toMatchObject([[], { id: job.id, state: 'done', hash: '0xbeef' }]);
  });

  it('says that the money went out once when it is the first one that turns up', async () => {
    const app = await open();
    const { job } = await first(app);
    const s = await second(app);
    await s.not(new app.PendingError(''));
    app.hear(balance({ u1a: { made: { hash: '0x1', at: 0 }, spent: itself }, m1a: { made: itself } }));
    expect(s.job.end).toMatchObject({ ok: false, pending: false, error: { problem: { code: 'theFirstWent' } } });
    expect(slips()).toEqual([]);
    expect(bot.heard.map((x) => [x.body.id, x.body.state])).toContainEqual([job.id, 'done']);
    // Either of the two names stands for money that has gone out.
    expect([job.id, s.job.id, 'another'].map(app.hasGone)).toEqual([true, true, false]);
  });

  it('is over with all the others when the third one goes through, and the bot does not go on waiting for any of them', async () => {
    const app = await open();
    const { job } = await first(app);
    const s = await second(app);
    await s.not(new app.PendingError(''));
    vi.setSystemTime(NOW + 2 * MINUTE);
    const like = app.openLike(pay)!;
    expect(like).toEqual({ ids: [s.job.id, job.id], used: ['u1a'] });
    const last = await handmade(app, { what: pay, repeats: like.ids }, 'c');
    await last.handOver(like.used);
    await last.accept();
    await last.ok();
    expect([last.job.end, slips(), app.isOpen(), app.openLike(pay)]).toMatchObject([{ ok: true }, [], false, undefined]);
    expect([job.id, s.job.id, last.job.id].map(app.hasGone)).toEqual([true, true, true]);
    const ends = new Map(bot.heard.filter((x) => x.body.id).map((x) => [x.body.id, x.body.state]));
    expect([job.id, s.job.id, last.job.id].map((id) => ends.get(id))).toEqual(['failed', 'failed', 'done']);
  });

  it('is known by the note of the window that has seen it go out', async () => {
    const one = await open();
    const { job } = await first(one);
    const two = await open();
    two.resume();
    await settled();
    two.hear(balance({ m1a: { made: itself } }));
    expect([one.hasGone(job.id), two.hasGone(job.id)]).toEqual([true, true]);
  });

  it('is known to have gone out also in a browser that keeps nothing', async () => {
    keeps = false;
    const app = await open();
    const { job } = await first(app);
    expect(app.hasGone(job.id)).toBe(false);
    app.hear(balance({ m1a: { made: itself } }));
    expect(app.hasGone(job.id)).toBe(true);
  });

  it('takes what all of the open ones have taken, and nothing where they have nothing in common', async () => {
    const app = await open();
    await first(app);
    vi.setSystemTime(NOW + MINUTE);
    const s = await handmade(app, { what: pay }, 'b');
    await s.handOver(['u1a', 'u9']);
    await s.not(new app.PendingError(''));
    expect(app.openLike(pay)!.used).toEqual(['u1a']);
    vi.setSystemTime(NOW + 2 * MINUTE);
    const t = await handmade(app, { what: pay }, 'c');
    await t.handOver(['u9']);
    await t.not(new app.PendingError(''));
    expect(app.openLike(pay)).toMatchObject({ ids: { length: 3 }, used: [] });
  });
});

describe('a money step that goes well', () => {
  it('is written down before it is handed over, told to the bot at every turn, and tidied away at the end', async () => {
    const app = await open();
    const s = await handmade(app);
    const { id } = s.job;
    expect(id).toMatch(/^[0-9a-f]{24}$/);
    // Until something is handed over there is nothing to find again, and the screen cannot be left by accident.
    expect([slips(), seen.locks, app.underWay()]).toEqual([[], [true], true]);
    await s.handOver();
    expect(slips()).toEqual([{ id, what: buy, fee: 0.031, at: NOW, used: ['u1'], made: ['m1', 'm2'] }]);
    expect(app.isNoted(s.job)).toBe(true);
    // The bot can recognise the trade on the chain by what it gives, what it brings and what leaves the account.
    const word = { id, of: 'my-account-1', ago: 0, paid: buy.paid, got: buy.got, leaves: 10.031 };
    expect(bot.heard).toEqual([{ path: '/api/sync', body: { ...word, state: 'handed' } }]);

    await s.accept();
    expect(slips()[0].requestId).toBe('req-1');
    expect(seen.locks).toEqual([true, false]);
    expect(bot.heard[1]).toEqual({ path: '/api/sync', body: { ...word, state: 'going' } });
    expect(app.job()).toMatchObject({ accepted: true, told: true });
    // It is still on its way here, so it is not one of those that nobody knows the outcome of.
    expect(app.unsettled(ME)).toEqual([]);

    s.step('pending', 45);
    expect(app.job()).toMatchObject({ stage: 'pending', expect: 45, since: NOW });
    await vi.advanceTimersByTimeAsync(41_000);
    s.step('proofGeneration');
    // Another stage does not start the count anew.
    expect(app.job()).toMatchObject({ stage: 'proofGeneration', expect: 45, since: NOW });
    await s.ok();
    expect(s.job.end).toMatchObject({ ok: true, hash: '0xfeed', seconds: 41 });
    expect(kept.has(SLIP)).toBe(false);
    expect(words()).toEqual(['handed', 'going', 'done']);
    expect(bot.heard[2].body).toMatchObject({ id, ago: 41_000, hash: '0xfeed' });
    // The fee and the seconds are not on the chain, so this phone notes them.
    expect(JSON.parse(kept.get('notes-v1')!).feed).toMatchObject({ kind: 'trade', of: 'my-account-1', paid: 10, fee: { symbol: 'USDT', amount: 0.031 }, seconds: 41 });
    // No screen shows it, so it is said in one line, and then it is over.
    expect(seen.toasts).toEqual([expect.stringContaining('Bought')]);
    expect([app.job(), app.underWay()]).toEqual([undefined, false]);
  });

  it('that ends while a screen is open which does not show it is told in one line, whatever has shown it before', async () => {
    const app = await open();
    // Whoever approves comes to the screen of this step first, and may go on from there to the settings.
    const page = { live: true } as Parameters<App['watch']>[0];
    // The screen of a step makes room for its receipt as soon as it hears of the end.
    app.watch(page, () => app.job()?.end && Object.assign(page, { live: false }));
    const looked = await handmade(app);
    await looked.handOver();
    await looked.accept();
    await looked.ok();
    expect(seen.toasts).toEqual([]);
    app.clearJob();
    for (const [i, end] of (['ok', 'not'] as const).entries()) {
      const s = await handmade(app, {}, `x${i}`);
      await s.handOver();
      await s.accept(`req-x${i}`);
      Object.assign(page, { live: false });
      await (end === 'ok' ? s.ok() : s.not(new app.Trouble({ code: 'failed', reason: '' })));
    }
    expect(seen.toasts.map((line) => textOf(line).trim())).toEqual(['Done: Bought PEPE', 'PEPE was not bought']);
  });

  it.each([
    ['en', ['Done: Received USDT', 'Done: Sent USDT', 'Done: Bought PEPE']],
    ['ko', ['끝났습니다: USDT 입금', '끝났습니다: USDT 송금', '끝났습니다: PEPE 구매']],
  ] as const)('what is done is said in that line, and not how much it was: the amounts may be covered (%s)', async (lang, lines) => {
    const app = await open(lang);
    const some = { symbol: 'USDT', amount: 20 };
    const steps: Task['what'][] = [{ kind: 'add', amount: some }, { kind: 'send', sent: some, to: { kind: 'wallet', address: `0x${'1'.repeat(40)}` } }, buy];
    for (const [i, what] of steps.entries()) {
      const s = await handmade(app, { what }, String(i));
      await s.handOver();
      await s.accept(`req-${i}`);
      await s.ok();
    }
    expect(seen.toasts.map((line) => textOf(line).trim())).toEqual(lines);
  });

  it('stays on the screen that shows it', async () => {
    const app = await open();
    const page = { live: true } as Parameters<App['watch']>[0];
    const told = vi.fn();
    app.watch(page, told);
    const s = await handmade(app);
    await s.handOver();
    // At once, and not only with the next second.
    for (const change of [s.accept, s.ok]) {
      told.mockClear();
      await change();
      expect(told).toHaveBeenCalled();
    }
    expect(seen.toasts).toEqual([]);
    expect(app.job()?.end?.ok).toBe(true);
  });

  it('tells the bot of money put in, sent in the open and sent inside AnomaPay what a stranger could know of it', async () => {
    const wallet = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as const };
    for (const [what, body] of [
      [{ kind: 'add', amount: { symbol: 'USDT', amount: 5 }, from: wallet.address }, { got: { symbol: 'USDT', amount: 5 } }],
      [{ kind: 'send', sent: { symbol: 'USDT', amount: 5 }, to: wallet }, { paid: { symbol: 'USDT', amount: 5 }, leaves: 5.031, open: true }],
      [{ kind: 'send', sent: { symbol: 'USDT', amount: 5 }, to: { kind: 'anomapay', payAddress: 'somebody' } }, { paid: { symbol: 'USDT', amount: 5 }, leaves: 5.031, open: false }],
    ] as Array<[Task['what'], object]>) {
      bot.heard.length = 0;
      const s = await handmade(await open(), { what });
      await s.handOver();
      await s.accept();
      for (const { body: said } of bot.heard) {
        const { id, of, ago, state, ...shown } = said;
        expect(shown).toEqual(body);
      }
      expect(words()).toEqual(['handed', 'going']);
      // Where it went, or came from, is nobody's business but this phone's.
      expect(JSON.stringify(bot.heard)).not.toMatch(/0x1{40}|somebody/);
      await s.ok();
      // The phone itself knows it, all of it, and how much arrived there: so it can offer to send there again.
      const { feed } = JSON.parse(kept.get('notes-v1')!);
      const to = what.kind === 'send' && (what.to.kind === 'wallet' ? what.to.address : what.to.payAddress);
      expect([feed.kind, feed.to, feed.paid, feed.from]).toEqual(to ? [to === 'somebody' ? 'hidden' : 'open', to, 5, undefined] : ['deposit', undefined, undefined, wallet.address]);
      kept.delete('notes-v1');
    }
  });

  it('of a sale keeps what the coins had cost, also when the app is closed in between', async () => {
    const sell = { kind: 'sell' as const, paid: buy.got, got: buy.paid };
    const s = await handmade(await open(), { what: sell, cost: 9.5 });
    await s.handOver();
    await s.accept();
    expect([s.job.cost, slips()[0].cost]).toEqual([9.5, 9.5]);
    const app = await open();
    app.wallet.outcome.mockReturnValue(new Promise(() => undefined));
    app.resume();
    expect(app.job()).toMatchObject({ what: sell, cost: 9.5 });
  });

  it('is followed by a new look at the balance, and money once put in is not waited for any more', async () => {
    const add = { kind: 'add' as const, amount: { symbol: 'USDT', amount: 5 } };
    for (const [what, how, after] of [
      [buy, 'done', ['balance read anew']],
      [buy, 'shown', []],
      [add, 'done', ['balance read anew', 'money moved into my-account-1']],
      [add, 'shown', ['money moved into my-account-1']],
      [add, 'failed', ['balance read anew']],
      [{ ...add, amount: { symbol: 'PEPE', amount: 5 } }, 'done', ['balance read anew']],
    ] as Array<[Task['what'], string, string[]]>) {
      kept.clear();
      seen.after.length = 0;
      const app = await open();
      const s = await handmade(app, { what });
      await s.handOver();
      await s.accept();
      if (how === 'done') await s.ok();
      else if (how === 'failed') await s.not(new Error('no'));
      // The account that was just read shows it already.
      else app.hear(balance({ m1: { made: itself } }));
      expect(seen.after, `${what.kind} ${how}`).toEqual(after);
    }
  });

  it('is told to nobody who does not look after this account, but an order from the chat always to the bot it came from', async () => {
    const step = async (app: App, part: Partial<Task> = {}) => {
      bot.heard.length = 0;
      const s = await handmade(app, part);
      await s.handOver();
      await s.accept();
      await s.ok();
      return paths();
    };
    const app = await open();
    expect(await step(app)).toEqual(['/api/sync', '/api/sync', '/api/sync']);
    // The bot has another account in view by now, or did not say.
    for (const me of [{ ...app.state.me!, payAddress: `${'x'.repeat(40)}another-one1` }, null]) {
      app.state.me = me;
      expect(await step(app)).toEqual([]);
      expect(await step(app, { order: 'o1' })).toEqual(['/api/order/o1/take', '/api/order/o1/result', '/api/order/o1/result']);
    }
    // Practice is booked where it is done.
    expect(await step(app, { practice: true, account: undefined, order: 'o1' })).toEqual([]);
  });

  it('with pretend money leaves no trace, here or at the bot', async () => {
    const app = await open();
    const s = await handmade(app, { practice: true, account: undefined });
    await s.handOver();
    expect(app.isNoted(s.job)).toBe(true);
    await s.accept();
    await s.ok({ received: 1_900_000 });
    expect(s.job).toMatchObject({ end: { ok: true }, what: { got: { amount: 1_900_000 } } });
    expect([kept.size, bot.heard]).toEqual([0, []]);
  });

  it('is felt in the hand at its end, once, and then nothing goes on ticking', async () => {
    const app = await open();
    const good = await handmade(app, {}, 'a');
    await good.handOver();
    await good.accept();
    expect(seen.felt).toEqual([]);
    await good.ok();
    const bad = await handmade(app, {}, 'b');
    await bad.not(new Error('no'));
    expect(seen.felt).toEqual(['success', 'error']);
    await vi.advanceTimersByTimeAsync(10_000);
    expect([seen.felt.length, vi.getTimerCount()]).toEqual([2, 0]);
  });

  it('tells at the end what the fee really was, where AnomaPay names it, and otherwise the one that was agreed to', async () => {
    for (const [said, is] of [[0.044, 0.044], [undefined, 0.031]] as const) {
      const app = await open();
      const s = await handmade(app, {}, String(said));
      await s.handOver();
      await s.ok({ txHash: '0xfeed', fee: said } as Done);
      expect(s.job.fee, String(said)).toBe(is);
    }
  });

  it('is followed to its end even in a browser that keeps nothing', async () => {
    keeps = false;
    const app = await open();
    const s = await handmade(app);
    await s.handOver();
    // Its person must not leave this screen, or nobody will know of it here any more.
    expect(app.isNoted(s.job)).toBe(false);
    await s.not(new app.PendingError(''));
    expect(app.unsettled(ME)).toEqual([buy]);
    app.hear(balance({ m1: { made: itself } }));
    expect(s.job.end).toMatchObject({ ok: true, hash: '0xbeef' });
    expect(app.unsettled(ME)).toEqual([]);
  });
});

describe('a money step that goes wrong', () => {
  it('before it was handed over has changed nothing: nothing is kept, the bot hears nothing, and the next one may start', async () => {
    const app = await open();
    const s = await handmade(app);
    await s.not(new app.Trouble({ code: 'noQuote' }));
    expect(s.job).toMatchObject({ handed: false, end: { ok: false, pending: false } });
    expect([slips(), bot.heard, seen.locks]).toEqual([[], [], [true, false]]);
    expect((await handmade(app)).began()).toBe(true);
  });

  it('is told to the bot with the reason, in the person’s language', async () => {
    const app = await open('ko');
    const s = await handmade(app);
    await s.handOver();
    await s.accept();
    await s.not(new app.Trouble({ code: 'failed', reason: 'slippage <b>' }));
    expect(words()).toEqual(['handed', 'going', 'failed']);
    expect(bot.heard[2].body.reason).toBe('처리하는 사이에 가격이 달라져서 거래하지 않았습니다. 돈은 그대로 있습니다.');
    expect(slips()).toEqual([]);
  });

  it('is explained by what was done when its time had run out, also when that is only found out later', async () => {
    const amount = { symbol: 'USDT', amount: 5 };
    for (const [what, sentence] of [
      [buy, 'the price no longer held, so nothing was traded. Your money is where it was.'],
      [{ kind: 'add', amount }, 'Your approval had run out before AnomaPay got to it. Your money is still at your deposit address.'],
      [{ kind: 'send', sent: amount, to: { kind: 'wallet', address: '0x1111111111111111111111111111111111111111' } }, 'AnomaPay says that this did not go through. Your money is where it was.'],
    ] as Array<[Task['what'], string]>) {
      for (const how of ['at once', 'asked again', 'opened again']) {
        kept.clear();
        const app = await open();
        const s = await handmade(app, { what });
        await s.handOver();
        await s.accept();
        const no = () => new app.Trouble({ code: 'failed', reason: 'Deadline expired' });
        let end = app;
        if (how === 'at once') await s.not(no());
        else {
          await s.not(new app.PendingError('req-1'));
          if (how === 'opened again') end = await open();
          end.wallet.outcome.mockRejectedValue(new end.Trouble({ code: 'failed', reason: 'Deadline expired' }));
          end.wallet.balances.mockResolvedValue(balance());
          if (how === 'opened again') end.resume();
          else await end.askAgain();
          await settled();
        }
        const { end: ended } = end.job()!;
        expect(ended, how).toMatchObject({ ok: false, pending: false });
        expect(end.explain((ended as { error: unknown }).error, 'en'), `${what.kind} ${how}`).toContain(sentence);
      }
    }
  });

  it('keeps what was said of it before the yes, for the receipt, also when that comes only after the app was closed', async () => {
    const app = await open();
    const found = { level: 'easy' as const, unsure: ['in' as const] };
    const s = await handmade(app, { found });
    await s.handOver();
    await s.accept();
    expect([app.job()!.found, slips()[0].found]).toEqual([found, found]);
    // Closed and opened again.
    const later = await open();
    later.wallet.outcome.mockImplementation(() => new Promise(() => undefined));
    later.resume();
    await settled();
    expect(later.job()!.found).toEqual(found);
  });

  it('and whose outcome nobody knows stays written down, and is never called failed', async () => {
    const app = await open();
    const s = await handmade(app);
    await s.handOver();
    await s.not(new app.PendingError(''));
    expect(s.job.end).toMatchObject({ ok: false, pending: true });
    expect(words()).toEqual(['handed', 'unknown']);
    // The bot does not say that AnomaPay has it, because nobody knows that.
    expect(bot.heard[1].body.arrived).toBe(false);
    expect(slips()).toMatchObject([{ made: ['m1', 'm2'] }]);
    // It is not put away either: the home screen keeps showing it, and the next step is warned of it.
    app.clearJob();
    expect(app.job()).toBe(s.job);
    expect(app.unsettled(ME)).toEqual([buy]);
  });

  it('and is still waiting for an answer is not given up by the account, however long the phone was asleep', async () => {
    const app = await open();
    const s = await handmade(app);
    await s.handOver();
    vi.setSystemTime(NOW + 45 * MINUTE);
    app.hear(balance());
    expect(app.underWay()).toBe(true);
    await s.accept();
    await s.ok();
    expect(words()).toEqual(['handed', 'going', 'done']);
  });

  it('asks a bot that is down again after half a second, one second, two and so on, and not without a pause', async () => {
    await open();
    const { insist } = await import('../miniapp/src/bot.js');
    bot.answer = () => 'down';
    const end = insist('/api/planned', { id: 'x' }, 8_000).catch((e: any) => e.problem.code);
    const asked: number[] = [];
    for (let ms = 0; ms <= 10_000; ms += 500) {
      asked.push(bot.heard.length);
      await vi.advanceTimersByTimeAsync(500);
    }
    // Asked at 0, 0.5, 1.5, 3.5 and 7.5 seconds. The next time would come after the eight seconds are over.
    expect(asked).toEqual([1, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 4, 4, 4, 4, 5, 5, 5, 5, 5, 5]);
    expect(await end).toBe('botDown');
  });

  it('does not wait for a bot that is silent or down', async () => {
    for (const how of ['silent', 'down'] as const) {
      bot.answer = () => how;
      const s = await handmade(await open());
      await s.handOver();
      await s.accept();
      // Until it is known whether the bot heard, nothing is promised.
      if (how === 'silent') expect(s.job.told).toBeUndefined();
      await vi.advanceTimersByTimeAsync(3_100);
      expect(s.job.told).toBe(false);
      await s.ok();
      expect(s.job.end?.ok).toBe(true);
    }
  });
});

describe('an order from the chat', () => {
  const ORDER = '/api/order/a%2Fb';
  /** Handing over waits for the bot, and that may take a while. */
  async function handingOver(s: Awaited<ReturnType<typeof handmade>>, ms = 0): Promise<unknown> {
    const over = s.handOver().then(() => 'handed over', (e: unknown) => e);
    await vi.advanceTimersByTimeAsync(ms);
    return over;
  }
  const code = (e: unknown) => (e as { problem?: { code: string } }).problem?.code;

  it('is asked for before it is handed over, and written down only then', async () => {
    const app = await open();
    const s = await handmade(app, { order: 'a/b' });
    const { id } = s.job;
    let before: unknown;
    bot.answer = (path) => {
      if (path.endsWith('/take')) before = { handed: s.job.handed, slips: slips() };
      return [200, { ok: true }];
    };
    await s.handOver();
    // The app may be closed in the middle of the question: then it is certain that nothing went out.
    expect(before).toEqual({ handed: false, slips: [] });
    expect(bot.heard).toEqual([{ path: `${ORDER}/take`, body: { id, of: 'my-account-1', ago: 0, paid: buy.paid, got: buy.got, leaves: 10.03 } }]);
    expect(slips()).toMatchObject([{ id, order: 'a/b', made: ['m1', 'm2'] }]);
    await s.accept();
    await s.ok();
    expect(paths()).toEqual([`${ORDER}/take`, `${ORDER}/result`, `${ORDER}/result`]);
    expect(words()).toEqual(['going', 'done']);
    expect(app.triedHere('a/b')).toBe(false);
  });

  it('is not handed over when the bot says no, whatever the reason', async () => {
    for (const [answer, reason] of [
      [[409, { error: 'order-taken' }], 'orderTaken'],
      [[409, { error: 'order-closed' }], 'orderClosed'],
      [[409, { error: 'order-old' }], 'orderOld'],
      [[404, { error: 'no-order' }], 'orderGone'],
      [[409, { error: 'refused', text: 'That is over your limit.' }], 'refused'],
      [[409, { error: 'other-account' }], 'otherAccount'],
      [[401, { error: 'not-from-telegram' }], 'signedOut'],
      [[429, {}], 'tooMany'],
    ] as Array<[Answer, string]>) {
      const app = await open();
      Object.assign(bot, { heard: [], answer: (path: string) => (path.endsWith('/take') ? answer : [200, { ...app.state.me, payAddress: 'another' }]) });
      const s = await handmade(app, { order: 'a/b' });
      const error = await handingOver(s);
      expect(code(error)).toBe(reason);
      await s.not(error);
      expect(s.job).toMatchObject({ handed: false, end: { ok: false, pending: false } });
      expect([slips(), app.triedHere('a/b')], reason).toEqual([[], false]);
      // One clear word is enough. Of another account the phone asks which one it is by now.
      expect(paths(), reason).toEqual(reason === 'otherAccount' ? [`${ORDER}/take`, '/api/me'] : [`${ORDER}/take`]);
      if (reason === 'otherAccount') expect(app.state.me!.payAddress).toBe('another');
    }
  });

  it('is asked for again under the same name when the answer got lost', async () => {
    const app = await open();
    // Something in front of the bot answers in its place, and the first time nothing at all.
    const answers: Answer[] = ['down', [502, {}], [500, { error: 'server' }], [200, { ok: true }]];
    bot.answer = () => answers.shift() ?? [200, { ok: true }];
    const s = await handmade(app, { order: 'a/b' });
    expect(await handingOver(s, 5_000)).toBe('handed over');
    expect(paths()).toEqual(Array(4).fill(`${ORDER}/take`));
    expect(new Set(bot.heard.map((x) => x.body.id))).toEqual(new Set([s.job.id]));
    expect(slips()).toMatchObject([{ id: s.job.id }]);
  });

  it('is not handed over while the bot is silent, and the next try says that nothing came of this one', async () => {
    const app = await open();
    bot.answer = () => 'silent';
    const first = await handmade(app, { order: 'a/b' });
    const error = await handingOver(first, 9_000);
    expect(code(error)).toBe('botSilent');
    await first.not(error);
    expect([first.job.handed, slips()]).toEqual([false, []]);
    // It may have said yes, and only its answer got lost. So it hears that nothing came of it, as far as it hears.
    expect(bot.heard.at(-1)).toEqual({ path: `${ORDER}/back`, body: { id: first.job.id } });
    expect(app.triedHere('a/b')).toBe(true);
    const second = await handmade(app, { order: 'a/b' });
    await second.not(await handingOver(second, 9_000));

    // Any of them may be the one that the bot gave it to.
    Object.assign(bot, { heard: [], answer: () => [200, { ok: true }] });
    const third = await handmade(app, { order: 'a/b' });
    expect(await handingOver(third)).toBe('handed over');
    expect(bot.heard[0].body).toMatchObject({ id: third.job.id, instead: [first.job.id, second.job.id] });
    expect(app.triedHere('a/b')).toBe(false);
  });

  it('is not handed over on a page that only looks like a yes', async () => {
    const app = await open();
    const s = await handmade(app, { order: 'a/b' });
    vi.stubGlobal('fetch', async () => new Response('<h1>We are being updated</h1>', { status: 200 }));
    expect(code(await handingOver(s, 9_000))).toBe('botSilent');
    vi.stubGlobal('fetch', askBot);
    bot.answer = () => [200, {}];
    expect(code(await handingOver(await handmade(await open(), { order: 'a/b' }), 9_000))).toBe('botSilent');
    expect(slips()).toEqual([]);
  });

  it('is given back when AnomaPay turns it down at once, and can be tried again here', async () => {
    const app = await open();
    const first = await handmade(app, { order: 'a/b' });
    await first.handOver();
    await first.not(new Error('400 no'));
    expect(bot.heard.at(-1)).toEqual({ path: `${ORDER}/back`, body: { id: first.job.id } });
    expect([slips(), app.triedHere('a/b')]).toEqual([[], true]);
    const second = await handmade(app, { order: 'a/b' });
    await second.handOver();
    expect(bot.heard.at(-1)!.body).toMatchObject({ id: second.job.id, instead: [first.job.id] });
    // Once AnomaPay had it, a failure is the end of the order.
    await second.accept();
    await second.not(new Error('failed'));
    expect(words()).toEqual(['going', 'failed']);
    expect(app.triedHere('a/b')).toBe(false);
  });

  it('stays given away when only AnomaPay’s answer got lost', async () => {
    const app = await open();
    const s = await handmade(app, { order: 'a/b' });
    await s.handOver();
    await s.not(new app.PendingError(''));
    expect(paths()).toEqual([`${ORDER}/take`, `${ORDER}/result`]);
    expect(bot.heard.at(-1)!.body).toMatchObject({ id: s.job.id, state: 'unknown', arrived: false });
    expect(app.triedHere('a/b')).toBe(false);
  });

  it('that is over for the chat can still be shown by the phone that did it', async () => {
    const app = await open();
    const s = await handmade(app, { order: 'a/b' });
    await s.handOver();
    await s.accept();
    expect([app.resume('a/b'), app.resume('other')]).toEqual([true, false]);
    await s.not(new app.PendingError('req-1', 'pending'));
    expect(app.resume('a/b')).toBe(true);
    // Another step has been done since, and this one is taken up again by its slip.
    const later = await handmade(app);
    await later.ok();
    expect(app.job()).toBeUndefined();
    app.wallet.outcome.mockReturnValue(new Promise(() => undefined));
    expect(app.resume('other')).toBe(false);
    expect(app.resume('a/b')).toBe(true);
    expect(app.job()).toMatchObject({ id: s.job.id, order: 'a/b', resumed: true });
    expect(app.underWay()).toBe(true);
    // Not while something else is on its way here.
    const busy = await open();
    vi.setSystemTime(NOW + 7 * MINUTE);
    const now = await handmade(busy);
    expect(busy.resume('a/b')).toBe(false);
    expect(busy.job()).toBe(now.job);
  });

  it('that failed here is not shown as if it were still open', async () => {
    const app = await open();
    app.watch({ live: true } as Parameters<App['watch']>[0], () => undefined);
    const s = await handmade(app, { order: 'a/b' });
    await s.not(new app.Trouble({ code: 'noQuote' }));
    expect(app.job()).toBe(s.job);
    expect(app.resume('a/b')).toBe(false);
  });
});

describe('only one money step at a time', () => {
  it('in this window', async () => {
    const app = await open();
    const s = await handmade(app);
    await expect(handmade(app)).rejects.toThrow(app.Trouble);
    await s.handOver();
    await s.accept();
    await expect(handmade(app)).rejects.toThrow(app.Trouble);
    await s.ok();
    expect((await handmade(app)).began()).toBe(true);
  });

  it('in all windows of this browser, from the first moment on and for as long as another one may still be waiting', async () => {
    const [one, two] = [await open(), await another()];
    const s = await handmade(one);
    const refused = await handmade(two);
    expect(refused.began()).toBe(false);
    expect(refused.job).toMatchObject({ handed: false, end: { ok: false, pending: false, error: { problem: { code: 'busy' } } } });
    // Practice has nothing to do with it, and neither has another account.
    expect((await handmade(two, { practice: true, account: undefined })).began()).toBe(true);
    expect((await handmade(await another(), { account: `${'x'.repeat(40)}another-one1` })).began()).toBe(true);

    await s.handOver();
    await s.accept();
    // AnomaPay has it. From here on the slip tells the others.
    const three = await another();
    for (const ms of [0, 5 * MINUTE]) {
      vi.setSystemTime(NOW + ms);
      await expect(handmade(three)).rejects.toThrow(three.Trouble);
    }
    vi.setSystemTime(NOW + 6 * MINUTE + 1);
    expect((await handmade(three)).began()).toBe(true);
    // The one who refused has thrown nothing away that was not its own.
    expect(slips()).toMatchObject([{ id: s.job.id }]);
  });

  it('also where the browser has no such turns, or keeps them from this page', async () => {
    const no = async () => {
      throw new DOMException('Not here', 'SecurityError');
    };
    for (const without of [{}, { locks: { request: no } }]) {
      kept.clear();
      browser(without);
      const [one, two] = [await open(), await another()];
      const [first, second] = [await handmade(one), await handmade(two)];
      expect([first.began(), second.began()]).toEqual([true, true]);
      await first.handOver();
      // Two requests are ready, but only the first one goes out.
      await expect(second.handOver()).rejects.toThrow(two.Trouble);
      await second.not(new two.Trouble({ code: 'busy' }));
      expect(second.job.handed).toBe(false);
      expect(slips()).toMatchObject([{ id: first.job.id }]);
    }
  });
});

describe('another window', () => {
  it('opened while the first one waits for AnomaPay does not talk over it, and goes along with it', async () => {
    const one = await open();
    const s = await handmade(one);
    await s.handOver();
    const two = await another();
    two.resume();
    await settled();
    expect(two.job()).toMatchObject({ id: s.job.id, accepted: false, end: { pending: true } });
    expect(words()).toEqual(['handed']);

    await s.accept('req-7');
    // Asked for it now, it asks AnomaPay by the number that the first one was given since.
    two.wallet.outcome.mockRejectedValue(new two.PendingError('req-7', 'proofGeneration'));
    two.wallet.balances.mockResolvedValue(balance());
    await two.askAgain();
    expect(two.wallet.outcome).toHaveBeenCalledWith(expect.objectContaining({ requestId: 'req-7' }), expect.any(Function), 0);
    expect(two.job()).toMatchObject({ accepted: true, heard: 'proofGeneration' });

    // The first one has seen the end, and the account does not show it yet: nothing is left to wait for here.
    await s.ok();
    const told = vi.fn();
    two.watch({ live: true } as Parameters<App['watch']>[0], told);
    two.hear(balance());
    expect([two.job(), told.mock.calls.length]).toEqual([undefined, 1]);
    expect(words()).toEqual(['handed', 'going', 'done']);
  });

  it('has asked AnomaPay and heard how it ended: then the first one has nothing left to wait for either', async () => {
    const one = await open();
    const s = await handmade(one);
    await s.handOver();
    await s.accept();
    await s.not(new one.PendingError('req-1'));
    const two = await another();
    two.wallet.outcome.mockRejectedValue(new Error('failed'));
    two.resume();
    await settled();
    expect(slips()).toEqual([]);
    one.hear(balance());
    expect(one.job()).toBeUndefined();
    expect(words()).toEqual(['handed', 'going', 'unknown', 'going', 'failed']);
  });

  it('that knows since when AnomaPay has it keeps this one from giving up', async () => {
    const one = await open();
    const s = await handmade(one);
    await s.handOver();
    const two = await another();
    two.resume();
    await s.accept();
    vi.setSystemTime(NOW + 31 * MINUTE);
    two.hear(balance());
    expect(two.job()).toMatchObject({ accepted: true, end: { pending: true } });
  });

  it('shows the end too when the account shows it, and leaves what the first one knows better', async () => {
    const one = await open();
    const s = await handmade(one);
    await s.handOver();
    const two = await another();
    two.watch({ live: true } as Parameters<App['watch']>[0], () => undefined);
    two.resume();
    await s.accept();
    await vi.advanceTimersByTimeAsync(41_000);
    await s.ok({ txHash: '0xbeef', fee: 0.031 });
    two.hear(balance({ m1: { made: itself } }));
    expect(two.job()!.end).toEqual({ ok: true, at: NOW + 20_000, hash: '0xbeef' });
    expect(JSON.parse(kept.get('notes-v1')!).beef).toMatchObject({ seconds: 41, paid: 10 });
  });

  it('shows the end of a payment of everything, too, of which nothing is left in the account but what the first one has noted', async () => {
    const one = await open();
    const s = await handmade(one, { what: { kind: 'send', sent: { symbol: 'USDT', amount: 5 }, to: { kind: 'wallet', address: `0x${'1'.repeat(40)}` } } });
    await s.handOver(['u1'], []);
    const two = await another();
    two.watch({ live: true } as Parameters<App['watch']>[0], () => undefined);
    two.resume();
    await s.accept();
    await s.ok({ txHash: '0xbeef', fee: 0.031 });
    two.hear(balance({ u1: { spent: itself } }));
    expect(two.job()!.end).toEqual({ ok: true, at: itself.at, hash: '0xbeef' });
  });
});

describe('after the app was closed in between', () => {
  /** Handed over, perhaps accepted, and then the app was closed. */
  async function left(accepted: boolean, part: Partial<Task> = {}, made?: string[]): Promise<App> {
    const s = await handmade(await open(), part);
    await s.handOver(['u1'], made);
    if (accepted) {
      await s.accept();
      vi.setSystemTime(NOW + 2000);
      s.step('pending', 45);
    }
    bot.heard.length = 0;
    return open();
  }

  it('asks AnomaPay how it ended, tells the bot once more, and does not claim to know how long it took', async () => {
    const app = await left(true, { order: 'o1' });
    app.wallet.outcome.mockResolvedValue({ txHash: '0xfeed' });
    vi.setSystemTime(NOW + 90_000);
    const [{ id }] = slips();
    app.resume();
    expect(app.job()).toMatchObject({ id, what: buy, order: 'o1', fee: 0.031, startedAt: NOW, accepted: true, resumed: true, stage: 'pending' });
    // The light round its coin goes on from where it was: AnomaPay is not asked for another estimate.
    expect(app.job()).toMatchObject({ expect: 45, since: NOW + 2000 });
    const job = app.job()!;
    await settled();
    expect(app.wallet.outcome).toHaveBeenCalledWith(expect.objectContaining({ requestId: 'req-1', used: ['u1'], made: ['m1', 'm2'], at: NOW }), expect.any(Function));
    expect(job.end).toMatchObject({ ok: true, hash: '0xfeed', seconds: undefined });
    expect(words()).toEqual(['going', 'done']);
    expect(bot.heard.map((x) => x.body.id)).toEqual([id, id]);
    expect(slips()).toEqual([]);
  });

  it('without an answer from AnomaPay it finds the trade in the account itself, by the names known beforehand', async () => {
    const app = await left(false);
    app.resume();
    await settled();
    const job = app.job()!;
    expect(job.end).toMatchObject({ ok: false, pending: true });
    // The first window can no longer say so.
    expect(bot.heard).toMatchObject([{ body: { state: 'unknown', arrived: false } }]);
    // This one holds up nobody with it: neither other windows nor the next step.
    expect(turns.size).toBe(0);
    vi.setSystemTime(NOW + 50_000);
    app.hear(balance({ something: { made: other }, else: {} }));
    expect(job.end).toMatchObject({ pending: true });
    app.hear(balance({ u1: { made: other, spent: itself }, m2: { made: itself } }));
    expect(job.end).toEqual({ ok: true, at: NOW + 20_000, hash: '0xbeef' });
    expect(slips()).toEqual([]);
    expect(bot.heard.at(-1)!.body).toMatchObject({ state: 'done', hash: '0xbeef' });
  });

  it('lets the next step begin, whatever became of this one', async () => {
    const app = await left(false);
    app.resume();
    await settled();
    expect((await handmade(app)).began()).toBe(true);
    // Another window does not know that somebody has seen to it.
    const two = await another();
    await expect(handmade(two)).rejects.toThrow(two.Trouble);
  });

  it('counts from the moment in which it began, not from the one in which it was signed', async () => {
    const s = await handmade(await open());
    vi.setSystemTime(NOW + 25_000);
    await s.handOver();
    const app = await open();
    app.resume();
    await settled();
    expect(app.job()).toMatchObject({ startedAt: NOW });
    expect(bot.heard.at(-1)!.body).toMatchObject({ state: 'unknown', ago: 25_000 });
  });

  it('says nothing about it to the bot of another account that was opened meanwhile', async () => {
    const app = await left(true);
    let answer!: (done: Done) => void;
    app.wallet.outcome.mockRejectedValueOnce(new app.PendingError('req-1')).mockReturnValueOnce(new Promise((ok) => (answer = ok)));
    app.wallet.balances.mockResolvedValue(balance());
    app.resume();
    await settled();
    bot.heard.length = 0;
    const asked = app.askAgain();
    const theirs = `${'x'.repeat(40)}another-one1`;
    app.state.wallet = { ...app.wallet, payAddress: theirs } as unknown as Wallet;
    app.state.me = { ...app.state.me!, payAddress: theirs };
    app.letGo();
    answer({ txHash: '0xfeed' });
    await asked;
    expect([bot.heard, slips(), app.job()]).toEqual([[], [], undefined]);
  });

  it('also finds it when what the trade brought has been used up again since', async () => {
    const app = await left(false);
    vi.setSystemTime(NOW + 40 * MINUTE);
    app.hear(balance({ u1: { spent: itself }, m1: { made: itself, spent: other }, m2: { made: itself, spent: other } }));
    expect(bot.heard.at(-1)!.body).toMatchObject({ state: 'done', hash: '0xbeef' });
    expect(slips()).toEqual([]);
  });

  it('does not believe what is said of another account', async () => {
    const app = await left(false);
    app.resume();
    vi.setSystemTime(NOW + 31 * MINUTE);
    for (const of of [`${'x'.repeat(40)}another-one1`, undefined]) {
      app.hear(balance({ m1: { made: itself } }, { of }));
      expect(app.job()!.end).toMatchObject({ ok: false, pending: true });
    }
  });

  it('knows a payment of everything by the transaction that used up exactly what was given', async () => {
    const what = { kind: 'send' as const, sent: { symbol: 'USDT', amount: 5 }, to: { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as const } };
    const gone = { u1: { spent: itself } };
    for (const [own, state] of [
      // Still there, or not in the list at all: it says nothing.
      [{ u1: {} }, 'pending'],
      [{}, 'pending'],
      // It went together with something else, or something came back: that was another step.
      [{ ...gone, u2: { spent: itself } }, 'pending'],
      [{ ...gone, rest: { made: itself } }, 'pending'],
      [{ ...gone, u2: {}, u3: { spent: other }, rest: { made: other } }, 'done'],
      [gone, 'done'],
    ] as Array<[Record<string, Trace>, string]>) {
      kept.clear();
      const app = await left(false, { what }, []);
      app.hear(balance(own));
      await settled();
      expect(words().at(-1), JSON.stringify(own)).toBe(state === 'done' ? 'done' : 'unknown');
      expect(slips()).toHaveLength(state === 'done' ? 0 : 1);
    }
  });

  it('knows a payment of everything also while another step is open, as long as that one has used something else', async () => {
    const app = await open();
    const payment = { what: { kind: 'send' as const, sent: { symbol: 'PEPE', amount: 5 }, to: { kind: 'wallet' as const, address: `0x${'1'.repeat(40)}` as `0x${string}` } } };
    const first = await handmade(app, {}, 'a');
    await first.handOver();
    await first.not(new app.PendingError(''));
    vi.setSystemTime(NOW + 7 * MINUTE);
    const second = await handmade(app, payment, 'b');
    await second.handOver(['u1b'], []);
    await second.not(new app.PendingError(''));
    app.hear(balance({ u1b: { spent: { hash: '0xcafe', at: NOW + 8 * MINUTE } } }));
    expect(second.job.end).toMatchObject({ ok: true, hash: '0xcafe' });
    expect(slips().map((s: any) => s.id)).toEqual([first.job.id]);
  });

  describe('and all of it was sent twice, because nobody answered the first time', () => {
    const to = (n: number) => ({ kind: 'wallet' as const, address: `0x${String(n).repeat(40)}` as `0x${string}` });
    const all = (n: number) => ({ what: { kind: 'send' as const, sent: { symbol: 'USDT', amount: 5 }, to: to(n) }, fee: 0.05 });
    const later = { hash: '0xbeef', at: NOW + 12 * MINUTE };
    const gone = balance({ u1: { spent: later } });
    const receiver = () => JSON.parse(kept.get('notes-v1') ?? '{}').beef?.to;
    const told = () => bot.heard.flatMap(({ body }) => (['done', 'failed'].includes(body?.state) ? [[body.id, body.state]] : []));
    /** Both gave away the same, and only one can have done so. */
    async function both(numbers: [string?, string?], then = all(2) as Partial<Task>) {
      const app = await open();
      const ids: string[] = [];
      for (const [i, number] of numbers.entries()) {
        vi.setSystemTime(NOW + i * 11 * MINUTE);
        const s = await handmade(app, i ? then : all(1));
        await s.handOver(['u1'], i && 'got' in (then.what ?? {}) ? ['m1'] : []);
        if (number) await s.accept(number);
        ids.push(s.job.id);
        if (i === 0) await s.not(new app.PendingError(number ?? ''));
        else return { app, second: s, ids };
      }
      throw new Error('two');
    }

    it('only the one that went through is done, and the other one says why it did not', async () => {
      const { app, second, ids } = await both([undefined, 'req-2']);
      vi.setSystemTime(later.at + 1000);
      app.hear(gone);
      expect(told(), 'AnomaPay has not said yet which one it was').toEqual([]);
      app.watch({ live: true } as never, () => undefined);
      await second.ok({ txHash: '0xbeef' });
      app.hear(gone);
      expect(told(), 'while the receipt is looked at, nothing else is said').toEqual([[ids[1], 'done']]);
      expect(receiver()).toBe(to(2).address);
      app.clearJob();
      app.hear(gone);
      expect(app.job()).toMatchObject({ id: ids[0], end: { ok: false, pending: false, error: { problem: { code: 'overtaken' } } } });
      expect(told()).toEqual([[ids[1], 'done'], [ids[0], 'failed']]);
      expect([receiver(), slips()]).toEqual([to(2).address, []]);
    });

    it('nor is it done when all of it was used for a purchase, of which only the taking is shown yet', async () => {
      const { app, second, ids } = await both([undefined, 'req-2'], { ...task(), what: buy });
      vi.setSystemTime(later.at + 1000);
      app.watch({ live: true } as never, () => undefined);
      app.hear(gone);
      expect(told()).toEqual([]);
      await second.ok({ txHash: '0xbeef' });
      app.hear(gone);
      app.clearJob();
      app.hear(gone);
      expect(told()).toEqual([[ids[1], 'done'], [ids[0], 'failed']]);
      expect(receiver()).toBeUndefined();
    });

    it('it may as well have been the first one, if that was only slow', async () => {
      const { app: before, second, ids } = await both(['req-1', undefined]);
      await second.not(new before.PendingError(''));
      const app = await open();
      app.wallet.outcome.mockResolvedValue({ txHash: '0xBEEF' });
      app.wallet.balances.mockResolvedValue(gone);
      vi.setSystemTime(later.at + MINUTE);
      app.hear(gone);
      expect([app.job()?.id, told()]).toEqual([ids[1], []]);
      await app.askAgain();
      // Had it failed, what the second one has taken would stay tied up.
      expect(app.wallet.outcome).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ requestId: 'req-1', used: ['u1'], held: ['u1'] }), expect.any(Function), 0);
      expect(told()).toEqual([[ids[0], 'done'], [ids[1], 'failed']]);
      expect([receiver(), slips()]).toEqual([to(1).address, []]);
    });

    it('it can only have been the second one, once AnomaPay has turned the first one down', async () => {
      const { app: before, second, ids } = await both(['req-1', undefined]);
      await second.not(new before.PendingError(''));
      const app = await open();
      app.wallet.outcome.mockRejectedValue(new app.Trouble({ code: 'failed', reason: 'no' }));
      app.wallet.balances.mockResolvedValue(balance());
      vi.setSystemTime(later.at + MINUTE);
      app.hear(balance());
      expect(app.unsettled(ME)).toHaveLength(2);
      await app.askAgain();
      // It is asked about once, warns of nothing any more, and is said when it is its turn.
      await app.askAgain();
      expect(app.wallet.outcome).toHaveBeenCalledOnce();
      expect([app.job()?.id, app.unsettled(ME), told()]).toEqual([ids[1], [all(2).what], []]);
      app.watch({ live: true } as never, () => undefined);
      app.hear(gone);
      expect(told()).toEqual([[ids[1], 'done']]);
      app.clearJob();
      app.hear(gone);
      await settled();
      expect([app.job()?.id, told(), receiver(), slips()]).toEqual([ids[0], [[ids[1], 'done'], [ids[0], 'failed']], to(2).address, []]);
    });

    it('and turned down it stays turned down, though its money is gone: then another phone has sent it', async () => {
      const app = await open();
      const s = await handmade(app, all(1));
      await s.handOver(['u1'], []);
      await s.accept('req-1');
      await s.not(new app.PendingError('req-1'));
      vi.setSystemTime(NOW + 11 * MINUTE);
      const next = await handmade(app, {}, 'b');
      await next.handOver();
      await next.not(new app.PendingError(''));
      app.wallet.outcome.mockRejectedValue(new app.Trouble({ code: 'failed', reason: 'no' }));
      app.wallet.balances.mockResolvedValue(gone);
      vi.setSystemTime(later.at + MINUTE);
      await app.askAgain();
      expect(slips().map((x: any) => [x.id, x.refused])).toEqual([[next.job.id, undefined], [s.job.id, true]]);
      expect(told()).toEqual([]);
    });

    it('when AnomaPay cannot be asked about either, nobody can say which one it was, and that is said', async () => {
      const { app: before, second, ids } = await both([undefined, undefined]);
      await second.not(new before.PendingError(''));
      const app = await open();
      const other = await open();
      for (const window of [app, other]) window.hear(gone);
      expect(app.job(), 'AnomaPay may still tell').toMatchObject({ id: ids[1], end: { pending: true } });
      vi.setSystemTime(later.at + 31 * MINUTE);
      app.hear(gone);
      expect(app.job()).toMatchObject({ id: ids[1], end: { ok: false, pending: false, error: { problem: { code: 'oneOfTwo' } } } });
      // Not a word of either having gone out, or not: one of the two would be wrong. Nor in the other window.
      expect([told(), receiver(), slips()]).toEqual([[], undefined, []]);
      other.hear(gone);
      expect([other.job(), told(), receiver()]).toEqual([undefined, [], undefined]);
    });
  });

  it('gives up after half an hour, but not while the account is only half read', async () => {
    const app = await left(false);
    app.resume();
    await settled();
    const job = app.job()!;
    vi.setSystemTime(NOW + 31 * MINUTE);
    app.hear(balance({}, { synced: false }));
    expect(job.end).toMatchObject({ pending: true });
    app.hear(balance());
    expect(job.end).toMatchObject({ ok: false, pending: false, error: { problem: { code: 'vanished' } } });
    expect(slips()).toEqual([]);
    // Not finding it proves nothing, so the bot goes on looking.
    expect(words()).toEqual(['unknown']);
  });

  it('is a payment, which has no time limit: after half an hour nobody can say what became of it, so it is not offered once more', async () => {
    const app = await open();
    const { failedOf, mayRepeat } = await import('../miniapp/src/step-words');
    for (const [what, repeat, head] of [
      [{ kind: 'send', sent: { symbol: 'USDT', amount: 5 }, to: { kind: 'wallet', address: `0x${'1'.repeat(40)}` } }, false, /^Not known whether USDT was sent$/],
      [buy, true, /was not bought$/],
    ] as const) {
      vi.setSystemTime(NOW);
      const s = await handmade(app, { what });
      await s.handOver();
      await s.not(new app.PendingError(''));
      vi.setSystemTime(NOW + 31 * MINUTE);
      app.hear(balance());
      const { end } = s.job;
      expect(end).toMatchObject({ ok: false, pending: false });
      expect([mayRepeat(s.job), failedOf(what, end && !end.ok && end.error)], what.kind).toEqual([repeat, expect.stringMatching(head)]);
      // Whoever looks at something else at that moment reads the same.
      expect(seen.toasts.at(-1)).toMatch(head);
      app.clearJob();
    }
    // What the chat has taken as failed is ordered anew there, and not here.
    const s = await handmade(app, { order: 'o1' });
    await s.handOver();
    await s.accept();
    await s.not(new app.Trouble({ code: 'failed', reason: 'slippage' }));
    expect(mayRepeat(s.job)).toBe(false);
  });

  it('was written down by a clock that was hours ahead: no new step waits for that, and nobody gives it up too early', async () => {
    const HOURS = 5 * 60 * MINUTE;
    const before = async (accepted: boolean) => {
      kept.clear();
      vi.setSystemTime(NOW + HOURS);
      const app = await left(accepted);
      vi.setSystemTime(NOW + MINUTE);
      return app;
    };
    // Another window's step of a moment ago would keep a new one waiting for some minutes.
    const next = await handmade(await before(false), {}, 'b');
    expect([next.began(), next.job.end]).toEqual([true, undefined]);

    const app = await before(false);
    app.resume();
    await settled();
    app.hear(balance());
    expect(app.job()).toMatchObject({ end: { pending: true } });

    // The bot hears of a time that has passed, not of one that is still to come.
    const known = await before(true);
    known.wallet.outcome.mockResolvedValue({ txHash: '0xfeed' });
    known.resume();
    await settled();
    expect(bot.heard.at(-1)!.body).toMatchObject({ state: 'done', ago: HOURS - MINUTE });
  });

  it('is read by a clock that is hours ahead: nobody gives it up before the server has said what time it is', async () => {
    const app = await left(false);
    vi.setSystemTime(NOW + 5 * 60 * MINUTE);
    vi.stubGlobal('location', { pathname: '/app/' });
    vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')));
    await (await import('../miniapp/src/clock')).checkClock();
    app.resume();
    await settled();
    app.hear(balance());
    expect(app.job()).toMatchObject({ end: { pending: true } });
    expect(slips()).toHaveLength(1);
  });

  it('does not give up as long as AnomaPay says that it is at it', async () => {
    const app = await left(true);
    app.wallet.balances.mockResolvedValue(balance());
    app.wallet.outcome.mockRejectedValue(new app.PendingError('req-1', 'pending'));
    app.resume();
    await settled();
    const job = app.job()!;
    vi.setSystemTime(NOW + 5 * 60 * MINUTE);
    await app.askAgain();
    expect(job).toMatchObject({ heard: 'pending', end: { pending: true } });
    // Nobody could be asked: that is no reason either.
    app.wallet.outcome.mockRejectedValue(new app.PendingError('req-1'));
    await app.askAgain();
    expect(job).toMatchObject({ heard: undefined, end: { pending: true } });
    // It knows nothing of it any more.
    app.wallet.outcome.mockRejectedValue(new app.PendingError('req-1', app.NOT_KNOWN));
    await app.askAgain();
    expect(job.end).toMatchObject({ pending: false, error: { problem: { code: 'vanished' } } });

    // The same when it says so while this window is still waiting.
    kept.clear();
    vi.setSystemTime(NOW);
    const one = await open();
    const s = await handmade(one);
    await s.handOver();
    await s.accept();
    await s.not(new one.PendingError('req-1', one.NOT_KNOWN));
    one.hear(balance());
    expect(s.job.end).toMatchObject({ pending: true });
    vi.setSystemTime(NOW + 31 * MINUTE);
    one.hear(balance());
    expect(s.job.end).toMatchObject({ pending: false, error: { problem: { code: 'vanished' } } });
  });

  it('says that it can no longer go through once its money has gone into something else', async () => {
    for (const accepted of [false, true]) {
      kept.clear();
      const app = await left(accepted, { order: 'o1' });
      app.wallet.outcome.mockRejectedValue(new app.PendingError('req-1', 'pending'));
      app.resume();
      await settled();
      const job = app.job()!;
      const elsewhere = balance({ u1: { spent: other } });
      vi.setSystemTime(other.at + 20 * MINUTE);
      // What a transaction uses up may be known before what it brings.
      app.hear(elsewhere);
      expect(job.end).toMatchObject({ pending: true });
      vi.setSystemTime(other.at + 30 * MINUTE + 1);
      app.hear(elsewhere);
      expect(job.end).toMatchObject({ ok: false, pending: false, error: { problem: { code: 'overtaken' } } });
      expect(bot.heard.at(-1)).toMatchObject({ path: '/api/order/o1/result', body: { state: 'failed', reason: expect.stringContaining('another step') } });
      expect(slips()).toEqual([]);
    }
  });

  it('keeps a slip for each step that is open, and finds out about all of them', async () => {
    const app = await open();
    const first = await handmade(app, {}, 'a');
    await first.handOver();
    await first.not(new app.PendingError(''));
    vi.setSystemTime(NOW + 7 * MINUTE);
    const second = await handmade(app, { order: 'o2' }, 'b');
    await second.handOver();
    expect(slips().map((s: any) => s.id)).toEqual([first.job.id, second.job.id]);
    await second.not(new app.PendingError(''));
    expect(app.unsettled(ME)).toHaveLength(2);
    bot.heard.length = 0;

    // The older one turns up while the newer one is looked at.
    const again = await open();
    expect(again.isOpen(), 'the first screen asks about them from time to time').toBe(true);
    again.resume();
    await settled();
    expect(again.job()).toMatchObject({ id: second.job.id });
    again.hear(balance({ m1a: { made: itself } }));
    expect(bot.heard.at(-1)).toMatchObject({ path: '/api/sync', body: { id: first.job.id, state: 'done', hash: '0xbeef' } });
    expect(again.job()).toMatchObject({ id: second.job.id, end: { pending: true } });
    expect(slips().map((s: any) => s.id)).toEqual([second.job.id]);
    expect(seen.toasts.filter((x) => x.includes('Bought'))).toEqual([]);
    again.hear(balance({ m1a: { made: itself }, m2b: { made: { hash: '0xcafe', at: NOW + 8 * MINUTE } } }));
    expect(bot.heard.at(-1)).toMatchObject({ path: '/api/order/o2/result', body: { id: second.job.id, state: 'done', hash: '0xcafe' } });
    expect(slips()).toEqual([]);
    expect(again.isOpen()).toBe(false);
  });

  it('is asked about once each time, and not while the next step is under way', async () => {
    const app = await open();
    for (const [i, number] of ['req-1', 'req-2'].entries()) {
      vi.setSystemTime(NOW + i * 7 * MINUTE);
      const s = await handmade(app, {}, number);
      await s.handOver();
      expect(app.isOpen(), number).toBe(false);
      await s.accept(number);
      await s.not(new app.PendingError(number));
      expect(app.isOpen(), number).toBe(true);
    }
    app.wallet.outcome.mockRejectedValue(new app.PendingError(''));
    app.wallet.balances.mockResolvedValue(balance());
    await app.askAgain();
    // What the other one has taken is not free again if this one has failed.
    const once = [['req-2', ['u1req-1']], ['req-1', ['u1req-2']]];
    expect(app.wallet.outcome.mock.calls.map(([{ requestId, held }]) => [requestId, held])).toEqual(once);
    await app.askAgain();
    expect(app.wallet.outcome.mock.calls.map(([{ requestId, held }]) => [requestId, held]), 'nobody knows yet, so both are asked about again').toEqual([...once, ...once]);
  });

  it('that AnomaPay has turned down does not come back when another window has told of it meanwhile', async () => {
    const app = await open();
    for (const [i, number] of ['req-1', 'req-2'].entries()) {
      vi.setSystemTime(NOW + i * 7 * MINUTE);
      const s = await handmade(app, {}, number);
      await s.handOver();
      await s.accept(number);
      await s.not(new app.PendingError(number));
    }
    app.wallet.balances.mockResolvedValue(balance());
    app.wallet.outcome.mockImplementation(async ({ requestId }) => {
      if (requestId === 'req-2') throw new app.PendingError(requestId);
      kept.set(SLIP, JSON.stringify(slips().filter((s: any) => s.requestId !== 'req-1')));
      throw new app.Trouble({ code: 'failed', reason: 'no' });
    });
    await app.askAgain();
    expect(slips().map((s: any) => s.requestId)).toEqual(['req-2']);
  });

  it('asks again on request, and lets the first good answer count', async () => {
    const app = await left(true);
    app.wallet.outcome.mockRejectedValue(new app.PendingError('req-1'));
    app.wallet.balances.mockResolvedValue(balance());
    app.resume();
    await settled();
    const job = app.job()!;
    expect(job.end).toMatchObject({ pending: true });
    await app.askAgain();
    expect(app.wallet.outcome).toHaveBeenLastCalledWith(expect.objectContaining({ requestId: 'req-1' }), expect.any(Function), 0);
    expect(job.end).toMatchObject({ pending: true });
    app.wallet.outcome.mockResolvedValue({ txHash: '0xfeed' });
    await app.askAgain();
    expect(job.end).toMatchObject({ ok: true, hash: '0xfeed' });
    expect(words().filter((x) => x === 'done')).toHaveLength(1);
  });

  it('hears of the end from the account and from AnomaPay, and only the first one counts', async () => {
    const app = await open();
    const s = await handmade(app);
    await s.handOver();
    await s.accept();
    // The account has it already, but does not name the transaction yet.
    app.hear(balance({ m1: {} }));
    expect(s.job.end).toEqual({ ok: true, at: NOW });
    await s.not(new app.Trouble({ code: 'failed', reason: 'late' }));
    expect(s.job.end?.ok).toBe(true);
    await settled();
    expect(words()).toEqual(['handed', 'going', 'done']);
  });

  it('looks after the steps of the account that is open, and leaves those of another one alone', async () => {
    const app = await open();
    const s = await handmade(app);
    await s.handOver();
    await s.not(new app.PendingError(''));
    const theirs = { payAddress: `${'x'.repeat(40)}another-one1` } as Wallet;
    kept.set('on-its-way-v1-another-one1', JSON.stringify([{ id: 'theirs', what: buy, at: NOW, used: [], made: ['m9'] }]));
    // An answer about the other one comes while this one is open.
    app.hear(balance({ m9: { made: itself } }, { of: theirs.payAddress }));
    expect(s.job.end).toMatchObject({ pending: true });
    // With the other account open, its own step is the one to look after.
    app.state.wallet = theirs;
    app.letGo();
    app.hear(balance({}, { of: theirs.payAddress }));
    expect(app.job()).toMatchObject({ id: 'theirs', account: theirs.payAddress, end: { pending: true } });
  });

  it('takes up nothing of another account, and nothing that makes no sense', async () => {
    const app = await left(true);
    for (const none of [{ payAddress: `${'x'.repeat(40)}another-one1` } as Wallet, null]) {
      app.state.wallet = none;
      expect(app.resume()).toBe(false);
      await app.askAgain().catch(() => undefined);
      app.hear(balance({ m1: { made: itself } }));
      expect(app.job()).toBeUndefined();
    }
    app.state.wallet = app.wallet;
    for (const junk of ['', '{', '[]', '[null, 5, []]', '{"at":1}', '{"at":"1","what":{"kind":"buy"},"used":[],"made":[]}', '[{"at":1,"what":{"kind":"buy"},"used":[1],"made":[]}]']) {
      kept.set(SLIP, junk);
      app.resume();
      expect(app.job(), junk).toBeUndefined();
    }
  });

  it('takes up what an earlier version of the app has written down', async () => {
    const app = await open();
    kept.set(SLIP, JSON.stringify({ what: buy, order: 'o1', fee: 0.03, at: NOW - 90_000, used: ['u1'], made: ['m1'] }));
    app.resume();
    await settled();
    expect(app.job()).toMatchObject({ id: String(NOW - 90_000), order: 'o1', end: { pending: true } });
    app.hear(balance({ m1: { made: itself } }));
    expect(bot.heard.at(-1)!.body).toMatchObject({ id: String(NOW - 90_000), state: 'done' });
    expect(slips()).toEqual([]);
  });
});
