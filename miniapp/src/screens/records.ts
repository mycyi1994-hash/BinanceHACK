// Everything that happened in the account, by date. It stands nowhere in public: this phone works it
// out from the account's own keys, see src/core/history.ts, and a bot that watches does the same.
import { type Leg, CASH_SYMBOL } from '../../../src/core/config';
import { plain, shortAddress } from '../../../src/core/format';
import { costOfSold } from '../../../src/core/history';
import { textOf } from '../../../src/core/html';
import { recordOf } from '../../../src/core/places';
import { cap } from '../../../src/core/shared-words';
import { type Step as Past, sideOf } from '../../../src/core/trail';
import { mine, publicly } from '../discreet';
import { botWatches } from '../link';
import { copyText, go, needsArrow, sheet, show } from '../nav';
import { type Note, inPublic, noteFor } from '../notes';
import { type Seen, bothWays, cameFrom, layable, onePage } from '../pair';
import { openRecord, recordNote } from '../public-record';
import { state, t } from '../state';
import { coin, dayOf, disc, dotted, ends, esc, firm, flat, group, grouped, inRow, kv, label, leg, momentOf, open, outcomeOf, pill, sentences, small, stamp, timeOf, topRow, wheel } from '../ui';
import { withLook } from './looking';
import { deposit } from './ways';

/** The coin a step is about: for a trade the one that is not cash. */
export const about = (s: Past): string => (s.kind === 'trade' && sideOf(s) === 'sell' ? s.paid : (s.got ?? s.paid))?.symbol ?? CASH_SYMBOL;

export function didOf(s: Past): string {
  const w = t().records;
  if (s.kind === 'in') return w.in;
  if (s.kind === 'out') return w.out;
  const name = label(coin(about(s)));
  return sideOf(s) === 'buy' ? w.bought(name) : w.sold(name);
}

/** The same for the narrow rows of a list: what it was about, and next to the time what was done with it. */
const titleOf = (s: Past): [name: string, did: string] => (s.kind === 'trade' ? [label(coin(about(s))), sideOf(s) === 'buy' ? t().records.buy : t().records.sell] : [didOf(s), '']);

const pictureOf = (s: Past) => (s.kind === 'trade' ? disc(coin(about(s))) : flat(s.kind === 'in' ? 'down' : 'out'));

/** One line of the list. `at` is its place in the whole past, for the sheet that opens. `time`: when it was, as short as the place allows. */
export function stepRow(s: Past, at: number, time: string): string {
  // The title of a trade has named the coin already.
  const written = (sign: string, l: Leg) => mine(`${sign}${inRow(l.amount, l.symbol)}${s.kind === 'trade' && l.symbol === about(s) ? '' : ` ${label(coin(l.symbol))}`}`, 4);
  const main = s.got ? written('+', s.got) : s.paid ? written('−', s.paid) : '';
  const other = s.got && s.paid ? written('−', s.paid) : '';
  const [name, did] = titleOf(s);
  return `<button class="coin" data-do="record" data-with="${at}">${pictureOf(s)}<span><b>${name}</b><span class="sub num">${dotted(did, time)}</span></span><span class="r num">${firm(main)}<span class="sub">${other}</span></span></button>`;
}

const feeIn = ({ fee }: Note): string => (typeof fee === 'string' ? esc(fee) : fee?.amount ? small(fee.amount, fee.symbol) : '');

/** What the coins of a sale had cost. Nothing for every other step, and where some of them came in without a price. */
function costIn(past: Past[], at: number): number | undefined {
  const s = past[at];
  if (!s?.paid || s.got?.symbol !== CASH_SYMBOL) return undefined;
  // The list of practice steps forgets the oldest, so there each sale has kept what its coins had cost.
  return state.practice ? s.cost : costOfSold(past.slice(0, at), s.paid);
}

/** What was given and what came back. The account's own records name what left it, and do not say how much of that was the fee. `cover`: what becomes of the amounts when they are covered. */
function sumsOf(s: Past, cover: (text: string) => string = (text) => mine(text, 6)): Array<[string, string]> {
  const w = t().records;
  const row = (name: string, l?: Leg, more = ''): Array<[string, string]> => (l ? [[name, cover(`${leg(l.amount, l.symbol)}${more}`)]] : []);
  return [...row(s.kind === 'out' ? w.sent : w.pay, s.paid, s.withFee ? ` <small class="sub">${cap(w.withFee)}</small>` : ''), ...row(t().paper.got, s.got)];
}

/** Nothing of it can be read by others: it was paid from one account in AnomaPay to another. */
const isHidden = (s: Past, n: Note | undefined): boolean => s.kind !== 'trade' && (s.open === false || n?.kind === 'hidden');

/** The page that everybody gets of a step, the very one of its receipt. Nothing where this phone does not know what stands on it. */
function pageOf(s: Past, n: Note | undefined): string {
  const [p, practice] = [t().paper, !!state.practice];
  const sums = inPublic([s]).flatMap((x) => sumsOf(x, publicly));
  /** What went in or out. Without it there is no page to show. */
  const sum = sums[0]?.[1];
  const both = (seen: Seen) => bothWays({ ...seen, practice, at: s.at });
  if (s.kind === 'trade') return both({ rows: sums });
  if (isHidden(s, n)) return onePage(practice, s.at);
  if (!sum) return '';
  if (s.kind === 'in') return practice || n?.kind === 'deposit' ? onePage(practice, s.at, { put: sum, from: cameFrom(practice, n?.from) }) : '';
  return n?.to ? both({ rows: [[p.to, open(shortAddress(n.to))], [p.amount, sum]], payment: true }) : '';
}

/** What of a deposit or a payment is in the open, and what is not, where no page shows it. */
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
  // The list may have become shorter since it was drawn.
  if (!s) return;
  const w = t().records;
  const cost = costIn(past, at);
  const n = noteFor(s);
  const [seen, hidden] = [pageOf(s, n), isHidden(s, n)];
  const own = [
    // What stands on that page is not said again.
    ...(seen && !hidden ? [] : sumsOf(s).map(([k, v]) => kv(k, v))),
    cost && kv(t().coin.result, mine(outcomeOf(s.got!.amount, cost), 4)),
    n && feeIn(n) && kv(w.fee, mine(feeIn(n), 4)),
    n?.seconds && kv(w.took, w.seconds(n.seconds)),
    // Older notes hold only the two ends of an AnomaPay address.
    n?.to && `<div class="whom"><p class="said">${t().paper.to}</p>${n.to.startsWith('0x') ? grouped(n.to) : n.to.includes('…') ? esc(n.to) : ends(n.to)}</div>`,
  ].map((x) => x || '');
  // Where hidden money came from, no page can say.
  const says = !seen || (hidden && s.kind === 'in') ? `<p class="said below">${sentences(openIn(s, n))}</p>` : '';
  // Shown as the public record shows it, and as an ordinary bot would have left it. Below that is what only this phone knows.
  const page = sheet(
    `<h2>${didOf(s)}</h2>${seen ? `<p class="said">${t().paper.seen}</p>${seen}` : `<p class="said num">${momentOf(s.at)}</p>`}${own.some(Boolean) ? group(own, seen ? 'below' : '') : ''}${says}
     ${s.hash && !state.practice ? `<div class="foot">${pill('open', t().receipt.open, 'soft')}${recordNote() && `<p class="said center">${sentences(recordNote())}</p>`}</div>` : ''}`,
    textOf(didOf(s)),
  );
  layable(page);
  page.on('open', () => openRecord(s.hash!));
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
      stamp(s.at), `${textOf(didOf(s))}${s.withFee ? ` (${w.withFee})` : ''}`, ...pair(s.paid), ...pair(s.got), cost ? exact(s.got!.amount - cost) : '',
      ...(typeof n?.fee === 'string' ? [n.fee, ''] : pair(n?.fee)), n?.seconds ?? '', s.hash ? recordOf(s.hash) : '',
    ];
  });
  const heads = ['', '', w.pay, '', t().paper.got, '', `${t().coin.result} (${CASH_SYMBOL})`, w.fee, '', w.tookIn, w.onRecord];
  return [heads, ...rows].map((row) => row.join('\t')).join('\n');
}

export function records(): void {
  const w = t().records;
  const top = (right = '') => `${topRow({ back: needsArrow(), right })}<h1>${w.head}</h1><p class="sub said">${sentences(state.practice ? w.pretend : botWatches() ? w.mineAndBot : w.mine)}</p>`;
  withLook(() => top(), ({ seen: { past }, bal }) => {
    const days = new Map<string, string[]>();
    past.map((s, i) => [s, i] as const).reverse().forEach(([s, i]) => {
      const day = dayOf(s.at);
      days.set(day, [...(days.get(day) ?? []), stepRow(s, i, timeOf(s.at))]);
    });
    const list = [...days].map(([day, rows]) => `<div class="day" style="--rows:${rows.length}"><h2 class="shelf">${day}</h2>${group(rows)}</div>`).join('');
    // Nothing read yet is not the same as nothing done yet.
    const none = bal.synced ? `<h2>${w.empty}</h2><p class="sub">${sentences(w.emptySub)}</p>${pill('add', t().created.addMoney)}` : `${wheel}<p class="sub">${sentences(t().home.syncing)}</p>`;
    const page = show(`${top(past.length ? `<button id="copyall" class="topword">${w.copyAll}</button>` : '')}<div id="list">${list || `<div class="empty">${none}</div>`}</div>`);
    page.on('copyall', () => copyText(asTable(past), w.copied));
    page.on('add', () => go(deposit));
    page.acts({ record: (at) => recordSheet(past, Number(at)) });
    return page;
  }, { noData: w.noData });
}
