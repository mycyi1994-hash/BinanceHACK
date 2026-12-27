// What an account has done, written down the way the public record would show it: what was paid
// and what came back, never whose it was. The stranger's view and the list of past trades are
// both made from this, in the bot and on the phone.
//
// The second half asks what a stranger could make of it. They start at an address (a deposit, or
// a payment to an ordinary address) and go from step to step: this trade came two minutes after
// that deposit, and what was sold there is what was bought here. A chain is as strong as its links.
import { type Way, addedUp, counterOf, daysFor, othersHad } from './company.js';
import { type Leg, CASH_SYMBOL } from './config.js';
import type { Mark } from './crowd.js';
import { CLUES, FEW, type Given, HABIT, type Level, MANY_PIECES, SCALE, SOON, type Tie, ableToGive, amountTie, isAsMuch, mostTie, restTie, timeTie } from './hiding.js';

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
  /** So many of the account's hidden records were used up in it, where that is more than one. Everybody can see how many, but not whose. */
  pieces?: number;
  /** Of a practice sale: what the coins had cost. A real account works that out from all its records, see `costOfSold`. */
  cost?: number;
  /** The transaction on BNB Chain, when it is known. */
  hash?: string;
  /** Of money that came in or left, when it is known: whether an ordinary address is at the other end, in the open. */
  open?: boolean;
  /** So many own steps lay between this one and the next, and the list has forgotten them. */
  gone?: number;
}

/** How many steps are kept. Older ones are forgotten. */
const KEEP = 30;

/** The newest steps, in order of time. */
export function recent(steps: readonly Step[], keep = KEEP): Step[] {
  const all = [...steps].sort((a, b) => a.at - b.at);
  const kept = all.slice(-keep);
  // How well a trade is hidden is judged from the last money that came in, however long ago that was.
  const last = kept.some((s) => s.kind === 'in') ? undefined : all.findLast((s) => s.kind === 'in');
  if (!last) return kept;
  const forgotten = all.slice(all.indexOf(last) + 1, 1 - keep).length + (last.gone ?? 0);
  return [{ ...last, ...(forgotten && { gone: forgotten }) }, ...kept.slice(1)];
}

/** Takes in more steps. One that the trail knows already, perhaps only by half, is replaced. */
export function remember(trail: readonly Step[] | undefined, ...steps: Step[]): Step[] {
  const again = new Set(steps.map((s) => s.hash));
  return recent([...(trail ?? []).filter((s) => !s.hash || !again.has(s.hash)), ...steps]);
}

/**
 * What the account did, by its own records, that its trail does not know yet, or knows only by half:
 * as something that came in although something was paid for it, or as something that left although
 * something came back. A full trail has dropped what is older than it.
 */
export function missingIn(trail: readonly Step[], steps: readonly Step[]): Step[] {
  const known = new Map(trail.map((s) => [s.hash, s]));
  const since = (trail.length < KEEP ? undefined : trail[1]?.at) ?? -Infinity;
  const half = (s: Step, before: Step) => (s.paid && !before.paid) || (s.got && !before.got);
  return steps.filter((s) => s.at > since && (!known.has(s.hash) || half(s, known.get(s.hash)!)));
}

export const sideOf = (s: Step): 'buy' | 'sell' => (s.paid?.symbol === CASH_SYMBOL ? 'buy' : 'sell');
export const lastTrade = (trail: readonly Step[]): Step | undefined => trail.findLast((s) => s.kind === 'trade');

/** Whether the public record shows this step with its amounts. Money that goes from one AnomaPay account to another leaves nothing to read. */
export const inTheOpen = (s: Step): boolean => s.kind === 'trade' || s.open !== false;
/** A step that names an ordinary address: it is where a stranger's search begins, or ends. */
const names = (s: Step) => s.kind !== 'trade';
/** Money came in or left, and nobody knows whether an ordinary address was at the other end. With another AnomaPay account there, a stranger sees nothing of it. */
export const isUnsure = (s: Step): s is Step & { kind: 'in' | 'out' } => names(s) && s.open === undefined;

/** Two steps, and what ties the later one to the earlier one. */
export interface Link {
  later: Step;
  earlier: Step;
  tie: Tie;
}

/** So many times others have put in this much between two moments. For a payment it is `either`: put in or paid out. */
type Others = (from: number, to: number, leg: Leg, way: Way) => number | undefined;
/** How much of a coin all others had there at a moment. */
type Rest = (symbol: string, at: number) => number | undefined;
/** How many others can have given what this step gave, at most. */
const ableAt = ({ paid, at }: Step, rest: Rest): number | undefined => {
  const all = paid && rest(paid.symbol, at);
  return all === undefined ? undefined : ableToGive(paid!.amount, all);
};
const sum = (legs: Array<Leg | undefined>) => legs.reduce((n, l) => n + (l?.amount ?? 0), 0);
const cashIn = (s: Step): Leg | undefined => [s.paid, s.got].find((l) => l?.symbol === CASH_SYMBOL);
/** How much somebody must have there to have made this step: the cash in it, or else what was given. */
const worthOf = (s: Step): Leg | undefined => cashIn(s) ?? s.paid;
/** Who puts money in can make a trade. A payment to an ordinary address is also one of all those that others make. */
const wayOf = (s: Step): Way => (s.kind === 'out' ? 'either' : 'in');

/** What a step gives, as somebody looks at it who holds amounts against each other. */
const givenIn = (s: Step): Given => ({ amount: s.paid!.amount, cash: cashIn(s)?.amount, coin: s.paid!.symbol !== CASH_SYMBOL, withFee: s.withFee });
/** The same coin for the same amount. Only a trade has both sides. */
const isSameTrade = (a: Step, b: Step): boolean => !!a.paid && a.paid.symbol === b.paid?.symbol && !!a.got && a.got.symbol === b.got?.symbol && isAsMuch(givenIn(a), givenIn(b));

/** Everything in the public record that ties a step to the ones before it. */
function linksOf(s: Step, before: readonly Step[], others: Others, had: Rest): Link[] {
  const found: Link[] = [];
  const link = (earlier: Step | undefined, tieOf: (minutes: number) => Omit<Tie, 'minutes'> | undefined) => {
    if (!earlier || !inTheOpen(earlier)) return;
    const minutes = Math.max(0, Math.round((s.at - earlier.at) / 60_000));
    const tie = tieOf(minutes);
    if (tie) found.push({ later: s, earlier, tie: { minutes, ...tie } });
  };

  // When it was. Money comes in to be traded, and leaves after a trade: where nobody else has put in as much meanwhile, that is enough.
  const seen = before.filter(inTheOpen);
  const worth = worthOf(s);
  const since = (from: Step) => worth && others(from.at, s.at, worth, wayOf(s));
  link(seen.at(-1), (minutes) => (minutes < SOON ? { level: 'easy', clue: 'soon', others: since(seen.at(-1)!) } : undefined));
  const waited = (from: Step | undefined) => link(from, (minutes) => timeTie(minutes, since(from!)));
  if (s.kind !== 'in') waited(seen.findLast((a) => a.kind === 'in'));
  if (s.kind === 'out') waited(seen.findLast((a) => a.kind === 'trade'));
  const { pieces = 0 } = s;
  if (pieces >= MANY_PIECES) link(seen.findLast((a) => a.kind === 'in'), () => ({ level: 'possible', clue: 'pieces', pieces }));

  // The same again and again is one person's, as every scheduled buy is.
  const same = before.filter((a) => isSameTrade(a, s));
  if (same.length >= HABIT) for (const a of same) link(a, () => ({ level: 'possible', clue: 'habit', times: same.length }));

  // How much it was, held against each step that brought this coin, and against all that came in since some of it was last given away.
  if (!s.paid) return found;
  const { symbol, amount } = s.paid;
  const given = givenIn(s);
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
  /** Several earlier trades were the same: this coin for this amount. That is one person's, even where it leads to nobody. */
  habit?: Link;
  /** How many trades besides those on the way are easily tied, too. */
  more: number;
}

const strength = ({ tie }: Link) => ({ easy: 0, possible: 10, hard: 20 })[tie.level] + CLUES.indexOf(tie.clue);

const strongestFirst = (links: Link[]): Link[] => links.sort((a, b) => strength(a) - strength(b));
/** Everything that ties these steps to each other, the strongest first. `steps`: in order of time. */
const linksAmong = (steps: readonly Step[], others: Others, had: Rest): Link[] => strongestFirst(steps.flatMap((s, i) => (inTheOpen(s) ? linksOf(s, steps.slice(0, i), others, had) : [])));

/** Goes from a step to the next as a stranger would, until one names an address. `steps`: in order of time. `links`: what ties them to each other, where that is known already. */
export function follow(steps: readonly Step[], asked: Step, others: Others, had: Rest = () => undefined, links: readonly Link[] = linksAmong(steps, others, had)): Trail {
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
    const habit = at.get(asked)!.find((l) => l.later === asked && l.tie.clue === 'habit');
    return { asked, level, way, clues, twin, habit, more: [...exposed].filter((s) => s.kind === 'trade' && !told.has(s)).length };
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
  /** Of a step that is only being thought of: how well it would be hidden once enough others have put in as much. */
  waited?: Level;
  /** So many times others have put in as much since money last came in, whatever it is that gives the step away. */
  others?: number;
  /** Others in it are only pretended: practice lets them come at a press. */
  joined?: boolean;
  /** Money came in before the count of the others begins. There may have been more of them. */
  partly?: boolean;
  /** It is their number that decides, and nobody could count them. So it may be better or worse than `level` says. */
  uncounted?: true;
}

/** As much of a verdict as is worth keeping: how easily, whether that depends on what was at the other end of the money, how long that had been in, and whether the others were pretended, or could not be counted. */
export type Found = Pick<Verdict, 'level' | 'unsure' | 'since' | 'joined' | 'uncounted'>;

export interface Circumstances {
  /** How much money lay in AnomaPay at certain moments. */
  marks?: Mark[];
  /** The trail is one of practice: nothing of it lay there. */
  practice?: boolean;
  /** In practice others come at a press: when, and how much each of them put in. */
  guests?: readonly Guests[];
  /** A step that is only being thought of: the question is about it, whatever was done before. */
  plan?: Pick<Step, 'kind' | 'paid' | 'got' | 'pieces'>;
  /** What the account has of a coin now. Left out: what its steps add up to. */
  have?: (symbol: string) => number;
}

/** Others that practice lets come: when, and how much each of them put in. Always as many as it takes. */
export interface Guests {
  at: number;
  amount: number;
}

/** What would be better than a step that can be tied to the person, or to an earlier step. */
export interface Better {
  /** The same, once more others have put in as much. */
  wait?: boolean;
  /** Not quite all there is. Or, of a purchase, this much: that would be hidden right now. */
  less?: true | number;
}
/** `places`: how well purchases of all kinds of sums would be hidden right now. */
export function betterThan(v: Verdict, places: readonly Place[] = []): Better {
  const { kind, paid } = v.asked;
  const less = v.level !== 'hard' && kind === 'trade' && paid?.symbol === CASH_SYMBOL ? places.findLast((p) => p.level === 'hard' && p.amount < paid.amount)?.amount : undefined;
  const tie = (v.level === 'easy' ? v.way[0] : v.twin)?.tie;
  if (tie?.clue === 'number') return { less: less ?? (tie.part === 1 || tie.part === 'rest' ? true : undefined) };
  return { less, wait: waitingHelps(v) };
}
const LEVELS = ['easy', 'possible', 'hard'] as const;
/** Not against an amount that somebody finds again, nor for a sale of what is easy to tie to its owner, or of more than all others have of that coin. */
const waitingHelps = ({ level, waited }: Verdict): boolean => waited !== undefined && LEVELS.indexOf(waited) > LEVELS.indexOf(level);

/** As much as this each of the others has to put in, so that a step that is only being thought of is hidden better. Nothing where that would not help. */
export const askedOfOthers = (v: Verdict): Leg | undefined => (waitingHelps(v) ? worthOf(v.asked) : undefined);
/** About how many days it takes until it is hidden, or until others have put in as much `enough` times. Nothing where nobody can say, or where waiting does not lead there. */
export function daysUntil(v: Verdict, marks: Mark[] | undefined, own: readonly Step[], enough = FEW): number | undefined {
  const leg = askedOfOthers(v);
  const sofar = v.way[0]?.tie.others ?? v.others ?? 0;
  return leg && marks && (enough < FEW || v.waited === 'hard') ? daysFor(enough - sofar, marks, leg, own, wayOf(v.asked)) : undefined;
}

/** How well a purchase for this much would be hidden that is made right now. */
export interface Place {
  amount: number;
  level: Level;
  /** So many times others have put in as much since the own money came in. Nothing where nobody could count them. */
  others?: number;
  /** It would be hidden better once more of them have. */
  waits: boolean;
  /** About as much came in: that is a hint, however many others there are. */
  asPut?: true;
}
/**
 * The same question for one sum after the other, as far as there is `cash` for them: the more it is, the fewer others have
 * put in as much. Empty where nothing is known of money that came in, for then there is nothing to hold it against.
 */
export function placesOf(trail: readonly Step[], now: number, around: Omit<Circumstances, 'plan'>, cash: number): Place[] {
  const judge = judgeOf(trail, now, around);
  return SCALE.filter((amount) => amount <= Math.max(cash, SCALE[0])).flatMap((amount) => {
    const v = judge({ kind: 'trade', paid: { symbol: CASH_SYMBOL, amount } });
    return v?.way.length ? [{ amount, level: v.level, others: v.others, waits: waitingHelps(v), ...(v.way[0]!.tie.clue === 'size' && { asPut: true as const }) }] : [];
  });
}
/** Up to which sum a purchase would be hidden well right now, and up to which at least among a few people. 0: not even the smallest. `all`: nothing beyond that was asked about. `uncounted`: nobody could count the others, so nobody can say. */
export interface Reach {
  hard: number;
  possible: number;
  all: boolean;
  uncounted?: true;
}
export function reachOf(places: readonly Place[]): Reach {
  const upTo = (level: Level) => {
    const first = places.findIndex((p) => LEVELS.indexOf(p.level) < LEVELS.indexOf(level));
    return (first < 0 ? places.at(-1) : places[first - 1])?.amount ?? 0;
  };
  const possible = upTo('possible');
  return { hard: upTo('hard'), possible, all: possible === places.at(-1)?.amount, uncounted: places.some((p) => p.level === 'possible' && p.others === undefined) || undefined };
}
/** The largest sum that is hidden as well as any, and the next one above it, which is not. */
export function edgeOf(places: readonly Place[]): [at?: Place, next?: Place] {
  const { hard, possible } = reachOf(places);
  const to = hard || possible;
  return [places.find((p) => p.amount === to), places.find((p) => p.amount > to)];
}
/** The next sum that is not hidden well yet, and would be hidden better later on. */
export const nextOf = (places: readonly Place[], from = 0): number | undefined => places.find((p) => p.waits && p.amount >= from)?.amount;

/** Further back a phone does not look. */
const FAR = 150;
const FAR_OFF_MS = 100 * 86_400_000;

/** How easily could a stranger tie the last trade, or a step that is being thought of, to an address of this person? */
export const assess = (trail: readonly Step[], now: number, { plan, ...around }: Circumstances = {}): Verdict | undefined => judgeOf(trail, now, around)(plan);

/** The same for any number of steps that are being thought of. What ties those to each other that are made already is worked out once. */
function judgeOf(trail: readonly Step[], now: number, { marks, practice, guests = [], have = addedUp(trail) }: Omit<Circumstances, 'plan'>) {
  const steps = recent(trail, FAR);
  // Nothing of a practice is among what was counted.
  const real = practice ? [] : steps;
  const count = marks && counterOf(marks, real);
  const joined = (from: number, to: number, leg: Leg | undefined) => (leg?.symbol === CASH_SYMBOL ? guests.filter((g) => g.at > from && g.at <= to && g.amount >= leg.amount * (1 - 1e-9)).length * FEW : 0);
  const others: Others = (from, to, leg, way) => {
    const counted = count?.(from, to, leg, way);
    return joined(from, to, leg) ? Math.max(counted ?? 0, joined(from, to, leg)) : counted;
  };
  /** What all others have there, and what comes on top of it with `more`. */
  const had = (symbol: string, at: number, more = 0): number | undefined => {
    const all = marks && othersHad(marks, symbol, at, real, practice ? 0 : have(symbol));
    return all === undefined || symbol !== CASH_SYMBOL ? all : all + more + sum(guests.map((g) => (g.at <= at ? { symbol, amount: g.amount * FEW } : undefined)));
  };
  let made: Link[] | undefined;
  const linksMade = () => (made ??= linksAmong(steps, others, had));
  /** Follows a step that comes after all of them. */
  const followNext = (next: Step, whoElse: Others, whatElse: Rest) => follow([...steps, next], next, whoElse, whatElse, strongestFirst([...linksMade(), ...linksOf(next, steps, whoElse, whatElse)]));

  return (plan?: Circumstances['plan']): Verdict | undefined => {
    const open = steps.filter(inTheOpen);
    if (!plan && open.length === 0) return undefined;
    const later = open.slice(open.findLastIndex((s) => s.kind === 'in') + 1);
    const last = plan ? undefined : (lastTrade(later) ?? later.at(-1));
    // With nothing done yet but money put in, it is asked about the smallest purchase there is.
    const asked: Step = last ?? { kind: 'trade', paid: { symbol: CASH_SYMBOL, amount: SCALE[0] }, ...plan, at: now };
    const found = last ? follow(steps, last, others, had, linksMade()) : followNext(asked, others, had);
    /** The same step after a long time, in which enough others have put in as much. All that lies further back stays as it was. */
    const patient = { ...asked, at: asked.at + FAR_OFF_MS };
    const theirs = FEW * (cashIn(asked)?.amount ?? 0);
    const waited = last ? undefined : followNext(patient, () => FEW, (symbol) => had(symbol, asked.at, theirs)).level;
    const past = [...found.way.flatMap((l) => [l.earlier, l.later]), asked].filter((s) => s !== asked || last);
    const unsure = practice ? [] : (['in', 'out'] as const).filter((kind) => past.some((s) => s.kind === kind && isUnsure(s)));
    const within = steps.some((s) => s.kind === 'in' && s.open === false);
    const put = steps.findLast((s) => s.kind === 'in' && s.at <= asked.at);
    const since = put && !found.way.some((l) => l.tie.clue === 'soon' && l.earlier === put) ? Math.round((asked.at - put.at) / 60_000) : undefined;
    const worth = worthOf(asked);
    return {
      about: !last ? 'now' : last.kind === 'trade' ? 'trade' : 'payment',
      unsure,
      within,
      since,
      waited,
      uncounted: found.level === 'possible' && found.way.some(({ tie }) => tie.clue === 'few' && tie.others === undefined) ? true : undefined,
      others: put && worth && others(put.at, asked.at, worth, wayOf(asked)),
      ...(put && joined(put.at, asked.at, worth) > 0 && { joined: true }),
      ...(put && marks?.[0] && put.at < marks[0].at && { partly: true }),
      ...found,
    };
  };
}
