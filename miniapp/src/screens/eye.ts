// The other side of the card on the home screen: the account as others get to see it, all of it under
// black glass but what is in the public record. Behind it looks out what an ordinary bot would have
// left of the same account. And an honest word on what can still be guessed.
import { FORESEEN, inFourWeeks } from '../../../src/core/company';
import { type Leg, CASH_SYMBOL, cashToken, numberOf } from '../../../src/core/config';
import type { Mark } from '../../../src/core/crowd';
import { EXAMPLE_ADDRESS, held, shortAddress } from '../../../src/core/format';
import { type Clue, FEW, type Level, ROUND_AMOUNTS, SOON } from '../../../src/core/hiding';
import { foundIn } from '../../../src/core/outside';
import { toJoin } from '../../../src/core/practice';
import { SHARED, cap, saidOf } from '../../../src/core/shared-words';
import { type Better, type Circumstances, type Found, type Link, type Place, type Step, type Verdict, assess, betterThan, daysUntil, inTheOpen, lastTrade, nextOf, placesOf, reachOf } from '../../../src/core/trail';
import { arrived, arrivedAt } from '../arrivals';
import { type Look, countNow, lastLook } from '../balance-now';
import { ask } from '../bot';
import { now } from '../clock';
import { discreet } from '../discreet';
import { botWatches } from '../link';
import { log } from '../log';
import { chart, twoPages } from '../marks';
import { sheet } from '../nav';
import { type PublicStep, inPublic, noteOf } from '../notes';
import { addressOf, cameFrom } from '../pair';
import { type Balances, isUnsettled } from '../purse';
import { state, t } from '../state';
import { withBot } from '../telegram';
import { raw } from '../trouble';
import { bar, coin, disc, esc, flat, group, icon, kv, label, leg, note, open, pill, sentences, wait, whenOf } from '../ui';
import { about, didOf } from './records';

/** What an ordinary bot would have shown, as long as there is nothing of one's own to show: so much, in so many coins. */
const EXAMPLE = { sum: 120, coins: 3 };

/** What is found out while the view is open. */
export interface Findings {
  /** How much money lay in AnomaPay at certain moments. Missing while that is read, `null` when nobody could say. */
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
  const unread = !!l && !l.picture.holdings.length && isUnsettled(l.bal);
  const own = isOwn(l) || unread;
  const sum = unread ? wait(3) : own && discreet() ? w.allOfIt : held.dollars(own ? l!.picture.total : EXAMPLE.sum);
  const kinds = unread ? wait(3) : w.kinds(own ? l!.picture.holdings.length : EXAMPLE.coins);
  const page = (says: string, figure: string, coins: string, name: string, address: string) => ({
    same: `<div class="over-sum"><span class="name">${t().home.balance}</span><span class="cap">${says}</span></div><p class="balance"><span class="sum">${loading ? wait(3) : figure}</span></p><p class="kinds"><span>${w.coins}</span>${loading ? wait(4) : `<span>${coins}</span>`}</p>`,
    whose: w.address, name, who: loading ? wait(5) : address,
  });
  return twoPages(
    [page(w.nobody, bar(3.4), bar(5), w.here, bar(7)), page(loading || own ? r.asOrdinary : w.ordinaryExample, sum, kinds, r.ordinary, open(shortAddress(own ? addressOf(!!state.practice) : EXAMPLE_ADDRESS)))],
    { at: red ? 1 : 0, as: swapped ? 'swapped' : '', id: 'page', press: (to) => ` data-do="ordinary" data-with="${to || ''}"` },
  );
}

// ---------- the question, and the answer ----------

/** Where it is the time that gives a step away, or hides it: a coin for each of the others who have put in as much, and then one's own. */
function gauge(others: number, paid: boolean): string {
  const w = t().eye;
  const n = Math.min(others, FEW);
  const places = Array.from({ length: FEW + 1 }, (_, i) => `<i${i < n ? ' class="on"' : i === n ? ' class="me"' : ''}></i>`).join('');
  return `<div class="places" role="img" aria-label="${w.others(others, paid)}">${places}</div>
    <p class="legend" aria-hidden="true"><span><i class="on"></i>${w.others(others, paid)}</span><span><i class="me"></i>${w.me}</span></p>
    <p class="tiny sub">${w.enough(FEW, paid)}</p>`;
}
const meter = (level?: Level) => `<span class="meter"${level ? ` data-level="${level}"` : ''} aria-hidden="true"><i></i><i></i><i></i></span>`;

/** How many others have put in as much, where that is what gives a step away or hides it. Where an amount or a few minutes do that, no crowd would have helped. */
function crowdBehind({ way }: Verdict): number | undefined {
  const [link] = way;
  if (!link || way.length > 1) return undefined;
  const { clue, others } = link.tie;
  return clue === 'alone' || clue === 'few' || clue === 'crowd' || (clue === 'soon' && others === 0) ? others : undefined;
}

type Tip = keyof (typeof SHARED)['en']['eye']['tips'];
/** Which of the rules in `tips` would have helped against a clue. An amount was either typed, in cash, or it was what somebody had of a coin. */
const RULE: Partial<Record<Clue, Tip | { cash: Tip; coin: Tip }>> = { soon: 'wait', alone: 'wait', few: 'wait', size: 'round', number: { cash: 'round', coin: 'other' }, most: { cash: 'small', coin: 'common' }, pieces: 'once', habit: 'vary' };
function ruleFor({ tie, later }: Link): Tip | undefined {
  const rule = RULE[tie.clue];
  return typeof rule === 'object' ? rule[later.paid?.symbol === CASH_SYMBOL ? 'cash' : 'coin'] : rule;
}

/**
 * What would have helped this time, going by what gives the step away. `now`: the step is not made yet, and only its own time
 * and amount can still be changed: what gives an earlier one away is done. `days`: it has been said already how long to wait.
 * The other rules are one press away.
 */
function advice(way: Link[], now: boolean, days?: number): string {
  const w = t().eye;
  const by = now ? way.slice(0, 1) : way;
  // Where nobody could count the others, nobody can say that there were too few.
  const missed = new Set(by.filter(({ tie }) => tie.clue !== 'few' || tie.others !== undefined).map(ruleFor));
  if (days !== undefined) missed.delete('wait');
  const hit = Object.entries(SHARED[state.lang].eye.tips).flatMap(([name, x]) => (missed.has(name as Tip) ? [x] : []));
  return hit.length ? `<h3 class="tipshead">${now ? w.helps : w.missed}</h3><ul class="tips hit">${hit.map((x) => `<li>${x}</li>`).join('')}</ul>` : '';
}
/** Well hidden, and yet one person's: that is worth advice, too. */
const habitOf = ({ level, habit }: Verdict): Link[] => (level === 'hard' && habit ? [habit] : []);
/** What all of this is worth, and the two ways to more: how it was counted, and all the rules for hiding better. */
const inTheEnd = () => `<div class="rule"><p class="said">${t().eye.rule}</p><button class="link" data-do="counted">${t().eye.howCounted}</button><button class="link" data-do="tips">${t().eye.howBetter}</button></div>`;
/** When each of the rules is worth something. */
const WHEN: Record<Tip, keyof (typeof SHARED)['en']['eye']['when']> = { from: 'in', wait: 'in', once: 'in', small: 'trade', round: 'trade', common: 'trade', other: 'trade', vary: 'trade', back: 'out' };
function tipsSheet(): void {
  const w = t().eye;
  const { tips, when } = SHARED[state.lang].eye;
  const of = (moment: string) => (Object.keys(WHEN) as Tip[]).filter((name) => WHEN[name] === moment).map((name) => `<li>${tips[name]}</li>`).join('');
  sheet(`<h2>${w.howBetter}</h2>${Object.entries(when).map(([moment, name]) => `<h3 class="tipshead">${name}</h3><ul class="tips">${of(moment)}</ul>`).join('')}`, w.howBetter);
}

/** The way from the last trade back to an address, one step below the other. A single step is said in a sentence. */
function wayBack({ asked, about, way }: Verdict): string {
  if (way.length < 2) return '';
  const w = t().eye;
  let at = asked;
  const name = about === 'now' && asked.kind === 'out' ? w.asked.sending : w.asked[about];
  const rows = way.map((l) => {
    const row = `<li data-level="${l.tie.level}">${at === asked ? name : didOf(at)}<small>${cap(SHARED[state.lang].eye.clue(l))}</small></li>`;
    at = l.later === at ? l.earlier : l.later;
    return row;
  });
  const address = addressIn(at);
  return `<ol class="line way">${rows.join('')}<li class="end">${didOf(at)}<small>${address ? open(address) : onlyIf(at)}</small></li></ol>`;
}

/** Each thought in a paragraph of its own. */
const thoughts = (...list: string[]): string => list.filter(Boolean).map((x) => `<p class="thought">${x}</p>`).join('');
/** Why the answer is as it is, and all on which that depends. */
function whysOf(v: Verdict): [because: string, depends: string] {
  const [because, depends] = SHARED[state.lang].eye.whys(v, crowdBehind(v) !== undefined);
  return [because, [depends, onlyTheExchange(v)].filter(Boolean).join(' ')];
}

/** The answer itself, and the picture of it. */
function judged(verdict: Verdict): string {
  const { level, uncounted } = verdict;
  const crowd = crowdBehind(verdict);
  // Where nobody could count the others, bars would say more than is known.
  return `<p class="level" data-level="${level}">${SHARED[state.lang].eye.level[saidOf(verdict)]}</p>${uncounted ? '' : crowd === undefined ? `<p class="tiny sub">${t().eye.howWell}</p>${meter(level)}` : gauge(crowd, verdict.asked.kind === 'out')}`;
}

/** So many have put in so much, or more: that is counted for these sums. */
const COUNTED = [1, 2, 5, 10];
/** How the others are counted, and what came of it in the last four weeks, for whoever wants to know. `own`: what this account did itself. */
function countedSheet({ marks }: Findings, own: Step[]): void {
  const w = t().eye;
  const cash = marks?.at(-1)?.there?.[CASH_SYMBOL];
  // As long as it is not known who they were, only how much lies there.
  const people = inFourWeeks(marks ?? [], COUNTED, state.practice ? [] : own) ?? [];
  const levels = (['easy', 'possible', 'hard'] as const).map((level) => kv(`${meter(level)}${w.countedAs[level][0]}`, `<b data-level="${level}">${w.countedAs[level][1]}</b>`));
  const lately = cash === undefined ? '' : `<h3 class="tipshead">${w.crowd}</h3>${group([kv(w.allMoney, leg(Math.round(cash), CASH_SYMBOL)), ...people.map((n, i) => kv(w.inFour(leg(COUNTED[i]!, CASH_SYMBOL)), w.people(n)))], 'below')}`;
  sheet(`<h2>${w.howCounted}</h2>${group(levels)}<p class="said below">${w.counting}</p>${lately}<h3 class="tipshead">${w.unseen}</h3><p class="sub">${w.unseenSub}</p>`, w.howCounted);
}

// ---------- what a stranger can find ----------

/** The address a step names: the own one for a deposit, the other one for a payment. Undefined when this phone cannot tell. */
function addressIn(s: Step): string | undefined {
  const n = noteOf(s.hash);
  if (s.kind === 'in') {
    const from = state.practice || n?.kind === 'deposit' ? cameFrom(!!state.practice, n?.from) : undefined;
    return from && shortAddress(from);
  }
  return n?.to && esc(shortAddress(n.to));
}
const onlyIf = (s: Step) => t().eye.onlyIf[s.kind === 'in' ? 'in' : 'out'];

/**
 * A sum in the public record. Everybody can read it there, but only the phone in one's hand says whose it is. So whoever has
 * covered their amounts sees the coin alone: a bar would say that others do not see the sum.
 */
const inRecord = ({ amount, symbol }: Leg): string => (discreet() ? label(coin(symbol)) : leg(amount, symbol));

/**
 * One line of the public record: what happened, and who can be read from it. The coin keeps its face,
 * for that is in the open: what lies under the glass is whose trade it was. `clue`: what leads from
 * it to an earlier line. `ordinary`: as an ordinary bot leaves it, with the one address in every line.
 */
function trace(s: PublicStep, ordinary: boolean, clue?: Link): string {
  const [w, p] = [t().eye, t().paper];
  const said = (x?: Leg) => (x ? inRecord(x) : '?');
  const [paid, got] = [said(s.paid), said(s.got)];
  const own = () => open(shortAddress(addressOf(!!state.practice)));
  if (s.kind === 'trade') return line(disc(coin(about(s))), `${paid} →\u00a0${got}`, whenOf(s.at), [s.withFee ? cap(t().records.withFee) : '', `<span class="who">${p.trader} ${ordinary ? own() : bar(5)}</span>`], clue);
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
const botLooks = () => withBot && botWatches();

/** Right below the last trade: whoever doubts it can have its public record searched for their own address. */
function lookup({ hash }: Step, f: Findings): string {
  const w = t().eye;
  if (state.practice || !hash) return '';
  // What was found out about another trade says nothing about this one.
  const is = f.search?.hash === hash ? f.search.is : undefined;
  const words = (head: string, sub: string) => `<span><b>${head}</b><small>${sub}</small></span>`;
  if (is === 'clean') return `<div class="row look good">${icon('check', 22)}${words(...w.checkNo)}</div>`;
  if (is === 'found') return `<button class="row look bad" data-do="report">${icon('alert', 22)}${words(...w.checkYes)}${icon('out', 18)}</button>`;
  return `<button id="lookup" class="row look"${is === 'asking' ? ' aria-busy="true"' : ''}>${icon('search', 22)}${words(w.checkDo, is === 'failed' ? w.checkFail : botLooks() ? w.checkNoteBot : w.checkNote)}${icon('chev', 18)}</button>`;
}

/** So many are shown at first. */
const NEWEST = 3;

// ---------- who sees more ----------

type Helper = keyof ReturnType<typeof t>['eye']['helpers'];

/** The ones that are no strangers: what the services behind this app get to see. */
function helpers(): string {
  const w = t().eye;
  const list: Helper[] = [...(withBot && (state.practice || botWatches()) ? ['bot' as const] : []), ...(withBot ? ['telegram' as const] : []), 'anomaPay', 'nodes'];
  return `<h2 class="part">${w.more}</h2>${group(list.map((x) => `<div class="row"><span><b>${w.helpers[x][0]}</b><small>${w.helpers[x][1]}</small></span></div>`))}`;
}

// ---------- the whole view ----------

const part = (head: string, right: string) => `<div class="head"><h2>${head}</h2><span class="said">${right}</span></div>`;
/** The newest ones, and the last trade, however much was paid since: the answer and the way to look it up stand with it. Or all of them, once somebody has asked for that. */
const newestOf = (all: PublicStep[], f: Findings, trade?: Step): PublicStep[] => all.filter((s, i) => f.all || i >= all.length - NEWEST || s === trade).reverse();
const moreOf = (all: Step[], shown: Step[]): string => (all.length > shown.length ? `<button class="row more" data-do="traces"><b>${t().eye.moreRows(all.length - shown.length)}</b>${icon('dn', 18)}</button>` : '');

/** What stands below the card when it is turned over: the same lists as on the own side, with the glass over all that is not in the open. */
export function eyePanel(l: Look, f: Findings): string {
  const w = t().eye;
  const past = inPublic(l.seen.past);
  const verdict = judge(past, f, l.seen.guests);
  // The answer stands with the step that it is about. How well a trade would be hidden right now stands on the own side.
  const asked = past.find((s) => s === verdict?.asked);
  const found = past.filter(inTheOpen);
  const last = lastTrade(past);
  const shown = newestOf(found, f, last);
  const rows = shown.flatMap((s) => [trace(s, false, s === asked ? undefined : f.marks !== undefined ? verdict?.clues.get(s) : undefined), s === asked ? answer(verdict!, f, s) : '', s === last ? lookup(s, f) : '']);
  // What lies at the deposit address is in the open, with every bot.
  if (!state.practice && arrived() > 0n) rows.unshift(line(flat('down'), w.atAddress(inRecord({ amount: numberOf(arrived(), cashToken(l.chain)), symbol: CASH_SYMBOL })), w.now, [open(shortAddress(arrivedAt() ?? addressOf(false)))]));
  return `${part(w.record, w.amounts)}${state.practice && found.length ? `<p class="said">${w.findPractice}</p>` : ''}
    ${rows.length ? group([...rows, moreOf(found, shown)]) : `<div class="card">${past.length ? w.findHidden : l.bal.synced ? w.findNothing : sentences(t().home.syncing)}</div>`}
    ${helpers()}`;
}

/** The same below the page of an ordinary bot, which hides nothing. `have`: what the own side shows. Of an account in which nothing has happened yet it can only say why that is so. */
export function openPanel(l: Look, f: Findings, have: string[]): string {
  const w = t().eye;
  if (!isOwn(l)) return `<div class="card below">${w.whyOpen}</div>`;
  const past = inPublic(l.seen.past);
  const shown = newestOf(past, f);
  return `${have.length ? part(t().home.have, w.public) + group(have) : ''}${shown.length ? part(w.record, w.public) + group([...shown.map((s) => trace(s, true)), moreOf(past, shown)]) : ''}`;
}

/** What a judgement needs to know of an account. */
interface Account extends Pick<Balances, 'past' | 'guests'> {
  cash: number;
  practice: boolean;
}
const accountOf = ({ chain, bySymbol, past, guests }: Pick<Balances, 'chain' | 'bySymbol' | 'past' | 'guests'>): Account => ({ past, guests, practice: !!state.practice, cash: numberOf(bySymbol.get(CASH_SYMBOL) ?? 0n, cashToken(chain)) });
const around = ({ guests, practice }: Pick<Account, 'guests' | 'practice'>, marks?: Mark[]): Omit<Circumstances, 'plan'> => ({ marks, guests, practice });
const judge = (past: PublicStep[], f: Findings, guests?: Account['guests']) => assess(past, now(), around({ guests, practice: !!state.practice }, f.marks ?? undefined));

/** How easily a stranger could tell whose it is, in one line. All that it rests on is one tap away. `about`: the step that it stands below. */
function answer(v: Verdict, f: Findings, about: Step): string {
  const say = SHARED[state.lang].eye;
  // It may change with the count. As long as that is on its way, nothing is said.
  if (f.marks === undefined) return `<div class="row look told" aria-busy="true">${meter()}<span><b>${wait(8)}</b><small>${wait(6)}</small></span></div>`;
  const clue = v.clues.get(about);
  return `<button class="row look told" data-do="answer">${meter(v.uncounted ? undefined : v.level)}<span><b data-level="${v.level}">${say.head[saidOf(v)]}</b>${clue ? `<small>${cap(say.clue(clue))}</small>` : ''}</span>${icon('chev', 18)}</button>`;
}

/** Everything there is to say about the last trade or payment. */
export function answerSheet(l: Look, f: Findings): void {
  const v = judge(inPublic(l.seen.past), f, l.seen.guests);
  if (!v || v.about === 'now') return;
  const say = SHARED[state.lang].eye;
  const page = sheet(
    `<h2>${say.ask[v.about]}</h2>${judged(v)}${thoughts(...whysOf(v), v.more ? say.more(v.more) : '')}${wayBack(v)}${advice(v.level === 'hard' ? habitOf(v) : v.way, false)}
    ${inTheEnd()}`,
    say.ask[v.about],
  );
  page.acts({ counted: () => countedSheet(f, inPublic(l.seen.past)), tips: tipsSheet });
}
/** Where a stranger gets as far as a deposit, that may name nobody. Pretend money has come from nowhere. */
const onlyTheExchange = (v: Verdict): string => (!state.practice && v.level !== 'hard' && v.way.some((x) => x.earlier.kind === 'in') ? SHARED[state.lang].eye.from : '');

// ---------- on the own side: how well a trade would be hidden right now ----------

/** So long after money came in, the home screen says how well a trade would be hidden: until it is, and a while longer, for that is what somebody has waited for. */
const FRESH_MS = FORESEEN * 86_400_000;
/** When money last came in that a stranger can see. */
export const cameInAt = (l: Look): number | undefined => inPublic(l.seen.past).findLast((s) => s.kind === 'in' && inTheOpen(s))?.at;
export const isFresh = (at: number | undefined): boolean => at !== undefined && now() - at < FRESH_MS;

const placesNow = (a: Account, marks?: Mark[]): Place[] => placesOf(inPublic(a.past), now(), around(a, marks), a.cash);
/** About how many days it takes until a purchase for this much would be hidden. In practice others come at a press. */
function daysFor(a: Account, amount: number, marks?: Mark[]): number | undefined {
  const v = a.practice ? undefined : assess(inPublic(a.past), now(), { ...around(a, marks), plan: { kind: 'trade', paid: { symbol: CASH_SYMBOL, amount } } });
  return v && daysUntil(v, marks, inPublic(a.past));
}
/** In practice: so much each of the others is to put in next. It begins with a usual purchase, and the next time it is more. */
export function sumToJoin(l: Look, marks?: Mark[]): number | undefined {
  const places = placesNow(accountOf(l.seen), marks);
  return nextOf(places, ROUND_AMOUNTS[1]) ?? nextOf(places);
}

/** How well purchases of all kinds of sums would be hidden right now. `large`: for whoever has asked. */
function chartOf(places: Place[], large = false): string {
  const w = t().eye;
  const said = places.map(({ amount, level, others, uncounted }) => w.column(`${amount} ${CASH_SYMBOL}`, others === undefined ? '' : w.people(others), uncounted ? w.unknown : w.countedAs[level][1])).join('. ');
  return chart(places, large ? said : undefined);
}

const card = (inside: string, more = ''): string => `<button id="stand" class="card stand${more}" data-do="stand">${inside}</button>`;
/** Up to which sum a trade would be hidden that is made right now, sum by sum, and when the next one will be. It grows from day to day, so the waiting can be watched instead of only being told of. */
function standing(a: Account, marks: Mark[] | undefined, later = ''): string {
  const w = t().eye;
  const places = placesNow(a, marks);
  if (!places.length) return '';
  const { hard, possible, uncounted } = reachOf(places);
  // Only the number of the others could tell, and nobody has counted them for this person, or nobody knows yet who they are. A press finds out, or says so. Empty columns would look like "not hidden at all".
  if (!possible && uncounted) return card(`${icon('blind')}<b>${w.countThem}</b>${icon('chev', 18)}`, ' unasked');
  const level = hard ? 'hard' : possible ? 'possible' : 'easy';
  const next = nextOf(places);
  const days = next === undefined ? undefined : daysFor(a, next, marks);
  const below = days === undefined ? later : (days > FORESEEN ? w.notSoon : w.soon)(`${next} ${CASH_SYMBOL}`, SHARED[state.lang].span(days));
  return card(`<span class="name">${w.ifNow}</span>${icon('chev', 18)}<b data-level="${level}">${w.reach[level](`${hard || possible} ${CASH_SYMBOL}`)}</b>${chartOf(places)}${below && `<small>${below}</small>`}`);
}
/** `marks`: missing when nobody has counted the others yet. Without an account to look at, it is still being read. Without cash there is nothing to buy with. */
export function standingNow(l?: Look, marks?: Mark[]): string {
  // Without a bot and with real money nobody has counted, so it will be a question, and nothing is to jump when it comes.
  if (!l) return (withBot || state.practice ? card(`<span class="name">${wait(7)}</span>${icon('chev', 18)}<b>${wait(9)}</b><span class="sums">${'<span><i></i>&nbsp;</span>'.repeat(5)}</span>`) : card(`${icon('blind')}<b>${wait(12)}</b>${icon('chev', 18)}`, ' unasked')).replace('<button ', '<button disabled ');
  const a = accountOf(l.seen);
  return a.cash < 1 ? '' : standing(a, marks);
}
/** The same right after money came in, before the account shows it. `marks`: missing where nobody has counted the others yet. */
export const standingAfter = (came: Step, marks?: Mark[]): string => standing(withStep(came), marks, t().eye.later);
export const explainAfter = (came: Step, marks?: Mark[]): void => standSheet(withStep(came), { marks });
/** The account as it will be read in a moment. */
function withStep(came: Step): Account {
  const seen = lastLook()?.seen;
  const a = seen ? accountOf(seen) : { past: [], cash: 0, practice: !!state.practice };
  return a.past.some((s) => s.hash === came.hash) ? a : { ...a, past: [...a.past, came], cash: a.cash + (came.got?.symbol === CASH_SYMBOL ? came.got.amount : 0) };
}

/** Everything there is to say about that. `better`: what can be done to be hidden better, while that helps, or that it is done already. */
function standSheet(a: Account, f: Findings, better?: { text: string; act?: () => unknown }): void {
  const marks = f.marks ?? undefined;
  const places = placesNow(a, marks);
  const v = assess(inPublic(a.past), now(), { ...around(a, marks), plan: { kind: 'trade' } });
  if (!places.length || !v) return;
  const w = t().eye;
  const say = SHARED[state.lang].eye;
  const reach = reachOf(places);
  const [head, rest] = say.upTo(reach);
  const next = nextOf(places);
  const days = next === undefined ? undefined : daysFor(a, next, marks);
  // A column that is full and still not black: there it is not the others that decide.
  const like = places.find((p) => p.asPut);
  // Nor do they minutes after the money came in, or while nobody can count.
  const [why, depends] = v.way[0]?.tie.clue === 'soon' || v.others === undefined ? whysOf(v) : ['', onlyTheExchange(v)];
  const when = days === undefined ? '' : `<b>${(days > FORESEEN ? w.longFor : w.hiddenIn)(`${next} ${CASH_SYMBOL}`, SHARED[state.lang].span(days))}</b> ${w.once}`;
  const page = sheet(
    `<h2>${w.countThem}</h2><p class="level" data-level="${reach.hard ? 'hard' : reach.possible ? 'possible' : 'easy'}">${head}</p>${rest && `<p>${rest}</p>`}${v.others === undefined ? '' : `${chartOf(places, true)}<p class="tiny sub">${[w.columns(FEW), v.joined ? w.pretended : '', v.partly ? say.partly : '', like ? say.asPut(like.amount) : ''].filter(Boolean).join(' ')}${places.some((p) => p.uncounted) ? `<br>${w.dash}` : ''}</p>`}
    ${thoughts(why, when, depends)}${inTheEnd()}${!better ? '' : `<div class="foot stick">${better.act ? pill('better', better.text) : `<div class="notices">${note('bell', better.text, { sub: w.waitsSub })}</div>`}</div>`}`,
    w.countThem,
  );
  page.acts({ counted: () => countedSheet(f, inPublic(a.past)), tips: tipsSheet });
  if (better?.act)
    page.on('better', () => {
      page.close();
      return better.act!();
    });
}
/** The same for the account as it stands on the home screen. */
export const explainNow = (l: Look, f: Findings, better?: Parameters<typeof standSheet>[2]): void => standSheet(accountOf(l.seen), f, better);

/** No count of the others could change this answer: they would not help, or those that practice has let come are enough by themselves. A few hours are called soon only where nobody could count them. */
const isCertain = ({ level, way, joined }: Verdict): boolean => (level === 'hard' && !!joined) || (level === 'easy' && way.every(({ tie }) => tie.clue !== 'soon' || tie.minutes < SOON));
/** Whether a stranger could easily tell who made the last trade. While nobody has counted the others, or as long as nobody knows who they are, only if no count could change that. */
export function giveaway(l: Look, marks?: Mark[]): boolean {
  const verdict = judge(inPublic(l.seen.past), { marks }, l.seen.guests);
  return verdict?.about === 'trade' && verdict.level === 'easy' && isCertain(verdict);
}

/** A step before it is made: how easily a stranger could tell that it is this person's, and what would be better. */
export interface Foresight {
  /** Two short lines that lead to the rest. */
  html: string;
  better: Better;
  /** With pretend money: so much each of the others is to put in for that. */
  join?: number;
  /** For the receipt, when the step is done. */
  found?: Found;
  /** Everything there is to say about it. */
  explain: () => void;
}

/**
 * Stands with what others will see, while there is still time to think again. Nothing when no
 * money is known to have come in and no number stands in two records: then there is nothing to
 * hold the step against. `counted`: missing while the others are still being counted. Then it is
 * said at once what no count could change, and nothing else.
 */
export function foretell(bal: Balances, plan: Pick<Step, 'kind' | 'paid' | 'got' | 'pieces'>, practice: boolean, counted: { marks?: Mark[] } | undefined): Foresight | undefined {
  const [a, marks] = [{ ...accountOf(bal), practice }, counted?.marks];
  const verdict = assess(inPublic(a.past), now(), { ...around(a, marks), plan })!;
  const { level, way, twin, unsure, since, joined, uncounted } = verdict;
  if ((!way.length && !twin) || (!counted && !isCertain(verdict))) return undefined;
  const say = SHARED[state.lang].eye;
  const unreal = practice ? say.unreal(verdict) : '';
  const better = betterThan(verdict, counted && plan.kind === 'trade' ? placesNow(a, marks) : []);
  const join = practice && better.wait ? toJoin(verdict) : undefined;
  // The bot can only count for somebody whose account it watches, and it needs to be asked once.
  const canWait = withBot && botWatches() && !state.me?.waiting;
  const [head, why] = say.short(verdict);
  return {
    html: `<button class="short" data-do="explain">${way.length && !uncounted ? meter(level) : ''}<span>${unreal && `<small>${unreal}</small>`}<b data-level="${level}">${way.length && !unreal ? say.still[saidOf(verdict)] : head}</b>${why && `<small>${why}</small>`}</span>${icon('chev', 18)}</button>`,
    // With pretend money nobody has to wait: others come at a press, as long as that changes something.
    better: { less: better.less, wait: better.wait && (practice ? join !== undefined : canWait) },
    join,
    found: way.length ? { level, unsure, since, joined, ...(uncounted && { uncounted: true }) } : undefined,
    explain: () => {
      const w = t().eye;
      // A number that stands in two records is worth a word, even if it leads to nobody yet.
      const same = twin && level !== 'easy' ? [twin] : [];
      const by = [...(level === 'hard' ? [] : way), ...same, ...habitOf(verdict)];
      const days = practice ? undefined : daysUntil(verdict, marks, inPublic(a.past));
      const [why, depends] = whysOf(verdict);
      const page = sheet(
        `<h2>${w.could}</h2>${unreal && `<p class="said">${unreal}</p>`}${way.length ? judged(verdict) : ''}
        ${thoughts([why, ...same.map(say.twin)].filter(Boolean).join(' '), days === undefined ? '' : `<b>${SHARED[state.lang].hardIn(days)}</b> ${w.once}`, depends)}${wayBack(verdict)}${by.length ? advice(by, true, days) : ''}${inTheEnd()}`,
        w.could,
      );
      page.acts({ counted: () => countedSheet({ marks }, inPublic(a.past)), tips: tipsSheet });
    },
  };
}
/** The same while the others are still being counted: as many lines as there will be, so that nothing below them moves. */
export const foretelling = (practice: boolean): string => `<div class="short">${meter()}<span>${practice ? `<small>${wait(12)}</small>` : ''}<b>${wait(9)}</b><small>${wait(14)}</small></span></div>`;

// ---------- finding out ----------

/** Finds out what the panel cannot know by itself: how many others there are. `changed` is called when something new is known. */
export async function countOthers(l: Look, f: Findings, changed: () => void): Promise<void> {
  const marks = await countNow(l.chain, !!state.practice).catch((e) => {
    log(`money in AnomaPay: ${raw(e)}`);
    return null;
  });
  if (marks === f.marks) return;
  f.marks = marks;
  changed();
}

/** Whether the own deposit address stands in the public record of that trade. Fails when nobody could say. */
async function isIn(hash: string): Promise<boolean> {
  if (!botLooks()) return foundIn(hash, state.wallet!.depositAddresses);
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
