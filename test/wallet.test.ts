// The phone-side wallet, run against a stand-in for AnomaPay's servers and a stand-in chain node.
// The stand-ins answer in the formats read from the official app's code, so this checks that the
// wallet's steps fit together (amounts, fees, "all", error messages). It cannot show that the
// real servers accept the requests: that needs a real-money run from an allowed region.
import { type AppResource, InsufficientResourcesError, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import { type Hex, decodeFunctionData, erc20Abi, keccak256, maxUint256, parseTransaction, recoverTransactionAddress } from 'viem';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { type OrderView, executeOrder, prepareOrder } from '../miniapp/src/live.js';
import { Wallet, diagnostics, explain } from '../miniapp/src/wallet.js';
import { newSeed, toChainConfig, viewKeysOf } from '../src/core/account.js';
import { ApiError, PendingError } from '../src/core/anomapay.js';
import { PERMIT2 } from '../src/core/chain.js';
import { type TokenInfo, SNAPSHOT, cashToken, chainOf, findToken, toUnits } from '../src/core/config.js';
import { initSdkNode } from '../src/core/sdk-node.js';

const chain = chainOf(SNAPSHOT);
const usdt = cashToken(chain);
const pepe = findToken(chain, 'PEPE')!;
const realFetch = globalThis.fetch;

const world = {
  submitted: [] as any[],
  feeAsked: 0,
  quoteAsked: [] as URLSearchParams[],
  fee: toUnits('0.05', 18),
  quoteError: false,
  outcome: { status: 'completed', transactionHash: '0xfeed' } as Record<string, string>,
  settingsStatus: 200,
  deposit: { token: 0n, gas: 0n, allowance: 0n },
  /** Answers to "how did the transaction end", used up one by one before `outcome`: a number is an HTTP error. */
  statusScript: [] as Array<number | Record<string, string>>,
  statusAsked: 0,
  /** The indexer: keys it was handed, and the key each read came with. */
  keysAdded: [] as Array<{ public_key: string; secret_key: string }>,
  readWith: [] as string[],
  /** The chain node: signed transactions it received; AnomaPay's node: how often it was asked for a receipt. */
  rawSent: [] as Hex[],
  receiptAsked: 0,
  /** AnomaPay's own estimate of how long a request will take; 0 means it gives none. */
  duration: 45,
  durationAsked: 0,
};
const fresh = () => ({
  submitted: [], feeAsked: 0, quoteAsked: [], fee: toUnits('0.05', 18), quoteError: false, settingsStatus: 200,
  outcome: { status: 'completed', transactionHash: '0xfeed' }, deposit: { token: 0n, gas: 0n, allowance: 0n },
  statusScript: [], statusAsked: 0, keysAdded: [], readWith: [], rawSent: [], receiptAsked: 0, duration: 45, durationAsked: 0,
});

const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'content-type': 'application/json' } });
const word = (n: bigint) => `0x${n.toString(16).padStart(64, '0')}`;

async function standIn(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  const request = input instanceof Request ? input : undefined;
  const url = new URL(request ? request.url : String(input));
  const method = request?.method ?? init?.method ?? 'GET';
  const body = request ? await request.text() : typeof init?.body === 'string' ? init.body : '';

  if (url.host === 'pay.v2.prod.heliax.app') {
    if (url.pathname === '/configuration/all') return world.settingsStatus === 200 ? json(SNAPSHOT) : json({ message: 'service not available in your region' }, world.settingsStatus);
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
      const sent = JSON.parse(body);
      if (!sent.feeToken || !Array.isArray(sent.transaction?.resources)) return json({ error: 'bad fee request' }, 400);
      return json({ baseFee: world.fee.toString(), percentageFee: '0' });
    }
    if (url.pathname === '/transactions/bsc/estimate-duration') {
      world.durationAsked++;
      if (!Array.isArray(JSON.parse(body).resources)) return json({ error: 'bad duration request' }, 400);
      return world.duration ? json({ estimatedTotalSeconds: world.duration }) : json({ error: 'no estimate' }, 500);
    }
    if (url.pathname === '/transactions/bsc' && method === 'POST') {
      world.submitted.push(JSON.parse(body));
      return json({ requestId: 'req-1' });
    }
    if (url.pathname === '/transactions/req-1') {
      world.statusAsked++;
      const next = world.statusScript.shift() ?? world.outcome;
      return typeof next === 'number' ? json({ error: 'try later' }, next) : json(next);
    }
    // AnomaPay's own node sees an ordinary transaction a moment after the public node does.
    if (url.pathname.startsWith('/transactions/receipt/bsc/')) return ++world.receiptAsked < 2 ? json({ error: 'not found' }, 404) : json({ status: 'success' });
  }
  if (url.host === 'galileo.v2.prod.heliax.app') {
    // Like the real indexer: 401 for a key it was never handed.
    const key = new Headers(request?.headers ?? init?.headers).get('x-discovery-key') ?? '';
    const known = world.keysAdded.some((k) => k.secret_key === key);
    if (url.pathname === '/add_key') return world.keysAdded.push(JSON.parse(body)), json({ status: 'ok' });
    if (url.pathname === '/tags') return world.readWith.push(key), known ? json({ resources: [] }) : json({ errors: { detail: 'invalid or missing discovery key' } }, 401);
    if (url.pathname === '/sync-status') return known ? json([{ chain_id: 56, synced: false, delay: 100 }]) : json({ errors: { detail: 'invalid or missing discovery key' } }, 401);
  }
  if (method === 'POST' && body.includes('"jsonrpc"')) {
    const rpc = JSON.parse(body);
    const answer = (r: { id: number; method: string; params: any[] }) => {
      const data: string = r.params?.[0]?.data ?? '';
      const result =
        r.method === 'eth_chainId' ? '0x38'
        : r.method === 'eth_gasPrice' ? '0x2faf080'
        : r.method === 'eth_getBalance' ? `0x${world.deposit.gas.toString(16)}`
        : r.method === 'eth_call' && data.startsWith('0x70a08231') ? word(world.deposit.token)
        : r.method === 'eth_call' && data.startsWith('0xdd62ed3e') ? word(world.deposit.allowance)
        // What sending one ordinary transaction needs: a nonce, a gas estimate, the fee level, then the receipt.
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
async function holding(wallet: Wallet, token: TokenInfo, amount: string) {
  return { bySymbol: new Map([[token.symbol, toUnits(amount, token.decimals)]]), unspent: [await owned(wallet, token, amount)], synced: true, settling: false };
}
const created = (p: any) => p.resources.flatMap((r: any) => (r.created ? [r.created] : []));
const consumed = (p: any) => p.resources.flatMap((r: any) => (r.consumed ? [r.consumed] : []));
const quantities = (list: any[]) => list.map((c) => BigInt(c.resource.quantity)).sort((a, b) => (a < b ? -1 : 1));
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
    await wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, (t, seconds) => void shown.push([t, seconds]), {
      accepted: (requestId) => void taken.push({ requestId, statusAsked: world.statusAsked }),
    });
    // The caller hears "taken" once, before the first look at how it ended: from then on the phone is not needed.
    expect(taken).toEqual([{ requestId: 'req-1', statusAsked: 0 }]);
    // The estimate is AnomaPay's own (45 here), asked with the very request that was sent.
    expect(world.durationAsked).toBe(1);
    expect(shown).toContainEqual(['AnomaPay가 받았습니다. 차례를 기다리는 중', 45]);
    // Each stage is shown once, in the order the server went through them, without restarting the count.
    const stages = shown.filter(([t]) => /검사하는 중|증명을 만드는 중|체인에 올리는 중/.test(t));
    expect(stages.map(([t]) => t)).toEqual(['AnomaPay가 요청을 검사하는 중', 'AnomaPay가 증명을 만드는 중 (가장 오래 걸리는 단계)', '체인에 올리는 중']);
    expect(stages.every(([, seconds]) => seconds === undefined)).toBe(true);
    expect(diagnostics()).toMatch(/proofGeneration after \d+ s/);
    expect(JSON.stringify(shown)).not.toContain('13초');
  });

  it('falls back to one minute, like the official app, when AnomaPay gives no estimate', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.duration = 0;
    const shown: Array<[string, number | undefined]> = [];
    const done = await wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, (t, seconds) => void shown.push([t, seconds]));
    expect(done.txHash).toBe('0xfeed');
    expect(shown).toContainEqual(['AnomaPay가 받았습니다. 차례를 기다리는 중', 60]);
  });

  it('starts from the fee it was shown, which saves a round trip, and never pays a fee that turned out too high', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 5000, pause: 2 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    const feeOf = (sent: any) => quantities(created(sent));

    world.feeAsked = 0;
    await wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, step, { feeHint: p.fee });
    expect(world.feeAsked).toBe(1);
    expect(feeOf(world.submitted[0])).toContain(toUnits('0.05', 18));

    // Without the hint: once to learn the fee, once to confirm it.
    const other = new Wallet(newSeed());
    other.patience = { total: 5000, pause: 2 };
    const bal2 = await holding(other, usdt, '50');
    world.feeAsked = 0;
    await other.swap(usdt, pepe, p.sellAmount, p.quote, bal2.unspent, step);
    expect(world.feeAsked).toBe(2);

    // A hint ten times too high is not paid: the request is built again with what the server asks.
    const third = new Wallet(newSeed());
    third.patience = { total: 5000, pause: 2 };
    const bal3 = await holding(third, usdt, '50');
    await third.swap(usdt, pepe, p.sellAmount, p.quote, bal3.unspent, step, { feeHint: toUnits('0.5', 18) });
    const out = feeOf(world.submitted.at(-1));
    expect(out).toContain(toUnits('0.05', 18));
    expect(out).not.toContain(toUnits('0.5', 18));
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
    const done = await wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, step);
    expect(done.txHash).toBe('0xfeed');
    expect(world.statusAsked).toBe(5);
  });

  it('when the outcome cannot be learned in time, says so, never calls it failed, and keeps the sent records aside', async () => {
    const wallet = new Wallet(newSeed());
    wallet.patience = { total: 40, pause: 5 };
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.outcome = { status: 'pending' };
    const e = await wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, step).catch((x) => x);
    expect(e).toBeInstanceOf(PendingError);
    expect(explain(e)).toContain('다시 시도하지 마세요');
    expect(explain(e)).not.toContain('실패');
    // The same money must not be offered for a second try while the first may still go through.
    expect(wallet.usable(bal.unspent)).toEqual({ usable: [], settling: true });
    expect(world.submitted).toHaveLength(1);
  });

  it('buys: best usable quote, fee on top, change back, every created record accounted for', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    expect(p.sellAmount).toBe(toUnits('3', 18));
    expect(p.fee).toBe(toUnits('0.05', 18));
    // The quote without a transaction is ignored even though it promises the most.
    expect(p.quote.provider).toBe('bebop');
    expect(world.quoteAsked[0].get('taker_address')).toBe(chain.genericCallForwarderAddress.toLowerCase());
    expect(world.submitted).toEqual([]);

    const done = await wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, step);
    expect(done.txHash).toBe('0xfeed');
    expect(world.submitted).toHaveLength(1);
    const sent = world.submitted[0];
    // What goes over the wire uses snake_case inside each resource, like the official app.
    expect(Object.keys(consumed(sent)[0].resource)).toContain('nk_commitment');
    expect(JSON.stringify(sent)).not.toContain('nkCommitment');
    // 50 in: 3 to the swap, 0.05 fee, 46.95 back. Out of the swap: the quoted minimum of PEPE.
    const out = quantities(created(sent));
    for (const expected of [toUnits('0.05', 18), toUnits('46.95', 18), BigInt(p.quote.minBuyAmount)]) expect(out).toContain(expected);
    expect(steps.at(-1)).toContain('AnomaPay가 받았습니다');

    // The indexer keeps listing the record that was just spent for a few seconds. The wallet
    // must not offer it again in the meantime, and must say that something is still settling.
    const another = await owned(wallet, usdt, '7');
    const after = wallet.usable([...bal.unspent, another]);
    expect(after.usable).toEqual([another]);
    expect(after.settling).toBe(true);
    expect(wallet.usable([another]).settling).toBe(false);
  });

  it('a failed transaction does not mark anything as spent', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    world.outcome = { status: 'failed', error: 'slippage' };
    await expect(wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, step)).rejects.toThrow('slippage');
    expect(wallet.usable(bal.unspent)).toEqual({ usable: bal.unspent, settling: false });
  });

  it('"sell all" leaves room for the fee and nothing else', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, pepe, '1000');
    world.fee = toUnits('2', 18);
    const p = await wallet.prepareSwap(pepe, usdt, 'all', bal);
    expect(p.sellAmount).toBe(toUnits('997.8', 18));
    await wallet.swap(pepe, usdt, p.sellAmount, p.quote, bal.unspent, step);
    const out = quantities(created(world.submitted[0]));
    expect(out).toContain(toUnits('2', 18));
    expect(out).toContain(toUnits('0.2', 18));
  });

  it('refuses a swap the balance cannot cover, before anything is signed or sent', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '3');
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('5', 18), bal)).rejects.toThrow('잔고가 모자랍니다');
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal)).rejects.toThrow('수수료');
    world.quoteError = true;
    await expect(wallet.prepareSwap(usdt, pepe, toUnits('1', 18), bal)).rejects.toThrow('물량이 부족');
    expect(world.submitted).toEqual([]);
  });

  it('withdraws to a wallet address and sends to an AnomaPay address, fee included', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    const to = '0x1111111111111111111111111111111111111111' as Hex;
    const done = await wallet.sendOut(usdt, toUnits('20', 18), { kind: 'wallet', address: to }, bal, step);
    expect(done).toMatchObject({ amount: toUnits('20', 18), fee: toUnits('0.05', 18), txHash: '0xfeed' });
    expect(quantities(created(world.submitted[0]))).toEqual([toUnits('0.05', 18), toUnits('20', 18), toUnits('29.95', 18)]);
    expect(JSON.stringify(world.submitted[0]).toLowerCase()).toContain(to.slice(2));

    const friend = new Wallet(newSeed());
    const all = await wallet.sendOut(usdt, 'all', { kind: 'anomapay', payAddress: friend.payAddress }, bal, step);
    expect(all.amount).toBe(toUnits('49.945', 18));
    await expect(wallet.sendOut(usdt, toUnits('50', 18), { kind: 'wallet', address: to }, bal, step)).rejects.toThrow('수수료');
    await expect(wallet.sendOut(usdt, toUnits('60', 18), { kind: 'wallet', address: to }, bal, step)).rejects.toThrow('잔고가 모자랍니다');
    // Sending to one's own hidden account would only burn a fee; the official app refuses it too.
    await expect(wallet.sendOut(usdt, toUnits('1', 18), { kind: 'anomapay', payAddress: wallet.payAddress }, bal, step)).rejects.toThrow('자기 계좌');
    expect(world.submitted).toHaveLength(2);
    expect(explain(new InsufficientResourcesError(5n, 3n))).toContain('잔고가 모자랍니다');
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

    world.deposit = { token: toUnits('3', 18), gas: 0n, allowance: 0n };
    await expect(wallet.deposit(usdt, toUnits('3', 18), step)).rejects.toThrow('BNB');
    await expect(wallet.deposit(usdt, toUnits('4', 18), step)).rejects.toThrow('그만큼의 돈이 없습니다');
    expect(world.submitted).toHaveLength(1);
  });

  it('carries out a chat order with the real balance: exact amounts, "all" only when it is all, never more than there is', async () => {
    const wallet = new Wallet(newSeed());
    const order = (o: Partial<OrderView>): OrderView => ({ id: 'o1', side: 'buy', symbol: 'PEPE', sellAmount: '3', expected: '0', status: 'pending', expiresAt: Date.now() + 60_000, ...o });
    const fee = toUnits('0.05', pepe.decimals);
    world.fee = fee;

    vi.spyOn(wallet, 'balances').mockResolvedValue(await holding(wallet, usdt, '50'));
    const buy = await prepareOrder(wallet, order({}));
    expect(buy).toMatchObject({ sellAmount: toUnits('3', 18), sell: { symbol: 'USDT' }, buy: { symbol: 'PEPE' } });
    expect(buy.received).toBeGreaterThan(0);
    expect(await executeOrder(wallet, buy, step)).toEqual({ received: buy.received, txHash: '0xfeed' });

    vi.spyOn(wallet, 'balances').mockResolvedValue(await holding(wallet, pepe, '1000000'));
    // Half is half, to the unit.
    expect((await prepareOrder(wallet, order({ side: 'sell', sellAmount: '500000' }))).sellAmount).toBe(toUnits('500000', pepe.decimals));
    // The chat's rounded "everything" becomes everything there is, less room for the fee (kept with a 10% margin).
    expect((await prepareOrder(wallet, order({ side: 'sell', sellAmount: '999999.99' }))).sellAmount).toBe(toUnits('1000000', pepe.decimals) - (fee * 11n) / 10n);
    // The chat believed there was more than there is: no quiet "sell everything".
    await expect(prepareOrder(wallet, order({ side: 'sell', sellAmount: '1500000' }))).rejects.toThrow('보다 적습니다');
    expect(world.submitted).toHaveLength(1);
  });

  it('a first deposit sends the one approval from the deposit address, waits until AnomaPay has seen it, then deposits', async () => {
    const wallet = new Wallet(newSeed());
    world.deposit = { token: toUnits('3', 18), gas: toUnits('0.001', 18), allowance: 0n };
    const done = await wallet.deposit(usdt, toUnits('3', 18), step);
    expect(done.txHash).toBe('0xfeed');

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
    expect(steps).toEqual(expect.arrayContaining(['처음 한 번만 하는 허용 거래 보내는 중', 'AnomaPay가 허용 거래를 확인하는 중 (처음 한 번만)', '서명하는 중']));
    expect(world.submitted).toHaveLength(1);
    // The account's key reached the indexer before any money was sent to it.
    expect(world.keysAdded).toHaveLength(1);
  }, 30_000);

  it('reports a failed transaction and a blocked region in plain words, and logs no secrets', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await holding(wallet, usdt, '50');
    world.outcome = { status: 'failed', error: 'proof rejected' };
    const p = await wallet.prepareSwap(usdt, pepe, toUnits('3', 18), bal);
    await expect(wallet.swap(usdt, pepe, p.sellAmount, p.quote, bal.unspent, step)).rejects.toThrow('proof rejected');

    world.settingsStatus = 451;
    const blocked = await new Wallet(newSeed()).chain().catch((e) => e);
    expect(blocked).toBeInstanceOf(ApiError);
    expect(explain(blocked)).toContain('지역');

    const log = diagnostics();
    expect(log).toContain('POST pay.v2.prod.heliax.app/transactions/bsc -> 200');
    expect(log).toContain('451');
    const hex = (b: Uint8Array) => Buffer.from(b).toString('hex');
    for (const secret of [hex(wallet.seed), hex(wallet.keyring.authorityKeyPair.privateKey), hex(wallet.keyring.encryptionKeyPair.privateKey), hex(wallet.keyring.discoveryKeyPair.privateKey)]) {
      expect(log.toLowerCase()).not.toContain(secret);
    }
  });
});
