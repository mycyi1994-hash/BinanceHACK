// Sends tokens out of the hidden account: to another AnomaPay address (stays hidden) or to an
// ordinary BNB Chain address (a withdrawal, visible on the chain). The phone signs it
// (miniapp/src/wallet.ts). Mirrors the official web app (read from its code on 2026-12-22).
//
// Status: builds and signs offline and runs against stand-in servers (test/money.test.ts,
// test/wallet.test.ts); not yet run with real money.
import {
  type AppResource,
  type Receiver,
  type UserKeyring,
  ParametersDraftResolver,
  PayloadBuilder,
  TransferBuilder,
  appendGenericCallLeg,
  buildUnwrapNativeCalls,
  decodePayAddress,
  getUserPublicKeysFromKeyring,
  isValidPayAddress,
} from '@anomaorg/anoma-app-sdk';
import { type Hex, isAddress } from 'viem';
import { toChainConfig } from './account.js';
import { PERMIT2 } from './chain.js';
import { type ChainSettings, type TokenInfo, SNAPSHOT } from './config.js';
import { inOnePiece } from './format.js';
import { choosePieces, mostPieces } from './pieces.js';
import type { Draft } from './request.js';

/** `plain`: what arrives there is BNB itself, and not the wrapped kind that lies in the hidden account. */
export type Destination = { kind: 'anomapay'; payAddress: string } | { kind: 'wallet'; address: Hex; plain?: true };

/** The one coin here that is a wrapping: https://bscscan.com/token/0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c. Its contract gives out one BNB for each. */
export const WRAPPED_SYMBOL = 'WBNB';

/** Reads what the user pasted: an AnomaPay address, an ordinary 0x address, or neither. */
export function parseDestination(text: string): Destination | null {
  const t = inOnePiece(text);
  if (isAddress(t)) return { kind: 'wallet', address: t };
  if (isValidPayAddress(t)) return { kind: 'anomapay', payAddress: t };
  return null;
}

/** What wallets put around an address in a QR code: "ethereum:0x…@56/transfer?address=0x…". https://eips.ethereum.org/EIPS/eip-681 */
const CODE = /^[a-z][a-z\d+.-]*:(?:pay-)?(0x[\da-f]{40})(?:@(\w+))?(?:\/(\w+))?(?:\?(.*))?$/i;

/**
 * The address in a QR code. A code for another chain is left as it is, and is then no address: an
 * exchange may not find money that comes over a chain it did not name.
 */
export function addressInCode(text: string, chainId: number): string {
  const [, address, on, call, more] = CODE.exec(text.trim()) ?? [];
  // To send a coin, the code names the contract of the coin first, and who gets it behind.
  const to = call === 'transfer' ? new URLSearchParams(more).get('address') : call ? undefined : address;
  return (!on || Number(on) === chainId ? to : undefined) ?? text.trim();
}

/** What an address of Tron, Bitcoin, Solana and TON looks like, and a code that names another network itself. */
const ELSEWHERE = [/^T[1-9A-HJ-NP-Za-km-z]{33}$/, /^bc1[a-z\d]{39,59}$/i, /^[1-9A-HJ-NP-Za-km-z]{43,44}$/, /^[EUk0]Q[\w-]{46}$/, /^(?!https?:|mailto:|tel:|tg:|wc:)[a-z][a-z\d+.-]*:[\w-]{25,}/i];

/** Whether this is an address after all, only of a network to which nothing can be sent from here. Whoever copied it at an exchange chose the wrong one there. */
export function isElsewhere(text: string, chainId: number): boolean {
  const [code, , on] = CODE.exec(text.trim()) ?? [];
  return code ? on !== undefined && Number(on) !== chainId : ELSEWHERE.some((x) => x.test(inOnePiece(text)));
}

/** Addresses that take money and never give it back: nobody holds a key to them. */
const NOBODY = ['0x0000000000000000000000000000000000000000', '0x000000000000000000000000000000000000dead'];

/**
 * Whether money sent to this ordinary address would be lost for certain: an address nobody has the
 * key of, the contract of a coin, or one of AnomaPay's own contracts. People paste those by
 * mistake, because they are the addresses a coin's page shows.
 */
export function isDeadEnd(address: string, chain: ChainSettings): boolean {
  const contracts = [...SNAPSHOT.configurations.filter((c) => c.chainId === chain.chainId), chain].flatMap((c) => [
    c.forwarderAddress, c.genericCallForwarderAddress, c.protocolAdapterAddress, ...c.tokens.map((t) => t.address),
  ]);
  return [...NOBODY, PERMIT2, ...contracts].some((x) => x.toLowerCase() === address.toLowerCase());
}

/** Whether the coin has to be unwrapped on its way there. */
export const unwraps = (to: Destination, token: TokenInfo): boolean => to.kind === 'wallet' && to.plain === true && token.symbol === WRAPPED_SYMBOL;
/** What a request for this payment is made of, as far as its size goes, see `mostPieces`. */
export const kindOf = (to: Destination, token: TokenInfo): 'payment' | 'unwrapping' => (unwraps(to, token) ? 'unwrapping' : 'payment');

/** Like the swap builder: returns a function that builds the request for a given fee, not yet signed. */
export async function transferRequestBuilder(o: {
  chain: ChainSettings;
  token: TokenInfo;
  /** In the token's smallest unit, not counting the fee. */
  amount: bigint;
  to: Destination;
  /** The account's unspent records of this token. */
  resources: AppResource[];
  keyring: UserKeyring;
}): Promise<(fee: bigint) => Draft> {
  const config = toChainConfig(o.chain);
  const token = { ...o.token, address: o.token.address as Hex, network: o.chain.chain, swapProviders: o.token.swapProviders as never };
  const builder = await TransferBuilder.init(o.chain.transferLogicVerifyingKey);
  // To arrive as BNB, the wrapped coin goes to the contract that carries out trades. In the same transaction that one unwraps it, and sends on what comes out.
  const calls = o.to.kind === 'wallet' && unwraps(o.to, o.token) ? buildUnwrapNativeCalls({ weth: token.address, amount: o.amount, receiver: o.to.address }) : undefined;
  const receiver: Receiver =
    o.to.kind === 'anomapay'
      ? { type: 'AnomaAddress', userPublicKeys: decodePayAddress(o.to.payAddress), quantity: o.amount, token }
      : { type: 'EvmAddress', address: calls ? config.genericCallForwarderAddress : o.to.address, quantity: o.amount, token };

  const most = mostPieces(o.chain, kindOf(o.to, o.token));
  return (fee) => {
    const resolver = new ParametersDraftResolver(builder, getUserPublicKeysFromKeyring(o.keyring), o.keyring.nullifierKeyPair.nk, config);
    resolver.addReceiver(receiver);
    resolver.addReceiver({ type: 'AnomaAddress', userPublicKeys: config.feePublicKeys, quantity: fee, token });
    const parts = resolver.build(choosePieces(o.resources, o.amount + fee, most));
    return new PayloadBuilder(calls ? appendGenericCallLeg(parts, { chain: config, calls }) : parts);
  };
}
