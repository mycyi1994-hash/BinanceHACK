// Moves tokens from the ordinary deposit address into the hidden account ("shielding").
// The deposit address signs one Permit2 message; AnomaPay's server submits the transaction,
// so the deposit address needs gas only once, for the approval of Permit2 (see chain.ts).
// Mirrors the official web app (read from its code on 2026-12-22).
//
// Status: a deposit made this way has gone through with real money.
import { type Parameters, type UserKeyring, TransferBuilder } from '@anomaorg/anoma-app-sdk';
import { type Hex, type PrivateKeyAccount, hexToBytes } from 'viem';
import { PERMIT2 } from './chain.js';
import type { ChainSettings, TokenInfo } from './config.js';

const base64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes));
/** The official app gives the signature 30 minutes to be used. */
const DEADLINE_SECONDS = 30 * 60;

const PERMIT_TYPES = {
  PermitWitnessTransferFrom: [
    { name: 'permitted', type: 'TokenPermissions' },
    { name: 'spender', type: 'address' },
    { name: 'nonce', type: 'uint256' },
    { name: 'deadline', type: 'uint256' },
    { name: 'witness', type: 'Witness' },
  ],
  TokenPermissions: [
    { name: 'token', type: 'address' },
    { name: 'amount', type: 'uint256' },
  ],
  Witness: [{ name: 'actionTreeRoot', type: 'bytes32' }],
} as const;

/** The message the deposit address signs. It names the token, the amount, who may pull it, and the exact deposit. */
export function permitMessage(o: { chainId: number; token: Hex; amount: bigint; spender: Hex; nonce: Uint8Array; deadline: number; actionTreeRoot: string }) {
  return {
    domain: { name: 'Permit2', chainId: o.chainId, verifyingContract: PERMIT2 },
    types: PERMIT_TYPES,
    primaryType: 'PermitWitnessTransferFrom',
    message: {
      permitted: { token: o.token, amount: o.amount },
      spender: o.spender,
      nonce: BigInt(`0x${[...o.nonce].map((b) => b.toString(16).padStart(2, '0')).join('')}`),
      deadline: BigInt(o.deadline),
      // What the signature is bound to: exactly this deposit into exactly this hidden account.
      witness: { actionTreeRoot: `0x${o.actionTreeRoot.replace(/^0x/, '')}` as Hex },
    },
  } as const;
}

export async function depositRequest(o: {
  chain: ChainSettings;
  token: TokenInfo;
  /** In the token's smallest unit. */
  amount: bigint;
  keyring: UserKeyring;
  /** The ordinary address that holds the tokens now. */
  from: PrivateKeyAccount;
  /** The true time in milliseconds, where the clock of this device may be wrong. */
  now?: number;
}): Promise<{ parameters: Parameters; permit: ReturnType<typeof permitMessage>; signature: Hex }> {
  const builder = await TransferBuilder.init(o.chain.transferLogicVerifyingKey);
  const token = o.token.address as Hex;
  const { createdResource, consumedResource, actionTree } = builder.client.createMintResources({
    userAddress: o.from.address,
    forwarderAddress: o.chain.forwarderAddress as Hex,
    token,
    quantity: o.amount,
    keyring: o.keyring,
  });

  const nonce = crypto.getRandomValues(new Uint8Array(32));
  const deadline = Math.floor((o.now ?? Date.now()) / 1000) + DEADLINE_SECONDS;
  const permit = permitMessage({ chainId: o.chain.chainId, token, amount: o.amount, spender: o.chain.forwarderAddress as Hex, nonce, deadline, actionTreeRoot: actionTree.toWitness() });
  const signature = await o.from.signTypedData(permit);

  const parameters = builder.buildMintParameters(
    { createdResource, consumedResource },
    { nonce: base64(nonce), deadline, signature: base64(hexToBytes(signature)) },
    o.from.address,
    token,
    o.keyring,
  );
  return { parameters, permit, signature };
}
