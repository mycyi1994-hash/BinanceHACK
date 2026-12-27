// A screen that says one thing and offers what to do about it: an order that is gone, a step that
// failed, a phone without the key. And the log, for when something has to be looked into.
import { botName } from '../bot';
import { diagnostics } from '../log';
import { type Page, type Screen, copyText, needsArrow, redraw, sheet, show } from '../nav';
import { state, t } from '../state';
import { closeApp, inTelegram } from '../telegram';
import { explain } from '../trouble';
import { type PillKind, esc, pill, sentences, sign, topRow } from '../ui';
import { goHome, toPractice } from './ways';

export interface Way {
  id: string;
  text: string;
  kind?: PillKind;
  go: () => unknown;
}
/** `from`: the screen that it stands on. */
type WayOn = Omit<Way, 'go'> & { go: (from: Page) => unknown };

interface Message {
  head: string;
  /** HTML, one line in bold: what counts most. */
  lead?: string;
  /** HTML, one paragraph. */
  sub: string;
  mark: Parameters<typeof sign>;
  /** More HTML below the text. */
  more?: string;
  /** A small way to the error log, for whoever is to look into it. */
  log?: boolean;
  /** What the person can do now, the most likely first. */
  ways: WayOn[];
  /** Called with the drawn screen, for one that changes while it is open. */
  open?: (page: Page) => void;
}

export const message = (m: Message) => (): void => {
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${sign(...m.mark)}
    <h1>${m.head}</h1>${m.lead ? `<p class="lead num">${m.lead}</p>` : ''}<p class="sub">${sentences(m.sub)}</p>${m.more ?? ''}${m.log ? `<button data-do="log" class="link">${t().failed.log}</button>` : ''}</div>
    <div class="foot">${m.ways.map((x, i) => pill(x.id, x.text, x.kind ?? (i === 0 ? 'main' : 'bare'))).join('')}</div>`, 'saying');
  for (const x of m.ways) page.on(x.id, () => x.go(page));
  if (m.log) page.acts({ log: logSheet });
  m.open?.(page);
};

/** Something went wrong before there was anything to show: why, and once more. `out`: the other way on. */
export const broken = (e: unknown, out: Way): (() => void) =>
  message({ head: t().crash, sub: explain(e, state.lang), mark: ['alert', 'warn'], ways: [{ id: 'again', text: t().retry, go: redraw }, out], log: true });

/** AnomaPay turns this place away. All of it can be tried with pretend money. */
export const notHere: Screen = () => message({ head: t().home.blocked, sub: t().home.blockedSub, mark: ['alert', 'warn'], ways: [{ id: 'try', text: t().welcome.tryIt, go: toPractice }] })();

/** Out of something that began in the chat: back there. From a browser that takes the name of the bot, and without a bot there is no chat behind the page. */
export const toChat = (): Way => (inTelegram || botName() ? { id: 'chat', text: t().receipt.toChat, go: () => closeApp(botName()) } : toAccount());
export const toAccount = (): Way => ({ id: 'home', text: t().pending.home, go: () => goHome() });

export function logSheet(): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.log}</h2><p class="said">${w.logSub}</p><pre class="log" tabindex="0">${esc(diagnostics() || w.logEmpty)}</pre><div class="foot stick">${pill('copylog', t().copy)}</div>`, w.log);
  s.on('copylog', () => copyText(diagnostics()));
}
