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

/** So many of the newest steps are kept, by the bot as on the phone. Whoever looks less far back finds less that gives a step away. */
export const KEEP = 1000;

/**
 * The newest steps, in order of time. Of the older ones only those stay that a later step is held against, however long ago
 * they were: the last money that came in, and what brought a coin that none of the newest has brought, with the money that
 * had come in before it. Without that, a sale of what was bought long ago would seem to hang together with nothing.
 */
export function recent(steps: readonly Step[]): Step[] {
  const newest = [...steps].sort((a, b) => a.at - b.at);
  const older = newest.splice(0, Math.max(0, newest.length - KEEP));
  const cameBefore = (s?: Step) => older.slice(0, s && older.indexOf(s)).findLast((x) => x.kind === 'in');
  const needed = new Set([cameBefore()]);
  const brought = new Set([CASH_SYMBOL, ...newest.map((s) => s.got?.symbol)]);
  for (const s of [...older].reverse()) {
    if (!s.got || brought.has(s.got.symbol)) continue;
    brought.add(s.got.symbol);
    needed.add(s).add(cameBefore(s));
  }
  const kept: Step[] = [];
  for (const s of older) {
    const before = needed.has(s) ? undefined : kept.pop();
    if (before) kept.push({ ...before, gone: (before.gone ?? 0) + 1 + (s.gone ?? 0) });
    else if (needed.has(s)) kept.push(s);
  }
  return [...kept, ...newest];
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
  const since = trail.at(-KEEP)?.at ?? -Infinity;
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
/** A step, and what ties it to each of some earlier ones in the same way. Whoever trades one coin all the time makes pairs by the hundred thousand, and only a few thousand of these. */
interface Links {
  later: Step;
  earlier: readonly Step[];
  tie: Omit<Tie, 'minutes'>;
}
const minutesFrom = (earlier: Step, later: Step) => Math.max(0, Math.round((later.at - earlier.at) / 60_000));
const linkTo = ({ later, tie }: Links, earlier: Step): Link => ({ later, earlier, tie: { minutes: minutesFrom(earlier, later), ...tie } });

/** So many others have put in this much between two moments. For a payment it is `either`: the times that it was taken out count, too. */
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

/** Some steps in order of time, laid out the way somebody goes through them who looks for what ties a later one to them. */
class Before {
  /** The last one of each kind that the public record shows, and the last of all. */
  readonly last: Partial<Record<Step['kind'] | 'any', Step>> = {};
  private byCoin = { got: new Map<string, Step[]>(), paid: new Map<string, Step[]>() };

  constructor(steps: readonly Step[] = []) {
    for (const s of steps) this.add(s);
  }

  add(s: Step): void {
    if (inTheOpen(s)) this.last.any = this.last[s.kind] = s;
    for (const side of ['got', 'paid'] as const) {
      const coin = s[side]?.symbol;
      if (!coin) continue;
      const those = this.byCoin[side].get(coin) ?? [];
      those.push(s);
      this.byCoin[side].set(coin, those);
    }
  }

  /** What has brought this coin, and what has given some of it away. */
  brought = (symbol: string): readonly Step[] => this.byCoin.got.get(symbol) ?? [];
  gave = (symbol: string): readonly Step[] => this.byCoin.paid.get(symbol) ?? [];
}

/** Everything in the public record that ties a step to the ones before it. */
function linksOf(s: Step, before: Before, others: Others, had: Rest): Links[] {
  const found: Links[] = [];
  const link = (earlier: readonly Step[], tie: Links['tie']) => {
    const open = earlier.filter(inTheOpen);
    if (open.length) found.push({ later: s, earlier: open, tie });
  };

  // When it was. Money comes in to be traded, and leaves after a trade: where nobody else has put in as much meanwhile, that is enough.
  const { any, in: money, trade } = before.last;
  const worth = worthOf(s);
  const since = (from: Step) => worth && others(from.at, s.at, worth, wayOf(s));
  if (any && minutesFrom(any, s) < SOON) link([any], { level: 'easy', clue: 'soon', others: since(any) });
  const waited = (from: Step | undefined) => from && link([from], timeTie(minutesFrom(from, s), since(from)));
  if (s.kind !== 'in') waited(money);
  if (s.kind === 'out') waited(trade);
  const { pieces = 0 } = s;
  if (money && pieces >= MANY_PIECES) link([money], { level: 'possible', clue: 'pieces', pieces });

  if (!s.paid) return found;
  const { symbol, amount } = s.paid;
  const [brought, gave] = [before.brought(symbol), before.gave(symbol)];
  const given = givenIn(s);
  // The same coin for the same amount again and again is one person's, as every scheduled buy is. Only a trade has both sides.
  const same = gave.filter((a) => s.got && a.got?.symbol === s.got.symbol && isAsMuch(givenIn(a), given));
  if (same.length >= HABIT) link(same, { level: 'possible', clue: 'habit', times: same.length });

  // How much it was, held against each step that brought this coin, and against all that came in since some of it was last given away.
  for (const a of brought) {
    const tie = amountTie(given, a.got!.amount);
    if (tie) link([a], tie);
  }
  const sinceGiven = brought.filter((a) => a.at > (gave.at(-1)?.at ?? -Infinity));
  const all = amountTie(given, sum(sinceGiven.map((a) => a.got)));
  if (all) link(sinceGiven, all);
  const rest = gave.length ? restTie(given, sum(brought.map((a) => a.got)) - sum(gave.map((a) => a.paid)), gave.length) : undefined;
  // Many people trade in cash, so sums that happen to fit are common there. In one coin there are few.
  if (rest) link([...brought, ...gave], { ...rest, level: symbol === CASH_SYMBOL ? 'possible' : 'easy' });
  if (symbol !== CASH_SYMBOL) link(brought, { level: 'possible', clue: 'coin' });

  // Who else can have had that much? Somebody who has more than all others together gave himself away when it came in, too.
  const able = ableAt(s, had);
  const most = able === undefined ? undefined : mostTie(able);
  if (most) {
    const open = brought.filter(inTheOpen);
    const enough = (group: Step[]) => group.length > 0 && sum(group.map((a) => a.got)) >= Math.min(amount, had(symbol, s.at)!);
    const [put, traded] = [open.filter((a) => a.kind === 'in'), open.filter((a) => a.kind !== 'in')];
    const groups = [put, ...traded.map((a) => [a])].filter(enough);
    link((groups.length ? groups : [open].filter(enough)).flat(), most);
  }
  return found;
}

interface Trail {
  /** The step in question. */
  asked: Step;
  level: Level;
  /** The links from the step in question to one that names an address. Empty when no such step is known. */
  way: Link[];
  /** The answer hangs on how many others there were between these two steps, and nobody can say it. So it may be better or worse than `level` says. */
  uncounted?: Link;
  /** For a step that a stranger can easily tie to one with an address: what leads from it to an earlier one. */
  clues: Map<Step, Link>;
  /** One and the same person made the step in question and this other one: the same number stands in both, or nobody else has that much. That can be seen even where it leads to no address. */
  twin?: Link;
  /** Several earlier trades were the same: this coin for this amount. That is one person's, even where it leads to nobody. */
  habit?: Link;
  /** How many trades besides those on the way are easily tied, too. */
  more: number;
}

const strength = ({ tie }: Links) => ({ easy: 0, possible: 10, hard: 20 })[tie.level] + CLUES.indexOf(tie.clue);
const strongestFirst = (links: Links[]): Links[] => {
  const by: Links[][] = [];
  for (const l of links) (by[strength(l)] ??= []).push(l);
  return by.flat();
};
/** Everything that ties some steps to each other, and of each of them by itself what ties it to others, the strongest first. */
interface Web {
  links: readonly Links[];
  at: ReadonlyMap<Step, readonly Links[]>;
}
/** `steps`: in order of time. */
export function linksAmong(steps: readonly Step[], others: Others, had: Rest = () => undefined): Web {
  const before = new Before();
  const links = strongestFirst(
    steps.flatMap((s) => {
      const links = inTheOpen(s) ? linksOf(s, before, others, had) : [];
      before.add(s);
      return links;
    }),
  );
  const at = new Map<Step, Links[]>(steps.map((s) => [s, []]));
  for (const l of links) for (const s of [l.later, ...l.earlier]) at.get(s)!.push(l);
  return { links, at };
}
/** With one more step after all of them, and what ties it to them. The others are not told of it, or all of that would have to be made anew for every question. */
const withOne = ({ links, at }: Web, s: Step, own: Links[]): Web => ({ links: [...links, ...own], at: new Map(at).set(s, own) });
/** How many others there were between the two steps, nobody can say. */
export const isOpen = ({ tie }: Pick<Links, 'tie'>): boolean => tie.clue === 'few' && tie.others === undefined;

/**
 * Goes from a step to the next as a stranger would, until one names an address. `steps`: in order of time. `web`: what ties
 * them to each other. `atWorst`: the same, had nobody else been there where nobody can say it.
 */
export function follow(steps: readonly Step[], asked: Step, web: Web, atWorst = web): Trail {
  const { links, at } = web;
  const beyond = (l: Links, s: Step): readonly Step[] => (l.later === s ? l.earlier : [l.later]);
  /** What ties the step in question to the first of those that something leads to. */
  const first = (l: Links | undefined) => l && linkTo(l, l.later === asked ? l.earlier[0]! : asked);
  /** All that ties the same two steps to each other. */
  const between = ({ later, earlier }: Link): Link[] => at.get(later)!.filter((l) => l.later === later && l.earlier.includes(earlier)).map((l) => linkTo(l, earlier));

  /** The steps that can be reached from some over easy links alone. */
  const easyFrom = (start: Step[]): Set<Step> => {
    const reached = new Set(start);
    for (const s of reached) for (const l of at.get(s)!) if (l.tie.level === 'easy') for (const next of beyond(l, s)) reached.add(next);
    return reached;
  };
  /** The shortest way to an address with at most so many guesses among its links. More than one guess is no way. */
  const wayWith = (guesses: number, ties = at): Link[] | undefined => {
    const ways: Array<{ s: Step; left: number; way: Link[] }> = [{ s: asked, left: guesses, way: [] }];
    /** With how many guesses left one has been at a step, at the most. */
    const been = new Map([[asked, guesses]]);
    for (const { s, left, way } of ways) {
      if (s !== asked && names(s)) return way;
      for (const l of ties.get(s)!) {
        const rest = left - { easy: 0, possible: 1, hard: 2 }[l.tie.level];
        if (rest < 0) continue;
        for (const next of beyond(l, s)) {
          if ((been.get(next) ?? -1) >= rest) continue;
          been.set(next, rest);
          ways.push({ s: next, left: rest, way: [...way, linkTo(l, next === l.later ? s : next)] });
        }
      }
    }
    return undefined;
  };

  const exposed = easyFrom(steps.filter((s) => inTheOpen(s) && names(s)));
  // From another step nothing may lead to the one in question, see `withOne`. So it is asked where that one leads.
  const reached = easyFrom([asked]);
  if ([...reached].some((s) => exposed.has(s))) for (const s of reached) exposed.add(s);
  const clues = new Map<Step, Link>();
  for (const l of links) if (l.tie.level === 'easy' && exposed.has(l.later) && !clues.has(l.later)) clues.set(l.later, linkTo(l, l.earlier[0]!));
  const verdict = (level: Level, way: Link[], uncounted?: Link): Trail => {
    for (const l of way) if (l.tie.level !== 'hard') clues.set(l.later, l);
    const told = new Set([asked, ...way.flatMap((l) => [l.later, l.earlier])]);
    const twin = first(at.get(asked)!.find((l) => l.tie.level === 'easy' && (l.tie.clue === 'number' || l.tie.clue === 'most')));
    const habit = first(at.get(asked)!.find((l) => l.later === asked && l.tie.clue === 'habit'));
    return { asked, level, way, uncounted, clues, twin, habit, more: [...exposed].filter((s) => s.kind === 'trade' && !told.has(s)).length };
  };

  const easy = wayWith(0);
  if (easy) return verdict('easy', easy);
  const guess = wayWith(1);
  // Had nobody else been there where nobody can say it, somebody might get further than that. So it stays open, and what is known of the same way is told.
  const further = atWorst === web ? undefined : wayWith(guess ? 0 : 1, atWorst.at);
  if (further) {
    const known = further.map((l) => between(l)[0]!);
    const weaker = known.find((l, i) => l.tie.level !== 'easy' && l.tie.level !== further[i]!.tie.level)!;
    return verdict('possible', known, between(weaker).find(isOpen));
  }
  if (guess) return verdict('possible', guess, guess.find(isOpen));
  // Only the crowd stands between. Of all steps that are as good as this one, the least hidden counts.
  const company = [...reached].flatMap((s) => at.get(s)!).filter((l) => l.tie.clue === 'crowd');
  const [least] = company.sort((a, b) => a.tie.others! - b.tie.others!);
  return least ? verdict('hard', [linkTo(least, least.earlier[0]!)]) : verdict('possible', []);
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
  /** So many others have put in as much since money last came in, whatever it is that gives the step away. */
  others?: number;
  /** Where nobody can say how many that are: so many it is for certain. */
  atLeast?: number;
  /** Others in it are only pretended: practice lets them come at a press. */
  joined?: boolean;
  /** Money came in before the count of the others begins. There may have been more of them. */
  partly?: boolean;
}

/** As much of a verdict as is worth keeping: how easily, whether that depends on what was at the other end of the money, how long that had been in, and whether the others were pretended, or could not be counted. */
export type Found = Pick<Verdict, 'level' | 'unsure' | 'since' | 'joined'> & { uncounted?: true };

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
/** About how many days it takes until it is hidden, or until `enough` others have put in as much. Nothing where nobody can say, or where waiting does not lead there. `own`: the past of the account. */
export function daysUntil(v: Verdict, marks: Mark[] | undefined, own: readonly Step[], enough = FEW): number | undefined {
  // As long as nobody knows how many there are, it may be hidden already.
  const leg = v.uncounted ? undefined : askedOfOthers(v);
  if (!leg || !marks || (enough === FEW && v.waited !== 'hard')) return undefined;
  // A payment has to be one of many that came after the last trade, too.
  const from = own.findLast((s) => inTheOpen(s) && (s.kind === 'in' || (s.kind === 'trade' && v.asked.kind === 'out')));
  return daysFor(enough, marks, leg, own, wayOf(v.asked), from?.at);
}

/** How well a purchase for this much would be hidden that is made right now. */
export interface Place {
  amount: number;
  level: Level;
  /** So many others have put in as much since the own money came in. Nothing where nobody could count them. */
  others?: number;
  /** It would be hidden better once more of them have. */
  waits: boolean;
  /** About as much came in: that is a hint, however many others there are. */
  asPut?: true;
  /** It hangs on their number, and nobody can say what that is. */
  uncounted?: true;
}
/**
 * The same question for one sum after the other, as far as there is `cash` for them: the more it is, the fewer others have
 * put in as much. Empty where nothing is known of money that came in, for then there is nothing to hold it against.
 */
export function placesOf(trail: readonly Step[], now: number, around: Omit<Circumstances, 'plan'>, cash: number): Place[] {
  const judge = judgeOf(trail, now, around);
  return SCALE.filter((amount) => amount <= Math.max(cash, SCALE[0])).flatMap((amount) => {
    const v = judge({ kind: 'trade', paid: { symbol: CASH_SYMBOL, amount } });
    return v?.way.length ? [{ amount, level: v.level, others: v.others, waits: waitingHelps(v), ...(v.way[0]!.tie.clue === 'size' && { asPut: true as const }), ...(v.uncounted && { uncounted: true as const }) }] : [];
  });
}
/** Up to which sum a purchase would be hidden well right now, and up to which at least among a few people. 0: not even the smallest. `all`: nothing beyond that was asked about. `uncounted`: of the next one nobody can say how many others there are. */
export interface Reach {
  hard: number;
  possible: number;
  all: boolean;
  uncounted?: true;
}
export function reachOf(places: readonly Place[]): Reach {
  const upTo = (isSo: (p: Place) => boolean) => {
    const first = places.findIndex((p) => !isSo(p));
    return (first < 0 ? places.at(-1) : places[first - 1])?.amount ?? 0;
  };
  // Where nobody can say how many others there are, there need not be any.
  const possible = upTo((p) => p.level !== 'easy' && !p.uncounted);
  return { hard: upTo((p) => p.level === 'hard'), possible, all: possible === places.at(-1)?.amount, uncounted: places.find((p) => p.amount > possible)?.uncounted };
}
/** The largest sum that is hidden as well as any, and the next one above it, which is not. */
export function edgeOf(places: readonly Place[]): [at?: Place, next?: Place] {
  const { hard, possible } = reachOf(places);
  const to = hard || possible;
  return [places.find((p) => p.amount === to), places.find((p) => p.amount > to)];
}
/** The next sum that is not hidden well yet, and would be hidden better later on. */
export const nextOf = (places: readonly Place[], from = 0): number | undefined => places.find((p) => p.waits && p.amount >= from)?.amount;

const FAR_OFF_MS = 100 * 86_400_000;

/** How easily could a stranger tie the last trade, or a step that is being thought of, to an address of this person? */
export const assess = (trail: readonly Step[], now: number, { plan, ...around }: Circumstances = {}): Verdict | undefined => judgeOf(trail, now, around)(plan);

/** The same for any number of steps that are being thought of. What ties those to each other that are made already is worked out once. */
function judgeOf(trail: readonly Step[], now: number, { marks, practice, guests = [], have = addedUp(trail) }: Omit<Circumstances, 'plan'>) {
  const steps = recent(trail);
  // Nothing of a practice is among what was counted.
  const real = practice ? [] : steps;
  const [count, certain] = marks ? [counterOf(marks, real), counterOf(marks, real, true)] : [];
  const joined = (from: number, to: number, leg: Leg | undefined) => (leg?.symbol === CASH_SYMBOL ? guests.filter((g) => g.at > from && g.at <= to && g.amount >= leg.amount * (1 - 1e-9)).length * FEW : 0);
  const others: Others = (from, to, leg, way) => {
    const counted = count?.(from, to, leg, way);
    return joined(from, to, leg) ? Math.max(counted ?? 0, joined(from, to, leg)) : counted;
  };
  /** No more of them than there are for certain. */
  const atLeast: Others = (from, to, leg, way) => Math.max(certain?.(from, to, leg, way) ?? 0, joined(from, to, leg));
  const without = marks && othersHad(marks, real, practice ? () => 0 : have);
  /** What all others have there, and what comes on top of it with `more`. */
  const had = (symbol: string, at: number, more = 0): number | undefined => {
    const all = without?.(symbol, at);
    return all === undefined || symbol !== CASH_SYMBOL ? all : all + more + sum(guests.map((g) => (g.at <= at ? { symbol, amount: g.amount * FEW } : undefined)));
  };
  const before = new Before(steps);
  const made = new Map<Others, Web>();
  /** Follows one of these steps, or one that comes after all of them, by what is known of the others, and where that leaves something open, by what is certain, too. */
  const followed = (s: Step, whoElse?: Others, whatElse = had): Trail => {
    const webBy = (count: Others): Web => {
      const web = made.get(count) ?? linksAmong(steps, count, had);
      made.set(count, web);
      return web.at.has(s) ? web : withOne(web, s, strongestFirst(linksOf(s, before, whoElse ?? count, whatElse)));
    };
    const known = webBy(others);
    return follow(steps.includes(s) ? steps : [...steps, s], s, known, known.links.some(isOpen) ? webBy(atLeast) : known);
  };

  return (plan?: Circumstances['plan']): Verdict | undefined => {
    const open = steps.filter(inTheOpen);
    if (!plan && open.length === 0) return undefined;
    const later = open.slice(open.findLastIndex((s) => s.kind === 'in') + 1);
    const last = plan ? undefined : (lastTrade(later) ?? later.at(-1));
    // With nothing done yet but money put in, it is asked about the smallest purchase there is.
    const asked: Step = last ?? { kind: 'trade', paid: { symbol: CASH_SYMBOL, amount: SCALE[0] }, ...plan, at: now };
    const found = followed(asked);
    /** The same step after a long time, in which enough others have put in as much. All that lies further back stays as it was. */
    const patient = { ...asked, at: asked.at + FAR_OFF_MS };
    const theirs = FEW * (cashIn(asked)?.amount ?? 0);
    const waited = last ? undefined : followed(patient, () => FEW, (symbol) => had(symbol, asked.at, theirs)).level;
    const past = [...found.way.flatMap((l) => [l.earlier, l.later]), asked].filter((s) => s !== asked || last);
    const unsure = practice ? [] : (['in', 'out'] as const).filter((kind) => past.some((s) => s.kind === kind && isUnsure(s)));
    const within = steps.some((s) => s.kind === 'in' && s.open === false);
    const put = steps.findLast((s) => s.kind === 'in' && s.at <= asked.at);
    const since = put && !found.way.some((l) => l.tie.clue === 'soon' && l.earlier === put) ? Math.round((asked.at - put.at) / 60_000) : undefined;
    const worth = worthOf(asked);
    const theyAre = (count: Others) => put && worth && count(put.at, asked.at, worth, wayOf(asked));
    const number = theyAre(others);
    return {
      about: !last ? 'now' : last.kind === 'trade' ? 'trade' : 'payment',
      unsure,
      within,
      since,
      waited,
      others: number,
      ...(number === undefined && { atLeast: theyAre(atLeast) }),
      ...(put && joined(put.at, asked.at, worth) > 0 && { joined: true }),
      ...(put && marks?.[0] && put.at < marks[0].at && { partly: true }),
      ...found,
    };
  };
}
