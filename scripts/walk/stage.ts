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
import { type Hex, decodeFunctionData, encodeFunctionResult, keccak256, maxUint256, parseAbi, stringToHex } from 'viem';
import { type InlineConfig, createServer } from 'vite';
import { Engine, type Reply } from '../../src/bot/engine.js';
import { initSdkNode } from '../../src/bot/sdk-node.js';
import { phoneServer, webServer } from '../../src/bot/server.js';
import { Sealer, Store } from '../../src/bot/store.js';
import { haveOf } from '../../src/bot/under-way.js';
import type { ViewKeys } from '../../src/core/account.js';
import { balancesOf } from '../../src/core/balance.js';
import { NETWORK, SNAPSHOT, chainOf, numberOf, tokenCalled } from '../../src/core/config.js';
import { ADDRESS_NODES, PAST_NODE, RECORD_NODES } from '../../src/core/nodes.js';
import type { Step } from '../../src/core/trail.js';
import { signInitData, signLogin } from '../../test/telegram-signs.js';
import { COUNTED, countedAgo, lying, marksAgo } from './counted.js';
import { IPHONE } from './iphone.js';
import { fromWire, judge, outOfTime } from './judge.js';
import { FEE, Ledger } from './ledger.js';
import { HiddenRecords, type Request, START, recordsIn } from './records.js';
import { slipOf } from './seal.js';
import { TELLS_KEYS, wholeOf } from './secrets.js';
import { engine, inChromium, inWebkit, opened } from './windows.js';

export const ROOT = fileURLToPath(new URL('../..', import.meta.url)).replace(/\/$/, '');
const TOKEN = '123456:made-up-token-for-a-local-walk';
export const chain = chainOf(SNAPSHOT, NETWORK);
const tokenAt = (address: string) => chain.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase())!;
const units = (n: number, decimals: number) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

/** Stand-in prices with their change over a day and over the last hour. Of a coin that hardly anybody trades the source does not name the latter. 1 USDT buys 250,000 PEPE. */
const PRICES: Record<string, [price: number, day: number, hour?: number]> = {
  PEPE: [0.000004, 6.7, 0.8], TSLAB: [421.1, -1.2, 0.3], FLOKI: [0.0000512, 3.1, -0.4], NVDAB: [181.4, 0.8, 0.1], WBNB: [871.2, 1.4, -0.2], $BANANA: [0.0121, 12.4, 2.1], TUT: [0.0187, -7.9],
};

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
export interface World {
  /** How the requests end that AnomaPay is asked about from now on. */
  outcome: 'completed' | 'failed' | 'pending';
  /** Makes the price move: 0.9 means 10% worse. */
  rate: number;
  expiryIn: number;
  /** The true time. The clock of a phone can be a different one (see `clock` in Look). */
  now: () => number;
  /** Why a request has failed, as AnomaPay says it. */
  why: string;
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
  /** What AnomaPay takes for each request (USDT), and on top of that for each hidden record in it. */
  fee: number;
  perRecord: number;
  /** AnomaPay names its fee only for a request that the account has signed. */
  insists: boolean;
  /** What AnomaPay says about its coins and contracts. */
  settings: unknown;
  /** What has become of a price since: 0.8 means that the coin has lost a fifth. */
  moved: Record<string, number>;
  /** Neither the price source nor any chain node answers. */
  down: boolean;
  /** The one node that knows what an address did in the past is asked too much, and says so. */
  forgetful: boolean;
  /** What the price source and the chain nodes are asked with these words in it (small letters) is answered only then. */
  late: Array<[words: string, then: Promise<unknown>]>;
  /** AnomaPay takes what it is handed, but its answer to that never arrives: nothing comes, or the line breaks. */
  cut: false | 'silent' | 'broken';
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
  /** Whom one can look up: small letters. Whoever is not in here has never been seen. */
  known: Record<string, Known>;
  /** `usable`: questions about the fee that AnomaPay could have carried out as they were. */
  asked: { quotes: number; fees: number; durations: number; usable: number };
  quotedAmounts: bigint[];
  /** The refusals that the walk has arranged here: "503 https://…". The browser writes about them a moment later, and that is no error of the page. */
  refused: Set<string>;
  errors: string[];
  /** Every request a phone in it has sent, whoever it went to, and the keys that phone has kept. */
  requests: string[];
  keys: Set<string>;
}
/** `holds` and `past`: what an account in it holds when it is looked at for the first time, and what it did before. */
export function newWorld({ holds = [['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['PEPE', '1000000']], past = [], ...o }: Partial<World> & { holds?: Array<[symbol: string, amount: string]>; past?: Step[] } = {}): World {
  return {
    outcome: 'completed', why: 'slippage too high', rate: 1, expiryIn: 60, now: Date.now, stages: [], blocked: false, unwell: false, unread: false, crowded: false, fee: 0.05, perRecord: 0, insists: false, settings: SNAPSHOT, moved: {}, down: false, forgetful: false, late: [], cut: false, away: false, records: new HiddenRecords(holds, past), submitted: [], written: '0x',
    deposit: { token: 0n, gas: 0n, allowance: 0n }, rawSent: [], crowd: COUNTED, known: {}, asked: { quotes: 0, fees: 0, durations: 0, usable: 0 }, quotedAmounts: [], refused: new Set(), errors: [], requests: [], keys: new Set(), ...o,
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

/** AnomaPay's transaction server and indexer. */
async function anomaPay(world: World, route: any): Promise<unknown> {
  const req = route.request();
  const url = new URL(req.url());
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (world.unread && url.host.startsWith('galileo.')) return refuse(world, route, 'Service Unavailable', 503);
  if (url.pathname === '/walk') return answer(route, await world.records.meet(url.searchParams.get('account')!));
  if (url.host.startsWith('galileo.')) {
    const said = await world.records.says(url.pathname, req.headers()['x-discovery-key'] ?? null, req.method() === 'POST' ? req.postDataJSON() : undefined);
    return said ? answer(route, said) : refuse(world, route, 'Unauthorized', 401);
  }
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
    const fee = world.fee + world.perRecord * recordsIn(transaction);
    return answer(route, { baseFee: units(t.symbol === 'USDT' ? fee : fee / (PRICES[t.symbol]?.[0] ?? 1), t.decimals).toString(), percentageFee: '0' });
  }
  if (url.pathname === '/transactions/bsc' && req.method() === 'POST') {
    if (world.crowded) return refuse(world, route, 'Too Many Requests', 429);
    const body = JSON.parse(req.postData() ?? '{}');
    const request = fromWire(body);
    const wrong = judge(request) === 'passes' ? (outOfTime(request, world.now()) ?? world.records.wrongWith(body, world.submitted.filter((r) => !r.end))) : 'the owner has not signed this';
    if (wrong) return world.errors.push(`AnomaPay would refuse this: ${wrong}`), answer(route, { error: wrong }, 400);
    const id = `req-${world.submitted.length + 1}`;
    world.submitted.push({ id, hash: keccak256(stringToHex(id)), body });
    return world.cut ? (world.cut === 'broken' ? route.abort('connectionreset') : undefined) : answer(route, { requestId: id });
  }
  if (url.pathname.startsWith('/transactions/receipt/')) return answer(route, slipOf(chain.protocolAdapterAddress, world.records.made(url.pathname.split('/').at(-1)!)));
  const request = world.submitted.find((r) => url.pathname === `/transactions/${r.id}`);
  if (request) {
    if (!request.end && world.stages.length) return answer(route, { status: world.stages.shift() });
    if (!request.end && world.outcome === 'completed') goThrough(world);
    if (!request.end && world.outcome === 'failed') request.end = 'failed';
    return answer(route, request.end === 'completed' ? { status: 'completed', transactionHash: request.hash } : request.end === 'failed' ? { status: 'failed', error: world.why } : { status: 'pending' });
  }
  return answer(route, { error: 'no stand-in' }, 404);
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
/** BNB Chain nodes: one deposit address, its one approval transaction, AnomaPay's public counter, and what is known about others. */
async function chainNode(world: World, route: any): Promise<unknown> {
  const req = route.request();
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (world.down) return refuse(world, route, 'down', 503);
  const past = req.url() === PAST_NODE;
  if (past && world.forgetful) return refuse(world, route, 'Too Many Requests', 429);
  const timeOf = (block: number) => Math.floor(world.now() / 1000 - (HEAD - block) * 0.45);
  const known = (address: string): Known | undefined => world.known[address.toLowerCase()];
  const life = (address: string): Ledger => {
    const it = known(address) ?? { holds: [], deeds: [] };
    return lives.get(it) ?? lives.set(it, lifeOf(address.toLowerCase(), it)).get(it)!;
  };
  /** Everybody whose transactions stand in the blocks of this world. */
  const everybody = Object.keys(world.known).map(life);
  /** `symbol` in the smallest unit, BNB like the coins. */
  const held = (address: string, symbol: string, block: number): bigint => {
    const token = tokenCalled(chain, symbol);
    // Everybody's money in AnomaPay lies at one address, that of the phones in this world among it.
    if (token && address.toLowerCase() === chain.forwarderAddress.toLowerCase() && !known(address)) return units(lying(symbol, world.records.sumOf(token), ((HEAD - block) * 0.45) / 3600, world.crowd), token.decimals);
    return token ? life(address).coin(token.address, block) : life(address).bnb(block);
  };
  const one = (r: { id: number; method: string; params: any[] }) => {
    const data: string = r.params?.[0]?.data ?? '';
    const block = typeof r.params?.[1] === 'string' && r.params[1].startsWith('0x') ? Number(r.params[1]) : HEAD;
    const at = r.params?.[0] === 'latest' || typeof r.params?.[0] !== 'string' ? HEAD : Number(r.params[0]);
    const result =
      r.method === 'eth_chainId' ? '0x38'
      : r.method === 'eth_gasPrice' ? '0x2faf080'
      : r.method === 'eth_getCode' ? (known(r.params[0]) && known(r.params[0])!.sent === undefined ? '0x6080' : '0x')
      : r.method === 'eth_getTransactionCount' ? `0x${life(r.params[0]).count(block).toString(16)}`
      : r.method === 'eth_getBalance' ? `0x${(past ? held(r.params[0], 'BNB', block) : world.deposit.gas).toString(16)}`
      : r.method === 'eth_call' && data.startsWith('0x252dba42') ? encodeFunctionResult({
          abi: TOGETHER,
          result: [BigInt(block), decodeFunctionData({ abi: TOGETHER, data: data as Hex }).args[0].map(({ target, callData }): Hex => {
            const whom = `0x${callData.slice(34, 74)}`;
            return callData.startsWith('0x0f28c97d') ? word(BigInt(timeOf(block)))
              : callData.startsWith('0x4d2301cc') ? word(held(whom, 'BNB', block))
              : callData.startsWith('0x70a08231') ? word(held(whom, tokenAt(target).symbol, block))
              // The only other question of a phone to a contract is how many hidden records there are.
              : word(BigInt(countedAgo(((HEAD - block) * 0.45) / 3600, world.crowd)));
          })],
        })
      : r.method === 'eth_call' && data.startsWith('0x70a08231') ? word(world.deposit.token)
      : r.method === 'eth_call' && data.startsWith('0xdd62ed3e') ? word(world.deposit.allowance)
      : r.method === 'eth_estimateGas' ? '0xb3b0'
      : r.method === 'eth_maxPriorityFeePerGas' ? '0x0'
      : r.method === 'eth_blockNumber' ? `0x${HEAD.toString(16)}`
      : r.method === 'eth_getBlockByNumber' ? { number: `0x${at.toString(16)}`, hash: word(16n), parentHash: word(15n), timestamp: `0x${timeOf(at).toString(16)}`, baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: everybody.flatMap((l) => l.sentIn(at)).map((t) => (r.params[1] ? t : t.hash)) }
      : r.method === 'eth_sendRawTransaction' ? (world.rawSent.push(r.params[0]), (world.deposit.allowance = maxUint256), keccak256(r.params[0]))
      : r.method === 'eth_getTransactionByHash' && !world.rawSent.length ? { input: world.written, hash: r.params[0] }
      : r.method === 'eth_getTransactionReceipt'
        ? everybody.map((l) => l.slip(r.params[0])).find((slip) => slip) ?? { transactionHash: r.params[0], status: '0x1', blockNumber: `0x${HEAD.toString(16)}`, blockHash: word(16n), transactionIndex: '0x0', gasUsed: '0xb3b0', cumulativeGasUsed: '0xb3b0', effectiveGasPrice: '0x2faf080', from: `0x${'0'.repeat(40)}`, to: `0x${'0'.repeat(40)}`, contractAddress: null, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0' }
      : undefined;
    return result === undefined ? { jsonrpc: '2.0', id: r.id, error: { code: -32601, message: `no stand-in for ${r.method}` } } : { jsonrpc: '2.0', id: r.id, result };
  };
  const rpc = JSON.parse(req.postData() ?? '{}');
  return answer(route, Array.isArray(rpc) ? rpc.map(one) : one(rpc));
}

/** The made-up pool in which the coin at this address is traded, as a link to its chart names it. */
export const poolOf = (address: string): string => `0x${[...address.slice(2)].reverse().join('')}`;

const prices = (world: World, route: any) =>
  world.down ? refuse(world, route, 'down', 503) : answer(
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
      }
      if (o.clock) await ctx.addInitScript({ content: `{ const off = ${o.clock}, Real = Date; window.Date = class extends Real { constructor(...a) { super(...(a.length ? a : [Real.now() + off])); } static now() { return Real.now() + off; } }; }` });
      // What a walk runs in the page has come through tsx, which marks every function that has a name with this.
      await ctx.addInitScript({ content: 'globalThis.__name ??= (f) => f;' });
      if (o.iphone) await ctx.addInitScript({ content: IPHONE });
      const page = await ctx.newPage();
      opened(page);
      page.setDefaultTimeout(30_000);
      // Only Chromium has such a switch from outside. An iPhone would enlarge the letter that the app measures, see `#letter` in style.css, and whatever goes by it, before anything of the page runs.
      if (o.text && !inChromium) await ctx.addInitScript({ content: `new MutationObserver((_, all) => { if (!document.body) return; all.disconnect(); const s = document.createElement('style'); s.textContent = 'html:root:root { font-size: ${106.25 * o.text}%; } #letter#letter { font-size: ${16 * o.text}px; }'; document.head.append(s); }).observe(document, { childList: true, subtree: true });` });
      else if (o.text) await (await ctx.newCDPSession(page)).send('Page.setFontSizes', { fontSizes: { standard: Math.round(16 * o.text) } });
      if (world) {
        const arranged = (m: any) => world.refused.has(`${/ status of (\d+)/.exec(m.text())?.[1]} ${m.location().url}`);
        page.on('console', (m: any) => m.type() === 'error' && !arranged(m) && world.errors.push(`${m.text().slice(0, 200)}${inChromium ? '' : ` at ${m.location().url}:${m.location().lineNumber}`}`));
        // WebKit lets the program of a page that has been left already begin all the same, and it finds nothing there to draw in.
        const left = (e: unknown) => inWebkit && /null is not an object .*childElementCount/.test(String(e));
        // And Firefox complains of a font that was still coming when somebody left.
        const gone = (e: unknown) => /downloadable font: download failed .*status=2152398850/.test(String(e));
        page.on('pageerror', (e: any) => left(e) || gone(e) || world.errors.push(`pageerror ${String(e).slice(0, 300)}`));
      }
      return page;
    },
  };
}

/** SIGN_IN=browser: wherever an act opens the app from the chat, that happens in the phone's browser and not inside Telegram. The bot is an ordinary bot then. */
export const inPages = process.env.SIGN_IN === 'browser';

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
  const apiServer = webServer(phoneServer({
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
    engine, store, sent, lookedUp, gas, news,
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
