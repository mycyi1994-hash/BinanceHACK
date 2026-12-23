// What this phone remembers about its own transactions beyond what the chain can give back: whether
// money came from an ordinary address, what the fee was, how many seconds it took. Kept in this
// browser only. Losing it costs nothing but those details.
import type { Leg } from '../../src/core/outside';
import type { Step } from '../../src/core/trail';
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
  /** Whose step it was: the end of that account's address. Older notes do not say. */
  of?: string;
}

const plain = (hash: string) => hash.toLowerCase().replace(/^0x/, '');

function all(): Record<string, Note> {
  const kept = memory.read(KEY);
  return kept && typeof kept === 'object' && !Array.isArray(kept) ? (kept as Record<string, Note>) : {};
}

export const noteOf = (hash: string | undefined): Note | undefined => (hash ? all()[plain(hash)] : undefined);

/**
 * The past as the public record shows it, as far as this phone knows more of it than the account's
 * own records tell: what was paid without the fee, and whether it went to an ordinary address.
 */
export function inPublic(past: Step[]): Step[] {
  const notes = all();
  return past.map((s) => {
    const n = s.hash ? notes[plain(s.hash)] : undefined;
    if (!n) return s;
    const { withFee, ...rest } = s;
    const paid = s.paid && typeof n.paid === 'number' ? { paid: { ...s.paid, amount: n.paid } } : { withFee };
    return { ...rest, ...paid, ...(s.kind === 'out' && { open: n.kind !== 'hidden' }) };
  });
}

/** Forgets what was noted about the steps of one account, and what does not say whose it was. */
export function dropNotes(of: string): void {
  memory.write(KEY, Object.fromEntries(Object.entries(all()).filter(([, n]) => n?.of && n.of !== of)));
}

export function writeNote(hash: string | undefined, note: Note): void {
  if (!hash) return;
  const kept = Object.entries({ ...all(), [plain(hash)]: note }).sort(([, a], [, b]) => (b?.at ?? 0) - (a?.at ?? 0)).slice(0, KEEP);
  memory.write(KEY, Object.fromEntries(kept));
}
