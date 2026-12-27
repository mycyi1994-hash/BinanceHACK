// The part of the bot that looks without being asked. With each account's view-only keys it reads
// the hidden balance from the chain, and it reads the ordinary deposit addresses like anyone can.
// That is how the bot can say "money arrived" or "your order went through" on its own. It cannot
// move money: the only keys it ever holds for an account are view-only.
import type { Hex } from 'viem';
import { type ViewKeys, proofOf } from '../core/account.js';
import type { AnomaPayIndexer } from '../core/anomapay.js';
import { type MarksOf, type Opened, balancesOf, loadSettled, weigh } from '../core/balance.js';
import { balancesAt } from '../core/chain.js';
import { type ChainSettings, DUST, cashToken, numberOf, tokenCalled } from '../core/config.js';
import type { Engine } from './engine.js';
import { Limiter } from './limiter.js';
import { reasonOf } from './operator.js';
import type { Post } from './post.js';
import { type Account, type Kept, type Lying, type Records, addressesOf } from './records.js';
import type { Sealer } from './store.js';

interface WatcherOptions {
  store: Records;
  sealer: Sealer;
  engine: Engine;
  chain: ChainSettings;
  indexer: AnomaPayIndexer;
  /** Takes what there is to tell, and sees to it that it arrives. No reading waits for that. */
  post: Pick<Post, 'tell' | 'say'>;
  /** Asks the chain what a transaction has made, so that nobody is told of money that somebody has only invented. */
  marksOf?: MarksOf;
  /** Reads the ordinary deposit addresses, all of them in one question. Replaced in tests. */
  readDeposits?: typeof balancesAt;
  /** Hears of what goes wrong and concerns whoever runs the bot. */
  onTrouble?: (what: string, why?: unknown) => void;
  log?: (line: string) => void;
  now?: () => number;
}

/** Accounts read at the same moment. */
const AT_ONCE = 5;
/** Whoever was here within this time has the account read in every round. */
const LATELY_MS = 2 * 3600_000;
/** Who was here before the start nobody knows. So for that long every account is read in every round. */
const AFTER_START_MS = 10 * 60_000;
/** Everybody else's is read in one round out of so many, each in its turn. */
const QUIET_ROUNDS = 10;
/** So far a public node may be behind. If it is further, the one before it named a time that has not come yet. */
const LAG_MS = 10 * 60_000;
/** An account of which less is shown than before is worth a word to whoever runs the bot after this long. */
const SHORT_MS = 10 * 60_000;
/** For so long an account of which no settled picture was to be had is read again in every round. After that it waits for its turn like the others. */
const UNSETTLED_MS = 10 * 60_000;

export class Watcher {
  private running = new Map<number, Promise<boolean>>();
  private readDeposits: typeof balancesAt;
  /** The time on the chain at which the deposit addresses were last seen. */
  private seenAt = 0;
  private log: (line: string) => void;
  private now: () => number;
  /** When each person last wrote, pressed or opened something. In memory only. */
  private lastHere = new Map<number, number>();
  /** Since when no reading of an account has been a settled one. In memory only. */
  private unsettled = new Map<number, number>();
  /** When less of an account was shown than before in the last settled reading of it. In memory only. */
  private lessAt = new Map<number, number>();
  /** What has been opened of each account. In memory only, and gone with the account. */
  private opened = new WeakMap<Account, Opened>();
  private startedAt: number;
  private round = 0;
  /** In the last round an account was read in which something has happened. */
  private proof = false;
  /** What keeps failing does so for everybody and in every round. One line an hour says as much as thousands. */
  private lines: Limiter;
  private planned = new Map<number, Array<ReturnType<typeof setTimeout>>>();
  /** Whether AnomaPay's reading server did its work when it was asked last, as far as anybody can tell. */
  answers = true;
  private answersSince = -Infinity;

  constructor(private o: WatcherOptions) {
    this.readDeposits = o.readDeposits ?? balancesAt;
    this.log = o.log ?? (() => undefined);
    this.now = o.now ?? Date.now;
    this.startedAt = this.now();
    this.lines = new Limiter(1, 3600_000, this.now);
    o.store.whenLeaving((userId) => {
      for (const about of [this.lastHere, this.unsettled, this.lessAt]) about.delete(userId);
      this.plan(userId, []);
    });
  }

  /** The person is here: their account is watched closely from now on. */
  here(userId: number): void {
    if (this.o.store.has(userId)) this.lastHere.set(userId, this.now());
  }

  /** Whose accounts are read at all. Whoever has blocked the bot has left, and what was seen of their account last says nothing about now. */
  private read() {
    return this.o.store.users().filter((u) => u.account?.sealedViewKeys && !u.blocked);
  }

  /** Those to read in this round. Nearly all lie still for days, and reading them all the time would only be a burden to AnomaPay and the public nodes. */
  private accounts() {
    const turn = this.round++ % QUIET_ROUNDS;
    const lately = (id: number) => this.now() - (this.lastHere.get(id) ?? this.startedAt - LATELY_MS + AFTER_START_MS) < LATELY_MS;
    const open = (id: number) => this.now() - (this.unsettled.get(id) ?? -Infinity) < UNSETTLED_MS;
    const close = (id: number) => lately(id) || this.o.store.awaits(id) || open(id);
    return this.read().filter((u) => close(u.id) || u.id % QUIET_ROUNDS === turn);
  }

  /** Reads one hidden account from the chain and tells its person what is new in it. False: no settled picture was to be had. */
  syncUser(userId: number): Promise<boolean> {
    // One read per account at a time: a second request joins the one already running.
    let run = this.running.get(userId);
    if (!run) {
      run = this.readHidden(userId).finally(() => this.running.delete(userId));
      this.running.set(userId, run);
    }
    return run;
  }

  private async readHidden(userId: number): Promise<boolean> {
    const account = this.o.store.has(userId) ? this.o.store.user(userId).account : undefined;
    if (!account?.sealedViewKeys) return false;
    const keys = this.keysOf(account);
    // A key the indexer has not seen yet is handed to it on the first read (see recordsOf).
    // Only a settled reading is taken (see loadSettled): a half-way one could look like money
    // leaving and arriving again. If it is not settled, the next rounds read again.
    const opened = this.opened.get(account) ?? (new Map() as Opened);
    this.opened.set(account, opened);
    const found = await loadSettled(this.o.indexer, { ...keys, payAddress: account.payAddress }, this.o.chain, this.now(), { opened, marksOf: this.o.marksOf });
    // The account may have been replaced or taken out while we were reading the old one.
    const u = this.o.store.user(userId);
    if (!this.o.store.has(userId) || u.account?.payAddress !== account.payAddress) return false;
    if (!found) {
      if (!this.unsettled.has(userId)) this.unsettled.set(userId, this.now());
      return false;
    }
    this.unsettled.delete(userId);
    // One account may have lost a step with a block that was replaced. When several show less at the same time, it is the server.
    const several = this.read().some((x) => x.id !== userId && x.extent?.less);
    const { extent, whole } = weigh(found, u.extent, this.now(), this.o.engine.lacks(userId, found.steps), several ? 7 : 1);
    if (JSON.stringify(extent) !== JSON.stringify(u.extent)) this.o.store.update(userId, (x) => (x.extent = extent));
    if (!whole) {
      this.lessAt.set(userId, this.now());
      return false;
    }
    this.lessAt.delete(userId);
    // An account in which nothing has ever happened looks the same when the server has forgotten everything.
    if (extent.made) this.proof = true;
    const seen: Record<string, number> = {};
    for (const [symbol, units] of balancesOf(found.unspent, this.o.chain)) seen[symbol] = numberOf(units, tokenCalled(this.o.chain, symbol)!);
    this.o.post.tell(userId, await this.o.engine.onBalances(userId, seen, found.steps));
    return true;
  }

  /**
   * Reads again a few times after the phone says something changed; the chain needs a moment. For
   * a step that is still on its way AnomaPay needs about a minute, so then the account is read
   * every 15 seconds or so until well past that.
   */
  soon(userId: number): void {
    this.here(userId);
    this.plan(userId, this.o.store.awaits(userId) ? [10_000, 25_000, 40_000, 55_000, 70_000, 90_000, 120_000, 180_000] : [4_000, 20_000, 50_000]);
  }

  private note(what: string, many: number, why: unknown): void {
    if (this.lines.take(what)) this.log(`${many} ${what} not read: ${reasonOf(why)}`);
  }

  /** Reads after so many milliseconds each. The newest plan replaces the older one, so looks do not pile up. */
  private plan(userId: number, at: number[]): void {
    for (const t of this.planned.get(userId) ?? []) clearTimeout(t);
    this.planned.delete(userId);
    const timers = at.map((ms, i) =>
      setTimeout(() => {
        if (i === at.length - 1) this.planned.delete(userId);
        // If that fails, the rounds go on trying, and say so.
        void this.syncUser(userId).catch(() => undefined);
      }, ms).unref(),
    );
    if (timers.length) this.planned.set(userId, timers);
  }

  private keysOf = (account: Kept<Account>): ViewKeys => JSON.parse(this.o.sealer.open(account.sealedViewKeys)) as ViewKeys;
  /**
   * The deposit addresses of this person, for a phone that holds the account: see `proofOf`. A sign-in alone may be somebody else's, and would learn
   * which addresses belong to a person of Telegram.
   */
  addressesFor(userId: number, proof: string): string[] | undefined {
    const { account } = this.o.store.user(userId);
    return account && proof === proofOf(this.keysOf(account)) ? addressesOf(account) : undefined;
  }
  /** What was last read at the deposit addresses of each person. */
  private lying = new Map<number, { at: number; units: Map<string, bigint> }>();
  /**
   * For the phone of this person: what the last look at their own deposit addresses has shown. The phone asks for it before it asks a public node: that
   * one would learn from the question whose addresses they are, and here it sees only one question about everybody's.
   */
  lyingAt(userId: number, proof: string): Lying | undefined {
    const known = this.addressesFor(userId, proof);
    // Whoever has blocked the bot is not looked after, and waits for it in vain.
    if (!known || this.o.store.user(userId).blocked) return undefined;
    const last = this.lying.get(userId);
    // The account may be another one by now, or have one address more.
    const seen = known.filter((x) => last?.units.has(x));
    return { known, seen, holding: seen.filter((x) => numberOf(last!.units.get(x)!, cashToken(this.o.chain)) >= DUST), ...(last && { ago: Math.max(0, this.now() - last.at) }) };
  }

  /**
   * Looks at everybody's ordinary deposit addresses, and tells whoever has cash waiting there. All
   * of them are read in the same moment and as often, whether their person is here or not:
   * otherwise the public node could tell from the rhythm when somebody comes to trade. True: seen.
   */
  async lookAtDeposits(): Promise<boolean> {
    const asked = this.o.store.users().flatMap(({ id, account, blocked }) => (account && !blocked ? [{ id, addresses: addressesOf(account) }] : []));
    if (!asked.length) return true;
    const token = cashToken(this.o.chain);
    // A node that is behind still shows money that has moved on, and it would be told as new.
    const isNews = (at: number) => at > this.seenAt || this.seenAt - at >= LAG_MS;
    const found = await this.readDeposits(asked.flatMap((a) => a.addresses) as Hex[], token.address as Hex, isNews).catch((e) => this.note('deposit addresses', asked.length, e));
    if (!found) return false;
    this.seenAt = found.at;
    const read: typeof this.lying = new Map();
    let from = 0;
    for (const { id, addresses } of asked) {
      const lying = found.balances.slice(from, (from += addresses.length));
      const { account } = this.o.store.user(id);
      // The account may have been replaced or taken out while its addresses were being read.
      if (lying.length < addresses.length || !account || addressesOf(account).join() !== addresses.join()) continue;
      read.set(id, { at: this.now(), units: new Map(addresses.map((x, i) => [x, lying[i]!])) });
      const there = lying.reduce((sum, x) => sum + x, 0n);
      try {
        this.o.post.say(this.o.engine.onDepositWaiting(id, numberOf(there, token)));
      } catch (e) {
        this.o.onTrouble?.('The deposit of one person could not be told', e);
      }
    }
    // Whoever is not looked after any more is not in it.
    this.lying = read;
    return true;
  }

  /** One round over the accounts, a few at a time. Run on a timer. Returns how many were read, and how many could not be. */
  async tick(): Promise<{ read: number; unread: number }> {
    const count = { read: 0, unread: 0 };
    const accounts = this.accounts();
    let why: unknown;
    this.proof = false;
    while (accounts.length) {
      await Promise.all(
        accounts.splice(0, AT_ONCE).map(async (u) => {
          const read = await this.syncUser(u.id).catch((e) => ((why = e), false));
          count[read ? 'read' : 'unread'] += 1;
        }),
      );
    }
    if (why !== undefined) this.note('accounts', count.unread, why);
    // Accounts that lie still have their turns, so in some rounds there is nobody to ask for. Those say nothing about the server.
    if (count.read + count.unread === 0) return count;
    const answers = this.proof || (count.unread === 0 && !this.read().some((u) => u.extent?.less));
    if (answers && !this.answers) this.answersSince = this.now();
    this.answers = answers;
    return count;
  }

  /**
   * For ten minutes it has been showing less of an account than it did before. One that is only a little behind the others, or has
   * just come back, catches up by itself. Only what was read after these ten minutes counts: of an account that has not had its
   * turn since, nobody knows whether anything is missing.
   */
  get short(): boolean {
    return this.read().some(({ id, extent }) => extent?.less && this.lessAt.get(id)! - Math.max(extent.lessSince!, this.answersSince) >= SHORT_MS);
  }
}
