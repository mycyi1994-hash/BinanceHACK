// What this phone remembers about its own transactions beyond what the chain can give back: whether
// money came from an ordinary address, what the fee was, how many seconds it took. Kept in this
// browser only. Losing it costs nothing but those details.
const KEY = 'notes-v1';
const KEEP = 100;

export interface Note {
  /** `open`: to or from an ordinary address, in the open. `hidden`: inside AnomaPay. */
  kind: 'deposit' | 'trade' | 'open' | 'hidden';
  at: number;
  /** AnomaPay's fee, for people: "0.026 USDT". */
  fee?: string;
  /** What the public record says was paid: the amount without the fee. */
  paid?: number;
  seconds?: number;
  /** The address money was sent to. */
  to?: string;
}

const plain = (hash: string) => hash.toLowerCase().replace(/^0x/, '');

function all(): Record<string, Note> {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(KEY) ?? '{}');
    return kept && typeof kept === 'object' ? (kept as Record<string, Note>) : {};
  } catch {
    return {};
  }
}

export const noteOf = (hash: string | undefined): Note | undefined => (hash ? all()[plain(hash)] : undefined);

export function writeNote(hash: string | undefined, note: Note): void {
  if (!hash) return;
  const kept = Object.entries({ ...all(), [plain(hash)]: note }).sort(([, a], [, b]) => b.at - a.at).slice(0, KEEP);
  try {
    localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(kept)));
  } catch {
    // A full or closed storage must not get in the way of a trade.
  }
}
