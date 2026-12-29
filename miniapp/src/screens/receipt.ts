// The closing screen of a money step: what you got, and right below it, the page of the public
// record that everybody else gets, once as it is and once as an ordinary bot would have left it.
// What was said before the yes about how well it is hidden stands there again.
import type { Mark } from '../../../src/core/crowd';
import { shortAddress } from '../../../src/core/format';
import { SHARED, saidOf } from '../../../src/core/shared-words';
import type { Step } from '../../../src/core/trail';
import { whenCounted } from '../balance-now';
import { now } from '../clock';
import type { Job, What } from '../job';
import { askToBeTold, botWatches } from '../link';
import { type Screen, sheet, show, toast } from '../nav';
import { bothWays, cameFrom, layable, onePage, seenOf } from '../pair';
import { openRecord, recordNote } from '../public-record';
import { state, t } from '../state';
import { feeOf, givenOf, sentLeg } from '../step-words';
import { buzz, withBot } from '../telegram';
import { coin, disc, dotted, figure, group, icon, keepLine, leg, outcomeOf, pill, topRow } from '../ui';
import { willTell } from './answers';
import { explainAfter, standingAfter } from './eye';
import { toChat } from './message';
import { card, goHome } from './ways';

/** What a sale brings over what its coins had cost. While it is on its way that is what it is meant to bring, and it stands at the same place. */
export const brought = ({ what: w, cost }: Job): string => (w.kind === 'sell' && cost ? `<p class="brought num">${t().coin.result} <b>${outcomeOf(w.got.amount, cost)}</b></p>` : '');

function headline({ what: w }: Job): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.added(figure(w.amount.amount, w.amount.symbol));
  if (w.kind === 'send') return r.sent(sentLeg(w));
  return (w.kind === 'buy' ? r.bought : r.sold)(leg(w.got.amount, w.got.symbol));
}

/**
 * The page that everybody gets of it. Where it hides one line, there is a second one: as an ordinary bot would have left it.
 * Without `at` it is still being made.
 */
export function publicPage({ what: w, practice }: Job, at?: number): string {
  const seen = seenOf(w);
  if (seen) return bothWays({ ...seen, practice, at });
  if (w.kind === 'add') return onePage(practice, at, { put: leg(w.amount.amount, w.amount.symbol), from: cameFrom(practice, w.from) });
  const { to, sent } = w as Extract<What, { kind: 'send' }>;
  return onePage(practice, at, { to: shortAddress(to.kind === 'wallet' ? to.address : to.payAddress), sent: leg(sent.amount, sent.symbol) });
}

/** What has to be said about that page. Two pages say it themselves. */
function textUnder({ what: w, practice }: Job): string {
  const r = t().receipt;
  if (w.kind === 'add') return r.addedNote;
  return [seenOf(w) ? '' : r.hiddenSent, practice ? r.practice : ''].filter(Boolean).join(' ');
}

/** What was said of it before the yes, and all of it at a press. The other page has an answer of its own. */
function verdict({ found, practice }: Job): string {
  if (!found) return '';
  const say = SHARED[state.lang].eye;
  const { level } = found, answer = say.level[saidOf(found)];
  const said = [practice ? say.supposed(answer, found) : answer, say.provided(found)].filter(Boolean).join(' ');
  return `<button class="row" data-do="why"><span><b>${t().eye.could}</b><span id="found" class="faces"><small class="found" data-level="${level}">${said}</small><small class="found" data-level="easy">${t().receipt.ordinaryNote}</small></span></span>${icon('chev', 18)}</button>`;
}

export const receipt = (j: Job): Screen => () => {
  const r = t().receipt;
  const { what: w, practice, end } = j;
  const { at, seconds, hash } = end?.ok ? end : { at: now(), seconds: undefined, hash: undefined };
  const isTrade = 'paid' in w;
  const [fee, under] = [feeOf(j), textUnder(j)];
  const facts = [isTrade ? leg(w.paid.amount, w.paid.symbol) : '', w.kind === 'add' || j.fee === 0 ? r.free : fee ? r.fee(fee) : '', practice ? r.practiced : seconds ? r.took(seconds) : ''];
  // Right after a deposit a trade is easy to link to it. When it will be better is the one question now, and the bot can say when it is.
  const canTell = withBot && botWatches() && !state.me?.waiting;
  const adds = w.kind === 'add';
  const came: Step = { kind: 'in', at, got: givenOf(w), hash };
  const last = j.order ? pill('chat', toChat().text) : adds && canTell ? pill('tellme', SHARED[state.lang].b.waitCrowd) + pill('done', t().done, 'bare') : pill('done', t().done);
  const about = isTrade ? w.got : givenOf(w);
  const note = recordNote();
  // Where a deposit stands in public is shown above. Its record can be opened from the history.
  const rows = [verdict(j), hash && !practice && !adds ? `<button id="open" class="row"><span><b>${r.open}</b>${note && `<small>${note}</small>`}</span>${icon('out', 18)}</button>` : ''].filter(Boolean);
  // It grows out of the screen that has waited for it: only what is new comes in.
  const grown = document.querySelector('.making') ? 'grown' : '';
  const page = show(`${topRow()}<div class="gotten"><span class="with">${disc(coin(about.symbol), 'l')}<span class="tick">${icon('check', 20, true)}</span></span>
      <h1>${headline(j)}</h1><p class="sub num">${dotted(...facts)}</p>${brought(j)}</div>
    <h2 class="part">${t().paper.seen}</h2>
    ${publicPage(j, at)}${under && `<p id="said" class="said below">${under}</p>`}
    ${rows.length ? group(rows, 'below') : ''}${adds ? `<div class="stack" id="stood">${standingAfter(came)}</div>` : ''}
    <div class="foot stick${w.kind === 'add' ? '' : ' whole'}">${last}</div>`, grown);
  layable(page);
  keepLine(page.root.querySelector('.gotten .sub')!);
  page.on('open', () => openRecord(hash!));
  page.on('chat', () => toChat().go());
  page.on('done', () => goHome());
  page.on('tellme', async () => {
    await askToBeTold();
    if (!page.live) return;
    buzz('success');
    goHome();
    toast(willTell());
  });
  /** How many others there are, if that is known without asking anybody for it. */
  let marks: Mark[] | undefined;
  if (adds && !practice)
    whenCounted(state.wallet!, page, (all) => {
      marks = all;
      page.fill('stood', standingAfter(came, marks));
    });
  page.acts({
    stand: () => explainAfter(came, marks),
    why: () => {
      // The page of an ordinary bot lies in front: then that is what is asked about.
      if (page.has('found')?.dataset.at === '1') return void sheet(`<h2>${t().eye.could}</h2><p class="level" data-level="easy">${r.ordinaryNote}</p><p>${t().eye.whyOpen}</p>`, t().eye.could);
      if (j.explain) return j.explain();
      // The app was closed in between. The other side of the first screen works it out anew.
      card.turned = true;
      goHome();
    },
  });
};
