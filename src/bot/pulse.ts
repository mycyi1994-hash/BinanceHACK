// What the bot does by itself, again and again, and how whoever runs it learns that something of it
// has stopped: the rounds it makes (prices, accounts, the count of hidden records), and whether
// those it depends on still answer.
import type { Health } from './server.js';

/** Whoever has not answered for so long counts as silent. A missed round or two is normal. */
const SILENT_MS = 10 * 60_000;
/** A round takes seconds, or minutes when others are slow to answer. After so long it will never end. */
const STUCK_MS = 3600_000;

export class Pulse {
  private timers: Array<ReturnType<typeof setInterval>> = [];
  /** The rounds that are being made at this moment, and since when. */
  private underWay = new Map<string, number>();
  private lastAnswer: Map<string, number>;

  /** `others`: whom the bot depends on, by the name under which that is reported. */
  constructor(others: string[], private onTrouble: (what: string, error: unknown) => void, private now: () => number = () => performance.now()) {
    this.lastAnswer = new Map(others.map((who) => [who, this.now()]));
  }

  /** Does `job` every so many milliseconds, but never twice at the same moment. `what`: what is wrong when it fails. */
  every(ms: number, what: string, job: () => Promise<void>): void {
    const round = async () => {
      if (this.underWay.has(what)) return;
      this.underWay.set(what, this.now());
      await job().catch((e) => this.onTrouble(what, e));
      this.underWay.delete(what);
    };
    this.timers.push(setInterval(() => void round(), ms));
  }

  /** Does `job` now, and again every so many milliseconds until it has gone well once. */
  until(ms: number, what: string, job: () => Promise<void>): void {
    const attempt = (): void =>
      void job().catch((e) => {
        this.onTrouble(what, e);
        this.timers.push(setTimeout(attempt, ms));
      });
    attempt();
  }

  /** Told when somebody who was silent answers again. */
  onBack: (who: string, minutes: number) => void = () => undefined;
  /** Whose silence has been told. */
  private named = new Set<string>();

  answered(who: string): void {
    const silent = this.now() - (this.lastAnswer.get(who) ?? this.now());
    this.lastAnswer.set(who, this.now());
    this.named.delete(who);
    if (silent > SILENT_MS) this.onBack(who, Math.round(silent / 60_000));
  }

  /** Who has not answered for ten minutes. */
  silent(): string[] {
    return [...this.lastAnswer].filter(([, at]) => this.now() - at > SILENT_MS).map(([who]) => who);
  }

  /** Who has fallen silent since this was asked last. Each is named once, and then not until they have answered in between. */
  newlySilent(): string[] {
    const now = this.silent().filter((who) => !this.named.has(who));
    for (const who of now) this.named.add(who);
    return now;
  }

  health(): Health {
    return { works: ![...this.underWay.values()].some((since) => this.now() - since > STUCK_MS), waitsFor: this.silent() };
  }

  stop(): void {
    for (const t of this.timers) clearInterval(t);
  }
}
