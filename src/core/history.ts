// What an account has done, worked out again from its own hidden records. AnomaPay's indexer says
// in which transaction each record was made and in which one it was spent. Added up per
// transaction, that gives back every deposit, trade and payment, on any phone that has the 24
// words, and on the bot's server with the view-only keys. Nobody else can do the same.
import { type Leg, CASH_SYMBOL } from './config.js';
import { type Position, applyFill } from './rules.js';
import { type Step, sideOf } from './trail.js';

/** A transaction and when it was put on the chain (milliseconds since 1970). 0: nobody says when. */
export interface Moment {
  hash: string;
  at: number;
}

/** One hidden record of the account: what it holds, where it came from and, if spent, where it went. */
export interface OwnRecord {
  symbol: string;
  amount: number;
  made: Moment;
  spent?: Moment;
}

/** Hashes come with and without 0x and in both cases; times come in seconds or milliseconds. */
export const momentOf = (hash: string, time?: number): Moment => {
  const at = typeof time === 'number' && time > 0 && time < Infinity ? time : 0;
  return { hash: `0x${hash.toLowerCase().replace(/^0x/, '')}`, at: at > 1e12 ? at : at * 1000 };
};

/** What is left of a sum of large and small numbers after everything cancelled out: these numbers have about sixteen digits. */
const nothing = (net: number, moved: number) => Math.abs(net) <= moved * 1e-12;

/**
 * The account's past, oldest first. In a trade, `paid` includes AnomaPay's fee: the records show
 * what left the account, not what it was split into. A step of which nobody says when it was counts as
 * one of just now: it may be too new to have a time, and of money that came in long ago it would be
 * said that it is well hidden. `now`: on a phone, whose clock may be wrong, the right time.
 */
export function historyOf(records: OwnRecord[], now = Date.now()): Step[] {
  /** `after`: the transactions whose records this one has used, once for each record. */
  interface Tx {
    at: number;
    tokens: Map<string, { net: number; moved: number }>;
    after: string[];
  }
  const byTx = new Map<string, Tx>();
  const add = (m: Moment, symbol: string, amount: number, after: string[] = []) => {
    const tx: Tx = byTx.get(m.hash) ?? { at: 0, tokens: new Map<string, { net: number; moved: number }>(), after: [] };
    tx.at = Math.max(tx.at, m.at);
    tx.after.push(...after);
    const t = tx.tokens.get(symbol) ?? { net: 0, moved: 0 };
    tx.tokens.set(symbol, { net: t.net + amount, moved: t.moved + Math.abs(amount) });
    byTx.set(m.hash, tx);
  };
  for (const r of records) {
    add(r.made, r.symbol, r.amount);
    if (r.spent) add(r.spent, r.symbol, -r.amount, [r.made.hash]);
  }
  const steps: Step[] = [];
  for (const [hash, tx] of byTx) {
    tx.at ||= now;
    const { at, tokens, after } = tx;
    const changed = [...tokens].filter(([, t]) => !nothing(t.net, t.moved));
    const largest = (sign: 1 | -1): Leg | undefined =>
      changed
        .filter(([, t]) => Math.sign(t.net) === sign)
        .map(([symbol, t]) => ({ symbol, amount: Math.abs(t.net) }))
        .sort((a, b) => b.amount - a.amount)[0];
    const got = largest(1);
    const paid = largest(-1);
    if (!got && !paid) continue;
    steps.push({ kind: got && paid ? 'trade' : got ? 'in' : 'out', at, paid, got, hash, ...(paid && { withFee: true }), ...(after.length > 1 && { pieces: after.length }) });
  }
  // The chain names whole seconds, and more than one block fits into one. What used a record comes after what made it.
  const places = new Map<string, number>();
  const placeOf = (hash: string): number => {
    const known = places.get(hash);
    if (known !== undefined) return known;
    // Two that use each other's records cannot be. Should a server say so all the same, this ends here.
    places.set(hash, 0);
    const { at, after } = byTx.get(hash)!;
    const place = Math.max(0, ...after.filter((h) => byTx.get(h)!.at === at).map((h) => placeOf(h) + 1));
    places.set(hash, place);
    return place;
  };
  return steps.sort((a, b) => a.at - b.at || placeOf(a.hash!) - placeOf(b.hash!));
}

/**
 * What each holding cost, replayed from the past, next to the amount that should be there. Where
 * some of it came in without a trade (somebody sent it), nobody knows the cost, and it is left out.
 */
export function costsOf(steps: readonly Step[]): Position[] {
  let positions: Position[] = [];
  for (const s of steps) {
    if (s.kind === 'trade' && s.paid && s.got) {
      const buy = sideOf(s) === 'buy';
      const [coin, cash] = buy ? [s.got, s.paid] : [s.paid, s.got];
      positions = applyFill(positions, { side: buy ? 'buy' : 'sell', symbol: coin.symbol, amount: coin.amount, cash: cash.amount });
    } else if (s.kind === 'in' && s.got && s.got.symbol !== CASH_SYMBOL) positions = applyFill(positions, { side: 'buy', symbol: s.got.symbol, amount: s.got.amount, cash: NaN });
    else if (s.kind === 'out' && s.paid && s.paid.symbol !== CASH_SYMBOL) positions = applyFill(positions, { side: 'sell', symbol: s.paid.symbol, amount: s.paid.amount, cash: 0 });
  }
  return positions.filter((p) => p.cost > 0);
}

/** What the coins of a sale had cost, going by everything the account did before it. Nothing for money, and nothing where it is not known for all of them. */
export function costOfSold(before: readonly Step[], sold: Leg): number | undefined {
  const held = costsOf(before).find((p) => p.symbol === sold.symbol);
  return held && sold.amount <= held.amount * (1 + 1e-6) ? held.cost * Math.min(1, sold.amount / held.amount) : undefined;
}
