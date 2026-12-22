// Everything the phone does with money, in one place: read the hidden balance, deposit, trade,
// send out. The signing key is used here and nowhere else.
//
// Each step is written to a diagnostics log (never keys, never request bodies), so that when a
// real-money step fails the exact server answer can be copied and looked at.
//
// Status: the requests are built and signed the way the official AnomaPay app does it and are
// covered by offline tests; talking to AnomaPay with real money has not been run yet.
import { type AppResource, type Parameters, type UserKeyring, InsufficientResourcesError, getResourcesForToken } from '@anomaorg/anoma-app-sdk';
import type { Hex, PrivateKeyAccount } from 'viem';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, viewKeysOf } from '../../src/core/account';
import { type SwapQuote, AnomaPayBackend, AnomaPayIndexer, ApiError, PendingError } from '../../src/core/anomapay';
import { balancesOf, loadUnspent } from '../../src/core/balance';
import { type DepositState, approvePermit2, depositState } from '../../src/core/chain';
import { type ChainSettings, type TokenInfo, NETWORK, chainOf, fromUnits } from '../../src/core/config';
import { depositRequest } from '../../src/core/deposit';
import { bestQuote, settleFee, swapRequestBuilder } from '../../src/core/swap';
import { type Destination, transferRequestBuilder } from '../../src/core/transfer';

// ---------- diagnostics ----------

const lines: string[] = [];
export function log(text: string): void {
  lines.push(`${new Date().toISOString().slice(11, 23)} ${text}`);
  if (lines.length > 400) lines.shift();
}
export const diagnostics = () => lines.join('\n');

/** fetch that records where it went and what came back. Request bodies and headers are never recorded. */
const loggedFetch: typeof fetch = async (input, init) => {
  const url = new URL(String(input instanceof Request ? input.url : input));
  const where = `${init?.method ?? 'GET'} ${url.host}${url.pathname}`;
  const started = performance.now();
  try {
    const res = await fetch(input, init);
    const ms = Math.round(performance.now() - started);
    if (res.ok) log(`${where} -> ${res.status} (${ms} ms)`);
    else log(`${where} -> ${res.status} (${ms} ms) ${(await res.clone().text()).slice(0, 600)}`);
    return res;
  } catch (e) {
    log(`${where} -> no answer: ${String(e)}`);
    throw e;
  }
};

/** Turns any failure into one sentence a person can act on. The raw detail stays in the log. */
export function explain(e: unknown): string {
  if (e instanceof PendingError) return 'AnomaPay가 요청을 받았지만, 결과를 아직 확인하지 못했습니다. 다시 시도하지 마세요 (같은 거래가 두 번 될 수 있습니다). 몇 분 뒤 잔고를 확인해 주세요.';
  if (e instanceof InsufficientResourcesError) return '잔고가 모자랍니다 (수수료까지 낼 만큼 있어야 합니다).';
  if (e instanceof ApiError) {
    if (e.regionBlocked) return 'AnomaPay가 지금 접속한 지역에서는 열리지 않습니다.';
    const detail = typeof e.body === 'object' && e.body ? JSON.stringify(e.body).slice(0, 200) : '';
    return `AnomaPay 서버가 요청을 받지 않았습니다 (${e.status}). ${detail}`;
  }
  // Chain-library errors carry a short summary next to a very long message.
  const short = (e as { shortMessage?: unknown } | null)?.shortMessage;
  const message = typeof short === 'string' ? short : e instanceof Error ? e.message : String(e);
  if (/Failed to fetch|NetworkError|Load failed/i.test(message)) return '인터넷 연결을 확인해 주세요. 서버에 닿지 못했습니다.';
  if (/^Not a plain number/.test(message)) return '수량을 숫자로 넣어 주세요. 예: 3 또는 0.5';
  return message;
}

// ---------- the wallet ----------

/**
 * Says what is happening now. `expectSeconds`: from this moment the screen counts the seconds
 * and shows this estimate next to them.
 */
export type Step = (text: string, expectSeconds?: number) => void;

/** What a caller may want to hear while a request is on its way. */
export interface SendOptions {
  /** AnomaPay has taken the request. From here the phone is no longer needed for it to finish. */
  accepted?: (requestId: string) => void;
}

/** The stages AnomaPay reports while it works on a request, in plain words. */
const STAGE: Record<string, string> = {
  pending: 'AnomaPay가 받았습니다. 차례를 기다리는 중',
  validating: 'AnomaPay가 요청을 검사하는 중',
  proofGeneration: 'AnomaPay가 증명을 만드는 중 (가장 오래 걸리는 단계)',
  broadcast: '체인에 올리는 중',
};
/** The official app assumes this many seconds when AnomaPay gives no estimate. */
const USUAL_SECONDS = 60;
export interface Balances {
  bySymbol: Map<string, bigint>;
  unspent: AppResource[];
  /** False while AnomaPay's indexer is still catching up for this account. */
  synced: boolean;
  /** True while a transaction this phone just made is not yet in what the indexer shows. */
  settling: boolean;
}
export interface Done {
  txHash?: string;
}

/** What tells one record from another: its nonce and random seed are unique to it. */
const recordId = (r: { nonce: string; randSeed: string }) => `${r.nonce}:${r.randSeed}`;

export class Wallet {
  readonly keyring: UserKeyring;
  readonly depositAccount: PrivateKeyAccount;
  readonly payAddress: string;
  private backend = new AnomaPayBackend(undefined, loggedFetch);
  private indexer = new AnomaPayIndexer(undefined, loggedFetch);
  private chainPromise?: Promise<ChainSettings>;
  private registered = false;
  /** Records this phone spent a moment ago, and when. */
  private justSpent = new Map<string, number>();
  /** How long to keep asking AnomaPay how a transaction ended, and how often (milliseconds). */
  patience = { total: 300_000, pause: 2000 };

  constructor(readonly seed: Uint8Array<ArrayBuffer>) {
    this.keyring = keyringFromSeed(seed);
    this.depositAccount = depositAccountFromSeed(seed);
    this.payAddress = payAddressOf(this.keyring);
  }

  /** What the bot server may know: the two addresses and the see-only keys. */
  forServer() {
    return { payAddress: this.payAddress, depositAddress: this.depositAccount.address, viewKeys: viewKeysOf(this.keyring) };
  }

  /** AnomaPay's current settings for BNB Chain: token list, contract addresses, fee keys. */
  chain(): Promise<ChainSettings> {
    this.chainPromise ??= this.backend.settings().then((s) => chainOf(s, NETWORK));
    this.chainPromise.catch(() => (this.chainPromise = undefined));
    return this.chainPromise;
  }

  token(chain: ChainSettings, symbol: string): TokenInfo {
    const t = chain.tokens.find((x) => x.symbol === symbol);
    if (!t) throw new Error(`${symbol}: 지금 AnomaPay 목록에 없습니다`);
    return t;
  }

  /**
   * Makes sure AnomaPay's indexer collects this account's records before money is sent to it.
   * Reading the balance does this by itself; a deposit can be the very first thing an account does.
   */
  private async register(): Promise<void> {
    if (this.registered) return;
    const v = viewKeysOf(this.keyring);
    await this.indexer.addKeys(v.discoveryPublicKey, v.discoveryPrivateKey);
    this.registered = true;
  }

  async balances(): Promise<Balances> {
    const chain = await this.chain();
    const v = viewKeysOf(this.keyring);
    const unspent = await loadUnspent(this.indexer, v, chain);
    const status = await this.indexer.syncStatus(v.discoveryPrivateKey).catch(() => []);
    const here = status.find((s) => s.chain_id === chain.chainId);
    const { usable, settling } = this.usable(unspent);
    return { bySymbol: balancesOf(usable, chain), unspent: usable, synced: here ? here.synced : true, settling };
  }

  /**
   * Leaves out records this phone has just spent. The indexer needs a few seconds to learn that,
   * and until then still lists them; using one again would only get the request refused.
   */
  usable(unspent: AppResource[]): { usable: AppResource[]; settling: boolean } {
    const now = Date.now();
    for (const [nonce, at] of this.justSpent) if (now - at > 10 * 60_000) this.justSpent.delete(nonce);
    const usable = unspent.filter((r) => !this.justSpent.has(recordId(r)));
    return { usable, settling: usable.length !== unspent.length };
  }

  /** What is waiting in the ordinary deposit address. Public chain data, no AnomaPay involved. */
  async waiting(token: TokenInfo): Promise<DepositState> {
    return depositState(this.depositAccount.address, token.address as Hex);
  }

  private async send(chain: ChainSettings, parameters: Parameters, step: Step, options: SendOptions = {}): Promise<Done> {
    step('AnomaPay로 보내는 중', 0);
    // Asked alongside, like the official app does: how long AnomaPay expects to need right now.
    const expected = this.backend.estimateDuration(chain.chain, parameters).catch(() => USUAL_SECONDS);
    const { requestId } = await this.backend.submit(chain.chain, parameters);
    const sentAt = Date.now();
    log(`request accepted: ${requestId}`);
    // From here the records are on their way out. Like the official app, they are set aside the
    // moment AnomaPay accepts, and come back only if AnomaPay itself says the transaction failed.
    const used = parameters.resources.flatMap((r) => ('consumed' in r ? [recordId(r.consumed.resource)] : []));
    for (const id of used) this.justSpent.set(id, Date.now());
    options.accepted?.(requestId);
    // The estimate must not hold anything up: if it is not here within a second, the usual time is shown.
    const seconds = await Promise.race([expected, new Promise<number>((ok) => setTimeout(() => ok(USUAL_SECONDS), 1000))]);
    log(`request ${requestId}: AnomaPay expects about ${seconds} s`);
    step(STAGE.pending, seconds);
    let result;
    try {
      result = await this.backend.waitFor(requestId, this.patience.total, this.patience.pause, (stage) => {
        log(`request ${requestId}: ${stage} after ${Math.round((Date.now() - sentAt) / 1000)} s`);
        if (STAGE[stage]) step(STAGE[stage]);
      });
    } catch (e) {
      log(`request ${requestId}: outcome not known (${String(e)})`);
      throw e;
    }
    log(`request ${requestId}: finished after ${Math.round((Date.now() - sentAt) / 1000)} s`);
    log(`request ${requestId}: ${result.status} ${result.transactionHash ?? ''} ${result.error ?? ''}`);
    if (result.status !== 'completed') {
      for (const id of used) this.justSpent.delete(id);
      throw new Error(result.error ?? '거래가 실패했습니다');
    }
    return { txHash: result.transactionHash };
  }

  /** Moves tokens from the deposit address into the hidden account. */
  async deposit(token: TokenInfo, amount: bigint, step: Step): Promise<Done> {
    const chain = await this.chain();
    await this.register();
    step('입금 주소 확인 중');
    const state = await this.waiting(token);
    if (state.tokenBalance < amount) throw new Error('입금 주소에 그만큼의 돈이 없습니다');
    if (state.allowance < amount) {
      if (state.gasBalance < state.approvalCost) throw new Error('입금 주소에 수수료로 쓸 BNB가 모자랍니다. 같은 주소로 BNB를 아주 조금 보낸 뒤 다시 해 주세요.');
      step('처음 한 번만 하는 허용 거래 보내는 중');
      const approval = await approvePermit2(this.depositAccount, token.address as Hex);
      log(`approval tx: ${approval}`);
      // The official app goes on only once AnomaPay's own node has seen the approval. Same here,
      // but without getting stuck: a public node has already confirmed it.
      step('AnomaPay가 허용 거래를 확인하는 중 (처음 한 번만)', 15);
      const asked = Date.now();
      let seen = false;
      for (let i = 0; i < 30 && !(seen = !!(await this.backend.receipt(chain.chain, approval).catch(() => undefined))); i++) await new Promise((ok) => setTimeout(ok, 1000));
      log(`approval ${seen ? 'seen by AnomaPay' : 'not confirmed by AnomaPay, going on'} after ${Math.round((Date.now() - asked) / 1000)} s`);
    }
    step('서명하는 중');
    const { parameters } = await depositRequest({ chain, token, amount, keyring: this.keyring, from: this.depositAccount });
    return this.send(chain, parameters, step);
  }

  /** The best price AnomaPay offers right now for selling `sellAmount` of `sell` into `buy`. */
  async quote(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint): Promise<SwapQuote> {
    const chain = await this.chain();
    const { quotes } = await this.backend.swapQuote(chain.chain, { sellToken: sell.address, buyToken: buy.address, sellAmount, taker: chain.genericCallForwarderAddress });
    log(`quotes: ${quotes.map((q) => `${q.provider}=${q.error?.message ?? q.minBuyAmount}`).join(', ') || 'none'}`);
    const best = bestQuote(quotes);
    if (!best) throw new Error(quotes.some((q) => q.error?.message?.includes('InsufficientLiquidity')) ? '지금은 이 거래를 받아 줄 물량이 부족합니다' : '지금은 가격을 받지 못했습니다');
    return best;
  }

  /**
   * Works out what a swap would be before anything is signed: the amount, the best price and
   * AnomaPay's fee (charged in the token being sold). "all" leaves just enough to pay that fee.
   */
  async prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: bigint | 'all', bal: Balances): Promise<{ sellAmount: bigint; quote: SwapQuote; fee: bigint }> {
    const chain = await this.chain();
    const have = bal.bySymbol.get(sell.symbol) ?? 0n;
    const resources = getResourcesForToken(sell.address as Hex, bal.unspent);
    const look = async (amount: bigint) => {
      const quote = await this.quote(sell, buy, amount);
      const build = await swapRequestBuilder({ chain, sell, buy, sellAmount: amount, quote, resources, keyring: this.keyring });
      return { quote, fee: await this.backend.estimateFee(chain.chain, sell.address, build(0n)) };
    };
    let sellAmount = wanted === 'all' ? have : wanted;
    if (sellAmount <= 0n) throw new Error('수량을 확인해 주세요');
    if (sellAmount > have) throw new Error(`${sell.symbol} 잔고가 모자랍니다 (있는 양 ${fromUnits(have, sell.decimals, 6)})`);
    let { quote, fee } = await look(sellAmount);
    if (sellAmount + fee > have) {
      if (wanted !== 'all') throw new Error(`수수료 ${fromUnits(fee, sell.decimals, 6)} ${sell.symbol}까지 내기에는 잔고가 모자랍니다`);
      sellAmount = have - (fee * 110n) / 100n;
      if (sellAmount <= 0n) throw new Error('수수료를 내고 나면 팔 것이 남지 않습니다');
      ({ quote, fee } = await look(sellAmount));
    }
    return { sellAmount, quote, fee };
  }

  /** Sells inside the hidden account. The account receives exactly quote.minBuyAmount of `buy`. */
  async swap(
    sell: TokenInfo,
    buy: TokenInfo,
    sellAmount: bigint,
    quote: SwapQuote,
    unspent: AppResource[],
    step: Step,
    /** `feeHint`: the fee AnomaPay named when the price was shown; saves one round trip. */
    options: SendOptions & { feeHint?: bigint } = {},
  ): Promise<Done> {
    const chain = await this.chain();
    step('서명하는 중');
    const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources: getResourcesForToken(sell.address as Hex, unspent), keyring: this.keyring });
    const { parameters, fee } = await settleFee(build, (p) => this.backend.estimateFee(chain.chain, sell.address, p), 6, options.feeHint ?? 0n);
    log(`swap fee: ${fee} (smallest unit of ${sell.symbol})`);
    return this.send(chain, parameters, step, options);
  }

  /**
   * Sends out of the hidden account: to an AnomaPay address (stays hidden) or a wallet address
   * (public). The fee is charged in the same token; "all" sends what is left after the fee.
   */
  async sendOut(token: TokenInfo, wanted: bigint | 'all', to: Destination, bal: Balances, step: Step): Promise<Done & { amount: bigint; fee: bigint }> {
    const chain = await this.chain();
    if (to.kind === 'anomapay' && to.payAddress === this.payAddress) throw new Error('자기 계좌 주소입니다. 보낼 다른 주소를 넣어 주세요.');
    const have = bal.bySymbol.get(token.symbol) ?? 0n;
    const resources = getResourcesForToken(token.address as Hex, bal.unspent);
    const builderFor = (amount: bigint) => transferRequestBuilder({ chain, token, amount, to, resources, keyring: this.keyring });
    let amount = wanted === 'all' ? have : wanted;
    if (amount <= 0n) throw new Error('수량을 확인해 주세요');
    if (amount > have) throw new Error(`${token.symbol} 잔고가 모자랍니다 (있는 양 ${fromUnits(have, token.decimals, 6)})`);
    step('수수료 확인 중');
    const firstFee = await this.backend.estimateFee(chain.chain, token.address, (await builderFor(amount))(0n));
    if (amount + firstFee > have) {
      if (wanted !== 'all') throw new Error(`수수료 ${fromUnits(firstFee, token.decimals, 6)} ${token.symbol}까지 내기에는 잔고가 모자랍니다`);
      amount = have - (firstFee * 110n) / 100n;
      if (amount <= 0n) throw new Error('수수료를 내고 나면 보낼 것이 남지 않습니다');
    }
    step('서명하는 중');
    const { parameters, fee } = await settleFee(await builderFor(amount), (p) => this.backend.estimateFee(chain.chain, token.address, p));
    log(`transfer fee: ${fee} (smallest unit of ${token.symbol})`);
    return { ...(await this.send(chain, parameters, step)), amount, fee };
  }
}
