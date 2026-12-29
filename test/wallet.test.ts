// The phone-side wallet, run against a stand-in for AnomaPay's servers and a stand-in chain node.
// The stand-ins answer in the formats read from the official app's code, so this checks that the
// wallet's steps fit together (amounts, fees, "all", error messages). It cannot show that the
// real servers accept the requests: that needs a real-money run from an allowed region.
import { type AppResource, InsufficientResourcesError, TransferBuilder, getCreatedResources, getOwnedCreatedResources, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { NullifierKey, Resource, ResourceWithLabel } from '@anomaorg/arm-bindings';
import { type Hex, decodeFunctionData, encodeFunctionResult, erc20Abi, hexToBytes, keccak256, maxUint256, multicall3Abi, parseTransaction, recoverTransactionAddress } from 'viem';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { checkClock, now } from '../miniapp/src/clock.js';
import { type OrderView, executeTrade, prepareOrder, prepareTrade, renew } from '../miniapp/src/live.js';
import { diagnostics, log, loggedFetch } from '../miniapp/src/log.js';
import type { Balances, Signed } from '../miniapp/src/purse.js';
import { Trouble, contractsIn, explain, raw } from '../miniapp/src/trouble.js';
import { Wallet } from '../miniapp/src/wallet.js';
import { type Judgement, fromWire, judge, outOfTime } from '../scripts/walk/judge.js';
import { sealed, slipOf } from '../scripts/walk/seal.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, newSeed, proofOf, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { NOT_KNOWN, ApiError, PendingError } from '../src/core/anomapay.js';
import { recordId } from '../src/core/balance.js';
import { PERMIT2 } from '../src/core/chain.js';
import { shelfOf } from '../src/core/coins.js';
import { type TokenInfo, SNAPSHOT, cashToken, chainOf, findToken, numberOf, toUnits } from '../src/core/config.js';
import { plain } from '../src/core/format.js';
import { FeeRose } from '../src/core/request.js';
import { quoteIsFresh } from '../src/core/swap.js';

const chain = chainOf(SNAPSHOT);
const usdt = cashToken(chain);
const pepe = findToken(chain, 'PEPE')!;
const realFetch = globalThis.fetch;
/** The true time. A test may set the clock of the phone, which is what everything else here goes by. */
const truth = () => performance.timeOrigin + performance.now();

const world = {
  submitted: [] as any[],
  feeAsked: 0,
  /** Whether AnomaPay could have carried out what it was only asked about, question by question. */
  questions: [] as Judgement[],
  /** AnomaPay names a fee only for a request that the account has signed. */
  insists: false,
  /** A request is looked at for how long it is good. */
  strict: true,
  /** Answers to questions about the fee, used up one by one before it is named: a status, or a broken line. */
  feeTrouble: [] as Array<number | 'broken'>,
  quoteAsked: [] as URLSearchParams[],
  fee: toUnits('0.05', 18),
  /** What AnomaPay takes on top for every record of a request. */
  feePerRecord: 0n,
  /** Fees asked one after another, used up before `fee`. */
  feeScript: [] as bigint[],
  quoteError: false,
  /** What happens when a request is handed over: taken, taken without a number to ask for, a refusal with this status, or a broken line. */
  submit: 'taken' as 'taken' | 'mute' | 'broken' | number,
  outcome: { status: 'completed', transactionHash: '0xfeed' } as Record<string, string>,
  settingsStatus: 200,
  /** What AnomaPay says about its coins and contracts. */
  settings: SNAPSHOT as unknown,
  settingsAsked: 0,
  /** They come only once this has come. */
  settingsHeld: undefined as Promise<void> | undefined,
  deposit: { token: 0n, gas: 0n, allowance: 0n },
  /** What is different at one address, and how many transactions it has sent. */
  places: {} as Record<string, { token?: bigint; gas?: bigint; allowance?: bigint; sent?: number }>,
  /** Which addresses the chain node was asked about. */
  askedAbout: [] as string[],
  /** Answers to "how did the transaction end", used up one by one before `outcome`: a number is an HTTP error. */
  statusScript: [] as Array<number | Record<string, string>>,
  statusAsked: 0,
  /** The indexer: keys it was handed, and the key each read came with. */
  keysAdded: [] as Array<{ public_key: string; secret_key: string }>,
  readWith: [] as string[],
  /** The records it lists, still encrypted, and which of them it says are used up. */
  listed: [] as unknown[],
  used: [] as Array<{ tag: string; transaction_hash: string; timestamp: number }>,
  /** The chain node: signed transactions it received; AnomaPay's node: how often it was asked for a receipt, and those it has, by the name of their transaction. */
  rawSent: [] as Hex[],
  receiptAsked: 0,
  receipts: {} as Record<string, object>,
  /** AnomaPay's own estimate of how long a request will take; 0 means it gives none. And how long it takes to say so (milliseconds). */
  duration: 45,
  durationTakes: 0,
  durationAsked: 0,
  /** Time that a test lets go by without waiting for it (milliseconds), and how much of it each question about the fee takes. */
  passed: 0,
  feeTakes: 0,
  /** So long (milliseconds, real ones) the page's own server takes to say what time it is. */
  timeTakes: 0,
};
const fresh = () => ({
  settings: SNAPSHOT as unknown, settingsHeld: undefined, submitted: [], feeAsked: 0, questions: [], insists: false, strict: true, feeTrouble: [], quoteAsked: [], fee: toUnits('0.05', 18), feePerRecord: 0n, feeScript: [], quoteError: false, submit: 'taken' as const, settingsStatus: 200, settingsAsked: 0,
  outcome: { status: 'completed', transactionHash: '0xfeed' }, deposit: { token: 0n, gas: 0n, allowance: 0n }, places: {}, askedAbout: [],
  statusScript: [], statusAsked: 0, keysAdded: [], readWith: [], listed: [], used: [], rawSent: [], receiptAsked: 0, receipts: {}, duration: 45, durationTakes: 0, durationAsked: 0, passed: 0, feeTakes: 0, timeTakes: 0,
});

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
const word = (n: bigint) => `0x${n.toString(16).padStart(64, '0')}`;

async function standIn(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  // The server that the app itself came from, asked for the time.
  if (init?.method === 'HEAD' && /^\/app\/\?time=/.test(String(input))) {
    if (world.timeTakes) await new Promise((ok) => setTimeout(ok, world.timeTakes));
    return new Response(null, { headers: { date: new Date(truth()).toUTCString() } });
  }
  const request = input instanceof Request ? input : undefined;
  const url = new URL(request ? request.url : String(input));
  const method = request?.method ?? init?.method ?? 'GET';
  const body = request ? await request.text() : typeof init?.body === 'string' ? init.body : '';

  if (url.host === 'pay.v2.prod.heliax.app') {
    if (url.pathname === '/configuration/all') return ++world.settingsAsked, await world.settingsHeld, world.settingsStatus === 200 ? json(world.settings) : json({ message: 'service not available in your region' }, world.settingsStatus);
    if (url.pathname === '/swap/bsc/quote') {
      world.quoteAsked.push(url.searchParams);
      if (world.quoteError) return json({ quotes: [{ provider: 'bebop', buyAmount: '0', minBuyAmount: '0', error: { message: 'InsufficientLiquidity' } }] });
      const sell = BigInt(url.searchParams.get('sell_amount')!);
      return json({
        quotes: [
          { provider: 'fynd', buyAmount: String(sell * 90n), minBuyAmount: String(sell * 89n), tx: { to: '0x2222222222222222222222222222222222222222', data: '0xabcdef', value: '0' } },
          { provider: 'bebop', buyAmount: String(sell * 100n), minBuyAmount: String(sell * 99n), approvalTarget: '0x3333333333333333333333333333333333333333', tx: { to: '0x4444444444444444444444444444444444444444', data: '0x123456', value: '0' } },
          { provider: 'broken', buyAmount: String(sell * 500n), minBuyAmount: String(sell * 500n) },
        ],
      });
    }
    if (url.pathname === '/transactions/bsc/estimate-fee') {
      world.feeAsked++;
      world.passed += world.feeTakes;
      const sent = JSON.parse(body);
      if (!sent.feeToken || !Array.isArray(sent.transaction?.resources)) return json({ error: 'bad fee request' }, 400);
      const judged = judge(fromWire(sent.transaction));
      world.questions.push(judged);
      const trouble = world.feeTrouble.shift();
      if (trouble === 'broken') throw new TypeError('Failed to fetch');
      if (trouble) return json({ error: 'no fee' }, trouble);
      if (world.insists && judged !== 'passes') return json({ error: 'invalid authorization' }, 400);
      return json({ baseFee: ((world.feeScript.shift() ?? world.fee) + world.feePerRecord * BigInt(sent.transaction.resources.length)).toString(), percentageFee: '0' });
    }
    if (url.pathname === '/transactions/bsc/estimate-duration') {
      world.durationAsked++;
      if (world.durationTakes) await new Promise((ok) => setTimeout(ok, world.durationTakes));
      if (!Array.isArray(JSON.parse(body).resources)) return json({ error: 'bad duration request' }, 400);
      return world.duration ? json({ estimatedTotalSeconds: world.duration }) : json({ error: 'no estimate' }, 500);
    }
    if (url.pathname === '/transactions/bsc' && method === 'POST') {
      if (typeof world.submit === 'number') return json({ error: 'refused' }, world.submit);
      const handed = fromWire(JSON.parse(body));
      const wrong = judge(handed) !== 'passes' ? 'not signed by the owner' : world.strict ? outOfTime(handed, truth()) : undefined;
      if (wrong) return json({ error: wrong }, 400);
      world.submitted.push(JSON.parse(body));
      if (world.submit === 'broken') throw new TypeError('Failed to fetch');
      if (world.submit === 'mute') return json({ ok: true });
      return json({ requestId: 'req-1' });
    }
    if (url.pathname === '/transactions/req-1') {
      world.statusAsked++;
      const next = world.statusScript.shift() ?? world.outcome;
      return typeof next === 'number' ? json({ error: 'try later' }, next) : json(next);
    }
    // AnomaPay's own node sees an ordinary transaction a moment after the public node does.
    const known = world.receipts[url.pathname.split('/').at(-1)!];
    if (known) return json(known);
    if (url.pathname.startsWith('/transactions/receipt/bsc/')) return ++world.receiptAsked < 2 ? json({ error: 'not found' }, 404) : json({ status: 'success' });
  }
  if (url.host === 'galileo.v2.prod.heliax.app') {
    // Like the real indexer: 401 for a key it was never handed.
    const key = new Headers(request?.headers ?? init?.headers).get('x-discovery-key') ?? '';
    const known = world.keysAdded.some((k) => k.secret_key === key);
    if (url.pathname === '/add_key') return world.keysAdded.push(JSON.parse(body)), json({ status: 'ok' });
    if (url.pathname === '/tags') return world.readWith.push(key), known ? json({ resources: world.listed.length ? [{ chain: 56, resources: world.listed }] : [] }) : json({ errors: { detail: 'invalid or missing discovery key' } }, 401);
    if (url.pathname === '/nullifying-transactions') return json([{ chain_id: 56, nullifiers: world.used }]);
    if (url.pathname === '/sync-status') return known ? json([{ chain_id: 56, synced: false, delay: 100 }]) : json({ errors: { detail: 'invalid or missing discovery key' } }, 401);
  }
  if (method === 'POST' && body.includes('"jsonrpc"')) {
    const rpc = JSON.parse(body);
    const at = (address: string) => (world.askedAbout.push(address.toLowerCase()), { sent: 0, ...world.deposit, ...world.places[address.toLowerCase()] });
    const read = (data: string): string | undefined => {
      const owner = `0x${data.slice(34, 74)}`;
      if (data.startsWith('0x70a08231')) return word(at(owner).token);
      if (data.startsWith('0xdd62ed3e')) return word(at(owner).allowance);
      // Many questions in one.
      if (!data.startsWith('0x82ad56cb')) return word(1_800_000_000n);
      const [calls] = decodeFunctionData({ abi: multicall3Abi, data: data as Hex }).args as unknown as [Array<{ callData: Hex }>];
      return encodeFunctionResult({ abi: multicall3Abi, functionName: 'aggregate3', result: calls.map((c) => ({ success: true, returnData: read(c.callData) as Hex })) });
    };
    const answer = (r: { id: number; method: string; params: any[] }) => {
      const data: string = r.params?.[0]?.data ?? '';
      const result =
        r.method === 'eth_chainId' ? '0x38'
        : r.method === 'eth_gasPrice' ? '0x2faf080'
        : r.method === 'eth_getBalance' ? `0x${at(r.params[0]).gas.toString(16)}`
        : r.method === 'eth_call' ? read(data)
        // What sending one ordinary transaction needs: a nonce, a gas estimate, the fee level, then the receipt.
        : r.method === 'eth_getTransactionCount' ? `0x${at(r.params[0]).sent.toString(16)}`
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
    return json(Array.isArray(rpc) ? rpc.map(answer) : answer(rpc));
  }
  throw new Error(`no stand-in for ${method} ${url}`);
}

async function owned(wallet: Wallet, token: TokenInfo, amount: string): Promise<AppResource> {
  const cfg = toChainConfig(chain);
  const tb = await TransferBuilder.init(chain.transferLogicVerifyingKey);
  const r = tb.client.createTransferResource({ forwarderAddress: cfg.forwarderAddress, quantity: toUnits(amount, token.decimals), receiverPublicKeys: getUserPublicKeysFromKeyring(wallet.keyring), token: token.address as Hex });
  return { ...r.encode(), chainId: 56, network: 'bsc', erc20TokenAddress: token.address as Hex, forwarder: cfg.forwarderAddress };
}
/** An account that has this much, in so many equal pieces. */
async function holding(wallet: Wallet, token: TokenInfo, amount: string, pieces = 1): Promise<Balances> {
  const unspent = await Promise.all(Array.from({ length: pieces }, () => owned(wallet, token, String(Number(amount) / pieces))));
  const all = new Map([[token.symbol, toUnits(amount, token.decimals)]]);
  return { chain, bySymbol: all, owned: all, unspent, of: wallet.payAddress, own: new Map(), synced: true, settling: false, torn: false, past: [], costs: new Map() };
}
/** What a refusal is about, without its wording. */
const refusal = (code: string) => ({ problem: { code } });
const created = (p: any) => p.resources.flatMap((r: any) => (r.created ? [r.created] : []));
const consumed = (p: any) => p.resources.flatMap((r: any) => (r.consumed ? [r.consumed] : []));
const upwards = (a: bigint, b: bigint) => (a < b ? -1 : 1);
const quantities = (list: any[]) => list.map((c) => BigInt(c.resource.quantity)).sort(upwards);
/** The records a request makes for the owner of `like`, the way the indexer lists them once the request has gone through. */
const madeFor = (sent: any, like: AppResource): AppResource[] =>
  created(sent)
    .map((c: any) => c.resource)
    .filter((r: any) => r.nk_commitment === like.nkCommitment && !r.is_ephemeral && BigInt(r.quantity) > 0n)
    .map((r: any) => ({ ...like, quantity: BigInt(r.quantity), nonce: r.nonce, randSeed: r.rand_seed }));
const steps: string[] = [];
const step = (t: string) => void steps.push(t);

describe('the phone wallet against stand-in servers', () => {
  beforeAll(async () => {
    await initSdkNode();
    vi.stubGlobal('fetch', standIn);
  });
  afterAll(() => vi.stubGlobal('fetch', realFetch));
  beforeEach(() => {
    Object.assign(world, fresh());
    steps.length = 0;
  });

  it('shows each stage AnomaPay reports and its own estimate of the wait, and says the moment AnomaPay has taken the request', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.statusScript = [{ status: 'pending' }, { status: 'validating' }, { status: 'proofGeneration' }, { status: 'proofGeneration' }, { status: 'broadcast' }];
    const shown: Array<[string, number | undefined]> = [];
    const taken: Array<{ requestId: string; statusAsked: number }> = [];
    await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, (t, seconds) => void shown.push([t, seconds]), {
      accepted: (requestId) => void taken.push({ requestId, statusAsked: world.statusAsked }),
    });
    // The caller hears "taken" once, before the first look at how it ended: from then on the phone is not needed.
    expect(taken).toEqual([{ requestId: 'req-1', statusAsked: 0 }]);
    // The estimate is AnomaPay's own (45 here), asked with the very request that was sent.
    expect(world.durationAsked).toBe(1);
    expect(shown).toContainEqual(['pending', 45]);
    // Each stage is shown once, in the order the server went through them, without restarting the count.
    const stages = shown.filter(([t]) => ['validating', 'proofGeneration', 'broadcast'].includes(t));
    expect(stages.map(([t]) => t)).toEqual(['validating', 'proofGeneration', 'broadcast']);
    expect(stages.every(([, seconds]) => seconds === undefined)).toBe(true);
    expect(diagnostics()).toMatch(/proofGeneration after \d+ s/);
  });

  it('falls back to one minute, like the official app, when AnomaPay gives no estimate', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.duration = 0;
    const shown: Array<[string, number | undefined]> = [];
    const done = await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, (t, seconds) => void shown.push([t, seconds]));
    expect(done.txHash).toBe('0xfeed');
    expect(shown).toContainEqual(['pending', 60]);
  });

  it('waits a second for that estimate and no longer: the trade is on its way, and the screen has to say so', async () => {
    for (const [takes, seconds] of [[700, 45], [1600, 60]]) {
      world.durationTakes = takes;
      const wallet = new Wallet(newSeed());
      wallet.patience = { total: 5000, pause: 2 };
      const bal = await holding(wallet, usdt, '50');
      const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
      const shown: Array<[string, number | undefined]> = [];
      await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, (t, s) => void shown.push([t, s]));
      expect(shown, `${takes} ms`).toContainEqual(['pending', seconds]);
    }
  });

  it('starts from the fee it was shown, which saves a round trip, and never pays a fee that turned out too high', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    const feeOf = (sent: any) => quantities(created(sent));

    world.feeAsked = 0;
    await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { shownFee: p.fee });
    expect(world.feeAsked).toBe(1);
    expect(feeOf(world.submitted[0])).toContain(toUnits('0.05', 18));

    // Without the hint: once to learn the fee, once to confirm it.
    const other = new Wallet(newSeed());
    other.patience = { total: 5000, pause: 2 };
    const bal2 = await holding(other, usdt, '50');
    world.feeAsked = 0;
    await other.swap(usdt, pepe, p.amount, p.quote, bal2.unspent, step);
    expect(world.feeAsked).toBe(2);

    // A hint ten times too high is not paid: the request is built again with what the server asks.
    const third = new Wallet(newSeed());
    third.patience = { total: 5000, pause: 2 };
    const bal3 = await holding(third, usdt, '50');
    await third.swap(usdt, pepe, p.amount, p.quote, bal3.unspent, step, { shownFee: toUnits('0.5', 18) });
    const out = feeOf(world.submitted.at(-1));
    expect(out).toContain(toUnits('0.05', 18));
    expect(out).not.toContain(toUnits('0.5', 18));
  });

  it('trades and puts money in on a phone whose clock is wrong by hours, and gives nobody a permission for longer than on any other', async () => {
    vi.stubGlobal('location', { pathname: '/app/' });
    const [day, run] = [Date.now, performance.now.bind(performance)];
    vi.spyOn(performance, 'now').mockImplementation(() => run() + world.passed);
    /** For how many more seconds the request that was handed over last may be carried out. */
    const left = () => {
      const [{ permit2Data }] = world.submitted.at(-1).resources.flatMap((r: any) => r.consumed?.witnessData?.TokenTransferEphemeralWrap ?? []);
      return permit2Data.deadline - truth() / 1000;
    };
    try {
      for (const off of [-3, 5]) {
        const clock = vi.spyOn(Date, 'now').mockImplementation(() => day() + world.passed + off * 3600_000);
        await checkClock();
        const wallet = new Wallet(newSeed());
        wallet.patience = { total: 5000, pause: 2 };
        const bal = await holding(wallet, usdt, '50');
        const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
        expect(Math.abs(p.at - truth()), `${off} h`).toBeLessThan(2_000);
        expect(quoteIsFresh(p.quote, p.at, now()), `${off} h`).toBe(true);
        // The fee is asked for twice, and each answer takes a quarter of a minute. The minute counts from the end.
        world.feeTakes = 15_000;
        await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step);
        world.feeTakes = 0;
        expect(left(), `${off} h`).toBeGreaterThan(57);
        expect(left(), `${off} h`).toBeLessThan(62);
        world.deposit = { token: toUnits('3', 18), gas: 0n, allowance: maxUint256 };
        await wallet.deposit(usdt, toUnits('3', 18), step);
        expect(Math.abs(left() - 1800), `${off} h`).toBeLessThan(3);
        // What was sent just now stays put aside, also once the clock is right again.
        clock.mockImplementation(() => day() + world.passed);
        await checkClock();
        expect(wallet.usable(bal.unspent).usable, `${off} h`).toEqual([]);
        clock.mockRestore();
      }
    } finally {
      vi.restoreAllMocks();
      world.passed = 0;
      await checkClock();
    }
  });

  it('signs nothing that is good for a certain time before it knows what time it is, while the question for that is on its way', async () => {
    vi.stubGlobal('location', { pathname: '/app/' });
    const real = Date.now;
    try {
      for (const what of ['trade', 'deposit']) {
        const wallet = new Wallet(newSeed());
        wallet.patience = { total: 5000, pause: 2 };
        const bal = await holding(wallet, usdt, '50');
        const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
        world.deposit = { token: toUnits('3', 18), gas: 0n, allowance: maxUint256 };
        vi.spyOn(Date, 'now').mockImplementation(() => real() - 3 * 3600_000);
        world.timeTakes = 250;
        void checkClock();
        // The stand-in refuses what is good for too short or too long a time.
        const done = what === 'trade' ? wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step) : wallet.deposit(usdt, toUnits('3', 18), step);
        expect(await done, what).toMatchObject({ txHash: '0xfeed' });
        vi.restoreAllMocks();
        world.timeTakes = 0;
        await checkClock();
      }
    } finally {
      vi.restoreAllMocks();
      world.timeTakes = 0;
      await checkClock();
    }
  });

  it('has the money of a trade back after ten minutes at most, also when the clock was hours ahead and is put right', async () => {
    vi.stubGlobal('location', undefined);
    const real = Date.now;
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    try {
      // Nobody can say what time it is, so the phone goes by its own clock.
      const clock = vi.spyOn(Date, 'now').mockImplementation(() => real() + 5 * 3600_000);
      const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
      world.outcome = { status: 'pending' };
      wallet.patience = { total: 20, pause: 2 };
      // The request itself is good for too long then, which AnomaPay does not mind.
      world.strict = false;
      await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step).catch(() => undefined);
      expect(wallet.usable(bal.unspent).usable).toEqual([]);
      clock.mockImplementation(() => real() + 11 * 60_000);
      expect(wallet.usable(bal.unspent).usable).toEqual(bal.unspent);
    } finally {
      vi.restoreAllMocks();
    }
  });

  it('reads an empty account and says when the indexer is still catching up', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await wallet.balances();
    expect([...bal.bySymbol]).toEqual([]);
    expect(bal.synced).toBe(false);
  });

  it('hands its key to the indexer only when the indexer does not know it, written the way the official app writes it', async () => {
    const wallet = new Wallet(newSeed());
    await wallet.balances();
    await wallet.balances();
    const keys = viewKeysOf(wallet.keyring);
    // First read: unknown (401), so the key pair is handed over once and the read repeated. Second read: known.
    expect(world.keysAdded).toEqual([{ public_key: keys.discoveryPublicKey, secret_key: keys.discoveryPrivateKey }]);
    expect(keys.discoveryPrivateKey).toMatch(/^0x[0-9a-f]{64}$/);
    expect(world.readWith).toEqual([keys.discoveryPrivateKey, keys.discoveryPrivateKey, keys.discoveryPrivateKey]);
  });

  it('keeps asking when a status check fails or says "not yet": only the server\'s own word ends the wait', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.statusScript = [500, { status: 'pending' }, 502, { status: 'submitted' }];
    const done = await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step);
    expect(done.txHash).toBe('0xfeed');
    expect(world.statusAsked).toBe(5);
  });

  it('when the outcome cannot be learned in time, says so, never calls it failed, and keeps the sent records aside', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 40, pause: 5 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.outcome = { status: 'pending' };
    const e = await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step).catch((x) => x);
    expect(e).toBeInstanceOf(PendingError);
    expect(explain(e, 'ko')).toContain('지금 똑같이 다시 하지 마세요');
    expect(explain(e, 'ko')).not.toContain('실패');
    expect(explain(e, 'en')).toMatch(/Your request is with AnomaPay.*do not repeat this now/);
    expect(explain(e, 'en')).not.toContain('fail');
    // The same money must not be offered for a second try while the first may still go through.
    expect(wallet.usable(bal.unspent)).toEqual({ usable: [], settling: true, torn: false });
    expect(world.submitted).toHaveLength(1);
  });

  it('asks only a few times about an older request whose number AnomaPay does not know: nobody has to wait for that with the next one', async () => {
    const wallet = new Wallet(newSeed());
    // Long enough for a machine that has other things to do as well.
    wallet.patience = { total: 2500, pause: 60 };
    world.outcome = 404 as never;
    const asks = async (ago: number) => {
      const [before, since] = [world.statusAsked, performance.now()];
      const e = await wallet.outcome({ requestId: 'req-1', used: ['a'], made: ['b'], at: Date.now() - ago }, step).catch((x) => x);
      expect(e).toMatchObject({ name: 'PendingError', last: NOT_KNOWN });
      return { times: world.statusAsked - before, took: performance.now() - since };
    };
    const old = await asks(10 * 60_000);
    expect(old.times).toBeGreaterThan(2);
    expect(old.took).toBeLessThan(1500);
    // A moment after it was handed over, it may only not know it yet.
    expect((await asks(0)).took).toBeGreaterThan(2400);
  });

  it('has one deposit address, and more of them for whoever wants to keep deposits apart', async () => {
    const kept = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
    onTestFinished(() => {
      vi.unstubAllGlobals();
      vi.stubGlobal('fetch', standIn);
    });
    const seed = newSeed();
    const wallet = new Wallet(seed);
    const [first, second, third] = [0, 1, 2].map((no) => depositAccountFromSeed(seed, no).address) as [Hex, Hex, Hex];
    const now = (w: Wallet) => [w.depositAccount.address, w.depositNo, w.depositAddresses, w.forServer().depositAddress];
    expect(now(wallet)).toEqual([first, 0, [first], first]);
    wallet.useAddress(1);
    expect(now(wallet)).toEqual([second, 1, [first, second], second]);
    // Money still comes to the old one, so it can be gone back to, and the newer one is not forgotten over that.
    wallet.useAddress(0);
    expect(now(wallet)).toEqual([first, 0, [first, second], first]);
    // The same after the app was closed. Another account on this phone has its own.
    expect(now(new Wallet(seed))).toEqual([first, 0, [first, second], first]);
    expect(new Wallet(newSeed()).depositAddresses).toHaveLength(1);
    wallet.useAddress(2);
    expect(now(new Wallet(seed))).toEqual([third, 2, [first, second, third], third]);
    // Nothing is sent to any of them by mistake.
    const bal = await holding(wallet, usdt, '50');
    for (const address of [first, second, third]) {
      expect(wallet.owns(address.toLowerCase())).toBe(true);
      await expect(wallet.prepareSend(usdt, toUnits('1', 18), { kind: 'wallet', address }, bal), address).rejects.toMatchObject(refusal('ownAddress'));
    }
    // What anybody may have left there under this name counts for nothing.
    const name = [...kept.keys()].find((k) => k.startsWith('addresses-v1-'))!;
    for (const odd of ['', 'x', '5', '[]', '[3]', '[3,3]', '[3,-1]', '[2.5,1]', '["3",1]', '[21,1]', '{"0":3,"1":1}']) {
      kept.set(name, odd);
      expect(now(new Wallet(seed)), odd).toEqual([first, 0, [first], first]);
    }
    kept.set(name, '[20,19]');
    const many = new Wallet(seed);
    expect([many.depositAddresses.length, many.depositNo]).toEqual([20, 19]);
    expect(() => many.useAddress(20)).toThrow(expect.objectContaining(refusal('manyAddresses')));
    // One that this browser would forget is not given out: money may be on its way there when it is closed.
    const { setItem } = localStorage;
    Object.assign(localStorage, { setItem: () => { throw new Error('QuotaExceededError'); } });
    expect(() => many.useAddress(3)).toThrow(expect.objectContaining(refusal('noStorage')));
    Object.assign(localStorage, { setItem });
    expect(many.depositNo).toBe(19);
  });

  describe('with several deposit addresses', () => {
    const seed = newSeed();
    const own = Array.from({ length: 21 }, (_, no) => depositAccountFromSeed(seed, no).address.toLowerCase());
    const isDust = (units: bigint) => units < toUnits('0.01', 18);
    let kept: Map<string, string>;
    beforeEach(() => {
      kept = new Map();
      vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
    });
    afterEach(() => {
      vi.unstubAllGlobals();
      vi.stubGlobal('fetch', standIn);
    });
    const known = (w: Wallet) => [w.depositAddresses.length, w.depositNo];

    it('forgets none of them, also when two windows make some', () => {
      const [one, two] = [new Wallet(seed), new Wallet(seed)];
      one.useAddress(1);
      two.useAddress(2);
      two.useAddress(3);
      // This window knows of two only. It goes back to its first one.
      one.useAddress(0);
      expect(known(new Wallet(seed))).toEqual([4, 0]);
      expect(own.slice(0, 4).every((x) => one.owns(x))).toBe(true);
      // And what a window notes about one of them does not take back what another has done since.
      two.useAddress(4);
      one.noteAllowed(0, true);
      expect([known(new Wallet(seed)), new Wallet(seed).allowed(0)]).toEqual([[5, 4], true]);
    });

    it('gives out a new one that was never used, whoever may have made some before with the same words', async () => {
      const wallet = new Wallet(seed);
      await wallet.newAddress(usdt);
      expect(known(wallet)).toEqual([2, 1]);
      expect(world.askedAbout).not.toContain(own[0]);
      // Money has gone through this one, BNB lies at that one, and at the last one there is still money.
      Object.assign(world.places, { [own[2]!]: { sent: 1 }, [own[3]!]: { gas: 1n }, [own[4]!]: { token: 1n } });
      await wallet.newAddress(usdt);
      expect(known(wallet)).toEqual([6, 5]);
      expect([wallet.owns(own[3]!), wallet.forServer().older]).toEqual([true, wallet.depositAddresses.slice(0, 5)]);
      // Another window has made one that nothing has come to yet.
      new Wallet(seed).useAddress(6);
      await wallet.newAddress(usdt);
      expect(known(wallet)).toEqual([8, 7]);
      // Without an answer nobody knows whether it is new.
      vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')));
      await expect(wallet.newAddress(usdt)).rejects.toThrow();
      vi.stubGlobal('fetch', standIn);
      expect(known(wallet)).toEqual([8, 7]);
      for (const x of own) world.places[x] = { sent: 1 };
      await expect(wallet.newAddress(usdt)).rejects.toMatchObject(refusal('manyAddresses'));
      expect(known(new Wallet(seed))).toEqual([8, 7]);
    });

    it('finds those of another phone once, when the account has come in by its words', async () => {
      Object.assign(world.places, { [own[1]!]: { sent: 1 }, [own[2]!]: { token: 5n } });
      const wallet = new Wallet(seed);
      // Without an answer everything goes on as before, and it is asked again the next time.
      vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')));
      expect([await wallet.findAddresses(usdt), known(wallet)]).toEqual([false, [1, 0]]);
      vi.stubGlobal('fetch', standIn);
      expect(await wallet.findAddresses(usdt)).toBe(true);
      expect(known(wallet)).toEqual([3, 2]);
      world.askedAbout.length = 0;
      wallet.useAddress(0);
      expect(await wallet.findAddresses(usdt)).toBe(false);
      expect([known(new Wallet(seed)), world.askedAbout]).toEqual([[3, 0], []]);
      // Where there is only the first one, that is known from then on, too. And of a new account nobody has to ask.
      const other = new Wallet(newSeed());
      expect(await other.findAddresses(usdt)).toBe(false);
      expect(world.askedAbout.length).toBeGreaterThan(0);
      world.askedAbout.length = 0;
      expect([await other.findAddresses(usdt), await new Wallet(newSeed()).isNew().findAddresses(usdt), world.askedAbout]).toEqual([false, false, []]);
    });

    it('asks no node about a new one, nor about those of another phone, where a bot can tell which there are', async () => {
      const wallet = new Wallet(seed).isNew();
      await wallet.newAddress(usdt, [own[0]!]);
      // Another phone with the same words has made one more, and its bot looks after it.
      await wallet.newAddress(usdt, [own[0]!, own[1]!.toUpperCase().replace('0X', '0x'), own[2]!]);
      expect([known(wallet), world.askedAbout]).toEqual([[4, 3], []]);
      const restored = new Wallet(newSeed());
      const theirs = [0, 1, 2].map((no) => depositAccountFromSeed(restored.seed, no).address);
      expect(restored.knowsAddresses).toBe(false);
      expect(await restored.findAddresses(usdt, theirs)).toBe(true);
      expect([known(restored), restored.knowsAddresses, world.askedAbout]).toEqual([[3, 2], true, []]);
      // If it knows only the one that this phone has just told it of, it cannot know of others, and a node is asked.
      const alone = new Wallet(newSeed());
      const next = [1, 2, 3].map((no) => depositAccountFromSeed(alone.seed, no).address.toLowerCase());
      expect(await alone.findAddresses(usdt, [alone.depositAccount.address])).toBe(false);
      expect([...new Set(world.askedAbout)]).toEqual([next[0]]);
      world.askedAbout.length = 0;
      await alone.newAddress(usdt, [alone.depositAccount.address]);
      expect([alone.depositAccount.address.toLowerCase(), alone.allowed(1), world.askedAbout]).toEqual([next[0], false, []]);
      // The next is that very one. If it were left out, a third phone that has nothing but the 24 words would stop at the gap, and not see what lies behind it.
      world.places[next[0]!] = { token: 5n };
      kept.clear();
      const third = new Wallet(alone.seed);
      expect([await third.findAddresses(usdt), known(third)]).toEqual([true, [2, 1]]);
    });

    it('looks for those of another phone before it makes a new one, or one of them would be taken for new', async () => {
      Object.assign(world.places, { [own[1]!]: { sent: 1 }, [own[2]!]: { token: 5n } });
      const wallet = new Wallet(seed);
      vi.stubGlobal('fetch', () => Promise.reject(new TypeError('Failed to fetch')));
      await expect(wallet.newAddress(usdt, [own[0]!])).rejects.toThrow();
      expect([known(wallet), wallet.knowsAddresses]).toEqual([[1, 0], false]);
      vi.stubGlobal('fetch', standIn);
      await wallet.newAddress(usdt, [own[0]!]);
      expect([known(wallet), wallet.depositAddresses.map((x) => x.toLowerCase())]).toEqual([[4, 3], own.slice(0, 4)]);
    });

    it('learns of those that another phone has made from a bot that looks after them', () => {
      const wallet = new Wallet(seed).isNew();
      wallet.learnOf([own[0]!, `0x${'9'.repeat(40)}`]);
      expect(known(wallet)).toEqual([1, 0]);
      wallet.learnOf([own[2]!, own[1]!, own[0]!]);
      // The one in use stays the same, and it is known the next time as well.
      expect([known(wallet), known(new Wallet(seed)), wallet.owns(own[2]!)]).toEqual([[3, 0], [3, 0], true]);
      // Where they were not looked for yet, that comes first: there may be more of them than this bot knows of.
      const restored = new Wallet(newSeed());
      restored.learnOf([depositAccountFromSeed(restored.seed, 1).address]);
      expect([known(restored), restored.knowsAddresses]).toEqual([[1, 0], false]);
    });

    it('asks a node only once in a window where the browser keeps nothing', async () => {
      vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); }, removeItem: () => undefined });
      const wallet = new Wallet(seed);
      expect(await wallet.findAddresses(usdt)).toBe(false);
      const asked = world.askedAbout.length;
      expect([asked > 0, await wallet.findAddresses(usdt), world.askedAbout.length === asked]).toEqual([true, false, true]);
    });

    it('shows a bot that it holds the account, and names no key', () => {
      const wallet = new Wallet(seed);
      const keys = viewKeysOf(wallet.keyring);
      expect(wallet.proof).toBe(proofOf(keys));
      for (const key of Object.values(keys)) expect(wallet.proof).not.toContain(String(key).replace(/^0x/, ''));
      expect(new Wallet(newSeed()).proof).not.toBe(wallet.proof);
    });

    it('remembers of each whether its one fee was paid, for that is asked of a node only where it is not known', async () => {
      const made = new Wallet(newSeed()).isNew();
      expect([made.allowed(0), made.allowed(1)]).toEqual([false, undefined]);
      await made.newAddress(usdt, []);
      made.noteAllowed(0, true);
      made.useAddress(0);
      const again = new Wallet(made.seed);
      expect([again.allowed(0), again.allowed(1), known(again)]).toEqual([true, false, [2, 0]]);
      // One that came in by its words knows nothing of it, also after they were found.
      const restored = new Wallet(newSeed());
      restored.noteAllowed(0, true);
      expect([restored.allowed(0), restored.knowsAddresses]).toEqual([undefined, false]);
      restored.useAddress(2);
      restored.noteAllowed(2, true);
      expect([0, 1, 2].map((no) => new Wallet(restored.seed).allowed(no))).toEqual([undefined, undefined, true]);
      // Whatever else stands there counts for nothing.
      const name = [...kept.keys()].find((k) => k.startsWith('addresses-v1-') && kept.get(k)!.startsWith('[3,2'))!;
      for (const odd of ['[3,2]', '[3,2,true]', '[3,2,["x",1,{}]]', '{}', '{"2":[true,true,true]}', '5', '"xyz"', 'null']) {
        kept.set(name, odd);
        expect([0, 1, 2].map((no) => new Wallet(restored.seed).allowed(no)), odd).toEqual([undefined, undefined, undefined]);
      }
      // A deposit has paid it, whether just now or before.
      const pays = new Wallet(seed).isNew();
      world.places[own[0]!] = { token: toUnits('3', 18), gas: 0n, allowance: maxUint256 };
      await pays.deposit(usdt, toUnits('3', 18), step);
      expect(pays.allowed(0)).toBe(true);
    });

    it('looks at the one alone at which money is known to lie', async () => {
      const wallet = new Wallet(seed);
      wallet.useAddress(2);
      world.places[own[1]!] = { token: toUnits('4', 18), gas: 0n, allowance: 0n };
      expect(await wallet.moneyAt(usdt, isDust, 1)).toEqual({ no: 1, units: toUnits('4', 18) });
      expect(await wallet.moneyAt(usdt, isDust, 0)).toBeUndefined();
      expect(new Set(world.askedAbout)).toEqual(new Set([own[1], own[0]]));
    });

    it('sees money at any of them, at the one in use first, and moves it in from there', async () => {
      const wallet = new Wallet(seed);
      const at = (token: string) => ({ token: toUnits(token, 18), gas: 0n, allowance: maxUint256 });
      world.places[own[0]!] = at('7');
      // As long as there is only one, nobody is asked about any other.
      expect(await wallet.moneyAt(usdt, isDust)).toEqual({ no: 0, units: toUnits('7', 18) });
      expect([...new Set(world.askedAbout)]).toEqual([own[0]]);
      wallet.useAddress(2);
      expect(await wallet.moneyAt(usdt, isDust)).toEqual({ no: 0, units: toUnits('7', 18) });
      world.places[own[2]!] = at('0.001');
      expect(await wallet.moneyAt(usdt, isDust)).toMatchObject({ no: 0 });
      world.places[own[2]!] = at('3');
      expect(await wallet.moneyAt(usdt, isDust)).toEqual({ no: 2, units: toUnits('3', 18) });
      const senders = () => consumed(world.submitted.at(-1)).map((r: any) => r.witnessData.TokenTransferEphemeralWrap?.senderWalletAddress?.toLowerCase()).filter(Boolean);
      await wallet.deposit(usdt, toUnits('3', 18), step);
      expect(senders()).toEqual([own[2]]);
      await wallet.deposit(usdt, toUnits('7', 18), step, {}, 0);
      expect(senders()).toEqual([own[0]]);
      await expect(wallet.deposit(usdt, toUnits('7', 18), step)).rejects.toMatchObject(refusal('depositShort'));
      world.places = {};
      expect(await wallet.moneyAt(usdt, isDust)).toBeUndefined();
    });
  });

  it('shows AnomaPay nothing that it could carry out before the yes, and signs once after it', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 1 };
    const to = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as Hex };
    const bal = await holding(wallet, usdt, '50', 2);
    const p = await wallet.prepareSwap(usdt, pepe, 'all', bal);
    const pay = await wallet.prepareSend(usdt, toUnits('3', 18), to, bal);
    expect([p.early, pay.early]).toEqual([false, false]);
    expect(world.questions.length).toBeGreaterThanOrEqual(3);
    expect(world.submitted).toEqual([]);
    // After the yes the fee is asked for once more, and that question is no request either.
    await wallet.swap(usdt, pepe, toUnits('3', 18), p.quote, bal.unspent, step, { shownFee: p.fee });
    steps.length = 0;
    await wallet.sendOut(usdt, toUnits('3', 18), to, wallet.usable(bal.unspent).usable, step, { shownFee: pay.fee });
    expect(steps).toEqual(['signing', 'sending', 'pending']);
    expect(new Set(world.questions)).toEqual(new Set(['wrong signature']));
    // The stand-in takes only what the account has signed (see `judge`).
    expect(world.submitted).toHaveLength(2);
  });

  it('gives its signature for a fee only to an AnomaPay that insists on it, and only after the person has said yes to that', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 1 };
    const bal = await holding(wallet, usdt, '50');
    world.insists = true;
    for (const _ of ['once', 'and once more']) await expect(prepareTrade(wallet, 'buy', 'PEPE', toUnits('3', 18), bal)).rejects.toMatchObject(refusal('wantsSigned'));
    expect(world.questions.splice(0)).toEqual(['wrong signature', 'wrong signature']);
    wallet.signFirst();
    const p = await prepareTrade(wallet, 'buy', 'PEPE', toUnits('3', 18), bal);
    expect(p.early).toBe(true);
    // From then on it is not asked in vain any more, and every last look says it.
    const pay = await wallet.prepareSend(usdt, toUnits('3', 18), { kind: 'wallet', address: '0x1111111111111111111111111111111111111111' }, bal);
    expect(pay).toMatchObject({ fee: toUnits('0.05', 18), early: true });
    await executeTrade(wallet, p, step);
    expect(world.questions).toEqual(Array(3).fill('passes'));
    expect(world.submitted).toHaveLength(1);
  });

  it('does not sign because of a broken line, a busy server, a blocked region or a bad moment', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const look = () => wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    for (const status of [408, 429, 451, 502, 503, 504]) {
      world.feeTrouble = [status];
      await expect(look(), String(status)).rejects.toMatchObject({ name: 'ApiError', status });
    }
    world.feeTrouble = ['broken'];
    await expect(look()).rejects.toThrow('Failed to fetch');
    // A server that fell over once is asked the same again.
    world.feeTrouble = [500];
    expect(await look()).toMatchObject({ fee: toUnits('0.05', 18), early: false });
    expect(world.questions).toEqual(Array(9).fill('wrong signature'));
  });

  it('shows no signature to an AnomaPay that says no for whatever reason, and with the yes to that takes its no for a no', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const look = () => wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.feeTrouble = [422];
    await expect(look()).rejects.toMatchObject(refusal('wantsSigned'));
    // One that fell over is asked once more before that.
    world.feeTrouble = [500, 500];
    await expect(look()).rejects.toMatchObject(refusal('wantsSigned'));
    expect(await look()).toMatchObject({ early: false });
    expect(world.questions.splice(0)).toEqual(Array(4).fill('wrong signature'));
    wallet.signFirst();
    world.feeTrouble = [422];
    await expect(look()).rejects.toMatchObject({ name: 'ApiError', status: 422 });
    expect(world.questions).toEqual(['passes']);
  });

  describe('the same payment once more, while nobody knows what has become of the first', () => {
    const friend = { kind: 'wallet', address: `0x${'1'.repeat(40)}` } as const;
    const namesOf = (sent: any) => consumed(sent).filter((c: any) => !c.resource.is_ephemeral).map((c: any) => recordId({ nonce: c.resource.nonce, randSeed: c.resource.rand_seed })).sort();
    /** Two records, of 60 and 50. The line has broken while 40 of it were handed over. */
    async function broken() {
      const wallet = new Wallet(newSeed());
      wallet.patience = { total: 40, pause: 5 };
      const pieces = [await owned(wallet, usdt, '60'), await owned(wallet, usdt, '50')];
      const all = (left: AppResource[], tied: AppResource[]): Balances => ({
        chain, bySymbol: new Map([[usdt.symbol, left.reduce((n, r) => n + r.quantity, 0n)]]), owned: new Map([[usdt.symbol, toUnits('110', 18)]]), unspent: left, tied, of: wallet.payAddress, own: new Map(), synced: true, settling: tied.length > 0, torn: false, past: [], costs: new Map(),
      });
      const [before, forty] = [all(pieces, []), toUnits('40', 18)];
      const p = await wallet.prepareSend(usdt, forty, friend, before);
      let first!: Signed;
      world.submit = 'broken';
      await expect(wallet.sendOut(usdt, forty, friend, before.unspent, step, { shownFee: p.fee, handing: async (r) => void (first = r) })).rejects.toBeInstanceOf(PendingError);
      const { usable } = wallet.usable(pieces);
      return { wallet, pieces, first, forty, bal: all(usable, pieces.filter((r) => !usable.includes(r))) };
    }

    it('takes the very record that the first one has taken, so the chain can let only one of the two through', async () => {
      const { wallet, pieces, first, forty, bal } = await broken();
      expect([bal.unspent, bal.tied]).toEqual([[pieces[1]], [pieces[0]]]);
      // Made without a word about the first one, it would take the other record, and both could go out.
      const blind = await wallet.prepareSend(usdt, forty, friend, bal);
      expect(blind.shared).toBeUndefined();
      const p = await wallet.prepareSend(usdt, forty, friend, bal, first.used);
      expect(p).toMatchObject({ amount: forty, shared: [pieces[0]] });
      world.submit = 'taken';
      world.outcome = { status: 'completed', transactionHash: '0xfeed' };
      await wallet.sendOut(usdt, forty, friend, p.shared!, step, { shownFee: p.fee, again: first.used });
      expect(world.submitted).toHaveLength(2);
      expect(namesOf(world.submitted[1])).toEqual(namesOf(world.submitted[0]));
      expect(namesOf(world.submitted[1])).toEqual([recordId(pieces[0]!)]);
    });

    it('is not made at all, rather than with other money, where that record is used up, is not there, or does not cover it with a fee that has risen', async () => {
      const { wallet, pieces, first, forty, bal } = await broken();
      const again = (part: Partial<Balances>, used = first.used) => wallet.prepareSend(usdt, forty, friend, { ...bal, ...part }, used);
      await expect(again({ tied: [], own: new Map(first.used.map((id) => [id, { spent: { hash: '0x1', at: 1 } }])) })).rejects.toMatchObject(refusal('itsMoneyMoved'));
      for (const none of [again({ tied: [] }), again({}, ['another one']), again({}, []), again({ tied: [{ ...pieces[0]!, quantity: forty }] })]) await expect(none).rejects.toMatchObject(refusal('itsMoneyHeld'));
      // All of them would have been possible with the other record.
      expect(await wallet.prepareSend(usdt, forty, friend, bal)).toMatchObject({ amount: forty });
      for (const code of ['itsMoneyMoved', 'itsMoneyHeld'] as const) expect(explain(new Trouble({ code }), 'en')).toMatch(/It is not sent/);
    });

    it('takes that record also when it is not set aside any more, because AnomaPay has taken so long', async () => {
      const { wallet, pieces, first, forty, bal } = await broken();
      const large = await owned(wallet, usdt, '500');
      expect(await wallet.prepareSend(usdt, forty, friend, { ...bal, tied: [], unspent: [large, ...pieces] }, first.used)).toMatchObject({ amount: forty, shared: [pieces[0]] });
    });

    it('can be a payment of everything, to the last unit', async () => {
      const wallet = new Wallet(newSeed());
      const all = await holding(wallet, usdt, '10.522736782690615190');
      const p = await wallet.prepareSend(usdt, 'all', friend, all);
      const used = all.unspent.map(recordId);
      expect(await wallet.prepareSend(usdt, BigInt(String(p.amount)), friend, { ...all, unspent: [], tied: all.unspent }, used)).toMatchObject({ amount: p.amount, shared: all.unspent });
      // By the number that is shown it would be a little more than there is.
      await expect(wallet.prepareSend(usdt, toUnits(plain(numberOf(p.amount, usdt)), 18), friend, { ...all, unspent: [], tied: all.unspent }, used)).rejects.toMatchObject(refusal('itsMoneyHeld'));
    });

    it('leaves them set aside when it comes to nothing itself: the first one may still go out', async () => {
      const { wallet, pieces, first, forty, bal } = await broken();
      const again = async () => {
        const p = await wallet.prepareSend(usdt, forty, friend, bal, first.used);
        return wallet.sendOut(usdt, forty, friend, p.shared!, step, { shownFee: p.fee, again: first.used }).catch((e) => e);
      };
      world.submit = 409;
      expect(await again()).toMatchObject({ name: 'ApiError', status: 409 });
      expect(wallet.usable(pieces).usable).toEqual([pieces[1]]);
      world.submit = 'taken';
      world.outcome = { status: 'failed', error: 'nullifier exists' };
      expect(await again()).toMatchObject(refusal('failed'));
      expect(wallet.usable(pieces).usable).toEqual([pieces[1]]);
    });
  });

  it('buys: best usable quote, fee on top, change back, every created record accounted for', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    expect(p.amount).toBe(toUnits('3', 18));
    expect(p.fee).toBe(toUnits('0.05', 18));
    // The quote without a transaction is ignored even though it promises the most.
    expect(p.quote.provider).toBe('bebop');
    expect(world.quoteAsked[0].get('taker_address')).toBe(chain.genericCallForwarderAddress.toLowerCase());
    expect(world.submitted).toEqual([]);

    let signed: Signed | undefined;
    const done = await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { handing: async (r) => void (signed = r) });
    expect(done).toEqual({ txHash: '0xfeed', fee: 0.05 });
    expect(world.submitted).toHaveLength(1);
    const sent = world.submitted[0];
    // What goes over the wire uses snake_case inside each resource, like the official app.
    expect(Object.keys(consumed(sent)[0].resource)).toContain('nk_commitment');
    expect(JSON.stringify(sent)).not.toContain('nkCommitment');
    // 50 in: 3 to the swap, 0.05 fee, 46.95 back. Out of the swap: the quoted minimum of PEPE.
    const out = quantities(created(sent));
    for (const expected of [toUnits('0.05', 18), toUnits('46.95', 18), BigInt(p.quote.minBuyAmount)]) expect(out).toContain(expected);
    expect(steps).toEqual(['signing', 'sending', 'pending']);

    // The indexer keeps listing the record that was just spent for a few seconds. The wallet
    // must not offer it again in the meantime, and must say that something is still settling.
    const another = await owned(wallet, usdt, '7');
    expect(wallet.usable([...bal.unspent, another])).toEqual({ usable: [another], settling: true, torn: true });
    // Gone from the list, but what the trade gave is not on it yet: the money must not look lost.
    expect(wallet.usable([another])).toEqual({ usable: [another], settling: true, torn: true });
    // The change and the coins that were bought. Neither the fee nor the helpers inside the trade belong to this account.
    expect(signed).toMatchObject({ used: bal.unspent.map(recordId), made: [expect.any(String), expect.any(String)], fee: 0.05 });
    const made = madeFor(sent, bal.unspent[0]);
    expect(made.map((r) => r.quantity).sort(upwards)).toEqual([toUnits('46.95', 18), BigInt(p.quote.minBuyAmount)].sort(upwards));
    // The names the phone wrote down before sending are the names of what is listed later.
    expect(signed!.made.sort()).toEqual(made.map(recordId).sort());
    expect(wallet.usable([another, made[0]])).toMatchObject({ settling: true, torn: true });
    expect(wallet.usable([another, ...made])).toEqual({ usable: [another, ...made], settling: false, torn: false });
  });

  it('buys and sells every coin and stock on offer, each by its own address and number of decimals', async () => {
    const offered = (['meme', 'stock', 'coin'] as const).flatMap((shelf) => shelfOf(chain, shelf)).map((c) => findToken(chain, c.symbol)!);
    expect(offered).toHaveLength(31);
    const labels = new Set<string>();
    for (const token of offered) {
      const wallet = new Wallet(newSeed());
      wallet.patience = { total: 5000, pause: 1 };
      const cash = await holding(wallet, usdt, '50');
      const buy = await wallet.prepareSwap(usdt, token, toUnits('10', usdt.decimals), cash);
      expect(world.quoteAsked.at(-1)!.get('buy_token')!.toLowerCase(), token.symbol).toBe(token.address.toLowerCase());
      expect((await wallet.swap(usdt, token, buy.amount, buy.quote, cash.unspent, step, { shownFee: buy.fee })).txHash).toBe('0xfeed');
      // What the person gets is a record of this very coin: the same label as a record made for it directly.
      const mine = consumed({ resources: [{ consumed: await owned(wallet, token, '1') }] })[0] as any;
      const label = JSON.stringify(mine.resource?.label_ref ?? mine.labelRef ?? mine.label_ref);
      const got = created(world.submitted.at(-1)).filter((c: any) => BigInt(c.resource.quantity) === BigInt(buy.quote.minBuyAmount));
      expect(got.map((c: any) => JSON.stringify(c.resource.label_ref)), token.symbol).toContain(label);
      labels.add(label);

      world.fee = toUnits('0.5', token.decimals);
      const holds = await holding(wallet, token, '20');
      const sell = await wallet.prepareSwap(token, usdt, 'all', holds);
      expect(sell.amount, token.symbol).toBe(toUnits('19.5', token.decimals));
      expect(world.quoteAsked.at(-1)!.get('sell_token')!.toLowerCase()).toBe(token.address.toLowerCase());
      await wallet.swap(token, usdt, sell.amount, sell.quote, holds.unspent, step, { shownFee: sell.fee });
      world.fee = toUnits('0.05', 18);
    }
    expect(labels.size).toBe(31);
    expect(world.submitted).toHaveLength(62);
  });

  it('a failed transaction does not mark anything as spent', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.outcome = { status: 'failed', error: 'slippage' };
    await expect(wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step)).rejects.toThrow('slippage');
    expect(wallet.usable(bal.unspent)).toEqual({ usable: bal.unspent, settling: false, torn: false });
  });

  it('"all" uses up the balance to the last unit, so nothing is left behind and there is one record less to prove', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, pepe, '1000');
    world.fee = toUnits('2', 18);
    const p = await wallet.prepareSwap(pepe, usdt, 'all', bal);
    expect(p).toMatchObject({ amount: toUnits('998', 18), fee: toUnits('2', 18), rest: 0n });
    // The price is for the amount that is really sold, not for the first guess.
    expect(world.quoteAsked.at(-1)!.get('sell_amount')).toBe(toUnits('998', 18).toString());
    await wallet.swap(pepe, usdt, p.amount, p.quote, bal.unspent, step, { shownFee: p.fee });
    const sent = world.submitted[0];
    expect(quantities(created(sent)).filter((q) => q !== toUnits('998', 18) && q !== BigInt(p.quote.minBuyAmount))).toEqual([toUnits('2', 18)]);
    // An ordinary sell of the same amount gives change back: one record more.
    const other = new Wallet(newSeed());
    const theirs = await holding(other, pepe, '1000');
    const part = await other.prepareSwap(pepe, usdt, toUnits('500', 18), theirs);
    await other.swap(pepe, usdt, part.amount, part.quote, theirs.unspent, step, { shownFee: part.fee });
    expect(world.submitted[1].resources.length).toBeGreaterThan(sent.resources.length);
  });

  it('says that money is still tied up when another step used it after it was looked at, and sends nothing', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { shownFee: p.fee });
    // The same balance as before, as a second tab still has it.
    await expect(wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { shownFee: p.fee })).rejects.toMatchObject(refusal('tied'));
    const to = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as Hex };
    await expect(wallet.sendOut(usdt, toUnits('3', 18), to, bal.unspent, step)).rejects.toMatchObject(refusal('tied'));
    // Enough is left without it: nothing is in the way.
    const more = await owned(wallet, usdt, '20');
    await wallet.sendOut(usdt, toUnits('3', 18), to, [...bal.unspent, more], step, { shownFee: p.fee });
    expect(world.submitted).toHaveLength(2);
    expect(consumed(world.submitted[1]).map((c: any) => c.resource.rand_seed)).toEqual([more.randSeed]);
  });

  it('"all" follows a fee that moves while it is being worked out, and leaves a little room only when it never rests', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, pepe, '1000');
    const units = (n: string) => toUnits(n, 18);
    // First look 2, then the exact request costs 3, then 3 again: everything but 3 is sold.
    world.feeScript = [units('2'), units('3'), units('3')];
    expect(await wallet.prepareSwap(pepe, usdt, 'all', bal)).toMatchObject({ amount: units('997'), fee: units('3') });
    // The next time it begins with that one. A fee that fell is not overpaid.
    world.feeScript = [units('2'), units('2')];
    expect(await wallet.prepareSwap(pepe, usdt, 'all', bal)).toMatchObject({ amount: units('998'), fee: units('2') });
    // Never the same twice: 10% above the last one asked is kept back.
    world.feeScript = [units('3'), units('4'), units('5'), units('5')];
    expect(await wallet.prepareSwap(pepe, usdt, 'all', bal)).toMatchObject({ amount: units('994.5'), fee: units('5') });
    // More fee than money.
    world.fee = units('1000');
    await expect(wallet.prepareSwap(pepe, usdt, 'all', bal)).rejects.toMatchObject(refusal('nothingLeft'));
  });

  it('names the fee that is asked for after the yes, too, where AnomaPay takes more for a request of more records', async () => {
    const to = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as Hex };
    world.fee = toUnits('0.02', 18);
    world.feePerRecord = toUnits('0.005', 18);
    // One big piece. Two of which one is enough for the trade, but not for its fee. Many small ones.
    for (const [amount, pieces, wanted] of [['50', 1, '10'], ['20', 2, '10'], ['12', 12, '10']] as const) {
      const ten = toUnits(wanted, 18);
      const buyer = new Wallet(newSeed());
      const cash = await holding(buyer, usdt, amount, pieces);
      const p = await buyer.prepareSwap(usdt, pepe, ten, cash);
      expect(await buyer.swap(usdt, pepe, p.amount, p.quote, cash.unspent, step, { shownFee: p.fee })).toMatchObject({ fee: numberOf(p.fee, usdt) });
      const payer = new Wallet(newSeed());
      const purse = await holding(payer, usdt, amount, pieces);
      const s = await payer.prepareSend(usdt, ten, to, purse);
      expect(await payer.sendOut(usdt, s.amount, to, purse.unspent, step, { shownFee: s.fee })).toMatchObject({ fee: numberOf(s.fee, usdt) });
    }
    expect(world.submitted).toHaveLength(6);
    // Each further piece makes the fee so much larger that it needs one more: 1.89 with three pieces, 2.10 with four, 2.31 with five.
    world.fee = 0n;
    world.feePerRecord = toUnits('0.21', 18);
    const buyer = new Wallet(newSeed());
    const p = await buyer.prepareSwap(usdt, pepe, toUnits('2', 18), await holding(buyer, usdt, '12', 12));
    expect(p.fee).toBe(toUnits('2.31', 18));
  });

  it('asks twice about a fee only as long as it has no idea of it: in cash it knows about how much that is, and of a coin what was taken the last time', async () => {
    const wallet = new Wallet(newSeed());
    const units = (n: number) => toUnits(String(n), 18);
    const [cash, coins] = [await holding(wallet, usdt, '50'), await holding(wallet, pepe, '1000')];
    const asks = async (n: number | 'all', from = usdt) => {
      const before = [world.feeAsked, world.quoteAsked.length];
      const p = await wallet.prepareSwap(from, from === usdt ? pepe : usdt, n === 'all' ? n : units(n), from === usdt ? cash : coins);
      const [fees, quotes] = [world.feeAsked - before[0], world.quoteAsked.length - before[1]];
      expect(fees).toBe(quotes);
      return [p.amount, p.fee, fees];
    };
    expect(await asks(10)).toEqual([units(10), units(0.05), 1]);
    world.fee = units(0.08);
    expect(await asks(12)).toEqual([units(12), units(0.08), 1]);
    expect(await asks('all')).toEqual([units(49.92), units(0.08), 1]);
    // So little is left beside the amount that the last fee would not fit in. That is no reason to refuse it: the fee may be less by now.
    world.fee = units(0.01);
    expect(await asks(49.98)).toEqual([units(49.98), units(0.01), 2]);
    // Without a fee there is nothing to ask a second time.
    world.fee = 0n;
    expect(await asks(10)).toEqual([units(10), 0n, 2]);
    expect(await asks(10)).toEqual([units(10), 0n, 1]);
    // How much 0.03 USDT are in a coin, AnomaPay has to say.
    world.fee = units(2);
    expect(await asks('all', pepe)).toEqual([units(998), units(2), 2]);
    expect(await asks('all', pepe)).toEqual([units(998), units(2), 1]);
    expect(await asks(500, pepe)).toEqual([units(500), units(2), 1]);
    const other = new Wallet(newSeed());
    const theirs = await holding(other, pepe, '1000');
    const before = world.feeAsked;
    expect(await other.prepareSwap(pepe, usdt, units(500), theirs)).toMatchObject({ amount: units(500), fee: units(2) });
    expect(world.feeAsked - before).toBe(2);
    // The last fee was more than there is by now. That says nothing about the next one.
    world.fee = units(5);
    await wallet.prepareSwap(usdt, pepe, 'all', cash);
    world.fee = units(0.05);
    expect(await wallet.prepareSwap(usdt, pepe, 'all', await holding(wallet, usdt, '3'))).toMatchObject({ amount: units(2.95), fee: units(0.05) });
  });

  it('says of money that the last step ties up that it is tied up, and not that it is not there', async () => {
    const wallet = new Wallet(newSeed());
    const all = await holding(wallet, usdt, '50');
    // One piece of 50, and a trade for 10 is using it up: for a while nothing can be spent.
    const busy: Balances = { ...all, bySymbol: new Map(), unspent: [], settling: true };
    for (const wanted of [toUnits('10', 18), 'all', { amount: toUnits('10', 18), fee: world.fee }] as const) await expect(wallet.prepareSwap(usdt, pepe, wanted, busy)).rejects.toMatchObject(refusal('tied'));
    // A part of it is free, just enough for the trade and not for its fee.
    const some = await holding(wallet, usdt, '10');
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('10', 18), { ...some, owned: all.owned, settling: true })).rejects.toMatchObject(refusal('tied'));
    // Of more than there is, it is still said.
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('60', 18), busy)).rejects.toMatchObject(refusal('notEnough'));
    // What the trade makes is not listed yet, so nobody can say how much there is.
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('10', 18), { ...busy, owned: new Map(), torn: true })).rejects.toMatchObject(refusal('tied'));
    // An order from the chat hears the same.
    vi.spyOn(wallet, 'balances').mockResolvedValue({ ...busy, owned: new Map([['PEPE', toUnits('1000', 18)]]) });
    await expect(prepareOrder(wallet, { id: 'o1', side: 'sell', symbol: 'PEPE', sellAmount: '1000', expected: '0', status: 'pending', left: 60_000 })).rejects.toMatchObject(refusal('tied'));
  });

  it('refuses a swap the balance cannot cover, before anything is signed or sent', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '3');
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('5', 18), bal)).rejects.toMatchObject({ problem: { code: 'notEnough', coin: 'USDT', have: '3' } });
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal)).rejects.toMatchObject({ problem: { code: 'feeShort', fee: '0.05 USDT' } });
    await expect(wallet.prepareSwap(usdt, pepe, 0n, bal)).rejects.toMatchObject(refusal('badAmount'));
    world.quoteError = true;
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('1', 18), bal)).rejects.toMatchObject(refusal('noLiquidity'));
    expect(world.submitted).toEqual([]);
    expect(diagnostics()).toMatch(/ quotes: bebop=InsufficientLiquidity$/);
  });

  it('withdraws to a wallet address and sends to an AnomaPay address, and names the fee before anything is signed', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const to = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as Hex };
    const p = await wallet.prepareSend(usdt, toUnits('20', 18), to, bal);
    expect(p).toEqual({ amount: toUnits('20', 18), fee: toUnits('0.05', 18), rest: 0n, early: false, pieces: 1 });
    expect(world.submitted).toEqual([]);
    expect(await wallet.sendOut(usdt, p.amount, to, bal.unspent, step, { shownFee: p.fee })).toEqual({ txHash: '0xfeed', fee: 0.05 });
    expect(quantities(created(world.submitted[0]))).toEqual([toUnits('0.05', 18), toUnits('20', 18), toUnits('29.95', 18)]);
    expect(JSON.stringify(world.submitted[0]).toLowerCase()).toContain(to.address.slice(2));

    // Everything: what arrives plus the fee is exactly what was there.
    const friend = { kind: 'anomapay' as const, payAddress: new Wallet(newSeed()).payAddress };
    const next = await holding(wallet, usdt, '50');
    const all = await wallet.prepareSend(usdt, 'all', friend, next);
    expect(all).toEqual({ amount: toUnits('49.95', 18), fee: toUnits('0.05', 18), rest: 0n, early: false, pieces: 1 });
    let handed: Signed | undefined;
    await wallet.sendOut(usdt, all.amount, friend, next.unspent, step, { shownFee: all.fee, handing: async (r) => void (handed = r) });
    expect(quantities(created(world.submitted[1])).filter((q) => q > 0n)).toEqual([toUnits('0.05', 18), toUnits('49.95', 18)]);
    // Nothing comes back, so there is nothing to wait for.
    expect(handed!.made).toEqual([]);

    await expect(wallet.prepareSend(usdt, toUnits('50', 18), to, bal)).rejects.toMatchObject(refusal('feeShort'));
    await expect(wallet.prepareSend(usdt, toUnits('60', 18), to, bal)).rejects.toMatchObject(refusal('notEnough'));
    // Sending to one's own hidden account would only burn a fee; the official app refuses it too.
    const self = { kind: 'anomapay' as const, payAddress: wallet.payAddress };
    await expect(wallet.prepareSend(usdt, toUnits('1', 18), self, bal)).rejects.toMatchObject(refusal('ownAddress'));
    await expect(wallet.sendOut(usdt, toUnits('1', 18), self, bal.unspent, step)).rejects.toMatchObject(refusal('ownAddress'));
    // The same goes for one's own deposit address, and money sent to a contract or to nobody is gone for good.
    for (const [address, code] of [[wallet.depositAccount.address, 'ownAddress'], ['0x0000000000000000000000000000000000000000', 'deadEnd'], [usdt.address, 'deadEnd'], [PERMIT2, 'deadEnd']] as const) {
      const there = { kind: 'wallet' as const, address: address as Hex };
      await expect(wallet.prepareSend(usdt, toUnits('1', 18), there, bal), address).rejects.toMatchObject(refusal(code));
      await expect(wallet.sendOut(usdt, toUnits('1', 18), there, bal.unspent, step), address).rejects.toMatchObject(refusal(code));
    }
    expect(world.submitted).toHaveLength(2);
    expect(explain(new InsufficientResourcesError(5n, 3n), 'en')).toContain('not enough');
  });

  it('a line that breaks while the request is handed over is "not known", never "failed"; a refusal is a refusal', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    const send = () => wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { shownFee: p.fee, accepted: () => taken++ }).catch((x) => x);
    let taken = 0;

    world.submit = 400;
    expect(await send()).toMatchObject({ name: 'ApiError', status: 400 });
    expect(wallet.usable(bal.unspent).settling).toBe(false);

    // It did arrive, but the answer was lost. Offering the same money again could spend it twice.
    for (const how of ['broken', 'mute', 408, 502] as const) {
      const again = new Wallet(newSeed());
      const theirs = await holding(again, usdt, '50');
      world.submit = how;
      const e = await again.swap(usdt, pepe, p.amount, p.quote, theirs.unspent, step, { shownFee: p.fee }).catch((x) => x);
      expect(e).toBeInstanceOf(PendingError);
      // Whether AnomaPay has it is not known, and so not claimed.
      expect(explain(e, 'en')).toMatch(/It may or may not have reached AnomaPay\. .*do not repeat this now/);
      expect(again.usable(theirs.unspent)).toEqual({ usable: [], settling: true, torn: false });
    }
    expect(taken).toBe(0);
  });

  it('hands nothing over when that is not allowed after all, and the money stays free', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    const accepted = vi.fn();
    const no = wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { shownFee: p.fee, accepted, handing: async () => Promise.reject(new Error('taken')) });
    await expect(no).rejects.toThrow('taken');
    expect([world.submitted, accepted.mock.calls]).toEqual([[], []]);
    expect(wallet.usable(bal.unspent)).toEqual({ usable: bal.unspent, settling: false, torn: false });
  });

  it('keeps the money of a request tied up as long as AnomaPay is at it, and lets go of it when nobody has heard of it for ten minutes', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 20, pause: 5 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.outcome = { status: 'proofGeneration' };
    let handed!: Signed;
    await expect(wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, { handing: async (r) => void (handed = r) })).rejects.toBeInstanceOf(PendingError);
    const at = Date.now();
    vi.useFakeTimers({ now: at, toFake: ['Date'] });
    try {
      for (const minutes of [9, 18, 27]) {
        vi.setSystemTime(at + minutes * 60_000);
        await expect(wallet.outcome({ requestId: 'req-1', ...handed, at }, step)).rejects.toBeInstanceOf(PendingError);
        expect(wallet.usable(bal.unspent).usable, `after ${minutes} minutes`).toEqual([]);
      }
      vi.setSystemTime(at + 38 * 60_000);
      expect(wallet.usable(bal.unspent).usable).toEqual(bal.unspent);
    } finally {
      vi.useRealTimers();
    }
  });

  it('names a request before handing it over, so that another opening of the app can find out how it ended', async () => {
    const kept = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
    try {
      const wallet = new Wallet(newSeed());
      wallet.patience = { total: 40, pause: 5 };
      const bal = await holding(wallet, usdt, '50');
      const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
      world.outcome = { status: 'pending' };
      let handed: Signed | undefined;
      const e = await wallet
        .swap(usdt, pepe, p.amount, p.quote, bal.unspent, step, {
          handing: async (r) => {
            // Written down while AnomaPay knows nothing of it yet: afterwards could be too late.
            await new Promise((ok) => setTimeout(ok, 5));
            expect(world.submitted).toEqual([]);
            handed = r;
          },
        })
        .catch((x) => x);
      expect(e).toBeInstanceOf(PendingError);

      // The app is opened again. It knows that the money is on its way, and asks with what was written down.
      const again = new Wallet(wallet.seed);
      again.patience = { total: 5000, pause: 2 };
      expect(again.usable(bal.unspent)).toEqual({ usable: [], settling: true, torn: false });
      const open = new Map(kept);
      world.outcome = { status: 'completed', transactionHash: '0xfeed' };
      expect(await again.outcome({ requestId: 'req-1', ...handed!, at: Date.now() }, step)).toEqual({ txHash: '0xfeed' });
      const made = madeFor(world.submitted[0], bal.unspent[0]);
      expect(again.usable([])).toEqual({ usable: [], settling: true, torn: true });
      expect(again.usable(made)).toEqual({ usable: made, settling: false, torn: false });

      // Had it failed, the money would be free again at once, unless a later request has taken it by then.
      open.forEach((v, k) => kept.set(k, v));
      [...kept.keys()].filter((k) => !open.has(k)).forEach((k) => kept.delete(k));
      const other = new Wallet(wallet.seed);
      other.patience = again.patience;
      world.outcome = { status: 'failed', error: 'slippage' };
      await expect(other.outcome({ requestId: 'req-1', ...handed!, at: Date.now(), held: handed!.used }, step)).rejects.toMatchObject(refusal('failed'));
      expect(other.usable(bal.unspent)).toEqual({ usable: [], settling: true, torn: false });
      await expect(other.outcome({ requestId: 'req-1', ...handed!, at: Date.now() }, step)).rejects.toMatchObject(refusal('failed'));
      expect(other.usable(bal.unspent)).toEqual({ usable: bal.unspent, settling: false, torn: false });
      // Also in the window it was sent from, if that is another one.
      expect(wallet.usable(bal.unspent)).toEqual({ usable: bal.unspent, settling: false, torn: false });
    } finally {
      vi.stubGlobal('localStorage', undefined);
    }
  });

  it('knows how much one request can carry when the money lies in many small pieces', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '60', 60);
    // 50 records at most, 6 of them for the trade itself: 44 pieces of 1 USDT.
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('50', 18), bal)).rejects.toMatchObject({ problem: { code: 'manyPieces', most: '44 USDT' } });
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('44', 18), bal)).rejects.toMatchObject({ problem: { code: 'manyPieces', most: '43.95 USDT' } });
    const all = await wallet.prepareSwap(usdt, pepe, 'all', bal);
    expect(all).toMatchObject({ amount: toUnits('43.95', 18), fee: toUnits('0.05', 18), rest: toUnits('16', 18), pieces: 44 });
    // The fee is paid out of pieces, too.
    expect((await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal)).pieces).toBe(4);
    await wallet.swap(usdt, pepe, all.amount, all.quote, bal.unspent, step, { shownFee: all.fee });
    expect(consumed(world.submitted[0]).filter((c: any) => !c.resource.is_ephemeral)).toHaveLength(44);
    expect(world.submitted[0].resources.length * 2).toBeLessThanOrEqual(2 * 50);
    // A payment has fewer records of its own, so it reaches further.
    const to = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as Hex };
    expect(await wallet.prepareSend(usdt, 'all', to, bal)).toMatchObject({ amount: toUnits('46.95', 18), rest: toUnits('13', 18) });
    // BNB that is unwrapped on its way takes one more of them.
    const wbnb = findToken(chain, 'WBNB')!;
    const bnb = await holding(wallet, wbnb, '60', 60);
    const plain = { ...to, plain: true } as const;
    expect([(await wallet.prepareSend(wbnb, 'all', to, bnb)).pieces, (await wallet.prepareSend(wbnb, 'all', plain, bnb)).pieces]).toEqual([47, 46]);
    // With what comes back that is as many as AnomaPay takes.
    const { amount, fee } = await wallet.prepareSend(wbnb, toUnits('45.5', 18), plain, bnb);
    await wallet.sendOut(wbnb, amount, plain, bnb.unspent, step, { shownFee: fee });
    expect(world.submitted.at(-1).resources).toHaveLength(50);
  }, 60_000);

  it('signs nothing for more than the fee that was shown, and keeps the amount and the fee when only the price is asked anew', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    vi.spyOn(wallet, 'balances').mockResolvedValue(bal);
    const p = await prepareTrade(wallet, 'buy', 'PEPE', toUnits('3', 18));
    expect(p).toMatchObject({ sellAmount: toUnits('3', 18), fee: toUnits('0.05', 18) });

    // A twentieth more is still within what AnomaPay accepts: what was said yes to stays as it is.
    world.fee = toUnits('0.052', 18);
    expect(await renew(wallet, p)).toMatchObject({ sellAmount: p.sellAmount, fee: p.fee });
    // Up to a tenth more is borne.
    world.fee = toUnits('0.054', 18);
    expect(await renew(wallet, p)).toMatchObject({ sellAmount: p.sellAmount, fee: toUnits('0.054', 18) });
    // It rises once more before the signature. What was seen stays the measure, so this is too much.
    const later = await renew(wallet, p);
    world.fee = toUnits('0.059', 18);
    await expect(executeTrade(wallet, { ...later, fee: p.fee }, step)).rejects.toBeInstanceOf(FeeRose);
    // Beyond that the person is asked again.
    world.fee = toUnits('0.2', 18);
    await expect(renew(wallet, p)).rejects.toBeInstanceOf(FeeRose);
    await expect(executeTrade(wallet, p, step)).rejects.toBeInstanceOf(FeeRose);
    expect(explain(await executeTrade(wallet, p, step).catch((x) => x), 'en')).toMatch(/fee/i);
    expect(world.submitted).toEqual([]);

    // Everything was sold, and now the fee no longer fits: that is a new question too, not a smaller amount.
    world.fee = toUnits('0.05', 18);
    const all = await prepareTrade(wallet, 'buy', 'PEPE', 'all');
    expect(all.sellAmount).toBe(toUnits('49.95', 18));
    world.fee = toUnits('0.054', 18);
    await expect(renew(wallet, all)).rejects.toBeInstanceOf(FeeRose);
    // Another window has used the money in the meantime.
    vi.spyOn(wallet, 'balances').mockResolvedValue(await holding(wallet, usdt, '3'));
    await expect(renew(wallet, p)).rejects.toMatchObject(refusal('notEnough'));
  });

  it('asks for AnomaPay’s settings once an hour, and goes on with the older ones when there is no answer', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      const wallet = new Wallet(newSeed());
      const first = await wallet.chain();
      vi.setSystemTime(Date.now() + 59 * 60_000);
      expect(await wallet.chain()).toBe(first);
      expect(world.settingsAsked).toBe(1);
      vi.setSystemTime(Date.now() + 2 * 60_000);
      world.settingsStatus = 503;
      for (let i = 0; i < 3; i++) expect(await wallet.chain()).toBe(first);
      expect(world.settingsAsked).toBe(2);
      vi.setSystemTime(Date.now() + 61_000);
      expect(await wallet.chain()).toBe(first);
      vi.setSystemTime(Date.now() + 61_000);
      world.settingsStatus = 200;
      await wallet.chain();
      vi.setSystemTime(Date.now() + 59 * 60_000);
      await wallet.chain();
      expect(world.settingsAsked).toBe(4);
      // A clock that was ahead and is put right does not keep old ones alive.
      vi.setSystemTime(Date.now() - 5 * 3600_000);
      await wallet.chain();
      expect(world.settingsAsked).toBe(5);
    } finally {
      vi.useRealTimers();
    }
  });

  it('moves no money through contracts it does not know before the person has said yes to just these', async () => {
    const kept = new Map<string, string>();
    vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
    try {
      const named = (forwarderAddress: string) => ({ configurations: [{ ...SNAPSHOT.configurations[0], forwarderAddress }] });
      const [first, second] = [`0x${'66'.repeat(20)}`, `0x${'77'.repeat(20)}`];
      const to = { kind: 'wallet' as const, address: '0x1111111111111111111111111111111111111111' as Hex };
      const steps = (w: Wallet, bal: Balances) => [
        () => w.prepareSwap(usdt, pepe, toUnits('3', 18), bal),
        () => w.prepareSend(usdt, toUnits('3', 18), to, bal),
        () => w.sendOut(usdt, toUnits('3', 18), to, bal.unspent, step),
        () => w.deposit(usdt, toUnits('3', 18), step),
      ];
      const seed = newSeed();
      const wallet = new Wallet(seed);
      const bal = await holding(wallet, usdt, '50');
      const priced = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
      const stranger = new Wallet(seed);
      world.settings = named(first);
      world.deposit = { token: toUnits('3', 18), gas: 10n ** 18n, allowance: 0n };
      const before = [world.quoteAsked.length, world.questions.length];
      const no = { problem: { code: 'newContracts', contracts: `forwarderAddress ${first}` } };
      for (const act of [...steps(stranger, bal), () => stranger.swap(usdt, pepe, priced.amount, priced.quote, bal.unspent, step)]) await expect(act()).rejects.toMatchObject(no);
      expect([world.quoteAsked.length, world.questions.length, world.submitted.length, world.rawSent.length]).toEqual([...before, 0, 0]);
      // Looking is not signing: the balance is there.
      await expect(stranger.balances()).resolves.toMatchObject({ of: stranger.payAddress });
      expect(explain(stranger.settings.objection(await stranger.chain()), 'en')).toMatch(/new programs to hold your money, and this version of the app does not know them/);

      stranger.settings.agree(`forwarderAddress ${first}`);
      await expect(stranger.prepareSwap(usdt, pepe, toUnits('3', 18), bal)).resolves.toMatchObject({ amount: toUnits('3', 18) });
      // One yes is enough for these, also after the app was opened anew. Others are a new question.
      const again = new Wallet(seed);
      expect(again.settings.objection(await again.chain())).toBeUndefined();
      world.settings = named(second);
      const third = new Wallet(seed);
      for (const act of steps(third, bal)) expect(contractsIn(await act().catch((e) => e))).toBe(`forwarderAddress ${second}`);
      expect([new Trouble({ code: 'paused' }), new Error('no'), undefined].map(contractsIn)).toEqual([undefined, undefined, undefined]);

      // A browser that keeps nothing asks again next time, and not at every step.
      vi.stubGlobal('localStorage', undefined);
      const forgetful = new Wallet(seed);
      forgetful.settings.agree(`forwarderAddress ${second}`);
      expect(forgetful.settings.objection(await forgetful.chain())).toBeUndefined();
    } finally {
      vi.unstubAllGlobals();
      vi.stubGlobal('fetch', standIn);
    }
  });

  it('shows the balance and moves nothing while AnomaPay has switched the chain off, and looks again soon', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      const wallet = new Wallet(newSeed());
      const bal = await holding(wallet, usdt, '50');
      world.settings = { configurations: [{ ...SNAPSHOT.configurations[0], enabled: false, tokens: [] }] };
      await expect(wallet.balances()).resolves.toMatchObject({ of: wallet.payAddress });
      const look = () => wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
      await expect(look()).rejects.toMatchObject(refusal('paused'));
      expect(explain(await look().catch((e) => e), 'ko')).toMatch(/멈춰 두었습니다\. 돈은 그대로 있습니다/);
      world.settings = SNAPSHOT;
      await expect(look()).rejects.toMatchObject(refusal('paused'));
      vi.setSystemTime(Date.now() + 61_000);
      await expect(look()).resolves.toMatchObject({ amount: toUnits('3', 18) });
      expect(world.settingsAsked).toBe(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it('goes on with what it knew when AnomaPay answers nonsense, and has words for it when it knew nothing', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      const wallet = new Wallet(newSeed());
      const first = await wallet.chain();
      vi.setSystemTime(Date.now() + 3601_000);
      world.settings = { configurations: [{ ...SNAPSHOT.configurations[0], tokens: [] }] };
      expect(await wallet.chain()).toBe(first);
      const lost = await new Wallet(newSeed()).chain().catch((e) => e);
      expect([explain(lost, 'en'), explain(lost, 'ko')]).toEqual([expect.stringMatching(/something this app cannot read\. Your money is where it was/), expect.stringMatching(/응답을 읽을 수 없습니다\. 돈은 그대로 있습니다/)]);
      // A page that says "back soon" instead of an answer.
      vi.stubGlobal('fetch', async () => new Response('<h1>Back soon</h1>', { status: 200 }));
      expect(explain(await new Wallet(newSeed()).chain().catch((e) => e), 'en')).toMatch(/AnomaPay’s server has a problem right now/);
    } finally {
      vi.stubGlobal('fetch', standIn);
      vi.useRealTimers();
    }
  });

  describe('looking at the balance', () => {
    let kept: Map<string, string>;
    beforeEach(() => {
      kept = new Map();
      vi.stubGlobal('localStorage', { getItem: (k: string) => kept.get(k) ?? null, setItem: (k: string, v: string) => void kept.set(k, v), removeItem: (k: string) => void kept.delete(k) });
      vi.useFakeTimers();
    });
    afterEach(() => {
      vi.useRealTimers();
      vi.unstubAllGlobals();
      vi.stubGlobal('fetch', standIn);
    });
    const NEW = { ...pepe, symbol: 'NEWCOIN', address: `0x${'5a'.repeat(20)}` };
    const withNew = { configurations: [{ ...SNAPSHOT.configurations[0], tokens: [...SNAPSHOT.configurations[0].tokens, NEW] }] };
    const names = (b: Balances) => b.chain.tokens.map((t) => t.symbol);
    /** What has become of it after so long (milliseconds). */
    const after = async <T>(ms: number, work: Promise<T>) => {
      let came: T | undefined;
      void work.then((x) => (came = x), () => undefined);
      await vi.advanceTimersByTimeAsync(ms);
      return came;
    };

    it('goes by the settings that AnomaPay has named before while its payment server has trouble, and moves no money by them', async () => {
      world.settings = withNew;
      await new Wallet(newSeed()).chain();
      expect(JSON.parse(kept.get('settings-v1')!)).toMatchObject({ at: Date.now(), chain: { chain: 'bsc' } });
      for (const status of [503, 500, 404, 429]) {
        const wallet = new Wallet(newSeed());
        world.settingsStatus = status;
        const bal = await wallet.balances();
        expect(names(bal), String(status)).toContain('NEWCOIN');
        expect(bal.silent, String(status)).toMatchObject({ status });
        await expect(wallet.prepareSwap(usdt, pepe, toUnits('3', 18), await holding(wallet, usdt, '50')), String(status)).rejects.toMatchObject({ status });
        await expect(wallet.deposit(usdt, 1n, step), String(status)).rejects.toMatchObject({ status });
        // It is well again: that is known with the next question.
        world.settingsStatus = 200;
        expect((await wallet.balances()).silent, String(status)).toBeUndefined();
      }
      // An answer that makes no sense is one of these, too.
      world.settings = {};
      expect((await new Wallet(newSeed()).balances()).silent).toMatchObject({ name: 'OddSettings' });
    });

    it('waits three seconds for the settings of today, and once only', async () => {
      world.settings = withNew;
      await new Wallet(newSeed()).chain();
      world.settings = SNAPSHOT;
      let say = () => {};
      world.settingsHeld = new Promise((ok) => (say = ok));
      const wallet = new Wallet(newSeed());
      const first = wallet.balances();
      expect(await after(2_900, first)).toBeUndefined();
      const early = (await after(200, first))!;
      // Nobody has said that anything is wrong: the answer is only late.
      expect([names(early).includes('NEWCOIN'), early.silent]).toEqual([true, undefined]);
      expect((await after(50, wallet.balances()))?.chain).toBe(early.chain);
      // It comes after all. From then on it is what counts, and it was asked for once.
      say();
      expect(findToken((await after(50, wallet.balances()))!.chain, 'NEWCOIN')?.swapProviders).toEqual([]);
      expect(world.settingsAsked).toBe(2);
      // In time it is taken at once.
      world.settings = withNew;
      const [other, start] = [new Wallet(newSeed()), Date.now()];
      world.settingsHeld = new Promise((ok) => setTimeout(ok, 2_000));
      const late = other.balances().then((b) => [Date.now() - start, findToken(b.chain, 'NEWCOIN')?.swapProviders.length]);
      await vi.advanceTimersByTimeAsync(2_500);
      expect(await late).toEqual([2_000, 1]);
      // One that never comes is a failure in the end, and is said as one.
      world.settingsHeld = new Promise(() => undefined);
      const third = new Wallet(newSeed());
      await after(3_100, third.balances());
      await vi.advanceTimersByTimeAsync(20_000);
      expect((await after(3_100, third.balances()))?.silent).toMatchObject({ name: 'NoAnswer' });
    });

    it('goes on knowing a coin that was on the list an hour ago', async () => {
      const wallet = new Wallet(newSeed());
      world.settings = withNew;
      expect(findToken(await wallet.chain(), 'NEWCOIN')?.swapProviders).not.toEqual([]);
      world.settings = SNAPSHOT;
      vi.setSystemTime(Date.now() + 61 * 60_000);
      expect(findToken(await wallet.chain(), 'NEWCOIN')?.swapProviders).toEqual([]);
    });

    it('is possible with the settings that came with this app when AnomaPay has never been heard of on this phone, and is slow or silent', async () => {
      world.settingsHeld = new Promise((ok) => setTimeout(ok, 9_000));
      const first = new Wallet(newSeed()).balances();
      expect(await after(2_900, first)).toBeUndefined();
      expect(await after(200, first)).toMatchObject({ silent: undefined, chain: chainOf(SNAPSHOT) });
      world.settingsHeld = undefined;
      world.settingsStatus = 503;
      kept.delete('settings-v1');
      // Nor is anything lost by what somebody else may have left under the name of ours.
      for (const odd of [undefined, '', 'x', '5', '{"at":1}', '{"at":1,"chain":5}']) {
        if (odd !== undefined) kept.set('settings-v1', odd);
        world.readWith = [];
        const wallet = new Wallet(newSeed());
        expect(await wallet.balances(), odd).toMatchObject({ of: wallet.payAddress, silent: { status: 503 }, chain: chainOf(SNAPSHOT) });
        expect(world.readWith.length, odd).toBeGreaterThan(0);
        // Looking is all that they are good for.
        await expect(wallet.quote(usdt, pepe, toUnits('3', 18)), odd).rejects.toMatchObject({ status: 503 });
      }
    });

    it('is not possible where AnomaPay turns the region away, whether or not it had ever been heard of', async () => {
      world.settingsStatus = 451;
      world.readWith = [];
      await expect(new Wallet(newSeed()).balances()).rejects.toMatchObject({ regionBlocked: true });
      expect(world.readWith).toEqual([]);
      world.settingsStatus = 200;
      await new Wallet(newSeed()).chain();
      world.settingsStatus = 451;
      await expect(new Wallet(newSeed()).balances()).rejects.toMatchObject({ regionBlocked: true });
      // Slowly said is said all the same.
      let say = () => {};
      world.settingsHeld = new Promise((ok) => (say = ok));
      const wallet = new Wallet(newSeed());
      const looked = await after(3_100, wallet.balances());
      expect([looked?.of, looked?.silent]).toEqual([wallet.payAddress, undefined]);
      say();
      await vi.advanceTimersByTimeAsync(10);
      await expect(wallet.balances()).rejects.toMatchObject({ regionBlocked: true });
    });

    it('is asked for at the same time as the settings where AnomaPay has answered this phone before, and only after them where it has not', async () => {
      let say = () => {};
      const asked = async () => {
        world.settingsHeld = new Promise((ok) => (say = ok));
        world.readWith = [];
        const looked = new Wallet(newSeed()).balances();
        await vi.advanceTimersByTimeAsync(50);
        const early = world.readWith.length > 0;
        say();
        await vi.advanceTimersByTimeAsync(50);
        return [early, (await looked).silent, world.readWith.length > 0];
      };
      // It may be turning this place away. Then nothing else is wanted from it.
      expect(await asked()).toEqual([false, undefined, true]);
      expect(await asked()).toEqual([true, undefined, true]);
    });

    it('keeps the settings as they are while AnomaPay says the same, with all that was found out by them', async () => {
      const first = await new Wallet(newSeed()).chain();
      const wallet = new Wallet(newSeed());
      const { likely } = wallet;
      expect(likely).toEqual(first);
      expect(await wallet.chain()).toBe(likely);
      world.settings = withNew;
      vi.setSystemTime(Date.now() + 61 * 60_000);
      const next = await wallet.chain();
      expect(findToken(next, 'NEWCOIN')).toBeDefined();
      expect(wallet.likely).toBe(next);
    });

    it('does not believe a reading that shows less of the account than one before', async () => {
      const wallet = new Wallet(newSeed());
      const note = `seen-v1-${wallet.payAddress.slice(-12)}`;
      await wallet.balances();
      expect(JSON.parse(kept.get(note)!)).toEqual({ made: 0, used: 0 });
      // There were five records of it, two of them used up. The server says now that there is none.
      kept.set(note, JSON.stringify({ made: 5, used: 2 }));
      const no = await wallet.balances().catch((e) => e);
      expect(no).toMatchObject(refusal('forgetful'));
      expect([explain(no, 'en'), explain(no, 'ko')]).toEqual([expect.stringMatching(/not showing all of your account right now\. Nothing is lost\. Your money is where it was\./), expect.stringMatching(/내역을 다 보여 주지 않습니다\. 없어진 것은 없습니다\. 돈은 그대로 있습니다\./)]);
      expect(JSON.parse(kept.get(note)!)).toEqual({ made: 5, used: 2, less: [0, 0], lessSince: now() });
      // Nor after a week: an account that has had all this does not have nothing.
      vi.setSystemTime(Date.now() + 7 * 86_400_000);
      await expect(wallet.balances()).rejects.toMatchObject(refusal('forgetful'));
      // Of a first deposit the block may have been replaced. After a day that is taken for the truth.
      kept.set(note, JSON.stringify({ made: 1, used: 0 }));
      await expect(wallet.balances()).rejects.toMatchObject(refusal('forgetful'));
      vi.setSystemTime(Date.now() + 23 * 3600_000);
      await expect(wallet.balances()).rejects.toMatchObject(refusal('forgetful'));
      vi.setSystemTime(Date.now() + 3600_000);
      await expect(wallet.balances()).resolves.toMatchObject({ of: wallet.payAddress });
      expect(JSON.parse(kept.get(note)!)).toEqual({ made: 0, used: 0 });
      // Whatever else stands there is no note.
      for (const odd of ['x', '5', 'null', '{}', '{"made":"5","used":2}', '{"made":5}', '{"made":5,"used":2,"lessSince":"soon"}', '{"made":5,"used":2,"less":3}']) {
        kept.set(note, odd);
        await expect(wallet.balances(), odd).resolves.toMatchObject({ of: wallet.payAddress });
      }
    });

    describe('when the reading server shows what a trade has made, and not what it has used up', () => {
      const MINUTE = 60_000;
      const units = (b: Balances) => Object.fromEntries(b.bySymbol);
      /** A record as the reading server lists it: encrypted for its account, and with the transaction that made it. */
      const lists = (wallet: Wallet, r: AppResource, hash: string | undefined, at: number) => ({ resource_payload: { blob: sealed(r, { forwarder: r.forwarder as Hex, token: r.erc20TokenAddress as Hex }, wallet.keyring.encryptionKeyPair.publicKey) }, transaction_hash: hash, transaction_timestamp: at / 1000 });
      const marks = (wallet: Wallet, r: AppResource, hash: string, at: number) => ({ tag: Resource.decode(r).nullifier(new NullifierKey(hexToBytes(viewKeysOf(wallet.keyring).nullifierKey))).toHex(), transaction_hash: hash, timestamp: at / 1000 });

      /** An account with 50 USDT buys PEPE for 10. What the trade has made is listed, and nothing is marked as used. */
      async function bought() {
        const seed = newSeed();
        const wallet = new Wallet(seed);
        wallet.patience = { total: 5000, pause: 1 };
        const coin = await owned(wallet, usdt, '50');
        world.listed = [lists(wallet, coin, 'a1', Date.now() - 60 * MINUTE)];
        const before = await wallet.balances();
        expect(units(before)).toEqual({ USDT: toUnits('50', 18) });
        vi.useRealTimers();
        const p = await wallet.prepareSwap(usdt, pepe, toUnits('10', 18), before);
        await wallet.swap(usdt, pepe, p.amount, p.quote, before.unspent, step);
        vi.useFakeTimers();
        const at = Date.now();
        const arrives = () => {
          for (const { resource } of getOwnedCreatedResources(getCreatedResources(fromWire(world.submitted[0])), wallet.keyring.encryptionKeyPair.publicKey)) {
            const token = resource.labelRef === coin.labelRef ? usdt : pepe;
            world.listed.push(lists(wallet, { ...coin, ...resource, erc20TokenAddress: token.address as Hex }, 'b2', at));
          }
        };
        const got = BigInt(p.quote.minBuyAmount);
        return { seed, wallet, coin, at, arrives, right: { USDT: toUnits('39.95', 18), PEPE: got }, wrong: { USDT: toUnits('89.95', 18), PEPE: got } };
      }

      it('knows from its own request that the money is gone, for as long as that lasts and after a new start, too', async () => {
        const { seed, wallet, coin, at, arrives, right } = await bought();
        // Nothing of it is there to read yet: what was used up is left out, and something is still missing.
        expect(await wallet.balances()).toMatchObject({ settling: true, torn: true, unspent: [] });
        arrives();
        for (const [phone, later] of [[wallet, 0], [new Wallet(seed), 0], [wallet, 11], [new Wallet(seed), 11], [new Wallet(seed), 20 * 60]] as const) {
          vi.setSystemTime(at + later * MINUTE);
          const bal = await phone.balances();
          expect([units(bal), bal.settling, bal.torn, bal.unspent.length], String(later)).toEqual([right, false, false, 2]);
          // And the past has a trade in it, not two gifts.
          expect(bal.past.map((s) => s.kind)).toEqual(['in', 'trade']);
          expect(bal.past[1]).toMatchObject({ hash: '0xb2', at, paid: { symbol: 'USDT', amount: expect.closeTo(10.05, 9) }, got: { symbol: 'PEPE' } });
          expect(bal.costs.get('PEPE')).toBeCloseTo(10.05, 9);
        }
        // The server's own word, once it comes, says the same.
        world.used = [marks(wallet, coin, 'b2', at)];
        expect(units(await new Wallet(seed).balances())).toEqual(right);
      });

      it('misses what a finished trade has made until it is listed, however long that takes', async () => {
        const { seed, wallet, coin, at, arrives, right } = await bought();
        // The other way round: what was used up is marked at once.
        world.used = [marks(wallet, coin, 'b2', at)];
        for (const [phone, later] of [[wallet, 0], [new Wallet(seed), 4], [wallet, 30], [new Wallet(seed), 20 * 60]] as const) {
          vi.setSystemTime(at + later * MINUTE);
          // Not "nothing in here": something is still to come. And no payment of 50 USDT, which is what it looks like so far.
          const bal = await phone.balances();
          expect(bal, String(later)).toMatchObject({ settling: true, torn: true, unspent: [] });
          expect(bal.past.map((s) => s.kind), String(later)).toEqual(['in']);
        }
        arrives();
        const bal = await wallet.balances();
        expect([units(bal), bal.settling, bal.torn, bal.past.map((s) => s.kind)]).toEqual([right, false, false, ['in', 'trade']]);
      });

      it('counts no money that AnomaPay’s contract has never made, however well it reads, and says that there is some', async () => {
        const wallet = new Wallet(newSeed());
        const [real, change, forged] = [await owned(wallet, usdt, '50'), await owned(wallet, usdt, '7'), await owned(wallet, usdt, '500')];
        const at = Date.now() - 60 * MINUTE;
        world.listed = [lists(wallet, real, 'a1', at), lists(wallet, change, 'a1', at), lists(wallet, forged, 'b2', at)];
        // What the contract has written down for the last one is not what is written in it.
        const made = (...marks: string[]) => slipOf(chain.protocolAdapterAddress, marks);
        const asked: string[] = [];
        const slips: Record<string, object> = { '0xa1': made(...[real, change].map((r) => Resource.decode(r).commitment().toHex())), '0xb2': made('f'.repeat(64)) };
        world.receipts = new Proxy(slips, { get: (all, hash: string) => (asked.push(hash), all[hash]) });
        const [bal] = await Promise.all([wallet.balances(), wallet.balances()]);
        expect([units(bal), bal.unspent.length]).toEqual([{ USDT: toUnits('57', 18) }, 2]);
        expect(bal.past.map((s) => [s.kind, s.got])).toEqual([['in', { symbol: 'USDT', amount: 57 }]]);
        expect(bal.invented).toEqual([{ symbol: 'USDT', amount: 500 }]);
        // Of each transaction AnomaPay's node is asked once, however many records it has made and whoever wants to know at the same time.
        expect(asked.sort()).toEqual(['0xa1', '0xb2']);
      });

      it('asks once more what the contract has written down when AnomaPay’s node did not know it yet', async () => {
        const wallet = new Wallet(newSeed());
        world.listed = [lists(wallet, await owned(wallet, usdt, '500'), 'b2', Date.now() - 60 * MINUTE)];
        expect(units(await wallet.balances())).toEqual({ USDT: toUnits('500', 18) });
        world.receipts = { '0xb2': slipOf(chain.protocolAdapterAddress, ['f'.repeat(64)]) };
        const bal = await wallet.balances();
        expect([units(bal), bal.invented]).toEqual([{}, [{ symbol: 'USDT', amount: 500 }]]);
      });

      it('waits ten minutes for the other half when AnomaPay has not said yet that its own request went through: another phone may have used the money', async () => {
        const { seed, wallet, coin, at } = await bought();
        world.used = [marks(wallet, coin, 'd4', at)];
        // The app was closed before the answer came: it knows only what it has handed over.
        for (const x of ['coming', 'gone']) kept.delete(`${x}-v1-${wallet.payAddress.slice(-12)}`);
        for (const [later, torn, past] of [[0, true, ['in']], [9, true, ['in']], [11, false, ['in', 'out']]] as const) {
          vi.setSystemTime(at + later * MINUTE);
          const bal = await new Wallet(seed).balances();
          expect([bal.settling, bal.torn, bal.past.map((s) => s.kind)], String(later)).toEqual([torn, torn, past]);
        }
        // A request that has made nothing for this account, such as a payment of everything, is whole with that.
        const note = `handed-v1-${wallet.payAddress.slice(-12)}`;
        kept.set(note, JSON.stringify([{ used: [recordId(coin)], made: [] }]));
        vi.setSystemTime(at);
        const all = await new Wallet(seed).balances();
        expect([all.settling, all.past.map((s) => s.kind)]).toEqual([false, ['in', 'out']]);
      });

      it('misses nothing of a trade whose money was meant for another one first, which AnomaPay had turned down', async () => {
        const { seed, wallet, coin, at, arrives, right } = await bought();
        const note = `handed-v1-${wallet.payAddress.slice(-12)}`;
        kept.set(note, JSON.stringify([{ used: [recordId(coin)], made: ['never made', 'nor this'] }, ...JSON.parse(kept.get(note)!)]));
        world.used = [marks(wallet, coin, 'b2', at)];
        arrives();
        const bal = await new Wallet(seed).balances();
        expect([units(bal), bal.settling, bal.torn, bal.past.map((s) => s.kind)]).toEqual([right, false, false, ['in', 'trade']]);
      });

      it('has nothing left to miss when another phone has used up the new ones since', async () => {
        const { wallet, coin, at, arrives } = await bought();
        arrives();
        const made = getOwnedCreatedResources(getCreatedResources(fromWire(world.submitted[0])), wallet.keyring.encryptionKeyPair.publicKey).map(({ resource }) => ({ ...coin, ...resource }) as AppResource);
        world.used = [marks(wallet, coin, 'b2', at), ...made.map((r) => marks(wallet, r, 'c3', at + MINUTE))];
        vi.setSystemTime(at + 2 * MINUTE);
        expect(await wallet.balances()).toMatchObject({ settling: false, torn: false, unspent: [] });
      });

      it('goes by the later one of two windows that have used the same piece', async () => {
        const { seed, wallet, coin, at } = await bought();
        const other = new Wallet(seed);
        other.patience = { total: 20, pause: 5 };
        vi.setSystemTime(at + 9 * MINUTE);
        const note = `spent-v1-${wallet.payAddress.slice(-12)}`;
        kept.set(note, JSON.stringify({ [recordId(coin)]: now() }));
        vi.setSystemTime(at + 12 * MINUTE);
        expect(wallet.usable([coin]).usable).toEqual([]);
      });

      it('opens no record twice, however often it looks', async () => {
        const { wallet, arrives, right } = await bought();
        arrives();
        const opens = vi.spyOn(ResourceWithLabel, 'fromEncrypted');
        // Two are new: the coin, and what was left of the money. What there was before the trade is known.
        for (const _ of [1, 2, 3]) {
          expect(units(await wallet.balances())).toEqual(right);
          expect(opens).toHaveBeenCalledTimes(2);
        }
      });

      it('names no cost for a coin of which there is more than its past tells', async () => {
        const { wallet, at, arrives } = await bought();
        arrives();
        vi.setSystemTime(at + 11 * MINUTE);
        expect((await wallet.balances()).costs.get('PEPE')).toBeCloseTo(10.05, 9);
        // One more record of it. The server does not say which transaction it came with.
        world.listed.push(lists(wallet, await owned(wallet, pepe, '1000'), undefined, at));
        const bal = await wallet.balances();
        expect(bal.unspent).toHaveLength(3);
        expect(bal.costs.has('PEPE')).toBe(false);
      });

      it('knows it in a browser that keeps nothing, as long as the app is open', async () => {
        vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => { throw new Error('full'); }, removeItem: () => undefined });
        const { wallet, at, arrives, right } = await bought();
        arrives();
        vi.setSystemTime(at + 11 * MINUTE);
        const bal = await wallet.balances();
        expect(units(bal)).toEqual(right);
        // Another trade does not make it forget the one before.
        vi.useRealTimers();
        const p = await wallet.prepareSwap(usdt, pepe, toUnits('10', 18), bal);
        await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step);
        vi.useFakeTimers();
        vi.setSystemTime(at + 30 * MINUTE);
        // Of that one nothing is listed yet: its money is missed, and the coins of the first one are there.
        const later = await wallet.balances();
        expect([units(later), later.torn, later.past.map((s) => s.kind)]).toEqual([{ PEPE: right.PEPE }, true, ['in', 'trade']]);
      });

      it('takes no word of what stands in the browser that is not a request', async () => {
        const { seed, wallet, arrives, right } = await bought();
        arrives();
        const note = `handed-v1-${wallet.payAddress.slice(-12)}`;
        const mine = JSON.parse(kept.get(note)!);
        expect(mine).toEqual([{ used: [expect.any(String)], made: [expect.any(String), expect.any(String)] }]);
        for (const odd of [[...mine, null, 5, {}, { used: 'x', made: mine[0].made }, { used: mine[0].used }], [{ used: ['nobody'], made: ['nothing'] }, ...mine]]) {
          kept.set(note, JSON.stringify(odd));
          expect(units(await new Wallet(seed).balances())).toEqual(right);
        }
        for (const odd of ['x', '5', 'null', '{}']) {
          kept.set(note, odd);
          // It has known that the money was gone. So it does not believe that it is there again.
          await expect(new Wallet(seed).balances(), odd).rejects.toMatchObject(refusal('forgetful'));
          kept.delete(`seen-v1-${wallet.payAddress.slice(-12)}`);
          expect((await new Wallet(seed).balances()).settling, odd).toBe(true);
          kept.set(note, JSON.stringify(mine));
          expect((await new Wallet(seed).balances()).settling, odd).toBe(false);
        }
      });

      it('says on another phone that a trade is still being written down, for ten minutes', async () => {
        const { seed, wallet, coin, at, arrives, right, wrong } = await bought();
        arrives();
        const other = new Wallet(seed);
        kept.clear();
        for (const [later, settling] of [[0, true], [9, true], [11, false]] as const) {
          vi.setSystemTime(at + later * MINUTE);
          const bal = await other.balances();
          // What it can show is a mixture of before and after, and it knows that.
          expect([units(bal), bal.settling, bal.torn], String(later)).toEqual([wrong, settling, settling]);
        }
        vi.setSystemTime(at + MINUTE);
        world.used = [marks(wallet, coin, 'b2', at)];
        const bal = await other.balances();
        expect([units(bal), bal.settling]).toEqual([right, false]);
      });

      it('goes on counting what a trade on its way has tied up, with what it cost, and offers none of it', async () => {
        const { wallet, arrives, right } = await bought();
        arrives();
        const bal = await wallet.balances();
        expect([bal.owned, bal.bySymbol]).toEqual([new Map(Object.entries(right)), new Map(Object.entries(right))]);
        vi.useRealTimers();
        const sale = await wallet.prepareSwap(pepe, usdt, 'all', bal);
        wallet.patience = { total: 20, pause: 5 };
        world.outcome = { status: 'pending' };
        await expect(wallet.swap(pepe, usdt, sale.amount, sale.quote, bal.unspent, step, { shownFee: sale.fee })).rejects.toBeInstanceOf(PendingError);
        const during = await wallet.balances();
        expect([units(during), Object.fromEntries(during.owned), during.settling, during.torn]).toEqual([{ USDT: right.USDT }, right, true, false]);
        expect(during.costs.get('PEPE')).toBeCloseTo(10.05, 9);
      });

      it('remembers its newest requests only', async () => {
        const { wallet } = await bought();
        const note = `handed-v1-${wallet.payAddress.slice(-12)}`;
        kept.set(note, JSON.stringify(Array.from({ length: 20 }, (_, i) => ({ used: [`u${i}`], made: [`m${i}`] }))));
        vi.useRealTimers();
        const bal = await holding(wallet, usdt, '50');
        const p = await wallet.prepareSwap(usdt, pepe, toUnits('10', 18), bal);
        await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step);
        const list = JSON.parse(kept.get(note)!) as Array<{ used: string[] }>;
        expect([list.length, list[0].used, list.at(-1)!.used]).toEqual([20, ['u1'], bal.unspent.map(recordId)]);
      });
    });

    it('does not let two readings at the same time accuse each other', async () => {
      const wallet = new Wallet(newSeed());
      const note = `seen-v1-${wallet.payAddress.slice(-12)}`;
      await wallet.balances();
      // While this one asks for its records, another one has already seen one more.
      vi.stubGlobal('fetch', (input: RequestInfo | URL, init?: RequestInit) => {
        if (String(input instanceof Request ? input.url : input).endsWith('/tags')) kept.set(note, JSON.stringify({ made: 1, used: 0 }));
        return standIn(input, init);
      });
      await expect(wallet.balances()).resolves.toMatchObject({ of: wallet.payAddress });
      await expect(wallet.balances()).resolves.toMatchObject({ of: wallet.payAddress });
    });
  });

  it('deposits what waits in the ordinary address, and asks for gas only when the approval is missing', async () => {
    const wallet = new Wallet(newSeed());
    world.deposit = { token: toUnits('3', 18), gas: 0n, allowance: 2n ** 255n };
    const state = await wallet.waiting(usdt);
    expect(state).toMatchObject({ tokenBalance: toUnits('3', 18), gasBalance: 0n });
    expect(state.approvalCost).toBe(6_000_000_000_000n);
    const done = await wallet.deposit(usdt, state.tokenBalance, step);
    expect(done.txHash).toBe('0xfeed');
    const sent = world.submitted[0];
    expect(quantities(created(sent))).toEqual([toUnits('3', 18)]);
    expect(consumed(sent)[0].witnessData.TokenTransferEphemeralWrap.senderWalletAddress).toBe(wallet.depositAccount.address);

    // A permission for just as much is enough. The indexer has the key already, and gets it once.
    world.deposit = { token: toUnits('3', 18), gas: 0n, allowance: toUnits('3', 18) };
    await wallet.deposit(usdt, toUnits('3', 18), step);
    expect([world.submitted.length, world.rawSent.length, world.keysAdded.length]).toEqual([2, 0, 1]);

    world.deposit = { token: toUnits('3', 18), gas: 0n, allowance: toUnits('3', 18) - 1n };
    await expect(wallet.deposit(usdt, toUnits('3', 18), step)).rejects.toMatchObject(refusal('noGas'));
    await expect(wallet.deposit(usdt, toUnits('4', 18), step)).rejects.toMatchObject(refusal('depositShort'));
    expect(world.submitted).toHaveLength(2);
  });

  it('carries out a chat order with the real balance: exact amounts, "all" only when it is all, never more than there is', async () => {
    const wallet = new Wallet(newSeed());
    const order = (o: Partial<OrderView>): OrderView => ({ id: 'o1', side: 'buy', symbol: 'PEPE', sellAmount: '3', expected: '0', status: 'pending', left: 60_000, ...o });
    const fee = toUnits('0.05', pepe.decimals);
    world.fee = fee;

    vi.spyOn(wallet, 'balances').mockResolvedValue(await holding(wallet, usdt, '50'));
    const buy = await prepareOrder(wallet, order({}));
    expect(buy).toMatchObject({ sellAmount: toUnits('3', 18), sell: { symbol: 'USDT' }, buy: { symbol: 'PEPE' } });
    expect(buy.received).toBeGreaterThan(0);
    expect(await executeTrade(wallet, buy, step)).toEqual({ received: buy.received, txHash: '0xfeed', fee: 0.05 });
    // "Buy with everything" from the chat is a rounded number too: the fee has to fit into it.
    expect((await prepareOrder(wallet, order({ sellAmount: '50' }))).sellAmount).toBe(toUnits('49.95', 18));
    await expect(prepareOrder(wallet, order({ sellAmount: '51' }))).rejects.toMatchObject(refusal('notEnough'));

    vi.spyOn(wallet, 'balances').mockResolvedValue(await holding(wallet, pepe, '1000000'));
    // Half is half, to the unit.
    expect((await prepareOrder(wallet, order({ side: 'sell', sellAmount: '500000' }))).sellAmount).toBe(toUnits('500000', pepe.decimals));
    // The chat's rounded "everything" becomes everything there is, less the fee.
    expect((await prepareOrder(wallet, order({ side: 'sell', sellAmount: '999999.99' }))).sellAmount).toBe(toUnits('1000000', pepe.decimals) - fee);
    // Whoever keeps a little back that is enough for the fee keeps it.
    expect((await prepareOrder(wallet, order({ side: 'sell', sellAmount: '999999.9' }))).sellAmount).toBe(toUnits('999999.9', pepe.decimals));
    // The last of fifteen digits means nothing, and costs no second question about the price.
    const asked = vi.spyOn(wallet, 'prepareSwap');
    expect((await prepareOrder(wallet, order({ side: 'sell', sellAmount: '999999.9999' }))).sellAmount).toBe(toUnits('1000000', pepe.decimals) - fee);
    expect(asked).toHaveBeenCalledTimes(1);
    // The chat believed there was more than there is: no quiet "sell everything".
    await expect(prepareOrder(wallet, order({ side: 'sell', sellAmount: '1500000' }))).rejects.toMatchObject(refusal('orderOutdated'));
    expect(world.submitted).toHaveLength(1);
  });

  it('a first deposit sends the one approval from the deposit address, waits until AnomaPay has seen it, then deposits', async () => {
    const wallet = new Wallet(newSeed());
    world.deposit = { token: toUnits('3', 18), gas: toUnits('0.001', 18), allowance: 0n };
    const began = performance.now();
    const done = await wallet.deposit(usdt, toUnits('3', 18), step);
    expect(done.txHash).toBe('0xfeed');
    // A second lies between two questions.
    expect(performance.now() - began).toBeGreaterThan(990);

    // Exactly one ordinary transaction left the phone: approve(Permit2, unlimited) on the USDT contract, signed by the deposit address.
    expect(world.rawSent).toHaveLength(1);
    const tx = parseTransaction(world.rawSent[0]);
    expect(tx.to?.toLowerCase()).toBe(usdt.address.toLowerCase());
    expect(tx.chainId).toBe(56);
    expect(tx.value ?? 0n).toBe(0n);
    expect(decodeFunctionData({ abi: erc20Abi, data: tx.data! })).toEqual({ functionName: 'approve', args: [PERMIT2, maxUint256] });
    expect(await recoverTransactionAddress({ serializedTransaction: world.rawSent[0] as never })).toBe(wallet.depositAccount.address);

    // AnomaPay's node was asked until it had the receipt, and only then was the deposit handed in.
    expect(world.receiptAsked).toBe(2);
    expect(steps).toEqual(expect.arrayContaining(['checking', 'allowing', 'allow-seen', 'signing']));
    expect(world.submitted).toHaveLength(1);
    // The account's key reached the indexer before any money was sent to it.
    expect(world.keysAdded).toHaveLength(1);
  }, 30_000);

  it('asks every two seconds how a request has ended, and after five minutes says that it does not know', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'performance', 'Date'] });
    try {
      world.outcome = { status: 'pending' };
      let end: unknown = 'still waiting';
      void new Wallet(newSeed()).outcome({ requestId: 'req-1', used: [], made: [], at: Date.now() }, () => undefined).then((d) => (end = d), (e) => (end = e));
      await vi.advanceTimersByTimeAsync(299_000);
      expect([end, world.statusAsked]).toEqual(['still waiting', 150]);
      await vi.advanceTimersByTimeAsync(4_000);
      expect(end).toMatchObject({ name: 'PendingError', requestId: 'req-1', last: 'pending' });
    } finally {
      vi.useRealTimers();
    }
  });

  it('keeps the last four hundred lines of what happened, each on a line of its own', () => {
    for (let i = 1; i <= 450; i++) log(`step ${i}`);
    const lines = diagnostics().split('\n');
    expect([lines.length, lines[0].slice(13), lines.at(-1)!.slice(13)]).toEqual([400, 'step 51', 'step 450']);
  });

  it('writes down how long an answer was on its way', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'performance'] });
    // The page has been open for a while.
    vi.advanceTimersByTime(4_000);
    vi.stubGlobal('fetch', () => new Promise((ok) => setTimeout(() => ok(json({})), 250)));
    const asked = loggedFetch('https://example.org/slow').finally(() => vi.stubGlobal('fetch', standIn));
    await vi.advanceTimersByTimeAsync(250);
    await asked;
    vi.useRealTimers();
    expect(diagnostics()).toMatch(/ GET example\.org\/slow -> 200 \(250 ms\)$/);
  });

  it('reports a failed transaction and a blocked region in plain words, and logs no secrets', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    world.outcome = { status: 'failed', error: 'proof rejected' };
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    const failed = await wallet.swap(usdt, pepe, p.amount, p.quote, bal.unspent, step).catch((x) => x);
    expect(failed).toBeInstanceOf(Trouble);
    // AnomaPay's own words are for engineers: they stand in the log, not on the screen.
    expect(explain(failed, 'en')).toBe('AnomaPay says that this did not go through. Your money is where it was.');
    expect(raw(failed)).toBe('Trouble: failed proof rejected');
    // The one reason somebody can do something about is said.
    expect(explain(new Trouble({ code: 'failed', reason: 'Slippage too high' }), 'en')).toContain('the price no longer held');

    world.settingsStatus = 451;
    const blocked = await new Wallet(newSeed()).chain().catch((e) => e);
    expect(blocked).toBeInstanceOf(ApiError);
    expect(explain(blocked, 'ko')).toContain('지역');
    expect(explain(blocked, 'en')).toContain('region');
    // The question got no answer that this browser lets anybody read. Only a phone that has no line itself sends its person to look there.
    for (const words of ['Failed to fetch', 'Load failed', 'NetworkError when attempting to fetch resource.']) expect(explain(new TypeError(words), 'en')).toMatch(/^AnomaPay’s server cannot be reached right now/);
    const own = globalThis.navigator;
    vi.stubGlobal('navigator', { onLine: false });
    expect(explain(new TypeError('Failed to fetch'), 'en')).toMatch(/^No connection\. Please check your internet/);
    vi.stubGlobal('navigator', own);
    expect(explain(new TypeError('Failed to fetch'), 'ko')).toMatch(/^지금 AnomaPay 서버에 연결되지 않습니다/);

    // A server that turns something down may repeat what it was sent.
    const parrot = 'ab12'.repeat(16);
    vi.stubGlobal('fetch', async () => json({ error: `invalid key ${parrot}` }, 400));
    await loggedFetch('https://example.org/x').finally(() => vi.stubGlobal('fetch', standIn));
    const written = diagnostics();
    expect(written).toContain('invalid key ab12ab12…');
    expect(written).not.toContain(parrot);
    // What a server writes at great length is kept in its first lines only.
    vi.stubGlobal('fetch', async () => json('so much to say '.repeat(400), 500));
    await loggedFetch('https://example.org/long').finally(() => vi.stubGlobal('fetch', standIn));
    expect(diagnostics().split('\n').at(-1)!.length).toBeLessThan(700);
    // Also when it stands just where a long answer is cut off.
    vi.stubGlobal('fetch', async () => json(`${'x '.repeat(283)}${parrot}`, 400));
    await loggedFetch('https://example.org/x').finally(() => vi.stubGlobal('fetch', standIn));
    expect(diagnostics()).not.toContain(parrot.slice(0, 9));
    // The same for whatever else is written down: of addresses and transactions only the beginning, of a request all of it.
    const [hash, key, number] = [`0x${'c0de'.repeat(16)}`, 'aGVsbG8/d29ybGQraGVsbG8vd29ybGQraGVsbG8vd29=', '0b1f8d3e-7c55-4a0e-9d54-3f6f1c2a7b90'];
    vi.stubGlobal('fetch', async () => json({}));
    await loggedFetch(`https://example.org/transactions/receipt/bsc/${hash}`).finally(() => vi.stubGlobal('fetch', standIn));
    log(`request ${number}: went to ${hash}, with ${key}`);
    expect(diagnostics()).toContain('GET example.org/transactions/receipt/bsc/0xc0dec0… -> 200');
    expect(diagnostics()).toContain(`request ${number}: went to 0xc0dec0…, with aGVsbG8/…`);
    expect(written).toMatch(/^\d\d:\d\d:\d\d\.\d{3} POST pay\.v2\.prod\.heliax\.app\/transactions\/bsc -> 200 \(\d+ ms\)$/m);
    // Which trading houses have offered what, and why one has not.
    expect(written).toMatch(/ quotes: fynd=\d+ of \d+, bebop=\d+ of \d+, broken=\d+ of \d+$/m);
    expect(written).toContain('451');
    const hex = (b: Uint8Array) => Buffer.from(b).toString('hex');
    for (const secret of [hex(wallet.seed), hex(wallet.keyring.authorityKeyPair.privateKey), hex(wallet.keyring.encryptionKeyPair.privateKey), hex(wallet.keyring.discoveryKeyPair.privateKey)]) {
      expect(written.toLowerCase()).not.toContain(secret);
    }
  });
});
