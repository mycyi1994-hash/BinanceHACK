// The closing screen of a money step: what you got, and right below it, the page of the public
// record that everybody else gets, once as it is and once as an ordinary bot would have left it.
import { CASH_SYMBOL } from '../../../src/core/config';
import { shortAddress } from '../../../src/core/format';
import type { Leg } from '../../../src/core/outside';
import type { Destination } from '../../../src/core/transfer';
import { type Screen, go, restart, show } from '../nav';
import { t } from '../state';
import { buzz, closeApp, openLink } from '../telegram';
import { bar, coin, icon, label, leg, paper, pill, segments, stamp } from '../ui';
import { EXAMPLE_ADDRESS, ownAddress } from './eye';
import { home } from './home';
import { recordUrl } from './records';
import { trade } from './trade';

interface Common {
  at: number;
  seconds: number;
  hash?: string;
  practice: boolean;
  fee?: string;
  fromChat?: boolean;
}
export type Receipt =
  | (Common & { kind: 'trade'; side: 'buy' | 'sell'; paid: Leg; got: Leg })
  | (Common & { kind: 'added'; amount: Leg })
  | (Common & { kind: 'sent'; amount: Leg; to: Destination });

const open = (text: string) => `<span class="open">${text}</span>`;

function headline(r: Receipt): string {
  const w = t().receipt;
  if (r.kind === 'added') return w.added(leg(r.amount.amount, r.amount.symbol).split(' ')[0]);
  if (r.kind === 'sent') return w.sent(leg(r.amount.amount, r.amount.symbol));
  const c = r.side === 'buy' ? r.got : r.paid;
  return (r.side === 'buy' ? w.bought : w.sold)(label(coin(c.symbol)), leg(c.amount, c.symbol).split(' ')[0]);
}

/** The public page. `ordinary`: how it would look with an ordinary bot. */
function publicPage(r: Receipt, ordinary: boolean): string {
  const p = t().paper;
  const right = stamp(r.at);
  const own = `${open(shortAddress(r.practice ? EXAMPLE_ADDRESS : ownAddress()))}${r.practice ? `<small class="ex">${t().eye.example}</small>` : ''}`;
  if (r.kind === 'trade') {
    return paper([[p.paid, leg(r.paid.amount, r.paid.symbol)], [p.got, leg(r.got.amount, r.got.symbol)], ...(ordinary ? [] : [[p.sentBy, 'AnomaPay'] as [string, string]]), [p.trader, ordinary ? own : bar(9)]], { right });
  }
  if (r.kind === 'added') return paper([[p.from, own], [p.to, 'AnomaPay'], [p.amount, leg(r.amount.amount, r.amount.symbol)]], { right });
  if (r.to.kind === 'wallet') return paper([[p.from, bar(8)], [p.to, open(shortAddress(r.to.address))], [p.amount, leg(r.amount.amount, r.amount.symbol)]], { right });
  return paper([[p.from, bar(8)], [p.to, bar(7)], [p.amount, bar(4.6)]], { right });
}

export const receipt = (r: Receipt): Screen => () => {
  const w = t().receipt;
  const facts = [
    r.kind === 'trade' ? leg((r.side === 'buy' ? r.paid : r.got).amount, CASH_SYMBOL) : '',
    r.fee ? w.fee(r.fee) : '',
    r.practice ? t().practice : w.took(r.seconds),
  ].filter(Boolean);
  const said = (ordinary: boolean) =>
    r.practice && r.kind === 'trade' && !ordinary ? w.practice : r.kind === 'added' ? w.addedNote : r.kind === 'sent' ? (r.to.kind === 'wallet' ? w.openNoteSent : w.hiddenSent) : ordinary ? w.ordinaryNote : w.hereNote;
  const last = r.fromChat
    ? pill('done', w.toChat)
    : r.kind === 'added'
      ? pill('buy', w.buyFirst) + pill('done', t().done, 'bare')
      : pill('done', t().done);
  const page = show(`<div style="height:34px"></div><span class="stampmark">${icon('check', 28, 3)}</span>
    <h1 style="margin-top:18px">${headline(r)}</h1><p class="sub num">${facts.join(' · ')}</p>
    <h2 class="part">${w.everyone}</h2>
    ${r.kind === 'trade' ? segments('compare', [w.here, w.ordinary], 0, 'wide') : ''}
    <div id="page" class="draw" style="margin:14px 0 12px">${publicPage(r, false)}</div>
    <p id="said" class="said">${said(false)}</p>
    ${r.hash && !r.practice ? `<button id="open" class="link" style="margin-top:10px">${w.open} ${icon('out', 15)}</button><p class="said">${w.openNote}</p>` : ''}
    <div class="foot">${last}</div>`);
  page.root.querySelectorAll<HTMLElement>('#compare button').forEach((b) =>
    b.addEventListener('click', () => {
      const ordinary = b.dataset.at === '1';
      buzz('tap');
      page.el('compare').dataset.at = b.dataset.at;
      page.root.querySelectorAll('#compare button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      page.el('page').innerHTML = publicPage(r, ordinary);
      page.el('said').innerHTML = said(ordinary);
    }),
  );
  page.on('open', () => openLink(recordUrl(r.hash!)));
  page.on('done', () => (r.fromChat ? closeApp() : restart(home)));
  page.on('buy', () => {
    restart(home);
    go(trade('buy'));
  });
};
