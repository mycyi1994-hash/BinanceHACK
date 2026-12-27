// The ways that lead from everywhere to everywhere: home, putting money in, opening an account, and how a
// step stands. Those screens lead to many others themselves, so their files would import each other in a
// ring. Instead whoever leads to one of them finds it here, and main.ts says once which ones they are.
// The way into practice and out of it is here, too.
import type { What } from '../job';
import { type Page, type Screen, restart } from '../nav';
import { startPractising, stopPractising } from '../session';
import { state, t } from '../state';

/** A payment, and the name of its step. */
export interface Payment {
  id: string;
  what: Extract<What, { kind: 'send' }>;
}

interface Ways {
  home: Screen;
  deposit: Screen;
  /** The screen that opens an account, with a way back: somebody practises and wants one of their own. */
  openAccount: Screen;
  /** Somebody has just typed 24 words, and the account that they belong to is open. */
  restored: Screen;
  /** How the last step stands: on its way, done, or failed. */
  outcome: Screen;
  /** The last look at a payment that is just like this one. */
  payAgain: (first: Payment) => Screen;
}
let ways: Ways;
export const setWays = (all: Ways): void => void (ways = all);
export const deposit: Screen = () => ways.deposit();
export const openAccount: Screen = () => ways.openAccount();
/** What stands on the button that leads there: a first account, or the one that is locked on this phone. */
export const openWords = (): string => (state.missing === 'locked' ? t().lock.openIt : t().settings.open);
export const restored: Screen = () => ways.restored();
export const outcome: Screen = () => ways.outcome();
export const payAgain: Ways['payAgain'] = (first) => () => ways.payAgain(first)();
/** Home at the bottom of the list again, and `screen` on top of it, if there is one. */
export const goHome = (screen?: Screen, how?: Parameters<typeof restart>[2]): void => restart(ways.home, screen, how);

/** The card on the home screen. `turned`: it shows what others see, and not what you see. Kept while the app is open. */
export const card = { turned: false };

/** Whether they have come to open an account: by the bot's button for it, or from practice. Then they are not told once more what this is. */
export const came = { forReal: false };
export const startForReal = () => void (came.forReal = true);
/** A bot that was started for practice only has no real accounts. */
export const hasReal = (): boolean => state.me?.mode !== 'practice';

/** Into practice, unless the person has gone somewhere else while the bot was answering. */
export async function toPractice(from: Page): Promise<void> {
  if (!(await startPractising(() => from.live))) return;
  card.turned = false;
  goHome(undefined, 'forward');
}
export function leavePractice(): void {
  stopPractising();
  card.turned = false;
  // Whoever has tried it and has no account yet is not asked to try it once more.
  if (!state.wallet) startForReal();
  goHome();
}
