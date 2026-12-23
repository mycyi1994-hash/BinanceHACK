// Everything that happened in the account, by date. Only this phone can make the list: it is
// worked out from the account's own keys, see src/core/history.ts.
import { CASH_SYMBOL } from '../../../src/core/config';
import { textOf } from '../../../src/core/html';
import { type Step as Past, sideOf } from '../../../src/core/trail';
import { copyText, needsArrow, sheet, show } from '../nav';
import { type Note, noteOf } from '../notes';
import { state, t } from '../state';
import { openLink } from '../telegram';
import { coin, disc, esc, icon, kv, label, leg, pill, small, stamp, topRow, when } from '../ui';
import { withLook } from './looking';

/** The coin a step is about: for a trade the one that is not cash. */
const about = (s: Past): string => (s.kind === 'trade' && sideOf(s) === 'sell' ? s.paid : (s.got ?? s.paid))?.symbol ?? CASH_SYMBOL;

export function titleOf(s: Past): string {
  const w = t().records;
  if (s.kind === 'in') return w.in;
  if (s.kind === 'out') return w.out;
  const name = label(coin(about(s)));
  return sideOf(s) === 'buy' ? w.bought(name) : w.sold(name);
}

const pictureOf = (s: Past) => (s.kind === 'trade' ? disc(coin(about(s))) : `<span class="disc">${icon(s.kind === 'in' ? 'down' : 'out', 20)}</span>`);

/** One line of the list. `at` is its place in the whole past, for the sheet that opens. */
export function stepRow(s: Past, at: number, day = true): string {
  const main = s.got ? `+${leg(s.got.amount, s.got.symbol)}` : s.paid ? `−${leg(s.paid.amount, s.paid.symbol)}` : '';
  const other = s.got && s.paid ? `−${leg(s.paid.amount, s.paid.symbol)}` : '';
  const time = day ? when(s.at) : when(s.at).split(' ').at(-1)!;
  return `<button class="coin" data-do="record" data-with="${at}">${pictureOf(s)}<span><b>${titleOf(s)}</b><span class="sub num">${time}</span></span><span class="r num"><b>${main}</b><span class="sub">${other}</span></span></button>`;
}

export const recordUrl = (hash: string) => `https://bscscan.com/tx/${hash}`;
const feeIn = ({ fee }: Note): string => (typeof fee === 'string' ? esc(fee) : fee ? small(fee.amount, fee.symbol) : '');

/** What of a step is in the open, and what is not. */
function openIn(s: Past, n: Note | undefined): string {
  const [w, r] = [t().records, t().receipt];
  if (s.kind === 'in') return state.practice ? r.practice : n?.kind === 'deposit' ? r.addedNote : w.kindIn;
  const open = s.open ?? (n && n.kind === 'open');
  const says = s.kind === 'trade' ? r.hereNote : open === undefined ? w.kindOut : open ? r.openNoteSent : r.hiddenSent;
  return state.practice ? `${says} ${r.practice}` : says;
}

/** One step in full. */
export function recordSheet(s: Past): void {
  const w = t().records;
  const n = noteOf(s.hash);
  // The account's own records name what left it. A note of this phone also knows how much of that was the fee.
  const withFee = s.kind === 'trade' && !state.practice ? ` <small class="sub">${w.withFee}</small>` : '';
  const rows = [
    s.paid && kv(w.pay, `${leg(s.paid.amount, s.paid.symbol)}${withFee}`),
    s.got && kv(t().paper.got, leg(s.got.amount, s.got.symbol)),
    n?.fee && kv(w.fee, feeIn(n)),
    n?.seconds && kv(w.took, w.seconds(n.seconds)),
    n?.to && kv(t().paper.to, `<span class="num">${esc(n.to)}</span>`),
  ];
  const page = sheet(
    `<h2>${titleOf(s)}</h2><p class="sub num">${stamp(s.at)}</p>
     <div class="rows">${rows.filter(Boolean).join('')}</div><p class="said">${openIn(s, n)}</p>
     ${s.hash && !state.practice ? `<div class="foot">${pill('open', t().receipt.open, 'soft')}<p class="said center">${t().receipt.openNote}</p></div>` : ''}`,
    textOf(titleOf(s)),
  );
  page.on('open', () => openLink(recordUrl(s.hash!)));
}

/** The whole list as text, for a spreadsheet: one line each, separated by tabs. */
export function asText(past: Past[]): string {
  const w = t().records;
  const rows = past.map((s) => {
    const n = noteOf(s.hash);
    return [stamp(s.at), titleOf(s), s.paid ? leg(s.paid.amount, s.paid.symbol) : '', s.got ? leg(s.got.amount, s.got.symbol) : '', n ? feeIn(n) : '', n?.seconds ?? '', s.hash ?? ''].map((x) => textOf(String(x))).join('\t');
  });
  return [['', '', w.pay, t().paper.got, w.fee, w.took, 'BNB Chain'].join('\t'), ...rows].join('\n');
}

export function records(): void {
  const w = t().records;
  const top = () => `${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub small">${w.mine}</p>`;
  withLook(top, ({ bal: { past } }) => {
    const days = new Map<string, string[]>();
    past.map((s, i) => [s, i] as const).reverse().forEach(([s, i]) => {
      const day = when(s.at, false);
      days.set(day, [...(days.get(day) ?? []), stepRow(s, i, false)]);
    });
    const list = [...days].map(([day, rows]) => `<h2 class="shelf">${day}</h2>${rows.join('')}`).join('');
    const page = show(`${top()}<div id="list">${list || `<p class="empty sub">${w.empty}</p>`}</div><div class="foot">${past.length ? pill('copyall', w.copyAll, 'soft') : ''}</div>`);
    page.on('copyall', () => copyText(asText(past)));
    page.acts({ record: (at) => recordSheet(past[Number(at)]) });
    return page;
  });
}
