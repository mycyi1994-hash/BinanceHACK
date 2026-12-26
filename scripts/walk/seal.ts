// A record as AnomaPay writes it onto the chain: encrypted, so that only the account it is for can
// open it. The toolkit has a function that opens one and none that makes one. What is in it, and in
// which order, was found by trying: the toolkit opens what this makes.
import { type EncodedResource, Ciphertext, PublicKey, SecretKey } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, encodeAbiParameters, hexToBytes, toEventSelector, zeroHash } from 'viem';

const little = (n: bigint, bytes: number) => Uint8Array.from({ length: bytes }, (_, i) => Number((n >> BigInt(8 * i)) & 255n));
const bytes = (base64: string) => Uint8Array.from(Buffer.from(base64, 'base64'));
const withLength = (b: Uint8Array) => [little(BigInt(b.length), 8), b];

const LISTS = 'bytes32[], bytes32[], bytes32[], bytes32[]';
/** The receipt of a transaction with AnomaPay's main contract that has made these records. Of each it writes down the mark alone. */
export const slipOf = (contract: string, made: string[]) => ({
  status: '0x1', from: `0x${'0'.repeat(40)}`, to: contract,
  logs: [{
    address: contract, topics: [toEventSelector(`event ActionExecuted(bytes32, ${LISTS})`)],
    data: encodeAbiParameters([{ type: 'bytes32' }, ...Array<{ type: 'bytes32[]' }>(4).fill({ type: 'bytes32[]' })], [zeroHash, [], [], made.map((m): Hex => `0x${m}`), made.map(() => zeroHash)]),
  }],
});

/** `names`: the contract and the coin that the record says it stands for. `to`: the encryption key of its account. The toolkit has to be ready (initSdkNode). */
export function sealed(r: EncodedResource, names: { forwarder: Hex; token: Hex }, to: Uint8Array): Hex {
  const parts = [
    bytes(r.logicRef), bytes(r.labelRef), little(r.quantity, 16), bytes(r.valueRef), Uint8Array.of(r.isEphemeral ? 1 : 0), bytes(r.nonce), bytes(r.nkCommitment), bytes(r.randSeed),
    ...withLength(hexToBytes(names.forwarder)), ...withLength(hexToBytes(names.token)),
  ];
  return bytesToHex(Ciphertext.encrypt(new Uint8Array(Buffer.concat(parts)), new PublicKey(new Uint8Array(to)), SecretKey.random()).inner());
}
