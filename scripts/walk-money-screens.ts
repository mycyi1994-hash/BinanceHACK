// Walks the money screens in a real browser with an account that "holds" 50 USDT and 1,000,000 PEPE:
// a first deposit, buy, sell all, withdraw, a failed transaction, a transaction whose outcome never
// comes, and chat orders approved on the phone.
//   npm run walk:money                  prints one line per check; exits 1 if any fails
//   npm run walk:money -- --shots DIR   also saves pictures of the screens
// Real: the app's own screens and wallet code (served by its dev server), the official toolkit
// building and signing every request, the bot's own server and conversation code, live prices.
// Stand-ins: the balance (records made locally instead of read from AnomaPay's indexer),
// AnomaPay's transaction server (answers in the formats read from the official app's code) and
// the BNB Chain node.
// No real money and no real AnomaPay transaction is involved, so this shows that the screens and
// the wallet fit together, not that AnomaPay accepts the requests.
// Needs Playwright with a Chromium browser on this machine (npm i -D playwright; npx playwright install chromium).
import { randomBytes } from 'node:crypto';
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { keccak256, maxUint256, parseTransaction, type Hex } from 'viem';
import { createServer } from 'vite';
import { Engine } from '../src/bot/engine.js';
import { createMiniAppServer } from '../src/bot/server.js';
import { Sealer, Store } from '../src/bot/store.js';
import { NETWORK, SNAPSHOT, chainOf } from '../src/core/config.js';
import { PracticePrices } from '../src/core/prices.js';
import { signInitData } from '../src/core/telegram-auth.js';

const R = fileURLToPath(new URL('..', import.meta.url)).replace(/\/$/, '');
const shotsAt = process.argv.indexOf('--shots');
const SHOTS = shotsAt > 0 ? process.argv[shotsAt + 1] : undefined;
if (SHOTS) mkdirSync(SHOTS, { recursive: true });
let chromium: any;
try {
  ({ chromium } = createRequire(import.meta.url)('playwright'));
} catch {
  console.error('This walk needs Playwright: npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

const API_PORT = 8798;
const WEB_PORT = 5199;
const chain = chainOf(SNAPSHOT, NETWORK);
const tokenAt = (address: string) => chain.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase())!;
const units = (n: number, decimals: number) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

// ---------- the page: the real app, with only "what the account holds" replaced ----------
const HARNESS = `
import { TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { Wallet } from '${R}/miniapp/src/wallet.ts';
import { toChainConfig } from '${R}/src/core/account.ts';
import { balancesOf } from '${R}/src/core/balance.ts';
import { toUnits } from '${R}/src/core/config.ts';
const made = new Map();
Wallet.prototype.balances = async function () {
  const chain = await this.chain();
  if (window.__patience) this.patience = window.__patience;
  if (!made.has(this.payAddress)) {
    const cfg = toChainConfig(chain);
    const tb = await TransferBuilder.init(chain.transferLogicVerifyingKey);
    const one = ([symbol, amount]) => {
      const token = chain.tokens.find((t) => t.symbol === symbol);
      const r = tb.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(this.keyring), token: token.address });
      return { ...r.encode(), chainId: chain.chainId, network: chain.chain, erc20TokenAddress: token.address, forwarder: cfg.forwarderAddress };
    };
    made.set(this.payAddress, [['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['USDT', '10'], ['PEPE', '1000000']].map(one));
  }
  const { usable, settling } = this.usable(made.get(this.payAddress));
  return { bySymbol: balancesOf(usable, chain), unspent: usable, synced: true, settling };
};
await import('${R}/miniapp/src/main.ts');
`;
const vite = await createServer({
  configFile: `${R}/miniapp/vite.config.ts`,
  logLevel: 'error',
  server: { port: WEB_PORT, strictPort: true, proxy: { '/api': `http://localhost:${API_PORT}` } },
  plugins: [
    {
      name: 'walk-harness',
      resolveId: (id: string) => (id === '/walk-harness.js' ? '\0walk-harness.js' : undefined),
      load: (id: string) => (id === '\0walk-harness.js' ? HARNESS : undefined),
      configureServer(server: any) {
        server.middlewares.use(async (req: any, res: any, next: any) => {
          if (!req.url?.startsWith('/walk.html')) return next();
          const html = readFileSync(`${R}/miniapp/index.html`, 'utf8').replace('./src/main.ts', '/walk-harness.js');
          res.setHeader('content-type', 'text/html; charset=utf-8');
          res.end(await server.transformIndexHtml(req.url, html));
        });
      },
    },
  ],
});
await vite.listen();

// ---------- the bot's own server and conversation, with a made-up token ----------
const TOKEN = '123456:made-up-token-for-a-local-walk';
const USER = { id: 4242, first_name: 'T' };
const store = new Store();
const sent: string[] = [];
const engine = new Engine({ store, sealer: new Sealer(randomBytes(32).toString('base64')), chain, prices: new PracticePrices(), mode: 'live', miniAppUrl: `http://localhost:${WEB_PORT}` });
const apiServer = createMiniAppServer({ engine, store, botToken: TOKEN, mode: 'live', staticDir: `${R}/miniapp/dist`, send: async (_id: number, replies: { text: string }[]) => void replies.forEach((r) => sent.push(r.text)), onChanged: () => undefined, onGasAsked: async () => false });
await new Promise<void>((ok) => apiServer.listen(API_PORT, ok));

// ---------- stand-in for AnomaPay's servers ----------
const world = {
  outcome: 'completed' as 'completed' | 'failed' | 'pending',
  rate: 1,
  expiryIn: 60,
  submitted: [] as any[],
  quotes: 0,
  statusAsked: 0,
  /** Stages AnomaPay reports before the outcome, used up one per question. */
  stages: [] as string[],
  feeAsked: 0,
  durationAsked: 0,
  /** What the stand-in chain node says about the deposit address, and the signed transactions it was handed. */
  deposit: { token: 0n, gas: 0n, allowance: 0n },
  rawSent: [] as Hex[],
};
const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*' };
const answer = (route: any, data: unknown, status = 200) => route.fulfill({ status, contentType: 'application/json', headers: cors, body: JSON.stringify(data) });
async function standIn(route: any) {
  const req = route.request();
  const url = new URL(req.url());
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  if (url.host === 'galileo.v2.prod.heliax.app') return answer(route, url.pathname === '/tags' ? { resources: [] } : url.pathname === '/sync-status' ? [{ chain_id: 56, synced: true, delay: 0 }] : { status: 'ok' });
  if (url.pathname === '/configuration/all') return answer(route, SNAPSHOT);
  if (url.pathname === '/swap/bsc/quote') {
    world.quotes++;
    const sell = tokenAt(url.searchParams.get('sell_token')!);
    const buy = tokenAt(url.searchParams.get('buy_token')!);
    const amount = Number(BigInt(url.searchParams.get('sell_amount')!)) / 10 ** sell.decimals;
    // 1 USDT = 250,000 PEPE, times a factor the walk can change to make the price move.
    const got = (sell.symbol === 'USDT' ? amount * 250_000 : amount / 250_000) * world.rate;
    const buyAmount = units(got, buy.decimals);
    return answer(route, { quotes: [{ provider: 'bebop', buyAmount: buyAmount.toString(), minBuyAmount: ((buyAmount * 99n) / 100n).toString(), expiry: Math.floor(Date.now() / 1000) + world.expiryIn, approvalTarget: '0x3333333333333333333333333333333333333333', tx: { to: '0x4444444444444444444444444444444444444444', data: '0x123456', value: '0' } }] });
  }
  if (url.pathname === '/transactions/bsc/estimate-duration') return world.durationAsked++, answer(route, { estimatedTotalSeconds: 45 });
  if (url.pathname === '/transactions/bsc/estimate-fee') {
    world.feeAsked++;
    const t = tokenAt(JSON.parse(req.postData() ?? '{}').feeToken);
    return answer(route, { baseFee: units(t.symbol === 'USDT' ? 0.05 : 12_500, t.decimals).toString(), percentageFee: '0' });
  }
  if (url.pathname === '/transactions/bsc' && req.method() === 'POST') return world.submitted.push(JSON.parse(req.postData() ?? '{}')), answer(route, { requestId: 'req-1' });
  if (url.pathname.startsWith('/transactions/receipt/')) return answer(route, { status: 'success' });
  if (url.pathname === '/transactions/req-1' && world.stages.length) return world.statusAsked++, answer(route, { status: world.stages.shift() });
  if (url.pathname === '/transactions/req-1') return world.statusAsked++, answer(route, world.outcome === 'completed' ? { status: 'completed', transactionHash: `0x${'ab'.repeat(32)}` } : world.outcome === 'failed' ? { status: 'failed', error: 'slippage too high' } : { status: 'pending' });
  return answer(route, { error: 'no stand-in' }, 404);
}

/** A BNB Chain node that knows one deposit address and accepts its one approval transaction. */
const word = (n: bigint) => `0x${n.toString(16).padStart(64, '0')}`;
async function chainNode(route: any) {
  const req = route.request();
  if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
  const one = (r: { id: number; method: string; params: any[] }) => {
    const data: string = r.params?.[0]?.data ?? '';
    const result =
      r.method === 'eth_chainId' ? '0x38'
      : r.method === 'eth_gasPrice' ? '0x2faf080'
      : r.method === 'eth_getBalance' ? `0x${world.deposit.gas.toString(16)}`
      : r.method === 'eth_call' && data.startsWith('0x70a08231') ? word(world.deposit.token)
      : r.method === 'eth_call' && data.startsWith('0xdd62ed3e') ? word(world.deposit.allowance)
      : r.method === 'eth_getTransactionCount' ? '0x0'
      : r.method === 'eth_estimateGas' ? '0xb3b0'
      : r.method === 'eth_maxPriorityFeePerGas' ? '0x0'
      : r.method === 'eth_blockNumber' ? '0x10'
      : r.method === 'eth_getBlockByNumber' ? { number: '0x10', hash: word(16n), parentHash: word(15n), timestamp: '0x6770a000', baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: [] }
      : r.method === 'eth_sendRawTransaction' ? (world.rawSent.push(r.params[0]), (world.deposit.allowance = maxUint256), keccak256(r.params[0]))
      : r.method === 'eth_getTransactionReceipt' && world.rawSent.length
        ? { transactionHash: r.params[0], status: '0x1', blockNumber: '0x10', blockHash: word(16n), transactionIndex: '0x0', gasUsed: '0xb3b0', cumulativeGasUsed: '0xb3b0', effectiveGasPrice: '0x2faf080', from: `0x${'0'.repeat(40)}`, to: null, contractAddress: null, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0' }
      : undefined;
    return result === undefined ? { jsonrpc: '2.0', id: r.id, error: { code: -32601, message: `no stand-in for ${r.method}` } } : { jsonrpc: '2.0', id: r.id, result };
  };
  const rpc = JSON.parse(req.postData() ?? '{}');
  return answer(route, Array.isArray(rpc) ? rpc.map(one) : one(rpc));
}

const browser = await chromium.launch();
const errors: string[] = [];
async function phone(patience?: { total: number; pause: number }) {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale: 'ko-KR' });
  await ctx.route('https://pay.v2.prod.heliax.app/**', standIn);
  await ctx.route('https://galileo.v2.prod.heliax.app/**', standIn);
  for (const node of ['bsc-rpc.publicnode.com', 'bsc-dataseed.bnbchain.org', 'bsc-dataseed1.binance.org']) await ctx.route(`https://${node}/**`, chainNode);
  if (patience) await ctx.addInitScript((p: unknown) => ((window as any).__patience = p), patience);
  const page = await ctx.newPage();
  page.on('console', (m: any) => m.type() === 'error' && errors.push(m.text().slice(0, 200)));
  page.on('pageerror', (e: any) => errors.push(`pageerror ${String(e).slice(0, 300)}`));
  return page;
}
const web = `http://localhost:${WEB_PORT}/walk.html`;
const text = async (p: any, sel = '#app') => (await p.locator(sel).innerText()).replace(/\s+/g, ' ').trim();
const shot = async (p: any, name: string) => void (SHOTS && (await p.screenshot({ path: `${SHOTS}/${name}.png` })));
const created = (b: any) => b.resources.filter((r: any) => r.created).length;
const consumed = (b: any) => b.resources.filter((r: any) => r.consumed).length;
let failed = 0;
const check = (label: string, ok: boolean, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${label}${detail ? `: ${detail.slice(0, 200)}` : ''}`);
};

// ===== A. Stand-alone (no bot): home, buy, sell all, withdraw =====
const a = await phone();
await a.goto(web);
await a.getByRole('button', { name: '계좌 만들기' }).click({ timeout: 60000 });
await a.getByText('계좌가 만들어졌습니다').waitFor({ timeout: 30000 });
await a.goto(web);
await a.locator('#balances .row.total').waitFor({ timeout: 30000 });
const home1 = await text(a, '#balances');
check('home shows the holdings, with the coin valued at the live price', /USDT 50/.test(home1) && /PEPE 1,000,000 ≈ \d/.test(home1) && !/제외/.test(home1), home1);
await shot(a, 'f1-home');

await a.getByRole('button', { name: '사고팔기' }).click();
await a.locator('#token').selectOption('PEPE');
await a.locator('#amount').fill('3');
await a.locator('#price').click();
await a.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
const q1 = await text(a, '#quote');
check('buy: price card', /내는 것 3 USDT/.test(q1) && /받는 것 742,500 PEPE/.test(q1) && /수수료 0\.05 USDT/.test(q1), q1);
await shot(a, 'f2-price');
// Changing the amount throws the price away: approve must hide until a new price is fetched.
await a.locator('#amount').fill('4');
check('changing the amount hides approve', !(await a.locator('#approve').isVisible()));
await a.locator('#price').click();
await a.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
const before1 = await text(a, '#status');
check('buy: the wait is announced honestly before approving (about a minute, not 13 seconds)', /보통 1분쯤/.test(before1) && !/13초/.test(await text(a)), before1);
// AnomaPay goes through its stages slowly: the screen must name the stage and count the seconds.
world.stages = ['pending', 'pending', 'validating', 'validating', ...Array(8).fill('proofGeneration'), 'broadcast', 'broadcast'];
const feeBefore = world.feeAsked;
await a.locator('#approve').click();
const proving = a.locator('#status', { hasText: /증명을 만드는 중 \(가장 오래 걸리는 단계\)… \d+초 지남 · 보통 45초쯤/ });
const sawProving = await proving.waitFor({ timeout: 20000 }).then(() => true, () => false);
const during = await text(a, '#status').catch(() => '');
check('buy: while waiting, the screen names the stage, counts the seconds and shows AnomaPay\'s own estimate', sawProving && world.durationAsked === 1, during);
await shot(a, 'f7-waiting');
await a.getByRole('heading', { name: '끝났습니다' }).waitFor({ timeout: 30000 });
check('buy: the fee shown with the price is reused, so one fee question before sending instead of two', world.feeAsked - feeBefore === 1, `fee questions after pressing approve: ${world.feeAsked - feeBefore}`);
const done1 = await text(a);
check('buy: done screen', /4 USDT를 내고 990,000 PEPE를 받았습니다/.test(done1), done1.slice(0, 120));
check('buy: one request sent, built from real records', world.submitted.length === 1 && consumed(world.submitted[0]) >= 1 && created(world.submitted[0]) >= 3, `consumed ${consumed(world.submitted[0])}, created ${created(world.submitted[0])}`);
await shot(a, 'f3-done');
await a.getByRole('button', { name: '처음 화면으로' }).click();
await a.locator('#balances .row').first().waitFor({ timeout: 30000 });
const home2 = await text(a, '#balances');
check('home after the buy: the spent piece is set aside and the screen says so', /반영되는 중/.test(home2) && !/USDT 50/.test(home2), home2);

// A price that has nearly run out: approve fetches a new one by itself. Same price -> goes through.
world.expiryIn = 5;
await a.getByRole('button', { name: '사고팔기' }).click();
await a.locator('#token').selectOption('PEPE');
await a.locator('#amount').fill('2');
await a.locator('#price').click();
await a.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
let asked = world.quotes;
await a.locator('#approve').click();
await a.getByRole('heading', { name: '끝났습니다' }).waitFor({ timeout: 30000 });
check('a price about to run out is fetched again before signing', world.quotes > asked && world.submitted.length === 2, `quotes asked again: ${world.quotes - asked}`);
// Worse price on the second look -> stop and show it.
await a.getByRole('button', { name: '계속 거래하기' }).click();
await a.locator('#token').selectOption('PEPE');
await a.locator('#amount').fill('2');
await a.locator('#price').click();
await a.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
world.rate = 0.9;
await a.locator('#approve').click();
await a.locator('#status.error').waitFor({ timeout: 30000 });
check('a price that got worse is shown again instead of signed', /그사이 가격이 바뀌었습니다/.test(await text(a, '#status')) && world.submitted.length === 2 && /받는 것 445,500 PEPE/.test(await text(a, '#quote')), await text(a, '#quote'));
Object.assign(world, { rate: 1, expiryIn: 60 });

// Sell everything.
await a.locator('#tsell').click();
await a.locator('#token').waitFor({ timeout: 30000 });
await a.locator('#all').click();
await a.locator('#price').click();
await a.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
const q2 = await text(a, '#quote');
check('sell all: leaves room for the fee', /내는 것 986,250 PEPE/.test(q2) && /수수료 12,500 PEPE/.test(q2), q2);
await a.locator('#approve').click();
await a.getByRole('heading', { name: '끝났습니다' }).waitFor({ timeout: 30000 });
check('sell all: sent', world.submitted.length === 3);

// A failed transaction: said plainly, the button comes back.
world.outcome = 'failed';
const b = await phone();
await b.goto(web);
await b.getByRole('button', { name: '계좌 만들기' }).click({ timeout: 60000 });
await b.getByText('계좌가 만들어졌습니다').waitFor({ timeout: 30000 });
await b.goto(`${web}?screen=trade`);
await b.locator('#token').selectOption('PEPE');
await b.locator('#amount').fill('3');
await b.locator('#price').click();
await b.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
await b.locator('#approve').click();
await b.locator('#status.error').waitFor({ timeout: 30000 });
check('failed transaction: reason shown, can try again', /slippage too high/.test(await text(b, '#status')) && !(await b.locator('#approve').isDisabled()), await text(b, '#status'));
world.outcome = 'completed';

// Withdraw: wrong address, own address, two presses, done.
await b.goto(`${web}?screen=withdraw`);
await b.locator('#token').waitFor({ timeout: 30000 });
await b.locator('#token').selectOption('USDT');
await b.locator('#amount').fill('1,5');
await b.locator('#to').fill('0x1111111111111111111111111111111111111111');
check('withdraw: says a wallet address is public', /체인에 공개됩니다/.test(await text(b, '#kind')));
await b.locator('#send').click();
await b.locator('#status.error').waitFor({ timeout: 30000 });
check('withdraw: "1,5" is refused, not read as 1.5 or 15', /수량을 숫자로/.test(await text(b, '#status')), await text(b, '#status'));
await b.locator('#amount').fill('20');
const before = world.submitted.length;
await b.locator('#send').click();
await b.locator('#status.good').waitFor({ timeout: 30000 });
const confirm = await text(b, '#status');
check('withdraw: first press only shows what will go where', world.submitted.length === before && /20 USDT → 0x1111111111111111111111111111111111111111/.test(confirm) && (await text(b, '#send')) === '맞습니다, 보내기', confirm);
await shot(b, 'f4-withdraw-confirm');
await b.locator('#amount').fill('21');
check('withdraw: changing the amount asks again', (await text(b, '#send')) === '보내기');
await b.locator('#send').click();
await b.locator('#status.good').waitFor({ timeout: 30000 });
await b.locator('#send').click();
await b.getByRole('heading', { name: '끝났습니다' }).waitFor({ timeout: 30000 });
check('withdraw: second press sends', world.submitted.length === before + 1 && /21 USDT를 보냈습니다 \(수수료 0\.05 USDT\)/.test(await text(b)), (await text(b)).slice(0, 90));
await b.goto(web);
await b.locator('#copyaddr').waitFor();
await b.context().grantPermissions(['clipboard-read', 'clipboard-write']);
const own = await b.evaluate(async () => { document.getElementById('copyaddr')!.click(); await new Promise((r) => setTimeout(r, 300)); return navigator.clipboard.readText(); });
await b.goto(`${web}?screen=withdraw`);
await b.locator('#token').waitFor({ timeout: 30000 });
await b.locator('#amount').fill('1');
await b.locator('#to').fill(own);
check('withdraw: an AnomaPay address is said to stay hidden', /보이지 않습니다/.test(await text(b, '#kind')));
await b.locator('#send').click();
await b.locator('#status.good').waitFor({ timeout: 30000 });
await b.locator('#send').click();
await b.locator('#status.error').waitFor({ timeout: 30000 });
check('withdraw: own account address refused', /자기 계좌 주소/.test(await text(b, '#status')));

// A first deposit: 3 USDT arrived at the ordinary deposit address, which has never sent a transaction.
const d = await phone();
await d.goto(web);
await d.getByRole('button', { name: '계좌 만들기' }).click({ timeout: 60000 });
await d.getByText('계좌가 만들어졌습니다').waitFor({ timeout: 30000 });
world.deposit = { token: 3n * 10n ** 18n, gas: 0n, allowance: 0n };
await d.goto(`${web}?screen=deposit`);
await d.locator('#waiting .row').first().waitFor({ timeout: 30000 });
await d.waitForFunction(() => document.querySelector('#status')!.textContent!.length > 0, null, { timeout: 30000 });
check('deposit: without gas it asks for a little BNB and moves nothing', /BNB가 아주 조금/.test(await text(d, '#status')) && (await d.locator('#move').isDisabled()), `${await text(d, '#waiting')} | ${await text(d, '#status')}`);
await shot(d, 'f7-deposit-needs-gas');
world.deposit.gas = 10n ** 15n;
await d.locator('#recheck').click();
await d.locator('#move:not([disabled])').waitFor({ timeout: 30000 });
const sentBefore = world.submitted.length;
await d.locator('#move').click();
await d.getByRole('heading', { name: '끝났습니다' }).waitFor({ timeout: 60000 });
const approval = world.rawSent[0] ? parseTransaction(world.rawSent[0]) : undefined;
const usdt = chain.tokens.find((x) => x.symbol === 'USDT')!;
check('deposit: one approval transaction to the USDT contract, then one deposit request', world.rawSent.length === 1 && approval?.to?.toLowerCase() === usdt.address.toLowerCase() && approval.chainId === 56 && world.submitted.length === sentBefore + 1, `approval to ${approval?.to}, chain ${approval?.chainId}`);
check('deposit: done screen', /3 USDT가 남들이 못 보는 계좌에 들어갔습니다/.test(await text(d)), (await text(d)).slice(60, 160));
// A later deposit needs no approval any more.
world.deposit.token = 5n * 10n ** 18n;
await d.goto(`${web}?screen=deposit`);
await d.locator('#move:not([disabled])').waitFor({ timeout: 30000 });
await d.locator('#move').click();
await d.getByRole('heading', { name: '끝났습니다' }).waitFor({ timeout: 60000 });
check('deposit: a later one sends no second approval', world.rawSent.length === 1 && world.submitted.length === sentBefore + 2);
world.deposit = { token: 0n, gas: 0n, allowance: 0n };

// AnomaPay accepts and then never says how it ended.
world.outcome = 'pending';
const c = await phone({ total: 2500, pause: 300 });
await c.goto(web);
await c.getByRole('button', { name: '계좌 만들기' }).click({ timeout: 60000 });
await c.getByText('계좌가 만들어졌습니다').waitFor({ timeout: 30000 });
await c.goto(`${web}?screen=trade`);
await c.locator('#token').selectOption('PEPE');
await c.locator('#amount').fill('25');
await c.locator('#price').click();
await c.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
const n = world.submitted.length;
await c.locator('#approve').click();
await c.getByRole('heading', { name: '결과 확인 중' }).waitFor({ timeout: 30000 });
check('unknown outcome: its own screen, nothing to press again', /다시 하지 마세요/.test(await text(c)) && world.submitted.length === n + 1 && (await c.locator('#approve').count()) === 0, (await text(c)).slice(0, 110));
await shot(c, 'f5-unknown');
await c.getByRole('button', { name: '처음 화면으로' }).click();
await c.locator('#balances .row').first().waitFor({ timeout: 30000 });
const home3 = await text(c, '#balances');
check('unknown outcome: the money in that request is set aside', /USDT 20 /.test(home3) && /반영되는 중/.test(home3), home3);
world.outcome = 'completed';

// ===== B. Inside Telegram: a chat order approved on the phone =====
const hash = `#tgWebAppData=${encodeURIComponent(signInitData(USER, TOKEN))}&tgWebAppVersion=8.0&tgWebAppPlatform=ios`;
const t = await phone({ total: 2500, pause: 300 });
await t.goto(`${web}?screen=create${hash}`);
await t.getByRole('button', { name: '계좌 만들기' }).click({ timeout: 60000 });
await t.getByText('계좌가 만들어졌습니다').waitFor({ timeout: 30000 });
check('telegram: the account reached the bot server', Boolean(store.user(USER.id).account?.payAddress));
await engine.onBalances(USER.id, { USDT: 50, PEPE: 1_000_000 });
const order = async (said: string) => {
  const card = (await engine.onText(USER.id, said)).pop()!;
  const link = card.buttons?.flat().find((x: any) => x.webApp)?.webApp as string;
  return { card: card.text.replace(/\n+/g, ' '), id: new URL(link).searchParams.get('order')!, open: `${web}?order=${new URL(link).searchParams.get('order')}${hash}` };
};
sent.length = 0;
const o1 = await order('페페 3달러어치 사');
await t.goto(o1.open);
await t.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
check('order screen: AnomaPay\'s own numbers', /내는 것 3 USDT/.test(await text(t, '#quote')) && /받는 것 742,500 PEPE/.test(await text(t, '#quote')), await text(t, '#quote'));
await shot(t, 'f6-order');
world.stages = ['pending', 'validating', 'proofGeneration', 'proofGeneration', 'broadcast'];
await t.locator('#approve').click();
const notice = await t.locator('#sent:not([hidden])').waitFor({ timeout: 20000 }).then(() => true, () => false);
for (let i = 0; i < 30 && sent.length === 0; i++) await new Promise((ok) => setTimeout(ok, 100));
check('order: as soon as AnomaPay takes it, the screen says it may be closed and the chat is told it was sent', notice && store.order(o1.id)?.status !== 'pending' && /AnomaPay로 보냈습니다/.test(sent[0] ?? '') && /닫아도 됩니다/.test(sent[0] ?? ''), `${await text(t, '#sent').catch(() => '')} | chat: ${(sent[0] ?? '').replace(/\n+/g, ' ').slice(0, 80)}`);
await shot(t, 'f8-order-sent');
await t.locator('#status.good').waitFor({ timeout: 30000 });
check('order approved: the chat is told, with a public record link, and the order is closed', store.order(o1.id)?.status === 'filled' && sent.length === 2 && /샀습니다/.test(sent[1]) && /bscscan\.com\/tx\/0x(ab){32}/.test(sent[1]), sent.join(' | ').replace(/\n+/g, ' ').slice(0, 220));
check('the bot\'s balance did not move on the phone\'s word', store.user(USER.id).cash === 50);
check('the buy counts once against today\'s limit', store.user(USER.id).spent.amount === 3, `spent today: ${store.user(USER.id).spent.amount}`);

// The person closes the phone screen right after AnomaPay took the order. The trade still
// finishes on AnomaPay's side, and the bot reports it from what the chain shows.
sent.length = 0;
world.stages = Array(200).fill('proofGeneration');
const oc = await order('페페 2달러어치 사');
await t.goto(oc.open);
await t.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
await t.locator('#approve').click();
await t.locator('#sent:not([hidden])').waitFor({ timeout: 20000 });
for (let i = 0; i < 30 && store.order(oc.id)?.status !== 'sent'; i++) await new Promise((ok) => setTimeout(ok, 100));
await t.goto('about:blank');
world.stages = [];
check('closed screen: the order is on its way, nothing is called done or failed yet', store.order(oc.id)?.status === 'sent' && sent.length === 1 && !/샀습니다|실패/.test(sent.join(' ')), `order ${store.order(oc.id)?.status}, chat messages ${sent.length}`);
// What the watcher does with its see-only keys: read the account and hand the balances to the engine.
const expectedC = Number(store.order(oc.id)!.expected);
for (const r of await engine.onBalances(USER.id, { USDT: 47.95, PEPE: 1_000_000 + expectedC * 0.98 })) sent.push(r.text);
check('closed screen: the bot itself reports the fill once the chain shows it', store.order(oc.id)?.status === 'filled' && /샀습니다/.test(sent.at(-1) ?? '') && /체인에서 확인했습니다/.test(sent.at(-1) ?? ''), (sent.at(-1) ?? '').replace(/\n+/g, ' ').slice(0, 140));
await engine.onBalances(USER.id, { USDT: 50, PEPE: 1_000_000 });

// The chat's picture is out of date: it thinks there are 3,000,000 PEPE, the account has 1,000,000.
store.update(USER.id, (u: any) => (u.positions = [{ symbol: 'PEPE', amount: 3_000_000, cost: 12, alerted: false }]));
const o2 = await order('페페 절반 팔아');
await t.goto(o2.open);
await t.locator('#status.error').waitFor({ timeout: 30000 });
check('a sell larger than the account holds is refused, not turned into "everything"', /보다 적습니다/.test(await text(t, '#status')) && (await t.locator('#approve').isDisabled()), await text(t, '#status'));
store.update(USER.id, (u: any) => (u.positions = [{ symbol: 'PEPE', amount: 1_000_000, cost: 4, alerted: false }]));

// Unknown outcome on a chat order.
world.outcome = 'pending';
sent.length = 0;
const o3 = await order('페페 5달러어치 사');
await t.goto(o3.open);
await t.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
await t.locator('#approve').click();
await t.getByRole('heading', { name: '결과 확인 중' }).waitFor({ timeout: 30000 });
await new Promise((ok) => setTimeout(ok, 500));
check('unknown outcome on a chat order: chat says not to order again, order is "unknown", not "failed"', store.order(o3.id)?.status === 'unknown' && /다시 주문하지 마세요/.test(sent.join(' ')) && !/실패/.test(sent.join(' ')), sent.join(' ').replace(/\n+/g, ' ').slice(0, 120));
world.outcome = 'completed';

// An order cancelled in the chat while the phone screen was open.
const o4 = await order('페페 2달러어치 사');
await t.goto(o4.open);
await t.locator('#approve:not([disabled])').waitFor({ timeout: 30000 });
await engine.onButton(USER.id, `no:${o4.id}`);
const m = world.submitted.length;
await t.locator('#approve').click();
await t.locator('#status.error').waitFor({ timeout: 30000 });
check('an order cancelled in chat cannot be approved from an open screen', world.submitted.length === m && /취소되었거나/.test(await text(t, '#status')));

console.log(`\n${failed ? `${failed} check(s) FAILED` : 'all checks passed'} | requests handed to the stand-in for signing: ${world.submitted.length} | browser errors: ${errors.length ? errors.join(' ; ') : 'none'}`);
await browser.close();
apiServer.close();
await vite.close();
process.exit(failed || errors.length ? 1 : 0);
