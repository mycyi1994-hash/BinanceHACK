// A screen that says one thing and offers what to do about it: an order that is gone, a step that
// failed, a phone without the key. And the log, for when something has to be looked into.
import { diagnostics } from '../log';
import { type Page, type Screen, copyText, needsArrow, redraw, restart, sheet, show } from '../nav';
import { state, t } from '../state';
import { closeApp, inTelegram } from '../telegram';
import { explain } from '../trouble';
import { type Icon, type PillKind, blank, esc, icon, pill, sentences, topRow } from '../ui';
import { home } from './home';

export interface Way {
  id: string;
  text: string;
  kind?: PillKind;
  go: () => unknown;
}

export interface Message {
  head: string;
  /** HTML, one line in bold: what counts most. */
  lead?: string;
  /** HTML, one paragraph. */
  sub: string;
  /** Without one there is a coin with nothing on it. */
  mark?: [Icon, 'warn' | 'bad' | 'calm'];
  /** More HTML below the text. */
  more?: string;
  /** A small way to the error log, for whoever is to look into it. */
  log?: boolean;
  /** What the person can do now, the most likely first. */
  ways: Way[];
  /** Called with the drawn screen, for one that changes while it is open. */
  open?: (page: Page) => void;
}

export const message = (m: Message): Screen => () => {
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${m.mark ? `<span class="stampmark ${m.mark[1]}mark">${icon(m.mark[0], 30, 2.6)}</span>` : blank('l')}
    <h1>${m.head}</h1>${m.lead ? `<p class="lead num">${m.lead}</p>` : ''}<p class="sub">${sentences(m.sub)}</p>${m.more ?? ''}${m.log ? `<button data-do="log" class="link">${t().failed.log}</button>` : ''}</div>
    <div class="foot">${m.ways.map((x, i) => pill(x.id, x.text, x.kind ?? (i === 0 ? 'main' : 'bare'))).join('')}</div>`, 'saying');
  for (const x of m.ways) page.on(x.id, x.go);
  if (m.log) page.acts({ log: logSheet });
  m.open?.(page);
};

/** Something went wrong before there was anything to show: why, and once more. `out`: the other way on. */
export const broken = (e: unknown, out: Way): Screen =>
  message({ head: t().crash, sub: explain(e, state.lang), mark: ['alert', 'warn'], ways: [{ id: 'again', text: t().retry, go: redraw }, out], log: true });

/** Out of something that began in the chat: back there. In a browser there is no chat behind the page. */
export const toChat = (): Way => (inTelegram ? { id: 'chat', text: t().receipt.toChat, go: closeApp } : toAccount());
export const toAccount = (): Way => ({ id: 'home', text: t().pending.home, go: () => restart(home) });

export function logSheet(): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.log}</h2><p class="said">${w.logSub}</p><pre class="log" tabindex="0">${esc(diagnostics() || w.logEmpty)}</pre><div class="foot">${pill('copylog', t().copy)}</div>`, w.log);
  s.on('copylog', () => copyText(diagnostics()));
}
