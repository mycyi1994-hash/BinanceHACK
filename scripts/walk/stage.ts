// Everything the browser walk, the pictures and the film need around the phone app: the app itself on its
// dev server, the bot's own server and conversation code, and stand-ins for what lies outside.
//
// Real: every screen and all wallet code, the official toolkit that builds and signs each request
// and opens each record, the bot's server. Stand-ins: AnomaPay's two servers (they answer in the
// formats read from the official app's code) and the encrypted records behind them (records.ts),
// the BNB Chain nodes, Telegram's script (telegram-web-app.js) and the prices.
// So this shows that the screens and the wallet fit together, not that AnomaPay takes a request.
import { randomBytes } from 'node:crypto';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { type Hex, decodeFunctionData, encodeFunctionResult, keccak256, maxUint256, multicall3Abi, parseAbi } from 'viem';
import { type InlineConfig, createServer } from 'vite';
import { Engine, type Reply } from '../../src/bot/engine.js';
import { type Lying, addressesOf } from '../../src/bot/records.js';
import { initSdkNode } from '../../src/bot/sdk-node.js';
import { phoneServer, webServer } from '../../src/bot/server.js';
import { Sealer, Store } from '../../src/bot/store.js';
import { haveOf } from '../../src/bot/under-way.js';
import { type ViewKeys, proofOf } from '../../src/core/account.js';
import { balancesOf } from '../../src/core/balance.js';
import { SNAPSHOT, numberOf, tokenCalled } from '../../src/core/config.js';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES, TRANSFER } from '../../src/core/nodes.js';
import type { Step } from '../../src/core/trail.js';
import { signInitData, signLogin } from '../../test/telegram-signs.js';
import { type AnomaPayWorld, PRICES, anomaPaySays, chain, tokenAt, units } from './anomapay.js';
import { COUNTED, countedAgo, lying, marksAgo, paidBetween } from './counted.js';
import { IPHONE } from './iphone.js';
import { FEE, Ledger } from './ledger.js';
import { HiddenRecords, START } from './records.js';
import { TELLS_KEYS, wholeOf } from './secrets.js';
import { engine, inChromium, inWebkit, opened } from './windows.js';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
const TOKEN = '123456:made-up-token-for-a-local-walk';
export { chain, goThrough } from './anomapay.js';

type Some = [symbol: string, amount: string];
/** What BNB Chain says about an address that somebody looks up on the web page. */
export interface Known {
  holds: Some[];
  /** How many transactions it has sent itself. A contract sends none. */
  sent?: number;
  /** What it did last, newest first: how many hours ago, what it gave and what it got. BNB is always paid out by a contract, which writes it down nowhere. */
  deeds: Array<{ ago: number; gave?: Some; got?: Some }>;
}

/** What one phone finds outside. Each phone in a walk has its own, so several can walk at once. */
export interface World extends AnomaPayWorld {
  /** What has become of a price since: 0.8 means that the coin has lost a fifth. */
  moved: Record<string, number>;
  /** Neither the price source nor any chain node answers. */
  down: boolean;
  /** The price source alone: it has been asked too much from here, or something on the phone keeps it away. */
  unpriced: boolean;
  /** The one node that knows what an address did in the past is asked too much, and says so. */
  forgetful: boolean;
  /** What the price source and the chain nodes are asked with these words in it (small letters) is answered only then. */
  late: Array<[words: string, then: Promise<unknown>]>;
  /** The bot is being started anew: its host answers in its place. */
  away: boolean;
  /** This phone has no line, and nothing that it asks gets through. See `cutOff`. */
  offline: boolean;
  /** What was sent along with every transaction that a chain node is asked for. */
  written: string;
  /** What the chain node says about the ordinary deposit address, and the signed transactions it was handed. */
  deposit: { token: bigint; gas: bigint; allowance: bigint };
  rawSent: Hex[];
  crowd: typeof COUNTED;
  /** For so many hours nobody has done anything at AnomaPay's contracts, as if everybody had gone to others. */
  still: number;
  /** When a chain node was asked for the first time in this world. */
  began?: number;
  /** Whom one can look up: small letters. Whoever is not in here has never been seen. */
  known: Record<string, Known>;
  /** The refusals that the walk has arranged here: "503 https://…". The browser writes about them a moment later, and that is no error of the page. */
  refused: Set<string>;
  /** Every request a phone in it has sent, whoever it went to, and the keys that phone has kept. */
  requests: string[];
  keys: Set<string>;
}
/** `holds` and `past`: what an account in it holds when it is looked at for the first time, and what it did before. */
export function newWorld({ holds = [['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['PEPE', '1000000']], past = [], ...o }: Partial<World> & { holds?: Array<[symbol: string, amount: string]>; past?: Step[] } = {}): World {
  return {
    outcome: 'completed', why: 'slippage too high', rate: 1, expiryIn: 60, now: Date.now, stages: [], blocked: false, unwell: false, unread: false, crowded: false, fee: 0.05, perRecord: 0, insists: false, settings: SNAPSHOT, moved: {}, down: false, unpriced: false, forgetful: false, late: [], cut: false, away: false, offline: false, records: new HiddenRecords(holds, past), submitted: [], offers: [], written: '0x',
    deposit: { token: 0n, gas: 0n, allowance: 0n }, rawSent: [], crowd: COUNTED, still: 0, known: {}, asked: { quotes: 0, fees: 0, durations: 0, usable: 0 }, quotedAmounts: [], refused: new Set(), errors: [], requests: [], keys: new Set(), ...o,
  };
}

// ---------- the page: the real app, with two lines changed ----------
const CHANGED: Record<string, [line: string, instead: string]> = {
  // Before an account is read, it says which one it is: a new one is given what it starts with. What it did to get there is told, and not read.
  'src/core/balance.ts': [
    'export async function loadAccount(',
    `export const loadAccount: typeof readAccount = async (indexer, keys, chain, how) => {
  // The settings may fail before they are waited for.
  Promise.resolve(chain).catch(() => undefined);
  const before = await (await fetch('https://galileo.v2.prod.heliax.app/walk?account=' + encodeURIComponent(keys.payAddress))).json();
  const read = await readAccount(indexer, keys, chain, how);
  return { ...read, steps: [...before, ...read.steps.filter((s) => s.hash !== '${START}')] };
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
const refuse = (world: World, route: any, error: string, status: number) => (world.refused.add(`${status} ${route.request().url()}`), answer(route, { error }, status));
const word = (n: bigint): Hex => `0x${n.toString(16).padStart(64, '0')}`;

/** AnomaPay's two servers. */
async function anomaPay(world: World, route: any): Promise<unknown> {
  const req = route.request();
  const url = new URL(req.url());
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (url.pathname === '/walk' && !world.unread) return answer(route, await world.records.meet(url.searchParams.get('account')!));
  const said = await anomaPaySays(world, { method: req.method(), url, key: req.headers()['x-discovery-key'] ?? null, body: req.postData() ?? undefined });
  if (said === 'silent') return undefined;
  if (said === 'broken') return route.abort('connectionreset');
  if (said.arranged) world.refused.add(`${said.status} ${req.url()}`);
  return answer(route, said.data, said.status);
}

const HEAD = 100_000_000;
const blockOf = (hoursAgo: number) => HEAD - Math.round((hoursAgo * 3600) / 0.45);
const lives = new WeakMap<Known, Ledger>();
/** All that somebody known has ever done: their last deeds, and before those as many transactions that moved nothing, and whatever had to be there for it. */
function lifeOf(me: string, { holds, sent = 0, deeds }: Known): Ledger {
  const ROUTER = `0x${'5'.repeat(40)}`;
  const start = blockOf((deeds.at(-1)?.ago ?? 1) + 1);
  const gave = deeds.filter((d) => d.gave).length;
  const quiet = Math.max(0, sent - gave);
  const until = blockOf((deeds.findLast((d) => d.gave)?.ago ?? 0) + 24);
  const some = ([symbol, n]: Some) => ({ coin: symbol === 'BNB' ? '' : tokenCalled(chain, symbol)!.address.toLowerCase(), units: units(Number(n), symbol === 'BNB' ? 18 : tokenCalled(chain, symbol)!.decimals) });
  const first = new Map([['', FEE * BigInt(quiet + gave)]]);
  const need = (of: Some | undefined, sign: bigint) => of && first.set(some(of).coin, (first.get(some(of).coin) ?? 0n) + sign * some(of).units);
  for (const h of holds) need(h, 1n);
  for (const d of deeds) (need(d.gave, 1n), need(d.got, -1n));
  const { '': bnb, ...coins } = Object.fromEntries(first);
  return new Ledger(me, [
    { block: start, from: ROUTER, to: me, bnb, moves: Object.entries(coins).map(([coin, units]) => ({ coin, from: ROUTER, to: me, units })) },
    ...Array.from({ length: quiet }, (_, i) => ({ block: start + 1 + Math.floor(((until - start) * i) / quiet), from: me, to: ROUTER })),
    ...deeds.map(({ ago, gave, got }) => {
      const [out, into] = [gave && some(gave), got && some(got)];
      return {
        block: blockOf(ago), from: gave ? me : ROUTER, to: gave ? ROUTER : me,
        bnb: gave ? (out!.coin ? 0n : out!.units) : into!.coin ? 0n : into!.units,
        back: gave && into && !into.coin ? into.units : 0n,
        moves: [...(out?.coin ? [{ ...out, from: me, to: ROUTER }] : []), ...(into?.coin ? [{ ...into, from: ROUTER, to: me }] : [])],
      };
    }),
  ]);
}
const NODES = new Set([...ADDRESS_NODES, PAST_NODE, ...RECORD_NODES].map((url) => new URL(url).hostname));
/** Multicall3, which asks several contracts about one and the same block. */
const TOGETHER = parseAbi(['function aggregate((address target, bytes callData)[] calls) returns (uint256 blockNumber, bytes[] returnData)']);
/** BNB Chain nodes: one deposit address, its one approval transaction, AnomaPay's public counter, who put money in, and what is known about others. */
async function chainNode(world: World, route: any): Promise<unknown> {
  const req = route.request();
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (world.down) return refuse(world, route, 'down', 503);
  const past = req.url() === PAST_NODE;
  if (past && world.forgetful) return refuse(world, route, 'Too Many Requests', 429);
  // The chain goes on while somebody walks.
  const began = (world.began ??= world.now());
  const head = HEAD + Math.floor((world.now() - began) / 450);
  const timeOf = (block: number) => Math.floor(began / 1000 - (HEAD - block) * 0.45);
  /**
   * How long before that beginning, of which `COUNTED` tells. What has happened since has less than none. Whole blocks are
   * taken from each other here: some of it has happened in the very block with which a question ends, and that must not be
   * another one a minute later.
   */
  const hoursAgo = (block: number) => ((Math.max(head - block, (world.still * 3600) / 0.45) - (head - HEAD)) * 0.45) / 3600;
  const known = (address: string): Known | undefined => world.known[address.toLowerCase()];
  const life = (address: string): Ledger => {
    const it = known(address) ?? { holds: [], deeds: [] };
    return lives.get(it) ?? lives.set(it, lifeOf(address.toLowerCase(), it)).get(it)!;
  };
  /** What lies at an address of a phone. */
  const lies = (address: string) => (!world.depositAt || address.toLowerCase() === world.depositAt.toLowerCase() ? world.deposit : { token: 0n, gas: 0n, allowance: 0n });
  const ownerIn = (data: string) => `0x${data.slice(34, 74)}`;
  /** Everybody whose transactions stand in the blocks of this world. */
  const everybody = Object.keys(world.known).map(life);
  /** `symbol` in the smallest unit, BNB like the coins. */
  const held = (address: string, symbol: string, block: number): bigint => {
    const token = tokenCalled(chain, symbol);
    // Everybody's money in AnomaPay lies at one address, that of the phones in this world among it.
    if (token && address.toLowerCase() === chain.forwarderAddress.toLowerCase() && !known(address)) return units(lying(symbol, world.records.sumOf(token), hoursAgo(block), world.crowd), token.decimals);
    return token ? life(address).coin(token.address, block) : life(address).bnb(block);
  };
  const one = (r: { id: number; method: string; params: any[] }) => {
    const data: string = r.params?.[0]?.data ?? '';
    const block = typeof r.params?.[1] === 'string' && r.params[1].startsWith('0x') ? Number(r.params[1]) : head;
    const at = r.params?.[0] === 'latest' || typeof r.params?.[0] !== 'string' ? head : Number(r.params[0]);
    const result =
      r.method === 'eth_chainId' ? '0x38'
      : r.method === 'eth_gasPrice' ? '0x2faf080'
      : r.method === 'eth_getCode' ? (known(r.params[0]) && known(r.params[0])!.sent === undefined ? '0x6080' : '0x')
      : r.method === 'eth_getTransactionCount' ? `0x${life(r.params[0]).count(block).toString(16)}`
      : r.method === 'eth_getBalance' ? `0x${(past ? held(r.params[0], 'BNB', block) : lies(r.params[0]).gas).toString(16)}`
      : r.method === 'eth_call' && data.startsWith('0x252dba42') ? encodeFunctionResult({
          abi: TOGETHER,
          result: [BigInt(block), decodeFunctionData({ abi: TOGETHER, data: data as Hex }).args[0].map(({ target, callData }): Hex => {
            const whom = `0x${callData.slice(34, 74)}`;
            return callData.startsWith('0x0f28c97d') ? word(BigInt(timeOf(block)))
              : callData.startsWith('0x4d2301cc') ? word(held(whom, 'BNB', block))
              : callData.startsWith('0x70a08231') ? word(held(whom, tokenAt(target).symbol, block))
              // The only other question of a phone to a contract is how many hidden records there are.
              : word(BigInt(countedAgo(hoursAgo(block), world.crowd)));
          })],
        })
      // All addresses of a phone in one question.
      : r.method === 'eth_call' && data.startsWith('0x82ad56cb') ? encodeFunctionResult({
          abi: multicall3Abi, functionName: 'aggregate3',
          result: (decodeFunctionData({ abi: multicall3Abi, data: data as Hex }).args as unknown as [Array<{ callData: Hex }>])[0].map(({ callData }) => ({ success: true, returnData: word(callData.startsWith('0x0f28c97d') ? BigInt(timeOf(block)) : lies(ownerIn(callData)).token) })),
        })
      : r.method === 'eth_call' && data.startsWith('0x70a08231') ? word(lies(ownerIn(data)).token)
      : r.method === 'eth_call' && data.startsWith('0xdd62ed3e') ? word(lies(ownerIn(data)).allowance)
      // Who put cash into AnomaPay from one block to another. Nobody asks for anything else that coins have written down.
      : r.method === 'eth_getLogs' && r.params[0].topics[0] === TRANSFER ? paidBetween(hoursAgo(Number(r.params[0].fromBlock) - 1), hoursAgo(Number(r.params[0].toBlock)), world.crowd).map(({ from, sum }) => ({
          address: r.params[0].address, topics: [TRANSFER, `0x${from.padStart(64, '0')}`, r.params[0].topics[2]], data: word(units(sum, tokenAt(r.params[0].address).decimals)),
        }))
      : r.method === 'eth_estimateGas' ? '0xb3b0'
      : r.method === 'eth_maxPriorityFeePerGas' ? '0x0'
      : r.method === 'eth_blockNumber' ? `0x${head.toString(16)}`
      : r.method === 'eth_getBlockByNumber' ? { number: `0x${at.toString(16)}`, hash: word(16n), parentHash: word(15n), timestamp: `0x${timeOf(at).toString(16)}`, baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: everybody.flatMap((l) => l.sentIn(at)).map((t) => (r.params[1] ? t : t.hash)) }
      : r.method === 'eth_sendRawTransaction' ? (world.rawSent.push(r.params[0]), (world.deposit.allowance = maxUint256), keccak256(r.params[0]))
      : r.method === 'eth_getTransactionByHash' && !world.rawSent.length ? { input: world.written, hash: r.params[0] }
      : r.method === 'eth_getTransactionReceipt'
        ? everybody.map((l) => l.slip(r.params[0])).find((slip) => slip) ?? { transactionHash: r.params[0], status: '0x1', blockNumber: `0x${head.toString(16)}`, blockHash: word(16n), transactionIndex: '0x0', gasUsed: '0xb3b0', cumulativeGasUsed: '0xb3b0', effectiveGasPrice: '0x2faf080', from: `0x${'0'.repeat(40)}`, to: `0x${'0'.repeat(40)}`, contractAddress: null, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0' }
      : undefined;
    return result === undefined ? { jsonrpc: '2.0', id: r.id, error: { code: -32601, message: `no stand-in for ${r.method}` } } : { jsonrpc: '2.0', id: r.id, result };
  };
  const rpc = JSON.parse(req.postData() ?? '{}');
  return answer(route, Array.isArray(rpc) ? rpc.map(one) : one(rpc));
}

/** The made-up pool in which the coin at this address is traded, as a link to its chart names it. */
export const poolOf = (address: string): string => `0x${[...address.slice(2)].reverse().join('')}`;

const prices = (world: World, route: any) =>
  world.down ? refuse(world, route, 'down', 503) : world.unpriced ? refuse(world, route, 'Too Many Requests', 429) : answer(
    route,
    new URL(route.request().url()).pathname.split('/').at(-1)!.split(',').flatMap((address) => {
      const symbol = tokenAt(address)?.symbol;
      const p = PRICES[symbol];
      return p ? [{ pairAddress: poolOf(address), baseToken: { address }, priceUsd: String(p[0] * (world.moved[symbol] ?? 1)), liquidity: { usd: 1e6 }, priceChange: { h1: p[2], h24: p[1] } }] : [];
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
  /** How many times larger than usual the person has made the text, where their browser lets them. */
  text?: number;
  /** How far the clock of this device is ahead (milliseconds). */
  clock?: number;
  /** The ways that Safari has and Chromium has not, see iphone.ts. */
  iphone?: true;
  /** The app takes this browser for one of those that end a line after any mark, and writes what it writes for them (see `cut` in miniapp/src/marks.ts). */
  tearing?: true;
  /** How long the phone waits for the end of a request, and how often it asks. */
  patience?: { total: number; pause: number };
  /** How Telegram's two storages behave, see telegram-web-app.js. `none`: this is a browser, whatever the address says. */
  telegram?: Partial<Record<'secure' | 'device', 'silent' | 'broken' | 'asleep'>> | 'none';
}

/** Letters whose width does not follow their size exactly, as on GitHub's machines and some phones. The harder case for whatever has to fit. */
export const COARSE = ['--font-render-hinting=full'];

export async function openBrowser(args: string[] = []) {
  let browser: any;
  try {
    browser = await createRequire(import.meta.url)('playwright')[engine].launch({ ...(inChromium && { args }), ...(process.env.FIREFOX && { channel: 'moz-firefox', executablePath: process.env.FIREFOX }) });
  } catch (e) {
    console.error(`This needs Playwright: npm install --no-save playwright && npx playwright install ${engine}\n${String(e).slice(0, 300)}`);
    process.exit(2);
  }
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
        const late = (r: any) => Promise.all(world.late.filter(([words]) => wholeOf(r.request()).toLowerCase().includes(words)).map(([, then]) => then));
        await ctx.route((url: URL) => NODES.has(url.hostname), (r: any) => late(r).then(() => chainNode(world, r)));
        await ctx.route('https://api.dexscreener.com/**', (r: any) => late(r).then(() => prices(world, r)));
        // The server that the page came from is asked for the time.
        await ctx.route(/^http:\/\/localhost:\d+\/\?time=/, (r: any) => r.fulfill({ status: 200, headers: { date: new Date(world.now()).toUTCString() } }));
        await ctx.route('http://localhost:*/api/**', (r: any) => (world.away ? (world.refused.add(`502 ${r.request().url()}`), r.fulfill({ status: 502, contentType: 'text/html', body: '<h1>Bad gateway</h1>' })) : r.fallback()));
        // Asked first of all. The browser would go on hearing from the stand-ins without a line.
        await ctx.route('**/*', (r: any) => (world.offline ? r.abort('internetdisconnected') : r.fallback()));
      }
      if (o.clock) await ctx.addInitScript({ content: `{ const off = ${o.clock}, Real = Date; window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [Real.now() + off])); } static now() { return Real.now() + off; } }; }` });
      // What a walk runs in the page has come through tsx, which marks every function that has a name with this.
      await ctx.addInitScript({ content: 'globalThis.__name ??= (f) => f;' });
      if (o.iphone) await ctx.addInitScript({ content: IPHONE });
      // It finds out by how high these signs come out in a box without any width.
      if (o.tearing) await ctx.addInitScript({ content: `{ const { get } = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetHeight'); Object.defineProperty(HTMLElement.prototype, 'offsetHeight', { get() { return get.call(this) * (this.textContent === '0,0→' ? 3 : 1); } }); }` });
      const page = await ctx.newPage();
      opened(page);
      page.setDefaultTimeout(30_000);
      // Only Chromium has such a switch from outside. An iPhone would enlarge the letter that the app measures, see `#letter` in style.css, and whatever goes by it, before anything of the page runs.
      if (o.text && !inChromium) await ctx.addInitScript({ content: `new MutationObserver((_, all) => { if (!document.body) return; all.disconnect(); const s = document.createElement('style'); s.textContent = 'html:root:root { font-size: ${106.25 * o.text}%; } #letter#letter { font-size: ${16 * o.text}px; }'; document.head.append(s); }).observe(document, { childList: true, subtree: true });` });
      else if (o.text) await (await ctx.newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: Math.round(16 * o.text) } });
      if (world) {
        // A page that is left while its program is still coming: WebKit calls that a failure. If it were one, no act could go on.
        const quit = (m: any) => inWebkit && /Importing a module script failed/.test(m.text());
        const arranged = (m: any) => quit(m) || world.refused.has(`${/ status of (\d+)/.exec(m.text())?.[1]} ${m.location().url}`) || /ERR_INTERNET_DISCONNECTED/.test(m.text()) || (world.offline && !inChromium);
        page.on('console', (m: any) => m.type() === 'error' && !arranged(m) && world.errors.push(`${m.text().slice(0, 200)}${inChromium ? '' : ` at ${m.location().url}:${m.location().lineNumber}`}`));
        // WebKit lets the program of a page that has been left already begin all the same, and it finds nothing there to draw in.
        const left = (e: unknown) => inWebkit && /null is not an object .*childElementCount/.test(String(e));
        // And Firefox complains of a font that was still coming when somebody left.
        const gone = (e: unknown) => /downloadable font: download failed .*status=2152398850/.test(String(e));
        // A page that is left while it counts the others gets no answer from the first node, and asks the second one. By then WebKit lets it ask nobody any more.
        const late = (e: unknown) => inWebkit && /Fetch API cannot load .* due to access control checks/.test(String(e));
        // What an act has broken on purpose also hits whatever the page draws by itself in that moment.
        const played = (e: unknown) => String(e).includes(PLAYED);
        page.on('pageerror', (e: any) => left(e) || gone(e) || late(e) || played(e) || world.errors.push(`pageerror ${String(e).slice(0, 300)}`));
      }
      return page;
    },
  };
}

/** What an error says that an act throws into the page on purpose. */
export const PLAYED = 'played by the walk';

/** SIGN_IN=browser: wherever an act opens the app from the chat, that happens in the phone's browser and not inside Telegram. The bot is an ordinary bot then. */
export const inPages = process.env.SIGN_IN === 'browser';

/** Takes the line away from the phone that `p` is a window of, or gives it back. */
export async function cutOff(p: any, world: World, yes = true): Promise<void> {
  world.offline = yes;
  // Said twice it would not be passed on. The browser may have forgotten it meanwhile, as when the screen was measured.
  if (yes) await p.context().setOffline(false);
  await p.context().setOffline(yes);
}

/** `now` lets the bot live in the time of a film; `vite` adds to the dev server's settings; `helper: false` is a bot that pays nobody's network fee. */
export async function openStage(ports: { web: number; api: number }, o: { now?: () => number; vite?: InlineConfig; browser?: string[]; helper?: false } = {}) {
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
  const sealer = new Sealer(randomBytes(32).toString('base64'));
  const now = o.now ?? Date.now;
  const sent: Array<{ to: number; text: string; links: string[]; reply: Reply }> = [];
  const post = (to: number, replies: Reply[]) => replies.forEach((r) => sent.push({ to, text: r.text, links: (r.buttons ?? []).flat().flatMap((b) => ('url' in b && b.url ? [b.url] : [])), reply: r }));
  /** The transactions the bot was asked to read, each with the addresses to search it for. */
  const lookedUp: string[][] = [];
  /** Whose money lies in AnomaPay besides that of the others, when the bot counts it. */
  let counting: number | undefined;
  const engine = new Engine({
    store, sealer, chain, mode: 'live', appUrl: `http://localhost:${ports.web}`, now,
    crowd: { get marks() { return marksAgo(now(), counting === undefined ? undefined : haveOf(store.user(counting))); } },
    lookUp: async (hash, mine) => (lookedUp.push([hash, ...mine]), false),
    prices: { prices: async (symbols: string[]) => Object.fromEntries(symbols.map((s) => [s, s === 'USDT' ? 1 : (PRICES[s]?.[0] ?? 1)])) },
  });
  /** The bot's gas helper, as far as the phone sees it: who has asked it to pay, and what it does then (nothing, unless an act says so). */
  const gas = { asked: [] as number[], pays: new Map<number, () => void>() };
  const payGas = async (id: number): Promise<boolean> => (gas.asked.push(id), gas.pays.get(id)?.(), gas.pays.has(id));
  /**
   * What the bot has seen at the deposit addresses of these people, worked out of all that it knows of. Of everybody else it says nothing, and their
   * phones look for themselves.
   */
  const botSees = new Map<number, (known: string[]) => Omit<Lying, 'known'>>();
  const addressesFor = (id: number, proof: string): string[] | undefined => {
    const { account } = store.user(id);
    return account && proof === proofOf(JSON.parse(sealer.open(account.sealedViewKeys)) as ViewKeys) ? addressesOf(account) : undefined;
  };
  const arrived = (id: number, proof: string): Lying | undefined => {
    const [known, sees] = [addressesFor(id, proof), botSees.get(id)];
    return known && sees && { known, ...sees(known) };
  };
  const apiServer = webServer(phoneServer({
    arrived, addressesFor,
    engine, store, botToken: TOKEN, mode: 'live', staticDir: `${ROOT}/miniapp/dist`,
    tell: post, say: async (id, reply) => (post(id, [reply]), true), botName: () => 'AnomaEASYbot', onChanged: () => undefined, payGas: o.helper === false ? undefined : payGas,
  }));
  await new Promise<void>((ok) => apiServer.listen(ports.api, ok));
  const browser = await openBrowser(o.browser);
  /** The bot reads this person's account with the view-only keys that their phone has given it, and has something to say about it. */
  const news = async (id: number, world: World): Promise<Reply[]> => {
    const { payAddress, sealedViewKeys } = store.user(id).account!;
    const { unspent, steps } = await world.records.read({ ...(JSON.parse(sealer.open(sealedViewKeys)) as ViewKeys), payAddress }, now());
    return engine.onBalances(id, Object.fromEntries([...balancesOf(unspent, chain)].map(([symbol, units]) => [symbol, numberOf(units, tokenCalled(chain, symbol)!)])), steps);
  };
  return {
    web: `http://localhost:${ports.web}/`,
    engine, store, sent, lookedUp, gas, botSees, news,
    /** Nobody has ever talked to this bot. For an act that is walked a second time, when no other is on. */
    anew(): void {
      for (const { id } of store.users()) store.remove(id);
      for (const list of [sent, lookedUp, gas.asked]) list.length = 0;
      gas.pays.clear();
      counting = undefined;
    },
    /** From now on the money of this person is part of what the bot finds at AnomaPay's address. */
    countIn: (id: number) => void (counting = id),
    /** The same, and it says it in the chat. */
    async look(id: number, world: World): Promise<string[]> {
      const replies = await news(id, world);
      post(id, replies);
      return replies.map((r) => r.text);
    },
    /** What Telegram adds to the address when it opens the app for this person, now or `ago` seconds ago. Before version 9.0 it kept no keys. */
    signedIn: (id: number, lang: 'en' | 'ko' = 'ko', version = '9.1', token = TOKEN, name = 'T', ago = 0) =>
      inPages ? `#login&${signLogin({ id, first_name: name }, token, Math.floor(Date.now() / 1000) - ago)}` :
      `#tgWebAppData=${encodeURIComponent(signInitData({ id, first_name: name, language_code: lang }, token, Math.floor(Date.now() / 1000) - ago))}&tgWebAppVersion=${version}&tgWebAppPlatform=ios`,
    /** The same where the app opens in the phone's browser instead: what Telegram adds behind the `?` once somebody has agreed to sign in there. */
    loggedIn: (id: number, name = 'T', token = TOKEN, ago = 0) => signLogin({ id, first_name: name, username: `${name.toLowerCase()}_${id}` }, token, Math.floor(Date.now() / 1000) - ago),
    /** The phone app: open `web` in it. */
    async phone(world: World, { telegram = inPages ? 'none' : undefined, ...o }: Look = {}) {
      const page = await browser.window(o, world);
      if (inPages) {
        const go = page.goto.bind(page);
        page.goto = (at: string, ...more: unknown[]) => go(at.replace(/(\?[^#]*)?#login&/, (_, query?: string) => `${query ? `${query}&` : '?'}`), ...more);
      }
      await page.context().addInitScript((w: unknown) => ((window as any).__walk = w), { patience: o.patience, telegram });
      // What the Telegram app puts into every page that it shows.
      if (telegram !== 'none') await page.context().addInitScript({ content: 'window.TelegramWebviewProxy = { postEvent() {} };' });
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
