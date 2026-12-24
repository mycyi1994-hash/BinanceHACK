// Everything the browser walk, the pictures and the film need around the phone app: the app itself on its
// dev server, the bot's own server and conversation code, and stand-ins for what lies outside.
//
// Real: every screen and all wallet code, the official toolkit building and signing each request,
// the bot's server. Stand-ins: AnomaPay's transaction server (answers in the formats read from the
// official app's code), the hidden records behind it (records.ts), the BNB Chain nodes, Telegram's
// script (telegram-web-app.js) and the prices. One step of the wallet is replaced: opening the
// encrypted records, because only AnomaPay's side can encrypt them.
// So this shows that the screens and the wallet fit together, not that AnomaPay takes a request.
import { randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { type Hex, keccak256, maxUint256, stringToHex } from 'viem';
import { type InlineConfig, createServer } from 'vite';
import { Engine, type Reply } from '../../src/bot/engine.js';
import { createMiniAppServer } from '../../src/bot/server.js';
import { Sealer, Store } from '../../src/bot/store.js';
import { NETWORK, SNAPSHOT, chainOf } from '../../src/core/config.js';
import { initSdkNode } from '../../src/core/sdk-node.js';
import { signInitData } from '../../src/core/telegram-auth.js';
import type { Step } from '../../src/core/trail.js';
import { fromWire, judge, outOfTime } from './judge.js';
import { HiddenRecords, type Request } from './records.js';
import { TELLS_KEYS, wholeOf } from './secrets.js';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
const TOKEN = '123456:made-up-token-for-a-local-walk';
export const chain = chainOf(SNAPSHOT, NETWORK);
const tokenAt = (address: string) => chain.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase())!;
const units = (n: number, decimals: number) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

/** Stand-in prices with their change over a day and over the last hour. Of a coin that hardly anybody trades the source does not name the latter. 1 USDT buys 250,000 PEPE. */
export const PRICES: Record<string, [price: number, day: number, hour?: number]> = {
  PEPE: [0.000004, 6.7, 0.8], TSLAB: [421.1, -1.2, 0.3], FLOKI: [0.0000512, 3.1, -0.4], NVDAB: [181.4, 0.8, 0.1], WBNB: [871.2, 1.4, -0.2], $BANANA: [0.0121, 12.4, 2.1], TUT: [0.0187, -7.9],
};

/** Hidden records on the chain now, and how many of them came in a day. As counted on 2026-12-22. */
const COUNTED = { total: 11_659, perDay: 18 };

/** What one phone finds outside. Each phone in a walk has its own, so several can walk at once. */
export interface World {
  /** How the requests end that AnomaPay is asked about from now on. */
  outcome: 'completed' | 'failed' | 'pending';
  /** Makes the price move: 0.9 means 10% worse. */
  rate: number;
  expiryIn: number;
  /** The true time. The clock of a phone can be a different one (see `clock` in Look). */
  now: () => number;
  /** Stages AnomaPay reports before the outcome, used up one per question. */
  stages: string[];
  /** AnomaPay refuses this region. */
  blocked: boolean;
  /** AnomaPay's server for settings and payments is in trouble. The one that the records are read from is another, and answers. */
  unwell: boolean;
  /** And the other way round: the one that the records are read from is in trouble. */
  unread: boolean;
  /** AnomaPay is asked too much at the moment, and turns away what it is handed. */
  crowded: boolean;
  /** AnomaPay names its fee only for a request that the account has signed. */
  insists: boolean;
  /** What AnomaPay says about its coins and contracts. */
  settings: unknown;
  /** Neither the price source nor any chain node answers. */
  down: boolean;
  /** AnomaPay takes what it is handed, but its answer to that never arrives. */
  cut: boolean;
  /** The bot is being started anew: its host answers in its place. */
  away: boolean;
  /** The hidden accounts, and every request the phone has handed over. */
  records: HiddenRecords;
  submitted: Request[];
  /** What was sent along with every transaction that a chain node is asked for. */
  written: string;
  /** What the chain node says about the ordinary deposit address, and the signed transactions it was handed. */
  deposit: { token: bigint; gas: bigint; allowance: bigint };
  rawSent: Hex[];
  crowd: typeof COUNTED;
  /** `usable`: questions about the fee that AnomaPay could have carried out as they were. */
  asked: { quotes: number; fees: number; durations: number; usable: number };
  quotedAmounts: bigint[];
  /** The refusals that the walk has arranged here. The browser writes about them a moment later, and that is no error of the page. */
  refused: Set<number>;
  errors: string[];
  /** Every request a phone in it has sent, whoever it went to, and the keys that phone has kept. */
  requests: string[];
  keys: Set<string>;
}
/** `holds` and `past`: what an account in it holds when it is looked at for the first time, and what it did before. */
export function newWorld({ holds = [['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['PEPE', '1000000']], past = [], ...o }: Partial<World> & { holds?: Array<[symbol: string, amount: string]>; past?: Step[] } = {}): World {
  return {
    outcome: 'completed', rate: 1, expiryIn: 60, now: Date.now, stages: [], blocked: false, unwell: false, unread: false, crowded: false, insists: false, settings: SNAPSHOT, down: false, cut: false, away: false, records: new HiddenRecords(holds, past), submitted: [], written: '0x',
    deposit: { token: 0n, gas: 0n, allowance: 0n }, rawSent: [], crowd: COUNTED, asked: { quotes: 0, fees: 0, durations: 0, usable: 0 }, quotedAmounts: [], refused: new Set(), errors: [], requests: [], keys: new Set(), ...o,
  };
}
/** What AnomaPay has taken goes through, whether or not a phone is still asking. */
export function goThrough(world: World): void {
  for (const r of world.submitted.filter((x) => !x.end)) {
    r.end = 'completed';
    world.deposit.token -= world.records.finish(r, world.now());
  }
}

// ---------- the page: the real app, with two lines changed ----------
const CHANGED: Record<string, [line: string, instead: string]> = {
  // Opening the encrypted records of an account: the question is asked as it always is, and then the open ones are handed over.
  'src/core/balance.ts': [
    'export async function loadAccount(',
    `export const loadAccount: typeof readAccount = async (indexer, keys, chain) => {
  await readAccount(indexer, keys, chain);
  const found = await (await fetch('https://galileo.v2.prod.heliax.app/walk?account=' + encodeURIComponent(keys.payAddress))).json();
  return { ...found, unspent: found.unspent.map((r: any) => ({ ...r, quantity: BigInt(r.quantity) })) };
};
async function readAccount(`,
  ],
  'miniapp/src/wallet.ts': ['  patience = { total: 300_000, pause: 2000 };', '  patience = (window as any).__walk?.patience ?? { total: 300_000, pause: 2000 };'],
};
const withChanges = {
  name: 'walk',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    const change = CHANGED[id.split('?')[0].slice(ROOT.length + 1)];
    if (!change) return undefined;
    if (code.split(change[0]).length !== 2) throw new Error(`The walk does not find this line in ${id}: ${change[0]}`);
    return code.replace(change[0], () => change[1]);
  },
};

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
const answer = (route: any, data: unknown, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: cors, body: JSON.stringify(data, (_, v) => (typeof v === 'bigint' ? String(v) : v)) });
const refuse = (world: World, route: any, error: string, status: number) => (world.refused.add(status), answer(route, { error }, status));
const word = (n: bigint) => `0x${n.toString(16).padStart(64, '0')}`;

/** AnomaPay's transaction server and indexer. */
async function anomaPay(world: World, route: any): Promise<unknown> {
  const req = route.request();
  const url = new URL(req.url());
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (world.unread && url.host.startsWith('galileo.')) return refuse(world, route, 'Service Unavailable', 503);
  if (url.pathname === '/walk') return answer(route, await world.records.account(url.searchParams.get('account')!));
  if (url.host.startsWith('galileo.')) return answer(route, url.pathname === '/tags' ? { resources: [] } : url.pathname === '/sync-status' ? [{ chain_id: 56, synced: true, delay: 0 }] : { status: 'ok' });
  if (world.blocked) return refuse(world, route, 'Unavailable For Legal Reasons', 451);
  if (world.unwell) return refuse(world, route, 'Service Unavailable', 503);
  if (url.pathname === '/configuration/all') return answer(route, world.settings);
  if (url.pathname === '/swap/bsc/quote') {
    world.asked.quotes++;
    const sell = tokenAt(url.searchParams.get('sell_token')!);
    const buy = tokenAt(url.searchParams.get('buy_token')!);
    const asked = BigInt(url.searchParams.get('sell_amount')!);
    world.quotedAmounts.push(asked);
    const amount = Number(asked) / 10 ** sell.decimals;
    const price = (symbol: string) => (symbol === 'USDT' ? 1 : (PRICES[symbol]?.[0] ?? 1));
    const buyAmount = units(((amount * price(sell.symbol)) / price(buy.symbol)) * world.rate, buy.decimals);
    return answer(route, { quotes: [{ provider: 'bebop', buyAmount: buyAmount.toString(), minBuyAmount: ((buyAmount * 99n) / 100n).toString(), expiry: Math.floor(world.now() / 1000) + world.expiryIn, approvalTarget: `0x${'3'.repeat(40)}`, tx: { to: `0x${'4'.repeat(40)}`, data: '0x123456', value: '0' } }] });
  }
  if (url.pathname === '/transactions/bsc/estimate-duration') return world.asked.durations++, answer(route, { estimatedTotalSeconds: 45 });
  if (url.pathname === '/transactions/bsc/estimate-fee') {
    world.asked.fees++;
    const { feeToken, transaction } = JSON.parse(req.postData() ?? '{}');
    const usable = judge(fromWire(transaction)) === 'passes';
    if (usable) world.asked.usable++;
    else if (world.insists) return answer(route, { error: 'the owner has not signed this' }, 400);
    const t = tokenAt(feeToken);
    return answer(route, { baseFee: units(t.symbol === 'USDT' ? 0.05 : 0.05 / (PRICES[t.symbol]?.[0] ?? 1), t.decimals).toString(), percentageFee: '0' });
  }
  if (url.pathname === '/transactions/bsc' && req.method() === 'POST') {
    if (world.crowded) return refuse(world, route, 'Too Many Requests', 429);
    const body = JSON.parse(req.postData() ?? '{}');
    const request = fromWire(body);
    const wrong = judge(request) === 'passes' ? (outOfTime(request, world.now()) ?? world.records.wrongWith(body, world.submitted.filter((r) => !r.end))) : 'the owner has not signed this';
    if (wrong) return world.errors.push(`AnomaPay would refuse this: ${wrong}`), answer(route, { error: wrong }, 400);
    const id = `req-${world.submitted.length + 1}`;
    world.submitted.push({ id, hash: keccak256(stringToHex(id)), body });
    return world.cut ? undefined : answer(route, { requestId: id });
  }
  if (url.pathname.startsWith('/transactions/receipt/')) return answer(route, { status: 'success' });
  const request = world.submitted.find((r) => url.pathname === `/transactions/${r.id}`);
  if (request) {
    if (!request.end && world.stages.length) return answer(route, { status: world.stages.shift() });
    if (!request.end && world.outcome === 'completed') goThrough(world);
    if (!request.end && world.outcome === 'failed') request.end = 'failed';
    return answer(route, request.end === 'completed' ? { status: 'completed', transactionHash: request.hash } : request.end === 'failed' ? { status: 'failed', error: 'slippage too high' } : { status: 'pending' });
  }
  return answer(route, { error: 'no stand-in' }, 404);
}

const HEAD = 100_000_000;
/** Several numbers in a row, the way a contract answers. */
const words = (...values: Array<number | bigint>) => `0x${values.map((v) => word(BigInt(v)).slice(2)).join('')}`;
/** BNB Chain nodes: one deposit address, its one approval transaction, and AnomaPay's public counter. */
async function chainNode(world: World, route: any): Promise<unknown> {
  const req = route.request();
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (world.down) return refuse(world, route, 'down', 503);
  const timeOf = (block: number) => Math.floor(world.now() / 1000 - (HEAD - block) * 0.45);
  const one = (r: { id: number; method: string; params: any[] }) => {
    const data: string = r.params?.[0]?.data ?? '';
    const block = typeof r.params?.[1] === 'string' && r.params[1].startsWith('0x') ? Number(r.params[1]) : HEAD;
    const at = r.params?.[0] === 'latest' || typeof r.params?.[0] !== 'string' ? HEAD : Number(r.params[0]);
    const result =
      r.method === 'eth_chainId' ? '0x38'
      : r.method === 'eth_gasPrice' ? '0x2faf080'
      : r.method === 'eth_getBalance' ? `0x${world.deposit.gas.toString(16)}`
      // The count of hidden records and the time of a block, both in one: number of the block, then the two answers, each behind its place and its length.
      : r.method === 'eth_call' && data.startsWith('0x252dba42') ? words(block, 64, 2, 64, 128, 32, Math.round(world.crowd.total - (world.crowd.perDay * (HEAD - block) * 0.45) / 86_400), 32, timeOf(block))
      : r.method === 'eth_call' && data.startsWith('0x70a08231') ? word(world.deposit.token)
      : r.method === 'eth_call' && data.startsWith('0xdd62ed3e') ? word(world.deposit.allowance)
      : r.method === 'eth_getTransactionCount' ? '0x0'
      : r.method === 'eth_estimateGas' ? '0xb3b0'
      : r.method === 'eth_maxPriorityFeePerGas' ? '0x0'
      : r.method === 'eth_blockNumber' ? `0x${HEAD.toString(16)}`
      : r.method === 'eth_getBlockByNumber' ? { number: `0x${at.toString(16)}`, hash: word(16n), parentHash: word(15n), timestamp: `0x${timeOf(at).toString(16)}`, baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: [] }
      : r.method === 'eth_sendRawTransaction' ? (world.rawSent.push(r.params[0]), (world.deposit.allowance = maxUint256), keccak256(r.params[0]))
      : r.method === 'eth_getTransactionByHash' && !world.rawSent.length ? { input: world.written, hash: r.params[0] }
      : r.method === 'eth_getTransactionReceipt'
        ? { transactionHash: r.params[0], status: '0x1', blockNumber: `0x${HEAD.toString(16)}`, blockHash: word(16n), transactionIndex: '0x0', gasUsed: '0xb3b0', cumulativeGasUsed: '0xb3b0', effectiveGasPrice: '0x2faf080', from: `0x${'0'.repeat(40)}`, to: `0x${'0'.repeat(40)}`, contractAddress: null, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0' }
      : undefined;
    return result === undefined ? { jsonrpc: '2.0', id: r.id, error: { code: -32601, message: `no stand-in for ${r.method}` } } : { jsonrpc: '2.0', id: r.id, result };
  };
  const rpc = JSON.parse(req.postData() ?? '{}');
  return answer(route, Array.isArray(rpc) ? rpc.map(one) : one(rpc));
}

const prices = (world: World, route: any) =>
  world.down ? refuse(world, route, 'down', 503) : answer(
    route,
    new URL(route.request().url()).pathname.split('/').at(-1)!.split(',').flatMap((address) => {
      const p = PRICES[tokenAt(address)?.symbol];
      return p ? [{ baseToken: { address }, priceUsd: String(p[0]), liquidity: { usd: 1e6 }, priceChange: { h1: p[2], h24: p[1] } }] : [];
    }),
  );

export interface Look {
  lang?: 'en' | 'ko';
  dark?: boolean;
  /** Set on the device: as little movement as possible. */
  calm?: boolean;
  /** False: no program runs in this window. */
  script?: false;
  /** Pixels per point: 2 for pictures that people will look at. */
  scale?: number;
  width?: number;
  height?: number;
  /** How far the clock of this device is ahead (milliseconds). */
  clock?: number;
  /** How long the phone waits for the end of a request, and how often it asks. */
  patience?: { total: number; pause: number };
  /** How Telegram's two storages behave, see telegram-web-app.js. `none`: this is a browser, whatever the address says. */
  telegram?: Partial<Record<'secure' | 'device', 'silent' | 'broken' | 'asleep'>> | 'none';
}

/** Letters whose width does not follow their size exactly, as on GitHub's machines and some phones. The harder case for whatever has to fit. */
export const COARSE = ['--font-render-hinting=full'];

export async function openBrowser(args: string[] = []) {
  let chromium: any;
  try {
    ({ chromium } = createRequire(import.meta.url)('playwright'));
  } catch {
    console.error('This needs Playwright: npm i -D playwright && npx playwright install chromium');
    process.exit(2);
  }
  const browser = await chromium.launch({ args });
  return {
    close: () => browser.close(),
    /** A browser window. With a world it finds that world outside, without one the real internet. */
    async window(o: Look, world?: World) {
      const [width, height] = [o.width ?? 390, o.height ?? 844];
      const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: o.scale ?? 1, locale: (o.lang ?? 'ko') === 'ko' ? 'ko-KR' : 'en-US', timezoneId: 'Asia/Seoul', colorScheme: o.dark ? 'dark' : 'light', reducedMotion: o.calm ? 'reduce' : 'no-preference', javaScriptEnabled: o.script, hasTouch: width < 600 });
      if (world) {
        ctx.on('request', (r: any) => void world.requests.push(wholeOf(r)));
        await ctx.exposeFunction('__key', (key: string) => void world.keys.add(key));
        await ctx.addInitScript({ content: TELLS_KEYS });
        // Whatever has no stand-in stays here, and the walk fails for it.
        await ctx.route('**/*', (r: any) => {
          const { protocol, hostname } = new URL(r.request().url());
          if (!protocol.startsWith('http') || hostname === 'localhost') return r.fallback();
          world.errors.push(`asked outside: ${r.request().url()}`);
          return r.abort();
        });
        await ctx.route('https://telegram.org/js/telegram-web-app.js', (r: any) => r.fulfill({ contentType: 'text/javascript', path: `${ROOT}/scripts/walk/telegram-web-app.js` }));
        await ctx.route(/^https:\/\/(pay|galileo)\.v2\.prod\.heliax\.app\//, (r: any) => anomaPay(world, r));
        await ctx.route(/^https:\/\/(bsc-rpc\.publicnode\.com|bsc-dataseed\.bnbchain\.org|bsc-dataseed1\.binance\.org|bsc\.rpc\.sentio\.xyz|bsc\.api\.pocket\.network)\//, (r: any) => chainNode(world, r));
        await ctx.route('https://api.dexscreener.com/**', (r: any) => prices(world, r));
        // The server that the page came from is asked for the time.
        await ctx.route(/^http:\/\/localhost:\d+\/\?time=/, (r: any) => r.fulfill({ status: 200, headers: { date: new Date(world.now()).toUTCString() } }));
        await ctx.route('http://localhost:*/api/**', (r: any) => (world.away ? (world.refused.add(502), r.fulfill({ status: 502, contentType: 'text/html', body: '<h1>Bad gateway</h1>' })) : r.fallback()));
      }
      if (o.clock) await ctx.addInitScript({ content: `{ const off = ${o.clock}, Real = Date; window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [Real.now() + off])); } static now() { return Real.now() + off; } }; }` });
      const page = await ctx.newPage();
      page.setDefaultTimeout(30_000);
      if (world) {
        page.on('console', (m: any) => m.type() === 'error' && ![...world.refused].some((status) => m.text().includes(` ${status} `)) && world.errors.push(m.text().slice(0, 200)));
        page.on('pageerror', (e: any) => world.errors.push(`pageerror ${String(e).slice(0, 300)}`));
      }
      return page;
    },
  };
}

/** `now` lets the bot live in the time of a film; `vite` adds to the dev server's settings. */
export async function openStage(ports: { web: number; api: number }, o: { now?: () => number; vite?: InlineConfig; browser?: string[] } = {}) {
  await initSdkNode();
  const vite = await createServer({
    ...o.vite,
    configFile: `${ROOT}/miniapp/vite.config.ts`,
    logLevel: 'error',
    server: { port: ports.web, strictPort: true, proxy: { '/api': `http://localhost:${ports.api}` } },
    plugins: [...(o.vite?.plugins ?? []), withChanges],
  });
  await vite.listen();

  // The bot's own server and conversation, with a made-up token.
  const store = new Store();
  const sent: Array<{ to: number; text: string; links: string[]; reply: Reply }> = [];
  const post = (to: number, replies: Reply[]) => replies.forEach((r) => sent.push({ to, text: r.text, links: (r.buttons ?? []).flat().flatMap((b) => ('url' in b && b.url ? [b.url] : [])), reply: r }));
  /** The transactions the bot was asked to read, each with the addresses to search it for. */
  const lookedUp: string[][] = [];
  const engine = new Engine({
    store, sealer: new Sealer(randomBytes(32).toString('base64')), chain, mode: 'live', miniAppUrl: `http://localhost:${ports.web}`, now: o.now,
    crowd: { get marks() { return [168, 24, 12, 2, 1.5, 1, 0.5, 0].map((h) => ({ at: (o.now ?? Date.now)() - h * 3600_000, total: Math.round(COUNTED.total - (h * COUNTED.perDay) / 24) })); } },
    lookUp: async (hash, mine) => (lookedUp.push([hash, ...mine]), { at: Date.now(), sentBy: `0x${'0'.repeat(40)}`, mineFound: false }),
    prices: { prices: async (symbols: string[]) => Object.fromEntries(symbols.map((s) => [s, s === 'USDT' ? 1 : (PRICES[s]?.[0] ?? 1)])) },
  });
  /** The bot's gas helper, as far as the phone sees it: who has asked it to pay, and what it does then (nothing, unless an act says so). */
  const gas = { asked: [] as number[], pays: new Map<number, () => void>() };
  const payGas = async (id: number): Promise<boolean> => (gas.asked.push(id), gas.pays.get(id)?.(), gas.pays.has(id));
  const apiServer = createMiniAppServer({
    engine, store, botToken: TOKEN, mode: 'live', staticDir: `${ROOT}/miniapp/dist`,
    tell: post, onChanged: () => undefined, payGas,
  });
  await new Promise<void>((ok) => apiServer.listen(ports.api, ok));
  const browser = await openBrowser(o.browser);
  return {
    web: `http://localhost:${ports.web}/`,
    engine, store, sent, lookedUp, gas,
    /** The bot reads this person's account, as its watcher does, and says what there is to say about it. */
    async look(id: number, world: World): Promise<string[]> {
      const news = await engine.onBalances(id, ...(await world.records.look(store.user(id).account!.payAddress)));
      post(id, news);
      return news.map((r) => r.text);
    },
    /** What Telegram adds to the address when it opens the app for this person. Before version 9.0 it kept no keys. */
    signedIn: (id: number, lang: 'en' | 'ko' = 'ko', version = '9.1', token = TOKEN) =>
      `#tgWebAppData=${encodeURIComponent(signInitData({ id, first_name: 'T', language_code: lang }, token))}&tgWebAppVersion=${version}&tgWebAppPlatform=ios`,
    /** The phone app: open `web` in it. */
    async phone(world: World, o: Look = {}) {
      const page = await browser.window(o, world);
      await page.context().addInitScript((w: unknown) => ((window as any).__walk = w), { patience: o.patience, telegram: o.telegram });
      // What the Telegram app puts into every page that it shows.
      if (o.telegram !== 'none') await page.context().addInitScript({ content: 'window.TelegramWebviewProxy = { postEvent() {} };' });
      return page;
    },
    /** Any other page, such as the web page. */
    window: browser.window,
    async close() {
      await browser.close();
      apiServer.close();
      await vite.close();
    },
  };
}
export type Stage = Awaited<ReturnType<typeof openStage>>;
