// The other side of the card on the home screen: the account as everybody else sees it, what an
// ordinary bot would have shown them instead, and an honest word on what can still be guessed.
import { WORDS } from '../../../src/bot/texts';
import { CASH_SYMBOL } from '../../../src/core/config';
import { type Mark, crowdOf } from '../../../src/core/crowd';
import { dollars, shortAddress } from '../../../src/core/format';
import { fetchRecord } from '../../../src/core/outside';
import { type Step, assess, lastTrade } from '../../../src/core/trail';
import { ask } from '../bot';
import { log } from '../log';
import { noteOf } from '../notes';
import { type Look, botWatches, sourcesOf } from '../session';
import { state, t } from '../state';
import { inTelegram } from '../telegram';
import { raw } from '../trouble';
import { bar, blank, coin, dayOf, esc, flat, group, icon, label, leg, open, paper, pill, remark, timeOf, wait } from '../ui';

/** Stands where somebody's own address would be while practising. */
export const EXAMPLE_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';
/** The address that an ordinary bot would have left behind, for a deal with real or with pretend money. */
export const addressOf = (practice: boolean) => (practice ? EXAMPLE_ADDRESS : state.wallet!.depositAccount.address);

/** What is found out while the view is open. */
export interface Findings {
  /** How many hidden records there were at certain moments. Missing while they are counted, `null` when nobody could say. */
  marks?: Mark[] | null;
  /** Whether the own deposit address stands in the public record of a trade, and of which one that was asked. */
  search?: { hash: string; is: 'asking' | 'found' | 'clean' | 'failed' };
  /** Everything a stranger can find is listed, not only the newest. */
  all?: boolean;
}

/** The back of the card on the home screen: the same account, and nothing of it to read. */
export function hiddenCard(): string {
  const w = t().eye;
  return paper([[w.address, bar(9)], [w.balance, bar(4.6)], [w.coins, bar(6.8)], [w.trades, bar(3.4)]], { left: w.card, right: icon('lock', 18) });
}

/** The same four lines the way an ordinary bot would leave them, for whoever cares to look. */
function nakedCard(l: Look): string {
  const w = t().eye;
  const coins = l.picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL).map((h) => label(coin(h.symbol, h.token)));
  const trades = l.bal.past.filter((s) => s.kind === 'trade').length;
  return paper(
    [
      [w.address, `${open(shortAddress(addressOf(!!state.practice)))}${state.practice ? `<small class="ex">${w.example}</small>` : ''}`],
      [w.balance, open(dollars(l.picture.total))],
      [w.coins, open(coins.length > 3 ? `${coins.slice(0, 3).join(', ')} +${coins.length - 3}` : coins.join(', ') || w.noCoins)],
      [w.trades, open(w.tradesCount(trades))],
    ],
    { left: w.ordinary, naked: true },
  );
}

/** One line of what is in the open: what happened, and who can be read from it. */
function trace(s: Step): string {
  const w = t().eye;
  const n = noteOf(s.hash);
  const [what, who] =
    s.kind === 'trade'
      ? [`${s.paid ? leg(n?.paid ?? s.paid.amount, s.paid.symbol) : '?'} → ${s.got ? leg(s.got.amount, s.got.symbol) : '?'}`, `${t().paper.trader} ${bar(5)}`]
      : s.kind === 'in'
        ? [w.in(s.got ? leg(s.got.amount, s.got.symbol) : ''), state.practice || n?.kind === 'deposit' ? `${t().paper.from} ${open(shortAddress(addressOf(!!state.practice)))}` : w.maybe]
        : [w.out(s.paid ? leg(s.paid.amount, s.paid.symbol) : ''), n?.to ? `${t().paper.to} ${open(esc(shortAddress(n.to)))}` : state.practice ? '' : w.maybe];
  // A trade leaves a coin without a face: that there was one is in the open, whose it was is not.
  return `<div class="coin">${s.kind === 'trade' ? blank() : flat(s.kind === 'in' ? 'down' : 'out')}<span><b class="num">${what}</b><span class="sub parts"><span class="num">${dayOf(s.at)} ${timeOf(s.at)}</span><span>${who}</span></span></span></div>`;
}

/** So many are shown at first. */
const NEWEST = 3;

/** What really is in the open, newest first: deposits, trades without a name, payments to ordinary addresses. */
function traces(l: Look, all?: boolean): string {
  const w = t().eye;
  // A payment inside AnomaPay leaves nothing that names an amount or a person.
  const found = l.bal.past.filter((s) => !(s.kind === 'out' && (s.open === false || noteOf(s.hash)?.kind === 'hidden'))).reverse();
  const more = all ? 0 : found.length - NEWEST;
  const rows = found.slice(0, all ? undefined : NEWEST).map(trace);
  if (more > 0) rows.push(`<button class="row more" data-do="traces"><b>${w.moreRows(more)}</b>${icon('dn', 18)}</button>`);
  return `<h2 class="part">${w.find}</h2>
    ${state.practice && found.length ? `<p class="said">${w.findPractice}</p>` : ''}
    ${rows.length ? group(rows) : `<p class="card said">${w.findNothing}</p>`}`;
}

function guess(l: Look, { marks }: Findings): string {
  const w = t().eye;
  if (marks === undefined) return `<h2 class="part">${wait(13)}</h2><div class="card">${wait(16)}</div>`;
  // Without the count, time and amount still tell something.
  const verdict = assess(l.bal.past, Date.now(), { marks: marks ?? undefined, practice: !!state.practice });
  if (!verdict) return '';
  const { about, hiding } = verdict;
  return `<h2 class="part">${about === 'trade' ? w.askTrade : w.askNow}</h2>
    <div class="card"><p class="level" data-level="${hiding.level}">${w.levels[hiding.level]}</p>
      <div class="meter" data-level="${hiding.level}" aria-hidden="true"><i></i><i></i><i></i></div>
      <p>${WORDS[state.lang].eye.why(hiding, about)}</p>
      ${hiding.level === 'hard' ? '' : `<h3 class="tipshead">${w.tipsHead}</h3><ul class="ticks">${w.tips.map((x) => `<li>${icon('check', 18, 2.6)}${x}</li>`).join('')}</ul>`}</div>
    <p class="said below">${w.rule}</p>`;
}

/** Whether the bot can read the record of the last trade for this person, so that no node hears from this phone. */
const botLooks = () => inTelegram && botWatches();

function lookup(l: Look, f: Findings): string {
  const w = t().eye;
  const hash = lastTrade(l.bal.past)?.hash;
  if (state.practice || !hash) return '';
  // What was found out about another trade says nothing about this one.
  const is = f.search?.hash === hash ? f.search.is : undefined;
  if (is === 'clean' || is === 'found') return `<div class="notices">${remark('search', is === 'clean' ? w.checkNo : w.checkYes, is === 'found' ? 'bad' : undefined)}</div>`;
  return `<h2 class="part">${w.check}</h2><div class="card"><p class="said">${is === 'failed' ? w.checkFail : botLooks() ? w.checkNoteBot : w.checkNote}</p>${pill('lookup', w.checkDo, 'soft', is === 'asking')}</div>`;
}

/** The ones that are no strangers: what the services behind this app get to see. */
function helpers(): string {
  const w = t().eye;
  const list = [...(inTelegram && (state.practice || botWatches()) ? [w.helpers.bot] : []), ...(inTelegram ? [w.helpers.telegram] : []), w.helpers.anomaPay, w.helpers.nodes];
  return `<h2 class="part">${w.more}</h2>${group(list.map(([who, what]) => `<div class="row"><span><b>${who}</b><small>${what}</small></span></div>`))}`;
}

const count = (n: number) => n.toLocaleString('en-US');

/** What stands below the card when it is turned over. */
export function eyePanel(l: Look, f: Findings): string {
  const w = t().eye;
  const all = f.marks && crowdOf(f.marks);
  const crowd = all ? `<p class="said crowd">${w.crowd(count(all.total), count(all.day))}</p>` : '';
  return `<p class="said below">${w.hereNote}</p>
    <div class="against">${nakedCard(l)}</div><p class="said below">${w.ordinaryNote}</p>
    ${traces(l, f.all)}${guess(l, f)}${lookup(l, f)}${crowd}${helpers()}`;
}

/** Finds out what the panel cannot know by itself: how many others there are. `changed` is called when something new is known. */
export async function countOthers(l: Look, f: Findings, changed: () => void): Promise<void> {
  const marks = await sourcesOf(l.chain).crowd.read().catch((e) => {
    log(`count of hidden records: ${raw(e)}`);
    return null;
  });
  if (marks === f.marks) return;
  f.marks = marks;
  changed();
}

/** Whether the own deposit address stands in the public record of that trade. Fails when nobody could say. */
async function isIn(hash: string, l: Look): Promise<boolean> {
  if (!botLooks()) return (await fetchRecord(hash, l.chain, [addressOf(false)])).mineFound;
  const looked = await ask<{ hash: string; found: boolean }>('/api/record', {});
  // The bot learns of a trade a moment after this phone.
  if (looked.hash !== hash) throw new Error('the bot looked at an older trade');
  return looked.found;
}

/** Reads the public record of the last trade and searches it, because the person asked for it. */
export async function lookUpLastTrade(l: Look, f: Findings, changed: () => void): Promise<void> {
  const hash = lastTrade(l.bal.past)?.hash;
  if (!hash) return;
  f.search = { hash, is: 'asking' };
  changed();
  const is = await isIn(hash, l).then(
    (found) => (found ? 'found' : 'clean'),
    (e) => {
      log(`public record: ${raw(e)}`);
      return 'failed' as const;
    },
  );
  f.search = { hash, is };
  changed();
}
