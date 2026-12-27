// A money step on its way. It goes on whether or not anybody is looking: once AnomaPay has taken
// the request, the person may leave the screen or close the app. What is needed to find out later
// how it ended is written down the moment the request is handed over.
import { NOT_KNOWN, PendingError } from '../../src/core/anomapay';
import type { Trace } from '../../src/core/balance';
import type { Leg } from '../../src/core/config';
import { tailOf } from '../../src/core/format';
import type { Moment } from '../../src/core/history';
import type { Found } from '../../src/core/trail';
import type { Destination } from '../../src/core/transfer';
import { newName } from './bot';
import { ago, isPast, now } from './clock';
import { afterwards, claimOrder, reportEnd, reportHanding, reportSent } from './closing';
import { log } from './log';
import { memory, ofAccount } from './memory';
import { type Page, type Screen, lock, toast } from './nav';
import { hasNote, noteOf } from './notes';
import type { Balances, Done, Progress, SendOptions, Signed, Stage } from './purse';
import { state, t } from './state';
import { failedOf, saidOf } from './step-words';
import { buzz } from './telegram';
import { Trouble, isTrouble, raw } from './trouble';
import { icon } from './ui';

/** What is being done, as plain data: it is written down, read again, and told to the bot. */
export type What =
  | { kind: 'buy'; paid: Leg; got: Leg }
  | { kind: 'sell'; paid: Leg; got: Leg }
  /** `from`: the ordinary address that it lay at. */
  | { kind: 'add'; amount: Leg; permission?: boolean; from?: string }
  /** `units`: the same amount in the smallest unit, for another try. A number has not enough digits for all of it. */
  | { kind: 'send'; sent: Leg; to: Destination; units?: string };

type End = { ok: true; at: number; seconds?: number; hash?: string } | { ok: false; error: unknown; pending: boolean };

/** A money step that is about to begin. */
export interface Task {
  what: What;
  practice: boolean;
  /** The order from the chat that it belongs to: when it is done, the way leads back there. */
  order?: string;
  /** AnomaPay's fee in the token that is given: the shown one at first, the paid one at the end. */
  fee?: number;
  /** How easily a stranger could tell who made it, as far as that was known when the person said yes. */
  found?: Found;
  /** Shows all that was said of it then. Missing once the app was closed in between. */
  explain?: () => void;
  /** Of a sale: what the coins had cost. Missing where that is not known for certain. */
  cost?: number;
  /** The hidden account it is done with. Practice has none. */
  account?: string;
  /** The last look before it, for another try after something went wrong. */
  again?: Screen;
  /** It repeats open payments and uses up the same records, so only one of them can go out: the names of those before it. */
  repeats?: string[];
}

export interface Job extends Task {
  /** Its own name, by which the bot knows it at its start, at its end, and if it hears something twice. */
  id: string;
  startedAt: number;
  stage: Stage;
  /** AnomaPay's estimate in seconds, and since when it counts. */
  expect: number;
  since: number;
  /** It has left this phone. Before that, a failure has changed nothing anywhere. */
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
  /** What is written down of it. */
  slip?: Slip;
  /** As long as nobody knows how it ended: what AnomaPay said when it was asked the last time. */
  heard?: string;
  end?: End;
}

// ---------- what is written down ----------

/** One request that was handed over and whose outcome is not known yet. */
interface Slip {
  id: string;
  what: What;
  order?: string;
  fee?: number;
  found?: Found;
  cost?: number;
  at: number;
  used: string[];
  made: string[];
  requestId?: string;
  /** AnomaPay's estimate, and since when it counts: whoever takes the step up again goes on by it. */
  expect?: number;
  since?: number;
  /** AnomaPay has turned it down. The person hears of that when it is its turn on the screen. */
  refused?: boolean;
  /** See `Task`. */
  repeats?: string[];
}

const slipName = (account: string) => ofAccount('on-its-way', account);
/** For a browser that keeps nothing: then they are known for as long as the page is open. */
const unkept = new Map<string, Slip[]>();

function slipsOf(account: string): Slip[] {
  const kept = unkept.get(account) ?? memory.read(slipName(account));
  const names = (x: unknown): x is string[] => Array.isArray(x) && x.every((y) => typeof y === 'string');
  // An earlier version kept only one at a time, and that had no name. Another one knew only the last one that a payment repeats.
  return (Array.isArray(kept) ? kept : [kept]).flatMap((s: Partial<Slip> | null) =>
    s && typeof s.at === 'number' && typeof s.what?.kind === 'string' && names(s.used) && names(s.made) ? [{ ...(s as Slip), id: typeof s.id === 'string' ? s.id : String(s.at), ...(s.repeats && { repeats: [s.repeats].flat() }) }] : [],
  );
}

/** Puts the slip of this name in place of the one there is, or takes it away. All others stay: they belong to other steps. */
function keep(account: string, id: string, slip?: Slip): void {
  const all = [...slipsOf(account).filter((s) => s.id !== id), ...(slip ? [slip] : [])];
  unkept.delete(account);
  if (!all.length) memory.drop(slipName(account));
  else if (!memory.write(slipName(account), all)) unkept.set(account, all);
}

/** Whether this step will be known here after the page was closed. Practice needs no such note. */
export const isNoted = (j: Job): boolean => !j.account || !unkept.has(j.account);

/** Those of which nobody knows yet how they ended. */
const openOf = (account: string) => slipsOf(account).filter((s) => !s.refused);
const newestFirst = (all: Slip[]) => [...all].sort((a, b) => b.at - a.at);

const whereTo = (to: Destination): string => (to.kind === 'wallet' ? to.address.toLowerCase() : to.payAddress);
/** The same payment: as much of the same coin to the same address. */
export const isAlike = (a: What, b: What): boolean => a.kind === 'send' && b.kind === 'send' && a.sent.symbol === b.sent.symbol && a.sent.amount === b.sent.amount && whereTo(a.to) === whereTo(b.to);
/** The open payments of this account that are just like this one, and the records that every one of them has taken: whoever takes those as well makes sure that only one of all of them can go out. */
export function openLike(what: What): { ids: string[]; used: string[] } | undefined {
  const like = state.wallet ? newestFirst(openOf(state.wallet.payAddress)).filter((s) => isAlike(s.what, what)) : [];
  return like.length ? { ids: like.map((s) => s.id), used: like[0]!.used.filter((id) => like.every((s) => s.used.includes(id))) } : undefined;
}
/** Payments that this window has seen go out, and all those that had been made to take their place. */
const gone = new Set<string>();
/** Whether this payment has gone out, or another one just like it that had taken the same money. What another window has seen stands in the notes. */
export const hasGone = (id: string): boolean => gone.has(id) || hasNote(id);

/** This long another window may still be waiting for the outcome, see `Wallet.patience`. */
const ELSEWHERE_MS = 6 * 60_000;
/** Steps that this window began or took up. */
const here = new Set<string>();
const elsewhere = (account: string) => openOf(account).some((s) => !here.has(s.id) && ago(s.at) < ELSEWHERE_MS);

/**
 * Only one window of this browser at a time prepares a step of this account and hands it over. The
 * slip alone cannot see to that, because it is only written when the request is ready. Returns what
 * ends the turn. A browser that has no locks, or keeps them from this page, has to do with the slip.
 */
const turnOf = (account: string): Promise<() => void> =>
  new Promise((ok, not) => {
    const { locks } = globalThis.navigator ?? {};
    const ask = async () =>
      locks?.request(`step-${tailOf(account)}`, { ifAvailable: true }, (lock) => (lock ? new Promise<void>((over) => ok(over)) : not(new Trouble({ code: 'busy' }))));
    // Does nothing if the turn was given: that promise has had its answer by then.
    const without = () => ok(() => undefined);
    ask().then(without, without);
  });

// ---------- the one step ----------

/** The one that is looked at. It was done with the account that is open now, or with pretend money. */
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
export function watch(page: Page, fn: () => void): void {
  // A screen that is gone would stay in memory with all that was on it.
  for (const old of watchers.keys()) if (!old.live) watchers.delete(old);
  watchers.set(page, fn);
}
const changed = () => watchers.forEach((fn, page) => page.live && fn());
/** Whether a screen that is open shows it. */
const isShown = () => [...watchers.keys()].some((page) => page.live);

const running = (j: Job | undefined) => Boolean(j && !j.end);
/** It has ended as far as this window goes, but nobody knows how. */
const open = (j: Job | undefined) => Boolean(j?.end && !j.end.ok && j.end.pending);
/** Nobody knows yet how the last step has ended, or an older one. */
export const isOpen = (): boolean => open(current) || Boolean(!running(current) && state.wallet && slipsOf(state.wallet.payAddress).length);
/** Steps of this account whose outcome nobody knows, the newest first. One that is still on its way here is none of them. */
export const unsettled = (account: string): What[] => newestFirst(openOf(account)).flatMap((s) => (running(current) && current!.id === s.id ? [] : [s.what]));

/**
 * Starts a money step. Only one can be on its way at a time, in this window or another one: the
 * next one would be worked out with a balance that is about to change.
 */
export function start(task: Task, run: (step: Progress, options: SendOptions) => Promise<Done>): Job {
  const { account } = task;
  if (running(current) || (account && elsewhere(account))) throw new Trouble({ code: 'busy' });
  const j: Job = { ...task, id: newName(), stage: 'signing', startedAt: now(), expect: 0, since: 0, handed: false, accepted: false };
  current = j;
  lock(true);
  const work = async () => {
    const over = account ? await turnOf(account) : () => undefined;
    const accepted = (requestId: string) => {
      if (j.slip) write(j, { ...j.slip, requestId });
      j.accepted = true;
      // From here on the slip tells other windows enough.
      over();
      lock(false);
      changed();
      // Closing the app in this very moment could cut off the message to the bot, and then
      // nobody would tell the person how it ended.
      void tellBot(j);
    };
    try {
      return await run(stepsOf(j), { handing: (request) => handing(j, request), accepted });
    } finally {
      over();
    }
  };
  follow(j, work());
  return j;
}

/** The request is ready. Whether it goes out is decided here, and from here on it can be found again. */
async function handing(j: Job, { used, made, fee }: Signed): Promise<void> {
  // Without locks, another window may have come this far since this step began.
  if (j.account && elsewhere(j.account)) throw new Trouble({ code: 'busy' });
  if (j.account && j.order) await claimOrder(j);
  j.handed = true;
  j.fee = fee ?? j.fee;
  if (!j.account) return;
  write(j, { id: j.id, what: j.what, order: j.order, fee: j.fee, found: j.found, cost: j.cost, at: j.startedAt, used, made, repeats: j.repeats });
  if (!j.order) reportHanding(j);
}

function write(j: Job, slip: Slip): void {
  j.slip = slip;
  here.add(j.id);
  keep(j.account!, j.id, slip);
}

async function tellBot(j: Job): Promise<void> {
  j.told = await Promise.race([reportSent(j), new Promise<false>((ok) => setTimeout(() => ok(false), 3000))]);
  changed();
}

const stepsOf = (j: Job): Progress => (stage, seconds) => {
  j.stage = stage;
  if (seconds !== undefined) {
    j.expect = seconds;
    j.since = seconds > 0 ? now() : 0;
    if (j.slip && j.since) write(j, { ...j.slip, expect: j.expect, since: j.since });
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
        // How long it took is only known to somebody who was there all the time.
        finish(j, { ok: true, at: now(), hash: txHash, seconds: j.resumed ? undefined : Math.max(1, Math.round(ago(j.startedAt) / 1000)) });
      },
      (error: unknown) => failed(j, error),
    )
    .finally(() => clearInterval(clock));
}

function failed(j: Job, error: unknown): void {
  log(`failed: ${raw(error)}`);
  const pending = error instanceof PendingError;
  if (pending) j.heard = error.last;
  // What a reason such as "expired" means depends on what was done.
  const known = error instanceof Trouble && error.problem.code === 'failed' ? new Trouble({ ...error.problem, step: j.what.kind }) : error;
  // Of two that use up the same records this one has come to nothing. The other one may still go out, so the money is not called safe.
  const first = !pending && j.repeats && openOf(j.account!).some((s) => j.repeats!.includes(s.id));
  finish(j, { ok: false, error: first ? new Trouble({ code: 'thisOneNot' }) : known, pending });
}

/**
 * The server's answer and the account itself may both tell how it ended. The first one counts.
 * `shown`: it was the account.
 */
function finish(j: Job, end: End, shown = false): void {
  if (j.end && !open(j)) return;
  j.end = end;
  if (j.slip && !open(j)) keep(j.account!, j.id);
  if (end.ok) overtake(j);
  else if (isTrouble(end.error, 'theFirstWent')) gone.add(j.id);
  afterwards(j, shown);
  // An older one, whose outcome turned up while another one is looked at.
  if (current !== j) return;
  lock(false);
  buzz(end.ok ? 'success' : 'error');
  // A screen that shows this step takes it from here, and may make room for the receipt at once. If there
  // is none, say it in one line; what did not end well stays on the home screen until it was looked at.
  const followed = isShown();
  changed();
  if (!followed) {
    toast(end.ok ? `${icon('check', 18, true)} ${t().receipt.toast(saidOf(j.what))}` : end.pending ? t().pending.head : failedOf(j.what, end.error));
    if (end.ok) clearJob();
  }
}

/**
 * It has gone out. Payments that are just like it and have taken the same money never can any more, and nobody needs to hear
 * of that: the money has gone where it should. But the bot still waits for them, and would say after half an hour that they
 * most likely did not go out.
 */
function overtake({ id, what, slip, account }: Job): void {
  gone.add(id);
  if (!account || !slip) return;
  for (const s of openOf(account)) {
    // The one that is looked at hears of it on the screen.
    if (s.id === id || s.id === current?.id || !isAlike(s.what, what) || !s.used.some((x) => slip.used.includes(x))) continue;
    gone.add(s.id);
    keep(account, s.id);
    reportEnd({ ...jobOf(s, account), end: { ok: false, pending: false, error: new Trouble({ code: 'overtaken' }) } });
  }
}

// ---------- after the app was closed, or nobody answered ----------

/** A step as it was written down. Until somebody says how it ended, nobody knows. */
const jobOf = (slip: Slip, account: string): Job => ({
  id: slip.id, what: slip.what, practice: false, order: slip.order, fee: slip.fee, found: slip.found, cost: slip.cost, account, slip, repeats: slip.repeats,
  stage: 'pending', startedAt: slip.at, expect: slip.expect ?? 0, since: slip.since ?? 0, handed: true, accepted: Boolean(slip.requestId), resumed: true,
  end: { ok: false, pending: true, error: new PendingError(slip.requestId ?? '') },
});

/** What AnomaPay is asked about, and what the other open steps have taken: that is not free again if this one has failed. */
const asked = (slip: Slip, requestId: string, account: string) => ({
  ...slip, requestId, held: openOf(account).flatMap((s) => (s.id === slip.id ? [] : s.used)),
});

/**
 * Takes up a request of the open account that was handed over before and whose outcome is still
 * open: the newest one, or the one for this order. False when there is none to be shown: it has
 * failed, or another one is on its way.
 */
export function resume(order?: string): boolean {
  if (current && (order === undefined || current.order === order)) return running(current) || open(current);
  const { wallet } = state;
  if (!wallet || running(current)) return false;
  const account = wallet.payAddress;
  const slip = newestFirst(slipsOf(account)).find((s) => order === undefined || s.order === order);
  if (!slip) return false;
  const j = jobOf(slip, account);
  current = j;
  here.add(j.id);
  log(`taking up a request from ${new Date(slip.at).toISOString()}`);
  const { requestId } = slip;
  if (requestId) {
    delete j.end;
    // The app may have been closed before the bot heard of it. Hearing it twice changes nothing.
    void tellBot(j);
    follow(j, wallet.outcome(asked(slip, requestId, account), stepsOf(j)));
  } else {
    // The same goes for this, unless another window is still waiting for the answer.
    turnOf(account).then(
      (over) => {
        reportEnd(j);
        over();
      },
      (e) => log(`not told: ${raw(e)}`),
    );
  }
  changed();
  return true;
}

/** Another window may have handed it over, and had its answer since. */
function renew(j: Job, slip: Slip): Slip {
  j.slip = slip;
  j.accepted ||= Boolean(slip.requestId);
  return slip;
}

/** Asks anew about a step whose outcome is not known: AnomaPay, if it ever took the request, and then the account itself. */
export async function askAgain(): Promise<void> {
  const { wallet } = state;
  if (!wallet) return;
  const j = current;
  if (j?.slip) {
    const slip = renew(j, slipsOf(wallet.payAddress).find((s) => s.id === j.id) ?? j.slip);
    const { requestId } = slip;
    if (requestId) {
      await wallet.outcome(asked(slip, requestId, wallet.payAddress), () => undefined, 0).then(
        ({ txHash }) => finish(j, { ok: true, at: now(), hash: txHash }),
        (error: unknown) => {
          if (error instanceof PendingError) j.heard = error.last;
          else failed(j, error);
        },
      );
    }
  }
  // Older ones stand behind it. What went well can be noted now, and what did not is said on the screen when it is their turn.
  const account = wallet.payAddress;
  for (const slip of openOf(account)) {
    if (slip.id === current?.id || !slip.requestId) continue;
    await wallet.outcome(asked(slip, slip.requestId, account), () => undefined, 0).then(
      ({ txHash }) => finish(jobOf(slip, account), { ok: true, at: now(), hash: txHash }),
      (e: unknown) => {
        if (isTrouble(e, 'failed') && openOf(account).some((s) => s.id === slip.id)) keep(account, slip.id, { ...slip, refused: true });
      },
    );
  }
  hear(await wallet.balances());
  changed();
}

/** Looks for the outcome of every open step in what the account itself shows. */
export function hear(bal: Balances): void {
  const account = state.wallet?.payAddress;
  // Another account may have been opened while this was read. It says nothing about the steps of this one.
  if (!account || bal.of !== account) return;
  resume();
  const j = current?.slip ? current : undefined;
  const kept = slipsOf(account).find((s) => s.id === j?.id);
  // Those that nobody looks at come first: what went through is noted then, and tells what has become of the one on the screen.
  for (const s of slipsOf(account)) if (s.id !== j?.id) judge(jobOf(s, account), s, bal);
  if (j) {
    if (kept) renew(j, kept);
    judge(j, j.slip!, bal);
  }
  // Another window has seen how it ended, and told of it there.
  if (j && open(j) && !kept) {
    letGo();
    changed();
  }
}

/** A request that the chain still does not show after this long most likely never went out. */
const GIVEN_UP_MS = 30 * 60_000;

function judge(j: Job, slip: Slip, { own, synced }: Balances): void {
  const { went, by } = fateOf(slip, own);
  const slips = slipsOf(j.account!);
  const kept = slips.some((s) => s.id === slip.id);
  // A payment of everything leaves nothing here by which it could be told from another step that has taken the same.
  const all = went && by && !slip.made.length;
  const noted = by && (all || slip.repeats) ? noteOf(by.hash) : undefined;
  const rivals = all && !noted ? slips.filter((s) => s.id !== slip.id && !s.refused && fateOf(s, own).by?.hash === by.hash) : [];
  if (went && (!all || (noted ? noted.step === slip.id : kept && !slip.refused && !rivals.length))) return finish(j, { ok: true, at: by?.at ?? now(), hash: by?.hash }, true);
  // An older one that came to nothing waits for its turn: only the one that is looked at can say so
  // on the screen. And of one that is no longer kept, another window has said how it ended.
  if (!open(j) || !synced || j !== current || !kept) return;
  // Should the clock have been wrong when it was written down, it is better to wait too long than to give up too early.
  const longAgo = (at: number) => now() - at > GIVEN_UP_MS && isPast(at, GIVEN_UP_MS);
  if (by) {
    // If it is noted, it was another step. If not, AnomaPay gets its time to tell which one it was, and
    // so does the indexer: it learns of new records and of used ones one after the other.
    if (!noted && !longAgo(by.at)) return;
    rivals.forEach((s) => keep(j.account!, s.id));
    return finish(j, { ok: false, pending: false, error: new Trouble({ code: rivals.length ? 'oneOfTwo' : noted?.step && slip.repeats?.includes(noted.step) ? 'theFirstWent' : 'overtaken' }) });
  }
  // As long as AnomaPay has it, it can still go through, however long that takes.
  if ((!slip.requestId || j.heard === NOT_KNOWN) && longAgo(slip.at)) finish(j, { ok: false, pending: false, error: new Trouble({ code: j.what.kind === 'send' ? 'lateMaybe' : 'vanished' }) });
}

/**
 * What the account's records tell of a request. It uses some up and makes others, all in one
 * transaction or not at all, and their names are known before it is sent. So one of the new ones
 * proves that it went through, whatever a server says or does not say. And if one of the old ones
 * was used up by another transaction, it never will. `by`: the transaction that settled it.
 */
function fateOf({ used, made }: Slip, own: ReadonlyMap<string, Trace>): { went: boolean; by?: Moment } {
  const there = made.map((id) => own.get(id)).find((r) => r !== undefined);
  if (there) return { went: true, by: there.made };
  const by = used.map((id) => own.get(id)?.spent).find((m) => m !== undefined);
  // Where everything was given away, nothing new is made for this account. Then it is the transaction that used up exactly these.
  const same = by && [...own].every(([id, r]) => r.made?.hash !== by.hash && (r.spent?.hash === by.hash) === used.includes(id));
  return { went: made.length === 0 && Boolean(same), by };
}
