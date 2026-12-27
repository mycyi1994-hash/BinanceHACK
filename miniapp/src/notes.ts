// What this phone remembers about its own transactions beyond what the chain can give back: whether
// money came from an ordinary address, what the fee was, how many seconds it took. Kept in this
// browser only. Losing it costs nothing but those details.
import { type Leg, CASH_SYMBOL } from '../../src/core/config';
import type { Step } from '../../src/core/trail';
import { now } from './clock';
import { memory } from './memory';

const KEY = 'notes-v1';
const KEEP = 100;

export interface Note {
  /** `open`: to or from an ordinary address, in the open. `hidden`: inside AnomaPay. */
  kind: 'deposit' | 'trade' | 'open' | 'hidden';
  at: number;
  /** AnomaPay's fee. Older notes hold it as text: "0.026 USDT". */
  fee?: Leg | string;
  /** What the public record says was paid: the amount without the fee. */
  paid?: number;
  /** Missing when the app was closed in between. */
  seconds?: number;
  /** The address money was sent to. */
  to?: string;
  /** The own address that a deposit came from. Older notes do not say, and then there was only one. */
  from?: string;
  /** Whose step it was: the end of that account's address. Older notes do not say. */
  of?: string;
  /** Which step it was. Older notes do not say that either. */
  step?: string;
}

const plain = (hash: string) => hash.toLowerCase().replace(/^0x/, '');

declare const asOthersReadIt: unique symbol;
/** A step as others read it. The account's own records name other sums, so whatever shows the public record asks for one of these. */
export type PublicStep = Step & { readonly [asOthersReadIt]: true };

function all(): Record<string, Note> {
  const kept = memory.read(KEY);
  return kept && typeof kept === 'object' && !Array.isArray(kept) ? (kept as Record<string, Note>) : {};
}

export const noteOf = (hash: string | undefined): Note | undefined => (hash ? all()[plain(hash)] : undefined);
/** Whether something is noted of this step: then it has gone through. */
export const hasNote = (step: string): boolean => Object.values(all()).some((n) => n?.step === step);

/** The note as far as it is about this step. Of a payment between two accounts on this phone, fee and receiver belong to the one that paid. */
export function noteFor(s: Step): Note | undefined {
  const n = noteOf(s.hash);
  return n?.to && !s.paid ? { kind: n.kind, at: n.at } : n;
}

/**
 * The past as the public record shows it, as far as this phone knows more of it than the account's
 * own records tell: what was paid without the fee, and whether an ordinary address was at the other end.
 */
export function inPublic(past: Step[]): PublicStep[] {
  const notes = all();
  return past.map((s) => {
    const n = s.hash ? notes[plain(s.hash)] : undefined;
    if (!n) return s;
    const { withFee, ...rest } = s;
    const paid = s.paid && typeof n.paid === 'number' ? { paid: { ...s.paid, amount: n.paid } } : { withFee };
    // Money that another account on this phone has sent here was noted as a hidden payment.
    return { ...rest, ...paid, ...(s.kind !== 'trade' && { open: n.kind !== 'hidden' }) };
  }) as PublicStep[];
}

/** What was spent on buys since midnight, without the fees: so the bot counts it as well. */
export function spentToday(past: Step[]): number {
  const midnight = new Date(now()).setHours(0, 0, 0, 0);
  return inPublic(past).reduce((sum, s) => (s.kind === 'trade' && s.at >= midnight && s.paid?.symbol === CASH_SYMBOL ? sum + s.paid.amount : sum), 0);
}

/** Where money was sent from this phone, the latest first, each place once with its last time. Older notes have hidden accounts only in short, and nothing can be sent there. */
export function paidBefore(past: Step[]): Array<{ to: string; step: Step }> {
  const notes = all();
  const found = new Map<string, { to: string; step: Step }>();
  for (const step of [...past].reverse()) {
    // What another account on this phone has sent here has a note, too, and that one names this account.
    const to = step.paid && step.hash && notes[plain(step.hash)]?.to;
    if (to && !to.includes('…') && !found.has(to.toLowerCase())) found.set(to.toLowerCase(), { to, step });
  }
  return [...found.values()];
}

/** Whether this phone has moved money out of an ordinary address of this account before, or out of this very one: the permission for that is given once for each. */
export const movedIn = (of: string, from?: string): boolean => Object.values(all()).some((n) => n?.kind === 'deposit' && n.of === of && (!from || !n.from || n.from === from));

/** Forgets what was noted about the steps of one account, and what does not say whose it was. */
export function dropNotes(of: string): void {
  memory.write(KEY, Object.fromEntries(Object.entries(all()).filter(([, n]) => n?.of && n.of !== of)));
}

/** What another window has noted about the same step, such as how long it took, stays. */
export function writeNote(hash: string | undefined, note: Note): void {
  if (!hash) return;
  const notes = all();
  const kept = Object.entries({ ...notes, [plain(hash)]: { ...notes[plain(hash)], ...note } }).sort(([, a], [, b]) => (b?.at ?? 0) - (a?.at ?? 0)).slice(0, KEEP);
  memory.write(KEY, Object.fromEntries(kept));
}
