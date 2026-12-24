// A hidden account on the chain, played from a list. Every step makes and spends records the way
// AnomaPay does, and what the account did is worked out from them by the bot's own code. Used by
// the tests, the browser walk and the film, so that the bot never gets a picture that the chain
// could not give.
import { randomBytes } from 'node:crypto';
import { type OwnRecord, historyOf } from '../src/core/history.js';
import type { Step } from '../src/core/trail.js';

type Money = [symbol: string, amount: number];

export class PlayedAccount {
  private records: OwnRecord[] = [];

  constructor(private now: () => number = Date.now) {}

  /** A deposit, or a payment from somebody else. Returns the transaction. `at`: when, if not now. */
  receive(symbol: string, amount: number, at = this.now()): string {
    const made = this.moment(at);
    this.records.push({ symbol, amount, made });
    return made.hash;
  }

  /** Buys or sells. As with AnomaPay, the fee is paid on top, in the coin that is given. */
  trade([symbol, amount]: Money, got: Money, fee = 0, at = this.now()): string {
    return this.spend(symbol, amount + fee, at, got);
  }

  /** Pays somebody. */
  pay(symbol: string, amount: number, fee = 0, at = this.now()): string {
    return this.spend(symbol, amount + fee, at);
  }

  /** What a reading with the view-only keys gives: what the account holds, and what it did to get there. */
  look(): [seen: Record<string, number>, steps: Step[]] {
    const seen: Record<string, number> = {};
    for (const r of this.unspent()) seen[r.symbol] = (seen[r.symbol] ?? 0) + r.amount;
    return [seen, historyOf(this.records)];
  }

  private unspent = () => this.records.filter((r) => !r.spent);
  private moment = (at: number) => ({ hash: `0x${randomBytes(32).toString('hex')}`, at });

  /** Gives everything there is of a coin and gets the change back, as a new record. */
  private spend(symbol: string, leaves: number, at: number, got?: Money): string {
    const made = this.moment(at);
    const pieces = this.unspent().filter((r) => r.symbol === symbol);
    const have = pieces.reduce((sum, r) => sum + r.amount, 0);
    const change = have - leaves;
    if (change < have * -1e-9) throw new Error(`the account does not hold ${leaves} ${symbol}`);
    for (const r of pieces) r.spent = made;
    if (change > have * 1e-9) this.records.push({ symbol, amount: change, made });
    if (got) this.records.push({ symbol: got[0], amount: got[1], made });
    return made.hash;
  }
}
