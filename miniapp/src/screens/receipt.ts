// The closing screen of a money step: what you got, and right below it, the page of the public
// record that everybody else gets, once as it is and once as an ordinary bot would have left it.
// What was said before the yes about how well it is hidden stands there again.
import { shortAddress } from '../../../src/core/format';
import { SHARED } from '../../../src/core/shared-words';
import { now } from '../clock';
import { feeOf, givenOf } from '../closing';
import type { Job } from '../job';
import { type Screen, restart, show, toast } from '../nav';
import { askToBeTold, botWatches } from '../session';
import { state, t } from '../state';
import { buzz, inTelegram, openLink } from '../telegram';
import { bar, coin, disc, dotted, figure, group, icon, leg, momentOf, open, outcomeOf, paper, pill, segments, topRow } from '../ui';
import { addressOf } from './eye';
import { home, startWithOthers } from './home';
import { toChat } from './message';
import { recordUrl } from './records';

function headline({ what: w }: Job): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.added(figure(w.amount.amount, w.amount.symbol));
  if (w.kind === 'send') return r.sent(leg(w.sent.amount, w.sent.symbol));
  return (w.kind === 'buy' ? r.bought : r.sold)(leg(w.got.amount, w.got.symbol));
}

/** The public page. `ordinary`: how it would look with an ordinary bot. */
function publicPage(j: Job, at: number, ordinary: boolean): string {
  const { what: w, practice } = j;
  const p = t().paper;
  // Practice leaves no record, so both pages are only what one would look like.
  const o = { left: practice ? p.example : p.cap, right: momentOf(at), naked: ordinary };
  const mine = open(shortAddress(addressOf(practice)));
  if (w.kind === 'add') return paper([[p.from, mine], [p.to, 'AnomaPay'], [p.amount, leg(w.amount.amount, w.amount.symbol)]], o);
  if (w.kind === 'send') {
    const amount = leg(w.sent.amount, w.sent.symbol);
    return paper(w.to.kind === 'wallet' ? [[p.from, bar(8)], [p.to, open(shortAddress(w.to.address))], [p.amount, amount]] : [[p.from, bar(8)], [p.to, bar(7)], [p.amount, bar(4.6)]], o);
  }
  // An ordinary bot trades from the wallet itself, so its address stands there twice.
  return paper([[p.paid, leg(w.paid.amount, w.paid.symbol)], [p.got, leg(w.got.amount, w.got.symbol)], [p.sentBy, ordinary ? mine : 'AnomaPay'], [p.trader, ordinary ? mine : bar(9)]], o);
}

function textUnder({ what: w, practice }: Job, ordinary: boolean): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.addedNote;
  const says = w.kind === 'send' ? (w.to.kind === 'wallet' ? r.openNoteSent : r.hiddenSent) : ordinary ? r.ordinaryNote : r.hereNote;
  return practice ? `${says} ${r.practice}` : says;
}

/** What was said of it before the yes, and the way to where all of it stands. */
function verdict({ found, practice }: Job): string {
  if (!found) return '';
  const say = SHARED[state.lang].eye;
  const { level } = found, answer = say.level[level];
  const said = [practice ? `${say.unreal(found.since)} ${answer[0].toLowerCase()}${answer.slice(1)}` : answer, say.provided(found)].filter(Boolean).join(' ');
  return `<button class="row" data-do="others"><span><b>${t().eye.could}</b><small class="found" data-level="${level}">${said}</small></span>${icon('chev', 18)}</button>`;
}

export const receipt = (j: Job): Screen => () => {
  const r = t().receipt;
  const { what: w, practice, end } = j;
  const { at, seconds, hash } = end?.ok ? end : { at: now(), seconds: undefined, hash: undefined };
  const isTrade = 'paid' in w;
  const fee = feeOf(j);
  const facts = [isTrade ? leg(w.paid.amount, w.paid.symbol) : '', w.kind === 'add' ? r.free : fee ? r.fee(fee) : '', practice ? r.practiced : seconds ? r.took(seconds) : ''];
  // Right after a deposit a trade is easy to link to it. So the next step is to wait, and the bot knows for how long.
  const canTell = inTelegram && botWatches() && !state.me?.waiting;
  const wait = canTell ? [pill('tellme', SHARED[state.lang].b.waitCrowd), pill('done', t().done, 'bare')] : [pill('done', t().done), pill('when', r.when, 'bare')];
  const last = j.order ? pill('chat', toChat().text) : w.kind === 'add' ? [`<p class="said">${r.addedWait}</p>`, ...wait].join('') : pill('done', t().done);
  const about = isTrade ? w.got : givenOf(w);
  const both = isTrade ? [false, true] : [false];
  const rows = [verdict(j), hash && !practice ? `<button id="open" class="row"><span><b>${r.open}</b><small>${r.openNote}</small></span>${icon('out', 18)}</button>` : ''].filter(Boolean);
  const page = show(`${topRow()}<div class="gotten"><span class="with">${disc(coin(about.symbol), 'l')}<span class="tick">${icon('check', 20, 3.6)}</span></span>
      <h1>${headline(j)}</h1><p class="sub num">${dotted(...facts)}</p>${isTrade && j.cost ? `<p class="brought num">${t().coin.result} <b>${outcomeOf(w.got.amount, j.cost)}</b></p>` : ''}</div>
    <h2 class="part">${t().paper.seen}</h2>
    ${isTrade ? segments('compare', t().paper.seen, [r.here, r.ordinary], 0, 'wide seen') : ''}
    <div id="page" class="faces draw">${both.map((ordinary) => publicPage(j, at, ordinary)).join('')}</div>
    <p id="said" class="said below faces" aria-live="polite">${both.map((ordinary) => `<span>${textUnder(j, ordinary)}</span>`).join('')}</p>
    ${rows.length ? group(rows, 'below') : ''}
    <div class="foot stick${w.kind === 'add' ? '' : ' whole'}">${last}</div>`);
  page.root.querySelectorAll<HTMLElement>('#compare button').forEach((b, _, all) =>
    b.addEventListener('click', () => {
      buzz('tap');
      for (const id of ['compare', 'page', 'said']) page.el(id).dataset.at = b.dataset.at;
      all.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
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
  const toOthers = () => {
    startWithOthers();
    restart(home);
  };
  page.on('when', toOthers);
  page.acts({ others: toOthers });
};
