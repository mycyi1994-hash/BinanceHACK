// Is what this project believes about BNB Chain true? This asks the chain itself.
//
//   npm run check:chain
//
// It only reads: nothing is sent or paid, and the keys are made up on the spot. It needs public
// nodes to answer, so unlike the tests it does not run on every push.
import { type Hex, BaseError, ContractFunctionRevertedError, createPublicClient, encodeAbiParameters, erc20Abi, fallback, http, keccak256, parseAbi, toBytes } from 'viem';
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';
import { bsc } from 'viem/chains';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { keyringFromSeed, newSeed } from '../src/core/account.js';
import { PERMIT2 } from '../src/core/chain.js';
import { SNAPSHOT, cashToken, chainOf, toUnits, tradableTokens } from '../src/core/config.js';
import { CrowdReader, crowdOf } from '../src/core/crowd.js';
import { depositRequest } from '../src/core/deposit.js';
import { ADDRESS_NODES } from '../src/core/nodes.js';
import { lookUp } from '../src/core/onlooker.js';
import { asTheReadmeSays, check, conclude } from './walk/report.js';

const chain = chainOf(SNAPSHOT);
const node = createPublicClient({ chain: bsc, transport: fallback(ADDRESS_NODES.map((url) => http(url))) });
const same = (a: string, b: string) => a.toLowerCase().replace(/^0x/, '') === b.toLowerCase().replace(/^0x/, '');

// ---------- the contracts AnomaPay names ----------

const FORWARDER = parseAbi(['function getProtocolAdapter() view returns (address)', 'function getLogicRef() view returns (bytes32)']);
for (const [what, address, key] of [
  ['the contract that holds the money', chain.forwarderAddress, chain.transferLogicVerifyingKey],
  ['the contract that carries out swaps', chain.genericCallForwarderAddress, chain.genericCallLogicVerifyingKey],
] as Array<[string, Hex, string]>) {
  const [adapter, logic] = await Promise.all([
    node.readContract({ address, abi: FORWARDER, functionName: 'getProtocolAdapter' }),
    node.readContract({ address, abi: FORWARDER, functionName: 'getLogicRef' }),
  ]);
  check(`${what} obeys AnomaPay's main contract and nobody else`, same(adapter, chain.protocolAdapterAddress), address);
  check(`${what} follows exactly the rules this app proves against`, same(logic, key));
}

// ---------- the signature that moves a deposit in ----------

// A throwaway address that owns nothing. A good signature gets past Permit2's check and stops
// only where the money would be moved; a bad one is turned away before.
await initSdkNode();
const usdt = cashToken(chain);
const from = privateKeyToAccount(generatePrivateKey());
const { permit, signature } = await depositRequest({ chain, token: usdt, amount: toUnits('3', usdt.decimals), keyring: keyringFromSeed(newSeed()), from });
const { permitted, spender, nonce, deadline, witness } = permit.message;

const PERMIT2_ABI = parseAbi([
  'struct TokenPermissions { address token; uint256 amount; }',
  'struct PermitTransferFrom { TokenPermissions permitted; uint256 nonce; uint256 deadline; }',
  'struct SignatureTransferDetails { address to; uint256 requestedAmount; }',
  'function permitWitnessTransferFrom(PermitTransferFrom permit, SignatureTransferDetails transferDetails, address owner, bytes32 witness, string witnessTypeString, bytes signature)',
  'error InvalidSigner()',
  'error InvalidAmount(uint256 maxAmount)',
]);
const boundTo = (root: Hex) => keccak256(encodeAbiParameters([{ type: 'bytes32' }, { type: 'bytes32' }], [keccak256(toBytes('Witness(bytes32 actionTreeRoot)')), root]));

/** Where Permit2 stops: "TRANSFER_FROM_FAILED" means that the signature was good. */
async function stopsAt(o: { by?: Hex; caller?: Hex; asks?: bigint; into?: Hex } = {}): Promise<string> {
  try {
    await node.simulateContract({
      address: PERMIT2,
      abi: PERMIT2_ABI,
      functionName: 'permitWitnessTransferFrom',
      account: o.caller ?? spender,
      args: [
        { permitted, nonce, deadline },
        { to: spender, requestedAmount: o.asks ?? permitted.amount },
        from.address,
        boundTo(o.into ?? witness.actionTreeRoot),
        'Witness witness)TokenPermissions(address token,uint256 amount)Witness(bytes32 actionTreeRoot)',
        o.by ?? signature,
      ],
    });
    return 'nowhere';
  } catch (e) {
    const no = e instanceof BaseError ? e.walk((x) => x instanceof ContractFunctionRevertedError) : null;
    if (!(no instanceof ContractFunctionRevertedError)) throw e;
    return no.reason ?? no.data?.errorName ?? no.shortMessage;
  }
}
const right = await stopsAt();
check('the real Permit2 contract takes the signature this app makes for a deposit, and stops only because the made-up address holds no money', right === 'TRANSFER_FROM_FAILED', right);
const other = await privateKeyToAccount(generatePrivateKey()).signTypedData(permit);
for (const [what, o, wanted] of [
  ['signed with another key', { by: other }, 'InvalidSigner'],
  ['used by another contract', { caller: '0x000000000000000000000000000000000000dEaD' }, 'InvalidSigner'],
  ['used for another deposit', { into: keccak256(toBytes('another one')) }, 'InvalidSigner'],
  ['used for more money than was signed for', { asks: permitted.amount + 1n }, 'InvalidAmount'],
] as Array<[string, Parameters<typeof stopsAt>[0], string]>) {
  const at = await stopsAt(o);
  check(`and refuses it ${what}`, at === wanted, at);
}

// ---------- the things to trade ----------

const wrong: string[] = [];
const listed = tradableTokens(chain);
for (const t of listed) {
  const address = t.address as Hex;
  const [symbol, decimals] = await Promise.all([
    node.readContract({ address, abi: erc20Abi, functionName: 'symbol' }),
    node.readContract({ address, abi: erc20Abi, functionName: 'decimals' }),
  ]);
  // AnomaPay writes some names in capitals that their contracts write small.
  if (symbol.toUpperCase() !== t.symbol.toUpperCase() || decimals !== t.decimals) wrong.push(`${t.symbol} (${t.decimals}) is ${symbol} (${decimals})`);
}
check(`all ${listed.length} listed coins, stocks and dollars: name and decimal places are what their contracts say`, !wrong.length, wrong.join(', '));

// ---------- the count of hidden records, and the money ----------

const marks = await new CrowdReader(chain).read();
const { total, day, week } = crowdOf(marks);
check('the count of hidden records can be read, today and for the past', total > 0 && day >= 0 && day <= week && week <= total, `${total} in all, ${day} in a day, ${week} in a week`);
const there = marks.at(-1)!.there!;
const lying = chain.tokens.filter((t) => there[t.symbol] > 0).map((t) => `${there[t.symbol]} ${t.symbol}`);
check('so can what lies in AnomaPay in all: every coin now and at an earlier day, and the cash at every mark', [marks.at(-1)!, marks.find((m) => Object.keys(m.there!).length > 1)!].every((m) => chain.tokens.every((t) => m.there![t.symbol] >= 0)) && marks.every((m) => m.there![usdt.symbol] >= 0), lying.join(', '));

// ---------- what the web page finds out about an address ----------

// The address that put PancakeSwap on the chain in 2020. Everybody knows whose it is.
const PANCAKE = '0x0F9399FC81DaC77908A2Dde54Bb87Ee2D17a3373';
const began = Date.now();
const took = { present: 0, all: 0 };
const { sent = 0, past } = await lookUp(PANCAKE, chain, { first: () => (took.present = Date.now() - began) });
took.all = Date.now() - began;
const since = new Date(past?.since ?? 0).toISOString().slice(0, 10);
check('the past of an address can be read: since when it is in use, the last things it did, and what came in', since.startsWith('2020-09') && past?.did.length === 3 && past.came.length === 3, `in use since ${since}, ${sent} transactions sent; what lies there after ${took.present} ms, all of it after ${took.all} ms`);

asTheReadmeSays('check:chain');
conclude();
