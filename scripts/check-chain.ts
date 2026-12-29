// Is what this project believes about BNB Chain true? This asks the chain itself.
//
//   npm run check:chain
//
// It only reads: nothing is sent or paid, and the keys are made up on the spot. It needs public
// nodes to answer, so unlike the tests it does not run on every push, but once a day by itself:
// see .github/workflows/still-fits.yml.
import { buildUnwrapNativeCalls, encodeGenericCalls } from '@anomaorg/anoma-app-sdk';
import { type Hex, BaseError, ContractFunctionRevertedError, createPublicClient, encodeAbiParameters, erc20Abi, fallback, http, keccak256, numberToHex, pad, parseAbi, toBytes } from 'viem';
import { generatePrivateKey, privateKeyToAccount } from 'viem/accounts';
import { bsc } from 'viem/chains';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { keyringFromSeed, newSeed } from '../src/core/account.js';
import { PERMIT2 } from '../src/core/chain.js';
import { coinOf } from '../src/core/coins.js';
import { counterOf } from '../src/core/company.js';
import { SNAPSHOT, cashToken, chainOf, toUnits, tokenCalled, tradableTokens } from '../src/core/config.js';
import { CrowdReader, grownIn } from '../src/core/crowd.js';
import { depositRequest } from '../src/core/deposit.js';
import { DexScreenerPrices } from '../src/core/market.js';
import { ADDRESS_NODES, RECORD_NODES, askNode } from '../src/core/nodes.js';
import { lookUp } from '../src/core/onlooker.js';
import { CHECKED_WITH, behind, marksIn } from '../src/core/outside.js';
import { NoAnswer, pause } from '../src/core/patience.js';
import { PRACTICE_FEE } from '../src/core/practice.js';
import { WRAPPED_SYMBOL } from '../src/core/transfer.js';
import { asTheReadmeSays, check, conclude } from './walk/report.js';

const chain = chainOf(SNAPSHOT);
const node = createPublicClient({ chain: bsc, transport: fallback(ADDRESS_NODES.map((url) => http(url))) });
const same = (a: string, b: string) => a.toLowerCase().replace(/^0x/, '') === b.toLowerCase().replace(/^0x/, '');

// A public node that is silent for a moment says nothing about what is asked here.
process.on('uncaughtException', (e) => {
  console.error(e instanceof NoAnswer ? `\nA public node of BNB Chain does not answer right now (${e.message}). Please try once more in a minute.` : e);
  process.exit(1);
});

// ---------- the contracts AnomaPay names ----------

const { programs, stopped } = await behind(chain).catch(() => {
  console.log('No node of BNB Chain answers from here. This check needs one.');
  process.exit(1);
});
check('behind the two contracts stand the programs that this version was made for, and nobody has stopped them', programs.join() === CHECKED_WITH.join() && !stopped, `${programs.join(' and ')}${stopped ? ', stopped' : ''}`);

const FORWARDER = parseAbi(['function getProtocolAdapter() view returns (address)', 'function getLogicRef() view returns (bytes32)']);
for (const [what, address, key] of [
  ['the contract that holds the money', chain.forwarderAddress, chain.transferLogicVerifyingKey],
  ['the contract that carries out swaps', chain.genericCallForwarderAddress, chain.genericCallLogicVerifyingKey],
] as Array<[string, Hex, string]>) {
  const [adapter, logic] = await Promise.all([
    node.readContract({ address, abi: FORWARDER, functionName: 'getProtocolAdapter' }),
    node.readContract({ address, abi: FORWARDER, functionName: 'getLogicRef' }),
  ]);
  check(`${what} takes orders from AnomaPay's main contract`, same(adapter, chain.protocolAdapterAddress), address);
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

// ---------- a payment that arrives as BNB ----------

// No money lies with the contract that trades, so the node is told to suppose that some does. Then it plays through what that contract would do.
const wbnb = tokenCalled(chain, WRAPPED_SYMBOL)!.address as Hex;
const [trader, someone, some] = [chain.genericCallForwarderAddress as Hex, `0x${'1'.repeat(40)}` as Hex, toUnits('0.01', 18)];
/** Where the contract of wrapped BNB writes down how much an address has: https://bscscan.com/address/0xbb4CdB9CBd36B01bD1cBaEBF2De08d9173bc095c#code */
const line = keccak256(encodeAbiParameters([{ type: 'address' }, { type: 'uint256' }], [trader, 3n]));
const [played] = await node.simulateBlocks({
  traceTransfers: true,
  blocks: [{
    stateOverrides: [{ address: wbnb, stateDiff: [{ slot: line, value: pad(numberToHex(some)) }] }],
    calls: [chain.protocolAdapterAddress as Hex, someone].map((account) => ({
      account, to: trader, abi: parseAbi(['function forwardCall(bytes32 logicRef, bytes input) returns (bytes output)']), functionName: 'forwardCall' as const,
      args: [`0x${chain.genericCallLogicVerifyingKey.replace(/^0x/, '')}` as Hex, encodeGenericCalls(buildUnwrapNativeCalls({ weth: wbnb, amount: some, receiver: someone }))] as const,
    })),
  }],
});
const [asAnomaPay, asAnybody] = played!.calls as unknown as [{ status: string; logs?: Array<{ topics: Hex[]; data: Hex }> }, { status: string }];
/** The last thing that moves: BNB itself, from the contract to the address. */
const arrives = asAnomaPay.logs?.findLast(({ topics }) => topics.length === 3 && same(topics[2]!, pad(someone)));
check('BNB can be paid out as BNB: the contract that trades unwraps it and sends on all of it', asAnomaPay.status === 'success' && same(arrives?.topics[1] ?? '0x', pad(trader)) && BigInt(arrives!.data) === some, `${asAnomaPay.status}: ${arrives ? BigInt(arrives.data) : 'nothing'} of ${some}`);
check('and it does so for nobody but AnomaPay\'s main contract', asAnybody.status === 'failure', asAnybody.status);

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

const SHARES = parseAbi(['function uiMultiplier() view returns (uint256)']);
const stocks = await Promise.all(listed.filter((t) => t.kind === 'bstock').map(async (t) => [t.symbol, coinOf(t.symbol).shares, Number(await node.readContract({ address: t.address as Hex, abi: SHARES, functionName: 'uiMultiplier' })) / 1e18] as const));
// Dividends make it a little more than a whole number.
check(`each of the ${stocks.length} stock tokens stands for as many shares as the app says`, stocks.every(([, said, is]) => Math.abs(is / said - 1) < 0.05), stocks.filter(([, , is]) => is !== 1).map(([symbol, , is]) => `${symbol} ${is.toFixed(3)}`).join(', '));

// ---------- what a transaction has really made ----------

/** A public node now and then refuses one question among many, or does not answer it. Then the other one is asked, and so on in turn. */
async function askOne<T>(method: string, ...params: unknown[]): Promise<T> {
  for (let i = 1; ; i++) {
    try {
      return (await askNode(RECORD_NODES[(i - 1) % RECORD_NODES.length]!, [{ method, params }], fetch))[0] as T;
    } catch (e) {
      if (i === 6) throw e;
      await pause(i * 500);
    }
  }
}
const hex = (n: number) => `0x${n.toString(16)}`;
// The newest one that made any records: where the contract's own counter rose the last time. Whose it is stays unsaid here.
const counter = async (block: number) => Number(await askOne<string>('eth_call', { to: chain.protocolAdapterAddress, data: '0xc44956d1' }, hex(block)));
let above = Number(await askOne<string>('eth_blockNumber')) - 200;
const total = await counter(above);
let below = above - 500_000;
while (above - below > 1) {
  const middle = Math.floor((above + below) / 2);
  if ((await counter(middle)) === total) above = middle;
  else below = middle;
}
const rose = total - (await counter(below));
const logs = await askOne<Array<{ transactionHash: string }>>('eth_getLogs', { address: chain.protocolAdapterAddress, fromBlock: hex(above), toBlock: hex(above) });
const newest = await Promise.all([...new Set(logs.map((l) => l.transactionHash))].map((hash) => askOne<Parameters<typeof marksIn>[0] & { gasUsed: Hex; effectiveGasPrice: Hex }>('eth_getTransactionReceipt', hash)));
const made = newest.map((receipt) => marksIn(receipt, chain.protocolAdapterAddress));
check('the marks that this app reads from a transaction are as many as the contract itself has counted', rose > 0 && made.reduce((n, marks) => n + (marks?.size ?? 0), 0) === rose, `${rose} records in the newest one`);

// AnomaPay names its own fee only to an account, and only where it is on offer. It cannot be less for long than what the network takes. So this
// does not say that practice is right, but it does say when it can no longer be.
const bnb = (await new DexScreenerPrices(chain).prices([WRAPPED_SYMBOL]))[WRAPPED_SYMBOL] ?? 0;
const cost = Math.max(...newest.map((r) => (Number(r.gasUsed) * Number(r.effectiveGasPrice)) / 1e18)) * bnb;
check('the fee that practice takes is still of the size of what such a transaction costs on the chain', cost > 0 && PRACTICE_FEE > cost && PRACTICE_FEE < cost * 5, `practice ${PRACTICE_FEE}, the newest one ${cost.toFixed(4)} dollars`);

// ---------- how much lies in AnomaPay, and how many others put some in ----------

// All of it at once: what a phone leaves for a minute later would be missing here.
const crowd = new CrowdReader(chain, { closer: Infinity });
await crowd.read();
/** How often cash came in, and of how many of these times it is known by now who put it in. */
const told = () => [grownIn(crowd.marks!).length, grownIn(crowd.marks!).filter((m) => m.by).length] as const;
// `read` waits six seconds for that. What no machine of that node has told by then is asked for again a minute later.
for (let i = 0; i < 100 && told()[0] > told()[1]; i++) await pause(1_000);
const [came, named] = told();
check('a public node tells from which addresses the cash came that others have put in', named > 0 && named >= came * 0.9, `${named} of ${came} times in five weeks`);
const marks = crowd.marks!;
// So many at least: of a few it may still not be known.
const others = counterOf(marks, [], true);
const people = (days: number, amount: number) => others(marks.at(-1)!.at - days * 86_400_000, marks.at(-1)!.at, { symbol: usdt.symbol, amount }) ?? -1;
const many = [1, 10, 100].map((amount) => people(28, amount));
check('how many others put in as much can be counted, and the more it is, the fewer they are', many.every((n, i) => n >= 0 && n <= (many[i - 1] ?? Infinity)), `in four weeks ${many[0]} at least 1 USDT, ${many[1]} at least 10 USDT (${people(7, 10)} of them in the last seven days), ${many[2]} at least 100 USDT`);
// Of most coins hardly anybody has any there, and this is read by everybody. So it does not name how much of which.
const there = marks.at(-1)!.there!;
const lying = `${Math.round(there[usdt.symbol])} USDT, and something of ${chain.tokens.filter((t) => t !== usdt && there[t.symbol] > 0).length} of the ${chain.tokens.length - 1} others`;
check('so can what lies in AnomaPay in all: every coin now and at an earlier day, and the cash at every mark', [marks.at(-1)!, marks.find((m) => Object.keys(m.there!).length > 1)!].every((m) => chain.tokens.every((t) => m.there![t.symbol] >= 0)) && marks.every((m) => m.there![usdt.symbol] >= 0), lying);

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
