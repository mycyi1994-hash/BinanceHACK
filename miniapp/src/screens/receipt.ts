// The closing screen of a money step: what you got, and right below it, the page of the public
// record that everybody else gets, once as it is and once as an ordinary bot would have left it.
// What was said before the yes about how well it is hidden stands there again.
import { shortAddress } from '../../../src/core/format';
import { recordOf } from '../../../src/core/places';
import { SHARED } from '../../../src/core/shared-words';
import { now } from '../clock';
import { feeOf, givenOf } from '../closing';
import type { Job, What } from '../job';
import { type Screen, restart, show, toast } from '../nav';
import { bothWays, layable, onePage, seenOf } from '../pair';
import { askToBeTold, botWatches } from '../session';
import { state, t } from '../state';
import { buzz, inTelegram, openLink } from '../telegram';
import { coin, disc, dotted, figure, group, icon, leg, outcomeOf, pill, topRow } from '../ui';
import { home, startWith } from './home';
import { toChat } from './message';

function headline({ what: w }: Job): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.added(figure(w.amount.amount, w.amount.symbol));
  if (w.kind === 'send') return r.sent(leg(w.sent.amount, w.sent.symbol));
  return (w.kind === 'buy' ? r.bought : r.sold)(leg(w.got.amount, w.got.symbol));
}

/**
 * The page that everybody gets of it. Where it hides one line, there is a second one: as an ordinary bot would have left it.
 * Without `at` it is still being made.
 */
export function publicPage({ what: w, practice }: Job, at?: number): string {
  const seen = seenOf(w);
  if (seen) return bothWays({ ...seen, practice, at });
  if (w.kind === 'add') return onePage(practice, at, { put: leg(w.amount.amount, w.amount.symbol) });
  const { to, sent } = w as Extract<What, { kind: 'send' }>;
  return onePage(practice, at, { to: shortAddress(to.kind === 'wallet' ? to.address : to.payAddress), sent: leg(sent.amount, sent.symbol) });
}

/** What has to be said about that page. Two pages say it themselves. */
function textUnder({ what: w, practice }: Job): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.addedNote;
  return [seenOf(w) ? '' : r.hiddenSent, practice ? r.practice : ''].filter(Boolean).join(' ');
}

/** What was said of it before the yes, and the way to where all of it stands. The other page has an answer of its own. */
function verdict({ found, practice }: Job): string {
  if (!found) return '';
  const say = SHARED[state.lang].eye;
  const { level } = found, answer = say.level[level];
  const said = [practice ? say.supposed(answer, found.since) : answer, say.provided(found)].filter(Boolean).join(' ');
  return `<button class="row" data-do="others"><span><b>${t().eye.could}</b><span id="found" class="faces"><small class="found" data-level="${level}">${said}</small><small class="found" data-level="easy">${t().receipt.ordinaryNote}</small></span></span>${icon('chev', 18)}</button>`;
}

export const receipt = (j: Job): Screen => () => {
  const r = t().receipt;
  const { what: w, practice, end } = j;
  const { at, seconds, hash } = end?.ok ? end : { at: now(), seconds: undefined, hash: undefined };
  const isTrade = 'paid' in w;
  const [fee, under] = [feeOf(j), textUnder(j)];
  const facts = [isTrade ? leg(w.paid.amount, w.paid.symbol) : '', w.kind === 'add' ? r.free : fee ? r.fee(fee) : '', practice ? r.practiced : seconds ? r.took(seconds) : ''];
  // Right after a deposit a trade is easy to link to it. So the next step is to wait, and the bot knows for how long.
  const canTell = inTelegram && botWatches() && !state.me?.waiting;
  const wait = canTell ? [pill('tellme', SHARED[state.lang].b.waitCrowd), pill('done', t().done, 'bare')] : [pill('done', t().done), pill('when', r.when, 'bare')];
  const last = j.order ? pill('chat', toChat().text) : w.kind === 'add' ? [`<p class="said">${r.addedWait}</p>`, ...wait].join('') : pill('done', t().done);
  const about = isTrade ? w.got : givenOf(w);
  const rows = [verdict(j), hash && !practice ? `<button id="open" class="row"><span><b>${r.open}</b><small>${r.openNote}</small></span>${icon('out', 18)}</button>` : ''].filter(Boolean);
  // It grows out of the screen that has waited for it: only what is new comes in.
  const grown = document.querySelector('.making') ? 'grown' : '';
  const page = show(`${topRow()}<div class="gotten"><span class="with">${disc(coin(about.symbol), 'l')}<span class="tick">${icon('check', 20, 3.6)}</span></span>
      <h1>${headline(j)}</h1><p class="sub num">${dotted(...facts)}</p>${isTrade && j.cost ? `<p class="brought num">${t().coin.result} <b>${outcomeOf(w.got.amount, j.cost)}</b></p>` : ''}</div>
    <h2 class="part">${t().paper.seen}</h2>
    ${publicPage(j, at)}${under && `<p id="said" class="said below">${under}</p>`}
    ${rows.length ? group(rows, 'below') : ''}
    <div class="foot stick${w.kind === 'add' ? '' : ' whole'}">${last}</div>`, grown);
  layable(page);
  page.on('open', () => openLink(recordOf(hash!)));
  page.on('chat', () => toChat().go());
  page.on('done', () => restart(home));
  page.on('tellme', async () => {
    await askToBeTold();
    if (!page.live) return;
    buzz('success');
    restart(home);
    toast(t().review.willTell);
  });
  const toOthers = () => {
    startWith('others');
    restart(home);
  };
  page.on('when', toOthers);
  page.acts({ others: toOthers });
};
