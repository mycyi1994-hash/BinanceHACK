// Keeps one person (or one broken script) from flooding the bot: each key may do `burst` things
// at once and gets them back evenly over `perMs`.
export class Limiter {
  private left = new Map<string | number, { n: number; at: number }>();
  constructor(
    private burst: number,
    private perMs: number,
    private now: () => number = Date.now,
  ) {}

  /** True if this one may pass. */
  take(key: string | number): boolean {
    const now = this.now();
    // Whoever has all of it back is forgotten. They stand in the order in which they were here last.
    for (const [k, { at }] of this.left) {
      if (now - at < this.perMs) break;
      this.left.delete(k);
    }
    const cur = this.left.get(key) ?? { n: this.burst, at: now };
    // A clock that was set back must not lock anybody out.
    const n = Math.min(this.burst, cur.n + (Math.max(0, now - cur.at) / this.perMs) * this.burst);
    const ok = n >= 1;
    this.left.delete(key);
    this.left.set(key, { n: ok ? n - 1 : n, at: now });
    return ok;
  }
}
