// What a money step looks like while it is on its way, and the two ways it can end that are not
// success: it failed, or nobody knows yet.
import { NOT_KNOWN } from '../../../src/core/anomapay';
import { ago } from '../clock';
import { dealOf, failedOf, givenOf, titleOf } from '../closing';
import { type Job, askAgain, clearJob, isNoted, job, watch } from '../job';
import { type Screen, repeat, restart, show, toast, turnInto } from '../nav';
import type { Stage } from '../purse';
import { state, t } from '../state';
import { inTelegram } from '../telegram';
import { aftermath, priceGone } from '../trouble';
import { coin, disc, dotted, note, pill, remark, sentences, steps, topRow } from '../ui';
import { home } from './home';
import { message, toAccount, toChat } from './message';
import { over } from './order';
import { receipt } from './receipt';

/** Wherever the step stands: on its way, done, failed, or nobody knows. */
export function outcome(): void {
  const j = job();
  if (!j) return restart(home);
  if (!j.end) return onItsWay(j);
  clearJob();
  turnInto(j.end.ok ? receipt(j) : j.end.pending ? pending : failed(j));
}

/** The row a stage belongs to. Any other stage is around the signature. */
const ROW: Partial<Record<Stage, 'allow' | 'proof' | 'chain'>> = {
  allowing: 'allow', 'allow-seen': 'allow',
  sending: 'proof', pending: 'proof', validating: 'proof', proofGeneration: 'proof',
  broadcast: 'chain',
};

/** The rows of the timeline, with the one that is happening now. */
function rowsOf(j: Job) {
  const w = t().progress;
  const permission = j.what.kind === 'add' && j.what.permission === true;
  const now = ROW[j.stage] ?? 'sign';
  const sub = w.sub[j.stage as keyof typeof w.sub] ?? '';
  const rows = [
    ...(permission ? [{ key: 'allow', text: w.allow, sub: w.allowSub, past: w.allowed }] : []),
    { key: 'sign', text: w.signing, sub: '', past: w.signed },
    { key: 'proof', text: w.proof, sub: now === 'proof' ? sub : '', past: w.proof },
    { key: 'chain', text: w.chain, sub: now === 'chain' ? sub : '', past: w.chain },
    { key: 'end', text: j.what.kind === 'send' ? w.theirs : w.mine, sub: '', past: '' },
  ];
  // "Checking" and signing come before and after the permission; the permission counts first.
  const at = permission && j.stage === 'checking' ? 0 : rows.findIndex((r) => r.key === now);
  return rows.map((r, i) => {
    if (i < at) return { text: r.past, sub: '', at: 'done' as const };
    if (i > at) return { text: r.text, sub: '', at: 'next' as const };
    return { text: r.text, sub: r.sub, at: 'now' as const };
  });
}

/** How far round the light on the coin is: nearly there at the expected time, and never quite before the end. */
function fullness(seconds: number, expect: number): number {
  if (expect <= 0) return 0.04;
  return seconds <= expect ? 0.04 + (0.86 * seconds) / expect : 0.9 + 0.08 * (1 - Math.exp(-(seconds - expect) / expect));
}
/** The same of a step right now, as the styles take it. */
export const lightOf = (j: Job): string => String(j.since ? fullness(ago(j.since) / 1000, j.expect) : fullness(0, 0));

function onItsWay(j: Job): void {
  const w = t().progress;
  const about = j.what.kind === 'buy' ? j.what.got : givenOf(j.what);
  // The coin loses its face and gets it back, as the proof does with whoever owns it.
  const page = show(`${topRow()}<div class="making" id="fill">${disc(coin(about.symbol), 'l filling')}<h1>${titleOf(j.what)}</h1><p class="lead num">${dealOf(j.what)}</p><p id="clock" class="sub num" aria-hidden="true"></p></div>
    <div class="group" id="rows"></div><p id="said" class="quiet" role="status"></p><p id="free" class="quiet" role="status"></p>
    <div class="foot" id="foot"></div>`, 'going');
  let said = '';
  // An order came from the chat, so the way leads back there. Everything else began in the account.
  const way = j.order ? toChat() : toAccount();
  const below = () => {
    // Pretend money is there in a few seconds.
    if (j.practice) return '';
    if (j.told === undefined) return `<p class="said center">${sentences(w.stay)}</p>`;
    if (!isNoted(j) && !(inTelegram && j.told)) return remark('alert', w.unkept, 'warn');
    return note('bell', inTelegram && j.told ? w.closeChat : w.closeWeb) + pill(way.id, way.text, 'soft');
  };
  const draw = () => {
    if (j.end) return outcome();
    const counted = j.since ? ago(j.since) / 1000 : 0;
    const pace = !j.since ? '' : counted > j.expect * 2 + 30 ? w.slow : w.usual(j.expect);
    page.fill('clock', j.practice ? w.short : dotted(w.clock(Math.round(ago(j.startedAt) / 1000)), pace));
    page.el('fill').style.setProperty('--full', lightOf(j));
    const rows = rowsOf(j);
    page.fill('rows', steps(rows));
    page.fill('foot', below());
    // Whoever listens hears the step that begins, and once whether they may leave: not the whole list at every step.
    const { text, sub } = rows.find((r) => r.at === 'now')!;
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

/** It is certain that nothing was moved. */
const failed = (j: Job): Screen => () => {
  const { end, again, order } = j;
  const error = end && !end.ok ? end.error : undefined;
  // The bot did not give the order away, and will not.
  const last = order && over(error);
  if (last) return last();
  // An order that AnomaPay had and turned down is over for the chat too.
  const retry = again && !(order && j.accepted) ? [{ id: 'again', text: priceGone(error) ? t().failed.newPrice : t().retry, go: () => turnInto(again) }] : [];
  const { money, why } = aftermath(error, state.lang, j.practice);
  message({ head: failedOf(j.what), lead: money, sub: why, mark: ['x', 'bad'], ways: [...retry, order ? toChat() : toAccount()], log: true })();
};
