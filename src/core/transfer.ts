// Sends tokens out of the hidden account: to another AnomaPay address (stays hidden) or to an
// ordinary BNB Chain address (a withdrawal, visible on the chain). Signed with the authority key,
// so this runs on the phone only. Mirrors the official web app (read from its code on 2026-12-22).
//
// Status: builds and signs offline and runs against stand-in servers (test/money.test.ts,
// test/wallet.test.ts); not yet run with real money.
import {
  type AppResource,
  type Parameters,
  type Receiver,
  type UserKeyring,
  ParametersDraftResolver,
  PayloadBuilder,
  TransferBuilder,
  decodePayAddress,
  getUserPublicKeysFromKeyring,
  isValidPayAddress,
} from '@anomaorg/anoma-app-sdk';
import { type Hex, isAddress } from 'viem';
import { toChainConfig } from './account.js';
import type { ChainSettings, TokenInfo } from './config.js';

export type Destination = { kind: 'anomapay'; payAddress: string } | { kind: 'wallet'; address: Hex };

/** Reads what the user pasted: an AnomaPay address, an ordinary 0x address, or neither. */
export function parseDestination(text: string): Destination | null {
  const t = text.trim();
  if (isAddress(t)) return { kind: 'wallet', address: t };
  if (isValidPayAddress(t)) return { kind: 'anomapay', payAddress: t };
  return null;
}

/** Like the swap builder: returns a function that builds the signed request for a given fee. */
export async function transferRequestBuilder(o: {
  chain: ChainSettings;
  token: TokenInfo;
  /** In the token's smallest unit, not counting the fee. */
  amount: bigint;
  to: Destination;
  /** The account's unspent records of this token. */
  resources: AppResource[];
  keyring: UserKeyring;
}): Promise<(fee: bigint) => Parameters> {
  const config = toChainConfig(o.chain);
  const token = { ...o.token, address: o.token.address as Hex, network: o.chain.chain, swapProviders: o.token.swapProviders as never };
  const builder = await TransferBuilder.init(o.chain.transferLogicVerifyingKey);
  const receiver: Receiver =
    o.to.kind === 'wallet'
      ? { type: 'EvmAddress', address: o.to.address, quantity: o.amount, token }
      : { type: 'AnomaAddress', userPublicKeys: decodePayAddress(o.to.payAddress), quantity: o.amount, token };

  return (fee) => {
    const resolver = new ParametersDraftResolver(builder, getUserPublicKeysFromKeyring(o.keyring), o.keyring.nullifierKeyPair.nk, config);
    resolver.addReceiver(receiver);
    resolver.addReceiver({ type: 'AnomaAddress', userPublicKeys: config.feePublicKeys, quantity: fee, token });
    return new PayloadBuilder(resolver.build(o.resources)).withAuthorization(o.keyring.authorityKeyPair.privateKey).build();
  };
}
