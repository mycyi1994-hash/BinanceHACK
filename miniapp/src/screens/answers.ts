// What the last looks before a step have in common, whether money is traded, sent or moved in: the
// two buttons under the deal, what speaks against it, and what to do when it did not work. And what
// only pretend money can do: grow at a press, and have others come at one.
import { type TokenInfo, CASH_SYMBOL, numberOf } from '../../../src/core/config';
import { PRACTICE_GRANT } from '../../../src/core/practice';
import { SHARED } from '../../../src/core/shared-words';
import { balancesChanged } from '../balance-now';
import { type What, isAlike, unsettled } from '../job';
import { whenBack } from '../line';
import { type Page, type Screen, changing, toast, turnInto } from '../nav';
import { state, t } from '../state';
import { doingOf } from '../step-words';
import { buzz } from '../telegram';
import { contractsIn, explain, isTrouble } from '../trouble';
import { type PillKind, icon, owned, remark } from '../ui';
import type { Foresight } from './eye';

/** A fee above this share of what is given gets a word of warning. */
export const HIGH_FEE = 0.05;
/** What passes under the buttons at the lower edge fades out. So far into that, in pixels, a line can still be read. */
const FADES = 10;

/** An earlier step whose outcome nobody knows may still go through. This one would come on top of it, unless it is one that `repeats` it and uses up the same records. */
export function openBefore(practice: boolean, repeats?: What): string[] {
  const all = !practice && state.wallet ? unsettled(state.wallet.payAddress) : [];
  const [last] = repeats ? all.filter((x) => !isAlike(x, repeats)) : all;
  return [...(repeats ? [remark('check', t().review.repeats)] : []), ...(last ? [remark('alert', t().review.unsure(doingOf(last)), 'warn')] : [])];
}
/** More than one request can carry stays where it is. */
export const staysBehind = (rest: bigint, token: TokenInfo): string[] => (rest > 0n ? [remark('wait', t().review.rest(owned(numberOf(rest, token), token.symbol)))] : []);
/** AnomaPay already holds the request, signed. The person ought to know that before they decide. */
export const handedEarly = (early: boolean | undefined): string => (early ? remark('alert', t().review.early) : '');
/** Why it did not work, and where more about it stands. */
export const failure = (e: unknown, why = explain(e, state.lang)): string => `${remark('alert', why, 'bad')}<button data-do="log" class="link">${t().failed.log}</button>`;

/** The two buttons under a deal. */
interface Answers {
  /** What the large one is for right now. Without `act` it only says what is going on. */
  yes: (text: string, kind: PillKind, act?: () => unknown) => void;
  /** Asks a second time. Then the large button is the safe one, and going on is the small one below it. */
  doubt: (goOn: () => unknown) => void;
  /** Below the yes there is a way out, or something better than what is asked for here. */
  instead: (found: Foresight | undefined) => void;
  /** It did not work. The large one tries once more, and does so by itself when there is a line again. */
  retry: (load: () => unknown) => void;
}

/** `id`: that of the large button. `stop`: how the way out is called where somebody is asked a second time. `less`: what it is called to do this with a little kept back, once it is known how much. */
export function answers(page: Page, id: string, no: { text: string; stop: string; act: () => unknown }, practice: boolean, less: () => string, better: Partial<Record<'wait' | 'less', (found: Foresight) => unknown>>): Answers {
  const [large, small] = [changing(page.el(id)), changing(page.el('no'))];
  const { b } = SHARED[state.lang];
  let doubtful = false;
  /** What is known of the step, if there is something better than the step as it is. */
  let known: Foresight | undefined;
  /** What the small button is for right now. A button that is told the same again would rest again. */
  let drawn = '';
  /** What failed and can be tried again. */
  let failed: (() => unknown) | undefined;
  whenBack(() => page.live, () => failed?.());
  const below = () => {
    const found = known;
    // What can be done now comes before what takes its time.
    const other = found && (['less', 'wait'] as const).find((way) => found.better[way] && better[way]);
    const text = !other ? no.text : other === 'wait' ? (practice ? b.joins() : b.waitCrowd) : typeof found.better.less === 'number' ? b.smaller(found.better.less) : less();
    if (doubtful || text === drawn) return;
    drawn = text;
    // One strong button at a time: it is the red or amber words above that say what is better, and the way out stands at the top.
    if (other) small(text, 'soft', () => better[other]!(found));
    else small(text, 'bare', no.act);
  };
  const foot = page.root.querySelector<HTMLElement>('.foot')!;
  /**
   * The buttons stay at the lower edge, but must not lie on the answer that the yes hangs on, as they would on a low
   * phone or with large letters. There the hint above them gives way, and if that is not enough, they wait below all there is to read.
   */
  const leaveInSight = () => {
    const said = page.has('tell')?.querySelector('b');
    const hide = () => !!said && getComputedStyle(foot).position === 'sticky' && said.getBoundingClientRect().bottom + window.scrollY > foot.getBoundingClientRect().top + FADES;
    foot.classList.remove('brief', 'waits');
    if (!hide()) return;
    foot.classList.add('brief');
    if (hide()) foot.classList.replace('brief', 'waits');
  };
  // A warning that comes above it moves it down, and beside another app the window is lower.
  const moved = new ResizeObserver(leaveInSight);
  for (const part of page.root.children) if (part !== foot) moved.observe(part);
  const lower = () => (page.live ? leaveInSight() : window.removeEventListener('resize', lower));
  window.addEventListener('resize', lower);
  const yes: Answers['yes'] = (text, kind, act) => {
    doubtful = false;
    foot.classList.remove('whole');
    failed = undefined;
    large(text, kind, act);
    below();
    leaveInSight();
  };
  return {
    yes,
    retry: (load) => {
      yes(t().retry, 'main', load);
      failed = load;
    },
    doubt: (goOn) => {
      doubtful = true;
      // Neither of the two answers may wait below the window.
      foot.classList.add('whole');
      failed = undefined;
      drawn = '';
      large(no.stop, 'main', no.act);
      small(t().review.sure, 'bare', goOn);
    },
    instead: (found) => {
      known = found;
      below();
      leaveInSight();
    },
  };
}

/** After something went wrong: once more, or all the same where that is for the person to decide. */
export function onceMore({ retry, doubt }: Answers, e: unknown, load: () => Promise<void>): void {
  const contracts = contractsIn(e);
  if (!contracts && !isTrouble(e, 'wantsSigned')) return retry(load);
  doubt(() => {
    if (contracts) state.wallet?.settings.agree(contracts);
    else state.wallet?.signFirst();
    return load();
  });
}

/** What stands at the top once the bot has been asked to say when somebody is better hidden. `instead`: what was not done because of it. */
export const willTell = (instead = ''): string => `${icon('check', 18, true)} <span>${instead ? `${instead} ${t().review.willTell}.` : t().review.willTell}</span>`;

/** More pretend money. */
export async function topUp(): Promise<void> {
  await state.practice?.books.top();
  balancesChanged();
  buzz('success');
  toast(`${icon('plus', 18, true)} ${PRACTICE_GRANT} ${CASH_SYMBOL}`);
}

/** Lets others put in so much each in practice, and shows the same step as it looks then. */
export async function othersJoin(sum: number, again: Screen): Promise<void> {
  await state.practice!.books.join(sum);
  balancesChanged();
  buzz('success');
  turnInto(again);
}
