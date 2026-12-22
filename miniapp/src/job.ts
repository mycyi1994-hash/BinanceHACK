// A money step on its way. It goes on whether or not anybody is looking: once AnomaPay has taken
// the request, the person may leave the screen, and home shows how it is going.
import { PendingError } from '../../src/core/anomapay';
import { type Page, type Screen, lock, toast } from './nav';
import type { Done, SendOptions, Stage, Step } from './purse';
import { t } from './state';
import { buzz } from './telegram';
import { icon } from './ui';
import { log } from './wallet';

export interface Job {
  kind: 'buy' | 'sell' | 'add' | 'send';
  practice: boolean;
  /** "Buying PEPE", in the language of the moment. */
  title: () => string;
  /** Shows the one-time permission as a step of its own. */
  permission?: boolean;
  /** Money goes to somebody else, not into this account. */
  toOther?: boolean;
  /** An order from the chat: when it is done, the way leads back there. */
  fromChat?: boolean;
  stage: Stage;
  startedAt: number;
  /** AnomaPay's estimate in seconds, and since when it counts. */
  expect: number;
  since: number;
  /** AnomaPay has it: from here the phone is not needed. */
  accepted: boolean;
  end?: { ok: true; seconds: number; screen: Screen; said: string } | { ok: false; error: unknown; pending: boolean };
}

let current: Job | undefined;
export const job = () => current;
export const clearJob = () => void (current = undefined);

/** Screens that show how it is going. They are told at every change and every second. */
const watchers = new Map<Page, () => void>();
export const watch = (page: Page, fn: () => void) => void watchers.set(page, fn);
const changed = () => watchers.forEach((fn, page) => (page.live ? fn() : watchers.delete(page)));

export interface Work {
  kind: Job['kind'];
  practice: boolean;
  title: () => string;
  permission?: boolean;
  toOther?: boolean;
  fromChat?: boolean;
  run: (step: Step, options: SendOptions) => Promise<Done>;
  /** The closing screen, and one line for when nobody was looking. */
  finish: (done: Done, seconds: number) => { screen: Screen; said: string };
  /** Something went wrong; `pending` when the outcome is simply not known yet. */
  fail?: (error: unknown, pending: boolean) => void;
}

/** Starts a money step. Only one can be on its way at a time. */
export function start(work: Work): Job {
  const now = Date.now();
  const j: Job = { ...work, stage: 'signing', startedAt: now, expect: 0, since: 0, accepted: false };
  current = j;
  lock(true);
  const clock = setInterval(changed, 1000);
  const step: Step = (stage, seconds) => {
    j.stage = stage;
    if (seconds !== undefined) {
      j.expect = seconds;
      j.since = seconds > 0 ? Date.now() : 0;
    }
    changed();
  };
  const accepted = () => {
    j.accepted = true;
    lock(false);
    changed();
  };
  work
    .run(step, { accepted })
    .then((done) => {
      const seconds = Math.max(1, Math.round((Date.now() - now) / 1000));
      j.end = { ok: true, seconds, ...work.finish(done, seconds) };
      buzz('success');
    })
    .catch((error: unknown) => {
      log(`failed: ${error instanceof Error ? `${error.name}: ${error.message}` : String(error)}`);
      const pending = error instanceof PendingError;
      j.end = { ok: false, error, pending };
      work.fail?.(error, pending);
      buzz('error');
    })
    .finally(() => {
      clearInterval(clock);
      lock(false);
      changed();
      // A screen that shows this step has taken it from here. If there was none, say it in one
      // line; what did not end well stays on the home screen until it was looked at.
      if (current === j && watchers.size === 0) {
        toast(j.end?.ok ? `${icon('check', 18, 3)} ${t().receipt.toast(j.end.said)}` : j.end?.pending ? t().pending.head : t().failed.head);
        if (j.end?.ok) clearJob();
      }
    });
  return j;
}
