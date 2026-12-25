// Everything that happened in the account, by date. It stands nowhere in public: this phone works it
// out from the account's own keys, see src/core/history.ts, and a bot that watches does the same.
import { type Leg, CASH_SYMBOL } from '../../../src/core/config';
import { plain } from '../../../src/core/format';
import { costOfSold } from '../../../src/core/history';
import { textOf } from '../../../src/core/html';
import { type Step as Past, sideOf } from '../../../src/core/trail';
import { mine } from '../discreet';
import { copyText, needsArrow, sheet, show } from '../nav';
import { type Note, noteFor } from '../notes';
import { bothWays, layable } from '../pair';
import { botWatches } from '../session';
import { state, t } from '../state';
import { openLink } from '../telegram';
import { coin, dayOf, disc, ends, esc, figure, flat, group, grouped, kv, label, leg, momentOf, outcomeOf, pill, sentences, sign, small, stamp, timeOf, topRow, wheel } from '../ui';
import { withLook } from './looking';

/** The coin a step is about: for a trade the one that is not cash. */
export const about = (s: Past): string => (s.kind === 'trade' && sideOf(s) === 'sell' ? s.paid : (s.got ?? s.paid))?.symbol ?? CASH_SYMBOL;

export function titleOf(s: Past): string {
  const w = t().records;
  if (s.kind === 'in') return w.in;
  if (s.kind === 'out') return w.out;
  const name = label(coin(about(s)));
  return sideOf(s) === 'buy' ? w.bought(name) : w.sold(name);
}

const pictureOf = (s: Past) => (s.kind === 'trade' ? disc(coin(about(s))) : flat(s.kind === 'in' ? 'down' : 'out'));

/** One line of the list. `at` is its place in the whole past, for the sheet that opens. `time`: when it was, as short as the place allows. */
export function stepRow(s: Past, at: number, time: string): string {
  // The title of a trade has named the coin already.
  const written = (sign: string, l: Leg) => mine(`${sign}${s.kind === 'trade' && l.symbol === about(s) ? figure(l.amount, l.symbol) : leg(l.amount, l.symbol)}`, 4);
  const main = s.got ? written('+', s.got) : s.paid ? written('−', s.paid) : '';
  const other = s.got && s.paid ? written('−', s.paid) : '';
  return `<button class="coin" data-do="record" data-with="${at}">${pictureOf(s)}<span><b>${titleOf(s)}</b><span class="sub num">${time}</span></span><span class="r num"><b>${main}</b><span class="sub">${other}</span></span></button>`;
}

export const recordUrl = (hash: string) => `https://bscscan.com/tx/${hash}`;
const feeIn = ({ fee }: Note): string => (typeof fee === 'string' ? esc(fee) : fee ? small(fee.amount, fee.symbol) : '');

/** What the coins of a sale had cost. Nothing for every other step, and where some of them came in without a price. */
function costIn(past: Past[], at: number): number | undefined {
  const s = past[at];
  if (!s.paid || s.got?.symbol !== CASH_SYMBOL) return undefined;
  // The list of practice steps forgets the oldest, so there each sale has kept what its coins had cost.
  return state.practice ? s.cost : costOfSold(past.slice(0, at), s.paid);
}

/** What of a deposit or a payment is in the open, and what is not. Of a trade the record itself shows it. */
function openIn(s: Past, n: Note | undefined): string {
  const [w, r] = [t().records, t().receipt];
  if (s.kind === 'in') return state.practice ? r.practice : n?.kind === 'deposit' ? r.addedNote : n?.kind === 'hidden' ? w.kindInHidden : w.kindIn;
  const open = s.open ?? (n && n.kind === 'open');
  const says = open === undefined ? w.kindOut : open ? r.openNoteSent : r.hiddenSent;
  return state.practice ? `${says} ${r.practice}` : says;
}

/** One step in full. `at`: its place in the past. */
export function recordSheet(past: Past[], at: number): void {
  const s = past[at];
  const w = t().records;
  const cost = costIn(past, at);
  const n = noteFor(s);
  // The account's own records name what left it. A note of this phone also knows how much of that was the fee.
  const withFee = s.withFee ? ` <small class="sub">${w.withFee}</small>` : '';
  const sums: Array<[string, string]> = [
    ...(s.paid ? [[s.kind === 'out' ? w.sent : w.pay, mine(`${leg(s.paid.amount, s.paid.symbol)}${withFee}`, 6)] as [string, string]] : []),
    ...(s.got ? [[t().paper.got, mine(leg(s.got.amount, s.got.symbol), 6)] as [string, string]] : []),
  ];
  const own = [
    cost && kv(t().coin.result, mine(outcomeOf(s.got!.amount, cost), 4)),
    n?.fee && kv(w.fee, mine(feeIn(n), 4)),
    n?.seconds && kv(w.took, w.seconds(n.seconds)),
    // Older notes hold only the two ends of an AnomaPay address.
    n?.to && `<div class="whom"><p class="said">${t().paper.to}</p>${n.to.startsWith('0x') ? grouped(n.to) : n.to.includes('…') ? esc(n.to) : ends(n.to)}</div>`,
  ].map((x) => x || '');
  // A trade is shown as the public record shows it, and as an ordinary bot would have left it. Below that is what only this phone knows.
  const page = sheet(
    `<h2>${titleOf(s)}</h2>${
      s.kind === 'trade'
        ? `<p class="said">${t().paper.seen}</p>${bothWays({ practice: !!state.practice, at: s.at, rows: sums })}${own.some(Boolean) ? group(own, 'below') : ''}`
        : `<p class="said num">${momentOf(s.at)}</p>${group([...sums.map(([k, v]) => kv(k, v)), ...own])}<p class="said below">${sentences(openIn(s, n))}</p>`
    }
     ${s.hash && !state.practice ? `<div class="foot">${pill('open', t().receipt.open, 'soft')}<p class="said center">${sentences(t().receipt.openNote)}</p></div>` : ''}`,
    textOf(titleOf(s)),
  );
  layable(page);
  page.on('open', () => openLink(recordUrl(s.hash!)));
}

/**
 * The whole list for a spreadsheet: a line for each step, the oldest first, and a tab between two columns.
 * A number stands alone, so that one can calculate with it, and beside it what it is a number of.
 */
export function asTable(past: Past[]): string {
  const w = t().records;
  // Sums of what the chain says are off by a hair here and there.
  const exact = (n: number) => plain(Number(n.toPrecision(12)));
  const pair = (l?: Leg) => (l ? [exact(l.amount), l.symbol] : ['', '']);
  const rows = past.map((s, at) => {
    const [n, cost] = [noteFor(s), costIn(past, at)];
    return [
      stamp(s.at), `${textOf(titleOf(s))}${s.withFee ? ` (${w.withFee})` : ''}`, ...pair(s.paid), ...pair(s.got), cost ? exact(s.got!.amount - cost) : '',
      ...(typeof n?.fee === 'string' ? [n.fee, ''] : pair(n?.fee)), n?.seconds ?? '', s.hash ? recordUrl(s.hash) : '',
    ];
  });
  const heads = ['', '', w.pay, '', t().paper.got, '', `${t().coin.result} (${CASH_SYMBOL})`, w.fee, '', w.tookIn, w.onRecord];
  return [heads, ...rows].map((row) => row.join('\t')).join('\n');
}

export function records(): void {
  const w = t().records;
  const top = () => `${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub said">${sentences(state.practice ? w.pretend : botWatches() ? w.mineAndBot : w.mine)}</p>`;
  withLook(top, ({ seen: { past }, bal }) => {
    const days = new Map<string, string[]>();
    past.map((s, i) => [s, i] as const).reverse().forEach(([s, i]) => {
      const day = dayOf(s.at);
      days.set(day, [...(days.get(day) ?? []), stepRow(s, i, timeOf(s.at))]);
    });
    const list = [...days].map(([day, rows]) => `<div class="day" style="--rows:${rows.length}"><h2 class="shelf">${day}</h2>${group(rows)}</div>`).join('');
    // Nothing read yet is not the same as nothing done yet.
    const none = bal.synced ? `${sign('menu', 'calm')}<p class="sub">${w.empty}</p>` : `${wheel}<p class="sub">${sentences(t().home.syncing)}</p>`;
    const page = show(`${top()}<div id="list">${list || `<div class="empty">${none}</div>`}</div><div class="foot">${past.length ? pill('copyall', w.copyAll, 'soft') : ''}</div>`);
    page.on('copyall', () => copyText(asTable(past), w.copied));
    page.acts({ record: (at) => recordSheet(past, Number(at)) });
    return page;
  });
}
