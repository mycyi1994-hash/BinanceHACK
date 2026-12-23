// What the bot remembers about each person, kept in memory. The server keeps the same thing in a
// file (see store.ts); the project's web page runs the whole bot on this alone, inside the browser.
// Fields added after the first version are optional, so an older file still loads.
import type { Lang } from '../core/lang.js';
import type { Leg } from '../core/outside.js';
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
   * `handed`: one phone has been given it and is handing it over at this moment. `sent`: AnomaPay
   * took it, and needs about a minute to finish. `unknown`: the phone could not learn how it
   * ended; the chain will tell.
   */
  status: 'pending' | 'handed' | 'sent' | 'filled' | 'failed' | 'cancelled' | 'expired' | 'unknown';
  createdAt: number;
  expiresAt: number;
  /** Pretend money: never signed, never sent anywhere. */
  practice?: boolean;
  /** The chat message that shows this order, so it can be replaced once the order is on its way. */
  messageId?: number;
  txHash?: string;
}

/**
 * `handed`: the phone is handing it over, and nobody knows yet whether it arrives. `going`:
 * AnomaPay has it. `unknown`: the phone could not learn how it ended. `lost`: it did not show up
 * in time, and the person was told so. `done` and `failed`: the phone says so. `seen`: the chain
 * has shown it, and that is the last word on it.
 */
export type Stand = 'handed' | 'going' | 'unknown' | 'lost' | 'done' | 'failed' | 'seen';

/** A real trade, payment or deposit that the bot has heard of. See under-way.ts. */
export interface Going {
  /** The phone's own name for it. An order has one, too: it says which device's try this is. */
  id: string;
  /** Set when it was ordered in the chat. */
  order?: string;
  /** When it began. */
  at: number;
  state: Stand;
  /** Since when it is in this state. */
  since: number;
  /** Without the fee. Nothing for a deposit. */
  paid?: Leg;
  /** Nothing for a payment. */
  got?: Leg;
  /** What leaves the account in all, the fee included. The chain's own record is recognised by it. */
  leaves?: number;
  /** A payment to an ordinary address, which a stranger can see. */
  open?: boolean;
  /** The transaction on BNB Chain. */
  hash?: string;
  /** Nobody announced it: the chain showed it, and the phone may still tell whose it was. */
  unasked?: boolean;
  /** The chat has been told that it did not show up in time. */
  missed?: boolean;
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
  /** The person asked to be told once enough others have used AnomaPay since their deposit. A number: there are enough, and from this time on it may be said. */
  waitForCrowd?: true | number;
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
  /** The newest trades, payments and deposits, whether still on their way or done. */
  going?: Going[];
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
  u.going = undefined;
  u.waitForCrowd = undefined;
}

/** Orders kept per person. */
const KEPT_ORDERS = 50;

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

  /** Keeps an order. Of each person only the newest ones are kept, and none for longer than a week: older ones are of no use to anyone. */
  putOrder(order: Order): void {
    this.data.orders[order.id] = order;
    const mine = Object.values(this.data.orders).filter((o) => o.userId === order.userId).sort((a, b) => b.createdAt - a.createdAt);
    mine.forEach((o, i) => {
      if (i >= KEPT_ORDERS || order.createdAt - o.createdAt > 7 * 86_400_000) delete this.data.orders[o.id];
    });
    this.save();
  }

  order(id: string): Order | undefined {
    return Object.hasOwn(this.data.orders, id) ? this.data.orders[id] : undefined;
  }

  count(what: 'trades' | 'practiceTrades', more = 1): void {
    this.data.counts = { ...this.data.counts, [what]: this.counted(what) + more };
  }
  counted(what: 'trades' | 'practiceTrades'): number {
    return this.data.counts?.[what] ?? 0;
  }

  /** Whether something of this person's is on its way that the chain has not shown yet. */
  awaits(userId: number): boolean {
    return this.has(userId) && (this.user(userId).going ?? []).some((g) => g.state === 'handed' || g.state === 'going' || g.state === 'unknown');
  }

  /** Orders that nobody has decided on, as far as the bot knows. Oldest first. */
  pending(userId: number): Order[] {
    return Object.values(this.data.orders).filter((o) => o.userId === userId && o.status === 'pending');
  }

  /** Forgets every real order: the account they were made for is no longer looked at. */
  dropOrders(userId: number): void {
    for (const o of Object.values(this.data.orders)) if (o.userId === userId && !o.practice) delete this.data.orders[o.id];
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
