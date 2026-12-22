// Everything that happened in the account, by date. Only this phone can make the list: it is
// worked out from the account's own keys, see src/core/history.ts.
import { CASH_SYMBOL } from '../../../src/core/config';
import { type Step as Past, sideOf } from '../../../src/core/trail';
import { copyText, needsArrow, repeat, sheet, show } from '../nav';
import { noteOf } from '../notes';
import { lastLook, look } from '../session';
import { state, t } from '../state';
import { openLink } from '../telegram';
import { coin, disc, esc, icon, kv, label, leg, pill, plain, stamp, topRow, wait, when } from '../ui';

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

/** One step in full, with what of it is in the open. */
export function recordSheet(s: Past): void {
  const w = t().records;
  const n = noteOf(s.hash);
  const rows = [
    s.paid && kv(w.pay, `${leg(s.paid.amount, s.paid.symbol)}${s.kind === 'trade' && !state.practice ? ` <small class="sub">${w.withFee}</small>` : ''}`),
    s.got && kv(t().paper.got, leg(s.got.amount, s.got.symbol)),
    n?.fee && kv(w.fee, esc(n.fee)),
    n?.seconds && kv(w.took, w.seconds(n.seconds)),
    n?.to && kv(t().paper.to, `<span class="num">${esc(n.to)}</span>`),
  ];
  const open = s.kind === 'trade' ? t().receipt.hereNote : n?.kind === 'hidden' ? t().receipt.hiddenSent : s.kind === 'in' ? (n?.kind === 'deposit' ? t().receipt.addedNote : w.kindIn) : n?.kind === 'open' ? t().receipt.openNoteSent : w.kindOut;
  const page = sheet(
    `<h2>${titleOf(s)}</h2><p class="sub num">${stamp(s.at)}</p>
     <div class="rows" style="margin:12px 0">${rows.filter(Boolean).join('')}</div>
     <p class="said">${state.practice ? t().receipt.practice : open}</p>
     ${s.hash && !state.practice ? `<div class="foot">${pill('open', t().receipt.open, 'soft')}<p class="said center">${t().receipt.openNote}</p></div>` : ''}`,
    plain(titleOf(s)),
  );
  page.on('open', () => openLink(recordUrl(s.hash!)));
}

/** The whole list as text, for a spreadsheet: one line each, separated by tabs. */
export function asText(past: Past[]): string {
  const w = t().records;
  const rows = past.map((s) => {
    const n = noteOf(s.hash);
    return [stamp(s.at), titleOf(s), s.paid ? leg(s.paid.amount, s.paid.symbol) : '', s.got ? leg(s.got.amount, s.got.symbol) : '', n?.fee ?? '', n?.seconds ?? '', s.hash ?? ''].map((x) => plain(String(x))).join('\t');
  });
  return [['', '', w.pay, t().paper.got, w.fee, w.took, 'BNB Chain'].join('\t'), ...rows].join('\n');
}

export function records(): void {
  const w = t().records;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub small">${w.mine}</p><div id="list"></div><div class="foot" id="foot"></div>`);
  let past: Past[] = lastLook()?.bal.past ?? [];
  let drawn = '';
  const draw = (known: boolean) => {
    const days = new Map<string, string[]>();
    past.map((s, i) => [s, i] as const).reverse().forEach(([s, i]) => {
      const day = when(s.at, false);
      days.set(day, [...(days.get(day) ?? []), stepRow(s, i, false)]);
    });
    const html = days.size ? [...days].map(([day, rows]) => `<h2 class="shelf">${day}</h2>${rows.join('')}`).join('') : known ? `<p class="sub" style="padding:40px 0;text-align:center">${w.empty}</p>` : `<p style="padding:30px 0">${wait(16)}</p>`;
    if (html === drawn) return;
    page.el('list').innerHTML = drawn = html;
    page.el('foot').innerHTML = days.size ? pill('copyall', w.copyAll, 'soft') : '';
    page.on('copyall', () => void copyText(asText(past)));
  };
  page.acts({ record: (at) => recordSheet(past[Number(at)]) });
  draw(!!lastLook());
  repeat(page, async () => {
    past = (await look(5000)).bal.past;
    draw(true);
    return 20_000;
  });
}
