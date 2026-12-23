// Remembers one thing about each person for a while, and in memory only: the question they were asked,
// the sentence they typed last. When its time is over, or the program ends, it is gone.
export class Lately<T> {
  private kept = new Map<number, { at: number; what: T }>();

  constructor(
    private ms: number,
    private now: () => number = Date.now,
  ) {}

  of(id: number): T | undefined {
    const one = this.kept.get(id);
    return one && this.now() - one.at <= this.ms ? one.what : undefined;
  }

  note(id: number, what: T): void {
    this.kept.delete(id);
    this.kept.set(id, { at: this.now(), what });
    // The oldest stand first.
    for (const [old, { at }] of this.kept) {
      if (this.now() - at <= this.ms) break;
      this.kept.delete(old);
    }
  }

  drop(id: number): void {
    this.kept.delete(id);
  }
}
