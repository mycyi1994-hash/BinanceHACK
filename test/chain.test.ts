// What is asked of BNB Chain's public nodes, and what happens when one of them is slow, behind, or
// in a bad mood. The nodes are played; `npm run check:chain` asks the real ones.
import { type Hex, decodeFunctionData, encodeFunctionResult, erc20Abi, maxUint256, multicall3Abi, parseTransaction, toHex } from 'viem';
import { privateKeyToAccount } from 'viem/accounts';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ApprovalFailed, PERMIT2, approvePermit2, balancesAt, depositState, isUsed, sendGas } from '../src/core/chain.js';
import { ADDRESS_NODES } from '../src/core/nodes.js';

const USDT = '0x55d398326f99059fF775485246999027B3197955' as const;
const owner = (n: number): Hex => `0x${n.toString(16).padStart(40, '0')}`;
type Rpc = { id: number; method: string; params: any[] };
type Answer = unknown | Response;

/** Every question that went out, with the node it went to. */
let asked: Array<{ node: number } & Rpc>;
/** What a node says to a question. A Response goes out as it is. */
let says: (node: number, q: Rpc) => Answer | Promise<Answer>;

beforeEach(() => {
  asked = [];
  vi.stubGlobal('fetch', async (url: string | URL, init: RequestInit) => {
    const node = ADDRESS_NODES.findIndex((n) => String(url).startsWith(n));
    const q = JSON.parse(String(init.body)) as Rpc;
    asked.push({ node, ...q });
    const result = await says(node, q);
    return result instanceof Response ? result : new Response(JSON.stringify({ jsonrpc: '2.0', id: q.id, result }), { headers: { 'content-type': 'application/json' } });
  });
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});
const busy = () => new Response('slow down', { status: 429, headers: { 'retry-after': '900' } });
const nodesAsked = () => asked.map((q) => q.node);

describe('whether an address was ever used', () => {
  it('is asked of another node than what lies at the ones in use, so that none hears which one is the next', async () => {
    const answers = (sent: number, bnb: bigint, units: bigint) => (_: number, q: Rpc) => toHex({ eth_getTransactionCount: BigInt(sent), eth_getBalance: bnb }[q.method] ?? units, q.method === 'eth_call' ? { size: 32 } : {});
    for (const [sent, bnb, units, used] of [[0, 0n, 0n, false], [1, 0n, 0n, true], [0, 1n, 0n, true], [0, 0n, 1n, true]] as const) {
      says = answers(sent, bnb, units);
      expect(await isUsed(owner(1), USDT), `${sent} ${bnb} ${units}`).toBe(used);
    }
    expect([...new Set(nodesAsked())]).toEqual([1]);
    asked = [];
    says = (_, q) => toHex(q.method === 'eth_gasPrice' ? 1n : 0n, q.method === 'eth_call' ? { size: 32 } : {});
    await depositState(owner(2), USDT);
    expect([...new Set(nodesAsked())]).toEqual([0]);
    // All the same, one that gives no answer is no reason not to know.
    asked = [];
    says = (node, q) => (node === 0 ? answers(1, 0n, 0n)(node, q) : busy());
    expect([await isUsed(owner(1), USDT), [...new Set(nodesAsked())].sort()]).toEqual([true, [0, 1, 2]]);
  });
});

describe('the balances of many addresses', () => {
  /** A node at a certain time on the chain, for which the address number n holds n units. */
  const at = (seconds: number) => (q: Rpc) => {
    const { args } = decodeFunctionData({ abi: multicall3Abi, data: q.params[0].data });
    const calls = args![0] as unknown as Array<{ target: Hex; callData: Hex }>;
    const returnData = calls.map(({ target, callData }, i) => {
      if (i === 0) return toHex(BigInt(seconds), { size: 32 });
      expect(target.toLowerCase()).toBe(USDT.toLowerCase());
      return toHex(BigInt(decodeFunctionData({ abi: erc20Abi, data: callData }).args![0] as Hex), { size: 32 });
    });
    return encodeFunctionResult({ abi: multicall3Abi, functionName: 'aggregate3', result: returnData.map((x) => ({ success: true, returnData: x })) });
  };

  it('are read in one question, or a few for very many, and come back in their order', async () => {
    says = (_, q) => at(1_800_000_000)(q);
    expect(await balancesAt([owner(7), owner(3), owner(7)], USDT)).toEqual({ at: 1_800_000_000_000, balances: [7n, 3n, 7n] });
    expect(nodesAsked()).toEqual([0]);
    asked.length = 0;
    const many = Array.from({ length: 1001 }, (_, i) => i + 1);
    expect((await balancesAt(many.map(owner), USDT)).balances).toEqual(many.map(BigInt));
    expect(nodesAsked()).toEqual([0, 0, 0]);
  });

  it('come from the next node when one fails or is behind, and nobody is asked twice', async () => {
    const started = Date.now();
    says = (n, q) => (n === 0 ? busy() : at(1000 + n)(q));
    expect((await balancesAt([owner(1)], USDT)).at).toBe(1_001_000);
    expect(nodesAsked()).toEqual([0, 1]);
    asked.length = 0;
    says = (n, q) => at(1000 + n)(q);
    expect((await balancesAt([owner(1)], USDT, (t) => t > 1_001_000)).at).toBe(1_002_000);
    expect(nodesAsked()).toEqual([0, 1, 2]);
    // The oldest part of an answer counts for the whole.
    let part = 0;
    says = (_, q) => at(1000 - part++)(q);
    expect((await balancesAt(Array.from({ length: 501 }, (_, i) => owner(i)), USDT)).at).toBe(999_000);

    says = (_, q) => at(1000)(q);
    await expect(balancesAt([owner(1)], USDT, () => false)).rejects.toThrow('Every node is behind');
    asked.length = 0;
    says = busy;
    await expect(balancesAt([owner(1)], USDT)).rejects.toThrow(/HTTP request failed/);
    expect(nodesAsked()).toEqual([0, 1, 2]);
    expect(Date.now() - started).toBeLessThan(2000);
  });

  it('are not waited for longer than a quarter of a minute', async () => {
    vi.useFakeTimers();
    says = () => new Promise(() => undefined);
    const end = balancesAt([owner(1)], USDT).catch((e: Error) => e.message);
    await vi.advanceTimersByTimeAsync(15_000);
    expect(await Promise.race([end, Promise.resolve('still waiting')])).toMatch(/took too long/);
  });
});

describe('a deposit address', () => {
  const account = privateKeyToAccount(`0x${'42'.repeat(32)}`);
  /** What the first address holds, and what it lets Permit2 take. Nobody else has or may anything. */
  const held = (data: Hex): bigint => {
    const { functionName, args } = decodeFunctionData({ abi: erc20Abi, data });
    if (functionName === 'balanceOf') return args[0] === owner(1) ? 5n : 0n;
    return functionName === 'allowance' && args[0] === owner(1) && args[1] === PERMIT2 ? 6n : 0n;
  };
  /** All that is asked before a transaction can be signed, and the receipt from the given try on. */
  const chain = ({ status = '0x1', from = 1 }: { status?: Hex; from?: number } = {}) => {
    let tries = 0;
    return (_: number, { method, params }: Rpc): Answer =>
      method === 'eth_chainId' ? '0x38'
      : method === 'eth_gasPrice' ? '0x2faf080'
      : method === 'eth_getBalance' ? '0x64'
      // Another coin's contract knows nothing of all that.
      : method === 'eth_call' ? toHex(params[0].to.toLowerCase() === USDT.toLowerCase() ? held(params[0].data) : 0n, { size: 32 })
      : method === 'eth_getTransactionCount' ? '0x0'
      : method === 'eth_estimateGas' ? '0xb3b0'
      : method === 'eth_maxPriorityFeePerGas' ? '0x0'
      : method === 'eth_getBlockByNumber' ? { number: '0x1', hash: toHex(1n, { size: 32 }), timestamp: '0x1', baseFeePerGas: '0x0', gasLimit: '0x5f5e100', gasUsed: '0x0', transactions: [] }
      : method === 'eth_sendRawTransaction' ? toHex(9n, { size: 32 })
      : method === 'eth_getTransactionReceipt' ? (++tries < from ? busy() : { transactionHash: params[0], status, blockNumber: '0x1', blockHash: toHex(1n, { size: 32 }), transactionIndex: '0x0', gasUsed: '0x1', cumulativeGasUsed: '0x1', effectiveGasPrice: '0x1', from: account.address, to: USDT, logs: [], logsBloom: `0x${'0'.repeat(512)}`, type: '0x0', contractAddress: null })
      : busy();
  };

  it('is looked at with one question for each of the four things, and at every node once when they fail', async () => {
    says = chain();
    expect(await depositState(owner(1), USDT)).toEqual({ tokenBalance: 5n, gasBalance: 100n, allowance: 6n, approvalCost: 120_000n * 50_000_000n });
    expect(asked).toHaveLength(4);
    asked.length = 0;
    says = busy;
    const started = Date.now();
    await expect(depositState(owner(1), USDT)).rejects.toThrow();
    expect(nodesAsked().sort()).toEqual([0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2]);
    expect(Date.now() - started).toBeLessThan(2000);
  });

  it('gives its permission once, and waits for it also when a node does not answer in between', async () => {
    vi.useFakeTimers();
    says = chain({ from: 8 });
    const done = approvePermit2(account, USDT);
    await vi.advanceTimersByTimeAsync(5000);
    expect(await done).toBe(toHex(9n, { size: 32 }));
    const sent = asked.filter((q) => q.method === 'eth_sendRawTransaction');
    expect(sent).toHaveLength(1);
    // For this coin and for good: a second permission would cost another fee in BNB, with the next deposit.
    const { to, value = 0n, data, chainId } = parseTransaction(sent[0].params[0]);
    expect([to, value, chainId]).toEqual([USDT.toLowerCase(), 0n, 56]);
    expect(decodeFunctionData({ abi: erc20Abi, data: data! })).toEqual({ functionName: 'approve', args: [PERMIT2, maxUint256] });
  });

  it('says when the permission was turned down, and when nobody knows what became of it', async () => {
    vi.useFakeTimers();
    says = chain({ status: '0x0' });
    await expect(approvePermit2(account, USDT)).rejects.toBeInstanceOf(ApprovalFailed);
    says = chain({ from: Infinity });
    const end = approvePermit2(account, USDT).catch((e: Error) => e.name);
    await vi.advanceTimersByTimeAsync(59_000);
    expect(await Promise.race([end, Promise.resolve('still waiting')])).toBe('still waiting');
    await vi.advanceTimersByTimeAsync(2000);
    // A kind of error the app has words for (see trouble.ts): BNB Chain did not answer.
    expect(await end).toBe('WaitForTransactionReceiptTimeoutError');
  });

  it('is sent a little BNB at the price the gas helper was told, not at one a node names later', async () => {
    says = chain();
    await sendGas(account, owner(0xabc), 12_345n, 7_777n);
    const [{ params }] = asked.filter((q) => q.method === 'eth_sendRawTransaction');
    expect(parseTransaction(params[0])).toMatchObject({ to: owner(0xabc), value: 12_345n, gas: 21_000n, gasPrice: 7_777n, chainId: 56 });
    expect(asked.some((q) => q.method === 'eth_gasPrice')).toBe(false);
  });
});
