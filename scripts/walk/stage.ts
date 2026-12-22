// Everything the browser walk, the pictures and the film need around the phone app: the app itself on its
// dev server, the bot's own server and conversation code, and stand-ins for what lies outside.
//
// Real: every screen and all wallet code, the official toolkit building and signing each request,
// the bot's server. Stand-ins: what the account holds (records made locally instead of read from
// AnomaPay's indexer), AnomaPay's transaction server (answers in the formats read from the
// official app's code), the BNB Chain nodes and, unless asked for live ones, the prices.
// So this shows that the screens and the wallet fit together, not that AnomaPay takes a request.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { type Hex, keccak256, maxUint256 } from 'viem';
import { type InlineConfig, createServer } from 'vite';
import { Engine, type Reply } from '../../src/bot/engine.js';
import { createMiniAppServer } from '../../src/bot/server.js';
import { Sealer, Store } from '../../src/bot/store.js';
import { NETWORK, SNAPSHOT, chainOf } from '../../src/core/config.js';
import { signInitData } from '../../src/core/telegram-auth.js';
import type { Step } from '../../src/core/trail.js';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
const TOKEN = '123456:made-up-token-for-a-local-walk';
export const chain = chainOf(SNAPSHOT, NETWORK);
const tokenAt = (address: string) => chain.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase())!;
const units = (n: number, decimals: number) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

/** Stand-in prices with their change over a day. 1 USDT buys 250,000 PEPE. */
export const PRICES: Record<string, [price: number, day: number]> = { PEPE: [0.000004, 6.7], TSLAB: [421.1, -1.2], FLOKI: [0.0000512, 3.1], NVDAB: [181.4, 0.8], WBNB: [871.2, 1.4], $BANANA: [0.0121, 12.4] };

/** What one phone finds outside. Each phone in a walk has its own, so several can walk at once. */
export interface World {
  outcome: 'completed' | 'failed' | 'pending';
  /** Makes the price move: 0.9 means 10% worse. */
  rate: number;
  expiryIn: number;
  now: () => number;
  /** Stages AnomaPay reports before the outcome, used up one per question. */
  stages: string[];
  /** AnomaPay refuses this region. */
  blocked: boolean;
  livePrices: boolean;
  /** What the hidden account holds and what it did before. */
  holds: Array<[symbol: string, amount: string]>;
  past: Step[];
  costs: Array<[symbol: string, cash: number]>;
  /** What the chain node says about the ordinary deposit address, and the signed transactions it was handed. */
  deposit: { token: bigint; gas: bigint; allowance: bigint };
  rawSent: Hex[];
  /** Hidden records on the chain now, and how many of them are from the last days. */
  crowd: { total: number; perDay: number };
  submitted: any[];
  asked: { quotes: number; fees: number; durations: number };
  quotedAmounts: bigint[];
  errors: string[];
}
export const newWorld = (o: Partial<World> = {}): World => ({
  outcome: 'completed', rate: 1, expiryIn: 60, now: Date.now, stages: [], blocked: false, livePrices: false,
  holds: [['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['PEPE', '1000000']], past: [], costs: [],
  deposit: { token: 0n, gas: 0n, allowance: 0n }, rawSent: [], crowd: { total: 11_659, perDay: 18 }, submitted: [], asked: { quotes: 0, fees: 0, durations: 0 }, quotedAmounts: [], errors: [], ...o,
});

// ---------- the page: the real app, with only "what the account holds" replaced ----------
const HARNESS = `
import { TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { Wallet } from '${ROOT}/miniapp/src/wallet.ts';
import { toChainConfig } from '${ROOT}/src/core/account.ts';
import { balancesOf } from '${ROOT}/src/core/balance.ts';
import { toUnits } from '${ROOT}/src/core/config.ts';
const made = new Map();
const walk = window.__walk;
Wallet.prototype.balances = async function () {
  const chain = await this.chain();
  if (walk.patience) this.patience = walk.patience;
  const key = this.payAddress + JSON.stringify(walk.holds);
  if (!made.has(key)) {
    const cfg = toChainConfig(chain);
    const tb = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const one = ([symbol, amount]) => {
      const token = chain.tokens.find((t) => t.symbol === symbol);
      const r = tb.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(this.keyring), token: token.address });
      return { ...r.encode(), chainId: chain.chainId, network: chain.chain, erc20TokenAddress: token.address, forwarder: cfg.forwarderAddress };
    };
    made.set(key, walk.holds.map(one));
  }
  const { usable, settling } = this.usable(made.get(key));
  return { bySymbol: balancesOf(usable, chain), unspent: usable, synced: true, settling, past: walk.past, costs: new Map(walk.costs) };
};
await import('${ROOT}/miniapp/src/main.ts');
`;

const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
const answer = (route: any, data: unknown, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: cors, body: JSON.stringify(data) });
const word = (n: bigint) => `0x${n.toString(16).padStart(64, '0')}`;

/** AnomaPay's transaction server and indexer. */
async function anomaPay(world: World, route: any): Promise<unknown> {
  const req = route.request();
  const url = new URL(req.url());
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (url.host.startsWith('galileo.')) return answer(route, url.pathname === '/tags' ? { resources: [] } : url.pathname === '/sync-status' ? [{ chain_id: 56, synced: true, delay: 0 }] : { status: 'ok' });
  if (world.blocked) return answer(route, { error: 'Unavailable For Legal Reasons' }, 451);
  if (url.pathname === '/configuration/all') return answer(route, SNAPSHOT);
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
    const t = tokenAt(JSON.parse(req.postData() ?? '{}').feeToken);
    return answer(route, { baseFee: units(t.symbol === 'USDT' ? 0.05 : 0.05 / (PRICES[t.symbol]?.[0] ?? 1), t.decimals).toString(), percentageFee: '0' });
  }
  if (url.pathname === '/transactions/bsc' && req.method() === 'POST') return world.submitted.push(JSON.parse(req.postData() ?? '{}')), answer(route, { requestId: 'req-1' });
  if (url.pathname.startsWith('/transactions/receipt/')) return answer(route, { status: 'success' });
  if (url.pathname === '/transactions/req-1' && world.stages.length) return answer(route, { status: world.stages.shift() });
  if (url.pathname === '/transactions/req-1') return answer(route, world.outcome === 'completed' ? { status: 'completed', transactionHash: `0x${'ab'.repeat(32)}` } : world.outcome === 'failed' ? { status: 'failed', error: 'slippage too high' } : { status: 'pending' });
  return answer(route, { error: 'no stand-in' }, 404);
}

const HEAD = 100_000_000;
/** BNB Chain nodes: one deposit address, its one approval transaction, and AnomaPay's public counter. */
async function chainNode(world: World, route: any): Promise<unknown> {
  const req = route.request();
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  const timeOf = (block: number) => Math.floor(world.now() / 1000 - (HEAD - block) * 0.45);
  const one = (r: { id: number; method: string; params: any[] }) => {
    const data: string = r.params?.[0]?.data ?? '';
    const block = typeof r.params?.[1] === 'string' && r.params[1].startsWith('0x') ? Number(r.params[1]) : HEAD;
    const at = r.params?.[0] === 'latest' || typeof r.params?.[0] !== 'string' ? HEAD : Number(r.params[0]);
    const result =
      r.method === 'eth_chainId' ? '0x38'
      : r.method === 'eth_gasPrice' ? '0x2faf080'
      : r.method === 'eth_getBalance' ? `0x${world.deposit.gas.toString(16)}`
      : r.method === 'eth_call' && data.startsWith('0xc44956d1') ? word(BigInt(Math.round(world.crowd.total - (world.crowd.perDay * (HEAD - block) * 0.45) / 86_400)))
      : r.method === 'eth_call' && data.startsWith('0x70a08231') ? word(world.deposit.token)
      : r.method === 'eth_call' && data.startsWith('0xdd62ed3e') ? word(world.deposit.allowance)
      : r.method === 'eth_getTransactionCount' ? '0x0'
      : r.method === 'eth_estimateGas' ? '0xb3b0'
      : r.method === 'eth_maxPriorityFeePerGas' ? '0x0'
      : r.method === 'eth_blockNumber' ? `0x${HEAD.toString(16)}`
      : r.method === 'eth_getBlockByNumber' ? { number: `0x${at.toString(16)}`, hash: word(16n), parentHash: word(15n), timestamp: `0x${timeOf(at).toString(16)}`, baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: [] }
      : r.method === 'eth_sendRawTransaction' ? (world.rawSent.push(r.params[0]), (world.deposit.allowance = maxUint256), keccak256(r.params[0]))
      : r.method === 'eth_getTransactionByHash' && !world.rawSent.length ? { input: '0x', hash: r.params[0] }
      : r.method === 'eth_getTransactionReceipt'
        ? { transactionHash: r.params[0], status: '0x1', blockNumber: `0x${HEAD.toString(16)}`, blockHash: word(16n), transactionIndex: '0x0', gasUsed: '0xb3b0', cumulativeGasUsed: '0xb3b0', effectiveGasPrice: '0x2faf080', from: `0x${'0'.repeat(40)}`, to: `0x${'0'.repeat(40)}`, contractAddress: null, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0' }
      : undefined;
    return result === undefined ? { jsonrpc: '2.0', id: r.id, error: { code: -32601, message: `no stand-in for ${r.method}` } } : { jsonrpc: '2.0', id: r.id, result };
  };
  const rpc = JSON.parse(req.postData() ?? '{}');
  return answer(route, Array.isArray(rpc) ? rpc.map(one) : one(rpc));
}

const prices = (route: any) =>
  answer(
    route,
    new URL(route.request().url()).pathname.split('/').at(-1)!.split(',').flatMap((address) => {
      const p = PRICES[tokenAt(address)?.symbol];
      return p ? [{ baseToken: { address }, priceUsd: String(p[0]), liquidity: { usd: 1e6 }, priceChange: { h24: p[1] } }] : [];
    }),
  );

export interface Look {
  lang?: 'en' | 'ko';
  dark?: boolean;
  /** Pixels per point: 2 for pictures that people will look at. */
  scale?: number;
  width?: number;
  height?: number;
  patience?: { total: number; pause: number };
}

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
      const ctx = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: o.scale ?? 1, locale: (o.lang ?? 'ko') === 'ko' ? 'ko-KR' : 'en-US', timezoneId: 'Asia/Seoul', colorScheme: o.dark ? 'dark' : 'light', hasTouch: width < 600 });
      if (world) {
        await ctx.route(/^https:\/\/(pay|galileo)\.v2\.prod\.heliax\.app\//, (r: any) => anomaPay(world, r));
        await ctx.route(/^https:\/\/(bsc-rpc\.publicnode\.com|bsc-dataseed\.bnbchain\.org|bsc-dataseed1\.binance\.org|bsc\.rpc\.sentio\.xyz|bsc\.api\.pocket\.network)\//, (r: any) => chainNode(world, r));
        if (!world.livePrices) await ctx.route('https://api.dexscreener.com/**', prices);
      }
      const page = await ctx.newPage();
      page.setDefaultTimeout(30_000);
      if (world) {
        // A refusal the walk itself arranged is no error of the page.
        page.on('console', (m: any) => m.type() === 'error' && !(world.blocked && /451/.test(m.text())) && world.errors.push(m.text().slice(0, 200)));
        page.on('pageerror', (e: any) => world.errors.push(`pageerror ${String(e).slice(0, 300)}`));
      }
      return page;
    },
  };
}

/** `now` lets the bot live in the time of a film; `vite` adds to the dev server's settings. */
export async function openStage(ports: { web: number; api: number }, o: { now?: () => number; vite?: InlineConfig; browser?: string[] } = {}) {
  const vite = await createServer({
    ...o.vite,
    configFile: `${ROOT}/miniapp/vite.config.ts`,
    logLevel: 'error',
    server: { port: ports.web, strictPort: true, proxy: { '/api': `http://localhost:${ports.api}` } },
    plugins: [
      ...(o.vite?.plugins ?? []),
      {
        name: 'walk-harness',
        resolveId: (id: string) => (id === '/walk-harness.js' ? '\0walk-harness.js' : undefined),
        load: (id: string) => (id === '\0walk-harness.js' ? HARNESS : undefined),
        configureServer(server: any) {
          server.middlewares.use(async (req: any, res: any, next: any) => {
            if (!req.url?.startsWith('/walk.html')) return next();
            const html = readFileSync(`${ROOT}/miniapp/index.html`, 'utf8').replace('./src/main.ts', '/walk-harness.js');
            res.setHeader('content-type', 'text/html; charset=utf-8');
            res.end(await server.transformIndexHtml(req.url, html));
          });
        },
      },
    ],
  });
  await vite.listen();

  // The bot's own server and conversation, with a made-up token.
  const store = new Store();
  const sent: Array<{ to: number; text: string; links: string[]; reply: Reply }> = [];
  const engine = new Engine({
    store, sealer: new Sealer(randomBytes(32).toString('base64')), chain, mode: 'live', miniAppUrl: `http://localhost:${ports.web}`, now: o.now,
    prices: { prices: async (symbols: string[]) => Object.fromEntries(symbols.map((s) => [s, s === 'USDT' ? 1 : (PRICES[s]?.[0] ?? 1)])) },
  });
  const apiServer = createMiniAppServer({
    engine, store, botToken: TOKEN, mode: 'live', staticDir: `${ROOT}/miniapp/dist`,
    send: async (to: number, replies: Reply[]) => void replies.forEach((r) => sent.push({ to, text: r.text, links: (r.buttons ?? []).flat().flatMap((b) => ('url' in b && b.url ? [b.url] : [])), reply: r })), onChanged: () => undefined, onGasAsked: async () => false,
  });
  await new Promise<void>((ok) => apiServer.listen(ports.api, ok));
  const browser = await openBrowser(o.browser);
  return {
    web: `http://localhost:${ports.web}/walk.html`,
    engine, store, sent,
    /** What Telegram adds to the address when it opens the app for this person. */
    signedIn: (id: number, lang: 'en' | 'ko' = 'ko', version = '8.0') =>
      `#tgWebAppData=${encodeURIComponent(signInitData({ id, first_name: 'T', language_code: lang }, TOKEN))}&tgWebAppVersion=${version}&tgWebAppPlatform=ios`,
    /** The phone app: open `web` in it. */
    async phone(world: World, o: Look = {}) {
      const page = await browser.window(o, world);
      await page.context().addInitScript((w: unknown) => ((window as any).__walk = w), { holds: world.holds, past: world.past, costs: world.costs, patience: o.patience });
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
