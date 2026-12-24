// Could this request be carried out? AnomaPay's proof checks two things before a hidden record may
// be spent, and here the same is done with the toolkit's own functions: the key named in the request
// is the one the record belongs to (checks "h" in the audit report by Informal Systems, 19 December
// 2025), and that key signed exactly this request (check "i").
import { type ConsumedResource, type Parameters, AUTH_SIGNATURE_DOMAIN, calculateValueRefFromAuth } from '@anomaorg/anoma-app-sdk';
import { ActionTree, AuthoritySignature, AuthorityVerifyingKey, NullifierKey, PublicKey, Resource } from '@anomaorg/arm-bindings';
import { bytesToHex } from 'viem';

export type Judgement = 'passes' | 'wrong owner' | 'wrong signature';

const same = (a: Uint8Array, b: Uint8Array) => Buffer.from(a).equals(Buffer.from(b));
const bytes = (base64: string) => new Uint8Array(Buffer.from(base64, 'base64'));
export const publicKey = (written: string) => PublicKey.fromBase64(written).toBytes();

/** The mark that using this record up leaves on the chain. */
export const markOf = ({ resource, nullifierKey }: ConsumedResource) => Resource.decode(resource).nullifier(new NullifierKey(bytes(nullifierKey)));

/** The toolkit has to be ready (initSdkNode). */
export function judge({ resources }: Parameters): Judgement {
  const tags = resources.map((r) => ('consumed' in r ? markOf(r.consumed) : Resource.decode(r.created.resource).commitment()));
  const message = new ActionTree(tags).root().toBytes();
  for (const r of resources) {
    if (!('consumed' in r) || r.consumed.resource.isEphemeral) continue;
    const w = (r.consumed.witnessData as { TokenTransferPersistent: { senderAuthorizationSignature: string; senderAuthorizationVerifyingKey: string; senderEncryptionPublicKey: string } }).TokenTransferPersistent;
    const signer = new AuthorityVerifyingKey(publicKey(w.senderAuthorizationVerifyingKey));
    if (!same(calculateValueRefFromAuth(signer, bytesToHex(publicKey(w.senderEncryptionPublicKey))).toBytes(), bytes(r.consumed.resource.valueRef))) return 'wrong owner';
    try {
      signer.verify(AUTH_SIGNATURE_DOMAIN, message, AuthoritySignature.fromBytes(bytes(w.senderAuthorizationSignature)));
    } catch {
      return 'wrong signature';
    }
  }
  return 'passes';
}

/**
 * A deposit and a trade carry a permission with a time until which it is good, and Permit2 refuses it
 * from then on. AnomaPay has taken up to 35 seconds to bring a request that far. Nor should anybody
 * hold a permission for longer than this app means to give it: a minute for a trade, half an hour for
 * a deposit. `now` is the true time in milliseconds.
 */
export function outOfTime({ resources }: Parameters, now: number): string | undefined {
  const used = resources.flatMap((r) => ('consumed' in r ? [r.consumed] : []));
  const most = used.some((c) => !c.resource.isEphemeral) ? 60 : 1800;
  for (const { witnessData } of used) {
    const permission = (witnessData as { TokenTransferEphemeralWrap?: { permit2Data: { deadline: number } } }).TokenTransferEphemeralWrap?.permit2Data;
    if (!permission) continue;
    const left = Math.round(permission.deadline - now / 1000);
    if (left < 35 || left > most + 5) return `the permission is good for ${left} more seconds`;
  }
  return undefined;
}

/** A request as it goes over the line (see toWire in src/core/anomapay.ts), read back. */
export function fromWire(body: any): Parameters {
  const camel = (s: string) => s.replace(/_([a-z])/g, (_, c: string) => c.toUpperCase());
  const read = ({ resource, ...rest }: any) => ({ ...rest, resource: { ...Object.fromEntries(Object.entries(resource).map(([k, v]) => [camel(k), v])), quantity: BigInt(resource.quantity) } });
  return { resources: body.resources.map((r: any) => ('consumed' in r ? { consumed: read(r.consumed) } : { created: read(r.created) })) } as Parameters;
}
