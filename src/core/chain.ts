// Plain BNB Chain reads and one write, through public nodes: what sits in the ordinary deposit
// address before it moves into the hidden account. Works in Node and in the browser.
import { type Hex, type PrivateKeyAccount, createPublicClient, createWalletClient, erc20Abi, fallback, http, maxUint256 } from 'viem';
import { bsc } from 'viem/chains';

/** Uniswap's Permit2 contract, same address on every chain. AnomaPay pulls deposits through it. */
export const PERMIT2 = '0x000000000022D473030F116dDEE9F6B43aC78BA3' as const;

/** Asked about the deposit address, and never about a trade: see RECORD_NODES in outside.ts. */
export const ADDRESS_NODES = ['https://bsc-rpc.publicnode.com', 'https://bsc-dataseed.bnbchain.org', 'https://bsc-dataseed1.binance.org'];
const transport = () => fallback(ADDRESS_NODES.map((url) => http(url, { timeout: 12_000 })));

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

export async function depositState(owner: Hex, token: Hex): Promise<DepositState> {
  const client = publicClient();
  const [tokenBalance, gasBalance, allowance, gasPrice] = await Promise.all([
    client.readContract({ address: token, abi: erc20Abi, functionName: 'balanceOf', args: [owner] }),
    client.getBalance({ address: owner }),
    client.readContract({ address: token, abi: erc20Abi, functionName: 'allowance', args: [owner, PERMIT2] }),
    client.getGasPrice(),
  ]);
  // An ERC-20 approval uses about 46,000 gas; 80,000 with a 1.5x price margin is a safe ceiling.
  return { tokenBalance, gasBalance, allowance, approvalCost: (80_000n * gasPrice * 3n) / 2n };
}

/** The chain took the approval and turned it down. Nothing moved but its fee. */
export class ApprovalFailed extends Error {
  constructor() {
    super('Approval transaction failed');
    this.name = 'ApprovalFailed';
  }
}

/** The one transaction the deposit address ever sends: let Permit2 move this token. Returns its hash once mined. */
export async function approvePermit2(account: PrivateKeyAccount, token: Hex): Promise<Hex> {
  const wallet = createWalletClient({ account, chain: bsc, transport: transport() });
  const hash = await wallet.writeContract({ address: token, abi: erc20Abi, functionName: 'approve', args: [PERMIT2, maxUint256] });
  const receipt = await publicClient().waitForTransactionReceipt({ hash, timeout: 60_000 });
  if (receipt.status !== 'success') throw new ApprovalFailed();
  return hash;
}

/** Sends a little BNB for gas. Used only by the optional gas helper on the server. */
export async function sendGas(from: PrivateKeyAccount, to: Hex, wei: bigint): Promise<Hex> {
  const wallet = createWalletClient({ account: from, chain: bsc, transport: transport() });
  return wallet.sendTransaction({ to, value: wei });
}
