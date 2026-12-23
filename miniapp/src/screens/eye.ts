// The other side of the card on the home screen: the account as everybody else sees it, what an
// ordinary bot would have shown them instead, and an honest word on what can still be guessed.
import { WORDS } from '../../../src/bot/texts';
import { CASH_SYMBOL } from '../../../src/core/config';
import type { Crowd } from '../../../src/core/crowd';
import { dollars, shortAddress } from '../../../src/core/format';
import { fetchRecord } from '../../../src/core/outside';
import { type Step, type Verdict, assess, lastTrade } from '../../../src/core/trail';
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

/** What is found out step by step while the view is open. */
export interface Findings {
  /** `null`: there is nothing to judge yet. */
  verdict?: Verdict | null;
  crowd?: Crowd;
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

function guess(f: Findings): string {
  const w = t().eye;
  if (f.verdict === undefined) return `<h2 class="part">${wait(13)}</h2><div class="card">${wait(16)}</div>`;
  if (f.verdict === null) return '';
  const { about, hiding } = f.verdict;
  return `<h2 class="part">${about === 'trade' ? w.askTrade : w.askNow}</h2>
    <div class="card"><p class="level" data-level="${hiding.level}">${w.levels[hiding.level]}</p>
      <div class="meter" data-level="${hiding.level}" aria-hidden="true"><i></i><i></i><i></i></div>
      <p>${WORDS[state.lang].eye.why(hiding, about)}</p>
      ${hiding.level === 'hard' ? '' : `<h3 class="tipshead">${w.tipsHead}</h3><ul class="ticks">${w.tips.map((x) => `<li>${icon('check', 18, 2.6)}${x}</li>`).join('')}</ul>`}</div>
    <p class="said below">${w.rule}</p>`;
}

/** Whether the bot can read the record of the last trade for this person, so that this phone is not seen asking for its own. */
const botLooks = () => inTelegram && botWatches();

function lookup(l: Look, f: Findings): string {
  const w = t().eye;
  const hash = lastTrade(l.bal.past)?.hash;
  if (state.practice || !hash) return '';
  // What was found out about another trade says nothing about this one.
  const is = f.search?.hash === hash ? f.search.is : undefined;
  if (is === 'clean' || is === 'found') return `<div class="notices">${remark('search', is === 'clean' ? w.checkNo : w.checkYes, is === 'found' ? 'bad' : undefined)}</div>`;
  if (botLooks() && is !== 'failed') return '';
  return `<h2 class="part">${w.check}</h2><div class="card"><p class="said">${is === 'failed' ? w.checkFail : w.checkNote}</p>${pill('lookup', w.checkDo, 'soft', is === 'asking')}</div>`;
}

/** The ones that are no strangers: what the services behind this app get to see. */
function helpers(): string {
  const w = t().eye;
  const list = [...(inTelegram && (state.practice || botWatches()) ? [w.helpers.bot] : []), ...(inTelegram ? [w.helpers.telegram] : []), w.helpers.anomaPay];
  return `<h2 class="part">${w.more}</h2>${group(list.map(([who, what]) => `<div class="row"><span><b>${who}</b><small>${what}</small></span></div>`))}`;
}

const count = (n: number) => n.toLocaleString('en-US');

/** What stands below the card when it is turned over. */
export function eyePanel(l: Look, f: Findings): string {
  const w = t().eye;
  const crowd = f.crowd ? `<p class="said crowd">${w.crowd(count(f.crowd.total), count(f.crowd.day))}</p>` : '';
  return `<p class="said below">${w.hereNote}</p>
    <div class="against">${nakedCard(l)}</div><p class="said below">${w.ordinaryNote}</p>
    ${traces(l, f.all)}${guess(f)}${lookup(l, f)}${crowd}${helpers()}`;
}

/** Finds out what the panel cannot know by itself. `changed` is called whenever something came in. */
export function investigate(l: Look, f: Findings, changed: () => void): void {
  const { crowd } = sourcesOf(l.chain);
  const set = (part: Findings) => {
    Object.assign(f, part);
    changed();
  };
  // Without the count, time and amount still tell something: assess() does without it by itself.
  void assess(l.bal.past, Date.now(), (a, b) => crowd.between(a, b)).then((v) => set({ verdict: v ?? null }));
  crowd.read().then((c) => set({ crowd: c }), (e) => log(`count of hidden records: ${raw(e)}`));
  const hash = lastTrade(l.bal.past)?.hash;
  if (state.practice || !botLooks() || !hash || f.search?.hash === hash) return;
  f.search = { hash, is: 'asking' };
  ask<{ record?: { hash: string; mineFound: boolean } }>('/api/eye').then(
    ({ record }) => set({ search: { hash, is: record?.hash === hash ? (record.mineFound ? 'found' : 'clean') : 'failed' } }),
    (e) => {
      log(`bot: ${raw(e)}`);
      set({ search: { hash, is: 'failed' } });
    },
  );
}

/** Reads the public record of the last trade from here and searches it, because the person asked for it. */
export async function lookUpLastTrade(l: Look, f: Findings, changed: () => void): Promise<void> {
  const hash = lastTrade(l.bal.past)?.hash;
  if (!hash) return;
  f.search = { hash, is: 'asking' };
  changed();
  const is = await fetchRecord(hash, l.chain, [addressOf(false)]).then(
    (r) => (r.mineFound ? 'found' : 'clean'),
    (e) => {
      log(`public record: ${raw(e)}`);
      return 'failed' as const;
    },
  );
  f.search = { hash, is };
  changed();
}
