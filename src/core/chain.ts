// Plain BNB Chain reads and two small writes, through public nodes: what sits in the ordinary
// deposit addresses before it moves into the hidden accounts. Works in Node and in the browser.
import { type Hex, type PrivateKeyAccount, type PublicClient, WaitForTransactionReceiptTimeoutError, createPublicClient, createWalletClient, erc20Abi, fallback, http, maxUint256, parseAbi } from 'viem';
import { bsc } from 'viem/chains';

/** Uniswap's Permit2 contract, same address on every chain. AnomaPay pulls deposits through it. */
export const PERMIT2 = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;

/** Asked about the deposit address, and never about a trade: see RECORD_NODES in outside.ts. */
export const ADDRESS_NODES = ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.bnbchain.org', 'https://bsc-dataseed1.binance.org'];
/**
 * Each node is asked only once, and the next one when it fails. Whoever asks looks again by
 * themselves a little later, so a node that says "come back in a quarter of an hour" keeps nobody waiting.
 */
const node = (url: string) => http(url, { timeout: 5_000, retryCount: 0 });
const transport = () => fallback(ADDRESS_NODES.map(node), { retryCount: 0 });

export const publicClient = () => createPublicClient({ chain: bsc, transport: transport() });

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

/** An ERC-20 approval uses about 46,000 gas. 80,000 at one and a half times the price is a safe ceiling. */
export const APPROVAL_GAS = 120_000n;

export async function depositState(owner: Hex, token: Hex): Promise<DepositState> {
  const client = publicClient();
  const [tokenBalance, gasBalance, allowance, gasPrice] = await Promise.all([
    client.readContract({ address: token, abi: erc20Abi, functionName: 'balanceOf', args: [owner] }),
    client.getBalance({ address: owner }),
    client.readContract({ address: token, abi: erc20Abi, functionName: 'allowance', args: [owner, PERMIT2] }),
    client.getGasPrice(),
  ]);
  return { tokenBalance, gasBalance, allowance, approvalCost: APPROVAL_GAS * gasPrice };
}

/** So many addresses fit into one question with every node above (tried with 1,000). */
const AT_ONCE = 500;
const READS = parseAbi(['function getCurrentBlockTimestamp() view returns (uint256)', 'function balanceOf(address) view returns (uint256)']);

export interface Lying {
  /** The time on the chain for which this holds. */
  at: number;
  /** Token units, one number per address. */
  balances: bigint[];
}

async function readBalances(client: PublicClient, owners: Hex[], token: Hex): Promise<Lying> {
  const time = { address: bsc.contracts.multicall3.address, abi: READS, functionName: 'getCurrentBlockTimestamp' } as const;
  const of = (owner: Hex) => ({ address: token, abi: READS, functionName: 'balanceOf', args: [owner] }) as const;
  const parts = await Promise.all(
    Array.from({ length: Math.ceil(owners.length / AT_ONCE) }, async (_, i) => {
      const contracts = [time, ...owners.slice(i * AT_ONCE, (i + 1) * AT_ONCE).map(of)];
      const [seconds, ...balances] = await client.multicall({ contracts, allowFailure: false, batchSize: 0 });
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
    const found = await readBalances(createPublicClient({ chain: bsc, transport: node(url) }), owners, token).catch((e) => void (trouble = e));
    if (found && isNews(found.at)) return found;
  }
  throw trouble;
}

/** Waits until a transaction stands on the chain, for a minute at most. A question that fails is asked again. */
export async function mined(hash: Hex): Promise<'success' | 'reverted'> {
  const client = publicClient();
  for (const end = performance.now() + 60_000; performance.now() < end; await new Promise((ok) => setTimeout(ok, 1000))) {
    const receipt = await client.getTransactionReceipt({ hash }).catch(() => undefined);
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
  const wallet = createWalletClient({ account, chain: bsc, transport: transport() });
  const hash = await wallet.writeContract({ address: token, abi: erc20Abi, functionName: 'approve', args: [PERMIT2, maxUint256] });
  if ((await mined(hash)) !== 'success') throw new ApprovalFailed();
  return hash;
}

/** Sends a little BNB. Used only by the optional gas helper on the server. The price is the caller's, so no node can name a wild one. */
export function sendGas(from: PrivateKeyAccount, to: Hex, wei: bigint, gasPrice: bigint): Promise<Hex> {
  return createWalletClient({ account: from, chain: bsc, transport: transport() }).sendTransaction({ to, value: wei, gas: 21_000n, gasPrice });
}
