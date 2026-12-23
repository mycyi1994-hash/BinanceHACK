// What a money step means once it has been handed over and once it has ended: a line for the
// person, a note for this phone's own records, and word to the bot. All of it is worked out from
// the step itself, so it is the same whether the app stayed open, was closed in between, or found
// the outcome on the chain.
import { CASH_SYMBOL } from '../../src/core/config';
import { shortAddress } from '../../src/core/format';
import { textOf } from '../../src/core/html';
import type { Leg } from '../../src/core/outside';
import { ask } from './bot';
import type { Job, What } from './job';
import { log } from './log';
import { writeNote } from './notes';
import { balancesChanged, botWatches, expectMoney, moneyMovedIn } from './session';
import { state, t } from './state';
import { explain, raw } from './trouble';
import { coin, label, leg, small } from './ui';

const nameOf = (l: Leg) => label(coin(l.symbol));

/** What is given in a step, and so also the coin its fee is paid in. */
export const givenOf = (w: What): Leg => ('paid' in w ? w.paid : w.kind === 'send' ? w.sent : w.amount);

/** "Buying PEPE" */
export function titleOf(w: What): string {
  const p = t().progress;
  return w.kind === 'buy' ? p.buying(nameOf(w.got)) : w.kind === 'sell' ? p.selling(nameOf(w.paid)) : w.kind === 'add' ? p.adding : p.sending(nameOf(w.sent));
}

/** "Bought PEPE", for one line at the bottom of the screen. */
export function saidOf(w: What): string {
  const r = t().records;
  return w.kind === 'buy' ? r.bought(nameOf(w.got)) : w.kind === 'sell' ? r.sold(nameOf(w.paid)) : w.kind === 'add' ? `+${leg(w.amount.amount, w.amount.symbol)}` : `−${leg(w.sent.amount, w.sent.symbol)}`;
}

/** The fee as people read it. Adding money costs nothing. */
export const feeOf = (j: Pick<Job, 'what' | 'fee'>): string | undefined => (j.fee === undefined || j.what.kind === 'add' ? undefined : small(j.fee, givenOf(j.what).symbol));

const resultPath = (order: string) => `/api/order/${encodeURIComponent(order)}/result`;
/** An order from the chat is the bot's own. Of other steps it hears only if it watches this account. */
const concernsBot = (j: Job) => !j.practice && (Boolean(j.order) || (botWatches() && j.account === state.wallet?.payAddress));

/** What the chain will show of a step. The bot recognises it by that. */
function shownBy({ what: w, fee }: Job) {
  if (w.kind === 'add') return { got: w.amount };
  const leaves = fee === undefined ? undefined : givenOf(w).amount + fee;
  return 'paid' in w ? { paid: w.paid, got: w.got, leaves } : { paid: w.sent, leaves, open: w.to.kind === 'wallet' };
}

/**
 * Tells the bot how a step stands. It goes by the order's id if it was ordered in the chat, and by
 * the moment it began if not, so the bot knows it for the same one at its start and at its end.
 */
const tell = (j: Job, word: { state: 'going' | 'unknown' | 'done' | 'failed'; hash?: string; reason?: string }) =>
  ask(j.order ? resultPath(j.order) : '/api/sync', { id: String(j.startedAt), ago: Date.now() - j.startedAt, ...shownBy(j), ...word });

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

async function reportEnd(j: Job): Promise<void> {
  const { end } = j;
  // A failure before anything was handed over has changed nothing, and the person sees it here.
  if (!end || !j.handed || !concernsBot(j)) return;
  await tell(j, end.ok ? { state: 'done', hash: end.hash } : { state: end.pending ? 'unknown' : 'failed', reason: textOf(explain(end.error, state.lang)) });
}

/** What the chain cannot give back later: the fee, the seconds, and who it was sent to. */
function writeDown(j: Job): void {
  const { what: w, end } = j;
  if (j.practice || !end?.ok) return;
  const common = { of: j.account?.slice(-12), at: end.at, fee: j.fee === undefined || w.kind === 'add' ? undefined : { symbol: givenOf(w).symbol, amount: j.fee }, seconds: end.seconds };
  if ('paid' in w) writeNote(end.hash, { kind: 'trade', ...common, paid: w.paid.amount });
  else if (w.kind === 'add') writeNote(end.hash, { kind: 'deposit', ...common });
  else writeNote(end.hash, { kind: w.to.kind === 'wallet' ? 'open' : 'hidden', ...common, to: w.to.kind === 'wallet' ? w.to.address : shortAddress(w.to.payAddress) });
}

/** Everything that follows from an end. None of it can turn a step that went through into one that failed. */
export function afterwards(j: Job): void {
  const acts = [
    balancesChanged,
    () => writeDown(j),
    () => {
      if (j.what.kind !== 'add' || !j.end?.ok || j.what.amount.symbol !== CASH_SYMBOL) return;
      expectMoney(false);
      moneyMovedIn();
    },
    () => void reportEnd(j).catch((e) => log(`bot: ${raw(e)}`)),
  ];
  for (const act of acts) {
    try {
      act();
    } catch (e) {
      log(`after the step: ${raw(e)}`);
    }
  }
}
