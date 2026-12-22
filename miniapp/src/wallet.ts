// Everything the phone does with money, in one place: read the hidden balance, deposit, trade,
// send out. The signing key is used here and nowhere else.
//
// Each step is written to a diagnostics log (never keys, never request bodies), so that when a
// real-money step fails the exact server answer can be copied and looked at.
//
// Status: a deposit and a swap went through with real money on 2026-12-22. Selling and sending out
// use the same steps and are covered by offline tests, but have not been run with real money yet.
import { type AppResource, type Parameters, type UserKeyring, getResourcesForToken } from '@anomaorg/anoma-app-sdk';
import type { Hex, PrivateKeyAccount } from 'viem';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, viewKeysOf } from '../../src/core/account';
import { type SwapQuote, AnomaPayBackend, AnomaPayIndexer, ApiError, PendingError } from '../../src/core/anomapay';
import { balancesOf, loadAccount } from '../../src/core/balance';
import { type DepositState, approvePermit2, depositState } from '../../src/core/chain';
import { type ChainSettings, type TokenInfo, NETWORK, chainOf, exactUnits, fromUnits } from '../../src/core/config';
import { depositRequest } from '../../src/core/deposit';
import { costsOf } from '../../src/core/history';
import { bestQuote, settleFee, swapRequestBuilder } from '../../src/core/swap';
import { type Destination, transferRequestBuilder } from '../../src/core/transfer';
import type { Balances, Done, Purse, SendOptions, Stage, Step } from './purse';
import { Trouble } from './trouble';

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

// ---------- the wallet ----------

/** The stages AnomaPay reports while it works on a request. */
const WORKING = ['pending', 'validating', 'proofGeneration', 'broadcast'] as const satisfies readonly Stage[];
/** The official app assumes this many seconds when AnomaPay gives no estimate. */
const USUAL_SECONDS = 60;

/** What tells one record from another: its nonce and random seed are unique to it. */
const recordId = (r: { nonce: string; randSeed: string }) => `${r.nonce}:${r.randSeed}`;

export class Wallet implements Purse {
  readonly practice = false;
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
    if (!t) throw new Trouble({ code: 'listed', coin: symbol });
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
    const { unspent, steps } = await loadAccount(this.indexer, v, chain);
    const status = await this.indexer.syncStatus(v.discoveryPrivateKey).catch(() => []);
    const here = status.find((s) => s.chain_id === chain.chainId);
    const { usable, settling } = this.usable(unspent);
    const bySymbol = balancesOf(usable, chain);
    // A cost is only shown when the past adds up to exactly what is there now.
    const adds = (p: { symbol: string; amount: number }) => {
      const have = Number(exactUnits(bySymbol.get(p.symbol) ?? 0n, this.token(chain, p.symbol).decimals));
      return Math.abs(have - p.amount) <= have * 1e-6;
    };
    const costs = new Map(costsOf(steps).filter(adds).map((p) => [p.symbol, p.cost]));
    return { bySymbol, unspent: usable, synced: here ? here.synced : true, settling, past: steps, costs };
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
    step('sending', 0);
    // Asked alongside, like the official app does: how long AnomaPay expects to need right now.
    const expected = this.backend.estimateDuration(chain.chain, parameters).catch(() => USUAL_SECONDS);
    // Like the official app, the records are set aside the moment AnomaPay accepts, and come back
    // only if AnomaPay itself says the transaction failed.
    const used = parameters.resources.flatMap((r) => ('consumed' in r ? [recordId(r.consumed.resource)] : []));
    const setAside = () => used.forEach((id) => this.justSpent.set(id, Date.now()));
    const { requestId } = await this.backend.submit(chain.chain, parameters).catch((e) => {
      // AnomaPay said no: nothing happened. But when the connection breaks while the request is
      // being handed over, it may have arrived all the same. Then the outcome is not known.
      if (e instanceof ApiError && ![502, 504].includes(e.status)) throw e;
      log(`no answer to the request, outcome not known (${String(e)})`);
      setAside();
      throw new PendingError('(no answer)');
    });
    const sentAt = Date.now();
    log(`request accepted: ${requestId}`);
    setAside();
    options.accepted?.(requestId);
    // The estimate must not hold anything up: if it is not here within a second, the usual time is shown.
    const seconds = await Promise.race([expected, new Promise<number>((ok) => setTimeout(() => ok(USUAL_SECONDS), 1000))]);
    log(`request ${requestId}: AnomaPay expects about ${seconds} s`);
    step('pending', seconds);
    let result;
    try {
      result = await this.backend.waitFor(requestId, this.patience.total, this.patience.pause, (stage) => {
        log(`request ${requestId}: ${stage} after ${Math.round((Date.now() - sentAt) / 1000)} s`);
        const known = WORKING.find((s) => s === stage);
        if (known) step(known);
      });
    } catch (e) {
      log(`request ${requestId}: outcome not known (${String(e)})`);
      throw e;
    }
    log(`request ${requestId}: finished after ${Math.round((Date.now() - sentAt) / 1000)} s`);
    log(`request ${requestId}: ${result.status} ${result.transactionHash ?? ''} ${result.error ?? ''}`);
    if (result.status !== 'completed') {
      for (const id of used) this.justSpent.delete(id);
      throw new Trouble({ code: 'failed', reason: result.error ?? '' });
    }
    return { txHash: result.transactionHash };
  }

  /** Moves tokens from the deposit address into the hidden account. */
  async deposit(token: TokenInfo, amount: bigint, step: Step, options: SendOptions = {}): Promise<Done> {
    const chain = await this.chain();
    await this.register();
    step('checking');
    const state = await this.waiting(token);
    if (state.tokenBalance < amount) throw new Trouble({ code: 'depositShort' });
    if (state.allowance < amount) {
      if (state.gasBalance < state.approvalCost) throw new Trouble({ code: 'noGas' });
      step('allowing');
      const approval = await approvePermit2(this.depositAccount, token.address as Hex);
      log(`approval tx: ${approval}`);
      // The official app goes on only once AnomaPay's own node has seen the approval. Same here,
      // but without getting stuck: a public node has already confirmed it.
      step('allow-seen', 15);
      const asked = Date.now();
      let seen = false;
      for (let i = 0; i < 30 && !(seen = !!(await this.backend.receipt(chain.chain, approval).catch(() => undefined))); i++) await new Promise((ok) => setTimeout(ok, 1000));
      log(`approval ${seen ? 'seen by AnomaPay' : 'not confirmed by AnomaPay, going on'} after ${Math.round((Date.now() - asked) / 1000)} s`);
    }
    step('signing');
    const { parameters } = await depositRequest({ chain, token, amount, keyring: this.keyring, from: this.depositAccount });
    return this.send(chain, parameters, step, options);
  }

  /** The best price AnomaPay offers right now for selling `sellAmount` of `sell` into `buy`. */
  async quote(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint): Promise<SwapQuote> {
    const chain = await this.chain();
    const { quotes } = await this.backend.swapQuote(chain.chain, { sellToken: sell.address, buyToken: buy.address, sellAmount, taker: chain.genericCallForwarderAddress });
    log(`quotes: ${quotes.map((q) => `${q.provider}=${q.error?.message ?? q.minBuyAmount}`).join(', ') || 'none'}`);
    const best = bestQuote(quotes);
    if (!best) throw new Trouble({ code: quotes.some((q) => q.error?.message?.includes('InsufficientLiquidity')) ? 'noLiquidity' : 'noQuote' });
    return best;
  }

  /** Refuses an amount that is zero or more than there is. */
  private enough(token: TokenInfo, amount: bigint, have: bigint): void {
    if (amount <= 0n) throw new Trouble({ code: 'badAmount' });
    if (amount > have) throw new Trouble({ code: 'notEnough', coin: token.symbol, have: fromUnits(have, token.decimals, 6) });
  }

  /**
   * Finds the amount and AnomaPay's fee (charged in the same token) that fit the balance together.
   * `look` prices a request for an amount with a given fee already in it.
   *
   * "All" uses up the balance to the last unit: what is sold or sent, plus the fee. So no crumbs
   * are left behind, and the request has one record less to prove (no change). Only when the fee
   * keeps moving is a little room left instead.
   */
  private async fit<T extends { fee: bigint }>(token: TokenInfo, wanted: bigint | 'all', have: bigint, look: (amount: bigint, withFee: bigint) => Promise<T>): Promise<T & { amount: bigint }> {
    const asked = wanted === 'all' ? have : wanted;
    this.enough(token, asked, have);
    const first = await look(asked, 0n);
    if (asked + first.fee <= have) return { ...first, amount: asked };
    if (wanted !== 'all') throw new Trouble({ code: 'feeShort', fee: `${fromUnits(first.fee, token.decimals, 6)} ${token.symbol}` });
    const without = (fee: bigint) => {
      if (fee >= have) throw new Trouble({ code: 'nothingLeft' });
      return have - fee;
    };
    let fee = first.fee;
    for (let i = 0; i < 3; i++) {
      const amount = without(fee);
      const next = await look(amount, fee);
      // The same tolerance settleFee uses when the request is sent: within 5% of what is asked.
      if (fee * 100n >= next.fee * 95n && fee * 100n <= next.fee * 105n) return { ...next, fee, amount };
      fee = next.fee;
    }
    const amount = without((fee * 110n) / 100n);
    return { ...(await look(amount, 0n)), amount };
  }

  /** Works out what a swap would be before anything is signed: the amount, the best price and the fee. */
  async prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: bigint | 'all', bal: Balances): Promise<{ sellAmount: bigint; quote: SwapQuote; fee: bigint }> {
    const chain = await this.chain();
    const resources = getResourcesForToken(sell.address as Hex, bal.unspent);
    const { amount, quote, fee } = await this.fit(sell, wanted, bal.bySymbol.get(sell.symbol) ?? 0n, async (sellAmount, withFee) => {
      const quote = await this.quote(sell, buy, sellAmount);
      const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources, keyring: this.keyring });
      return { quote, fee: await this.backend.estimateFee(chain.chain, sell.address, build(withFee)) };
    });
    return { sellAmount: amount, quote, fee };
  }

  /** Sells inside the hidden account. The account receives exactly quote.minBuyAmount of `buy`. */
  async swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, unspent: AppResource[], step: Step, options: SendOptions = {}): Promise<Done> {
    const chain = await this.chain();
    step('signing');
    const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources: getResourcesForToken(sell.address as Hex, unspent), keyring: this.keyring });
    const { parameters, fee } = await settleFee(build, (p) => this.backend.estimateFee(chain.chain, sell.address, p), 6, options.feeHint ?? 0n);
    log(`swap fee: ${fee} (smallest unit of ${sell.symbol}), records: ${parameters.resources.length}`);
    return this.send(chain, parameters, step, options);
  }

  /** What a payment out of the hidden account would be: the amount that arrives and the fee on top, in the same token. */
  async prepareSend(token: TokenInfo, wanted: bigint | 'all', to: Destination, bal: Balances): Promise<{ amount: bigint; fee: bigint }> {
    if (to.kind === 'anomapay' && to.payAddress === this.payAddress) throw new Trouble({ code: 'ownAddress' });
    const chain = await this.chain();
    const resources = getResourcesForToken(token.address as Hex, bal.unspent);
    return this.fit(token, wanted, bal.bySymbol.get(token.symbol) ?? 0n, async (amount, withFee) => {
      const build = await transferRequestBuilder({ chain, token, amount, to, resources, keyring: this.keyring });
      return { fee: await this.backend.estimateFee(chain.chain, token.address, build(withFee)) };
    });
  }

  /** Sends out of the hidden account: to an AnomaPay address (stays hidden) or a wallet address (public). */
  async sendOut(token: TokenInfo, amount: bigint, to: Destination, unspent: AppResource[], step: Step, options: SendOptions = {}): Promise<Done> {
    if (to.kind === 'anomapay' && to.payAddress === this.payAddress) throw new Trouble({ code: 'ownAddress' });
    const chain = await this.chain();
    step('signing');
    const build = await transferRequestBuilder({ chain, token, amount, to, resources: getResourcesForToken(token.address as Hex, unspent), keyring: this.keyring });
    const { parameters, fee } = await settleFee(build, (p) => this.backend.estimateFee(chain.chain, token.address, p), 6, options.feeHint ?? 0n);
    log(`transfer fee: ${fee} (smallest unit of ${token.symbol}), records: ${parameters.resources.length}`);
    return this.send(chain, parameters, step, options);
  }
}
