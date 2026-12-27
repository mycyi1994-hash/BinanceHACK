// The same step twice, one page right behind the other: as the public record shows it, and as an
// ordinary bot would have left it. All that the two say is the same but who it was. So that is the
// one line of the page behind that looks out below, and there it says which page it is.
import { EXAMPLE_ADDRESS, shortAddress } from '../../src/core/format';
import type { What } from './job';
import { layOnTop, mayTurn, onPage, twoPages } from './marks';
import { state, t } from './state';
import { sentLeg } from './step-words';
import { buzz } from './telegram';
import { bar, leg, momentOf, open, paper } from './ui';

/** The address that an ordinary bot would have left behind, for a deal with real or with pretend money. */
export const addressOf = (practice: boolean): string => (practice ? EXAMPLE_ADDRESS : state.wallet!.depositAccount.address);
/** The one that this deposit came from. Nothing where there have been several, and this phone has not noted which it was. */
export const cameFrom = (practice: boolean, noted?: string): string | undefined => noted ?? (practice || state.wallet!.depositAddresses.length === 1 ? addressOf(practice) : undefined);

type Row = [label: string, value: string];
interface Page {
  /** What stands at its top, on the left and on the right. */
  head: [left: string, right: string];
  rows: Row[];
  who: string;
  /** What it is called while it lies behind the other one. */
  name: string;
}
export function twice(pages: [Page, Page], whose = t().paper.trader): string {
  const side = ({ head, rows, who, name }: Page, other: Page) => ({ same: onPage(...head, rows, other.head[0]), whose, name, who });
  return twoPages([side(pages[0], pages[1]), side(pages[1], pages[0])], { id: 'page' });
}

/** What everybody can read of a step. */
export interface Seen {
  rows: Row[];
  /** Money was sent to somebody, so the one who made it is the sender. */
  payment?: boolean;
}

/** Of a deposit there is nothing to hide: it is as open here as anywhere. Of a payment inside AnomaPay nothing can be read at all. */
export function seenOf(w: What): Seen | undefined {
  const p = t().paper;
  if ('paid' in w) return { rows: [[p.paid, leg(w.paid.amount, w.paid.symbol)], [p.got, leg(w.got.amount, w.got.symbol)]] };
  if (w.kind === 'send' && w.to.kind === 'wallet') return { rows: [[p.to, open(shortAddress(w.to.address))], [p.amount, sentLeg(w)]], payment: true };
  return undefined;
}
const whoseLine = ({ payment }: Seen): string => (payment ? t().paper.sender : t().paper.trader);

/** What nobody else will read once it is there. Until then it stands here, and the glass closes over it as fast as the work goes on. `own`: the person's own address. */
const closing = (text: string, width: number, own = false): string => `<span class="closing" style="--w:${width}em"><span${own ? ' class="yours"' : ''}>${text}</span>${bar(width)}</span>`;

/**
 * A step as everybody can read it, and also who has sent it, which with an ordinary bot is the wallet itself. Without `at` it is
 * still being made: then there is only the one page of it, in the very place where the receipt will show it.
 */
export function bothWays({ practice, at, ...seen }: Seen & { practice: boolean; at?: number }): string {
  const [p, r] = [t().paper, t().receipt];
  const address = shortAddress(addressOf(practice));
  const { rows, payment } = seen;
  const cap = practice ? p.example : p.cap;
  if (at === undefined) return paper([...rows, [p.sentBy, 'AnomaPay'], [whoseLine(seen), closing(address, 9, true)]], { left: cap, right: p.soonThere });
  const when = momentOf(at);
  return twice([
    { head: [cap, when], rows: [...rows, [p.sentBy, 'AnomaPay']], who: bar(9), name: payment ? r.herePaid : r.here },
    { head: [r.asOrdinary, when], rows: [...rows, [p.sentFrom, open(address)]], who: open(address), name: r.ordinary },
  ], whoseLine(seen));
}

/**
 * What is the same with every bot, so that there is one page of it, on the receipt and in the history alike. A deposit is
 * in the open: `put` is how much, and `from` where it lay. Of a payment between two accounts in AnomaPay everything lies
 * under the glass: `to` and `sent` are to be read only without `at`, while it is still being made.
 */
export function onePage(practice: boolean, at: number | undefined, { put, from, to = '', sent = '' }: { put?: string; from?: string; to?: string; sent?: string } = {}): string {
  const p = t().paper;
  const own = shortAddress(addressOf(practice));
  const glass = at === undefined ? closing : (_: string, width: number) => bar(width);
  const rows: Row[] = put === undefined ? [[p.from, glass(own, 8, true)], [p.to, glass(to, 7)], [p.amount, glass(sent, 4.6)]] : [...(from ? [[p.from, open(shortAddress(from))] as Row] : []), [p.to, 'AnomaPay'], [p.amount, put]];
  const page = paper(rows, { left: practice ? p.example : p.cap, right: at === undefined ? p.soonThere : momentOf(at) });
  return at === undefined ? page : `<div id="page" class="draw">${page}</div>`;
}

/** The page that looks out from behind comes to the front at a press. `#found`: what belongs to the page in front. */
export function layable(page: { root: Element; has(id: string): Element | null }): void {
  for (const strip of page.root.querySelectorAll<HTMLButtonElement>('.twice .apart'))
    strip.addEventListener('click', () => {
      if (!mayTurn()) return;
      buzz('tap');
      layOnTop(strip);
      page.has('found')?.setAttribute('data-at', strip.dataset.at!);
    });
}
