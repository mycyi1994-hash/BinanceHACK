// The other side of the card on the home screen: the account as others get to see it, all of it under
// black glass but what is in the public record. Behind it looks out what an ordinary bot would have
// left of the same account. And an honest word on what can still be guessed.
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
import { addressOf } from '../pair';
import { isUnsure } from '../purse';
import { type Look, arrived, botWatches, sourcesOf } from '../session';
import { state, t } from '../state';
import { inTelegram } from '../telegram';
import { raw } from '../trouble';
import { bar, blank, coin, disc, dotted, esc, flat, group, icon, leg, open, sentences, wait, whenOf } from '../ui';
import { about, titleOf } from './records';

/** What an ordinary bot would have shown, as long as there is nothing of one's own to show. */
const EXAMPLE = { total: 120, coins: 3, trades: 12 };

/** What is found out while the view is open. */
export interface Findings {
  /** How many hidden records there were at certain moments. Missing while they are counted, `null` when nobody could say. */
  marks?: Mark[] | null;
  /** Whether the own deposit address stands in the public record of a trade, and of which one that was asked. */
  search?: { hash: string; is: 'asking' | 'found' | 'clean' | 'failed' };
  /** Everything a stranger can find is listed, not only the newest. */
  all?: boolean;
}

/** With nothing in the account and nothing in its past, what an ordinary bot would show of it can only be an example. */
const isOwn = (l: Look | undefined): l is Look => !!l && (l.picture.holdings.length > 0 || l.seen.past.length > 0);

/**
 * The back of the card on the home screen: two pages, one right behind the other. `red`: the one of
 * an ordinary bot is in front. `swapped`: a press has just brought it there, or put it away again.
 * `loading`: nothing is known of the account yet.
 */
export function versus(l: Look | undefined, loading: boolean, red: boolean, swapped: boolean): string {
  const [w, r] = [t().eye, t().receipt];
  // What is still being read is not nothing, and no reason to show an example.
  const unread = !!l && !l.picture.holdings.length && isUnsure(l.bal);
  const own = isOwn(l) || unread;
  const { total, coins, trades } = own
    ? { total: l!.picture.total, coins: l!.picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL).length, trades: l!.seen.past.filter((s) => s.kind === 'trade').length }
    : EXAMPLE;
  const sum = unread ? '—' : own && discreet() ? w.allOfIt : held.dollars(total);
  const page = (ordinary: boolean) => {
    const front = ordinary === red;
    const [says, figure, holds, address] = ordinary
      ? [loading || own ? r.asOrdinary : w.ordinaryExample, sum, unread ? '' : dotted(coins ? w.coinsHeld(coins) : '', trades ? w.tradesMade(trades) : ''), open(shortAddress(own ? addressOf(!!state.practice) : EXAMPLE_ADDRESS))]
      : [w.nobody, bar(3.4), '', bar(7)];
    return `<div class="paper${ordinary ? ' naked' : ''}"><div class="same" aria-hidden="${!front}"><div class="over-sum"><span class="name">${t().home.balance}</span><span class="cap">${says}</span></div>
      <p class="balance"><span class="sum num">${loading ? wait(3) : figure}</span></p><p class="holds num">${loading ? '' : holds}</p></div>
      <button class="apart" data-do="ordinary" data-with="${ordinary ? 1 : ''}"${front ? ' disabled' : ''}><span><span>${w.address}</span><span>${ordinary ? r.ordinary : w.here}</span></span>${loading ? wait(5) : address}</button></div>`;
  };
  return `<div class="twice${swapped ? ' swapped' : ''}" id="page" data-at="${red ? 1 : 0}">${page(false)}${page(true)}</div>`;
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
    <p class="legend" aria-hidden="true"><span><i class="on"></i>${w.others(n)}</span><span><i class="me"></i>${w.me}</span></p>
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

/** What would have helped this time, going by what gives the step away, and then the other rules. */
function tips(by: Link[]): string {
  const w = t().eye;
  // Where nobody could count the others, nobody can say that there were too few.
  const missed = new Set(by.filter(({ tie }) => tie.clue !== 'few' || tie.others !== undefined).map(ruleFor));
  const [hit, also] = [w.tips.filter((_, i) => missed.has(i)), w.tips.filter((_, i) => !missed.has(i))];
  const list = (head: string, rows: string[], as = '') => `<h3 class="tipshead">${head}</h3><ul class="tips${as}">${rows.map((x) => `<li>${x}</li>`).join('')}</ul>`;
  return `${hit.length ? list(w.missed, hit, ' hit') : ''}${list(hit.length ? w.also : w.tipsHead, also)}`;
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

/**
 * One line of the public record: what happened, and who can be read from it. The coin keeps its face,
 * for that is in the open: what lies under the glass is whose trade it was. `clue`: what leads from
 * it to an earlier line. `ordinary`: as an ordinary bot leaves it, with the one address in every line.
 */
function trace(s: Step, ordinary: boolean, clue?: Link): string {
  const [w, p] = [t().eye, t().paper];
  const [paid, got] = [s.paid, s.got].map((x) => (x ? leg(x.amount, x.symbol) : '?'));
  const own = () => open(shortAddress(addressOf(!!state.practice)));
  if (s.kind === 'trade') return line(disc(coin(about(s))), `${paid} → ${got}`, whenOf(s.at), [s.withFee ? cap(t().records.withFee) : '', `<span class="who">${p.trader} ${ordinary ? own() : bar(5)}</span>`], clue);
  const came = s.kind === 'in';
  const address = addressIn(s);
  const who = ordinary ? `${came ? p.to : p.from} ${own()}` : address ? `${came ? p.from : p.to} ${open(address)}` : state.practice ? '' : onlyIf(s);
  return line(flat(came ? 'down' : 'out'), came ? (ordinary ? w.cameIn(got) : w.in(got)) : w.out(paid), whenOf(s.at), [who], clue);
}
function line(picture: string, what: string, when: string, more: string[], clue?: Link): string {
  const why = clue ? `<span class="clue" data-level="${clue.tie.level}">${cap(SHARED[state.lang].eye.clue(clue))}</span>` : '';
  const below = `<span class="sub parts"><span class="num">${when}</span>${more.filter(Boolean).map((x) => `<span>${x}</span>`).join('')}</span>`;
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
  if (is === 'found') return `<button class="row look bad" data-do="report">${icon('alert', 22)}${words(w.checkYes[0], w.checkYes[1])}${icon('out', 18)}</button>`;
  return `<button id="lookup" class="row look"${is === 'asking' ? ' aria-busy="true"' : ''}>${icon('search', 22)}${words(w.checkDo, is === 'failed' ? w.checkFail : botLooks() ? w.checkNoteBot : w.checkNote)}${icon('chev', 18)}</button>`;
}

/** So many are shown at first. */
const NEWEST = 3;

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

const part = (head: string, right: string) => `<div class="head"><h2>${head}</h2><span class="said">${right}</span></div>`;
/** The newest ones, or all of them once somebody has asked for that. */
const newestOf = (all: Step[], f: Findings): Step[] => all.slice(f.all ? 0 : -NEWEST).reverse();
const moreOf = (all: Step[], shown: Step[]): string => (all.length > shown.length ? `<button class="row more" data-do="traces"><b>${t().eye.moreRows(all.length - shown.length)}</b>${icon('dn', 18)}</button>` : '');

/** What stands below the card when it is turned over: the same lists as on the own side, with the glass over all that is not in the open. */
export function eyePanel(l: Look, f: Findings): string {
  const w = t().eye;
  const past = inPublic(l.seen.past);
  const verdict = judge(past, f);
  // The answer stands with the step that it is about. With no such step yet, it is about a trade right now.
  const asked = verdict && past.includes(verdict.asked) ? verdict.asked : undefined;
  const found = past.filter(inTheOpen);
  const shown = newestOf(found, f);
  const last = lastTrade(past);
  const rows = shown.flatMap((s) => [trace(s, false, s === asked ? undefined : f.marks !== undefined ? verdict?.clues.get(s) : undefined), s === asked ? answer(verdict!, f, s) : '', s === last ? lookup(s, f) : '']);
  // What lies at the deposit address is in the open, with every bot.
  if (!state.practice && arrived() > 0n) rows.unshift(line(flat('down'), w.atAddress(leg(numberOf(arrived(), cashToken(l.chain)), CASH_SYMBOL)), w.now, [open(shortAddress(addressOf(false)))]));
  // Not even how many there are can be seen, so they fade out.
  const hidden = [1, 0.5].map((o) => `<div class="coin" style="opacity:${o}">${blank()}<span>${bar(4.6)}</span><span class="r">${bar(3.2)}</span></div>`);
  return `${part(t().home.have, w.howMany)}<div class="fading" aria-hidden="true">${group(hidden)}</div>
    ${verdict && !asked ? group([answer(verdict, f)], 'below') : ''}
    ${part(w.record, w.amounts)}${state.practice && found.length ? `<p class="said">${w.findPractice}</p>` : ''}
    ${rows.length ? group([...rows, moreOf(found, shown)]) : `<div class="card">${past.length ? w.findHidden : l.bal.synced ? w.findNothing : sentences(t().home.syncing)}</div>`}
    ${helpers()}`;
}

/** The same below the page of an ordinary bot, which hides nothing. `have`: what the own side shows. Of an account in which nothing has happened yet it can only say why that is so. */
export function openPanel(l: Look, f: Findings, have: string[]): string {
  const w = t().eye;
  if (!isOwn(l)) return `<div class="card below">${w.whyOpen}</div>`;
  const { past } = l.seen;
  const shown = newestOf(past, f);
  return `${have.length ? part(t().home.have, w.public) + group(have) : ''}${shown.length ? part(w.record, w.public) + group([...shown.map((s) => trace(s, true)), moreOf(past, shown)]) : ''}`;
}

const judge = (past: Step[], f: Findings) => assess(past, now(), { marks: f.marks ?? undefined, practice: !!state.practice });

/** How easily a stranger could tell whose it is, in one line. All that it rests on is one tap away. `about`: the step that it stands below. */
function answer(v: Verdict, f: Findings, about?: Step): string {
  const say = SHARED[state.lang].eye;
  // It may change with the count. As long as that is on its way, nothing is said.
  if (f.marks === undefined) return `<div class="row look told" aria-busy="true">${meter()}<span><b>${about ? wait(8) : say.ask[v.about]}</b><small>${wait(6)}</small></span></div>`;
  const level = `data-level="${v.level}">${say.level[v.level]}`;
  const clue = about && v.clues.get(about);
  return `<button class="row look told" data-do="answer">${meter(v.level)}<span>${about ? `<b ${level}</b>${clue ? `<small>${cap(say.clue(clue))}</small>` : ''}` : `<b>${say.ask[v.about]}</b><small ${level}</small>`}</span>${icon('chev', 18)}</button>`;
}

/** Everything there is to say about it. */
export function answerSheet(l: Look, f: Findings): void {
  const v = judge(inPublic(l.seen.past), f);
  if (!v) return;
  const w = t().eye;
  const say = SHARED[state.lang].eye;
  sheet(
    `<h2>${say.ask[v.about]}</h2>${judged(v)}<p>${say.why(v)}${v.more ? ` ${say.more(v.more)}` : ''}</p>${wayBack(v)}${v.level === 'hard' ? '' : tips(v.way)}
    <div class="rule"><p class="said">${w.rule}</p><button class="link" data-do="counted">${w.howCounted}</button></div>`,
    say.ask[v.about],
  ).acts({ counted: () => countedSheet(f) });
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
        <p>${[say.why(verdict), ...same.map(say.twin)].join(' ')}</p>${wayBack(verdict)}${by.length ? tips(by) : ''}<p class="said">${w.rule}</p>`,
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
