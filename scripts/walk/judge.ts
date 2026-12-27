// Could this request be carried out? AnomaPay's proof and the contracts behind it look at every part
// of one. Here the same is worked out anew, with the toolkit's basic functions and Permit2's own
// rules, and nothing of it is taken from the code that has made the request. What has to hold was
// read in the toolkit's source, in Anoma's documentation and in the audit report by Informal Systems
// (19 December 2025). The toolkit has to be ready (initSdkNode).
import {
  type ConsumedResource,
  type CreatedResource,
  type Parameters,
  AUTH_SIGNATURE_DOMAIN,
  calculateGenericCallLabelRef,
  calculateGenericCallValueRef,
  calculateLabelRef,
  calculateValueRefFromAuth,
  calculateValueRefFromUserAddress,
} from '@anomaorg/anoma-app-sdk';
import { type EncodedResource, ActionTree, AuthoritySignature, AuthorityVerifyingKey, Digest, NullifierKey, PublicKey, Resource, deriveNonceFromNullifiers } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, decodeFunctionData, encodeFunctionData, erc20Abi, parseAbi, recoverTypedDataAddress } from 'viem';
import type { ChainSettings } from '../../src/core/config.js';

export type Judgement = 'passes' | 'wrong owner' | 'wrong signature';

const same = (a: Uint8Array, b: Uint8Array) => Buffer.from(a).equals(Buffer.from(b));
const bytes = (base64: string) => new Uint8Array(Buffer.from(base64, 'base64'));
const is = (written: string, digest: Digest) => same(bytes(written), digest.toBytes());
export const publicKey = (written: string) => PublicKey.fromBase64(written).toBytes();

/** The mark that using this record up leaves on the chain. */
export const markOf = ({ resource, nullifierKey }: ConsumedResource) => Resource.decode(resource).nullifier(new NullifierKey(bytes(nullifierKey)));
/** What the owner signs: every mark and every new record of the request, in their order. */
const treeOf = ({ resources }: Parameters) => new ActionTree(resources.map((r) => ('consumed' in r ? markOf(r.consumed) : Resource.decode(r.created.resource).commitment())));
/** Whom a record belongs to is written into it as this. */
const ownedBy = (verifying: string, encryption: string) => calculateValueRefFromAuth(new AuthorityVerifyingKey(publicKey(verifying)), bytesToHex(publicKey(encryption)));

interface OwnersYes {
  senderAuthorizationSignature: string;
  senderAuthorizationVerifyingKey: string;
  senderEncryptionPublicKey: string;
}

/**
 * Whether whoever hands the request over may spend what is in it: the key named in the request is the
 * one the record belongs to (checks "h" in the audit report), and that key signed exactly this
 * request (check "i").
 */
export function judge(request: Parameters): Judgement {
  const message = treeOf(request).root().toBytes();
  for (const r of request.resources) {
    if (!('consumed' in r) || r.consumed.resource.isEphemeral) continue;
    const w = (r.consumed.witnessData as { TokenTransferPersistent: OwnersYes }).TokenTransferPersistent;
    if (!is(r.consumed.resource.valueRef, ownedBy(w.senderAuthorizationVerifyingKey, w.senderEncryptionPublicKey))) return 'wrong owner';
    try {
      new AuthorityVerifyingKey(publicKey(w.senderAuthorizationVerifyingKey)).verify(AUTH_SIGNATURE_DOMAIN, message, AuthoritySignature.fromBytes(bytes(w.senderAuthorizationSignature)));
    } catch {
      return 'wrong signature';
    }
  }
  return 'passes';
}

interface Permission {
  /** In seconds. */
  deadline: number;
  nonce: string;
  signature: string;
}
interface Wrap {
  permit2Data: Permission;
  senderWalletAddress: Hex;
  tokenContractAddress: Hex;
}
interface Calls {
  forwarderAddress: Hex;
  calls: Array<{ to: Hex; value: bigint | number | string; data: string }>;
}
const wrapIn = ({ witnessData }: ConsumedResource) => (witnessData as { TokenTransferEphemeralWrap?: Wrap }).TokenTransferEphemeralWrap;
const callsIn = ({ witnessData }: ConsumedResource) => (witnessData as { GenericCallEphemeral?: Calls }).GenericCallEphemeral;
/** Who gets something that was made: an account, or an ordinary address. */
const receiverIn = ({ witnessData }: CreatedResource) => witnessData as {
  TokenTransferPersistent?: { receiverDiscoveryPublicKey: string; receiverEncryptionPublicKey: string; receiverAuthorizationVerifyingKey: string; tokenContractAddress: Hex };
  TokenTransferEphemeralUnwrap?: { receiverWalletAddress: Hex; tokenContractAddress: Hex };
};

/**
 * A deposit and a trade carry a permission with a time until which it is good, and Permit2 refuses it
 * from then on. AnomaPay has taken up to 35 seconds to bring a request that far. Nor should anybody
 * hold a permission for longer than this app means to give it: a minute for a trade, half an hour for
 * a deposit. `now` is the true time in milliseconds.
 */
export function outOfTime({ resources }: Parameters, now: number): string | undefined {
  const used = resources.flatMap((r) => ('consumed' in r ? [r.consumed] : []));
  const most = used.some((c) => !c.resource.isEphemeral) ? 60 : 1800;
  for (const c of used) {
    const permission = wrapIn(c)?.permit2Data;
    if (!permission) continue;
    const left = Math.round(permission.deadline - now / 1000);
    if (left < 35 || left > most + 5) return `the permission is good for ${left} more seconds`;
  }
  return undefined;
}

/** https://github.com/Uniswap/permit2: the contract through which AnomaPay takes coins out of an ordinary address. */
const PERMIT2: Hex = '0x000000000022D473030F116dDEE9F6B43aC78BA3';
const TYPES = {
  PermitWitnessTransferFrom: [{ name: 'permitted', type: 'TokenPermissions' }, { name: 'spender', type: 'address' }, { name: 'nonce', type: 'uint256' }, { name: 'deadline', type: 'uint256' }, { name: 'witness', type: 'Witness' }],
  TokenPermissions: [{ name: 'token', type: 'address' }, { name: 'amount', type: 'uint256' }],
  Witness: [{ name: 'actionTreeRoot', type: 'bytes32' }],
} as const;
const at = (address: string) => address.toLowerCase();

/** AnomaPay's settings name the most records one request may have. */
const MOST_RECORDS = 50;

/**
 * What is wrong with a request, wherever it would be found out: by AnomaPay's server, by its proof, or
 * by the contracts. Whether its records are there and unspent is another question (see records.ts).
 * `now` is the true time in milliseconds.
 */
export async function faultIn(request: Parameters, chain: ChainSettings, now: number): Promise<string | undefined> {
  const { resources } = request;
  const most = chain.settings?.maxResources ?? MOST_RECORDS;
  if (resources.length > most) return `it has ${resources.length} records, and ${most} are the most`;
  // Without the right key there is no mark either, and the toolkit gives up.
  if (resources.some((r) => 'consumed' in r && new NullifierKey(bytes(r.consumed.nullifierKey)).commit().toBase64() !== r.consumed.resource.nkCommitment)) return 'a record comes with a key that is not its own';

  const [transfer, call] = [chain.transferLogicVerifyingKey, chain.genericCallLogicVerifyingKey].map((ref) => Digest.fromHex(ref));
  const [vault, trader] = [chain.forwarderAddress as Hex, chain.genericCallForwarderAddress as Hex];
  const root = treeOf(request).root();
  const nullifiers = resources.flatMap((r) => ('consumed' in r ? [markOf(r.consumed)] : []));
  const marks = [...nullifiers, ...resources.flatMap((r) => ('created' in r ? [Resource.decode(r.created.resource).commitment()] : []))].map((d) => d.toHex());
  if (new Set(marks).size !== marks.length) return 'the same record is in it twice';

  // Every kind of record has to come out even: nothing is made, and nothing gets lost.
  const sums = new Map<string, bigint>();
  const count = ({ logicRef, labelRef, quantity }: EncodedResource, sign: bigint) => sums.set(`${logicRef} ${labelRef}`, (sums.get(`${logicRef} ${labelRef}`) ?? 0n) + sign * BigInt(quantity));

  /** A record of a coin belongs to the program for coins, and says which coin and which contract holds it. */
  const notOf = (r: EncodedResource, token: Hex): string | undefined =>
    !is(r.logicRef, transfer!) ? 'a record of a coin belongs to another program'
    : !is(r.labelRef, calculateLabelRef(vault, token)) ? 'a record names another coin than the one that it is made of' : undefined;

  // The contracts carry the parts out in the order in which they stand there.
  /** What has been laid out so far for the trade, and what the calls of the trade have left to be taken back in. */
  const [laidOut, bought] = [new Map<string, bigint>(), new Map<string, bigint>()];
  let made = 0;
  /** Money that was laid out has to be picked up again. Nobody could fetch it from the contract that trades. */
  let picked = false;

  for (const part of resources) {
    if ('created' in part) {
      const { resource: r } = part.created;
      const { TokenTransferPersistent: account, TokenTransferEphemeralUnwrap: wallet } = receiverIn(part.created);
      count(r, -1n);
      if (!is(r.nonce, deriveNonceFromNullifiers(made++, nullifiers))) return 'the number of a new record does not come from what the request uses up';
      const wrong = notOf(r, (account ?? wallet)!.tokenContractAddress);
      if (wrong) return wrong;
      if (r.isEphemeral !== !!wallet) return 'what stays and what leaves are mixed up';
      if (account && !is(r.valueRef, ownedBy(account.receiverAuthorizationVerifyingKey, account.receiverEncryptionPublicKey))) return 'a new record belongs to somebody else than it says';
      if (!wallet) continue;
      if (!is(r.valueRef, calculateValueRefFromUserAddress(wallet.receiverWalletAddress))) return 'money leaves for another address than it says';
      if (at(wallet.receiverWalletAddress) === at(trader)) laidOut.set(at(wallet.tokenContractAddress), (laidOut.get(at(wallet.tokenContractAddress)) ?? 0n) + BigInt(r.quantity));
      continue;
    }

    const { resource: r } = part.consumed;
    const [wrap, trade] = [wrapIn(part.consumed), callsIn(part.consumed)];
    count(r, 1n);
    if (r.isEphemeral !== !!(wrap ?? trade)) return 'what was there and what comes in are mixed up';

    if (trade) {
      const calls = trade.calls.map(({ to, value, data }) => ({ to, value: BigInt(value), data: bytesToHex(bytes(data)) }));
      if (at(trade.forwarderAddress) !== at(trader) || !is(r.labelRef, calculateGenericCallLabelRef(trader))) return 'the trade goes through another contract';
      if (!is(r.logicRef, call!) || BigInt(r.quantity) !== 0n || !is(r.valueRef, calculateGenericCallValueRef(calls))) return 'the trade is not the one that the request says';
      picked = true;
      if (calls.length === 2) {
        // A payment in BNB: the wrapped coin that was laid out is unwrapped, and all of what comes out goes on.
        const [unwrapping, payment] = calls as [(typeof calls)[0], (typeof calls)[0]];
        const amount = laidOut.get(at(unwrapping.to));
        if (!amount || unwrapping.value || unwrapping.data !== encodeFunctionData({ abi: parseAbi(['function withdraw(uint256 amount)']), args: [amount] })) return 'another amount is unwrapped than was laid out for it';
        if (payment.value !== amount || payment.data !== '0x' || at(payment.to) === at(trader)) return 'what was unwrapped is not sent on as it is';
        continue;
      }
      for (const { to, data } of calls) {
        if (!data.startsWith('0x095ea7b3')) continue;
        const { args } = decodeFunctionData({ abi: erc20Abi, data }) as { args: readonly [Hex, bigint] };
        if (at(args[0]) === at(PERMIT2)) bought.set(at(to), args[1]);
        else if ((laidOut.get(at(to)) ?? 0n) !== args[1]) return 'the trade is given another amount than was laid out for it';
      }
      if (calls.length < 3 || !laidOut.size) return 'nothing was laid out for the trade';
    } else if (wrap) {
      const { permit2Data: { nonce, deadline, signature }, senderWalletAddress: from, tokenContractAddress: token } = wrap;
      const wrong = notOf(r, token);
      if (wrong) return wrong;
      if (!is(r.valueRef, calculateValueRefFromUserAddress(from))) return 'money comes from another address than it says';
      if (bytes(signature).length !== 65 || bytes(nonce).length !== 32) return 'the permission has the wrong form';
      if (at(from) === at(trader)) {
        // The contract that trades signs nothing. It hands out what its last call has set free, and no more.
        if (bought.get(at(token)) !== BigInt(r.quantity)) return 'another amount is taken back in than the trade sets free';
        continue;
      }
      const signer = await recoverTypedDataAddress({
        domain: { name: 'Permit2', chainId: chain.chainId, verifyingContract: PERMIT2 }, types: TYPES, primaryType: 'PermitWitnessTransferFrom', signature: bytesToHex(bytes(signature)),
        message: { permitted: { token, amount: BigInt(r.quantity) }, spender: vault, nonce: BigInt(bytesToHex(bytes(nonce))), deadline: BigInt(deadline), witness: { actionTreeRoot: bytesToHex(root.toBytes()) } },
      });
      if (at(signer) !== at(from)) return 'the permission is not signed by the address that the money comes from';
    } else if (!is(r.logicRef, transfer!)) return 'a record of a coin belongs to another program';
  }

  if ([...sums.values()].some((n) => n !== 0n)) return 'it does not add up';
  if (laidOut.size && !picked) return 'money is left with the contract that trades';
  const judged = judge(request);
  return judged === 'passes' ? outOfTime(request, now) : `the owner has not signed this: ${judged}`;
}

/** A request as it goes over the line (see toWire in src/core/anomapay.ts), read back. */
export function fromWire(body: any): Parameters {
  const camel = (s: string) => s.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());
  const read = ({ resource, ...rest }: any) => ({ ...rest, resource: { ...Object.fromEntries(Object.entries(resource).map(([k, v]) => [camel(k), v])), quantity: BigInt(resource.quantity) } });
  return { resources: body.resources.map((r: any) => ('consumed' in r ? { consumed: read(r.consumed) } : { created: read(r.created) })) } as Parameters;
}
