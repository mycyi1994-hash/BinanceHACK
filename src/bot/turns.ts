// Who waits for whom when much is to be done at the same moment.

/** One line per chat: what belongs to one person happens in order, and nobody waits for anybody else. */
export class Lines {
  private open = new Map<number, Promise<unknown>>();

  run<T>(chat: number, job: () => Promise<T>): Promise<T> {
    const turn = (this.open.get(chat) ?? Promise.resolve()).then(job);
    const end = turn.catch(() => undefined).then(() => {
      if (this.open.get(chat) === end) this.open.delete(chat);
    });
    this.open.set(chat, end);
    return turn;
  }

  /** When everything that was begun is done. */
  async idle(): Promise<void> {
    await Promise.all(this.open.values());
  }
}

/**
 * Lets messages out one at a time, `apart` milliseconds from each other. Those that somebody is
 * waiting for go first: when a price falls and a thousand people are to be told, a pressed button
 * is still answered at once.
 */
export class Gate {
  private awaited: Array<() => void> = [];
  private others: Array<() => void> = [];
  private open = true;

  constructor(private apart: number) {}

  /** Many are waiting: nothing that could be left out should be sent now. */
  get crowded(): boolean {
    return this.awaited.length > 5;
  }

  pass(first: boolean): Promise<void> {
    return new Promise((ok) => {
      (first ? this.awaited : this.others).push(ok);
      if (this.open) this.next();
    });
  }

  private next(): void {
    const ok = this.awaited.shift() ?? this.others.shift();
    this.open = !ok;
    if (!ok) return;
    ok();
    setTimeout(() => this.next(), this.apart);
  }
}
