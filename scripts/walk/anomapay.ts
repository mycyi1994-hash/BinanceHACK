// AnomaPay's two servers, played: the one that is asked for prices and fees and is handed the
// requests, and the one that the hidden records are read from (records.ts). They answer in the
// formats read from the official app's code and in Anoma's documentation, and they take nothing that
// the real ones, the proof or the contracts would not take (judge.ts).
import { PublicKey } from '@anomaorg/arm-bindings';
import { type Hex, bytesToHex, keccak256, stringToHex } from 'viem';
import { type ChainSettings, type Settings, NETWORK, SNAPSHOT, chainOf } from '../../src/core/config.js';
import { faultIn, fromWire, judge, publicKey } from './judge.js';
import { type HiddenRecords, type Request, recordsIn } from './records.js';
import { slipOf } from './seal.js';

export const chain = chainOf(SNAPSHOT, NETWORK);
export const tokenAt = (address: string) => chain.tokens.find((t) => t.address.toLowerCase() === address.toLowerCase())!;
export const units = (n: number, decimals: number) => BigInt(Math.round(n * 1e6)) * 10n ** BigInt(decimals - 6);

/** Stand-in prices with their change over a day and over the last hour. Of a coin that hardly anybody trades the source does not name the latter. 1 USDT buys 250,000 PEPE. */
export const PRICES: Record<string, [price: number, day: number, hour?: number]> = {
  PEPE: [0.000004, 6.7, 0.8], TSLAB: [421.1, -1.2, 0.3], FLOKI: [0.0000512, 3.1, -0.4], NVDAB: [181.4, 0.8, 0.1], WBNB: [871.2, 1.4, -0.2], $BANANA: [0.0121, 12.4, 2.1], TUT: [0.0187, -7.9],
};
const priceOf = (symbol: string) => (symbol === 'USDT' ? 1 : (PRICES[symbol]?.[0] ?? 1));

/** A price that a trading house has named, and until when it holds (seconds). It is known again by its number. */
interface Offer {
  number: string;
  expiry: number;
}

/** How AnomaPay is at the moment, and what it knows. */
export interface AnomaPayWorld {
  /** The true time. */
  now: () => number;
  /** How the requests end that it is asked about from now on. */
  outcome: 'completed' | 'failed' | 'pending';
  /** Why a request has failed, as it says it. */
  why: string;
  /** Stages it reports before the outcome, used up one per question. */
  stages: string[];
  /** Makes the price move: 0.9 means 10% worse. */
  rate: number;
  /** For so many seconds a price holds. */
  expiryIn: number;
  /** It refuses this region. */
  blocked: boolean;
  /** Its server for settings and payments is in trouble. The one that the records are read from is another, and answers. */
  unwell: boolean;
  /** And the other way round: the one that the records are read from is in trouble. */
  unread: boolean;
  /** It is asked too much at the moment, and turns away what it is handed. */
  crowded: boolean;
  /** What it takes for each request (USDT), and on top of that for each hidden record in it. */
  fee: number;
  perRecord: number;
  /** It names its fee only for a request that the account has signed. */
  insists: boolean;
  /** It does not carry out a payment that unwraps BNB on its way. */
  noUnwrapping?: boolean;
  /** It takes a second request that uses up the same record as an open one, and only finds out later that no more than one of them can go through. */
  trusting?: boolean;
  /** What it says about its coins and contracts. */
  settings: unknown;
  /** It takes what it is handed, but its answer to that never arrives: nothing comes, or the line breaks. */
  cut: false | 'silent' | 'broken';
  /** The hidden accounts, and every request that was handed over. */
  records: HiddenRecords;
  submitted: Request[];
  /** What lies at the ordinary deposit address, and how much of it AnomaPay may take: a deposit comes from there. */
  deposit: { token: bigint; allowance: bigint };
  /** Which of the addresses of a phone that is. If it is not said, it is the one that a phone asks about. */
  depositAt?: string;
  offers: Offer[];
  /** `usable`: questions about the fee that it could have carried out as they were. */
  asked: { quotes: number; fees: number; durations: number; usable: number };
  quotedAmounts: bigint[];
  /** Whatever it would have refused with real money. */
  errors: string[];
}

/** What it answers. `silent`: nothing ever comes. `broken`: the line does. `arranged`: a refusal that was arranged here, and no fault of whoever asks. */
export type Said = { status: number; data: unknown; arranged?: true } | 'silent' | 'broken';
const says = (data: unknown, status = 200): Said => ({ status, data });
const refuses = (error: string, status: number): Said => ({ status, data: { error }, arranged: true });

/** What it has taken goes through, whether or not a phone is still asking. */
export function goThrough(world: AnomaPayWorld): void {
  for (const r of world.submitted.filter((x) => !x.end)) {
    r.end = 'completed';
    world.deposit.token -= world.records.finish(r, world.now());
  }
}

/** What it asks for a request, in the coin that the fee is taken in. */
const feeOf = (world: AnomaPayWorld, body: any, { symbol, decimals }: { symbol: string; decimals: number }) => units((world.fee + world.perRecord * recordsIn(body)) / priceOf(symbol), decimals);
/** What a request pays it, and in which coin. */
function paidIn(body: any): { token: Hex; amount: bigint } | undefined {
  const mine = bytesToHex(PublicKey.fromHex(chain.feeEncryptionPk).toBytes());
  const isMine = ({ witnessData: { TokenTransferPersistent: to } }: any) => to && bytesToHex(publicKey(to.receiverEncryptionPublicKey)) === mine;
  const fee = body.resources.flatMap((r: any) => (r.created ? [r.created] : [])).find(isMine);
  return fee && { token: fee.witnessData.TokenTransferPersistent.tokenContractAddress, amount: BigInt(fee.resource.quantity) };
}
/** For so many seconds a price has to hold when a trade is handed over: so long the proof can take. https://docs.anoma.net/swaps */
const PROVING = 35;

/** It may have moved to other contracts since. Then a request has to be made for those that it names. */
function chainNamedBy({ settings }: AnomaPayWorld): ChainSettings {
  try {
    return chainOf(settings as Settings, NETWORK);
  } catch {
    return chain;
  }
}

/** Why it does not take a request. */
async function wrongWith(world: AnomaPayWorld, body: any): Promise<{ error: string; code?: string } | undefined> {
  const request = fromWire(body);
  const wrong = (await faultIn(request, chainNamedBy(world), world.now())) ?? world.records.wrongWith(body, world.trusting ? [] : world.submitted.filter((r) => !r.end));
  if (wrong) return { error: wrong };
  const [first] = body.resources;
  const from: string | undefined = first.consumed?.witnessData?.TokenTransferEphemeralWrap?.senderWalletAddress;
  if (from) {
    if (world.depositAt && from.toLowerCase() !== world.depositAt.toLowerCase()) return { error: 'the money lies at another address' };
    const amount = BigInt(first.consumed.resource.quantity);
    // Whoever puts money in pays nothing for it.
    return amount > world.deposit.token || amount > world.deposit.allowance ? { error: 'the deposit address does not hold this much, or has not set it free' } : undefined;
  }
  // It takes a fee that is up to a twentieth too small.
  const fee = paidIn(body);
  if (world.fee > 0 && (!fee || fee.amount * 100n < feeOf(world, body, tokenAt(fee.token)) * 95n)) return { error: `the fee is too small: ${fee?.amount}` };
  const trade = body.resources.find((r: any) => r.consumed?.witnessData?.GenericCallEphemeral);
  // Two calls: BNB is unwrapped on its way out. Nobody has to name a price for that.
  if (!trade || trade.consumed.witnessData.GenericCallEphemeral.calls.length === 2) return undefined;
  const called = trade.consumed.witnessData.GenericCallEphemeral.calls.map((c: any) => `0x${Buffer.from(c.data, 'base64').toString('hex')}`);
  const offer = world.offers.find((o) => called.includes(o.number));
  if (!offer) return { error: 'nobody has named this price' };
  return offer.expiry - world.now() / 1000 < PROVING ? { error: 'The price does not hold for long enough', code: 'SWAP_QUOTE_EXPIRED' } : undefined;
}

/** What it says to one question. `key`: the one that a question for records comes with. */
export async function anomaPaySays(world: AnomaPayWorld, { method, url, key, body = '' }: { method: string; url: URL; key: string | null; body?: string }): Promise<Said> {
  if (url.host.startsWith('galileo.')) {
    if (world.unread) return refuses('Service Unavailable', 503);
    const said = await world.records.says(url.pathname, key, method === 'POST' ? JSON.parse(body) : undefined);
    return said ? says(said) : refuses('Unauthorized', 401);
  }
  if (world.blocked) return refuses('Unavailable For Legal Reasons', 451);
  if (world.unwell) return refuses('Service Unavailable', 503);
  if (url.pathname === '/configuration/all') return says(world.settings);
  if (url.pathname === '/swap/bsc/quote') {
    world.asked.quotes++;
    const [sell, buy] = ['sell_token', 'buy_token'].map((x) => tokenAt(url.searchParams.get(x)!)) as [ReturnType<typeof tokenAt>, ReturnType<typeof tokenAt>];
    const asked = BigInt(url.searchParams.get('sell_amount')!);
    world.quotedAmounts.push(asked);
    const amount = Number(asked) / 10 ** sell.decimals;
    const buyAmount = units(((amount * priceOf(sell.symbol)) / priceOf(buy.symbol)) * world.rate, buy.decimals);
    const offer: Offer = { number: `0x51${(world.offers.length + 1).toString(16).padStart(8, '0')}`, expiry: Math.floor(world.now() / 1000) + world.expiryIn };
    world.offers.push(offer);
    return says({ quotes: [{ provider: 'bebop', buyAmount: buyAmount.toString(), minBuyAmount: ((buyAmount * 99n) / 100n).toString(), expiry: offer.expiry, approvalTarget: `0x${'3'.repeat(40)}`, tx: { to: `0x${'4'.repeat(40)}`, data: offer.number, value: '0' } }] });
  }
  if (url.pathname === '/transactions/bsc/estimate-duration') return world.asked.durations++, says({ estimatedTotalSeconds: 45 });
  if (url.pathname === '/transactions/bsc/estimate-fee') {
    world.asked.fees++;
    const { feeToken, transaction } = JSON.parse(body);
    const calls = transaction.resources.flatMap((r: any) => r.consumed?.witnessData?.GenericCallEphemeral?.calls ?? []);
    if (world.noUnwrapping && calls.some((c: any) => Buffer.from(c.data, 'base64').toString('hex').startsWith('2e1a7d4d'))) return refuses('this call is not supported', 400);
    const usable = judge(fromWire(transaction)) === 'passes';
    if (usable) world.asked.usable++;
    else if (world.insists) return says({ error: 'the owner has not signed this' }, 400);
    return says({ baseFee: feeOf(world, transaction, tokenAt(feeToken)).toString(), percentageFee: '0' });
  }
  if (url.pathname === '/transactions/bsc' && method === 'POST') {
    if (world.crowded) return refuses('Too Many Requests', 429);
    const handed = JSON.parse(body);
    const wrong = await wrongWith(world, handed);
    if (wrong?.code) return { ...(says(wrong, 400) as object), arranged: true } as Said;
    if (wrong) return world.errors.push(`AnomaPay would refuse this: ${wrong.error}`), says(wrong, 400);
    const id = `req-${world.submitted.length + 1}`;
    world.submitted.push({ id, hash: keccak256(stringToHex(id)), body: handed });
    return world.cut || says({ requestId: id });
  }
  if (url.pathname.startsWith('/transactions/receipt/')) return says(slipOf(chain.protocolAdapterAddress, world.records.made(url.pathname.split('/').at(-1)!)));
  const request = world.submitted.find((r) => url.pathname === `/transactions/${r.id}`);
  if (!request) return says({ error: 'no stand-in' }, 404);
  if (!request.end && world.stages.length) return says({ status: world.stages.shift() });
  if (!request.end && world.outcome === 'completed') goThrough(world);
  if (!request.end && world.outcome === 'failed') request.end = 'failed';
  return says(request.end === 'completed' ? { status: 'completed', transactionHash: request.hash } : request.end === 'failed' ? { status: 'failed', error: world.why } : { status: 'pending' });
}
