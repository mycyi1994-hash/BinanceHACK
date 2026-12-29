// What the bot remembers about each person, kept in memory. The server keeps the same thing in a
// file (see store.ts); the project's web page runs the whole bot on this alone, inside the browser.
// Fields added after the first version are optional, so an older file still loads.
//
// `user` and `order` hand out what is kept itself and no copy of it. It is there to be read (`Kept`),
// and whoever has it sees every change that `update` makes from then on. The bot relies on that: it
// tells by `===` whether somebody is still the one it began with, and an entry of theirs still the same.
import type { Extent } from '../core/balance.js';
import type { Heard, Leg } from '../core/config.js';
import { randomName } from '../core/format.js';
import type { Lang } from '../core/lang.js';
import { DEFAULT_RULES, type Position, type Rules } from '../core/rules.js';
import type { Later, Plan, PriceAlert } from '../core/schedule.js';
import { type OrderStatus, type Stand, isOnItsWay } from '../core/stages.js';
import type { Guests, Step } from '../core/trail.js';
import type { Reply } from './reply.js';

export interface Account {
  /** The AnomaPay address of the hidden account (public information). */
  payAddress: string;
  /** The ordinary BNB Chain address money is sent to before it moves into the hidden account. */
  depositAddress: string;
  /** Those that were in use for that before. An exchange may still send money there. */
  older?: readonly string[];
  /** View keys, encrypted with the server's data key. */
  sealedViewKeys: string;
  createdAt: number;
}

/** All the ordinary addresses that belong to this account. */
export const addressesOf = ({ depositAddress, older = [] }: Kept<Account>): string[] => [depositAddress, ...older];

/** So many deposit addresses besides the one in use are looked after for one account. */
export const MOST_OLDER = 20;
/** What the bot has seen at a person's deposit addresses. */
export interface Lying {
  /** All that the bot looks after. */
  known: string[];
  /** Those that the last look has read. One that was made a moment ago is not among them yet. */
  seen: string[];
  /** Those at which more than dust lies. */
  holding: string[];
  /** How long ago the last look was (milliseconds). Nothing: there was none yet. */
  ago?: number;
}

/** An order can be approved for this long: enough to open the phone, wait for the price and read it. The price is looked up anew then. */
export const ORDER_LIFETIME_MS = 10 * 60_000;

export interface Order {
  id: string;
  userId: number;
  side: 'buy' | 'sell';
  symbol: string;
  /** Buy: cash to spend. Sell: token amount to sell. Plain decimal strings. */
  sellAmount: string;
  /** What the preview promised, in the other token. Informational only. */
  expected: string;
  /** Of a sale: what these coins had cost, if that is known. When the news of its end comes, the holding may already be gone. */
  cost?: number;
  status: OrderStatus;
  createdAt: number;
  expiresAt: number;
  /** Pretend money: never signed, never sent anywhere. */
  practice?: boolean;
  /** The chat message that shows this order, so it can be replaced once the order is on its way. */
  messageId?: number;
  txHash?: string;
}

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

/** Cash, holdings and the steps so far. A person has one of these for real and one for practice. */
export interface MoneyData {
  cash: number;
  positions: readonly Position[];
  /**
   * What was spent on buys lately: one sum for each quarter of an hour (`at`: when it began). The
   * person's day may begin somewhere else tomorrow, but it begins on a quarter of an hour everywhere.
   */
  spent: ReadonlyArray<{ at: number; amount: number }>;
  trail?: readonly Step[];
  /** Others that came at a press, in practice alone. */
  guests?: readonly Guests[];
}

/** News that does not stand in the person's chat yet. See post.ts. */
export interface Unsaid {
  /** When it happened. */
  at: number;
  reply: Reply;
}

/** A coin that AnomaPay does not trade and that somebody wants to hear of once it does. See wanted.ts. */
export interface Wanted {
  /** Short, because it travels in a button. */
  id: string;
  /** Its name or its contract. Nothing: whichever coin comes next. */
  word: string;
  /** Of those who wait for any: the coins that are no news to them. */
  known?: readonly string[];
}

/** For the real account: cash and holdings as the bot last saw them on the chain. */
export interface UserData extends MoneyData {
  id: number;
  account?: Account;
  /** They have an account on their phone that the bot is not to look into. Nothing else is known of it here. */
  apart?: true;
  rules: Rules;
  lang?: Lang;
  /** The person's time zone, as their phone reports it. */
  tz?: string;
  /** Pretend money: kept after the person leaves practice, so they can come back to it. */
  practice?: MoneyData;
  /** True while the chat talks about the pretend money instead of the real account. */
  practising?: boolean;
  /** When the person last asked for that. A phone may have left practice before, and only now say so. */
  practisingSince?: number;
  /** An account was looked after here, and the person ended that. Whichever comes next is not the first one. */
  hadAccount?: boolean;
  alerts?: readonly PriceAlert[];
  wanted?: readonly Wanted[];
  plans?: readonly Plan[];
  /** The person asked to be told once enough others have put money into AnomaPay after them. A number: there are enough, and from this time on it may be said. */
  waitForCrowd?: true | number;
  /** For so much, in cash. */
  waitSum?: number;
  /** They had been told once and asked again: this time it takes so many others that the time gives nothing away. */
  waitLonger?: true;
  /** The order that they put off until then. */
  putOff?: Later & { symbol: string };
  /** When they last tapped something in the app, where the browser may delete the key of whoever does not for a week. And whether they have been reminded since then. */
  tappedAt?: number;
  tapAsked?: true;
  /** The button next to the message box, once this chat has one of its own: its language, and the address that it opens. */
  buttonLang?: Lang;
  buttonUrl?: string;
  /** The person wants to read coins and amounts at once in what the bot says by itself. Otherwise they are covered until a tap. */
  openly?: boolean;
  /** They have been told why something is covered. */
  coverTold?: boolean;
  /** May a sentence that the bot cannot read go to Claude? Nothing here: the person has not been asked yet. */
  askClaude?: boolean;
  /** Telegram says this person has blocked the bot. Cleared when they write again. */
  blocked?: boolean;
  /** When the hidden balance was last read from the chain. */
  syncedAt?: number;
  /** How much of the account was there to read then. See `weigh`. */
  extent?: Extent;
  /** The amount waiting in the deposit address that the person was last told about. */
  waitingTold?: string;
  /** The newest trades, payments and deposits, whether still on their way or done. */
  going?: readonly Going[];
  /** What has happened and could not be told yet. Oldest first. */
  unsaid?: readonly Unsaid[];
}

/** Something that is kept, as it is handed out: to be read. */
export type Kept<T> = T extends object ? { readonly [K in keyof T]: Kept<T[K]> } : T;
export type UserRecord = Kept<UserData>;
export type Money = Kept<MoneyData>;

export interface Data {
  users: Record<string, UserData>;
  orders: Record<string, Order>;
  /** How many trades there have been. Numbers only. */
  counts?: Record<string, number>;
  /** AnomaPay's settings as it named them last. Whoever reads them back has to check them: see `keptSettings`. */
  settings?: unknown;
  /** When all of this was written down. */
  savedAt?: number;
  /** The name of what was written down as a whole. See `Change`. */
  id?: string;
}

/** What has changed since the file was written as a whole: these people and orders as they are now. Nothing (null): gone. */
export interface Change extends Pick<Data, 'counts' | 'settings' | 'savedAt'> {
  /** To which whole it belongs, and which change of it this is, from 1. */
  of: string;
  no: number;
  users: Record<string, UserData | null>;
  orders: Record<string, Order | null>;
}

/** What a record holds of a hidden account: the addresses, the keys, and all that was read or heard of it. */
const NO_ACCOUNT = { account: undefined, cash: 0, trail: undefined, syncedAt: undefined, extent: undefined, waitingTold: undefined, going: undefined, waitForCrowd: undefined, waitSum: undefined, waitLonger: undefined, putOff: undefined, tappedAt: undefined, tapAsked: undefined, unsaid: undefined } satisfies Partial<UserData>;

/** Orders kept per person. */
const KEPT_ORDERS = 50;

/** An order is of no use to anyone after this time. */
const ORDER_KEPT_MS = 7 * 86_400_000;

const newcomer = (id: number): UserData => ({ id, rules: { ...DEFAULT_RULES }, cash: 0, positions: [], spent: [] });

export class Records {
  protected data: Data = { users: {}, orders: {} };
  /** Whose record and which orders have changed since they were last written down, and whether AnomaPay's settings have. */
  protected readonly changed = { users: new Set<string>(), orders: new Set<string>(), settings: false };
  private leaving: Array<(id: number) => void> = [];

  /** Called after every change. */
  protected save(): void {}
  /** Writes what has changed down now, and not in a moment: somebody acts on it. */
  settle(): void {}
  /** Whether nobody could tell the bot anything at that time: it was off, or it goes on with an older copy of what it knew. */
  wasOff(_at: number): boolean {
    return false;
  }

  /**
   * Called after something was taken out that has to be gone at once and everywhere, not only from
   * here. False: that did not work yet.
   */
  protected erase(): boolean {
    return true;
  }

  /**
   * Somebody writes, presses or decides something: from now on they are known. Nothing else makes a
   * person. So whatever was still under way when they asked to be forgotten does not bring them back.
   */
  meet(id: number): UserRecord {
    if (!this.has(id)) {
      this.data.users[String(id)] = newcomer(id);
      this.changed.users.add(String(id));
      this.save();
    }
    return this.user(id);
  }

  /** What is known about a person. Of a stranger that is an empty record, and it is not kept. */
  user(id: number): UserRecord {
    return (this.has(id) && this.data.users[String(id)]) || newcomer(id);
  }
  /** The same to be changed, for this class alone. */
  private person(id: number): UserData {
    if (this.has(id)) this.changed.users.add(String(id));
    return this.user(id) as UserData;
  }

  /** Changes what is known about a person. Of a stranger, nothing is kept. */
  update(id: number, change: (u: UserData) => void): UserRecord {
    const u = this.person(id);
    change(u);
    if (this.has(id)) this.save();
    return u;
  }

  /** The same for something that is not worth writing everything to the disk for. It is written with the next change. */
  touch(id: number, change: (u: UserData) => void): void {
    change(this.person(id));
  }

  has(id: number): boolean {
    return Object.hasOwn(this.data.users, String(id));
  }

  /** For any part of the bot that keeps something about people outside of this: it is told whom to forget. */
  whenLeaving(forget: (id: number) => void): void {
    this.leaving.push(forget);
  }

  /** Takes a person out for good: everything kept about them, and their orders. False: not gone everywhere yet. */
  remove(id: number): boolean {
    delete this.data.users[String(id)];
    for (const o of Object.values(this.data.orders)) if (o.userId === id) this.setOrder(o.id);
    for (const forget of this.leaving) forget(id);
    return this.erase();
  }

  /** Takes out the hidden account of a person and all that was made for it. False: not gone everywhere yet. */
  dropAccount(id: number): boolean {
    for (const o of Object.values(this.data.orders)) if (o.userId === id && !o.practice) this.setOrder(o.id);
    Object.assign(this.person(id), NO_ACCOUNT, { positions: [] });
    return this.erase();
  }

  users(): UserRecord[] {
    return Object.values(this.data.users);
  }

  /** Puts an order there, or takes it out. */
  private setOrder(id: string, order?: Order): void {
    if (order) this.data.orders[id] = order;
    else delete this.data.orders[id];
    this.changed.orders.add(id);
  }

  /** Keeps an order, and of each person only the newest ones. This one stays in any case: a clock that was set back would make it the oldest. */
  putOrder(order: Order): void {
    if (!this.has(order.userId)) return;
    this.setOrder(order.id, order);
    const others = Object.values(this.data.orders).filter((o) => o.userId === order.userId && o.id !== order.id).sort((a, b) => b.createdAt - a.createdAt);
    for (const { id } of others.slice(KEPT_ORDERS - 1)) this.setOrder(id);
    this.save();
  }

  /** Run on a timer: takes out everybody's old orders. */
  dropOldOrders(now: number): void {
    const old = Object.values(this.data.orders).filter((o) => now - o.createdAt > ORDER_KEPT_MS);
    if (!old.length) return;
    for (const { id } of old) this.setOrder(id);
    this.save();
  }

  order(id: string): Readonly<Order> | undefined {
    return Object.hasOwn(this.data.orders, id) ? this.data.orders[id] : undefined;
  }

  count(what: 'trades' | 'practiceTrades', more = 1): void {
    this.data.counts = { ...this.data.counts, [what]: this.counted(what) + more };
  }
  counted(what: 'trades' | 'practiceTrades'): number {
    return this.data.counts?.[what] ?? 0;
  }

  get settings(): unknown {
    return this.data.settings;
  }
  keepSettings(heard: Heard): void {
    this.data.settings = heard;
    this.changed.settings = true;
    this.save();
  }

  /** Whether something of this person's is on its way that the chain has not shown yet. */
  awaits(userId: number): boolean {
    return (this.user(userId).going ?? []).some((g) => isOnItsWay(g.state));
  }

  /** Orders that nobody has decided on, as far as the bot knows. Oldest first. */
  pending(userId: number): Array<Readonly<Order>> {
    return Object.values(this.data.orders).filter((o) => o.userId === userId && o.status === 'pending');
  }

  updateOrder(id: string, change: (o: Order) => void): void {
    if (!this.order(id)) return;
    change(this.data.orders[id]!);
    this.changed.orders.add(id);
    this.save();
  }
}

export const newOrderId = (): string => randomName(9);
/** For alerts and scheduled buys: short, because it travels in a button. */
export const newShortId = (): string => randomName(4);
