// What can go wrong, as codes. The app's own code throws them, and the screens turn them into one
// sentence a person can act on. The raw detail goes to the diagnostics log and never to a screen:
// a sentence like "execution reverted: STF" helps nobody.
import { InsufficientResourcesError } from '@anomaorg/anoma-app-sdk';
import { BaseError, InsufficientFundsError } from 'viem';
import { ApiError, PendingError } from '../../src/core/anomapay';
import { ApprovalFailed } from '../../src/core/chain';
import { OddSettings } from '../../src/core/config';
import { esc } from '../../src/core/html';
import type { Lang } from '../../src/core/lang';
import { NoAnswer } from '../../src/core/patience';
import { TooManyPieces } from '../../src/core/pieces';
import { FeeRose, FeeUnsettled } from '../../src/core/request';
import type { What } from './job';
import { log } from './log';
import { type PhoneWords, wordsIn } from './texts';

type Simple = Exclude<{ [K in keyof PhoneWords['trouble']]: PhoneWords['trouble'][K] extends string ? K : never }[keyof PhoneWords['trouble']], 'failed' | 'failedPrice' | 'failedDeposit' | 'newContracts'>;

export type Problem =
  | { code: Simple }
  | { code: 'listed'; coin: string }
  /** `contracts`: which ones, for the log and for the person's yes to exactly these. */
  | { code: 'newContracts'; contracts: string }
  /** `reason`: AnomaPay's own words, for the log. `step`: what it was about. */
  | { code: 'failed'; reason: string; step?: What['kind'] }
  | { code: 'notEnough'; coin: string; have: string }
  | { code: 'feeShort'; fee: string }
  /** `most`: what one request can carry at most, for people: "1,200 PEPE". */
  | { code: 'manyPieces'; most?: string }
  | { code: 'orderOutdated'; coin: string; have: string; wanted: string }
  /** The bot said no and why, in the person's language. */
  | { code: 'refused'; text: string }
  /** `status` is for the log only. */
  | { code: 'botDown'; status: number };

export class Trouble extends Error {
  constructor(readonly problem: Problem) {
    super(Object.values(problem).join(' '));
    this.name = 'Trouble';
  }
}

export const isTrouble = (e: unknown, ...codes: Array<Problem['code']>): e is Trouble => e instanceof Trouble && codes.includes(e.problem.code);

/** The contracts that somebody has to say yes to first, if that is what stands in the way. */
export const contractsIn = (e: unknown): string | undefined => (e instanceof Trouble && e.problem.code === 'newContracts' ? e.problem.contracts : undefined);

/** Every request is good for a certain time only. For a trade, that is as long as its price holds. */
const ranOut = (e: unknown): e is Trouble => e instanceof Trouble && e.problem.code === 'failed' && /slippage|expired|deadline/i.test(e.problem.reason);
const stepOf = ({ problem: p }: Trouble) => (p.code === 'failed' ? p.step : undefined);
/** AnomaPay does not take a trade whose price would run out before it has proved it. Its name for that stands in the answer. */
const tooShort = (e: unknown): boolean => e instanceof ApiError && /QUOTE_EXPIRED/i.test(JSON.stringify(e.body ?? ''));
/** A trade whose price no longer held when AnomaPay got to it, or would not have held for long enough. A new price is then all it needs. */
export const priceGone = (e: unknown): boolean => tooShort(e) || (ranOut(e) && !['add', 'send'].includes(stepOf(e) ?? ''));

/** A phone knows best itself whether it has a line. As long as it thinks so, "check your internet" would send its person looking in the wrong place. */
export const isOffline = (): boolean => globalThis.navigator?.onLine === false;

/** An error of this kind anywhere in the row of errors that led to this one. */
const within = (e: BaseError, kind: new (...a: never[]) => Error) => e.walk((x) => x instanceof kind) !== null;

/** Any failure as one sentence (HTML). */
export function explain(e: unknown, lang: Lang): string {
  const { trouble: t, pending } = wordsIn(lang);
  if (e instanceof Trouble) {
    const p = e.problem;
    switch (p.code) {
      case 'listed': return t.listed(esc(p.coin));
      case 'failed': return priceGone(e) ? t.failedPrice : ranOut(e) && p.step === 'add' ? t.failedDeposit : t.failed;
      case 'notEnough': return t.notEnough(esc(p.coin), p.have);
      case 'feeShort': return t.feeShort(esc(p.fee));
      case 'manyPieces': return t.manyPieces(esc(p.most ?? ''));
      case 'orderOutdated': return t.orderOutdated(esc(p.coin), p.have, p.wanted);
      case 'refused': return esc(p.text).replace(/\n+/g, '<br>');
      default: return t[p.code];
    }
  }
  if (e instanceof PendingError) return `${e.requestId ? pending.sub : pending.cut} ${pending.warn}`;
  if (e instanceof InsufficientResourcesError) return t.short;
  if (e instanceof FeeRose) return t.feeRose;
  if (e instanceof FeeUnsettled) return t.feeMoves;
  if (e instanceof TooManyPieces) return t.manyPieces('');
  if (e instanceof ApprovalFailed) return t.approvalFailed;
  if (tooShort(e)) return t.failedPrice;
  if (e instanceof ApiError) return e.regionBlocked ? t.region : e.status === 429 ? t.crowded : t.server(e.status);
  if (e instanceof OddSettings) return t.odd;
  if (e instanceof NoAnswer) return t.slow;
  if (e instanceof BaseError) return within(e, InsufficientFundsError) ? t.noGas : t.chain;
  const message = e instanceof Error ? e.message : String(e);
  // Every browser has its own words for "the question did not get through". A gateway that answers in the server's place looks the same to it. Only AnomaPay's servers are asked in a way that ends here.
  if (/Failed to fetch|NetworkError|Load failed|network connection was lost|fetch failed/i.test(message)) return isOffline() ? t.offline : t.unreached;
  if (/^Not a plain number/.test(message)) return t.number;
  return t.other;
}

/** What is tied up in another step, or gone with it, is not where it was. And nobody knows it of what may have been handed over. */
const unsettling = (e: unknown): boolean => e instanceof PendingError || isTrouble(e, 'busy', 'tied', 'overtaken', 'lateMaybe', 'oneOfTwo', 'thisOneNot', 'theFirstWent', 'itsMoneyMoved', 'itsMoneyHeld');

/**
 * The same for somebody who may fear for their money. What has become of it comes first, unless the
 * explanation says so itself: nothing, both after a step that failed and after a `look` that did.
 */
export function reassure(e: unknown, lang: Lang, after: 'step' | 'look', practice: boolean): string {
  const { there, money } = wordsIn(lang).failed;
  const why = explain(e, lang);
  // Pretend money needs no such word.
  return practice || unsettling(e) || [money.sent, ...there].some((x) => why.includes(x)) ? why : `${money[after]} ${why}`;
}

/** The same in two parts, for the screen that tells of a failed step: what has become of the money, as far as there is something to say, and why it failed. */
export function aftermath(e: unknown, lang: Lang, practice: boolean): { money: string; why: string } {
  const { safe, there } = wordsIn(lang).failed;
  const why = explain(e, lang);
  if (practice || unsettling(e)) return { money: '', why };
  const sentences = why.replace(/\.\s+/g, '.\n').split('\n');
  const own = sentences.find((s) => there.some((x) => s.includes(x)));
  return { money: own ?? safe, why: sentences.filter((s) => s !== own).join(' ') };
}

/** The same failure for the log: what kind it is and what it said, without what the person typed. */
export const raw = (e: unknown): string => (e instanceof Error ? `${e.name}: ${(e as { shortMessage?: string }).shortMessage ?? e.message}` : String(e)).slice(0, 400);

/** What nobody has foreseen, and so nobody has caught, goes into the log as well. Otherwise only the browser's own console would know of it, and on a phone nobody sees that. */
export function logTheUnforeseen(page: Pick<Window, 'addEventListener'> = window): void {
  const said = (e: unknown) => log(`unforeseen: ${raw(e)}`);
  page.addEventListener('error', (e) => said((e.error as unknown) ?? e.message));
  page.addEventListener('unhandledrejection', (e) => said(e.reason));
}
