// What a money step means once it has been handed over and once it has ended: a line for the
// person, a note for this phone's own records, and word to the bot. All of it is worked out from
// the step itself, so it is the same whether the app stayed open, was closed in between, or found
// the outcome on the chain.
import { type Leg, CASH_SYMBOL } from '../../src/core/config';
import { shortAddress, tailOf } from '../../src/core/format';
import { textOf } from '../../src/core/html';
import { ask, insist, saidNo } from './bot';
import { ago } from './clock';
import type { Job, What } from './job';
import { log } from './log';
import { writeNote } from './notes';
import { askBot, balancesChanged, botWatches, moneyMovedIn } from './session';
import { state, t } from './state';
import { Trouble, isTrouble, raw, reassure } from './trouble';
import { coin, label, leg, small } from './ui';

const nameOf = (l: Leg) => label(coin(l.symbol));

/** What is given in a step, and so also the coin its fee is paid in. */
export const givenOf = (w: What): Leg => ('paid' in w ? w.paid : w.kind === 'send' ? w.sent : w.amount);

/** "10 USDT → 0.0114 BNB": what is given, and what comes of it. */
export const dealOf = (w: What): string => {
  const given = leg(givenOf(w).amount, givenOf(w).symbol);
  if ('paid' in w) return `${given} → ${leg(w.got.amount, w.got.symbol)}`;
  return w.kind === 'send' ? `${given} → ${shortAddress(w.to.kind === 'wallet' ? w.to.address : w.to.payAddress)}` : given;
};

/** "Buying PEPE" */
export function titleOf(w: What): string {
  const p = t().progress;
  switch (w.kind) {
    case 'buy': return p.buying(nameOf(w.got));
    case 'sell': return p.selling(nameOf(w.paid));
    case 'add': return p.adding;
    case 'send': return p.sending(nameOf(w.sent));
  }
}

/** It may have gone out all the same, or may still do so. */
export const isUnclear = (error: unknown): boolean => isTrouble(error, 'lateMaybe', 'oneOfTwo');
/** Whether the same is offered once more. An order that AnomaPay had and turned down is over for the chat too. And what may have gone out must not go out twice. */
export const mayRepeat = ({ order, accepted, end }: Job): boolean => !(order && accepted) && !(end && !end.ok && isUnclear(end.error));

/** "PEPE was not bought" */
export function failedOf(w: What, error?: unknown): string {
  const f = t().failed;
  if (isUnclear(error)) return f.unclear(nameOf(givenOf(w)));
  switch (w.kind) {
    case 'buy': return f.buy(nameOf(w.got));
    case 'sell': return f.sell(nameOf(w.paid));
    case 'add': return f.add;
    case 'send': return f.send(nameOf(w.sent));
  }
}

/** "Bought PEPE", for one line at the top of the screen. How much it was is not said there: the person may have covered their amounts. */
export function saidOf(w: What): string {
  const r = t().records;
  switch (w.kind) {
    case 'buy': return r.bought(nameOf(w.got));
    case 'sell': return r.sold(nameOf(w.paid));
    case 'add': return r.came(nameOf(w.amount));
    case 'send': return r.went(nameOf(w.sent));
  }
}

/** The fee as people read it. Adding money costs nothing. */
export const feeOf = (j: Pick<Job, 'what' | 'fee'>): string | undefined => (j.fee === undefined || j.what.kind === 'add' ? undefined : small(j.fee, givenOf(j.what).symbol));

// ---------- word to the bot ----------

const quietly = (word: Promise<unknown>) => void word.catch((e) => log(`bot: ${raw(e)}`));
const orderPath = (order: string, what = '') => `/api/order/${encodeURIComponent(order)}${what}`;
/** An order from the chat is the bot's own. Of other steps it hears only if it watches this account. */
const concernsBot = (j: Job) => !j.practice && (Boolean(j.order) || (botWatches() && j.account === state.wallet?.payAddress));

/** What the chain will show of a step. The bot recognises it by that. */
function shownBy({ what: w, fee }: Job) {
  if (w.kind === 'add') return { got: w.amount };
  const leaves = fee === undefined ? undefined : givenOf(w).amount + fee;
  return 'paid' in w ? { paid: w.paid, got: w.got, leaves } : { paid: w.sent, leaves, open: w.to.kind === 'wallet' };
}

/** Which step it is, how long ago it began, whose account it belongs to, and what the chain will show of it. */
const wordOf = (j: Job) => ({ id: j.id, of: tailOf(j.account ?? ''), ago: ago(j.startedAt), ...shownBy(j) });
const tell = (j: Job, word: { state: 'handed' | 'going' | 'unknown' | 'done' | 'failed'; hash?: string; reason?: string; arrived?: boolean }) =>
  ask(j.order ? orderPath(j.order, '/result') : '/api/sync', { ...wordOf(j), ...word });

/** So long the bot may stay silent about an order, and each single question (milliseconds). The price that was approved does not last longer. */
const SILENCE = [8_000, 4_000] as const;
/** About an order the bot has to give a clear word. Without one nothing is handed over. */
const askForOrder = <T>(path: string, body?: Parameters<typeof insist>[1]): Promise<T> =>
  insist<T>(path, body, ...SILENCE).catch((e: unknown) => {
    if (saidNo(e)) throw e;
    log(`bot: ${raw(e)}`);
    throw new Trouble({ code: 'botSilent' });
  });
/** The order as the bot has it at this moment. */
export const orderNow = <T>(order: string): Promise<T> => askForOrder<T>(orderPath(order));

/** Tries of this page that the bot may have given an order to, and that did not hand it over in the end. */
const unused = new Map<string, string[]>();
/** If the order is given away, it may be to this very page. Then it can still be approved here. */
export const triedHere = (order: string): boolean => unused.has(order);

/**
 * An order from the chat is asked for right before it is handed over to AnomaPay. The bot gives it
 * away only once. So it is not traded twice, by two devices or two presses, and not after it was
 * cancelled in the chat.
 */
export async function claim(j: Job): Promise<void> {
  const order = j.order!;
  try {
    // The bot may not have heard that earlier tries of this page came to nothing.
    const { ok } = await askForOrder<{ ok?: boolean }>(orderPath(order, '/take'), { ...wordOf(j), instead: unused.get(order) });
    if (!ok) throw new Trouble({ code: 'botSilent' });
  } catch (e) {
    // It may have said yes, and only the answer got lost.
    if (isTrouble(e, 'botSilent')) giveBack(j);
    // It looks after another account by now. With that known, the next look at the order asks which one it shall be.
    if (isTrouble(e, 'otherAccount')) await askBot().catch(() => undefined);
    throw e;
  }
  unused.delete(order);
}

/** Nothing has come of it here, so the order waits for a yes as before. If the bot does not hear this, the next try says it again. */
function giveBack(j: Job): void {
  const order = j.order!;
  unused.set(order, [...new Set([...(unused.get(order) ?? []), j.id])]);
  quietly(ask(orderPath(order, '/back'), { id: j.id }));
}

/**
 * A step from this phone's own screens is about to be handed over. Should the app be closed in this
 * very moment, the bot still knows that it was the person's own. It has no part in it, so it is not
 * waited for.
 */
export function reportHanding(j: Job): void {
  if (concernsBot(j)) quietly(tell(j, { state: 'handed' }));
}

/** AnomaPay has it. From here the bot can watch the chain for it, so the phone may be closed. True when the bot heard. */
export async function reportSent(j: Job): Promise<boolean> {
  if (!concernsBot(j)) return false;
  return tell(j, { state: 'going' }).then(
    () => true,
    (e) => {
      log(`bot: ${raw(e)}`);
      return false;
    },
  );
}

export function reportEnd(j: Job): void {
  const { end } = j;
  // A failure before anything was handed over has changed nothing, and the person sees it here.
  if (!end || !j.handed || !concernsBot(j)) return;
  if (end.ok) return quietly(tell(j, { state: 'done', hash: end.hash }));
  const { error, pending } = end;
  // This phone has given up waiting, which proves nothing. The bot goes on looking for it.
  if (isTrouble(error, 'vanished') || isUnclear(error)) return;
  // AnomaPay has said no at once.
  if (j.order && !pending && !j.accepted && !isTrouble(error, 'overtaken')) return giveBack(j);
  quietly(tell(j, { state: pending ? 'unknown' : 'failed', arrived: j.accepted, reason: textOf(reassure(error, state.lang, 'step', false)) }));
}

/** What the chain cannot give back later: the fee, the seconds, and who it was sent to. Pretend money has no transaction to note it of. */
function writeDown(j: Job): void {
  const { what: w, end } = j;
  if (!end?.ok) return;
  const fee = j.fee === undefined || w.kind === 'add' ? undefined : { symbol: givenOf(w).symbol, amount: j.fee };
  const common = { of: j.account && tailOf(j.account), step: j.id, at: end.at, fee, ...(end.seconds && { seconds: end.seconds }) };
  if (w.kind === 'add') return writeNote(end.hash, { kind: 'deposit', ...common });
  const noted = { ...common, paid: givenOf(w).amount };
  if ('paid' in w) writeNote(end.hash, { kind: 'trade', ...noted });
  else writeNote(end.hash, { kind: w.to.kind === 'wallet' ? 'open' : 'hidden', ...noted, to: w.to.kind === 'wallet' ? w.to.address : w.to.payAddress });
}

/**
 * Everything that follows from an end. None of it can turn a step that went through into one that
 * failed. `shown`: the balance that was just read shows it already.
 */
export function afterwards(j: Job, shown: boolean): void {
  const acts = [
    () => {
      if (!shown) balancesChanged();
    },
    () => writeDown(j),
    () => {
      if (j.what.kind === 'add' && j.end?.ok && j.account && j.what.amount.symbol === CASH_SYMBOL) moneyMovedIn(j.account);
    },
    () => reportEnd(j),
  ];
  for (const act of acts) {
    try {
      act();
    } catch (e) {
      log(`after the step: ${raw(e)}`);
    }
  }
}
