// What a money step looks like while it is on its way, and the two ways it can end that are not
// success: it failed, or nobody knows yet.
import { NOT_KNOWN } from '../../../src/core/anomapay';
import { FeeRose } from '../../../src/core/request';
import { ago } from '../clock';
import { type Job, askAgain, clearJob, isNoted, job, watch } from '../job';
import { type Screen, go, repeat, show, turnInto } from '../nav';
import { seenOf } from '../pair';
import { state, t } from '../state';
import { dealOf, failedOf, givenOf, isUnclear, mayRepeat } from '../step-words';
import { withBot } from '../telegram';
import { aftermath, priceGone } from '../trouble';
import { coin, disc, dotted, leg, note, pill, remark, sentences, topRow } from '../ui';
import { message, toAccount, toChat } from './message';
import { over } from './order-over';
import { brought, publicPage, receipt } from './receipt';
import { goHome, payAgain } from './ways';

/** Wherever the step stands: on its way, done, failed, or nobody knows. */
export function outcome(): void {
  const j = job();
  if (!j) return goHome();
  if (!j.end) return onItsWay(j);
  clearJob();
  // The receipt grows out of this very screen: nothing that is on both of them moves.
  turnInto(j.end.ok ? receipt(j) : j.end.pending ? pending : failed(j), j.end.ok && document.querySelector('.making') ? 'none' : 'forward');
  // Whoever has scrolled while waiting reads the outcome from its beginning.
  if (scrollY) scrollTo({ top: 0, behavior: 'instant' });
}

/** What is being done right now, in one sentence. Any stage that is not named here is around the signature. */
function nowIn({ what, stage }: Job): string {
  const w = t().progress.now;
  const adds = what.kind === 'add';
  // "Checking" and signing come before and after the permission; the permission counts first.
  if (stage === 'allowing' || stage === 'allow-seen' || (stage === 'checking' && adds && what.permission)) return w.allow;
  if (stage === 'proofGeneration') return adds ? w.wrapping : w.hiding;
  return w[stage as keyof typeof w] ?? w.sign;
}

/** How far round the light on the coin is: nearly there at the expected time, and never quite before the end. */
function fullness(seconds: number, expect: number): number {
  if (expect <= 0) return 0.04;
  return seconds <= expect ? 0.04 + (0.86 * seconds) / expect : 0.9 + 0.08 * (1 - Math.exp(-(seconds - expect) / expect));
}
/** The same of a step right now, as the styles take it. */
export const lightOf = (j: Job): string => String(j.since ? fullness(ago(j.since) / 1000, j.expect) : fullness(0, 0));

/**
 * The receipt in the making: what is public stays to be read, and all of it stands where it will stand. What the minute is
 * for is the rest: the glass closes over it, as fast as the work goes on. See `closing` in pair.ts.
 */
function inTheMaking(j: Job): string {
  const r = t().receipt;
  const { what: w } = j;
  const { amount, symbol } = w.kind === 'buy' ? w.got : givenOf(w);
  const head = { buy: r.buying, sell: r.selling, send: r.sending, add: r.moving }[w.kind];
  return `<div class="making${seenOf(w) ? ' two' : ''}" id="fill"><div class="gotten"><span class="with">${disc(coin(symbol), 'l filling')}</span><h1>${head(leg(amount, symbol))}</h1><p id="clock" class="sub num" aria-hidden="true"></p>${brought(j)}</div>
    <h2 class="part">${t().paper.seen}</h2>
    ${publicPage(j)}</div>`;
}

function onItsWay(j: Job): void {
  const w = t().progress;
  const page = show(`${topRow()}${inTheMaking(j)}
    <p id="stage" class="said below" aria-live="polite" aria-atomic="true"></p>
    <div class="foot" id="foot"><div id="free" aria-live="polite" aria-atomic="true"></div><div id="way"></div></div>`);
  // An order came from the chat, so the way leads back there. Everything else began in the account.
  const way = j.order ? toChat() : toAccount();
  /** Whether one may go meanwhile, and where to. Pretend money is there in a few seconds. */
  const below = (): [says: string, leads: string] => {
    const said = (text: string) => `<p class="said center">${sentences(text)}</p>`;
    if (j.practice) return ['', ''];
    if (j.told === undefined) return [said(w.stay), ''];
    if (!isNoted(j) && !(withBot && j.told)) return [remark('alert', w.unkept, 'warn'), ''];
    // A bell only where somebody will ring it.
    return [withBot && j.told ? note('bell', w.closeChat) : said(w.closeWeb), pill(way.id, way.text, 'soft')];
  };
  const draw = () => {
    if (j.end) return outcome();
    const counted = j.since ? ago(j.since) / 1000 : 0;
    const pace = !j.since ? '' : counted > j.expect * 2 + 30 ? w.slow : w.usual(j.expect);
    // One line, as the receipt has at this place. With two, everything below would move up in the moment that it is done.
    page.fill('clock', j.practice ? w.pretend : dotted(w.clock(Math.round(ago(j.startedAt) / 1000)), pace));
    page.el('fill').style.setProperty('--full', lightOf(j));
    // The page above shows what is being done. In words there is only the part it is at.
    page.fill('stage', sentences(nowIn(j)));
    const [says, leads] = below();
    page.fill('free', says);
    page.fill('way', leads);
  };
  page.acts({ [way.id]: way.go });
  watch(page, draw);
  draw();
}

/** Handed over, but AnomaPay did not say how it ended. Nothing can be tried again from here; the screen goes on asking. */
const pending: Screen = () => {
  const w = t().pending;
  const open = () => {
    const end = job()?.end;
    return Boolean(end && !end.ok && end.pending);
  };
  if (!open()) return outcome();
  /** What is known so far. It may have arrived or not, and if it has, AnomaPay may be at it still. */
  const known = () => {
    const { accepted, heard } = job()!;
    return sentences(!accepted ? w.cut : heard && heard !== NOT_KNOWN ? w.behind : w.sub);
  };
  const { id, what } = job()!;
  // A trade is made at a price of its own, so a second one would come on top. A payment can be made so that only one of two goes out.
  const again = what.kind === 'send' ? [{ id: 'repeat', text: w.repeat, kind: 'soft' as const, go: () => go(payAgain({ id, what })) }] : [];
  message({
    head: w.head, lead: dealOf(what), sub: `<span id="known">${known()}</span>`, mark: ['wait', 'warn'],
    more: `<div class="notices">${again.length ? remark('check', w.mayRepeat) : remark('alert', w.warn, 'warn')}</div><p class="sub">${sentences(w.then)}</p>`,
    ways: [toAccount(), ...again],
    log: true,
    open: (page) => {
      watch(page, () => (open() ? page.fill('known', known()) : outcome()));
      repeat(page, async () => {
        await askAgain();
        return 20_000;
      });
    },
  })();
};

/** Nothing was moved, or nobody can say so for certain. */
const failed = (j: Job): Screen => () => {
  const { end, again, order } = j;
  const error = end && !end.ok ? end.error : undefined;
  // The bot did not give the order away, and will not.
  const last = order && over(error);
  if (last) return last();
  // The button says what the sentence above it asks for.
  const text = priceGone(error) ? t().failed.newPrice : error instanceof FeeRose ? t().failed.newFee : t().retry;
  const retry = again && mayRepeat(j) ? [{ id: 'again', text, go: () => turnInto(again) }] : [];
  const { money, why } = aftermath(error, state.lang, j.practice);
  message({ head: failedOf(j.what, error), lead: money, sub: why, mark: isUnclear(error) ? ['wait', 'warn'] : ['x', 'bad'], ways: [...retry, order ? toChat() : toAccount()],
    // Whoever knows why has nothing to look into.
    log: !priceGone(error),
  })();
};
