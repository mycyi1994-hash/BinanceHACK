// What the bot remembers about each person, kept in memory. The server keeps the same thing in a
// file (see store.ts); the project's web page runs the whole bot on this alone, inside the browser.
// Fields added after the first version are optional, so an older file still loads.
import type { Lang } from '../core/lang.js';
import { DEFAULT_RULES, type Position, type Rules } from '../core/rules.js';
import type { Plan, PriceAlert } from '../core/schedule.js';
import type { Step } from '../core/trail.js';

/** Keys that let the bot read an account but not spend from it. Never the signing key. */
export interface ViewKeys {
  encryptionPrivateKey: string;
  nullifierKey: string;
  discoveryPrivateKey: string;
  discoveryPublicKey: string;
}

export interface Account {
  /** The AnomaPay address of the hidden account (public information). */
  payAddress: string;
  /** The ordinary BNB Chain address money is sent to before it moves into the hidden account. */
  depositAddress: string;
  /** View keys, encrypted with the server's data key. */
  sealedViewKeys: string;
  createdAt: number;
}

export interface Order {
  id: string;
  userId: number;
  side: 'buy' | 'sell';
  symbol: string;
  /** Buy: cash to spend. Sell: token amount to sell. Plain decimal strings. */
  sellAmount: string;
  /** What the preview promised, in the other token. Informational only. */
  expected: string;
  /**
   * `sent`: the phone signed it and AnomaPay took it; AnomaPay needs about a minute to finish.
   * `unknown`: AnomaPay took it but the phone could not learn the outcome; the chain will tell.
   */
  status: 'pending' | 'sent' | 'filled' | 'failed' | 'cancelled' | 'expired' | 'unknown';
  /** `stop`: the bot spoke first, at a stop or profit line. `plan`: a scheduled buy. */
  reason: 'user' | 'stop' | 'plan';
  createdAt: number;
  expiresAt: number;
  /** Pretend money: never signed, never sent anywhere. */
  practice?: boolean;
  /** The chat message that shows this order, so it can be replaced once the order is on its way. */
  messageId?: number;
  /** When the phone said AnomaPay took the order. */
  sentAt?: number;
  txHash?: string;
}

/** Cash, holdings, what was bought today, and the steps so far. A person has one of these for real and one for practice. */
export interface Money {
  cash: number;
  positions: Position[];
  spent: { day: string; amount: number };
  trail?: Step[];
}

/** For the real account: cash and holdings as the bot last saw them on the chain. */
export interface UserRecord extends Money {
  id: number;
  account?: Account;
  rules: Rules;
  lang?: Lang;
  /** The person's time zone, as their phone reports it. */
  tz?: string;
  /** Pretend money: kept after the person leaves practice, so they can come back to it. */
  practice?: Money;
  /** True while the chat talks about the pretend money instead of the real account. */
  practising?: boolean;
  alerts?: PriceAlert[];
  plans?: Plan[];
  /** Set when the person asked to be told once enough others have used AnomaPay since their deposit. */
  waitForCrowd?: boolean;
  /** The language of the button next to the message box, once it was changed from English. */
  buttonLang?: Lang;
  /** Telegram says this person has blocked the bot. Cleared when they write again. */
  blocked?: boolean;
  /** When the hidden balance was last read from the chain. */
  syncedAt?: number;
  /** The amount waiting in the deposit address that the person was last told about. */
  waitingTold?: string;
  /** The deposit address the gas helper last paid for, and how many it has paid for this person. */
  gasSentFor?: string;
  gasCount?: number;
  /** When this person's phone last traded or sent money out. Cash arriving right after is proceeds or change, not a deposit. */
  movedAt?: number;
}

export interface Data {
  users: Record<string, UserRecord>;
  orders: Record<string, Order>;
  /** How many trades there have been. Numbers only. */
  counts?: Record<string, number>;
}

/** Takes the hidden account, and all that was read of it, out of a person's record. */
export function leaveAccount(u: UserRecord): void {
  u.account = undefined;
  u.cash = 0;
  u.positions = [];
  u.trail = undefined;
  u.syncedAt = undefined;
  u.waitingTold = undefined;
  u.movedAt = undefined;
  u.waitForCrowd = undefined;
}

export class Records {
  protected data: Data = { users: {}, orders: {} };

  /** Called after every change. */
  protected save(): void {}

  user(id: number): UserRecord {
    let u = this.has(id) ? this.data.users[String(id)] : undefined;
    if (!u) {
      u = { id, rules: { ...DEFAULT_RULES }, cash: 0, positions: [], spent: { day: '', amount: 0 } };
      this.data.users[String(id)] = u;
      this.save();
    }
    return u;
  }

  update(id: number, change: (u: UserRecord) => void): UserRecord {
    const u = this.user(id);
    change(u);
    this.save();
    return u;
  }

  has(id: number): boolean {
    return Object.hasOwn(this.data.users, String(id));
  }

  /** Takes a person out for good: everything kept about them, and their orders. */
  remove(id: number): void {
    delete this.data.users[String(id)];
    for (const o of Object.values(this.data.orders)) if (o.userId === id) delete this.data.orders[o.id];
    this.save();
  }

  users(): UserRecord[] {
    return Object.values(this.data.users);
  }

  putOrder(order: Order): void {
    this.data.orders[order.id] = order;
    this.forgetOld(order.createdAt);
    this.save();
  }

  /** Orders that ended more than a week ago are of no use to anyone. */
  private forgetOld(now: number): void {
    const all = Object.values(this.data.orders);
    if (all.length < 500) return;
    for (const o of all) if (now - o.createdAt > 7 * 86_400_000 && o.status !== 'sent' && o.status !== 'unknown') delete this.data.orders[o.id];
  }

  order(id: string): Order | undefined {
    return Object.hasOwn(this.data.orders, id) ? this.data.orders[id] : undefined;
  }

  count(what: 'trades' | 'practiceTrades'): void {
    this.data.counts = { ...this.data.counts, [what]: this.counted(what) + 1 };
  }
  counted(what: 'trades' | 'practiceTrades'): number {
    return this.data.counts?.[what] ?? 0;
  }

  /** Orders AnomaPay has taken whose outcome the bot has not seen yet, oldest first. */
  awaited(userId: number): Order[] {
    return Object.values(this.data.orders)
      .filter((o) => o.userId === userId && (o.status === 'sent' || o.status === 'unknown'))
      .sort((a, b) => (a.sentAt ?? 0) - (b.sentAt ?? 0));
  }

  /** Closes every real order that is still open: the account it was made for is no longer looked at. */
  closeOrders(userId: number): void {
    for (const o of Object.values(this.data.orders)) if (o.userId === userId && !o.practice && (o.status === 'pending' || o.status === 'sent' || o.status === 'unknown')) o.status = 'cancelled';
    this.save();
  }

  updateOrder(id: string, change: (o: Order) => void): Order | undefined {
    const o = this.order(id);
    if (!o) return undefined;
    change(o);
    this.save();
    return o;
  }
}

const randomHex = (bytes: number): string => Array.from(crypto.getRandomValues(new Uint8Array(bytes)), (b) => b.toString(16).padStart(2, '0')).join('');

export const newOrderId = (): string => randomHex(9);
/** For alerts and scheduled buys: short, because it travels in a button. */
export const newShortId = (): string => randomHex(4);
