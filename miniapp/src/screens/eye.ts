// The other side of the card on the home screen: what others get to see of the account, next to
// what an ordinary bot would have shown them, and an honest word on what can still be guessed.
import { CASH_SYMBOL, cashToken, numberOf } from '../../../src/core/config';
import { type Mark, crowdOf } from '../../../src/core/crowd';
import { EXAMPLE_ADDRESS, held, shortAddress } from '../../../src/core/format';
import { ALONE, CROWD, type Clue, type Level, SOON, stepsIn } from '../../../src/core/hiding';
import { foundIn } from '../../../src/core/outside';
import { SHARED, cap } from '../../../src/core/shared-words';
import { type Better, type Found, type Link, type Step, type Verdict, assess, betterThan, inTheOpen, lastTrade } from '../../../src/core/trail';
import { ask } from '../bot';
import { now } from '../clock';
import { discreet } from '../discreet';
import { log } from '../log';
import { sheet } from '../nav';
import { inPublic, noteOf } from '../notes';
import { type Look, arrived, botWatches, sourcesOf } from '../session';
import { state, t } from '../state';
import { inTelegram } from '../telegram';
import { raw } from '../trouble';
import { bar, blank, esc, flat, group, icon, leg, open, sentences, wait, whenOf } from '../ui';
import { titleOf } from './records';

/** The address that an ordinary bot would have left behind, for a deal with real or with pretend money. */
export const addressOf = (practice: boolean) => (practice ? EXAMPLE_ADDRESS : state.wallet!.depositAccount.address);
/** What stands next to it as long as there is nothing of one's own to show. */
const EXAMPLE = { total: 120, coins: 3, trades: 12 };

/** What is found out while the view is open. */
export interface Findings {
  /** How many hidden records there were at certain moments. Missing while they are counted, `null` when nobody could say. */
  marks?: Mark[] | null;
  /** Whether the own deposit address stands in the public record of a trade, and of which one that was asked. */
  search?: { hash: string; is: 'asking' | 'found' | 'clean' | 'failed' };
  /** Everything a stranger can find is listed, not only the newest. */
  all?: boolean;
  /** Every rule for hiding better is listed, not only the ones that were missed. */
  tips?: boolean;
}

/** The back of the card on the home screen. `loading`: nothing is known of the account yet. */
export function versus(l: Look | undefined, loading: boolean): string {
  const w = t().eye;
  const practice = !!state.practice;
  const own = l && (l.picture.holdings.length > 0 || l.seen.past.length > 0);
  const { total, coins, trades } = own
    ? { total: l.picture.total, coins: l.picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL).length, trades: l.seen.past.filter((s) => s.kind === 'trade').length }
    : EXAMPLE;
  const address = addressOf(practice || !own);
  const rows: Array<[name: string, hidden: number, shown: string]> = [
    [w.address, 5.4, shortAddress(address)],
    [w.balance, 3.4, own && discreet() ? w.allOfIt : held.dollars(total)],
    [w.coins, 4.4, w.coinsCount(coins)],
    [w.trades, 2.6, w.tradesAll(trades)],
  ];
  // The roles say what each part is in larger text as well, where the parts of the table are laid out anew.
  return `<div class="paper two"><table role="table">
    <thead role="rowgroup"><tr role="row"><td role="cell"></td><th role="columnheader" scope="col"><span>${icon('lock', 15)}${w.here}</span></th><th role="columnheader" scope="col">${loading || (own && !practice) ? w.ordinary : w.ordinaryExample}</th></tr></thead>
    <tbody role="rowgroup">${rows.map(([name, hidden, shown]) => `<tr role="row"><th role="rowheader" scope="row">${name}</th><td role="cell"><div>${bar(hidden)}</div></td><td role="cell" class="num">${loading ? wait(4) : open(shown)}</td></tr>`).join('')}</tbody></table></div>`;
}

// ---------- the question, and the answer ----------

/** So many things other users did are enough for the time alone to give little away. */
const ENOUGH = stepsIn(CROWD);

/** Where it is the time that gives a step away, or hides it: a place for each thing other users did in between, and then one's own. */
function gauge(others: number): string {
  const w = t().eye;
  const n = stepsIn(others);
  const places = Array.from({ length: ENOUGH + 1 }, (_, i) => `<i${i < n && i < ENOUGH ? ' class="on"' : i === Math.min(n, ENOUGH) ? ' class="me"' : ''}></i>`).join('');
  return `<div class="places" role="img" aria-label="${w.others(n)}">${places}</div>
    <p class="legend" aria-hidden="true"><span><i class="on"></i>${w.others(n)}</span><span><i class="me"></i>${w.me}</span><span class="num">${ENOUGH}</span></p>
    <p class="tiny sub">${w.enough(ENOUGH)}</p>`;
}
const meter = (level?: Level) => `<span class="meter"${level ? ` data-level="${level}"` : ''} aria-hidden="true"><i></i><i></i><i></i></span>`;

/**
 * The hidden records of others in between, where it is their number that gives a step away or hides
 * it. Where an amount or a few minutes do that, no crowd would have helped.
 */
function crowdBehind({ way }: Verdict): number | undefined {
  if (way.length !== 1) return undefined;
  const { clue, others } = way[0].tie;
  return clue === 'alone' || clue === 'few' || clue === 'crowd' || (clue === 'soon' && Number(others) < ALONE) ? others : undefined;
}

/** Which of the rules in `tips` would have helped against a clue. An amount was either typed, in cash, or it was what somebody had of a coin. */
const RULE: Partial<Record<Clue, number | { cash: number; coin: number }>> = { soon: 0, alone: 0, few: 0, size: 1, number: { cash: 1, coin: 3 }, most: { cash: 2, coin: 4 } };
function ruleFor({ tie, later }: Link): number | undefined {
  const rule = RULE[tie.clue];
  return typeof rule === 'object' ? rule[later.paid?.symbol === CASH_SYMBOL ? 'cash' : 'coin'] : rule;
}

/** First what was missed this time, going by what gives the step away. The other rules are one tap away. */
function tips(by: Link[], all?: boolean): string {
  const w = t().eye;
  // Where nobody could count the others, nobody can say that there were too few.
  const missed = new Set(by.filter(({ tie }) => tie.clue !== 'few' || tie.others !== undefined).map(ruleFor));
  const [hit, also] = [w.tips.filter((_, i) => missed.has(i)), w.tips.filter((_, i) => !missed.has(i))];
  const list = (head: string, rows: string[], as = '') => `<h3 class="tipshead">${head}</h3><ul class="tips${as}">${rows.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  return `${hit.length ? list(w.missed, hit, ' hit') : ''}${all ? list(hit.length ? w.also : w.tipsHead, also) : `<button class="link" data-do="tips">${w.tipsMore(also.length, hit.length > 0)}${icon('dn', 18)}</button>`}`;
}

/** The way from the last trade back to an address, one step below the other. A single step is said in a sentence. */
function wayBack({ asked, about, way }: Verdict): string {
  if (way.length < 2) return '';
  const w = t().eye;
  let at = asked;
  const name = about === 'now' && asked.kind === 'out' ? w.asked.sending : w.asked[about];
  const rows = way.map((l) => {
    const row = `<li data-level="${l.tie.level}">${at === asked ? name : titleOf(at)}<small>${cap(SHARED[state.lang].eye.clue(l))}</small></li>`;
    at = l.later === at ? l.earlier : l.later;
    return row;
  });
  const address = addressIn(at);
  return `<ol class="line way">${rows.join('')}<li class="end">${titleOf(at)}<small>${address ? open(address) : onlyIf(at)}</small></li></ol>`;
}

function answer(verdict: Verdict | undefined, counted: boolean, f: Findings): string {
  if (!verdict) return '';
  const w = t().eye;
  const say = SHARED[state.lang].eye;
  const question = `<h2 class="part">${say.ask[verdict.about]}</h2>`;
  // The answer may change with the count. As long as that is on its way, nothing is said.
  if (!counted) return `${question}<div class="card" aria-busy="true"><p class="level">${wait(7)}</p><p>${wait(15)}</p></div>`;
  const { more } = verdict;
  return `${question}<div class="card">${judged(verdict)}
      <p>${say.why(verdict)}${more ? ` ${say.more(more)}` : ''}</p>${wayBack(verdict)}${verdict.level === 'hard' ? '' : tips(verdict.way, f.tips)}</div>
    <div class="rule"><p class="said">${w.rule}</p><button class="link" data-do="counted">${w.howCounted}</button></div>`;
}
/** The answer itself, and the picture of it. */
function judged(verdict: Verdict): string {
  const { level } = verdict;
  const crowd = crowdBehind(verdict);
  return `<p class="level" data-level="${level}">${SHARED[state.lang].eye.level[level]}</p>${crowd === undefined ? `<p class="tiny sub">${t().eye.howWell}</p>${meter(level)}` : gauge(crowd)}`;
}

/** How the others were counted, for whoever wants to know. */
export function countedSheet({ marks }: Findings): void {
  const w = t().eye;
  const all = marks && crowdOf(marks);
  const cash = marks?.at(-1)?.there?.[CASH_SYMBOL];
  sheet(`<h2>${w.howCounted}</h2>${all ? `<p class="crowd">${w.crowd(count(all.total), count(all.day), cash ? leg(Math.round(cash), CASH_SYMBOL) : undefined)}</p>` : ''}${w.counting.map((x) => `<p class="sub">${x}</p>`).join('')}`, w.howCounted);
}
const count = (n: number) => n.toLocaleString('en-US');

// ---------- what a stranger can find ----------

/** The address a step names: the own one for a deposit, the other one for a payment. Undefined when this phone cannot tell. */
function addressIn(s: Step): string | undefined {
  const n = noteOf(s.hash);
  if (s.kind === 'in') return state.practice || n?.kind === 'deposit' ? shortAddress(addressOf(!!state.practice)) : undefined;
  return n?.to && esc(shortAddress(n.to));
}
const onlyIf = (s: Step) => t().eye.onlyIf[s.kind === 'in' ? 'in' : 'out'];

/** One line of what is in the open: what happened, who can be read from it, and what leads from it to another line. */
function trace(s: Step, clue?: Link): string {
  const w = t().eye;
  const [paid, got] = [s.paid, s.got].map((x) => (x ? leg(x.amount, x.symbol) : '?'));
  if (s.kind === 'trade') {
    const trader = `${t().paper.trader} ${bar(5)}`;
    // It leaves a coin without a face: that there was one is in the open, whose it was is not.
    return line(blank(), `${paid} → ${got}`, whenOf(s.at), s.withFee ? [cap(t().records.withFee), trader] : [trader], clue);
  }
  const came = s.kind === 'in';
  const address = addressIn(s);
  const who = address ? `${came ? t().paper.from : t().paper.to} ${open(address)}` : state.practice ? '' : onlyIf(s);
  return line(flat(came ? 'down' : 'out'), came ? w.in(got) : w.out(paid), whenOf(s.at), [who], clue);
}
function line(picture: string, what: string, when: string, more: string[], clue?: Link): string {
  const why = clue ? `<span class="clue" data-level="${clue.tie.level}">${cap(SHARED[state.lang].eye.clue(clue))}</span>` : '';
  const below = `<span class="sub parts"><span class="num">${when}</span>${more.map((x) => `<span>${x}</span>`).join('')}</span>`;
  return `<div class="coin">${picture}<span><b class="num">${what}</b>${below}${why}</span></div>`;
}

/** Whether the bot can read the record of the last trade for this person, so that no node hears from this phone. */
const botLooks = () => inTelegram && botWatches();

/** Right below the last trade: whoever doubts it can have its public record searched for their own address. */
function lookup({ hash }: Step, f: Findings): string {
  const w = t().eye;
  if (state.practice || !hash) return '';
  // What was found out about another trade says nothing about this one.
  const is = f.search?.hash === hash ? f.search.is : undefined;
  const words = (head: string, sub: string) => `<span><b>${head}</b><small>${sub}</small></span>`;
  if (is === 'clean') return `<div class="row look good">${icon('check', 22)}${words(w.checkNo[0], w.checkNo[1])}</div>`;
  if (is === 'found') return `<div class="row look bad">${icon('alert', 22)}${words(w.checkYes[0], w.checkYes[1])}</div>`;
  return `<button id="lookup" class="row look"${is === 'asking' ? ' aria-busy="true"' : ''}>${icon('search', 22)}${words(w.checkDo, is === 'failed' ? w.checkFail : botLooks() ? w.checkNoteBot : w.checkNote)}${icon('chev', 18)}</button>`;
}

/** So many are shown at first. */
const NEWEST = 3;

/** What really is in the open, newest first: deposits, trades without a name, payments to ordinary addresses. */
function traces({ chain, bal }: Look, past: Step[], verdict: Verdict | undefined, f: Findings): string {
  const w = t().eye;
  const found = past.filter(inTheOpen);
  // Whatever the answer above goes through is there from the start.
  const spoken = new Set((verdict?.way ?? []).flatMap((l) => [l.later, l.earlier]));
  const shown = found.filter((s, i) => f.all || i >= found.length - NEWEST || spoken.has(s)).reverse();
  const last = lastTrade(past);
  const rows = shown.map((s) => trace(s, verdict?.clues.get(s)) + (s === last ? lookup(s, f) : ''));
  if (!state.practice && arrived() > 0n) rows.unshift(line(flat('down'), w.atAddress(leg(numberOf(arrived(), cashToken(chain)), CASH_SYMBOL)), w.now, [open(shortAddress(addressOf(false)))]));
  const more = found.length - shown.length;
  if (more > 0) rows.push(`<button class="row more" data-do="traces"><b>${w.moreRows(more)}</b>${icon('dn', 18)}</button>`);
  return `<h2 class="part">${w.find}</h2>
    ${state.practice && found.length ? `<p class="said">${w.findPractice}</p>` : ''}
    ${rows.length ? group(rows) : `<div class="card">${past.length ? w.findHidden : bal.synced ? w.findNothing : sentences(t().home.syncing)}</div>`}`;
}

// ---------- who sees more ----------

type Helper = keyof ReturnType<typeof t>['eye']['helpers'];

/** The ones that are no strangers: what the services behind this app get to see. Each in one line, and the rest of it on a sheet. */
function helpers(): string {
  const w = t().eye;
  const list: Helper[] = [...(inTelegram && (state.practice || botWatches()) ? ['bot' as const] : []), ...(inTelegram ? ['telegram' as const] : []), 'anomaPay', 'nodes'];
  return `<h2 class="part">${w.more}</h2>${group(list.map((x) => `<button class="row" data-do="helper" data-with="${x}"><span><b>${w.helpers[x].who}</b><small>${w.helpers[x].short}</small></span>${icon('chev', 18)}</button>`))}`;
}
export function helperSheet(which: string): void {
  const { who, all } = t().eye.helpers[which as Helper];
  sheet(`<h2>${who}</h2><p class="sub">${all}</p>`, who);
}

// ---------- the whole view ----------

/** What stands below the card when it is turned over: the answer first, then what it rests on. */
export function eyePanel(l: Look, f: Findings): string {
  const past = inPublic(l.seen.past);
  const counted = f.marks !== undefined;
  const verdict = assess(past, now(), { marks: f.marks ?? undefined, practice: !!state.practice });
  return `<p class="said below">${sentences(t().eye.hereNote)}</p>${answer(verdict, counted, f)}${traces(l, past, counted ? verdict : undefined, f)}${helpers()}`;
}

/** Whether a stranger could easily tell who made the last trade. While nobody has counted the others, only if no count could change that. */
export function giveaway(l: Look, marks?: Mark[]): boolean {
  const verdict = assess(inPublic(l.seen.past), now(), { marks, practice: !!state.practice });
  if (verdict?.about !== 'trade' || verdict.level !== 'easy') return false;
  return marks !== undefined || verdict.way.every(({ tie }) => tie.clue === 'number' || tie.minutes < SOON);
}

/** A step before it is made: how easily a stranger could tell that it is this person's, and what would be better. */
export interface Foresight {
  /** Two short lines that lead to the rest. */
  html: string;
  better?: Better;
  /** For the receipt, when the step is done. */
  found?: Found;
  /** Everything there is to say about it. */
  explain: () => void;
}

/**
 * Stands with what others will see, while there is still time to think again. Nothing when no
 * money is known to have come in and no number stands in two records: then there is nothing to
 * hold the step against.
 */
export function foretell(past: Step[], plan: Pick<Step, 'kind' | 'paid' | 'got'>, practice: boolean, marks: Mark[] | undefined): Foresight | undefined {
  const verdict = assess(inPublic(past), now(), { marks, practice, plan })!;
  const { level, way, twin, unsure, since } = verdict;
  if (!way.length && !twin) return undefined;
  const say = SHARED[state.lang].eye;
  const unreal = practice ? say.unreal(since) : '';
  const better = betterThan(verdict);
  // The bot can only count for somebody whose account it watches, and it needs to be asked once.
  const canWait = !practice && inTelegram && botWatches() && !state.me?.waiting;
  const [head, why] = say.short(verdict);
  return {
    html: `<button class="short" data-do="explain">${way.length ? meter(level) : ''}<span>${unreal && `<small>${unreal}</small>`}<b data-level="${level}">${head}</b>${why && `<small>${why}</small>`}</span>${icon('chev', 18)}</button>`,
    better: better === 'wait' && !canWait ? undefined : better,
    found: way.length ? { level, unsure, since } : undefined,
    explain: () => {
      const w = t().eye;
      // A number that stands in two records is worth a word, even if it leads to nobody yet.
      const same = twin && level !== 'easy' ? [twin] : [];
      const by = [...(level === 'hard' ? [] : way), ...same];
      sheet(
        `<h2>${w.could}</h2>${unreal && `<p class="said">${unreal}</p>`}${way.length ? judged(verdict) : ''}
        <p>${[say.why(verdict), ...same.map(say.twin)].join(' ')}</p>${wayBack(verdict)}${by.length ? tips(by, true) : ''}<p class="said">${w.rule}</p>`,
        w.could,
      );
    },
  };
}
/** The same while the others are still being counted. */
export const foretelling = (): string => `<div class="short">${meter()}<span><b>${wait(9)}</b><small>${wait(14)}</small></span></div>`;

// ---------- finding out ----------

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
async function isIn(hash: string): Promise<boolean> {
  if (!botLooks()) return foundIn(hash, [addressOf(false)]);
  const looked = await ask<{ hash: string; found: boolean }>('/api/record', {});
  // The bot learns of a trade a moment after this phone.
  if (looked.hash !== hash) throw new Error('the bot looked at an older trade');
  return looked.found;
}

/** Reads the public record of the last trade and searches it, because the person asked for it. */
export async function lookUpLastTrade(l: Look, f: Findings, changed: () => void): Promise<void> {
  const hash = lastTrade(l.seen.past)?.hash;
  if (!hash) return;
  f.search = { hash, is: 'asking' };
  changed();
  const is = await isIn(hash).then(
    (found) => (found ? 'found' : 'clean'),
    (e) => {
      log(`public record: ${raw(e)}`);
      return 'failed' as const;
    },
  );
  f.search = { hash, is };
  changed();
}
