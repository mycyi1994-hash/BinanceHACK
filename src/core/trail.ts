// What an account has done, written down the way the public record would show it: what was paid
// and what came back, never whose it was. The stranger's view and the list of past trades are
// both made from this, in the bot and on the phone.
//
// The second half asks what a stranger could make of it. They start at an address (a deposit, or
// a payment to an ordinary address) and go from step to step: this trade came two minutes after
// that deposit, and what was sold there is what was bought here. A chain is as strong as its links.
import { type Leg, CASH_SYMBOL } from './config.js';
import { type Mark, type Stretch, around } from './crowd.js';
import { ALONE, CLUES, type Given, type Level, RECORDS_PER_DEPOSIT, RECORDS_PER_TRADE, SOON, type Tie, ableToGive, amountTie, mostTie, restTie, timeTie } from './hiding.js';

export interface Step {
  /**
   * `in`: money came in. `out`: money left. With an ordinary address at the other end both are in
   * the open; with another AnomaPay account neither is. The account's own records do not tell
   * which it was, so a screen has to say "may be in the open" where it does not know better.
   */
  kind: 'in' | 'trade' | 'out';
  at: number;
  paid?: Leg;
  /** What was paid includes AnomaPay's fee: that is all the account's own records tell. */
  withFee?: boolean;
  got?: Leg;
  /** Of a practice sale: what the coins had cost. A real account works that out from all its records, see `costOfSold`. */
  cost?: number;
  /** The transaction on BNB Chain, when it is known. */
  hash?: string;
  /** Of money that came in or left, when it is known: whether an ordinary address is at the other end, in the open. */
  open?: boolean;
  /** Hidden records of own steps between this one and the next that the list has forgotten. */
  gone?: number;
}

/** How many steps are kept. Older ones are forgotten. */
const KEEP = 30;

const recordsOf = (s: Step) => (s.kind === 'in' ? RECORDS_PER_DEPOSIT : RECORDS_PER_TRADE);

/** The newest steps, in order of time. */
export function recent(steps: Step[], keep = KEEP): Step[] {
  const all = [...steps].sort((a, b) => a.at - b.at);
  const kept = all.slice(-keep);
  // How well a trade is hidden is judged from the last money that came in, however long ago that was.
  const last = kept.some((s) => s.kind === 'in') ? undefined : all.findLast((s) => s.kind === 'in');
  if (!last) return kept;
  const forgotten = all.slice(all.indexOf(last) + 1, 1 - keep).reduce((n, s) => n + recordsOf(s), last.gone ?? 0);
  return [{ ...last, ...(forgotten && { gone: forgotten }) }, ...kept.slice(1)];
}

/** Takes in more steps. One that the trail knows already, perhaps only by half, is replaced. */
export function remember(trail: Step[] | undefined, ...steps: Step[]): Step[] {
  const again = new Set(steps.map((s) => s.hash));
  return recent([...(trail ?? []).filter((s) => !s.hash || !again.has(s.hash)), ...steps]);
}

/**
 * What the account did, by its own records, that its trail does not know yet, or knows only by half:
 * as something that came in although something was paid for it, or as something that left although
 * something came back. A full trail has dropped what is older than it.
 */
export function missingIn(trail: Step[], steps: Step[]): Step[] {
  const known = new Map(trail.map((s) => [s.hash, s]));
  const since = (trail.length < KEEP ? undefined : trail[1]?.at) ?? -Infinity;
  const half = (s: Step, before: Step) => (s.paid && !before.paid) || (s.got && !before.got);
  return steps.filter((s) => s.at > since && (!known.has(s.hash) || half(s, known.get(s.hash)!)));
}

export const sideOf = (s: Step): 'buy' | 'sell' => (s.paid?.symbol === CASH_SYMBOL ? 'buy' : 'sell');
export const lastTrade = (trail: Step[]): Step | undefined => trail.findLast((s) => s.kind === 'trade');

/** Whether the public record shows this step with its amounts. Money that goes from one AnomaPay account to another leaves nothing to read. */
export const inTheOpen = (s: Step): boolean => s.kind === 'trade' || s.open !== false;
/** A step that names an ordinary address: it is where a stranger's search begins, or ends. */
const names = (s: Step) => s.kind !== 'trade';
/** Money came in or left, and nobody knows whether an ordinary address was at the other end. With another AnomaPay account there, a stranger sees nothing of it. */
export const isUnsure = (s: Step): s is Step & { kind: 'in' | 'out' } => names(s) && s.open === undefined;

/** The time that stands with a step may be the moment the bot heard of it, a little after the chain. */
const LAG = 120_000;

/**
 * Hidden records that other people added between two moments, going by the marks: never more than
 * there were, and nothing where the marks do not tell. `own`: the own steps that are on the chain.
 */
export function company(marks: Mark[], from: number, to: number, own: Step[]): number | undefined {
  // Nothing is known of the time since the newest mark.
  const { inner, outer } = around(marks, from, Math.min(to, marks.at(-1)!.at));
  const added = ([a, b]: Stretch) => b.total - a.total;
  /** The own records in it. `wide`: also those of steps that may lie just outside, or just inside. */
  const mine = ([a, b]: Stretch, wide: number) => own.reduce((n, s) => (s.at > a.at - wide && s.at <= b.at + wide ? n + recordsOf(s) : n), 0);
  /** The forgotten ones that may lie in it. */
  const lost = ([a, b]: Stretch) => own.reduce((n, s, i) => (s.gone && b.at > s.at && a.at < (own[i + 1]?.at ?? Infinity) ? n + s.gone : n), 0);
  if (inner) return Math.max(0, added(inner) - mine(inner, LAG) - lost(inner));
  // Too short a time to hold two marks. But where next to nothing was added around it, next to nothing was within it.
  return outer && added(outer) - mine(outer, -LAG) < ALONE ? 0 : undefined;
}

/** By how much a step changed what the account has of a coin. */
const change = (s: Step, symbol: string) => (s.got?.symbol === symbol ? s.got.amount : 0) - (s.paid?.symbol === symbol ? s.paid.amount : 0);
/** Of every coin: what the steps add up to. */
export const addedUp = (steps: Step[]) => (symbol: string): number => steps.reduce((n, s) => n + change(s, symbol), 0);

/**
 * How much of a coin all others together had in AnomaPay at a moment, going by the marks: what lay
 * there without one's own. `have`: what is one's own now. `own`: the own steps that are on the chain.
 */
export function othersHad(marks: Mark[], symbol: string, at: number, own: Step[], have: number): number | undefined {
  const told = marks.filter((m) => m.there?.[symbol] !== undefined);
  // The one before and the one after know it best, and the one that says less is believed.
  const rests = [told.findLast((m) => m.at <= at), told.find((m) => m.at >= at)].flatMap((m) => {
    const all = m?.there?.[symbol];
    if (!m || all === undefined) return [];
    // A step that may lie just before or just after the mark is counted the way that leaves less to the others.
    const since = own.filter((s) => s.at - LAG > m.at || (s.at > m.at && change(s, symbol) < 0));
    const mine = have - addedUp(since)(symbol);
    const rest = all - mine;
    // There cannot lie less than one's own. Whoever says so is mistaken, and then nothing is known.
    return rest < -0.01 * mine ? [] : [Math.max(0, rest)];
  });
  return rests.length ? Math.min(...rests) : undefined;
}

/** Two steps, and what ties the later one to the earlier one. */
export interface Link {
  later: Step;
  earlier: Step;
  tie: Tie;
}

type Others = (from: number, to: number) => number | undefined;
/** How much of a coin all others had there at a moment. */
type Rest = (symbol: string, at: number) => number | undefined;
/** How many others can have given what this step gave, at most. */
const ableAt = ({ paid, at }: Step, rest: Rest): number | undefined => {
  const all = paid && rest(paid.symbol, at);
  return all === undefined ? undefined : ableToGive(paid!.amount, all);
};
const sum = (legs: Array<Leg | undefined>) => legs.reduce((n, l) => n + (l?.amount ?? 0), 0);
const cashIn = (s: Step) => [s.paid, s.got].find((l) => l?.symbol === CASH_SYMBOL)?.amount;

/** Everything in the public record that ties a step to the ones before it. */
function linksOf(s: Step, before: Step[], others: Others, had: Rest): Link[] {
  const found: Link[] = [];
  const link = (earlier: Step | undefined, tieOf: (minutes: number) => Omit<Tie, 'minutes'> | undefined) => {
    if (!earlier || !inTheOpen(earlier)) return;
    const minutes = Math.max(0, Math.round((s.at - earlier.at) / 60_000));
    const tie = tieOf(minutes);
    if (tie) found.push({ later: s, earlier, tie: { minutes, ...tie } });
  };

  // When it was. Money comes in to be traded, and leaves after a trade: with nobody else there, that is enough.
  const seen = before.filter(inTheOpen);
  link(seen.at(-1), (minutes) => (minutes < SOON ? { level: 'easy', clue: 'soon', others: others(seen.at(-1)!.at, s.at) } : undefined));
  const waited = (from: Step | undefined) => link(from, (minutes) => timeTie(minutes, others(from!.at, s.at)));
  if (s.kind !== 'in') waited(seen.findLast((a) => a.kind === 'in'));
  if (s.kind === 'out') waited(seen.findLast((a) => a.kind === 'trade'));

  // How much it was, held against each step that brought this coin, and against all that came in since some of it was last given away.
  if (!s.paid) return found;
  const { symbol, amount } = s.paid;
  const given: Given = { amount, cash: cashIn(s), coin: symbol !== CASH_SYMBOL, withFee: s.withFee };
  const brought = before.filter((a) => a.got?.symbol === symbol);
  const gave = before.filter((a) => a.paid?.symbol === symbol);
  const sinceGiven = brought.filter((a) => a.at > (gave.at(-1)?.at ?? -Infinity));
  for (const group of [...brought.map((a) => [a]), sinceGiven]) {
    const tie = amountTie(given, sum(group.map((a) => a.got)));
    for (const a of group) link(a, () => tie);
  }
  const rest = gave.length ? restTie(given, sum(brought.map((a) => a.got)) - sum(gave.map((a) => a.paid)), gave.length) : undefined;
  // Many people trade in cash, so sums that happen to fit are common there. In one coin there are few.
  if (rest) for (const a of [...brought, ...gave]) link(a, () => ({ ...rest, level: symbol === CASH_SYMBOL ? 'possible' : 'easy' }));
  if (symbol !== CASH_SYMBOL) for (const a of brought) link(a, () => ({ level: 'possible', clue: 'coin' }));

  // Who else can have had that much? Somebody who has more than all others together gave himself away when it came in, too.
  const able = ableAt(s, had);
  const most = able === undefined ? undefined : mostTie(able);
  if (most) {
    const open = brought.filter(inTheOpen);
    const enough = (group: Step[]) => group.length > 0 && sum(group.map((a) => a.got)) >= Math.min(amount, had(symbol, s.at)!);
    const [put, traded] = [open.filter((a) => a.kind === 'in'), open.filter((a) => a.kind !== 'in')];
    const groups = [put, ...traded.map((a) => [a])].filter(enough);
    for (const a of (groups.length ? groups : [open].filter(enough)).flat()) link(a, () => most);
  }
  return found;
}

interface Trail {
  /** The step in question. */
  asked: Step;
  level: Level;
  /** The links from the step in question to one that names an address. Empty when no such step is known. */
  way: Link[];
  /** For a step that a stranger can easily tie to one with an address: what leads from it to an earlier one. */
  clues: Map<Step, Link>;
  /** One and the same person made the step in question and this other one: the same number stands in both, or nobody else has that much. That can be seen even where it leads to no address. */
  twin?: Link;
  /** How many trades besides those on the way are easily tied, too. */
  more: number;
  /** So many others can have had what was given in the step in question, at most. Nothing when nobody could tell. */
  able?: number;
}

const strength = ({ tie }: Link) => ({ easy: 0, possible: 10, hard: 20 })[tie.level] + CLUES.indexOf(tie.clue);

/** Goes from a step to the next as a stranger would, until one names an address. `steps`: in order of time. */
export function follow(steps: Step[], asked: Step, others: Others, had: Rest = () => undefined): Trail {
  const links = steps.flatMap((s, i) => (inTheOpen(s) ? linksOf(s, steps.slice(0, i), others, had) : [])).sort((a, b) => strength(a) - strength(b));
  const at = new Map<Step, Link[]>(steps.map((s) => [s, []]));
  for (const l of links) for (const s of [l.later, l.earlier]) at.get(s)!.push(l);
  const beyond = (l: Link, s: Step) => (l.later === s ? l.earlier : l.later);

  /** The steps that can be reached from some over easy links alone. */
  const easyFrom = (start: Step[]): Set<Step> => {
    const reached = new Set(start);
    for (const s of reached) for (const l of at.get(s)!) if (l.tie.level === 'easy') reached.add(beyond(l, s));
    return reached;
  };
  /** The shortest way to an address with at most so many guesses among its links. More than one guess is no way. */
  const wayWith = (guesses: number): Link[] | undefined => {
    const ways: Array<{ s: Step; left: number; way: Link[] }> = [{ s: asked, left: guesses, way: [] }];
    /** Each step, and with how many guesses left one has been there. */
    const been = new Set([`${steps.indexOf(asked)} ${guesses}`]);
    for (const { s, left, way } of ways) {
      if (s !== asked && names(s)) return way;
      for (const l of at.get(s)!) {
        const [next, rest] = [beyond(l, s), left - { easy: 0, possible: 1, hard: 2 }[l.tie.level]];
        const there = `${steps.indexOf(next)} ${rest}`;
        if (rest < 0 || been.has(there)) continue;
        been.add(there);
        ways.push({ s: next, left: rest, way: [...way, l] });
      }
    }
    return undefined;
  };

  const exposed = easyFrom(steps.filter((s) => inTheOpen(s) && names(s)));
  const clues = new Map<Step, Link>();
  for (const l of links) if (l.tie.level === 'easy' && exposed.has(l.later) && !clues.has(l.later)) clues.set(l.later, l);
  const verdict = (level: Level, way: Link[]): Trail => {
    for (const l of way) if (l.tie.level !== 'hard') clues.set(l.later, l);
    const told = new Set([asked, ...way.flatMap((l) => [l.later, l.earlier])]);
    const twin = at.get(asked)!.find((l) => l.tie.level === 'easy' && (l.tie.clue === 'number' || l.tie.clue === 'most'));
    return { asked, level, way, clues, twin, more: [...exposed].filter((s) => s.kind === 'trade' && !told.has(s)).length, able: ableAt(asked, had) };
  };

  const easy = wayWith(0);
  if (easy) return verdict('easy', easy);
  const guess = wayWith(1);
  if (guess) return verdict('possible', guess);
  // Only the crowd stands between. Of all steps that are as good as this one, the least hidden counts.
  const company = [...easyFrom([asked])].flatMap((s) => at.get(s)!).filter((l) => l.tie.clue === 'crowd');
  const [least] = company.sort((a, b) => a.tie.others! - b.tie.others!);
  return least ? verdict('hard', [least]) : verdict('possible', []);
}

export interface Verdict extends Trail {
  /** `trade`, `payment`: about the last one. `now`: nothing was done since money came in, or a step is only being thought of. */
  about: 'trade' | 'payment' | 'now';
  /** The answer rests on money that came in, or left, in a way that is seen only if an ordinary address was at the other end. */
  unsure: Array<'in' | 'out'>;
  /** Money came in from another AnomaPay account, where nobody can see it. When it was put into that one, its past here does not say. */
  within?: boolean;
  /** So many minutes before the step in question money last came in, unless that is what gives it away. */
  since?: number;
}

/** As much of a verdict as is worth keeping: how easily, whether that depends on what was at the other end of the money, and how long that had been in. */
export type Found = Pick<Verdict, 'level' | 'unsure' | 'since'>;

export interface Circumstances {
  /** How many hidden records there were at certain moments. */
  marks?: Mark[];
  /** The trail is one of practice: nothing of it is among the records that were counted. */
  practice?: boolean;
  /** A step that is only being thought of: the question is about it, whatever was done before. */
  plan?: Pick<Step, 'kind' | 'paid' | 'got'>;
  /** What the account has of a coin now. Left out: what its steps add up to. */
  have?: (symbol: string) => number;
}

/** What would be better than a step that can easily be tied to the person, or to an earlier step. `wait`: the same at another time. `less`: not quite all there is. */
export type Better = 'wait' | 'less';
export function betterThan({ level, way, twin }: Verdict): Better | undefined {
  const link = level === 'easy' ? way[0] : twin;
  if (!link) return undefined;
  const { clue, part } = link.tie;
  if (clue === 'number') return part === 1 || part === 'rest' ? 'less' : undefined;
  // Neither helps somebody who has more than all others together.
  return clue === 'most' ? undefined : 'wait';
}

/** Further back a phone does not look. */
const FAR = 300;

/** How easily could a stranger tie the last trade, or a step that is being thought of, to an address of this person? */
export function assess(trail: Step[], now: number, { marks, practice, plan, have = addedUp(trail) }: Circumstances = {}): Verdict | undefined {
  const steps = recent(trail, FAR);
  const open = steps.filter(inTheOpen);
  if (!plan && open.length === 0) return undefined;
  const later = open.slice(open.findLastIndex((s) => s.kind === 'in') + 1);
  const last = plan ? undefined : (lastTrade(later) ?? later.at(-1));
  const asked: Step = last ?? { kind: 'trade', ...plan, at: now };
  // Nothing of a practice is among what was counted.
  const real = practice ? [] : steps;
  const others: Others = (from, to) => marks && company(marks, from, to, real);
  const had: Rest = (symbol, at) => marks && othersHad(marks, symbol, at, real, practice ? 0 : have(symbol));
  const found = follow(last ? steps : [...steps, asked], asked, others, had);
  const past = [...found.way.flatMap((l) => [l.earlier, l.later]), asked].filter((s) => s !== asked || last);
  const unsure = practice ? [] : (['in', 'out'] as const).filter((kind) => past.some((s) => s.kind === kind && isUnsure(s)));
  const within = steps.some((s) => s.kind === 'in' && s.open === false);
  const put = steps.findLast((s) => s.kind === 'in' && s.at <= asked.at);
  const since = put && !found.way.some((l) => l.tie.clue === 'soon' && l.earlier === put) ? Math.round((asked.at - put.at) / 60_000) : undefined;
  return { about: !last ? 'now' : last.kind === 'trade' ? 'trade' : 'payment', unsure, within, since, ...found };
}
