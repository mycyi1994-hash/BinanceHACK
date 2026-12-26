// What the bot says by itself, and the care that it arrives. Telegram may not take a message for a
// while, and people block a bot and come back. What has happened to somebody's money is told once.
// So it is kept with the person until it stands in their chat, also over a restart. Alerts and
// other things of the moment are worked out anew in every round until they have been told.
// Such a message may pop up on a locked phone, in front of others. So coins and amounts in it are
// covered until they are tapped, unless the person wants to read them at once.
import { zoneOf } from '../core/lang.js';
import { coveredFor } from './covers.js';
import type { Kept, Records, Unsaid } from './records.js';
import type { Reply, Word } from './reply.js';
import { WORDS, momentText } from './texts.js';

/**
 * Brings one message into a chat. `first`: ahead of what others are told at the same moment.
 * `wanted` is asked right before. False: it does not stand there, because the person has blocked
 * the bot or it is not wanted any more. Rejects when Telegram did not take it.
 */
export type Announce = (userId: number, reply: Reply, first: boolean, wanted: () => boolean) => Promise<boolean>;

/** After a message did not get through, nothing more is tried in that chat for so long, and after each further failure twice as long. */
const PAUSE_MS = 25_000;
const LONGEST_PAUSE_MS = 10 * 60_000;
/** News that comes later than this says when it happened. An account that lies still is read every five minutes. */
const LATE_MS = 10 * 60_000;
/** What stands in a chat and cannot be noted as told is a fault of the bot. It is not said again for so long. */
const STUCK_MS = 6 * 3600_000;
/** What is kept for one person: the newest. */
const KEPT = 20;

export class Post {
  /** The chats that a message did not get into: how often in a row, and when it is tried again. */
  private failed = new Map<number, { times: number; until: number }>();
  /** Whose news is being brought. */
  private bringing = new Set<number>();
  /** The words of the moment that are on their way. */
  private saying = new Set<string>();
  /** Those that stand in a chat and could not be noted as told: until when they are not said again. Without that they would be in every round, day and night. */
  private stuck = new Map<string, number>();
  /** Who is being told just now why something is covered. */
  private explaining = new Set<number>();
  private jobs = new Set<Promise<void>>();

  constructor(
    private store: Records,
    private announce: Announce,
    /** Told when Telegram did not take a message, and how often in a row that was in this chat. It is tried again. */
    private onTrouble: (error: unknown, times: number) => void,
    private now: () => number = Date.now,
  ) {}

  /** Something has happened. It is told once, and kept until it was. */
  tell(userId: number, replies: Reply[]): void {
    if (!replies.length) return;
    const news = replies.map((reply): Unsaid => ({ at: reply.happened ?? this.now(), reply }));
    this.store.update(userId, (x) => (x.unsaid = [...(x.unsaid ?? []), ...news].slice(-KEPT)));
    this.bring(userId);
  }

  /** Something is so at this moment. If it cannot be said now, the next round says it, as it is then. */
  say(words: Word[]): void {
    for (const { userId, about, reply, told } of words) {
      const name = `${userId} ${about}`;
      if (this.saying.has(name) || performance.now() < (this.stuck.get(name) ?? 0) || this.rests(userId)) continue;
      this.saying.add(name);
      this.run(async () => {
        try {
          if (!(await this.hand(userId, this.dated(userId, { at: reply.happened ?? this.now(), reply }), false, () => this.store.has(userId) && !this.store.user(userId).blocked))) return;
          this.stuck.set(name, performance.now() + STUCK_MS);
          told();
          this.stuck.delete(name);
        } finally {
          this.saying.delete(name);
        }
      });
    }
  }

  /**
   * Something that somebody looks for in their chat at this moment. It is tried at once, also in a chat that rests, and is
   * of no use later. False: it does not stand there.
   */
  atOnce(userId: number, reply: Reply): Promise<boolean> {
    const told = this.hand(userId, reply, true, () => this.store.has(userId));
    this.run(async () => void (await told));
    return told;
  }

  /** The person has just written or pressed something. So they can be reached. */
  here(userId: number): void {
    this.failed.delete(userId);
    this.bring(userId);
  }

  /** Run on a timer: what did not get through is tried again. */
  round(): void {
    for (const u of this.store.users()) this.bring(u.id);
  }

  /** When everything that is on its way now has arrived, or has not. */
  async idle(): Promise<void> {
    await Promise.all(this.jobs);
  }

  /** Brings a person the news that waits for them, in the order in which it happened. */
  private bring(userId: number): void {
    if (this.bringing.has(userId)) return;
    this.bringing.add(userId);
    this.run(async () => {
      try {
        for (let one = this.next(userId); one; one = this.next(userId)) {
          if (!(await this.hand(userId, this.dated(userId, one), true, () => this.next(userId) === one))) continue;
          this.store.update(userId, (x) => {
            const left = x.unsaid?.filter((news) => news !== one);
            x.unsaid = left?.length ? left : undefined;
          });
        }
      } finally {
        this.bringing.delete(userId);
      }
    });
  }

  /** The news that is next for this person, if they can be reached. */
  private next(userId: number): Kept<Unsaid> | undefined {
    const u = this.store.user(userId);
    return u.blocked || this.rests(userId) ? undefined : u.unsaid?.[0];
  }

  private rests(userId: number): boolean {
    return performance.now() < (this.failed.get(userId)?.until ?? 0);
  }

  private async hand(userId: number, reply: Reply, first: boolean, wanted: () => boolean): Promise<boolean> {
    const u = this.store.user(userId);
    const { text, explains } = coveredFor({ ...u, coverTold: u.coverTold || this.explaining.has(userId) }, reply.text);
    if (explains) this.explaining.add(userId);
    try {
      const there = await this.announce(userId, { ...reply, text }, first, wanted);
      this.failed.delete(userId);
      if (there && explains) this.store.update(userId, (x) => (x.coverTold = true));
      return there;
    } catch (e) {
      // Several messages that fail at the same moment are one failure.
      let times = this.failed.get(userId)?.times ?? 0;
      if (!this.rests(userId)) this.failed.set(userId, { times: ++times, until: performance.now() + Math.min(PAUSE_MS * 2 ** (times - 1), LONGEST_PAUSE_MS) });
      this.onTrouble(e, times);
      return false;
    } finally {
      if (explains) this.explaining.delete(userId);
    }
  }

  /** Read hours later, "bought" would sound like a moment ago. So the time stands right below the title. Such news need not ring any more, unless it is an alarm. */
  private dated(userId: number, { at, reply }: Kept<Unsaid>): Reply {
    if (this.now() - at < LATE_MS) return reply;
    const { lang = 'en', tz } = this.store.user(userId);
    const late = WORDS[lang].late(momentText(at, tz ?? (lang === 'ko' ? zoneOf(lang) : undefined), lang, this.now()));
    return { ...reply, text: reply.text.replace(/<\/b>|$/, (end) => `${end}\n${late}`), quiet: reply.quiet ?? true };
  }

  private run(job: () => Promise<void>): void {
    const running: Promise<void> = job().finally(() => this.jobs.delete(running));
    this.jobs.add(running);
  }
}
