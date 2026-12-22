// What a money step looks like while it is on its way, and the two ways it can end that are not
// success: it failed, or nobody knows yet.
import { type Job, clearJob, job, watch } from '../job';
import { type Screen, copyText, restart, sheet, show, turnInto } from '../nav';
import type { Stage } from '../purse';
import { state, t } from '../state';
import { closeApp, inTelegram } from '../telegram';
import { explain } from '../trouble';
import { esc, icon, note, pill, steps, topRow } from '../ui';
import { diagnostics } from '../wallet';
import { home } from './home';

const PROOF: Stage[] = ['sending', 'pending', 'validating', 'proofGeneration'];

/** The rows of the timeline, with the one that is happening now. */
function rowsOf(j: Job) {
  const w = t().progress;
  const now = j.stage === 'allowing' || j.stage === 'allow-seen' ? 'allow' : PROOF.includes(j.stage) ? 'proof' : j.stage === 'broadcast' ? 'chain' : 'sign';
  const sub = w.sub[j.stage as keyof typeof w.sub];
  const rows = [
    ...(j.permission ? [{ key: 'allow', text: w.allow, sub: w.allowSub, past: w.allowed }] : []),
    { key: 'sign', text: w.signing, sub: '', past: w.signed },
    { key: 'proof', text: w.proof, sub: now === 'proof' ? sub : '', past: w.proof },
    { key: 'chain', text: w.chain, sub: now === 'chain' ? sub : '', past: w.chain },
    { key: 'end', text: j.toOther ? w.theirs : w.mine, sub: '', past: '' },
  ];
  // "Checking" and signing come before and after the permission; the permission counts first.
  const at = j.permission && j.stage === 'checking' ? 0 : rows.findIndex((r) => r.key === now);
  return rows.map((r, i) => ({ text: i < at ? r.past : r.text, sub: i === at ? r.sub : '', at: i < at ? ('done' as const) : i === at ? ('now' as const) : ('next' as const) }));
}

/** How full the bar is: nearly full at the expected time, and never quite there before the end. */
export function share(seconds: number, expect: number): number {
  if (expect <= 0) return 0.04;
  return seconds <= expect ? 0.04 + (0.86 * seconds) / expect : 0.9 + 0.08 * (1 - Math.exp(-(seconds - expect) / expect));
}

export function progress(): void {
  const j = job();
  if (!j) return restart(home);
  const w = t().progress;
  const page = show(`${topRow()}<h1>${j.title()}</h1><p id="clock" class="sub num" aria-hidden="true"></p>
    <div class="track"><i id="fill"></i></div>
    <div id="rows" aria-live="polite"></div>
    <div class="foot" id="foot"></div>`);
  let rows = '';
  let foot = '';
  const draw = () => {
    if (j.end) {
      if (j.end.ok) {
        clearJob();
        return turnInto(j.end.screen);
      }
      return turnInto(j.end.pending ? pending : failed(j.end.error));
    }
    const seconds = Math.round((Date.now() - j.startedAt) / 1000);
    const counted = j.since ? (Date.now() - j.since) / 1000 : 0;
    page.el('clock').textContent = j.practice ? w.short : `${w.clock(seconds)}${j.since ? ` · ${counted > j.expect * 2 + 30 ? w.slow : w.usual(j.expect)}` : ''}`;
    page.el('fill').style.transform = `scaleX(${share(counted, j.since ? j.expect : 0)})`;
    const html = steps(rowsOf(j));
    if (html !== rows) page.el('rows').innerHTML = rows = html;
    const below = j.accepted ? note('bell', inTelegram ? w.closeChat : w.closeWeb) + pill('leave', t().close, 'soft') : `<p class="said center">${w.stay}</p>`;
    if (below === foot) return;
    page.el('foot').innerHTML = foot = below;
    page.on('leave', () => (j.fromChat ? closeApp() : restart(home)));
  };
  watch(page, draw);
  draw();
}

export function logSheet(): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.log}</h2><p class="said">${w.logSub}</p><pre class="log">${esc(diagnostics() || w.logEmpty)}</pre><div class="foot">${pill('copylog', t().copy)}</div>`, w.log);
  s.on('copylog', () => void copyText(diagnostics()));
}

/** Handed over, but AnomaPay did not say how it ended. Nothing can be tried again from here. */
export function pending(): void {
  const w = t().pending;
  const page = show(`${topRow()}<span class="stampmark warnmark">${icon('wait', 28)}</span><h1 style="margin-top:18px">${w.head}</h1><p class="sub">${w.sub}</p>
    <div style="margin:22px 0 14px">${note('alert', w.warn, { kind: 'warn' })}</div><p class="sub">${w.then}</p>
    <div class="foot">${pill('home', w.home)}${pill('log', w.log, 'bare')}</div>`);
  clearJob();
  page.on('home', () => restart(home));
  page.on('log', logSheet);
}

export const failed = (error: unknown): Screen => () => {
  const w = t().failed;
  const page = show(`${topRow()}<span class="stampmark badmark">${icon('x', 28, 2.6)}</span><h1 style="margin-top:18px">${w.head}</h1><p class="sub">${explain(error, state.lang)}</p>
    <div class="foot">${pill('home', t().pending.home)}${pill('log', w.log, 'bare')}</div>`);
  const fromChat = job()?.fromChat;
  clearJob();
  page.on('home', () => (fromChat ? closeApp() : restart(home)));
  page.on('log', logSheet);
};

/** One message that ends the way here: an order that is gone, a phone without the account. */
export const message = (head: string, text: string, button: string, next: () => void): Screen => () => {
  const page = show(`${topRow()}<h1>${head}</h1><p class="sub">${text}</p><div class="foot">${pill('next', button)}</div>`);
  page.on('next', next);
};
