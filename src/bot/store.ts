// What the bot remembers about each user. A single JSON file is enough for the skeleton;
// the same interface can sit on a database later.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { DEFAULT_RULES, type Position, type Rules } from '../core/rules.js';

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
  reason: 'user' | 'stop';
  createdAt: number;
  expiresAt: number;
  messageId?: number;
  /** When the phone said AnomaPay took the order. */
  sentAt?: number;
  /** How much of `symbol` the bot saw in the account at that moment: the chain is compared with it. */
  before?: number;
  txHash?: string;
}

export interface UserRecord {
  id: number;
  account?: Account;
  rules: Rules;
  /** Cash and holdings as the bot last saw them. In practice mode this is the whole ledger. */
  cash: number;
  positions: Position[];
  spent: { day: string; amount: number };
  /** Live mode: when the hidden balance was last read from the chain. */
  syncedAt?: number;
  /** Live mode: the amount waiting in the deposit address that the user was last told about. */
  waitingTold?: string;
  /** Live mode: the deposit address the gas helper last paid for, and how many it has paid for this user. */
  gasSentFor?: string;
  gasCount?: number;
  /** Live mode: when this user's phone last traded or sent money out. Cash arriving right after is proceeds or change, not a deposit. */
  movedAt?: number;
}

interface Data {
  users: Record<string, UserRecord>;
  orders: Record<string, Order>;
}

/**
 * Encrypts small secrets at rest with AES-256-GCM. The key is either 32 random bytes in base64,
 * or any phrase of 20 characters or more (stretched into a key), so that it can be typed straight
 * into a host's settings page without running a command first.
 */
export class Sealer {
  private key: Buffer;
  constructor(secret?: string) {
    if (!secret) {
      this.key = randomBytes(32);
      return;
    }
    const raw = Buffer.from(secret, 'base64');
    const isBase64Key = raw.length === 32 && raw.toString('base64').replace(/=+$/, '') === secret.trim().replace(/=+$/, '');
    if (isBase64Key) this.key = raw;
    else if (secret.length >= 20) this.key = scryptSync(secret, 'anomapay-telegram-bot/data-key', 32);
    else throw new Error('DATA_KEY must be 32 random bytes in base64, or any phrase of 20 characters or more');
  }
  seal(plain: string): string {
    const iv = randomBytes(12);
    const c = createCipheriv('aes-256-gcm', this.key, iv);
    const body = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
    return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
  }
  open(sealed: string): string {
    const raw = Buffer.from(sealed, 'base64');
    const d = createDecipheriv('aes-256-gcm', this.key, raw.subarray(0, 12));
    d.setAuthTag(raw.subarray(12, 28));
    return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString('utf8');
  }
}

export class Store {
  private data: Data = { users: {}, orders: {} };
  constructor(private file?: string) {
    if (file && existsSync(file)) this.data = JSON.parse(readFileSync(file, 'utf8')) as Data;
  }

  private save(): void {
    if (!this.file) return;
    mkdirSync(dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify(this.data));
    renameSync(tmp, this.file);
  }

  user(id: number): UserRecord {
    let u = this.data.users[String(id)];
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

  users(): UserRecord[] {
    return Object.values(this.data.users);
  }

  putOrder(order: Order): void {
    this.data.orders[order.id] = order;
    this.save();
  }

  order(id: string): Order | undefined {
    return this.data.orders[id];
  }

  /** Orders AnomaPay has taken whose outcome the bot has not seen yet, oldest first. */
  awaited(userId: number): Order[] {
    return Object.values(this.data.orders)
      .filter((o) => o.userId === userId && (o.status === 'sent' || o.status === 'unknown') && o.before !== undefined)
      .sort((a, b) => (a.sentAt ?? 0) - (b.sentAt ?? 0));
  }

  updateOrder(id: string, change: (o: Order) => void): Order | undefined {
    const o = this.data.orders[id];
    if (!o) return undefined;
    change(o);
    this.save();
    return o;
  }
}

/** The calendar day used for the daily limit (Korea time, where the first users are). */
export function dayOf(now: number): string {
  return new Date(now + 9 * 3600_000).toISOString().slice(0, 10);
}

export function newOrderId(): string {
  return randomBytes(9).toString('base64url');
}
