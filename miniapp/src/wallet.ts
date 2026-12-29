// Everything the phone does with real money, in one place: read the hidden balance, deposit, trade,
// send out. The signing key is used here and nowhere else.
//
// Status: a deposit and a swap have gone through with real money. Selling and sending out
// use the same steps and are covered by offline tests, but have not been run with real money yet.
import { type AppResource, type Parameters, type UserKeyring, getConsumedResources, getCreatedResources, getOwnedCreatedResources, getResourcesForToken } from '@anomaorg/anoma-app-sdk';
import type { Hex, PrivateKeyAccount } from 'viem';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, proofOf, viewKeysOf } from '../../src/core/account';
import { type SwapQuote, type TransactionResult, AnomaPayBackend, AnomaPayIndexer, ApiError, PendingError } from '../../src/core/anomapay';
import { type Extent, type MarksOf, type Opened, balancesOf, halfWritten, loadAccount, recordId, weigh } from '../../src/core/balance';
import { type DepositState, approvePermit2, balancesAt, depositState, isUsed } from '../../src/core/chain';
import { type ChainSettings, type TokenInfo, numberOf, tokenCalled } from '../../src/core/config';
import { depositRequest } from '../../src/core/deposit';
import { costsOf } from '../../src/core/history';
import { marksIn } from '../../src/core/outside';
import { pause } from '../../src/core/patience';
import { mostPieces, reachOf } from '../../src/core/pieces';
import { type Draft, asQuestion, settleFee, signedBy } from '../../src/core/request';
import { bestQuote, swapRequestBuilder } from '../../src/core/swap';
import { type Destination, isDeadEnd, kindOf, transferRequestBuilder } from '../../src/core/transfer';
import { AnomaSettings } from './anoma-settings';
import { ago, now, sureOfTime } from './clock';
import { fit } from './fit';
import { InFlight } from './in-flight';
import { log, loggedFetch } from './log';
import { memory, ofAccount } from './memory';
import type { Balances, Done, Priced, PricedSwap, Progress, Purse, SendOptions, Signed, Stage, Wanted } from './purse';
import { Trouble, isTrouble } from './trouble';

/** The stages AnomaPay reports while it works on a request. */
const WORKING = ['pending', 'validating', 'proofGeneration', 'broadcast'] as const satisfies readonly Stage[];
/** The official app assumes this many seconds when AnomaPay gives no estimate. */
const USUAL_SECONDS = 60;
/** Whoever only wants to look does not wait longer than this for the proof that what has come in is real. If it takes longer, the next look has it. */
const PROOF_MS = 1_500;
/** Answers that have nothing to do with the request itself: the line, the load, the region. */
const NOT_THE_REQUEST = [408, 429, 451, 502, 503, 504];

/** For so long after a request was handed over AnomaPay may not know its number yet. After that a few questions are enough. */
const NEW_MS = 60_000;

/** What stands in the browser under a name of ours may still be anything. */
function extentIn(kept: unknown): Extent | undefined {
  const x = kept as Extent | null;
  return Number.isInteger(x?.made) && Number.isInteger(x?.used) && ['number', 'undefined'].includes(typeof x?.lessSince) && ['string', 'undefined'].includes(typeof x?.names) && (x!.less === undefined || Array.isArray(x!.less)) ? x! : undefined;
}

/** More deposit addresses than this nobody needs, and each of them is looked after for ever. */
const MOST_ADDRESSES = 20;
/** How many there are, and which one is in use. What stands in the browser may still be anything. */
function addressesIn(kept: unknown): [many: number, inUse: number] {
  const [many, no] = Array.isArray(kept) ? (kept as unknown[]) : [];
  return Number.isInteger(many) && Number.isInteger(no) && (no as number) >= 0 && (no as number) < (many as number) && (many as number) <= MOST_ADDRESSES ? [many as number, no as number] : [1, 0];
}

export class Wallet implements Purse {
  readonly practice = false;
  readonly keyring: UserKeyring;
  readonly payAddress: string;
  /** The deposit addresses there are so far on this phone, the first one first, and which of them is in use. */
  private deposits: PrivateKeyAccount[];
  private inUse: number;
  /** Under this name stand both of these numbers. */
  private addresses: string;
  private backend = new AnomaPayBackend(undefined, loggedFetch);
  private indexer = new AnomaPayIndexer(undefined, loggedFetch);
  readonly settings = new AnomaSettings(this.backend);
  private inFlight: InFlight;
  private registered = false;
  /** The person has said yes to asking for the fee with a request that the account has signed, see `feeFor`. */
  private signsFirst = false;
  /** What AnomaPay last named as its fee, in the coin it was taken in, by the name of that coin. */
  private lastFees = new Map<string, bigint>();
  /** Under this name stands how much of the account there was to read so far. */
  private seen: string;
  private opened: Opened = new Map();
  /** What transactions have made, as far as AnomaPay's node was asked. */
  private receipts = new Map<string, Promise<Set<string> | undefined>>();
  /** How long to keep asking AnomaPay how a transaction ended, and how often (milliseconds). */
  patience = { total: 300_000, pause: 2000 };

  constructor(readonly seed: Uint8Array<ArrayBuffer>) {
    this.keyring = keyringFromSeed(seed);
    this.payAddress = payAddressOf(this.keyring);
    this.addresses = ofAccount('addresses', this.payAddress);
    const [many, inUse] = addressesIn(memory.read(this.addresses));
    this.deposits = Array.from({ length: many }, (_, no) => depositAccountFromSeed(seed, no));
    this.inUse = inUse;
    this.inFlight = new InFlight(this.payAddress);
    this.seen = ofAccount('seen', this.payAddress);
  }

  /** Where money is sent to before it moves into the hidden account. */
  get depositAccount(): PrivateKeyAccount {
    return this.deposits[this.inUse]!;
  }
  /** Its number, see `depositKeyFromSeed`. */
  get depositNo(): number {
    return this.inUse;
  }
  /** All of them, the first one first. */
  get depositAddresses(): Hex[] {
    return this.deposits.map((x) => x.address);
  }
  /** Whether this is one of the account's own, whichever is in use. */
  owns(address: string): boolean {
    return this.depositAddresses.some((x) => x.toLowerCase() === address.toLowerCase());
  }
  /** Knows as many of them from now on. Another window may have made more since this one was opened. */
  private grow(many = 1): void {
    const [there] = addressesIn(memory.read(this.addresses));
    while (this.deposits.length < Math.max(there, many)) this.deposits.push(depositAccountFromSeed(this.seed, this.deposits.length));
  }
  /** Notes in the browser how many there are, which one is in use, and what is known of each. What another window has noted since stays, unless it is said here. */
  private keep({ inUse = addressesIn(memory.read(this.addresses))[1], allowed = this.permissions() } = {}): boolean {
    this.grow();
    return memory.write(this.addresses, [this.deposits.length, inUse, allowed]);
  }
  /**
   * Takes this deposit address into use. What is sent to the others is not lost: they stay here, and with the same 24
   * words they come in the same order on any other phone.
   */
  useAddress(no: number): void {
    if (no >= MOST_ADDRESSES) throw new Trouble({ code: 'manyAddresses' });
    this.grow(no + 1);
    if (!this.keep({ inUse: no })) throw new Trouble({ code: 'noStorage' });
    this.inUse = no;
  }
  /** Of each address: whether AnomaPay was given the permission to take money from there, for which it needs a fee in BNB once. Nothing: this phone does not know. */
  private permissions(): Array<boolean | null> {
    const kept: unknown = memory.read(this.addresses);
    const list: unknown = Array.isArray(kept) ? kept[2] : undefined;
    return Array.isArray(list) ? list.map((x) => (typeof x === 'boolean' ? x : null)) : [];
  }
  allowed(no: number): boolean | undefined {
    return this.permissions()[no] ?? undefined;
  }
  noteAllowed(no: number, yes: boolean): void {
    // As long as nobody knows how many addresses there are, nothing may stand here: it would say that they were looked for.
    if (!this.knowsAddresses || this.allowed(no) === yes) return;
    const list = this.permissions();
    list[no] = yes;
    // What was not known stands there as nothing: a list with holes comes back as such.
    this.keep({ allowed: Array.from(list, (x) => x ?? null) });
  }
  /**
   * From this number on the first one that was never used. Another phone with the same 24 words may have made some. `known`: all that a bot
   * looks after. Then no public node has to hear of the address before it is even in use.
   */
  private async unused(from: number, token: TokenInfo, known?: readonly string[]): Promise<number> {
    const isTaken = (address: Hex) => (known ? known.some((x) => x.toLowerCase() === address.toLowerCase()) : isUsed(address, token.address as Hex));
    let no = from;
    while (no < MOST_ADDRESSES && (await isTaken(depositAccountFromSeed(this.seed, no).address))) no++;
    return no;
  }
  /**
   * Takes the next new one into use: nothing that ever happened here can be found through it. None is ever left out, or whoever looks for them with
   * the 24 words alone would stop at the gap, and not see what lies behind it.
   */
  async newAddress(token: TokenInfo, known?: readonly string[]): Promise<void> {
    // Where nobody has looked yet for those of another phone, one of them would be taken for new, and the rest never be found.
    if (!this.knowsAddresses) await this.lookForOthers(token, known);
    this.grow();
    const no = await this.unused(this.deposits.length, token, known);
    this.useAddress(no);
    this.noteAllowed(no, false);
  }
  /** False for an account that came in by its 24 words, until they were looked for. */
  get knowsAddresses(): boolean {
    return this.lookedForOthers || memory.read(this.addresses) !== null;
  }
  /** Where the browser keeps nothing, this window at least does not ask again. */
  private lookedForOthers = false;
  /**
   * With an account that came in by its 24 words nobody knows yet how many there are. They are looked for once, and the
   * latest is in use then, as it was on the other phone. True: it is another one than was taken for it so far. Without an
   * answer it is asked again the next time: nothing else waits for it. `known`: what a bot looks after. More than one it can only have from
   * that other phone. If it is only the one that this phone has just told it of, a public node has to be asked, this once.
   */
  async findAddresses(token: TokenInfo, known?: readonly string[]): Promise<boolean> {
    if (this.knowsAddresses) return false;
    return this.lookForOthers(token, known).catch((e: unknown) => (log(`other deposit addresses not looked for: ${String(e)}`), false));
  }
  private async lookForOthers(token: TokenInfo, known?: readonly string[]): Promise<boolean> {
    const next = await this.unused(1, token, known && known.length > 1 ? known : undefined);
    // In the meantime somebody may have chosen one here.
    if (this.knowsAddresses) return false;
    this.lookedForOthers = true;
    this.useAddress(next - 1);
    return next > 1;
  }
  /** A bot looks after addresses that this phone does not know: another one with the same 24 words has made them. From now on it knows them, too. The one in use stays the same. */
  learnOf(known: readonly string[]): void {
    const others = known.filter((x) => !this.owns(x)).map((x) => x.toLowerCase());
    if (!others.length || !this.knowsAddresses) return;
    const last = Array.from({ length: MOST_ADDRESSES }, (_, no) => depositAccountFromSeed(this.seed, no).address.toLowerCase()).findLastIndex((x) => others.includes(x));
    if (last < 0) return;
    this.grow(last + 1);
    this.keep();
  }

  /** How much of it this phone has read so far. Nothing, if it never has. */
  get extent(): Extent | undefined {
    return extentIn(memory.read(this.seen));
  }
  /** Its key was made a moment ago, so nothing can have happened in it yet. */
  isNew(): this {
    memory.write(this.seen, { made: 0, used: 0 } satisfies Extent);
    memory.write(this.addresses, [1, 0, [false]]);
    return this;
  }

  /** Shows the bot that this phone holds the account, see `proofOf`. */
  get proof(): Hex {
    return proofOf(viewKeysOf(this.keyring));
  }
  /** What the bot server may know: the addresses and the view-only keys. */
  forServer() {
    const older = this.depositAddresses.filter((_, no) => no !== this.inUse);
    return { payAddress: this.payAddress, depositAddress: this.depositAccount.address, ...(older.length && { older }), viewKeys: viewKeysOf(this.keyring) };
  }

  chain(): Promise<ChainSettings> {
    return this.settings.current();
  }
  get likely(): ChainSettings | undefined {
    return this.settings.likely;
  }

  /**
   * What a transaction has made, by AnomaPay's own node. AnomaPay knows this account anyway, and a
   * public node would learn from the question which transactions belong to this phone.
   */
  private marksOf = (chain: ChainSettings): MarksOf => (hash) => {
    const asked = this.receipts.get(hash) ?? this.backend.receipt(chain.chain, hash).then((r) => marksIn(r, chain.protocolAdapterAddress), () => undefined);
    this.receipts.set(hash, asked);
    void asked.then((marks) => marks ?? this.receipts.delete(hash));
    return Promise.race([asked, pause(PROOF_MS).then(() => undefined)]);
  };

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
    const handed = this.inFlight.requests();
    const settings = this.settings.forLooking();
    // Where AnomaPay has never answered yet, its word is waited for, but not for long: a region that it turns away hears so, and then nothing else of it is asked.
    const marksOf: MarksOf = async (hash) => this.marksOf(await settings)(hash);
    const found = await loadAccount(this.indexer, { ...v, payAddress: this.payAddress }, this.likely ? settings : await settings, { handed, opened: this.opened, marksOf, now });
    const chain = await settings;
    const { extent, whole } = weigh(found, before, now());
    memory.write(this.seen, extent);
    if (!whole) throw new Trouble({ code: 'forgetful' });
    const { unspent, records } = found;
    const own = new Map(records.map((r) => [recordId(r), { made: r.made, spent: r.spent }]));
    const partly = this.inFlight.partly(handed, own);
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
    if (settling || half) memory.write(this.seen, { ...extent, open: true } satisfies Extent);
    return {
      chain,
      silent: this.settings.silent,
      of: this.payAddress,
      bySymbol,
      owned,
      unspent: usable,
      tied: unspent.filter((r) => !usable.includes(r)),
      own,
      synced,
      invented: found.invented,
      settling: settling || half,
      torn: torn || half,
      past: steps,
      costs,
    };
  }

  /** Which of these records can be used now, see `usable` in in-flight.ts. */
  usable: InFlight['usable'] = (...records) => this.inFlight.usable(...records);

  /** The records of this token that a request may use. Looked at again: another tab may have used some of them since they were read. */
  private still(token: TokenInfo, amount: bigint, unspent: AppResource[]): AppResource[] {
    const ofToken = (all: AppResource[]) => getResourcesForToken(token.address as Hex, all);
    const [read, left] = [ofToken(unspent), ofToken(this.usable(unspent).usable)];
    if (left.length < read.length && reachOf(left, Infinity) <= amount) throw new Trouble({ code: 'tied' });
    return left;
  }

  /** What is waiting at a deposit address. Public chain data, no AnomaPay involved. */
  async waiting(token: TokenInfo, no = this.inUse): Promise<DepositState> {
    return depositState(this.depositAddresses[no]!, token.address as Hex);
  }
  /**
   * Where money is waiting, more of it than dust: at the address in use, or else at one from before, which an exchange may
   * still have saved. With more than one they are asked about together. `only`: at this one, for it is known that it lies there.
   */
  async moneyAt(token: TokenInfo, isDust: (units: bigint) => boolean, only?: number): Promise<{ no: number; units: bigint } | undefined> {
    const all = this.depositAddresses;
    if (only !== undefined) {
      const { tokenBalance: units } = await this.waiting(token, only);
      return isDust(units) ? undefined : { no: only, units };
    }
    const lying = all.length === 1 ? [(await this.waiting(token)).tokenBalance] : (await balancesAt(all, token.address as Hex)).balances;
    const no = [this.inUse, ...all.keys()].find((x) => !isDust(lying[x] ?? 0n));
    return no === undefined ? undefined : { no, units: lying[no]! };
  }

  /** The one place where the account's own key signs. */
  private sign(draft: Draft): Parameters {
    return signedBy(this.keyring.authorityKeyPair.privateKey, draft);
  }

  /**
   * AnomaPay's fee for a request, in `token`. It is shown the whole request, but signed with a key
   * made up on the spot, so that it holds nothing it could carry out before the person has said yes.
   * Nothing is known of AnomaPay looking at the signature for this. Should it do so all the same, it
   * wants what the official app gives it, the real one. But that is for the person to decide.
   */
  private async feeFor(chain: ChainSettings, token: TokenInfo, draft: Draft): Promise<bigint> {
    const ask = (p: Parameters) => this.backend.estimateFee(chain.chain, token.address, p);
    if (this.signsFirst) return ask(this.sign(draft));
    // A server that fell over may simply have had a bad moment, so it is asked the same once more.
    for (let tries = 2; tries; tries--) {
      try {
        return await ask(asQuestion(draft));
      } catch (e) {
        if (!(e instanceof ApiError) || NOT_THE_REQUEST.includes(e.status)) throw e;
        if (e.status < 500) break;
      }
    }
    throw new Trouble({ code: 'wantsSigned' });
  }
  /** From now on AnomaPay is shown requests with the account's own signature, also before the last yes: the person has read what that means. */
  signFirst(): void {
    this.signsFirst = true;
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
    this.inFlight.take(request);
    // Asked alongside, like the official app does: how long AnomaPay expects to need right now.
    const expected = this.backend.estimateDuration(chain.chain, parameters).catch(() => USUAL_SECONDS);
    const taken = await this.backend.submit(chain.chain, parameters).catch((e: unknown) => {
      // A plain no from AnomaPay: nothing happened. With anything else (a broken line, a server that
      // fell over while it was working on it) the request may have arrived all the same.
      if (e instanceof ApiError && e.status >= 400 && e.status < 500 && e.status !== 408) {
        this.inFlight.release(request.used, options.again);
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
    return { ...(await this.outcome({ requestId, ...request, at, held: options.again }, step)), fee };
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
        this.inFlight.hold(used);
        step(known);
      }, Math.max(NEW_MS - ago(at), 5 * this.patience.pause));
    } catch (e) {
      log(`request ${requestId}: outcome not known (${String(e)})`);
      throw e;
    }
    log(`request ${requestId}: ${result.status} after ${seconds()} s ${result.transactionHash ?? ''} ${result.error ?? ''}`);
    if (result.status !== 'completed') {
      this.inFlight.release(used, held);
      throw new Trouble({ code: 'failed', reason: result.error ?? '' });
    }
    this.inFlight.done({ used, made });
    return { txHash: result.transactionHash };
  }

  /** Moves tokens from a deposit address into the hidden account. */
  async deposit(token: TokenInfo, amount: bigint, step: Progress, options: SendOptions = {}, no = this.inUse): Promise<Done> {
    const from = this.deposits[no]!;
    const chain = await this.settings.forMoney();
    await this.register();
    step('checking');
    const state = await this.waiting(token, no);
    if (state.tokenBalance < amount) throw new Trouble({ code: 'depositShort' });
    if (state.allowance < amount) {
      if (state.gasBalance < state.approvalCost) throw new Trouble({ code: 'noGas' });
      step('allowing');
      const approval = await approvePermit2(from, token.address as Hex);
      log(`approval tx: ${approval}`);
      // The official app goes on only once AnomaPay's own node has seen the approval. Same here,
      // but without getting stuck: a public node has already confirmed it.
      step('allow-seen', 15);
      const asked = now();
      const seen = await this.approvalSeen(chain, approval);
      log(`approval ${seen ? 'seen by AnomaPay' : 'not confirmed by AnomaPay, going on'} after ${Math.round(ago(asked) / 1000)} s`);
    }
    this.noteAllowed(no, true);
    step('signing');
    await sureOfTime();
    const { parameters } = await depositRequest({ chain, token, amount, keyring: this.keyring, from, now: now() });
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
    log(`quotes: ${quotes.map((q) => `${q.provider}=${q.error?.message ?? `${q.minBuyAmount} of ${q.buyAmount}`}`).join(', ') || 'none'}`);
    const best = bestQuote(quotes);
    if (!best) throw new Trouble({ code: quotes.some((q) => q.error?.message?.includes('InsufficientLiquidity')) ? 'noLiquidity' : 'noQuote' });
    return best;
  }

  /** Works out what a swap would be: the amount, the best price and the fee. */
  async prepareSwap(sell: TokenInfo, buy: TokenInfo, wanted: Wanted, bal: Balances): Promise<PricedSwap> {
    const chain = await this.settings.forMoney();
    const resources = getResourcesForToken(sell.address as Hex, bal.unspent);
    return fit({ token: sell, wanted, bal, most: mostPieces(chain, 'trade'), lastFees: this.lastFees }, async (sellAmount, withFee) => {
      const quote = await this.quote(sell, buy, sellAmount);
      const at = now();
      const build = await swapRequestBuilder({ chain, sell, buy, sellAmount, quote, resources, keyring: this.keyring, now });
      return { quote, at, fee: await this.feeFor(chain, sell, build(withFee)), early: this.signsFirst };
    });
  }

  /** Sells inside the hidden account. The account receives exactly quote.minBuyAmount of `buy`. */
  async swap(sell: TokenInfo, buy: TokenInfo, sellAmount: bigint, quote: SwapQuote, unspent: AppResource[], step: Progress, options: SendOptions = {}): Promise<Done> {
    const chain = await this.settings.forMoney();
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
    const own = to.kind === 'anomapay' ? to.payAddress === this.payAddress : this.owns(to.address);
    if (own) throw new Trouble({ code: 'ownAddress' });
    if (to.kind === 'wallet' && isDeadEnd(to.address, chain)) throw new Trouble({ code: 'deadEnd' });
  }

  /**
   * What a payment out of the hidden account would be: the amount that arrives and the fee on top, in the same token.
   * `again`: others just like it are open, and all of them have taken these records. Then it takes them, too, or it is not made
   * at all: a record can be used up only once, so whatever becomes of the others, only one of all of them can go out.
   */
  async prepareSend(token: TokenInfo, wanted: Wanted, to: Destination, bal: Balances, again?: string[]): Promise<Priced> {
    const chain = await this.settings.forMoney();
    this.fits(to, chain);
    const with_ = (from: Balances) => {
      const resources = getResourcesForToken(token.address as Hex, from.unspent);
      return fit({ token, wanted, bal: from, most: mostPieces(chain, kindOf(to, token)), lastFees: this.lastFees }, async (amount, withFee) => {
        const build = await transferRequestBuilder({ chain, token, amount, to, resources, keyring: this.keyring });
        return { fee: await this.feeFor(chain, token, build(withFee)), early: this.signsFirst };
      });
    };
    if (!again) return with_(bal);
    // One of the others has gone out, and only the word of that is still missing.
    if (again.some((id) => bal.own.get(id)?.spent)) throw new Trouble({ code: 'itsMoneyMoved' });
    const shared = [...bal.unspent, ...(bal.tied ?? [])].filter((r) => again.includes(recordId(r)));
    // The fee may have risen since, and then they are not enough.
    const tooLittle = (e: unknown) => (isTrouble(e, 'notEnough', 'feeShort', 'tied', 'manyPieces') ? new Trouble({ code: 'itsMoneyHeld' }) : e);
    return with_({ ...bal, unspent: shared, bySymbol: balancesOf(shared, chain) }).then((p) => ({ ...p, shared }), (e: unknown) => Promise.reject(tooLittle(e)));
  }

  /** Sends out of the hidden account: to an AnomaPay address (stays hidden) or a wallet address (public). */
  async sendOut(token: TokenInfo, amount: bigint, to: Destination, unspent: AppResource[], step: Progress, options: SendOptions = {}): Promise<Done> {
    const chain = await this.settings.forMoney();
    this.fits(to, chain);
    step('signing');
    // What an open payment has taken is meant to be taken by its repetition, too.
    const resources = options.again ? unspent : this.still(token, amount, unspent);
    const build = await transferRequestBuilder({ chain, token, amount, to, resources, keyring: this.keyring });
    const { draft, fee } = await settleFee(build, (d) => this.feeFor(chain, token, d), { shown: options.shownFee });
    const parameters = this.sign(draft);
    log(`transfer fee: ${fee} (smallest unit of ${token.symbol}), records: ${parameters.resources.length}`);
    return this.send(chain, parameters, step, options, numberOf(fee, token));
  }
}
