// What this browser remembers for the app between two visits: the language, notes about own trades,
// a request that is still on its way. A browser may refuse to keep anything (a private window, a
// full storage, blocked site data). Then it is simply not remembered, and nothing else goes wrong.
//
// The one thing that must never get lost, the key, has a file of its own: keys.ts.

import { tailOf } from '../../src/core/format';

/** What the web page looks for or sets as well, because it shares its address with the app: whether there is a key, and the language. */
export const SEED_KEY = 'seed-v1';
/** In its place, where the person has put a lock on it, see lock.ts. */
export const LOCKED_KEY = 'locked-v1';
export const LANG_KEY = 'lang-v1';

/** The name under which this is kept for one account. By its ending `dropAccount` finds everything of it. */
export const ofAccount = (what: string, payAddress: string): string => `${what}-v1-${tailOf(payAddress)}`;

export const memory = {
  get(name: string): string | null {
    try {
      return localStorage.getItem(name);
    } catch {
      return null;
    }
  },
  /** False when the browser did not keep it. */
  set(name: string, value: string): boolean {
    try {
      localStorage.setItem(name, value);
      return true;
    } catch {
      return false;
    }
  },
  drop(name: string): void {
    try {
      localStorage.removeItem(name);
    } catch {
      // Then nothing was kept there either.
    }
  },
  /** Drops everything that is kept for this account, see `ofAccount`. */
  dropAccount(payAddress: string): void {
    try {
      const names = Array.from({ length: localStorage.length }, (_, i) => localStorage.key(i)!);
      for (const name of names) if (name.endsWith(`-${tailOf(payAddress)}`)) this.drop(name);
    } catch {
      // The same.
    }
  },
  /** What `write` put there. Anyone may have changed it since, so the caller looks at its shape before using it. */
  read(name: string): unknown {
    try {
      return JSON.parse(this.get(name) ?? 'null');
    } catch {
      return null;
    }
  },
  write(name: string, value: unknown): boolean {
    return this.set(name, JSON.stringify(value));
  },
};

const CROWD_KEY = 'crowd-v1';
/** What was read of the money that everybody together has in AnomaPay (see crowd.ts), for the next visit: hundreds of questions fewer. It says nothing about this person. The web page and the app share it. */
export const keptCrowd = { read: () => memory.read(CROWD_KEY), write: (what: unknown) => void memory.write(CROWD_KEY, what) };
