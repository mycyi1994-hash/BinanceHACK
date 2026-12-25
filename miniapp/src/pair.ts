// The same trade twice, one page right behind the other: as the public record shows it, and as an
// ordinary bot would have left it. All that the two say is the same but who it was. So that is the
// one line of the page behind that looks out below, and there it says which page it is.
import { EXAMPLE_ADDRESS, shortAddress } from '../../src/core/format';
import { state, t } from './state';
import { buzz } from './telegram';
import { bar, kv, momentOf, open } from './ui';

/** The address that an ordinary bot would have left behind, for a deal with real or with pretend money. */
export const addressOf = (practice: boolean): string => (practice ? EXAMPLE_ADDRESS : state.wallet!.depositAccount.address);

type Row = [label: string, value: string];
interface Side {
  /** What stands at the top of the page, on the left and on the right. */
  head: [string, string];
  rows: Row[];
  who: string;
  /** What the page is called while it lies behind the other one. */
  name: string;
}

export const twice = (sides: [Side, Side]): string =>
  `<div class="twice draw" id="page" data-at="0">${sides
    .map(({ head: [left, right], rows, who, name }, i) => `<div class="paper${i ? ' naked' : ''}"><div class="same"${i ? ' aria-hidden="true"' : ''}><div class="cap"><span>${left}</span><span class="num">${right}</span></div>${rows.map(([k, v]) => kv(k, v)).join('')}</div>
      <button class="apart" data-at="${i}"${i ? '' : ' disabled'}><span><span>${t().paper.trader}</span><span>${name}</span></span>${who}</button></div>`)
    .join('')}</div>`;

/** A trade that was made. `rows`: what everybody can read of it. `sent`: also who has sent it, which with an ordinary bot is the wallet itself. */
export function bothWays({ practice, at, rows, sent }: { practice: boolean; at: number; rows: Row[]; sent?: boolean }): string {
  const [p, r] = [t().paper, t().receipt];
  const address = shortAddress(addressOf(practice));
  const when = momentOf(at);
  return twice([
    { head: [practice ? p.example : p.cap, when], rows: sent ? [...rows, [p.sentBy, 'AnomaPay']] : rows, who: bar(9), name: r.here },
    { head: [r.asOrdinary, when], rows: sent ? [...rows, [p.sentFrom, address]] : rows, who: open(address), name: r.ordinary },
  ]);
}

/** A press on the line that looks out draws its page from behind, and lays it on top. `#found`: what belongs to the page in front. */
export function layable(page: { root: Element; has(id: string): Element | null }): void {
  const strips = [...page.root.querySelectorAll<HTMLButtonElement>('.twice .apart')];
  for (const b of strips)
    b.addEventListener('click', () => {
      buzz('tap');
      const at = b.dataset.at!;
      page.has('page')!.classList.add('swapped');
      for (const id of ['page', 'found']) page.has(id)?.setAttribute('data-at', at);
      page.root.querySelectorAll('.twice .same').forEach((x, i) => x.setAttribute('aria-hidden', String(String(i) !== at)));
      // Whoever goes by keyboard goes on at the line that looks out now.
      const next = strips.find((x) => x !== b)!;
      next.disabled = false;
      next.focus({ preventScroll: true });
      b.disabled = true;
    });
}
