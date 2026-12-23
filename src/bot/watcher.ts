// The part of the bot that looks without being asked. With each account's see-only keys it reads
// the hidden balance from the chain, and it reads the ordinary deposit address like anyone can.
// That is how the bot can say "money arrived" or "your order went through" on its own. It cannot
// move money: the only keys it ever holds for an account are see-only.
import type { Hex, PrivateKeyAccount } from 'viem';
import type { ViewKeys } from '../core/account.js';
import type { AnomaPayIndexer } from '../core/anomapay.js';
import { balancesOf, loadSettled } from '../core/balance.js';
import { type DepositState, depositState, sendGas } from '../core/chain.js';
import { type ChainSettings, cashToken, numberOf, toUnits } from '../core/config.js';
import type { Engine, Reply } from './engine.js';
import type { Records } from './records.js';
import type { Sealer } from './store.js';

export interface WatcherOptions {
  store: Records;
  sealer: Sealer;
  engine: Engine;
  chain: ChainSettings;
  indexer: AnomaPayIndexer;
  send: (userId: number, replies: Reply[]) => Promise<void>;
  /** Reads the ordinary deposit address. Replaced in tests. */
  readDeposit?: (owner: Hex, token: Hex) => Promise<DepositState>;
  /** Optional: an ordinary funded address that pays each new account's one-time approval gas. */
  gasFunder?: PrivateKeyAccount;
  sendGas?: (from: PrivateKeyAccount, to: Hex, wei: bigint) => Promise<Hex>;
  log?: (line: string) => void;
  /** Told when a message did not reach its chat. */
  onTrouble?: (what: string, error: unknown) => void;
  now?: () => number;
}

/** How many deposit addresses of one Telegram user the gas helper pays for, ever. */
const MAX_GAS_GIFTS = 3;
/** Accounts read at the same moment. */
const AT_ONCE = 5;
/** Whoever was here within this time has the account read in every round. */
const LATELY_MS = 2 * 3600_000;
/** Everybody else's is read in one round out of so many, each in its turn. */
const QUIET_ROUNDS = 10;

export class Watcher {
  private running = new Map<number, Promise<boolean>>();
  private gasQueue: Promise<unknown> = Promise.resolve();
  private readDeposit: (owner: Hex, token: Hex) => Promise<DepositState>;
  private log: (line: string) => void;
  private now: () => number;
  /** When each person last wrote, pressed or opened something. In memory only. */
  private lastHere = new Map<number, number>();
  private startedAt: number;
  private round = 0;
  private planned = new Map<number, Array<ReturnType<typeof setTimeout>>>();

  constructor(private o: WatcherOptions) {
    this.readDeposit = o.readDeposit ?? depositState;
    this.log = o.log ?? (() => undefined);
    this.now = o.now ?? Date.now;
    this.startedAt = this.now();
    o.store.whenLeaving((userId) => {
      this.lastHere.delete(userId);
      this.plan(userId, []);
    });
  }

  /** The person is here: their account is watched closely from now on. */
  here(userId: number): void {
    if (this.o.store.has(userId)) this.lastHere.set(userId, this.now());
  }

  /** The accounts to read in this round. Nearly all lie still for days, and reading them all the time would only be a burden to AnomaPay and the public nodes. */
  private accounts() {
    const turn = this.round++ % QUIET_ROUNDS;
    const close = (id: number) => this.now() - (this.lastHere.get(id) ?? this.startedAt) < LATELY_MS || this.o.store.awaits(id);
    return this.o.store.users().filter((u) => u.account?.sealedViewKeys && !u.blocked && (close(u.id) || u.id % QUIET_ROUNDS === turn));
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
    const keys = JSON.parse(this.o.sealer.open(account.sealedViewKeys)) as ViewKeys;
    // A key the indexer has not seen yet is handed to it on the first read (see recordsOf).
    // Only a settled reading is taken (see loadSettled): a half-way one could look like money
    // leaving and arriving again. If it is not settled, the next round reads again.
    const found = await loadSettled(this.o.indexer, { ...keys, payAddress: account.payAddress }, this.o.chain);
    if (!found) return false;
    // The account may have been replaced or taken out while we were reading the old one.
    if (!this.o.store.has(userId) || this.o.store.user(userId).account?.payAddress !== account.payAddress) return false;
    const seen: Record<string, number> = {};
    for (const [symbol, units] of balancesOf(found.unspent, this.o.chain)) seen[symbol] = numberOf(units, this.o.chain.tokens.find((t) => t.symbol === symbol)!);
    await this.say(userId, await this.o.engine.onBalances(userId, seen, found.steps));
    return true;
  }

  /** The account has been read either way: a chat that cannot be reached does not count as a failed reading. */
  private say(userId: number, replies: Reply[]): Promise<void> {
    return this.o.send(userId, replies).catch((e) => this.o.onTrouble?.('A message could not be delivered', e));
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

  /** Reads after so many milliseconds each. The newest plan replaces the older one, so looks do not pile up. */
  private plan(userId: number, at: number[]): void {
    for (const t of this.planned.get(userId) ?? []) clearTimeout(t);
    this.planned.delete(userId);
    const timers = at.map((ms, i) =>
      setTimeout(() => {
        if (i === at.length - 1) this.planned.delete(userId);
        void this.syncUser(userId).catch((e) => this.log(`sync failed: ${String(e)}`));
      }, ms).unref(),
    );
    if (timers.length) this.planned.set(userId, timers);
  }

  /** Looks at the ordinary deposit address: tells the user when cash is waiting there, and helps with gas. */
  async checkDeposit(userId: number): Promise<{ gasSent: boolean }> {
    const u = this.o.store.user(userId);
    if (!u.account?.depositAddress) return { gasSent: false };
    const token = cashToken(this.o.chain);
    const address = u.account.depositAddress;
    const state = await this.readDeposit(address as Hex, token.address as Hex);
    // The account may have been replaced or taken out while we were reading the old one's address.
    if (!this.o.store.has(userId) || this.o.store.user(userId).account?.depositAddress !== address) return { gasSent: false };
    await this.say(userId, this.o.engine.onDepositWaiting(userId, numberOf(state.tokenBalance, token)));

    // The deposit address must send one approval transaction in its life, and that needs a few
    // cents' worth of BNB. If a gas helper is configured it sends that once per deposit address,
    // only to an address that really holds a deposit, and for at most a few addresses per user,
    // so it cannot be drained by empty or throwaway accounts.
    const funder = this.o.gasFunder;
    const needsGas = state.allowance < state.tokenBalance && state.gasBalance < state.approvalCost;
    if (!funder || !needsGas || u.gasSentFor === address || (u.gasCount ?? 0) >= MAX_GAS_GIFTS || state.tokenBalance < toUnits('1', token.decimals)) return { gasSent: false };
    const before = { gasSentFor: u.gasSentFor, gasCount: u.gasCount };
    this.o.store.update(userId, (x) => {
      x.gasSentFor = address;
      x.gasCount = (x.gasCount ?? 0) + 1;
    });
    const send = this.o.sendGas ?? sendGas;
    const job = this.gasQueue.then(() => send(funder, address as Hex, state.approvalCost * 2n));
    this.gasQueue = job.catch(() => undefined);
    try {
      this.log(`approval gas sent: ${await job}`);
      return { gasSent: true };
    } catch (e) {
      this.o.store.update(userId, (x) => Object.assign(x, before));
      this.log(`approval gas failed: ${String(e)}`);
      return { gasSent: false };
    }
  }

  /**
   * One round over the accounts, a few at a time. Run on a timer. The counts let whoever runs
   * the bot hear when no account can be read any more.
   */
  async tick(): Promise<{ read: number; unread: number }> {
    const count = { read: 0, unread: 0 };
    const accounts = this.accounts();
    while (accounts.length) {
      await Promise.all(
        accounts.splice(0, AT_ONCE).map(async (u) => {
          const read = await this.syncUser(u.id).catch((e) => (this.log(`sync failed: ${String(e)}`), false));
          count[read ? 'read' : 'unread'] += 1;
          await this.checkDeposit(u.id).catch((e) => this.log(`deposit address not read: ${String(e)}`));
        }),
      );
    }
    return count;
  }
}
