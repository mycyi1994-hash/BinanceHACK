// Real trades, payments and deposits, from the moment the bot hears of them until the chain has
// shown them. Two sides tell of them: the phone says what it is handing over and how that ended,
// and the chain is read with the view-only keys. Their words come in any order, twice, late or not
// at all. So each step has one entry, a word only moves that entry on, and whatever follows from a
// step (today's spending, the number of trades, the order's own state) is booked in one place.
import { addedUp } from '../core/company.js';
import { type Leg, CASH_SYMBOL, isNameless } from '../core/config.js';
import { type OrderStatus, SAID, type Stand, isOnItsWay } from '../core/stages.js';
import { type Step, missingIn, recent, remember } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { Going, UserData, UserRecord } from './records.js';

/** What the phone says of a step. */
export interface PhoneWord extends Omit<Going, 'state' | 'since' | 'unasked' | 'missed'> {
  state: (typeof SAID)[number];
}

/** The clocks of the chain, of this server and of the phone may differ by this much. */
export const CLOCKS_MS = 60_000;
/** Steps kept per person. */
const KEEP = 20;
/** A step this long after an announcement is another one, even if everything else in it is the same. */
const LATEST_MS = 86_400_000;
/** For so long what a step has brought may not be listed yet, although what it used up is gone. */
const LISTED_MS = 10 * 60_000;
/** How long the bot waits for the chain to show a step that is in this state. */
const PATIENCE_MS: Partial<Record<Stand, number>> = { handed: 10 * 60_000, going: 10 * 60_000, unknown: 30 * 60_000, done: 30 * 60_000 };
/** The newest ones. One that is still on its way stays, however many payments have come in since. */
function newest(all: Going[]): Going[] {
  const over = new Set(all.filter((g) => PATIENCE_MS[g.state] === undefined).slice(0, Math.max(0, all.length - KEEP)));
  return all.filter((g) => !over.has(g));
}
/** From which states a word of the phone still moves a step on. */
const MOVES: Record<PhoneWord['state'], Stand[]> = {
  handed: [],
  going: ['handed', 'lost'],
  unknown: ['handed', 'going'],
  done: ['handed', 'going', 'unknown', 'lost', 'failed'],
  failed: ['handed', 'going', 'unknown'],
};
/** What it means for the order it belongs to. */
const ORDER: Record<Stand, OrderStatus> = { handed: 'handed', going: 'sent', unknown: 'unknown', lost: 'failed', failed: 'failed', done: 'filled', seen: 'filled' };

/** What leaves the account in all, as the chain shows it: the fee is in it. */
const leaving = ({ paid, leaves }: Pick<Going, 'paid' | 'leaves'>): Leg | undefined => paid && { symbol: paid.symbol, amount: leaves ?? paid.amount };
const same = (a: Leg | undefined, b: Leg | undefined) => a?.symbol === b?.symbol && Math.abs((a?.amount ?? 0) - (b?.amount ?? 0)) <= (a?.amount ?? 0) * 1e-4;

/**
 * The step as it is kept and shown. What was paid stays the amount without the fee, because that is
 * what a stranger reads; only of a step nobody announced the fee is still in it. Time, transaction
 * and what came back are the chain's once it shows them, and the phone's as long as only the phone
 * knows what coin that is. What the phone moves in comes from the deposit address, in the open.
 */
const stepOf = (g: Going, shown?: Step): Step => ({
  kind: !g.paid ? 'in' : g.got ? 'trade' : 'out',
  at: shown?.at ?? g.at,
  paid: g.paid,
  got: shown?.got && !(g.got && isNameless(shown.got.symbol)) ? shown.got : g.got,
  hash: g.hash,
  ...(shown?.pieces && { pieces: shown.pieces }),
  ...(g.unasked && g.paid ? { withFee: true } : {}),
  ...(g.open !== undefined ? { open: g.open } : !g.paid && !g.unasked ? { open: true } : {}),
});

/** What the phone says is done and the chain will show in a moment. */
const soonShown = (u: UserRecord): Step[] => (u.going ?? []).filter((g) => g.state === 'done').map((g) => stepOf(g));
/** The real account's past: what the chain has shown, and what it will show in a moment. */
export const pastOf = (u: UserRecord): Step[] => recent([...(u.trail ?? []), ...soonShown(u)]);
/** What it has of a coin after all that. */
export const haveOf = (u: UserRecord) => (symbol: string): number =>
  (symbol === CASH_SYMBOL ? u.cash : (u.positions.find((p) => p.symbol === symbol)?.amount ?? 0)) + addedUp(soonShown(u))(symbol);

export function underWay({ chain, clock, countBuy, store }: Desk) {
  /** A coin the bot does not know: the phone, which has AnomaPay's list of now, may call it by its name. */
  const maybe = (shown: Leg | undefined, said: Leg | undefined) => !!shown && !!said && isNameless(shown.symbol) && !chain.tokens.some((t) => t.symbol === said.symbol);
  const alike = (shown: Leg | undefined, said: Leg | undefined) => same(shown, said) || maybe(shown, said);

  /**
   * Whether this step, as the chain shows it, is the one that was announced. The phone names what
   * will leave the account and what will come in. Both are written into the request, and it goes
   * through exactly so or not at all.
   */
  const fits = (s: Step, g: Going): boolean =>
    s.hash && g.hash ? s.hash === g.hash : s.at >= g.at - CLOCKS_MS && s.at <= g.at + LATEST_MS && alike(s.paid, leaving(g)) && alike(s.got, g.got);

  const over = (s?: Stand) => s === 'done' || s === 'seen';
  /** Whether the money counts as spent: a buy uses up today's limit from the moment it is on its way. */
  const spent = (s?: Stand) => (s === undefined || s === 'lost' || s === 'failed' ? 0 : 1);

  /** Moves an entry on. The only place where anything is booked, so nothing is booked twice. */
  function turn(x: UserData, g: Going, to: Stand, from: Stand | undefined): void {
    if (g.paid && g.got) {
      if (g.paid.symbol === CASH_SYMBOL) countBuy(x, (spent(to) - spent(from)) * g.paid.amount, g.at);
      if (over(to) !== over(from)) store.count('trades', over(to) ? 1 : -1);
    }
    g.state = to;
    g.since = clock();
    if (!x.going?.includes(g)) x.going = newest([...(x.going ?? []), g]);
    if (!g.order) return;
    store.updateOrder(g.order, (o) => {
      o.status = ORDER[to];
      if (g.hash) o.txHash = g.hash;
    });
  }

  /** The chain has shown this step, and it was `g`. That is the last word on it. Returns the step as it is kept. */
  function settle(x: UserData, g: Going, s: Step): Step {
    g.hash = s.hash;
    turn(x, g, 'seen', x.going?.includes(g) ? g.state : undefined);
    const step = stepOf(g, s);
    x.trail = remember(x.trail, step);
    return step;
  }

  /** What the chain has shown of an entry. */
  function shownOf(u: UserRecord, g: Going): Step | undefined {
    const s = u.trail?.find((x) => x.hash === g.hash);
    return s && { ...s, paid: leaving(g) };
  }

  /** What the chain has shown was not `holder`, as it seemed, but `g`. */
  function rebook(x: UserData, holder: Going, to: Stand, g: Going, s: Step): void {
    if (holder.unasked) {
      // It was `g` all the time, and nobody had said so.
      turn(x, holder, 'failed', 'seen');
      x.going = x.going?.filter((y) => y !== holder);
    } else {
      turn(x, holder, to, 'seen');
      holder.hash = undefined;
      // The two are the same in everything. So what the chat was told of the one was true of the other.
      holder.missed = g.missed;
    }
    settle(x, g, s);
  }

  /**
   * Takes down what the phone says. Returns where the step stood before, `new` for one that was not
   * heard of yet, and nothing when there is nothing new in it: it was said before, or the chain has
   * shown the step by now.
   */
  function hear(u: UserRecord, { state, ...said }: PhoneWord): Stand | 'new' | undefined {
    const old = u.going?.find((g) => g.id === said.id);
    if (old?.state === 'seen' && state === 'failed') return mistaken(u, old);
    if (old && !MOVES[state].includes(old.state)) return undefined;
    const known = Object.fromEntries(Object.entries(said).filter(([, v]) => v !== undefined)) as Omit<PhoneWord, 'state'>;
    const from = old?.state;
    /** Adds what was said. When it began was said before. */
    const told = <G extends object>(g: G) => Object.assign(g, known, old && { at: old.at });
    const now: Going = told({ since: 0, state, ...old });
    const step = now.hash ? u.trail?.find((s) => s.hash === now.hash) : undefined;
    // The chain was faster. Then nobody knew whose step it was, or it was taken for another one that
    // is the same in everything. What is only being handed over, or came to nothing, is not there.
    const early = (y: Going) => y.unasked && !old && state !== 'handed' && state !== 'failed' && fits(stepOf(y), now);
    const holder = u.going?.find((y) => y !== old && (step ? y.hash === now.hash : early(y)));
    // It was there before the bot began to look after this account.
    if (step && !holder) return undefined;
    store.update(u.id, (x) => {
      const kept = old && x.going?.find((y) => y === old);
      const g = kept ? told(kept) : now;
      if (holder) rebook(x, holder, 'unknown', g, shownOf(x, holder) ?? stepOf(holder));
      else turn(x, g, state, from);
    });
    return holder ? undefined : (from ?? 'new');
  }

  /**
   * The phone knows for certain that a step came to nothing which the chain seemed to have shown.
   * If another one can be what was shown, it was that one. Otherwise the chain has the last word.
   */
  function mistaken(u: UserRecord, g: Going): Stand | undefined {
    const step = shownOf(u, g);
    const other = step && announced(u, step);
    if (!other || other.state === 'failed') return undefined;
    store.update(u.id, (x) => rebook(x, g, 'failed', other, step));
    return 'seen';
  }

  /** What the phone was given it did not hand over after all. Nothing has come of it, and nothing will. */
  function drop(u: UserRecord, id: string): Going | undefined {
    const g = u.going?.find((x) => x.id === id && x.state === 'handed');
    if (!g) return undefined;
    store.update(u.id, (x) => {
      turn(x, g, 'failed', 'handed');
      x.going = x.going?.filter((y) => y !== g);
    });
    return g;
  }

  /**
   * The entry a step on the chain belongs to. Of two payments that are the same in everything it is
   * rather the later one, and one that failed only if there is no other: then the word that it
   * failed was wrong.
   */
  function announced(u: UserRecord, s: Step): Going | undefined {
    const rank = (g: Going) => (g.hash ? 2 : g.state === 'failed' ? 0 : 1);
    return (u.going ?? []).filter((g) => g.state !== 'seen' && fits(s, g)).sort((a, b) => rank(a) - rank(b)).at(-1);
  }

  /**
   * Whether `s` shows only a part of `g`, of which the phone has told the whole: not what was paid
   * for it, or not what came back, be it the coin or the change. (A record is used up as a whole,
   * and what is left of it comes back as a new one.) Money that came in, or that is really gone, can
   * look the same. So nothing is held back for long, and not at all if another step was announced
   * that is just this.
   */
  function partly(u: UserRecord, s: Step, g: Going): boolean {
    const left = leaving(g);
    if (!left) return false;
    const waits = g.state !== 'seen' && g.state !== 'failed' && clock() - s.at < LISTED_MS && (announced(u, s) ?? g) === g;
    const whole = fits({ ...s, paid: left, got: s.got ?? g.got }, g);
    // What came back of a payment is only its change.
    if (!s.paid) return whole || (waits && !g.got && s.got?.symbol === left.symbol && s.at >= g.at - CLOCKS_MS);
    const noCoin = !!g.got && !s.got && s.paid.amount >= left.amount * (1 - 1e-4);
    const noChange = s.paid.amount > left.amount * (1 + 1e-4);
    return whole && waits && s.paid.symbol === left.symbol && (noCoin || noChange);
  }

  /** Then a part of the account's past is missing in this reading. What was paid would seem to be still there, or all of it gone. */
  const halfShown = (u: UserRecord, steps: Step[]): boolean => missingIn(u.trail ?? [], steps).some((s) => (u.going ?? []).some((g) => partly(u, s, g)));

  /**
   * The chain shows a step, and from here on it is certain. `g`: what was announced of it. Returns
   * the state it was in until now, and the step as it is kept.
   */
  function see(u: UserRecord, s: Step, g?: Going): { from?: Stand; step: Step } {
    const from = g?.state;
    let step = s;
    store.update(u.id, (x) => {
      // Once more, and now with what was paid for it: what stood there was only half of it.
      x.going = x.going?.filter((y) => !(y.unasked && y.hash === s.hash));
      step = settle(x, g ?? { id: s.hash ?? String(s.at), at: s.at, paid: s.paid, got: s.got, unasked: true, state: 'seen', since: 0 }, s);
    });
    return { from, step };
  }

  /**
   * Steps that the chain should have shown long ago. The bot stops waiting for them. Returns those
   * the person has to hear of: once, even if the phone speaks of one again later.
   */
  function giveUp(u: UserRecord): Array<{ g: Going; from: Stand; minutes: number }> {
    const late = (u.going ?? []).flatMap((g) => {
      const patience = PATIENCE_MS[g.state];
      return patience !== undefined && clock() - g.since > patience ? [{ g, from: g.state, minutes: patience / 60_000 }] : [];
    });
    if (!late.length) return [];
    const news = late.filter(({ g, from }) => from !== 'done' && !g.missed);
    store.update(u.id, (x) => {
      for (const { g, from } of late) turn(x, g, 'lost', from);
      x.going?.forEach((y) => news.some(({ g }) => g === y) && (y.missed = true));
    });
    return news;
  }

  /** The phone is moving money in from the ordinary address, or was a moment ago. Until that stands on the chain, the money still lies there. */
  const movingIn = (u: UserRecord): boolean => (u.going ?? []).some((g) => !g.paid && (isOnItsWay(g.state) || clock() - g.since < CLOCKS_MS));

  return { hear, drop, announced, halfShown, see, giveUp, movingIn };
}

export type UnderWay = ReturnType<typeof underWay>;
