// The closing screen of a money step: what you got, and right below it, the page of the public
// record that everybody else gets, once as it is and once as an ordinary bot would have left it.
import { WORDS } from '../../../src/bot/texts';
import { shortAddress } from '../../../src/core/format';
import { now } from '../clock';
import { feeOf, givenOf } from '../closing';
import type { Job } from '../job';
import { type Screen, go, restart, show, toast } from '../nav';
import { askToBeTold, botWatches } from '../session';
import { state, t } from '../state';
import { buzz, inTelegram, openLink } from '../telegram';
import { bar, coin, disc, figure, icon, label, leg, momentOf, open, paper, pill, segments, topRow } from '../ui';
import { addressOf } from './eye';
import { home } from './home';
import { toChat } from './message';
import { recordUrl } from './records';
import { trade } from './trade';

function headline({ what: w }: Job): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.added(figure(w.amount.amount, w.amount.symbol));
  if (w.kind === 'send') return r.sent(leg(w.sent.amount, w.sent.symbol));
  const c = w.kind === 'buy' ? w.got : w.paid;
  return (w.kind === 'buy' ? r.bought : r.sold)(label(coin(c.symbol)), figure(c.amount, c.symbol));
}

/** The public page. `ordinary`: how it would look with an ordinary bot. */
function publicPage(j: Job, at: number, ordinary: boolean): string {
  const { what: w, practice } = j;
  const p = t().paper;
  const o = { right: momentOf(at), naked: ordinary };
  const own = () => `${open(shortAddress(addressOf(practice)))}${practice ? `<small class="ex">${t().eye.example}</small>` : ''}`;
  if (w.kind === 'add') return paper([[p.from, own()], [p.to, 'AnomaPay'], [p.amount, leg(w.amount.amount, w.amount.symbol)]], o);
  if (w.kind === 'send') {
    const amount = leg(w.sent.amount, w.sent.symbol);
    return paper(w.to.kind === 'wallet' ? [[p.from, bar(8)], [p.to, open(shortAddress(w.to.address))], [p.amount, amount]] : [[p.from, bar(8)], [p.to, bar(7)], [p.amount, bar(4.6)]], o);
  }
  const rows: Array<[string, string]> = [[p.paid, leg(w.paid.amount, w.paid.symbol)], [p.got, leg(w.got.amount, w.got.symbol)]];
  return paper([...rows, ...(ordinary ? [] : [[p.sentBy, 'AnomaPay'] as [string, string]]), [p.trader, ordinary ? own() : bar(9)]], o);
}

function textUnder({ what: w, practice }: Job, ordinary: boolean): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.addedNote;
  const says = w.kind === 'send' ? (w.to.kind === 'wallet' ? r.openNoteSent : r.hiddenSent) : ordinary ? r.ordinaryNote : r.hereNote;
  return practice ? `${says} ${r.practice}` : says;
}

export const receipt = (j: Job): Screen => () => {
  const r = t().receipt;
  const { what: w, practice, end } = j;
  const { at, seconds, hash } = end?.ok ? end : { at: now(), seconds: undefined, hash: undefined };
  const isTrade = 'paid' in w;
  const cash = isTrade ? (w.kind === 'buy' ? w.paid : w.got) : undefined;
  const fee = feeOf(j);
  const facts = [cash ? leg(cash.amount, cash.symbol) : '', fee ? r.fee(fee) : '', practice ? t().review.kinds.practice : seconds ? r.took(seconds) : ''].filter(Boolean);
  // Right after a deposit a trade is easy to connect with it. So the next step is to wait, and the bot knows for how long.
  const canTell = inTelegram && botWatches() && !state.me?.waiting;
  const last =
    j.order ? pill('chat', toChat().text)
    : w.kind !== 'add' ? pill('done', t().done)
    : canTell ? pill('tellme', WORDS[state.lang].b.waitCrowd) + pill('done', t().done, 'bare')
    : pill('done', t().done) + pill('buy', r.buyFirst, 'bare');
  const about = w.kind === 'buy' ? w.got : givenOf(w);
  const page = show(`${topRow()}<div class="gotten"><span class="with">${disc(coin(about.symbol), 'l')}<span class="tick">${icon('check', 20, 3.6)}</span></span>
      <h1>${headline(j)}</h1><p class="sub num">${facts.join(' · ')}</p></div>
    <h2 class="part">${r.everyone}</h2>
    ${isTrade ? segments('compare', [r.here, r.ordinary], 0, 'wide seen') : ''}
    <div id="page" class="draw">${publicPage(j, at, false)}</div>
    <p id="said" class="said below" aria-live="polite">${textUnder(j, false)}</p>
    ${hash && !practice ? `<div class="group below"><button id="open" class="row"><span><b>${r.open}</b><small>${r.openNote}</small></span>${icon('out', 18)}</button></div>` : ''}
    <div class="foot">${last}</div>`);
  page.root.querySelectorAll<HTMLElement>('#compare button').forEach((b, _, all) =>
    b.addEventListener('click', () => {
      const ordinary = b.dataset.at === '1';
      buzz('tap');
      page.el('compare').dataset.at = b.dataset.at;
      all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      page.el('page').innerHTML = publicPage(j, at, ordinary);
      page.el('said').innerHTML = textUnder(j, ordinary);
    }),
  );
  page.on('open', () => openLink(recordUrl(hash!)));
  page.on('chat', () => toChat().go());
  page.on('done', () => restart(home));
  page.on('tellme', async () => {
    await askToBeTold();
    buzz('success');
    restart(home);
    toast(t().review.willTell);
  });
  page.on('buy', () => {
    restart(home);
    go(trade('buy'));
  });
};
