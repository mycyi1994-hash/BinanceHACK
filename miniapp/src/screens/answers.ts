// What the last looks before a step have in common, whether money is traded, sent or moved in: the
// two buttons under the deal, what speaks against it, and what to do when it did not work. And what
// only pretend money can do: grow at a press, and let a week go by.
import { type TokenInfo, CASH_SYMBOL, numberOf } from '../../../src/core/config';
import { PRACTICE_GRANT } from '../../../src/core/practice';
import { SHARED } from '../../../src/core/shared-words';
import type { Better } from '../../../src/core/trail';
import { titleOf } from '../closing';
import { unsettled } from '../job';
import { type Page, type Screen, changing, toast, turnInto } from '../nav';
import { balancesChanged } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { contractsIn, explain } from '../trouble';
import { type PillKind, icon, owned, remark } from '../ui';
import type { Foresight } from './eye';

/** A fee above this share of what is given gets a word of warning. */
export const HIGH_FEE = 0.05;

/** An earlier step whose outcome nobody knows may still go through. This one would come on top of it. */
export function openBefore(practice: boolean): string[] {
  const [last] = !practice && state.wallet ? unsettled(state.wallet.payAddress) : [];
  return last ? [remark('alert', t().review.unsure(titleOf(last)), 'warn')] : [];
}
/** More than one request can carry stays where it is. */
export const staysBehind = (rest: bigint, token: TokenInfo): string[] => (rest > 0n ? [remark('wait', t().review.rest(owned(numberOf(rest, token), token.symbol)))] : []);
/** AnomaPay already holds the request, signed. The person ought to know that before they decide. */
export const handedEarly = (early: boolean | undefined): string => (early ? remark('alert', t().review.early) : '');
/** Why it did not work, and where more about it stands. */
export const failure = (e: unknown, why = explain(e, state.lang)): string => `${remark('alert', why, 'bad')}<button data-do="log" class="link">${t().failed.log}</button>`;

/** The two buttons under a deal. */
export interface Answers {
  /** What the large one is for right now. Without `act` it only says what is going on. */
  yes: (text: string, kind: PillKind, act?: () => unknown) => void;
  /** Asks a second time. Then the large button is the safe one, and going on is the small one below it. */
  doubt: (goOn: () => unknown) => void;
  /** Below the yes there is a way out, or something better than what is asked for here. */
  instead: (found: Foresight | undefined) => void;
}

/** `yes`: the id of the large button. `stop`: how the way out is called where somebody is asked a second time. `less`: what it is called to do this with a little kept back. */
export function answers(page: Page, yes: string, no: { text: string; stop: string; act: () => unknown }, practice: boolean, less: string, better: Partial<Record<Better, () => unknown>>): Answers {
  const [large, small] = [changing(page.el(yes)), changing(page.el('no'))];
  const { b } = SHARED[state.lang];
  let doubtful = false;
  let other: Better | undefined;
  /** As it is, anybody could tell. Then the better way is no footnote: it is black, as the next step is everywhere. */
  let exposed = false;
  /** What the small button is for right now. A button that is told the same again would rest again. */
  let drawn = '';
  const below = () => {
    const next = `${other ?? 'no'} ${exposed}`;
    if (doubtful || next === drawn) return;
    drawn = next;
    if (!other) small(no.text, 'bare', no.act);
    else small(other === 'less' ? less : practice ? b.week : b.waitCrowd, exposed ? 'main' : 'soft', better[other]);
  };
  return {
    yes: (text, kind, act) => {
      doubtful = false;
      large(text, kind, act);
      below();
    },
    doubt: (goOn) => {
      doubtful = true;
      drawn = '';
      large(no.stop, 'main', no.act);
      small(t().review.sure, 'bare', goOn);
    },
    instead: (found) => {
      other = found?.better && better[found.better] ? found.better : undefined;
      exposed = found?.found?.level === 'easy';
      below();
    },
  };
}

/** After something went wrong: once more, or all the same where that is for the person to decide. */
export function onceMore({ yes, doubt }: Answers, e: unknown, load: () => Promise<void>): void {
  const contracts = contractsIn(e);
  if (!contracts) return yes(t().retry, 'main', load);
  doubt(() => {
    state.wallet?.agree(contracts);
    return load();
  });
}

/** More pretend money. */
export async function topUp(): Promise<void> {
  await state.practice?.books.top();
  balancesChanged();
  buzz('success');
  toast(`${icon('plus', 18, 3)} ${PRACTICE_GRANT} ${CASH_SYMBOL}`);
}

/** Lets a week go by in practice, and shows the same step as it looks then. */
export async function weekLater(again: Screen): Promise<void> {
  await state.practice!.books.week();
  balancesChanged();
  buzz('success');
  turnInto(again);
  toast(t().review.weekPassed);
}
