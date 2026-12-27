// An AnomaPay account is a set of keys made on the device. There is no sign-up: the address
// exists as soon as the keys do. This file runs on the phone; the bot server only
// ever receives what `viewKeysOf` returns.
//
// The caller must have run the toolkit's `initSdk()` first.
import {
  KeyPair,
  NullifierKeyPair,
  type SupportedChainConfig,
  type UserKeyring,
  createUserKeyringFromIkm,
  decodePayAddress,
  getPayAddressFromKeyring,
  isValidPayAddress,
} from '@anomaorg/anoma-app-sdk';
import { hkdf } from '@noble/hashes/hkdf';
import { sha256 } from '@noble/hashes/sha2';
import { bytesToHex, hexToBytes, toBytes, type Hex } from 'viem';
import { type PrivateKeyAccount, privateKeyToAccount } from 'viem/accounts';
import type { ChainSettings } from './config.js';

/** The one secret a user has: 32 random bytes. Everything else is derived from it. */
export function newSeed(): Uint8Array<ArrayBuffer> {
  return crypto.getRandomValues(new Uint8Array(new ArrayBuffer(32)));
}

/**
 * Separates this app's keys from any other app that might derive keys from the same bytes. Never
 * change it, whatever this app is called one day: everybody's money lies in the accounts it leads to.
 */
const SALT = 'anomapay-telegram-trading-bot/v1';

export function keyringFromSeed(seed: Uint8Array<ArrayBuffer>): UserKeyring {
  if (seed.length !== 32) throw new Error('Seed must be 32 bytes');
  return createUserKeyringFromIkm(seed, `${SALT}/account`);
}

/**
 * The key of a deposit address. Any other wallet can take it in, to fetch what this app cannot move.
 * `no`: which one. The first is 0, and everybody has that one. Whoever wants another gets 1, then 2, and with
 * the same 24 words the same ones in the same order on any phone.
 */
export function depositKeyFromSeed(seed: Uint8Array<ArrayBuffer>, no = 0): Hex {
  if (seed.length !== 32) throw new Error('Seed must be 32 bytes');
  return bytesToHex(hkdf(sha256, seed, `${SALT}/deposit${no ? `/${no}` : ''}`, '', 32));
}

/**
 * An ordinary BNB Chain address, made from the same seed, that money is sent to before it moves
 * into the hidden account. Its key never leaves the phone by itself.
 */
export const depositAccountFromSeed = (seed: Uint8Array<ArrayBuffer>, no = 0): PrivateKeyAccount => privateKeyToAccount(depositKeyFromSeed(seed, no));

/** The address other people (and the bot) use for this account. Safe to share. */
export function payAddressOf(keyring: UserKeyring): string {
  const address = getPayAddressFromKeyring(keyring);
  if (!isValidPayAddress(address)) throw new Error('Toolkit produced an invalid pay address');
  return address;
}

/**
 * Keys that let someone see the account but not spend from it:
 * - discovery keys find the account's encrypted records,
 * - the encryption key opens them (incoming amounts and tokens),
 * - the nullifier key tells which records were already spent.
 * Spending also needs a signature from the authority key, which is NOT included here.
 */
export interface ViewKeys {
  encryptionPrivateKey: Hex;
  nullifierKey: Hex;
  discoveryPrivateKey: Hex;
  discoveryPublicKey: Hex;
}

export function viewKeysOf(keyring: UserKeyring): ViewKeys {
  return {
    encryptionPrivateKey: bytesToHex(keyring.encryptionKeyPair.privateKey),
    nullifierKey: bytesToHex(keyring.nullifierKeyPair.nk),
    discoveryPrivateKey: bytesToHex(keyring.discoveryKeyPair.privateKey),
    discoveryPublicKey: bytesToHex(keyring.discoveryKeyPair.publicKey),
  };
}

/**
 * Shows the bot that whoever asks holds the account, and not only a sign-in that may be somebody else's: nobody but the
 * phone and the bot knows these keys. Nothing can be found out about them from it.
 */
export const proofOf = (keys: ViewKeys): Hex => bytesToHex(sha256(toBytes(['AnomaEASY arrived/v1', keys.discoveryPrivateKey, keys.encryptionPrivateKey, keys.nullifierKey].join(' '))));

/** Whether these view-only keys are the ones of this account. Its address holds the public half of each of them. */
export function viewKeysFit(payAddress: string, keys: ViewKeys): boolean {
  const secret = (hex: Hex) => hexToBytes(hex) as Uint8Array<ArrayBuffer>;
  try {
    const of = decodePayAddress(payAddress);
    return (
      bytesToHex(KeyPair.derivePublicKey(secret(keys.encryptionPrivateKey))) === bytesToHex(of.encryptionPublicKey) &&
      bytesToHex(KeyPair.derivePublicKey(secret(keys.discoveryPrivateKey))) === bytesToHex(of.discoveryPublicKey) &&
      bytesToHex(NullifierKeyPair.derivePublicKey(secret(keys.nullifierKey))) === bytesToHex(of.nullifierKeyCommitment) &&
      keys.discoveryPublicKey.toLowerCase() === bytesToHex(of.discoveryPublicKey)
    );
  } catch {
    // Not every number is a key.
    return false;
  }
}

/** Turns one network of AnomaPay's settings into the shape the toolkit works with. */
export function toChainConfig(chain: ChainSettings): SupportedChainConfig {
  const bytes = (hex: string) => hexToBytes(`0x${hex.replace(/^0x/, '')}`) as Uint8Array<ArrayBuffer>;
  return {
    chainId: chain.chainId,
    enabled: chain.enabled,
    testnet: chain.testnet,
    protocolAdapterAddress: chain.protocolAdapterAddress as Hex,
    transferLogicVerifyingKey: chain.transferLogicVerifyingKey,
    forwarderAddress: chain.forwarderAddress as Hex,
    percentageFee: chain.percentageFee,
    baseFee: 0,
    resourceFee: 0,
    genericCallForwarderAddress: chain.genericCallForwarderAddress as Hex,
    genericCallLogicVerifyingKey: chain.genericCallLogicVerifyingKey,
    network: chain.chain,
    tokens: chain.tokens.map((t) => ({ ...t, address: t.address as Hex, network: chain.chain, swapProviders: t.swapProviders as never })),
    feePublicKeys: {
      discoveryPublicKey: bytes(chain.feeDiscoveryPk),
      encryptionPublicKey: bytes(chain.feeEncryptionPk),
      authorityPublicKey: bytes(chain.feeAuthorityPk),
      nullifierKeyCommitment: bytes(chain.feeNullifierKeyCommitment),
    },
  };
}
