// The other side of the card on the home screen: the account as everybody else sees it, what an
// ordinary bot would have shown them instead, and an honest word on what can still be guessed.
import { WORDS } from '../../../src/bot/texts';
import { CASH_SYMBOL, fromUnits } from '../../../src/core/config';
import { type Mark, crowdOf } from '../../../src/core/crowd';
import { dollars, shortAddress } from '../../../src/core/format';
import type { Level } from '../../../src/core/hiding';
import { fetchRecord } from '../../../src/core/outside';
import { type Better, type Link, type Step, type Verdict, assess, betterThan, inTheOpen, lastTrade } from '../../../src/core/trail';
import { ask } from '../bot';
import { now } from '../clock';
import { log } from '../log';
import { inPublic, noteOf } from '../notes';
import { type Look, arrived, botWatches, sourcesOf } from '../session';
import { state, t } from '../state';
import { inTelegram } from '../telegram';
import { raw } from '../trouble';
import { bar, blank, coin, dayOf, esc, flat, group, icon, label, leg, open, paper, pill, remark, timeOf, wait } from '../ui';
import { titleOf } from './records';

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

/** The address a step names: the own one for a deposit, the other one for a payment. Undefined when this phone cannot tell. */
function addressIn(s: Step): string | undefined {
  const n = noteOf(s.hash);
  if (s.kind === 'in') return state.practice || n?.kind === 'deposit' ? shortAddress(addressOf(!!state.practice)) : undefined;
  return n?.to && esc(shortAddress(n.to));
}

/** One line of what is in the open: what happened, who can be read from it, and what leads from it to another line. */
function trace(s: Step, clue?: Link): string {
  const w = t().eye;
  const address = addressIn(s);
  const [what, who] =
    s.kind === 'trade'
      ? [`${s.paid ? leg(s.paid.amount, s.paid.symbol) : '?'} → ${s.got ? leg(s.got.amount, s.got.symbol) : '?'}`, `${t().paper.trader} ${bar(5)}`]
      : [s.kind === 'in' ? w.in(leg(s.got!.amount, s.got!.symbol)) : w.out(leg(s.paid!.amount, s.paid!.symbol)), address ? `${s.kind === 'in' ? t().paper.from : t().paper.to} ${open(address)}` : state.practice ? '' : w.maybe];
  // A trade leaves a coin without a face: that there was one is in the open, whose it was is not.
  return line(s.kind === 'trade' ? blank() : flat(s.kind === 'in' ? 'down' : 'out'), what, `${dayOf(s.at)} ${timeOf(s.at)}`, who, clue);
}
const line = (picture: string, what: string, when: string, who: string, clue?: Link) =>
  `<div class="coin">${picture}<span><b class="num">${what}</b><span class="sub parts"><span class="num">${when}</span><span>${who}</span></span>${clue ? `<span class="clue" data-level="${clue.tie.level}">${WORDS[state.lang].eye.clue(clue)}</span>` : ''}</span></div>`;

/** So many are shown at first. */
const NEWEST = 3;

/** What really is in the open, newest first: deposits, trades without a name, payments to ordinary addresses. */
function traces(past: Step[], verdict: Verdict | undefined, all?: boolean): string {
  const w = t().eye;
  const found = past.filter(inTheOpen);
  // Whatever the answer below goes through is there from the start.
  const spoken = new Set((verdict?.way ?? []).flatMap((l) => [l.later, l.earlier]));
  const shown = found.filter((s, i) => all || i >= found.length - NEWEST || spoken.has(s)).reverse();
  const rows = shown.map((s) => trace(s, verdict?.clues.get(s)));
  if (!state.practice && arrived() > 0n) rows.unshift(line(flat('down'), w.atAddress(leg(Number(fromUnits(arrived(), 18)), CASH_SYMBOL)), w.now, open(shortAddress(addressOf(false)))));
  const more = found.length - shown.length;
  if (more > 0) rows.push(`<button class="row more" data-do="traces"><b>${w.moreRows(more)}</b>${icon('dn', 18)}</button>`);
  return `<h2 class="part">${w.find}</h2>
    ${state.practice && found.length ? `<p class="said">${w.findPractice}</p>` : ''}
    ${rows.length ? group(rows) : `<p class="card said">${w.findNothing}</p>`}`;
}

/** The way from the last trade back to an address, one step below the other. A single step is said in a sentence. */
function wayBack({ asked, about, way }: Verdict): string {
  if (way.length < 2) return '';
  const w = t().eye;
  let at = asked;
  const rows = way.map((l) => {
    const row = `<li data-level="${l.tie.level}">${at === asked ? w.asked[about] : titleOf(at)}<small>${WORDS[state.lang].eye.clue(l)}</small></li>`;
    at = l.later === at ? l.earlier : l.later;
    return row;
  });
  const address = addressIn(at);
  return `<ol class="line way">${rows.join('')}<li class="end">${titleOf(at)}<small>${address ? open(address) : w.maybe}</small></li></ol>`;
}

function guess(verdict: Verdict | undefined, counted: boolean): string {
  const w = t().eye;
  if (!counted) return `<h2 class="part">${wait(13)}</h2><div class="card">${wait(16)}</div>`;
  if (!verdict) return '';
  const say = WORDS[state.lang].eye;
  const { level, more } = verdict;
  const tips = `<h3 class="tipshead">${w.tipsHead}</h3><ul class="ticks">${w.tips.map((x) => `<li>${icon('check', 18, 2.6)}${x}</li>`).join('')}</ul>`;
  return `<h2 class="part">${say.ask[verdict.about]}</h2>
    <div class="card"><p class="level" data-level="${level}">${say.level[level]}</p>
      ${meter(level)}
      <p>${say.why(verdict)}${more ? ` ${say.more(more)}` : ''}</p>${wayBack(verdict)}${level === 'hard' ? '' : tips}</div>
    <p class="said below">${w.rule}</p>`;
}

const meter = (level: Level) => `<div class="meter" data-level="${level}" aria-hidden="true"><i></i><i></i><i></i></div>`;

/** A step before it is made: how easily a stranger could tie it to this person, and what would be better. */
export interface Foresight {
  html: string;
  better?: Better;
}

/**
 * Stands right over the button that says yes, while there is still time to think again. Nothing
 * when no money is known to have come in: then there is nothing to hold the step against.
 */
export function foretell(past: Step[], plan: Pick<Step, 'kind' | 'paid' | 'got'>, practice: boolean, marks: Mark[] | undefined): Foresight | undefined {
  const verdict = assess(inPublic(past), now(), { marks, practice, plan })!;
  if (!verdict.way.length) return undefined;
  const say = WORDS[state.lang].eye;
  const { level } = verdict;
  const better = betterThan(verdict);
  // The bot can only count for somebody whose account it watches, and it needs to be asked once.
  const canWait = !practice && inTelegram && botWatches() && !state.me?.waiting;
  return {
    html: `${meter(level)}<p>${practice ? `${say.unreal} ` : ''}<b data-level="${level}">${say.ahead[level]}</b>${level === 'hard' ? '' : ` ${say.why(verdict)}`}</p>`,
    better: better === 'wait' && !canWait ? undefined : better,
  };
}
/** The same while the others are still being counted. */
export const foretelling = (): string => `<div class="meter" aria-hidden="true"><i></i><i></i><i></i></div><p>${wait(17)}</p>`;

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
  const past = inPublic(l.bal.past);
  // Without the count, times and amounts still tell something. But as long as it is on its way, nothing is said that may change in a moment.
  const counted = f.marks !== undefined;
  const verdict = counted ? assess(past, now(), { marks: f.marks ?? undefined, practice: !!state.practice }) : undefined;
  return `<p class="said below">${w.hereNote}</p>
    <div class="against">${nakedCard(l)}</div><p class="said below">${w.ordinaryNote}</p>
    ${traces(past, verdict, f.all)}${guess(verdict, counted)}${lookup(l, f)}${crowd}${helpers()}`;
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
