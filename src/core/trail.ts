// What an account has done, written down the way the public record would show it: what was paid
// and what came back, never whose it was. The stranger's view and the list of past trades are
// both made from this, in the bot and on the phone.
//
// The second half asks what a stranger could make of it. They start at an address (a deposit, or
// a payment to an ordinary address) and go from step to step: this trade came two minutes after
// that deposit, and what was sold there is what was bought here. A chain is as strong as its links.
import { addedUp, company, daysFor, othersHad } from './company.js';
import { type Leg, CASH_SYMBOL } from './config.js';
import type { Mark } from './crowd.js';
import { CLUES, FEW, type Given, type Level, MANY_PIECES, MOST, SOON, type Tie, USUAL, ableToGive, amountTie, mostTie, nearlyAll, restTie, timeTie } from './hiding.js';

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

/** So many times others have shown between two moments that they have this much there. */
type Others = (from: number, to: number, leg: Leg) => number | undefined;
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

/** Everything in the public record that ties a step to the ones before it. */
function linksOf(s: Step, before: readonly Step[], others: Others, had: Rest): Link[] {
  const found: Link[] = [];
  const link = (earlier: Step | undefined, tieOf: (minutes: number) => Omit<Tie, 'minutes'> | undefined) => {
    if (!earlier || !inTheOpen(earlier)) return;
    const minutes = Math.max(0, Math.round((s.at - earlier.at) / 60_000));
    const tie = tieOf(minutes);
    if (tie) found.push({ later: s, earlier, tie: { minutes, ...tie } });
  };

  // When it was. Money comes in to be traded, and leaves after a trade: where nobody else has shown that they have as much, that is enough.
  const seen = before.filter(inTheOpen);
  const worth = worthOf(s);
  const since = (from: Step) => worth && others(from.at, s.at, worth);
  link(seen.at(-1), (minutes) => (minutes < SOON ? { level: 'easy', clue: 'soon', others: since(seen.at(-1)!) } : undefined));
  const waited = (from: Step | undefined) => link(from, (minutes) => timeTie(minutes, since(from!)));
  if (s.kind !== 'in') waited(seen.findLast((a) => a.kind === 'in'));
  if (s.kind === 'out') waited(seen.findLast((a) => a.kind === 'trade'));
  const { pieces = 0 } = s;
  if (pieces >= MANY_PIECES) link(seen.findLast((a) => a.kind === 'in'), () => ({ level: 'possible', clue: 'pieces', pieces }));

  // How much it was, held against each step that brought this coin, and against all that came in since some of it was last given away.
  if (!s.paid) return found;
  const { symbol, amount } = s.paid;
  const given: Given = { amount, cash: cashIn(s)?.amount, coin: symbol !== CASH_SYMBOL, withFee: s.withFee };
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
}

const strength = ({ tie }: Link) => ({ easy: 0, possible: 10, hard: 20 })[tie.level] + CLUES.indexOf(tie.clue);

/** Goes from a step to the next as a stranger would, until one names an address. `steps`: in order of time. */
export function follow(steps: readonly Step[], asked: Step, others: Others, had: Rest = () => undefined): Trail {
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
    return { asked, level, way, clues, twin, more: [...exposed].filter((s) => s.kind === 'trade' && !told.has(s)).length };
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
  /** Of a step that is only being thought of: how well it would be hidden once enough others have shown that they have as much. */
  waited?: Level;
}

/** As much of a verdict as is worth keeping: how easily, whether that depends on what was at the other end of the money, and how long that had been in. */
export type Found = Pick<Verdict, 'level' | 'unsure' | 'since'>;

export interface Circumstances {
  /** How much money lay in AnomaPay at certain moments. */
  marks?: Mark[];
  /** The trail is one of practice: nothing of it lay there. */
  practice?: boolean;
  /** A step that is only being thought of: the question is about it, whatever was done before. Of one that has no amount yet a usual one is taken. */
  plan?: Pick<Step, 'kind' | 'paid' | 'got' | 'pieces'>;
  /** What the account has of a coin now. Left out: what its steps add up to. */
  have?: (symbol: string) => number;
}

/** What would be better than a step that can easily be tied to the person, or to an earlier step. `wait`: the same at another time. `less`: not quite all there is. */
export type Better = 'wait' | 'less';
export function betterThan(v: Verdict): Better | undefined {
  const link = v.level === 'easy' ? v.way[0] : v.twin;
  if (!link) return undefined;
  const { clue, part } = link.tie;
  if (clue === 'number') return part === 1 || part === 'rest' ? 'less' : undefined;
  return waitingHelps(v) ? 'wait' : undefined;
}
const LEVELS = ['easy', 'possible', 'hard'] as const;
/** Not against an amount that somebody finds again, nor for somebody who has more than all others together, or a sale of what is easy to tie to its owner. */
const waitingHelps = ({ level, waited }: Verdict): boolean => waited !== undefined && LEVELS.indexOf(waited) > LEVELS.indexOf(level);

/** What waiting changes about a step that is only being thought of: how much somebody must have there to make it, and so many times others have shown so far that they have as much. */
export function inTime(v: Verdict): { leg: Leg; shown: number; minutes: number } | undefined {
  const tie = v.way[0]?.tie;
  const leg = worthOf(v.asked);
  return tie && leg && waitingHelps(v) ? { leg, shown: tie.others ?? 0, minutes: tie.minutes } : undefined;
}
/** About how many days it takes until it is hidden, or until others have shown it `enough` times. Nothing where nobody can say, or where waiting does not lead there. */
export function daysUntil(v: Verdict, marks: Mark[] | undefined, own: readonly Step[], enough = FEW): number | undefined {
  const at = inTime(v);
  return at && marks && (enough < FEW || v.waited === 'hard') ? daysFor(enough - at.shown, marks, at.leg, own) : undefined;
}

/** Further back a phone does not look. */
const FAR = 300;
const FAR_OFF_MS = 100 * 86_400_000;

/** What a trade is taken to give that nobody has named an amount for: as much as the examples do, or nearly all where there is less. */
const usual = (have: number): Leg => ({ symbol: CASH_SYMBOL, amount: have > 0 && have * MOST < USUAL ? nearlyAll(have, false) : USUAL });

/** How easily could a stranger tie the last trade, or a step that is being thought of, to an address of this person? */
export function assess(trail: readonly Step[], now: number, { marks, practice, plan, have = addedUp(trail) }: Circumstances = {}): Verdict | undefined {
  const steps = recent(trail, FAR);
  const open = steps.filter(inTheOpen);
  if (!plan && open.length === 0) return undefined;
  const later = open.slice(open.findLastIndex((s) => s.kind === 'in') + 1);
  const last = plan ? undefined : (lastTrade(later) ?? later.at(-1));
  const asked: Step = last ?? { kind: 'trade', ...plan, paid: plan?.paid ?? usual(have(CASH_SYMBOL)), at: now };
  // Nothing of a practice is among what was counted.
  const real = practice ? [] : steps;
  const others: Others = (from, to, leg) => marks && company(marks, from, to, leg, real);
  const had: Rest = (symbol, at) => marks && othersHad(marks, symbol, at, real, practice ? 0 : have(symbol));
  const found = follow(last ? steps : [...steps, asked], asked, others, had);
  /** The same step after a long time, in which enough others have shown up. All that lies further back stays as it was. */
  const patient = { ...asked, at: asked.at + FAR_OFF_MS };
  const waited = last ? undefined : follow([...steps, patient], patient, (from, to, leg) => (to === patient.at ? FEW : others(from, to, leg)), (symbol) => had(symbol, asked.at)).level;
  const past = [...found.way.flatMap((l) => [l.earlier, l.later]), asked].filter((s) => s !== asked || last);
  const unsure = practice ? [] : (['in', 'out'] as const).filter((kind) => past.some((s) => s.kind === kind && isUnsure(s)));
  const within = steps.some((s) => s.kind === 'in' && s.open === false);
  const put = steps.findLast((s) => s.kind === 'in' && s.at <= asked.at);
  const since = put && !found.way.some((l) => l.tie.clue === 'soon' && l.earlier === put) ? Math.round((asked.at - put.at) / 60_000) : undefined;
  return { about: !last ? 'now' : last.kind === 'trade' ? 'trade' : 'payment', unsure, within, since, waited, ...found };
}
