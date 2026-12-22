// The phone-side wallet, run against a stand-in for AnomaPay's servers and a stand-in chain node.
// The stand-ins answer in the formats read from the official app's code, so this checks that the
// wallet's steps fit together (amounts, fees, "all", error messages). It cannot show that the
// real servers accept the requests: that needs a real-money run from an allowed region.
import { type AppResource, TransferBuilder, getUserPublicKeysFromKeyring } from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { Wallet, diagnostics, explain } from '../miniapp/src/wallet.js';
import { newSeed, toChainConfig } from '../src/core/account.js';
import { ApiError } from '../src/core/anomapay.js';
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
};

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
    if (url.pathname === '/transactions/bsc' && method === 'POST') {
      world.submitted.push(JSON.parse(body));
      return json({ requestId: 'req-1' });
    }
    if (url.pathname === '/transactions/req-1') return json(world.outcome);
  }
  if (url.host === 'galileo.v2.prod.heliax.app') {
    if (url.pathname === '/add_key') return json({ status: 'ok' });
    if (url.pathname === '/tags') return json({ resources: [] });
    if (url.pathname === '/sync-status') return json([{ chain_id: 56, synced: false, delay: 100 }]);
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
    Object.assign(world, { submitted: [], feeAsked: 0, quoteAsked: [], fee: toUnits('0.05', 18), quoteError: false, settingsStatus: 200, outcome: { status: 'completed', transactionHash: '0xfeed' }, deposit: { token: 0n, gas: 0n, allowance: 0n } });
    steps.length = 0;
  });

  it('reads an empty account and says when the indexer is still catching up', async () => {
    const wallet = new Wallet(newSeed());
    const bal = await wallet.balances();
    expect([...bal.bySymbol]).toEqual([]);
    expect(bal.synced).toBe(false);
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
    expect(steps.at(-1)).toContain('체인에 올라가는 중');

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
    expect(world.submitted).toHaveLength(2);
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
