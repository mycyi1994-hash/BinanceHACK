// Everything the phone does with real money, in one place: read the hidden balance, deposit, trade,
// send out. The signing key is used here and nowhere else.
//
// Status: a deposit and a swap have gone through with real money. Selling and sending out
// use the same steps and are covered by offline tests, but have not been run with real money yet.
import { type AppResource, type Parameters, type UserKeyring, getConsumedResources, getCreatedResources, getOwnedCreatedResources, getResourcesForToken } from '@anomaorg/anoma-app-sdk';
import type { Hex, PrivateKeyAccount } from 'viem';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, viewKeysOf } from '../../src/core/account';
import { type SwapQuote, type TransactionResult, AnomaPayBackend, AnomaPayIndexer, ApiError, PendingError } from '../../src/core/anomapay';
import { type Extent, type Handed, type Opened, type Trace, MARKS_MS, balancesOf, halfWritten, loadAccount, recordId, weigh } from '../../src/core/balance';
import { type DepositState, approvePermit2, depositState } from '../../src/core/chain';
import { type ChainSettings, type Heard, type TokenInfo, CASH_SYMBOL, checkedSettings, fromUnits, keptSettings, numberOf, toUnits, tokenCalled } from '../../src/core/config';
import { depositRequest } from '../../src/core/deposit';
import { tailOf } from '../../src/core/format';
import { costsOf } from '../../src/core/history';
import { pause } from '../../src/core/patience';
import { choosePieces, mostPieces, reachOf } from '../../src/core/pieces';
import { PRACTICE_FEE } from '../../src/core/practice';
import { type Draft, FeeRose, asQuestion, settleFee, signedBy } from '../../src/core/request';
import { bestQuote, swapRequestBuilder } from '../../src/core/swap';
import { type Destination, isDeadEnd, transferRequestBuilder } from '../../src/core/transfer';
import { ago, isPast, now, sureOfTime } from './clock';
import { log, loggedFetch } from './log';
import { memory } from './memory';
import { type Balances, type Done, type Priced, type PricedSwap, type Progress, type Purse, type SendOptions, type Signed, type Stage, type Wanted, isTied } from './purse';
import { Trouble } from './trouble';

/** The stages AnomaPay reports while it works on a request. */
const WORKING = ['pending', 'validating', 'proofGeneration', 'broadcast'] as const satisfies readonly Stage[];
/** The official app assumes this many seconds when AnomaPay gives no estimate. */
const USUAL_SECONDS = 60;
/** AnomaPay's settings (tokens, contracts, fee keys) are good for this long, then they are asked for again. */
const SETTINGS_MS = 3600_000;
/** And for so long when there was no answer, or when AnomaPay had switched BNB Chain off. */
const SETTINGS_SOON_MS = 60_000;
/** Whoever only wants to look does not wait longer than this for them (milliseconds). */
const LOOK_MS = 3_000;
/** What AnomaPay has named last on this phone (`Heard`). */
const SETTINGS_KEY = 'settings-v1';
/** The contracts that this version does not know and the person has said yes to. */
const AGREED_KEY = 'agreed-contracts-v1';
/** Answers that have nothing to do with the request itself: the line, the load, the region. */
const NOT_THE_REQUEST = [408, 429, 451, 502, 503, 504];

/** For so long after a request was handed over AnomaPay may not know its number yet. After that a few questions are enough. */
const NEW_MS = 60_000;

/** So many of the newest requests of this phone are remembered, with what each uses up and makes. */
const REQUESTS = 20;

/**
 * Names of records, each forgotten after a while. What stands in the browser counts: so closing the
 * app changes nothing, and what one tab has added or dropped holds for the others, too.
 */
class Recent {
  /** Only for a browser that keeps nothing. */
  private alone?: Array<[string, number]>;
  constructor(private name: string, private ms: number) {}

  all(): Set<string> {
    return new Set(this.entries().map(([id]) => id));
  }
  add(ids: string[]): void {
    const at = now();
    this.keep([...this.without(ids), ...ids.map((id): [string, number] => [id, at])]);
  }
  drop(ids: string[]): void {
    if (ids.length) this.keep(this.without(ids));
  }
  private without = (ids: string[]) => this.entries().filter(([id]) => !ids.includes(id));
  private keep(entries: Array<[string, number]>): void {
    this.alone = memory.write(this.name, Object.fromEntries(entries)) ? undefined : entries;
  }
  private entries(): Array<[string, number]> {
    const kept = this.alone ?? Object.entries((memory.read(this.name) ?? {}) as Record<string, unknown>);
    return kept.filter((x): x is [string, number] => typeof x[1] === 'number' && !isPast(x[1], this.ms));
  }
}

/** What stands in the browser under a name of ours may still be anything. */
function extentIn(kept: unknown): Extent | undefined {
  const x = kept as Extent | null;
  return Number.isInteger(x?.made) && Number.isInteger(x?.used) && ['number', 'undefined'].includes(typeof x?.lessSince) && (x!.less === undefined || Array.isArray(x!.less)) ? x! : undefined;
}

/** The requests of an account, as far as what stands there can be one. */
const requestsIn = (kept: unknown): Handed[] => (Array.isArray(kept) ? (kept as Array<Partial<Handed> | null>).filter((x): x is Handed => Array.isArray(x?.used) && Array.isArray(x.made)) : []);

export class Wallet implements Purse {
  readonly practice = false;
  readonly keyring: UserKeyring;
  readonly depositAccount: PrivateKeyAccount;
  readonly payAddress: string;
  private backend = new AnomaPayBackend(undefined, loggedFetch);
  private indexer = new AnomaPayIndexer(undefined, loggedFetch);
  /** `good`: how long they are used without asking again (milliseconds). */
  private settings?: { at: number; good: number; chain: Promise<ChainSettings> };
  /** The newest settings that AnomaPay itself has named on this phone, today or on another day. */
  private known = keptSettings(memory.read(SETTINGS_KEY));
  /** Why the last question about them had no good answer, if it had none. */
  private silent?: unknown;
  private agreed?: string;
  private registered = false;
  /** AnomaPay has turned down a question about the fee for its made-up signature, and answered the same one signed by the account. */
  private wantsSigned = false;
  /** What AnomaPay last named as its fee, in the coin it was taken in. */
  private lastFee = new Map<string, bigint>();
  /** Records this phone handed over a moment ago: the indexer still lists them for a while. */
  private spent: Recent;
  /** Records of finished transactions that belong to this account: the indexer does not list them yet. */
  private coming: Recent;
  /** And what those transactions have used up for certain. */
  private gone: Recent;
  /** What the newest requests of this phone use up and make: also here, for a browser that keeps nothing. */
  private requests: Handed[] = [];
  /** Under this name they stand in the browser. */
  private handed: string;
  /** Under this name stands how much of the account there was to read so far. */
  private seen: string;
  private opened: Opened = new Map();
  /** How long to keep asking AnomaPay how a transaction ended, and how often (milliseconds). */
  patience = { total: 300_000, pause: 2000 };

  constructor(readonly seed: Uint8Array<ArrayBuffer>) {
    this.keyring = keyringFromSeed(seed);
    this.depositAccount = depositAccountFromSeed(seed);
    this.payAddress = payAddressOf(this.keyring);
    const mine = tailOf(this.payAddress);
    this.spent = new Recent(`spent-v1-${mine}`, 10 * 60_000);
    // As long as it is known what is missing, nothing else may be taken for the truth. For how long, see `weigh` in balance.ts.
    this.coming = new Recent(`coming-v1-${mine}`, 86_400_000);
    this.gone = new Recent(`gone-v1-${mine}`, 86_400_000);
    this.handed = `handed-v1-${mine}`;
    this.seen = `seen-v1-${mine}`;
  }

  /** How much of it this phone has read so far. Nothing, if it never has. */
  get extent(): Extent | undefined {
    return extentIn(memory.read(this.seen));
  }
  /** Its key was made a moment ago, so nothing can have happened in it yet. */
  isNew(): this {
    memory.write(this.seen, { made: 0, used: 0 } satisfies Extent);
    return this;
  }

  /** What the bot server may know: the two addresses and the view-only keys. */
  forServer() {
    return { payAddress: this.payAddress, depositAddress: this.depositAccount.address, viewKeys: viewKeysOf(this.keyring) };
  }

  /** AnomaPay's current settings for BNB Chain: token list, contract addresses, fee keys. */
  chain(): Promise<ChainSettings> {
    const old = this.settings;
    if (old && ago(old.at) < old.good) return old.chain;
    const next = { at: now(), good: SETTINGS_MS, chain: this.backend.settings().then((s) => checkedSettings(s, this.known)) };
    next.chain = next.chain.then(
      (said) => {
        this.silent = undefined;
        // The same settings stay the same object: what was found out with them, such as prices, holds on to it.
        const chain = this.known && JSON.stringify(said) === JSON.stringify(this.known) ? this.known : said;
        if (chain.enabled) memory.write(SETTINGS_KEY, { at: now(), chain: (this.known = chain) } satisfies Heard);
        else next.good = SETTINGS_SOON_MS;
        return chain;
      },
      (e) => {
        this.silent = e;
        // They hardly ever change, so older ones are better than none.
        if (this.settings === next) this.settings = old && { at: now(), good: SETTINGS_SOON_MS, chain: old.chain };
        if (old) return old.chain;
        throw e;
      },
    );
    this.settings = next;
    return next.chain;
  }

  /**
   * The settings for somebody who only looks. The records of the account lie with another server of
   * AnomaPay's. So when the one that names the settings is silent or slow, those it has named before
   * will do. But where it turns the whole region away, this app does not look for a way around that.
   */
  private async forLooking(): Promise<ChainSettings> {
    const asked = this.chain();
    const { known } = this;
    if (!known) return asked;
    const inTime = LOOK_MS - ago(this.settings!.at);
    return Promise.race([
      asked.catch((e) => {
        if (e instanceof ApiError && e.regionBlocked) throw e;
        return known;
      }),
      new Promise<ChainSettings>((ok) => setTimeout(() => ok(known), inTime)),
    ]);
  }

  get likely(): ChainSettings | undefined {
    return this.known;
  }

  /** What keeps this app from moving money with these settings of AnomaPay, if anything does. */
  objection(chain: ChainSettings): Trouble | undefined {
    if (!chain.enabled) return new Trouble({ code: 'paused' });
    if (!chain.strange || [this.agreed, memory.get(AGREED_KEY)].includes(chain.strange)) return undefined;
    return new Trouble({ code: 'newContracts', contracts: chain.strange });
  }
  /** The person has read about these `newContracts` and goes on. */
  agree(contracts: string): void {
    this.agreed = contracts;
    memory.set(AGREED_KEY, contracts);
  }
  /** The settings for a step that moves money. */
  private async forMoney(): Promise<ChainSettings> {
    const chain = await this.chain();
    const no = this.objection(chain);
    if (no) throw no;
    return chain;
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
    const v = viewKeysOf(this.keyring);
    // Of two readings at the same time, the older one must not look as if something were missing.
    const before = this.extent;
    const handed = [...requestsIn(memory.read(this.handed)), ...this.requests];
    const settings = this.forLooking();
    // Whom AnomaPay has never answered yet, it may be turning away: then nothing else of it is asked.
    const found = await loadAccount(this.indexer, { ...v, payAddress: this.payAddress }, this.known ? settings : await settings, { handed, opened: this.opened });
    const chain = await settings;
    const { extent, whole } = weigh(found, before, now());
    memory.write(this.seen, extent);
    if (!whole) throw new Trouble({ code: 'forgetful' });
    const { unspent, records } = found;
    const own = new Map(records.map((r) => [recordId(r), { made: r.made, spent: r.spent }]));
    const partly = this.partly(handed, own);
    const steps = found.steps.filter((s) => !partly.has(s.hash!));
    const { usable, settling, torn } = this.usable(unspent, records);
    const bySymbol = balancesOf(usable, chain);
    const owned = balancesOf(unspent, chain);
    // A cost is only shown when the past adds up to exactly what is there now.
    const adds = (p: { symbol: string; amount: number }) => {
      const have = numberOf(owned.get(p.symbol) ?? 0n, tokenCalled(chain, p.symbol)!);
      return Math.abs(have - p.amount) <= have * 1e-6;
    };
    const costs = new Map(costsOf(steps).filter(adds).map((p) => [p.symbol, p.cost]));
    // Without word on how far the indexer is, an empty account may simply be one it has not read yet.
    const synced = found.synced ?? owned.size > 0;
    // Another phone with the same 24 words may have traded a moment ago. This one knows nothing of it.
    const half = partly.size > 0 || halfWritten(records, now());
    return {
      chain,
      silent: this.silent,
      of: this.payAddress,
      bySymbol,
      owned,
      unspent: usable,
      own,
      synced,
      settling: settling || half,
      torn: torn || half,
      past: steps,
      costs,
    };
  }

  /**
   * The transactions of which the indexer has said what they used up, and not yet what they made: a
   * purchase would look as if everything had been sent away. This phone knows what it has handed
   * over. But the same records may have been used by another phone with the same words, and then
   * what this one waits for never comes. So without AnomaPay's word that its own request went
   * through, it does not wait for long, and not at all once anything is listed that this
   * transaction has made.
   */
  private partly(handed: Handed[], own: Map<string, Trace>): Set<string> {
    const coming = this.coming.all();
    const whole = new Set([...own.values()].map((r) => r.made?.hash));
    return new Set(
      handed.flatMap(({ used, made }) => {
        if (!made.length) return [];
        const certain = made.some((id) => coming.has(id));
        return used.flatMap((id) => own.get(id)?.spent ?? []).flatMap(({ hash, at }) => (!whole.has(hash) && (certain || !isPast(at, MARKS_MS)) ? [hash] : []));
      }),
    );
  }

  /**
   * Leaves out records this phone has just used up. The indexer needs a few seconds to learn of a
   * transaction: until then it still lists the old records, and using one again would only get the
   * request refused. `settling` also as long as the new ones are missing (`torn`): money that is
   * only changing places must not look as if it were gone.
   */
  usable(unspent: AppResource[], known: Array<{ nonce: string; randSeed: string }> = unspent): { usable: AppResource[]; settling: boolean; torn: boolean } {
    // Also those that another phone with the same words has used up since.
    const listed = new Set(known.map(recordId));
    const spent = new Set([...this.spent.all(), ...this.gone.all()]);
    const usable = unspent.filter((r) => !spent.has(recordId(r)));
    const coming = [...this.coming.all()];
    const here = coming.filter((id) => listed.has(id));
    this.coming.drop(here);
    const torn = here.length < coming.length;
    return { usable, settling: torn || usable.length < unspent.length, torn };
  }

  /** The records of this token that a request may use. Looked at again: another tab may have used some of them since they were read. */
  private still(token: TokenInfo, amount: bigint, unspent: AppResource[]): AppResource[] {
    const ofToken = (all: AppResource[]) => getResourcesForToken(token.address as Hex, all);
    const [read, left] = [ofToken(unspent), ofToken(this.usable(unspent).usable)];
    if (left.length < read.length && reachOf(left, Infinity) <= amount) throw new Trouble({ code: 'tied' });
    return left;
  }

  /** What is waiting in the ordinary deposit address. Public chain data, no AnomaPay involved. */
  async waiting(token: TokenInfo): Promise<DepositState> {
    return depositState(this.depositAccount.address, token.address as Hex);
  }

  /** The one place where the account's own key signs. */
  private sign(draft: Draft): Parameters {
    return signedBy(this.keyring.authorityKeyPair.privateKey, draft);
  }

  /**
   * AnomaPay's fee for a request, in `token`. It is shown the whole request, but signed with a key
   * made up on the spot, so that it holds nothing it could carry out before the person has said yes.
   * Nothing is known of AnomaPay looking at the signature for this. Should it do so all the same,
   * it gets the real one, as from the official app, and the last look tells the person so.
   */
  private async feeFor(chain: ChainSettings, token: TokenInfo, draft: Draft): Promise<bigint> {
    const ask = (p: Parameters) => this.backend.estimateFee(chain.chain, token.address, p);
    if (this.wantsSigned) return ask(this.sign(draft));
    // A server that fell over may simply have had a bad moment, so it is asked the same once more.
    for (let tries = 2; tries; tries--) {
      try {
        return await ask(asQuestion(draft));
      } catch (e) {
        if (!(e instanceof ApiError) || NOT_THE_REQUEST.includes(e.status)) throw e;
        if (e.status < 500) break;
      }
    }
    const fee = await ask(this.sign(draft));
    log('AnomaPay names its fee only for a request signed by the account');
    this.wantsSigned = true;
    return fee;
  }

  /** The records of a request that say later whether it went through: only real ones, not the helpers inside a trade. */
  private slip(parameters: Parameters, fee?: number): Signed {
    const own = this.keyring.encryptionKeyPair.publicKey;
    return {
      used: getConsumedResources(parameters).filter((r) => !r.resource.isEphemeral).map((r) => recordId(r.resource)),
      made: getOwnedCreatedResources(getCreatedResources(parameters), own).map((r) => recordId(r.resource)),
      fee,
    };
  }

  private async send(chain: ChainSettings, parameters: Parameters, step: Progress, options: SendOptions = {}, fee?: number): Promise<Done> {
    step('sending', 0);
    const request = this.slip(parameters, fee);
    await options.handing?.(request);
    // Set aside before it is handed over, and not only once AnomaPay has answered: the app may be
    // closed in between. They come back when AnomaPay says that nothing became of the request, and
    // after a while without any word from it.
    this.spent.add(request.used);
    this.requests.push({ used: request.used, made: request.made });
    memory.write(this.handed, [...requestsIn(memory.read(this.handed)), ...this.requests.slice(-1)].slice(-REQUESTS));
    // Asked alongside, like the official app does: how long AnomaPay expects to need right now.
    const expected = this.backend.estimateDuration(chain.chain, parameters).catch(() => USUAL_SECONDS);
    const taken = await this.backend.submit(chain.chain, parameters).catch((e: unknown) => {
      // A plain no from AnomaPay: nothing happened. With anything else (a broken line, a server that
      // fell over while it was working on it) the request may have arrived all the same.
      if (e instanceof ApiError && e.status >= 400 && e.status < 500 && e.status !== 408) {
        this.spent.drop(request.used);
        throw e;
      }
      log(`no clear answer to the request, so it may be on its way (${String(e)})`);
      return undefined;
    });
    const requestId = taken?.requestId;
    if (!requestId) throw new PendingError('');
    log(`request accepted: ${requestId}`);
    const at = now();
    options.accepted?.(requestId);
    // The estimate must not hold anything up: if it is not here within a second, the usual time is shown.
    const seconds = await Promise.race([expected, new Promise<number>((ok) => setTimeout(() => ok(USUAL_SECONDS), 1000))]);
    log(`request ${requestId}: AnomaPay expects about ${seconds} s`);
    step('pending', seconds);
    return { ...(await this.outcome({ requestId, ...request, at }, step)), fee };
  }

  /**
   * Waits until AnomaPay says how a request ended, for `patience` milliseconds at most. The app may
   * have been closed in between: all that is needed is what was written down when the request was
   * handed over. `held`: what steps that are still open have taken since. That stays tied up, also
   * if nothing came of this one.
   */
  async outcome({ requestId, used, made, at, held = [] }: { requestId: string; used: string[]; made: string[]; at: number; held?: string[] }, step: Progress, patience = this.patience.total): Promise<Done> {
    const seconds = () => Math.round(ago(at) / 1000);
    let result: TransactionResult;
    try {
      result = await this.backend.waitFor(requestId, patience, this.patience.pause, (stage) => {
        log(`request ${requestId}: ${stage} after ${seconds()} s`);
        const known = WORKING.find((s) => s === stage);
        if (!known) return;
        // As long as AnomaPay is at it, these records are tied up, however long that takes.
        this.spent.add(used);
        step(known);
      }, Math.max(NEW_MS - ago(at), 5 * this.patience.pause));
    } catch (e) {
      log(`request ${requestId}: outcome not known (${String(e)})`);
      throw e;
    }
    log(`request ${requestId}: ${result.status} after ${seconds()} s ${result.transactionHash ?? ''} ${result.error ?? ''}`);
    if (result.status !== 'completed') {
      this.spent.drop(used.filter((id) => !held.includes(id)));
      throw new Trouble({ code: 'failed', reason: result.error ?? '' });
    }
    this.coming.add(made);
    this.gone.add(used);
    return { txHash: result.transactionHash };
  }

  /** Moves tokens from the deposit address into the hidden account. */
  async deposit(token: TokenInfo, amount: bigint, step: Progress, options: SendOptions = {}): Promise<Done> {
    const chain = await this.forMoney();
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
      const asked = now();
      const seen = await this.approvalSeen(chain, approval);
      log(`approval ${seen ? 'seen by AnomaPay' : 'not confirmed by AnomaPay, going on'} after ${Math.round(ago(asked) / 1000)} s`);
    }
    step('signing');
    await sureOfTime();
    const { parameters } = await depositRequest({ chain, token, amount, keyring: this.keyring, from: this.depositAccount, now: now() });
    return this.send(chain, parameters, step, options);
  }

  /** Whether AnomaPay's own node has seen the approval: asked every second, for 40 seconds at most. */
  private async approvalSeen(chain: ChainSettings, approval: Hex): Promise<boolean> {
    const asked = now();
    while (!(await this.backend.receipt(chain.chain, approval).catch(() => undefined))) {
      if (ago(asked) >= 40_000) return false;
      await pause(1000);
    }
    return true;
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

  /**
   * Finds the amount and AnomaPay's fee (charged in the same token) that fit the balance together.
   * `look` prices a request for an amount with a given fee already in it.
   *
   * "All" uses up the balance to the last unit: what is sold or sent, plus the fee. So no crumbs
   * are left behind, and the request has one record less to prove (no change). Only when the fee
   * keeps moving is a little room left instead. `most`: how many records one request may use up. In
   * an account of very many small ones "all" is as much as those can hold, and `rest` stays.
   */
  private async fit<T extends { fee: bigint }>(token: TokenInfo, wanted: Wanted, bal: Balances, most: number, look: (amount: bigint, withFee: bigint) => Promise<T>): Promise<T & { amount: bigint; rest: bigint }> {
    const have = bal.bySymbol.get(token.symbol) ?? 0n;
    const pieces = getResourcesForToken(token.address as Hex, bal.unspent);
    const reach = reachOf(pieces, most);
    const room = reach < have ? reach : have;
    const said = (units: bigint, digits = 6) => fromUnits(units, token.decimals, digits);
    const lacking = (units: bigint) => new Trouble(isTied(bal, token.symbol, units) ? { code: 'tied' } : { code: 'notEnough', coin: token.symbol, have: said(have) });
    if (typeof wanted === 'object') {
      if (wanted.amount + wanted.fee > room) throw lacking(wanted.amount + wanted.fee);
      // The amount that was approved stays, and so does the fee as long as AnomaPay accepts it.
      const next = await look(wanted.amount, wanted.fee);
      const [close, bearable] = [105n, 110n].map((pct) => next.fee * 100n <= wanted.fee * pct);
      if (!close && !(bearable && wanted.amount + next.fee <= room)) throw new FeeRose(wanted.fee, next.fee);
      return { ...next, fee: close ? wanted.fee : next.fee, amount: wanted.amount, rest: 0n };
    }
    const asked = wanted === 'all' ? room : wanted;
    if (asked <= 0n) throw new Trouble({ code: wanted === 'all' && isTied(bal, token.symbol, 1n) ? 'tied' : 'badAmount' });
    if (asked > have) throw lacking(asked);
    if (asked > room) throw new Trouble({ code: 'manyPieces', most: `${said(room, 2)} ${token.symbol}` });
    const ask = async (amount: bigint, withFee: bigint) => {
      const next = await look(amount, withFee);
      this.lastFee.set(token.symbol, next.fee);
      return next;
    };
    // What was taken of this coin the last time is a good guess to begin with, and saves a question. In cash it is about as much as in practice.
    const last = this.lastFee.get(token.symbol) ?? (token.symbol === CASH_SYMBOL ? toUnits(String(PRACTICE_FEE), token.decimals) : 0n);
    if (wanted !== 'all') {
      // AnomaPay may take more for a request of more records. The fee is one itself, and to pay it one
      // more piece may be needed. So what counts is the answer to a request that has the fee in it.
      let counted = asked + last <= room ? last : 0n;
      let first = await ask(asked, counted);
      const needs = (fee: bigint) => (fee > 0n ? choosePieces(pieces, asked + fee, most).length : 0);
      for (let i = 0; i < 3 && asked + first.fee <= room && needs(first.fee) !== needs(counted); i++) {
        counted = first.fee;
        first = await ask(asked, counted);
      }
      if (asked + first.fee <= room) return { ...first, amount: asked, rest: 0n };
      if (asked + first.fee > have) throw new Trouble(isTied(bal, token.symbol, asked + first.fee) ? { code: 'tied' } : { code: 'feeShort', fee: `${said(first.fee)} ${token.symbol}` });
      throw new Trouble({ code: 'manyPieces', most: `${said(room > first.fee ? room - first.fee : 0n, 2)} ${token.symbol}` });
    }
    const without = (fee: bigint) => {
      if (fee >= room) throw new Trouble({ code: 'nothingLeft' });
      return room - fee;
    };
    const rest = have - room;
    let fee = last > 0n && last < room ? last : (await ask(room, 0n)).fee;
    for (let i = 0; i < 3; i++) {
      const amount = without(fee);
      const next = await ask(amount, fee);
      // The same tolerance settleFee uses when the request is sent: within 5% of what is asked.
      if (fee * 100n >= next.fee * 95n && fee * 100n <= next.fee * 105n) return { ...next, fee, amount, rest };
      fee = next.fee;
    }
    const amount = without((fee * 110n) / 100n);
    return { ...(await ask(amount, 0n)), amount, rest };
  }

  /** Works out what a swap would be: the amount, the best price and the fee. */
  async prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: Wanted, bal: Balances): Promise<PricedSwap> {
    const chain = await this.forMoney();
    const resources = getResourcesForToken(sell.address as Hex, bal.unspent);
    return this.fit(sell, wanted, bal, mostPieces(chain, 'trade'), async (sellAmount, withFee) => {
      const quote = await this.quote(sell, buy, sellAmount);
      const at = now();
      const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources, keyring: this.keyring, now });
      return { quote, at, fee: await this.feeFor(chain, sell, build(withFee)), early: this.wantsSigned };
    });
  }

  /** Sells inside the hidden account. The account receives exactly quote.minBuyAmount of `buy`. */
  async swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, unspent: AppResource[], step: Progress, options: SendOptions = {}): Promise<Done> {
    const chain = await this.forMoney();
    step('signing');
    const resources = this.still(sell, sellAmount, unspent);
    await sureOfTime();
    const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources, keyring: this.keyring, now });
    const { fee } = await settleFee(build, (d) => this.feeFor(chain, sell, d), { shown: options.shownFee });
    // Built once more, for the same fee: a trade is good for a minute, and the question about the fee must not eat into that.
    const parameters = this.sign(build(fee));
    log(`swap fee: ${fee} (smallest unit of ${sell.symbol}), records: ${parameters.resources.length}`);
    return this.send(chain, parameters, step, options, numberOf(fee, sell));
  }

  /** Refuses addresses that money must not go to: one's own, which only burns a fee, and those that never give it back. */
  private fits(to: Destination, chain: ChainSettings): void {
    const own = to.kind === 'anomapay' ? to.payAddress === this.payAddress : to.address.toLowerCase() === this.depositAccount.address.toLowerCase();
    if (own) throw new Trouble({ code: 'ownAddress' });
    if (to.kind === 'wallet' && isDeadEnd(to.address, chain)) throw new Trouble({ code: 'deadEnd' });
  }

  /** What a payment out of the hidden account would be: the amount that arrives and the fee on top, in the same token. */
  async prepareSend(token: TokenInfo, wanted: Wanted, to: Destination, bal: Balances): Promise<Priced> {
    const chain = await this.forMoney();
    this.fits(to, chain);
    const resources = getResourcesForToken(token.address as Hex, bal.unspent);
    return this.fit(token, wanted, bal, mostPieces(chain, 'payment'), async (amount, withFee) => {
      const build = await transferRequestBuilder({ chain, token, amount, to, resources, keyring: this.keyring });
      return { fee: await this.feeFor(chain, token, build(withFee)), early: this.wantsSigned };
    });
  }

  /** Sends out of the hidden account: to an AnomaPay address (stays hidden) or a wallet address (public). */
  async sendOut(token: TokenInfo, amount: bigint, to: Destination, unspent: AppResource[], step: Progress, options: SendOptions = {}): Promise<Done> {
    const chain = await this.forMoney();
    this.fits(to, chain);
    step('signing');
    const resources = this.still(token, amount, unspent);
    const build = await transferRequestBuilder({ chain, token, amount, to, resources, keyring: this.keyring });
    const { draft, fee } = await settleFee(build, (d) => this.feeFor(chain, token, d), { shown: options.shownFee });
    const parameters = this.sign(draft);
    log(`transfer fee: ${fee} (smallest unit of ${token.symbol}), records: ${parameters.resources.length}`);
    return this.send(chain, parameters, step, options, numberOf(fee, token));
  }
}
