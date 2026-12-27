// Plain BNB Chain reads and two small writes, through public nodes: what sits in the ordinary
// deposit addresses before it moves into the hidden accounts. Works in Node and in the browser.
//
// viem's ready-made clients bring everything they can do along. The phone has to load whatever
// stands here before it shows anything, so each question is taken from viem by itself.
import { type Hex, type PrivateKeyAccount, type Transport, WaitForTransactionReceiptTimeoutError, createClient, erc20Abi, fallback, http, maxUint256, parseAbi } from 'viem';
import { getBalance, getGasPrice, getTransactionCount, getTransactionReceipt, multicall, readContract, sendTransaction, writeContract } from 'viem/actions';
import { bsc } from 'viem/chains';
import { ADDRESS_NODES } from './nodes.js';
import { pause } from './patience.js';

/** Uniswap's Permit2 contract, same address on every chain. AnomaPay pulls deposits through it. */
export const PERMIT2 = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;

/**
 * Each node is asked only once, and the next one when it fails. Whoever asks looks again by
 * themselves a little later, so a node that says "come back in a quarter of an hour" keeps nobody waiting.
 */
const node = (url: string) => http(url, { timeout: 5_000, retryCount: 0 });
const over = (transport: Transport, account?: PrivateKeyAccount) => createClient({ account, chain: bsc, transport });
/** Any of the nodes, one after the other. */
const anyNode = (account?: PrivateKeyAccount) => over(fallback(ADDRESS_NODES.map(node), { retryCount: 0 }), account);
/** The same, but the one that comes first otherwise comes last. It has heard of the addresses in use, and need not hear which one will be the next. */
const anotherNode = () => over(fallback([...ADDRESS_NODES.slice(1), ...ADDRESS_NODES.slice(0, 1)].map(node), { retryCount: 0 }));

/** How much BNB (wei) an address holds. */
export const bnbOf = (address: Hex): Promise<bigint> => getBalance(anyNode(), { address });
/** How many transactions an address has ever sent. */
export const sentBy = (address: Hex): Promise<number> => getTransactionCount(anyNode(), { address });

export interface DepositState {
  /** Token units waiting in the deposit address. */
  tokenBalance: bigint;
  /** BNB (wei) available there for the one-time approval. */
  gasBalance: bigint;
  /** How much Permit2 may already move. */
  allowance: bigint;
  /** BNB (wei) the one-time approval would cost right now, with a margin. */
  approvalCost: bigint;
}

/** An ERC-20 approval uses about 46,000 gas, so that 80,000 is a safe ceiling. */
const APPROVAL_GAS = 80_000n;
/** What the approval costs at this price of gas, with half of it on top: the price may rise until it is made. */
export const approvalCost = (gasPrice: bigint): bigint => (APPROVAL_GAS * gasPrice * 3n) / 2n;
/** And the price of gas that went into it. */
export const gasPriceIn = (cost: bigint): bigint => (cost * 2n) / (APPROVAL_GAS * 3n);

export async function depositState(owner: Hex, token: Hex): Promise<DepositState> {
  const client = anyNode();
  const [tokenBalance, gasBalance, allowance, gasPrice] = await Promise.all([
    readContract(client, { address: token, abi: erc20Abi, functionName: 'balanceOf', args: [owner] }),
    getBalance(client, { address: owner }),
    readContract(client, { address: token, abi: erc20Abi, functionName: 'allowance', args: [owner, PERMIT2] }),
    getGasPrice(client),
  ]);
  return { tokenBalance, gasBalance, allowance, approvalCost: approvalCost(gasPrice) };
}

/** So many addresses fit into one question with every node above (tried with 1,000). */
const AT_ONCE = 500;
const READS = parseAbi(['function getCurrentBlockTimestamp() view returns (uint256)', 'function balanceOf(address) view returns (uint256)']);

interface Lying {
  /** The time on the chain for which this holds. */
  at: number;
  /** Token units, one number per address. */
  balances: bigint[];
}

async function readBalances(client: ReturnType<typeof over>, owners: Hex[], token: Hex): Promise<Lying> {
  const time = { address: bsc.contracts.multicall3.address, abi: READS, functionName: 'getCurrentBlockTimestamp' } as const;
  const of = (owner: Hex) => ({ address: token, abi: READS, functionName: 'balanceOf', args: [owner] }) as const;
  const parts = await Promise.all(
    Array.from({ length: Math.ceil(owners.length / AT_ONCE) }, async (_, i) => {
      const contracts = [time, ...owners.slice(i * AT_ONCE, (i + 1) * AT_ONCE).map(of)];
      const [seconds, ...balances] = await multicall(client, { contracts, allowFailure: false, batchSize: 0 });
      return { at: Number(seconds) * 1000, balances };
    }),
  );
  return { at: Math.min(...parts.map((p) => p.at)), balances: parts.flatMap((p) => p.balances) };
}

/**
 * What of one coin lies at each of these addresses. All are asked for in one question, so it says
 * nothing about any one of them. `isNews` gets the time an answer holds for: a public node can be
 * minutes behind, and then the next one is asked.
 */
export async function balancesAt(owners: Hex[], token: Hex, isNews: (at: number) => boolean = () => true): Promise<Lying> {
  let trouble: unknown = new Error('Every node is behind');
  for (const url of ADDRESS_NODES) {
    const found = await readBalances(over(node(url)), owners, token).catch((e) => void (trouble = e));
    if (found && isNews(found.at)) return found;
  }
  throw trouble;
}

/** Whether this address has ever been used, as far as that still shows: in what lies there, or in what it has sent. Asked of one that this phone does not use yet. */
export async function isUsed(address: Hex, token: Hex): Promise<boolean> {
  const client = anotherNode();
  const [sent, bnb, units] = await Promise.all([
    getTransactionCount(client, { address }),
    getBalance(client, { address }),
    readContract(client, { address: token, abi: erc20Abi, functionName: 'balanceOf', args: [address] }),
  ]);
  return sent > 0 || bnb > 0n || units > 0n;
}

/** Waits until a transaction stands on the chain, for a minute at most. A question that fails is asked again. */
export async function mined(hash: Hex): Promise<'success' | 'reverted'> {
  const client = anyNode();
  for (const end = performance.now() + 60_000; performance.now() < end; await pause(1000)) {
    const receipt = await getTransactionReceipt(client, { hash }).catch(() => undefined);
    if (receipt) return receipt.status;
  }
  throw new WaitForTransactionReceiptTimeoutError({ hash });
}

/** The chain took the approval and turned it down. Nothing moved but its fee. */
export class ApprovalFailed extends Error {
  constructor() {
    super('Approval transaction failed');
    this.name = 'ApprovalFailed';
  }
}

/** The one transaction the deposit address ever sends: let Permit2 move this token. Returns its hash once it stands. */
export async function approvePermit2(account: PrivateKeyAccount, token: Hex): Promise<Hex> {
  const hash = await writeContract(anyNode(account), { account, chain: bsc, address: token, abi: erc20Abi, functionName: 'approve', args: [PERMIT2, maxUint256] });
  if ((await mined(hash)) !== 'success') throw new ApprovalFailed();
  return hash;
}

/** Sends a little BNB. Used only by the optional gas helper on the server. The price is the caller's, so no node can name a wild one. */
export function sendGas(from: PrivateKeyAccount, to: Hex, wei: bigint, gasPrice: bigint): Promise<Hex> {
  return sendTransaction(anyNode(from), { account: from, chain: bsc, to, value: wei, gas: 21_000n, gasPrice });
}
