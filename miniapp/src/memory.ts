// What this browser remembers for the app between two visits: the language, notes about own trades,
// a request that is still on its way. A browser may refuse to keep anything (a private window, a
// full storage, blocked site data). Then it is simply not remembered, and nothing else goes wrong.
//
// The one thing that must never get lost, the key, has a file of its own: keys.ts.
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
