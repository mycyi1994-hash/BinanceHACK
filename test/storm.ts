// One person with a phone, their bot, AnomaPay and the chain, all in one world, and nothing between
// them that can be relied on: lines break, answers get lost or come late, the app is closed in the
// middle of a trade, the bot is killed, and AnomaPay's reading server learns of a transaction in two
// halves. The phone's code (without its screens), the bot's code, the toolkit and the encrypted
// records are the real ones. What is played is what lies outside, and the person.
//
// The world itself knows what has really happened. So at the end phone, bot and chat can be asked,
// and all three have to say just that (see storm.test.ts).
import { AsyncLocalStorage, AsyncResource } from 'node:async_hooks';
import { rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { PassThrough } from 'node:stream';
import { type Hex, keccak256, maxUint256 } from 'viem';
import { vi } from 'vitest';
import type { What } from '../miniapp/src/job.js';
import type { Signed } from '../miniapp/src/purse.js';
import { type AnomaPayWorld, anomaPaySays, chain, units } from '../scripts/walk/anomapay.js';
import { type Request, HiddenRecords } from '../scripts/walk/records.js';
import { Engine, type Reply } from '../src/bot/engine.js';
import { type Announce, Post } from '../src/bot/post.js';
import { phoneServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { Watcher } from '../src/bot/watcher.js';
import { newSeed } from '../src/core/account.js';
import { AnomaPayIndexer } from '../src/core/anomapay.js';
import { SNAPSHOT, cashToken, findToken, numberOf } from '../src/core/config.js';
import { MadeUpPrices } from '../src/core/prices.js';
import type { Destination } from '../src/core/transfer.js';
import type { Chance } from './chance.js';
import { signInitData } from './telegram-signs.js';

export const ME = 7;
const TOKEN = '123456:made-up';
const APP = 'https://example.test';
const MINUTE = 60_000;
const usdt = cashToken(chain);

// ---------- programs that end ----------

/** A program: a window of the app, or the bot. When it ends, its timers do not go off any more, no answer reaches it, and nothing it does is kept. */
class Program {
  alive = true;
  constructor(readonly name: string) {}
  run<T>(work: () => T): T {
    return running.run(this, work);
  }
}
const running = new AsyncLocalStorage<Program>();
/** Whatever goes on, whoever has begun it: questions on their way, AnomaPay's work, the chain. */
const outside = <T>(work: () => T): T => running.exit(work);
const never = new Promise<never>(() => undefined);
/** Timers belong to the program that has set them. */
function ownTimers(): void {
  for (const name of ['setTimeout', 'setInterval'] as const) {
    const plain = globalThis[name] as (job: () => void, ms?: number) => unknown;
    vi.stubGlobal(name, (job: (...x: unknown[]) => void, ms?: number, ...more: unknown[]) => {
      const [whose, own] = [running.getStore(), AsyncResource.bind(job)];
      return plain(() => whose?.alive !== false && own(...more), ms);
    });
  }
}

/** What stands in the chat, and when. */
interface Said {
  at: number;
  reply: Reply;
}
/** One yes on the phone. */
export interface Yes {
  /** The name of the step. */
  id: string;
  what: What;
  order?: string;
  /** It uses up the same record as these, so that only one of all of them can go through. */
  repeats?: string[];
  /** What was handed over under this name, and the requests that AnomaPay has taken of it. */
  handed: Signed[];
  requests: Request[];
  /** What the phone has said of its end, one after the other. */
  ends: Array<{ ok: boolean; pending?: boolean; code?: string }>;
}

export async function storm(chance: Chance, { wild }: { wild: boolean }) {
  vi.useFakeTimers({ now: Date.UTC(2026, 11, 22, 3) });
  ownTimers();
  const pause = (ms: number) => new Promise<void>((ok) => setTimeout(ok, ms));

  /** What becomes of the next requests, where a test wants to say so: how the line behaves while one is handed over, and how long AnomaPay takes until it goes through. */
  const fated: Array<{ line: 'lost' | 'unheard' | 'fine'; ms?: number }> = [];
  /** How bad the lines are: the share of questions that something happens to. */
  let gusts = 0;
  /** What becomes of a question on its way. `lost`: it never arrives. `unheard`: it does, and the answer gets lost. `mute`: the same, and nobody says so. `down`: somebody in front of the server turns it away. */
  const fate = () => (chance.some(gusts) ? chance.pick(['lost', 'unheard', 'mute', 'down', 'late', 'late'] as const) : 'fine');
  /** Brings a question to whoever answers it, and the answer back, as far as the line allows. */
  async function over(answer: () => Promise<Response>, signal?: AbortSignal | null, line?: 'lost' | 'unheard' | 'fine'): Promise<Response> {
    const [whose, what] = [running.getStore(), line ?? fate()];
    const travel = async (): Promise<Response> => {
      await pause(what === 'late' ? chance.whole(1_000, 25_000) : chance.whole(20, 400));
      if (what === 'lost') throw new TypeError('Failed to fetch');
      if (what === 'down') return new Response('<h1>Bad gateway</h1>', { status: 502 });
      const said = await answer();
      await pause(what === 'late' ? chance.whole(1_000, 25_000) : chance.whole(20, 400));
      if (what === 'unheard') throw new TypeError('Failed to fetch');
      return what === 'mute' ? never : said;
    };
    // The question is on its way even if whoever has asked does not wait for the answer any more, or is gone.
    const back = new Promise<Response>((ok, not) => {
      signal?.addEventListener('abort', () => not(new DOMException('aborted', 'AbortError')));
      outside(travel).then(ok, not);
    });
    return back.then((r) => (whose?.alive === false ? never : r), (e) => (whose?.alive === false ? never : Promise.reject(e)));
  }
  const json = (data: unknown, status = 200) => new Response(JSON.stringify(data, (_, v) => (typeof v === 'bigint' ? String(v) : v)), { status, headers: { 'content-type': 'application/json' } });

  // ---------- AnomaPay and the chain ----------

  const records = new HiddenRecords([], []);
  const anoma: AnomaPayWorld & { deposit: { token: bigint; gas: bigint; allowance: bigint } } = {
    now: Date.now, outcome: 'pending', why: 'slippage too high', stages: [], rate: 1, expiryIn: 60, blocked: false, unwell: false, unread: false, crowded: false, fee: 0.05, perRecord: 0, insists: false, settings: SNAPSHOT, cut: false, trusting: chance.some(0.5),
    records, submitted: [], offers: [], deposit: { token: 0n, gas: 10n ** 16n, allowance: 0n }, asked: { quotes: 0, fees: 0, durations: 0, usable: 0 }, quotedAmounts: [], errors: [],
  };
  /** Some time after it has taken a request, AnomaPay brings it onto the chain, or finds that it cannot. A trade is good for a minute only, so of that it hears soon. */
  function work(r: Request, sure?: number): void {
    const isTrade = r.body.resources.some((x: any) => x.consumed?.witnessData.GenericCallEphemeral);
    const ms = chance.some(wild ? 0.15 : 0.05) ? chance.whole(MINUTE, (isTrade ? 1.5 : 25) * MINUTE) : chance.whole(8_000, 50_000);
    setTimeout(() => {
      const gone = records.wrongWith(r.body, []) !== undefined;
      r.end = gone || (sure === undefined && chance.some(wild ? 0.2 : 0.1)) ? 'failed' : 'completed';
      if (r.end === 'failed') return;
      anoma.deposit.token -= records.finish(r, Date.now());
      // The server that the records are read from learns of it later: first of what was used up, then of what was made.
      records.behind = true;
      setTimeout(() => (records.behind = 'half'), chance.whole(0, 20_000));
      setTimeout(() => (records.behind = false), chance.whole(20_000, 60_000));
    }, sure ?? ms);
  }
  async function askAnoma(url: URL, method: string, key: string | null, body: string, yes?: Yes, ms?: number): Promise<Response> {
    const [before, wrong] = [anoma.submitted.length, anoma.errors.length];
    // It does not know every number at once, nor for good.
    const asked = anoma.submitted.find((r) => url.pathname === `/transactions/${r.id}`);
    if (asked && chance.some(wild ? 0.1 : 0.02)) return json({ error: 'not found' }, 404);
    const said = await anomaPaySays(anoma, { method, url, key, body });
    // It turns down a payment that was made to take the place of an open one, if that one is still open or has gone through. That is meant so.
    if (yes?.repeats && /in another request already|spent before/.test(anoma.errors[wrong] ?? '')) anoma.errors.length = wrong;
    for (const r of anoma.submitted.slice(before)) {
      yes?.requests.push(r);
      work(r, ms);
    }
    if (typeof said === 'string') return never;
    return json(said.data, said.status);
  }
  const word = (n: bigint): Hex => `0x${n.toString(16).padStart(64, '0')}`;
  /** A node of BNB Chain, for the one address that money is put in from. */
  function node(rpc: { id: number; method: string; params: any[] }): unknown {
    const [data, { deposit }] = [String(rpc.params?.[0]?.data ?? ''), anoma];
    const slip = { transactionHash: rpc.params?.[0], status: '0x1', blockNumber: '0x10', blockHash: word(16n), transactionIndex: '0x0', gasUsed: '0xb3b0', cumulativeGasUsed: '0xb3b0', effectiveGasPrice: '0x2faf080', from: `0x${'0'.repeat(40)}`, to: null, contractAddress: null, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0' };
    const result = {
      eth_chainId: () => '0x38', eth_gasPrice: () => '0x2faf080', eth_getBalance: () => `0x${deposit.gas.toString(16)}`, eth_getTransactionCount: () => '0x0', eth_estimateGas: () => '0xb3b0', eth_maxPriorityFeePerGas: () => '0x0', eth_blockNumber: () => '0x10',
      eth_getBlockByNumber: () => ({ number: '0x10', hash: word(16n), parentHash: word(15n), timestamp: '0x6770a000', baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: [] }),
      eth_call: () => word(data.startsWith('0x70a08231') ? deposit.token : deposit.allowance),
      eth_sendRawTransaction: () => ((deposit.allowance = maxUint256), keccak256(rpc.params[0])),
      eth_getTransactionReceipt: () => slip,
    }[rpc.method];
    if (!result) throw new Error(`no stand-in for ${rpc.method}`);
    return { jsonrpc: '2.0', id: rpc.id, result: result() };
  }

  // ---------- the bot ----------

  const file = join(tmpdir(), `storm-${process.pid}-${Math.random().toString(36).slice(2)}.json`);
  const sealer = () => new Sealer(Buffer.alloc(32, 7).toString('base64'));
  const prices = new MadeUpPrices();
  const chat: Said[] = [];
  const troubles: string[] = [];
  function startBot() {
    const me = new Program('bot');
    return me.run(() => {
      const store = new Store(file, sealer());
      store.mine = () => me.alive;
      store.onTrouble = () => undefined;
      const engine: Engine = new Engine({ store, sealer: sealer(), chain: structuredClone(chain), prices, mode: 'live', appUrl: `${APP}/app/`, random: chance.next, refresh: (id: number) => watcher.syncUser(id), onTrouble: (what: string, why: unknown) => void troubles.push(`${what}: ${String(why)}`) });
      const announce: Announce = async (_, reply, __, wanted) => {
        const what = fate();
        await pause(chance.whole(20, 400));
        if (!me.alive) return never;
        if (!wanted()) return false;
        if (what === 'lost' || what === 'down') throw new Error('Telegram has not taken it');
        chat.push({ at: Date.now(), reply });
        // Then it comes once more. Better than never.
        if (what === 'unheard' || what === 'mute') throw new Error('Telegram has not said so');
        return true;
      };
      const post = new Post(store, announce, () => undefined);
      const watcher: Watcher = new Watcher({
        store, sealer: sealer(), engine, chain, post, indexer: new AnomaPayIndexer(undefined, (to, how) => fetch(to, how)), marksOf: async (hash) => new Set(records.made(hash)),
        readDeposits: async (owners) => ({ at: Date.now(), balances: owners.map(() => anoma.deposit.token) }), onTrouble: (what, why) => void troubles.push(`${what}: ${String(why)}`),
      });
      const answer = phoneServer({ engine, store, botToken: TOKEN, mode: 'live', staticDir: '/nowhere', tell: (id, replies) => post.tell(id, replies), say: (id, reply) => post.atOnce(id, reply), onHere: (id) => watcher.here(id), onChanged: (id) => watcher.soon(id), onTrouble: (what, e) => void troubles.push(`${what}: ${String(e)}`) });
      setInterval(() => {
        void engine.tick().then((words) => post.say(words));
        post.round();
        void watcher.tick();
        void watcher.lookAtDeposits();
      }, 30_000);
      return { me, store, engine, post, watcher, answer };
    });
  }
  let bot = startBot();
  /** What the phone asks of the bot's server, all the way through the real one but for the line itself. */
  async function askBot(path: string, { method = 'GET', headers, body }: RequestInit): Promise<Response> {
    if (!bot.me.alive) return new Response('', { status: 502 });
    const req = Object.assign(new PassThrough(), { url: path, method, headers: Object.fromEntries(Object.entries(headers as Record<string, string>).map(([k, v]) => [k.toLowerCase(), v])) });
    req.end(body as string | undefined);
    Object.assign(req, { iterator: () => req[Symbol.asyncIterator]() });
    const { me, answer } = bot;
    const said = await new Promise<{ status: number; text: string }>((ok) => {
      let status = 0;
      const res: any = { headersSent: false, writeHead: (n: number) => ((status = n), (res.headersSent = true), res), end: (text = '') => ok({ status, text }), destroy: () => ok({ status: 502, text: '' }) };
      me.run(() => answer(req as never, res));
    });
    return me.alive ? new Response(said.text, { status: said.status }) : new Response('', { status: 502 });
  }
  /** The person writes or presses something, and what comes back stands in the chat. */
  async function inChat(ask: () => Promise<Reply[]>): Promise<Reply[]> {
    const { me } = bot;
    const replies = await me.run(ask);
    if (me.alive) for (const reply of replies) chat.push({ at: Date.now(), reply });
    return replies;
  }

  // ---------- the phone ----------

  const seed = newSeed();
  const kept = new Map<string, string>();
  const turns = new Map<string, Program>();
  const mine = () => running.getStore()?.alive !== false;
  vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void (mine() && kept.set(k, v)), removeItem: (k: string) => void (mine() && kept.delete(k)) });
  vi.stubGlobal('location', { pathname: '/app/', search: '', hash: '' });
  vi.stubGlobal('navigator', {
    language: 'en', languages: ['en'],
    locks: {
      request: async (name: string, _: object, job: (lock: object | null) => unknown) => {
        if (turns.get(name)?.alive) return job(null);
        const me = running.getStore()!;
        turns.set(name, me);
        try {
          return await job({ name });
        } finally {
          if (turns.get(name) === me) turns.delete(name);
        }
      },
    },
  });
  vi.stubGlobal('fetch', async (to: RequestInfo | URL, how: RequestInit = {}) => {
    const [path, method, body] = [String(to), how.method ?? 'GET', String(how.body ?? '')];
    if (path.startsWith('/app/')) return over(async () => new Response(null, { headers: { date: new Date().toUTCString() } }), how.signal);
    if (path.startsWith('/api/')) return over(() => askBot(path, how), how.signal);
    const url = new URL(path);
    if (/heliax/.test(url.host)) {
      const yes = handing.get(running.getStore()!);
      const sure = method === 'POST' && /^\/transactions\/[a-z]+$/.test(url.pathname) ? fated.shift() : undefined;
      return over(() => askAnoma(url, method, new Headers(how.headers).get('x-discovery-key'), body, yes, sure?.ms), how.signal, sure?.line);
    }
    if (/dexscreener/.test(url.host)) return over(async () => json([]), how.signal);
    if (!body.includes('"jsonrpc"')) throw new Error(`no stand-in for ${path}`);
    const rpc = JSON.parse(body);
    return over(async () => json(Array.isArray(rpc) ? rpc.map(node) : node(rpc)), how.signal);
  });

  const yeses: Yes[] = [];
  /** What each window is handing over at the moment, or has last. */
  const handing = new Map<Program, Yes>();
  /** The app in one more window. It has its own memory, and the browser's is there for all of them. */
  async function openApp() {
    const me = new Program('app');
    return me.run(async () => {
      vi.resetModules();
      vi.doMock('../miniapp/src/nav.js', () => ({ lock: () => undefined, toast: () => undefined }));
      const tg = { initData: signInitData({ id: ME, first_name: 'M', language_code: 'en' }, TOKEN) };
      vi.doMock('../miniapp/src/telegram.js', async (original) => ({ ...(await original<object>()), tg, inTelegram: true, withBot: true, telegramUser: () => ({ id: String(ME), name: 'M' }), telegramStores: () => [], buzz: () => undefined }));
      // Every end goes this way, whoever has found it out.
      vi.doMock('../miniapp/src/closing.js', async (original) => {
        const real = await original<typeof import('../miniapp/src/closing.js')>();
        return { ...real, afterwards: ((j, shown) => {
          const { end } = j;
          if (end && mine()) yeses.find((y) => y.id === j.id)?.ends.push(end.ok ? { ok: true } : { ok: false, pending: end.pending, code: (end.error as { problem?: { code: string } })?.problem?.code ?? String(end.error) });
          real.afterwards(j, shown);
        }) satisfies typeof real.afterwards };
      });
      // By itself: whoever asks for it while it is still being put together would get the one without the lines above.
      const closing = await import('../miniapp/src/closing.js');
      const [job, { state }, { Wallet }, live, link, now, { quoteIsFresh }, clock, order] = await Promise.all([
        import('../miniapp/src/job.js'), import('../miniapp/src/state.js'), import('../miniapp/src/wallet.js'), import('../miniapp/src/live.js'), import('../miniapp/src/link.js'), import('../miniapp/src/balance-now.js'),
        import('../src/core/swap.js'), import('../miniapp/src/clock.js'), import('../miniapp/src/bot.js'),
      ]);
      const wallet = new Wallet(seed);
      Object.assign(state, { lang: 'en', wallet, kept: 'secure' });
      let open = true;
      /** What the home screen and the one of an open step do by themselves. */
      void (async () => {
        await link.askBot().catch(() => undefined);
        job.resume();
        for (let asked = 0; open; ) {
          let rest = 15_000;
          if (!job.underWay()) {
            // Whatever has ended was looked at by now.
            job.clearJob();
            if (!state.me) void link.askBot().catch(() => undefined);
            const l = await now.look().catch(() => undefined);
            if (l) job.hear(l.bal);
            if (l?.bal.settling) rest = 5_000;
            if (l && job.isOpen() && clock.ago(asked) > 30_000) {
              asked = clock.now();
              void job.askAgain().catch(() => undefined);
            }
          }
          await pause(rest);
        }
      })();

      /** Says yes. From here on the app does the rest by itself. */
      const say = (task: Parameters<typeof job.start>[0], run: Parameters<typeof job.start>[1]): void => {
        const yes: Yes = { id: '', what: task.what, order: task.order, repeats: task.repeats, handed: [], requests: [], ends: [] };
        yes.id = job.start({ ...task, practice: false, account: wallet.payAddress }, (step, options) => run(step, { ...options, handing: async (r) => {
          await options.handing!(r);
          yes.handed.push(r);
          handing.set(me, yes);
        } })).id;
        yeses.push(yes);
      };
      /** A person looks at the last screen for a while. */
      const think = () => pause(chance.some(0.8) ? chance.whole(1_000, 15_000) : chance.whole(20_000, 70_000));
      return {
        me, wallet, link, job,
        close: () => ((open = false), (me.alive = false)),
        /** Buys or sells, from the app's own screens or as the chat's order says it. As in screens/review.ts. */
        trade: (side: 'buy' | 'sell', symbol: string, wanted: bigint | 'all', id?: string) => me.run(async () => {
          const o = id ? await order.ask<Parameters<typeof live.prepareOrder>[1]>(`/api/order/${id}`) : undefined;
          if (o && o.status !== 'pending') return;
          const seen = await (o ? live.prepareOrder(wallet, o) : live.prepareTrade(wallet, side, symbol, wanted));
          await think();
          if (o && (await closing.orderNow<{ status: string }>(o.id)).status !== 'pending') return;
          const p = quoteIsFresh(seen.quote, seen.at, clock.now()) ? seen : await live.renew(wallet, seen);
          const d = { ...p, fee: seen.fee };
          say({ what: { kind: side, paid: { symbol: d.sell.symbol, amount: d.given }, got: { symbol: d.buy.symbol, amount: d.received } }, practice: false, order: id, fee: d.feeGiven }, (step, options) => live.executeTrade(wallet, d, step, options));
        }),
        /** Sends. One that is just like an open one takes the same records, as in screens/send.ts. `first`: that one, where its screen offers to send it again. */
        send: (symbol: string, wanted: bigint | 'all', to: Destination, shown: number, first?: string) => me.run(async () => {
          const token = findToken(chain, symbol)!;
          const bal = await wallet.balances();
          job.hear(bal);
          if (first && job.hasGone(first)) return;
          const twin = job.openLike({ kind: 'send', sent: { symbol, amount: shown }, to });
          const p = await wallet.prepareSend(token, wanted, to, bal, twin?.used);
          await think();
          say({ what: { kind: 'send', sent: { symbol, amount: numberOf(p.amount, token) }, to, units: String(p.amount) }, practice: false, fee: numberOf(p.fee, token), repeats: twin?.ids }, (step, options) => wallet.sendOut(token, p.amount, to, p.shared ?? bal.unspent, step, { ...options, shownFee: p.fee, again: twin?.used }));
        }),
        /** Moves in what lies at the deposit address. As in screens/deposit.ts. */
        deposit: () => me.run(async () => {
          const { tokenBalance } = await wallet.waiting(usdt);
          if (tokenBalance < units(0.01, 18)) return;
          await think();
          say({ what: { kind: 'add', amount: { symbol: 'USDT', amount: numberOf(tokenBalance, usdt) } }, practice: false }, (step, options) => wallet.deposit(usdt, tokenBalance, step, options));
        }),
      };
    });
  }

  return {
    anoma, records, chat, yeses, troubles, seed, prices, fated, openApp, inChat,
    get bot() {
      return bot;
    },
    /** The bot is killed in the middle of whatever it does, and starts again a little later from what lies on the disk. */
    async killBot(rest: number) {
      if (!bot.me.alive) return;
      bot.me.alive = false;
      await pause(rest);
      bot = startBot();
    },
    weather: (share: number) => void (gusts = share),
    /** Lets time go by, and everything happen that happens in it. */
    pass: (ms: number) => vi.advanceTimersByTimeAsync(ms),
    arrives: (amount: number) => void (anoma.deposit.token += units(amount, 18)),
    end() {
      bot.me.alive = false;
      vi.useRealTimers();
      vi.unstubAllGlobals();
      vi.resetModules();
      for (const ending of ['', '.bak', '.tmp', '.bak.tmp']) rmSync(`${file}${ending}`, { force: true });
    },
  };
}
export type Storm = Awaited<ReturnType<typeof storm>>;
export type App = Awaited<ReturnType<Storm['openApp']>>;
