// Real trades, payments and deposits, from the moment the bot hears of them until the chain has
// shown them. Two sides tell of them: the phone says what it has handed over and how that ended,
// and the chain is read with the see-only keys. Their words come in any order, twice, late or not
// at all. So each step has one entry, a word only moves that entry on, and whatever follows from a
// step (today's spending, the number of trades, the order's own state) is booked in one place.
import { CASH_SYMBOL } from '../core/config.js';
import { type Step, recent } from '../core/trail.js';
import type { Desk } from './desk.js';
import type { Going, Order, Stand, UserRecord } from './records.js';

/** What the phone says of a step. An order's own id stands in `order` as well. */
export interface Word extends Omit<Going, 'state' | 'since' | 'unasked'> {
  state: 'going' | 'unknown' | 'done' | 'failed';
}

/** The clocks of the chain, of this server and of the phone may differ by this much. */
export const CLOCKS_MS = 60_000;
/** Steps kept per person. Those still on their way are always among the newest. */
const KEEP = 20;
/** How long the bot waits for the chain to show a step that is in this state. */
const PATIENCE_MS: Partial<Record<Stand, number>> = { going: 10 * 60_000, unknown: 30 * 60_000, done: 30 * 60_000 };
/** From which states a word of the phone still moves a step on. */
const MOVES: Record<Word['state'], Stand[]> = { going: ['lost'], unknown: ['going'], done: ['going', 'unknown', 'lost', 'failed'], failed: ['going', 'unknown', 'lost'] };
/** What it means for the order it belongs to. */
const ORDER: Record<Stand, Order['status']> = { going: 'sent', unknown: 'unknown', lost: 'failed', failed: 'failed', done: 'filled', seen: 'filled' };

type Announced = Pick<Going, 'at' | 'paid' | 'got' | 'leaves' | 'hash'>;
const near = (a: number, b: number) => Math.abs(a - b) <= Math.max(Math.abs(a), Math.abs(b)) * 1e-4;

/**
 * Whether this step on the chain is the one that was announced: the same coins, and what was to
 * leave the account. Without word of the fee it may be a little more than was asked for. The fee
 * is a few cents, so that only matters for the smallest orders.
 */
export function fits(s: Step, a: Announced): boolean {
  if (a.hash && s.hash) return a.hash === s.hash;
  if (s.at < a.at - CLOCKS_MS || s.paid?.symbol !== a.paid?.symbol || s.got?.symbol !== a.got?.symbol) return false;
  if (!s.paid || !a.paid) return near(s.got?.amount ?? 0, a.got?.amount ?? 0);
  if (a.leaves) return near(s.paid.amount, a.leaves);
  return s.paid.amount >= a.paid.amount * 0.9999 && s.paid.amount <= a.paid.amount * 1.25;
}

/**
 * The step as it is kept and shown. What was paid stays the amount without the fee, because that is
 * what a stranger reads; only of a step nobody announced the fee is still in it. Time, transaction
 * and what came back are the chain's once it shows them.
 */
const stepOf = (g: Going, shown?: Step): Step => ({
  kind: !g.paid ? 'in' : g.got ? 'trade' : 'out',
  at: shown?.at ?? g.at,
  paid: g.paid,
  got: shown?.got ?? g.got,
  hash: shown?.hash ?? g.hash,
  ...(g.unasked && g.paid ? { withFee: true } : {}),
  ...(g.open === undefined ? {} : { open: g.open }),
});

/** The real account's past: what the chain has shown, and what the phone says is done and the chain will show in a moment. */
export const pastOf = (u: UserRecord): Step[] => recent([...(u.trail ?? []), ...(u.going ?? []).filter((g) => g.state === 'done').map((g) => stepOf(g))]);

/** An order in the same terms. What it brings is only a guess until it is done. */
export const announcedBy = (o: Order): Pick<Going, 'id' | 'order' | 'at' | 'paid' | 'got'> => {
  const [paid, got] = o.side === 'buy' ? [CASH_SYMBOL, o.symbol] : [o.symbol, CASH_SYMBOL];
  return { id: o.id, order: o.id, at: o.createdAt, paid: { symbol: paid, amount: Number(o.sellAmount) }, got: { symbol: got, amount: Number(o.expected) } };
};

export function underWay({ clock, countBuy, store }: Desk) {
  const over = (s?: Stand) => s === 'done' || s === 'seen';
  /** Whether the money counts as spent: a buy uses up today's limit from the moment it is on its way. */
  const spent = (s?: Stand) => (s === undefined || s === 'lost' || s === 'failed' ? 0 : 1);

  /** Moves an entry on. The only place where anything is booked, so nothing is booked twice. */
  function turn(x: UserRecord, g: Going, to: Stand, from: Stand | undefined): void {
    if (g.paid && g.got) {
      if (g.paid.symbol === CASH_SYMBOL && spent(to) !== spent(from)) countBuy(x, x, (spent(to) - spent(from)) * g.paid.amount, g.at);
      if (over(to) !== over(from)) store.count('trades', over(to) ? 1 : -1);
    }
    g.state = to;
    g.since = clock();
    if (!x.going?.includes(g)) x.going = [...(x.going ?? []), g].slice(-KEEP);
    if (!g.order) return;
    store.updateOrder(g.order, (o) => {
      o.status = ORDER[to];
      if (g.hash) o.txHash = g.hash;
    });
  }

  /**
   * Takes down what the phone says. Returns where the step stood before, `new` for one that was not
   * heard of yet, and nothing when there is nothing new in it: it was said before, or the chain has
   * shown the step by now, and that word is the last one.
   */
  function hear(u: UserRecord, { state, ...said }: Word): Stand | 'new' | undefined {
    const old = u.going?.find((g) => g.id === said.id);
    if (old && !MOVES[state].includes(old.state)) return undefined;
    const known = Object.fromEntries(Object.entries(said).filter(([, v]) => v !== undefined)) as Omit<Word, 'state'>;
    const g: Going = Object.assign(old ?? { since: 0, state }, known);
    let from: Stand | 'new' | undefined;
    store.update(u.id, (x) => {
      // The chain was faster, and nobody could say then whose step it was.
      const guessed = state === 'failed' ? undefined : x.going?.find((y) => y.unasked && fits(stepOf(y), g));
      if (guessed) {
        Object.assign(guessed, { id: g.id, order: g.order, paid: g.paid, open: g.open, unasked: undefined });
        x.trail = x.trail?.map((s) => (s.hash === guessed.hash ? stepOf(guessed, s) : s));
        if (old) x.going = x.going?.filter((y) => y !== old);
        turn(x, guessed, 'seen', 'seen');
        return;
      }
      // It was already there when the bot began to look after this account.
      if (g.hash && x.trail?.some((s) => s.hash === g.hash)) return;
      from = old?.state ?? 'new';
      turn(x, g, state, old?.state);
    });
    return from;
  }

  /**
   * The entry a step on the chain belongs to. After a trade that failed or got lost the same one is
   * often tried again: then it is the new one that has gone through.
   */
  function announced(u: UserRecord, s: Step): Going | undefined {
    const doubt = (g: Going) => (g.state === 'lost' ? 2 : 0) + (g.hash || g.leaves ? 0 : 1);
    return (u.going ?? []).filter((g) => g.state !== 'seen' && g.state !== 'failed' && fits(s, g)).sort((a, b) => doubt(a) - doubt(b))[0];
  }

  /**
   * The chain shows a step, and from here on it is certain. `g`: what was announced of it. Returns
   * the state it was in until now.
   */
  function see(u: UserRecord, s: Step, g?: Omit<Going, 'state' | 'since'> & Partial<Going>): Stand | undefined {
    const from = g?.state;
    const entry: Going = Object.assign(g ?? { id: s.hash ?? String(s.at), at: s.at, paid: s.paid, got: s.got, unasked: true }, { since: 0, state: from ?? 'seen' });
    store.update(u.id, (x) => {
      entry.hash = s.hash;
      turn(x, entry, 'seen', from);
      x.trail = recent([...(x.trail ?? []), stepOf(entry, s)]);
    });
    return from;
  }

  /** Steps that the chain should have shown long ago. The bot stops waiting for them. */
  function giveUp(u: UserRecord): Array<{ g: Going; from: Stand; minutes: number }> {
    const late = (u.going ?? []).flatMap((g) => {
      const patience = PATIENCE_MS[g.state];
      return patience !== undefined && clock() - g.since > patience ? [{ g, from: g.state, minutes: patience / 60_000 }] : [];
    });
    if (late.length) store.update(u.id, (x) => late.forEach(({ g, from }) => turn(x, g, 'lost', from)));
    return late;
  }

  return { hear, announced, see, giveUp };
}

export type UnderWay = ReturnType<typeof underWay>;
