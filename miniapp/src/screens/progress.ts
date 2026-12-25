// What a money step looks like while it is on its way, and the two ways it can end that are not
// success: it failed, or nobody knows yet.
import { NOT_KNOWN } from '../../../src/core/anomapay';
import { SHARED } from '../../../src/core/shared-words';
import { ago } from '../clock';
import { dealOf, failedOf, givenOf, isUnclear, mayRepeat } from '../closing';
import { type Job, askAgain, clearJob, isNoted, job, watch } from '../job';
import { type Screen, repeat, restart, show, toast, turnInto } from '../nav';
import { seenOf } from '../pair';
import type { Stage } from '../purse';
import { state, t } from '../state';
import { withBot } from '../telegram';
import { aftermath, priceGone } from '../trouble';
import { coin, disc, dotted, leg, note, pill, remark, sentences, topRow } from '../ui';
import { home } from './home';
import { message, toAccount, toChat } from './message';
import { over } from './order';
import { publicPage, receipt } from './receipt';

/** Wherever the step stands: on its way, done, failed, or nobody knows. */
export function outcome(): void {
  const j = job();
  if (!j) return restart(home);
  if (!j.end) return onItsWay(j);
  clearJob();
  // The receipt grows out of this very screen: nothing that is on both of them moves.
  turnInto(j.end.ok ? receipt(j) : j.end.pending ? pending : failed(j), j.end.ok && document.querySelector('.making') ? 'none' : 'forward');
  // Whoever has scrolled while waiting reads the outcome from its beginning.
  if (scrollY) scrollTo({ top: 0, behavior: 'instant' });
}

/** The part a stage belongs to. Any other stage is around the signature. */
const PART: Partial<Record<Stage, 'allow' | 'proof' | 'chain'>> = {
  allowing: 'allow', 'allow-seen': 'allow',
  sending: 'proof', pending: 'proof', validating: 'proof', proofGeneration: 'proof',
  broadcast: 'chain',
};
/** The parts of a step up to where it is there, and what is being done right now. */
function nowIn(j: Job): { parts: string[]; at: number; text: string; sub: string } {
  const w = t().progress;
  const adds = j.what.kind === 'add';
  const permission = j.what.kind === 'add' && j.what.permission === true;
  // "Checking" and signing come before and after the permission; the permission counts first.
  const part = permission && j.stage === 'checking' ? 'allow' : (PART[j.stage] ?? 'sign');
  // Whose deposit it is, everybody can see. What comes out of it is a hidden record, for the trades after that.
  const text = { allow: w.allow, sign: w.signing, proof: adds ? w.wrap : w.proof, chain: w.chain }[part];
  const parts = [...(permission ? ['allow'] : []), 'sign', 'proof', 'chain', 'there'];
  return { parts, at: parts.indexOf(part), text, sub: part === 'allow' ? w.allowSub : (w.sub[j.stage as keyof typeof w.sub] ?? '') };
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
  return `<div class="making${seenOf(w) ? ' two' : ''}" id="fill"><div class="gotten"><span class="with">${disc(coin(symbol), 'l filling')}</span><h1>${head(leg(amount, symbol))}</h1><p id="clock" class="sub num" aria-hidden="true"></p></div>
    <h2 class="part">${t().paper.seen}</h2>
    ${publicPage(j)}</div>`;
}

function onItsWay(j: Job): void {
  const w = t().progress;
  const page = show(`${topRow()}${inTheMaking(j)}
    <div class="group" id="rows"></div><p id="said" class="quiet" aria-live="polite" aria-atomic="true"></p><p id="free" class="quiet" aria-live="polite" aria-atomic="true"></p>
    <div class="foot" id="foot"></div>`);
  let said = '';
  // An order came from the chat, so the way leads back there. Everything else began in the account.
  const way = j.order ? toChat() : toAccount();
  const below = () => {
    // Pretend money is there in a few seconds.
    if (j.practice) return '';
    if (j.told === undefined) return `<p class="said center">${sentences(w.stay)}</p>`;
    if (!isNoted(j) && !(withBot && j.told)) return remark('alert', w.unkept, 'warn');
    return note('bell', withBot && j.told ? w.closeChat : w.closeWeb) + pill(way.id, way.text, 'soft');
  };
  const draw = () => {
    if (j.end) return outcome();
    const counted = j.since ? ago(j.since) / 1000 : 0;
    const pace = !j.since ? '' : counted > j.expect * 2 + 30 ? w.slow : w.usual(j.expect);
    page.fill('clock', j.practice ? SHARED[state.lang].shortened : dotted(w.clock(Math.round(ago(j.startedAt) / 1000)), pace));
    page.el('fill').style.setProperty('--full', lightOf(j));
    // The page above shows what is being done. In words there is only the part it is at.
    const { parts, at, text, sub } = nowIn(j);
    page.fill('rows', `<div class="row atstep"><span class="dots" aria-hidden="true">${parts.map((_, i) => `<i class="${i < at ? 'on' : i === at ? 'at' : ''}"></i>`).join('')}</span><span><b>${text}</b>${sub ? `<small>${sub}</small>` : ''}</span></div>`);
    page.fill('foot', below());
    // Whoever listens hears the part that begins, and once whether they may leave.
    if (said !== text + sub) page.fill('said', (said.startsWith(text) ? [sub] : [text, sub]).filter(Boolean).join('. '));
    said = text + sub;
    page.fill('free', page.el('foot').querySelector('.said, b')?.textContent ?? '');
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
  message({
    head: w.head, lead: dealOf(job()!.what), sub: `<span id="known">${known()}</span>`, mark: ['wait', 'warn'],
    more: `<div class="notices">${remark('alert', w.warn, 'warn')}</div><p class="sub">${sentences(w.then)}</p>`,
    ways: [
      { id: 'ask', text: w.ask, go: async () => {
        await askAgain();
        if (open()) toast(w.still, true);
      } },
      toAccount(),
    ],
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
  const retry = again && mayRepeat(j) ? [{ id: 'again', text: priceGone(error) ? t().failed.newPrice : t().retry, go: () => turnInto(again) }] : [];
  const { money, why } = aftermath(error, state.lang, j.practice);
  message({ head: failedOf(j.what, error), lead: money, sub: why, mark: isUnclear(error) ? ['wait', 'warn'] : ['x', 'bad'], ways: [...retry, order ? toChat() : toAccount()], log: true })();
};
