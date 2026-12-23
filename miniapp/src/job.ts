// A money step on its way. It goes on whether or not anybody is looking: once AnomaPay has taken
// the request, the person may leave the screen or close the app. What is needed to find out later
// how it ended is written down the moment the request is handed over.
import { PendingError } from '../../src/core/anomapay';
import type { Leg } from '../../src/core/outside';
import type { Destination } from '../../src/core/transfer';
import { afterwards, reportSent, saidOf } from './closing';
import { log } from './log';
import { memory } from './memory';
import { type Page, type Screen, lock, toast } from './nav';
import type { Balances, Done, SendOptions, Signed, Stage, Step } from './purse';
import { t } from './state';
import { buzz } from './telegram';
import { Trouble, raw } from './trouble';
import { icon } from './ui';
import type { Wallet } from './wallet';

/** What is being done, as plain data: it is written down, read again, and told to the bot. */
export type What =
  | { kind: 'buy'; paid: Leg; got: Leg }
  | { kind: 'sell'; paid: Leg; got: Leg }
  | { kind: 'add'; amount: Leg; permission?: boolean }
  | { kind: 'send'; sent: Leg; to: Destination };

export type End = { ok: true; at: number; seconds?: number; hash?: string } | { ok: false; error: unknown; pending: boolean };

export interface Plan {
  what: What;
  practice: boolean;
  /** The order from the chat that it belongs to: when it is done, the way leads back there. */
  order?: string;
  /** AnomaPay's fee in the token that is given: the shown one at first, the paid one at the end. */
  fee?: number;
  /** The hidden account it is done with. Practice has none. */
  account?: string;
  /** The last look before it, for another try after something went wrong. */
  again?: Screen;
}

export interface Job extends Plan {
  startedAt: number;
  stage: Stage;
  /** AnomaPay's estimate in seconds, and since when it counts. */
  expect: number;
  since: number;
  /** Handed over. Before that, a failure has changed nothing anywhere. */
  handed: boolean;
  /** AnomaPay has it: from here the phone is not needed. */
  accepted: boolean;
  /**
   * Whether the bot heard of it and will tell the person how it ends. Unknown until it has
   * answered or had its time: only then is it said that the app may be closed.
   */
  told?: boolean;
  /** Found again after the app was closed in between. */
  resumed?: boolean;
  end?: End;
}

// ---------- what is written down ----------

/** One request that was handed over and whose outcome is not known yet. One per account. */
interface Slip {
  what: What;
  order?: string;
  fee?: number;
  at: number;
  used: string[];
  made: string[];
  requestId?: string;
}

const slipName = (account: string) => `on-its-way-v1-${account.slice(-12)}`;

function slipOf(account: string | undefined): Slip | undefined {
  const s = account ? (memory.read(slipName(account)) as Partial<Slip> | null) : null;
  const names = (x: unknown): x is string[] => Array.isArray(x) && x.every((y) => typeof y === 'string');
  return s && typeof s.at === 'number' && typeof s.what?.kind === 'string' && names(s.used) && names(s.made) ? (s as Slip) : undefined;
}

/** This long another tab may still be waiting for its answer, see `Wallet.patience`. */
const ELSEWHERE_MS = 6 * 60_000;
/** A request that the chain still does not show after this long most likely never went out. */
const GIVEN_UP_MS = 30 * 60_000;

// ---------- the one step ----------

let current: Job | undefined;
export const job = () => current;
/** Something is on its way. Until it has ended, the account stays the one it is. */
export const underWay = () => running(current);
/** Forgets a step that has ended. One whose outcome is not known stays until it is. */
export function clearJob(): void {
  if (current?.end && (current.end.ok || !current.end.pending)) current = undefined;
}
/** Another account is opened, or none. What nobody knows yet about a step of this one stays written down until it is opened again. */
export const letGo = (): void => void (current = undefined);

/** Screens that show how it is going. They are told at every change and every second. */
const watchers = new Map<Page, () => void>();
export const watch = (page: Page, fn: () => void) => void watchers.set(page, fn);
const changed = () => watchers.forEach((fn, page) => (page.live ? fn() : watchers.delete(page)));

const running = (j: Job | undefined) => Boolean(j && !j.end);

/**
 * Starts a money step. Only one can be on its way at a time, in this window or another one: the
 * next one would be worked out with a balance that is about to change.
 */
export function start(plan: Plan, run: (step: Step, options: SendOptions) => Promise<Done>): Job {
  const other = slipOf(plan.account);
  if (running(current) || (other && other.at !== current?.startedAt && Date.now() - other.at < ELSEWHERE_MS)) throw new Trouble({ code: 'busy' });
  const now = Date.now();
  const j: Job = { ...plan, stage: 'signing', startedAt: now, expect: 0, since: 0, handed: false, accepted: false };
  current = j;
  lock(true);
  let slip: Slip | undefined;
  const write = (part: Partial<Slip>) => {
    if (!plan.account) return;
    slip = { what: j.what, order: j.order, fee: j.fee, at: now, used: [], made: [], ...slip, ...part };
    memory.write(slipName(plan.account), slip);
  };
  follow(
    j,
    run(stepsOf(j), {
      handing: ({ used, made, fee }: Signed) => {
        j.handed = true;
        j.fee = fee ?? j.fee;
        write({ used, made, fee: j.fee });
      },
      accepted: (requestId) => {
        write({ requestId });
        j.accepted = true;
        lock(false);
        changed();
        // Closing the app in this very moment could cut off the message to the bot, and then
        // nobody would tell the person how it ended.
        void tellBot(j);
      },
    }),
  );
  return j;
}

async function tellBot(j: Job): Promise<void> {
  j.told = await Promise.race([reportSent(j), new Promise<false>((ok) => setTimeout(() => ok(false), 3000))]);
  changed();
}

const stepsOf = (j: Job): Step => (stage, seconds) => {
  j.stage = stage;
  if (seconds !== undefined) {
    j.expect = seconds;
    j.since = seconds > 0 ? Date.now() : 0;
  }
  changed();
};

function follow(j: Job, work: Promise<Done>): void {
  const clock = setInterval(changed, 1000);
  work
    .then(
      ({ txHash, fee, received }) => {
        if (received !== undefined && 'got' in j.what) j.what = { ...j.what, got: { ...j.what.got, amount: received } };
        j.fee = fee ?? j.fee;
        const at = Date.now();
        // How long it took is only known to somebody who was there all the time.
        finish(j, { ok: true, at, hash: txHash, seconds: j.resumed ? undefined : Math.max(1, Math.round((at - j.startedAt) / 1000)) });
      },
      (error: unknown) => {
        log(`failed: ${raw(error)}`);
        finish(j, { ok: false, error, pending: error instanceof PendingError });
      },
    )
    .finally(() => clearInterval(clock));
}

/** The server's answer and the chain itself may both tell how it ended. The first one counts. */
function finish(j: Job, end: End): void {
  if (j.end && (j.end.ok || !j.end.pending)) return;
  j.end = end;
  if (j.account && (end.ok || !end.pending)) memory.drop(slipName(j.account));
  lock(false);
  afterwards(j);
  buzz(end.ok ? 'success' : 'error');
  changed();
  // A screen that shows this step has taken it from here. If there was none, say it in one line;
  // what did not end well stays on the home screen until it was looked at.
  if (current === j && watchers.size === 0) {
    toast(end.ok ? `${icon('check', 18, 3)} ${t().receipt.toast(saidOf(j.what))}` : end.pending ? t().pending.head : t().failed.head);
    if (end.ok) clearJob();
  }
}

// ---------- after the app was closed, or nobody answered ----------

/** Takes up a request of this account that was handed over before and whose outcome is still open. */
export function resume(wallet: Wallet): void {
  const slip = slipOf(wallet.payAddress);
  if (!slip || current) return;
  const { requestId } = slip;
  const j: Job = {
    what: slip.what, practice: false, order: slip.order, fee: slip.fee, account: wallet.payAddress,
    stage: 'pending', startedAt: slip.at, expect: 0, since: 0, handed: true, accepted: Boolean(requestId), resumed: true,
  };
  current = j;
  log(`taking up a request from ${new Date(slip.at).toISOString()}`);
  if (requestId) {
    // The app may have been closed before the bot heard of it. Hearing it twice changes nothing.
    void tellBot(j);
    follow(j, wallet.outcome({ ...slip, requestId }, stepsOf(j)));
  } else j.end = { ok: false, pending: true, error: new PendingError('(no answer)') };
  changed();
}

/** Asks anew about a step whose outcome is not known: AnomaPay, if it ever took the request, and then the account itself. */
export async function askAgain(wallet: Wallet): Promise<void> {
  const j = current;
  const slip = slipOf(wallet.payAddress);
  if (slip?.requestId && j?.end && !j.end.ok && j.end.pending && slip.at === j.startedAt) {
    await wallet.outcome({ ...slip, requestId: slip.requestId }, () => undefined, 0).then(
      ({ txHash }) => finish(j, { ok: true, at: Date.now(), hash: txHash }),
      (error: unknown) => {
        if (!(error instanceof PendingError)) finish(j, { ok: false, pending: false, error });
      },
    );
  }
  hear(wallet, await wallet.balances());
}

/**
 * Looks for the outcome in what the account holds. The records that a request makes have names
 * that are known before it is sent: once one of them is there, it went through, whatever a
 * server says or does not say.
 */
export function hear(wallet: Wallet, bal: Balances): void {
  resume(wallet);
  const j = current;
  const slip = slipOf(wallet.payAddress);
  if (!j || !slip || j.practice || j.account !== wallet.payAddress || slip.at !== j.startedAt) return;
  const there = (id: string) => bal.listed.has(id);
  // Without anything left over, nothing new is made for this account: then the old ones are gone.
  const went = slip.made.length ? slip.made.some(there) : slip.used.length > 0 && bal.synced && !slip.used.some(there);
  if (went) {
    const found = bal.past.findLast((s) => {
      const [give, get] = 'got' in slip.what ? [slip.what.paid, slip.what.got] : slip.what.kind === 'add' ? [undefined, slip.what.amount] : [slip.what.sent, undefined];
      return s.at > slip.at - 120_000 && s.paid?.symbol === give?.symbol && s.got?.symbol === get?.symbol;
    });
    const at = Math.max(found?.at ?? Date.now(), slip.at);
    finish(j, { ok: true, at, hash: found?.hash, seconds: found ? Math.max(1, Math.round((at - slip.at) / 1000)) : undefined });
  } else if (j.end && !j.end.ok && j.end.pending && bal.synced && Date.now() - slip.at > GIVEN_UP_MS) {
    finish(j, { ok: false, pending: false, error: new Trouble({ code: 'vanished' }) });
  }
}
