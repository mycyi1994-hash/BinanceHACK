// Finds the amount and AnomaPay's fee that fit the balance together. The fee is charged in the token that
// is given, and AnomaPay names it only for a request that has the fee in it already.
import { getResourcesForToken } from '@anomaorg/anoma-app-sdk';
import type { Hex } from 'viem';
import { type TokenInfo, CASH_SYMBOL, fromUnits, toUnits } from '../../src/core/config';
import { choosePieces, reachOf } from '../../src/core/pieces';
import { PRACTICE_FEE } from '../../src/core/practice';
import { FeeRose, isEnough, isTooMuch, mayRiseTo } from '../../src/core/request';
import { type Balances, type Priced, type Wanted, isTied } from './purse';
import { Trouble } from './trouble';

interface Ask {
  token: TokenInfo;
  wanted: Wanted;
  bal: Balances;
  /** How many records one request may use up. */
  most: number;
  /** What was taken of each coin the last time, by its name. */
  lastFees: Map<string, bigint>;
}
/** Prices a request for an amount with a given fee already in it. */
type Look<T> = (amount: bigint, withFee: bigint) => Promise<T>;

export function fit<T extends { fee: bigint }>({ token, wanted, bal, most, lastFees }: Ask, look: Look<T>): Promise<T & Priced> {
  const have = bal.bySymbol.get(token.symbol) ?? 0n;
  const pieces = getResourcesForToken(token.address as Hex, bal.unspent);
  const reach = reachOf(pieces, most);
  /** What one request can carry, the fee included. */
  const room = reach < have ? reach : have;
  const said = (units: bigint, digits = 6) => `${fromUnits(units, token.decimals, digits)} ${token.symbol}`;
  const paidFrom = <P extends { amount: bigint; fee: bigint }>(p: P) => ({ ...p, pieces: p.amount + p.fee <= room ? choosePieces(pieces, p.amount + p.fee, most).length : undefined });
  const lacking = (units: bigint) => new Trouble(isTied(bal, token.symbol, units) ? { code: 'tied' } : { code: 'notEnough', coin: token.symbol, have: fromUnits(have, token.decimals, 6) });
  const ask: Look<T> = async (amount, withFee) => {
    const next = await look(amount, withFee);
    lastFees.set(token.symbol, next.fee);
    return next;
  };
  // What was taken of this coin the last time is a good guess to begin with, and saves a question. In cash it is about as much as in practice.
  const last = lastFees.get(token.symbol) ?? (token.symbol === CASH_SYMBOL ? toUnits(String(PRACTICE_FEE), token.decimals) : 0n);

  /** The amount that was approved stays, and so does the fee as long as AnomaPay accepts it. */
  async function again(approved: Exclude<Wanted, bigint | 'all'>): Promise<T & Priced> {
    if (approved.amount + approved.fee > room) throw lacking(approved.amount + approved.fee);
    const next = await look(approved.amount, approved.fee);
    const [close, bearable] = [isEnough(approved.fee, next.fee), next.fee <= mayRiseTo(approved.fee)];
    if (!close && !(bearable && approved.amount + next.fee <= room)) throw new FeeRose(approved.fee, next.fee);
    return paidFrom({ ...next, fee: close ? approved.fee : next.fee, amount: approved.amount, rest: 0n });
  }

  /**
   * AnomaPay may take more for a request of more records. The fee is one itself, and to pay it one
   * more piece may be needed. So what counts is the answer to a request that has the fee in it.
   */
  async function exactly(asked: bigint): Promise<T & Priced> {
    if (asked <= 0n) throw new Trouble({ code: 'badAmount' });
    if (asked > have) throw lacking(asked);
    if (asked > room) throw new Trouble({ code: 'manyPieces', most: said(room, 2) });
    let counted = asked + last <= room ? last : 0n;
    let first = await ask(asked, counted);
    const needs = (fee: bigint) => (fee > 0n ? choosePieces(pieces, asked + fee, most).length : 0);
    for (let i = 0; i < 3 && asked + first.fee <= room && needs(first.fee) !== needs(counted); i++) {
      counted = first.fee;
      first = await ask(asked, counted);
    }
    if (asked + first.fee <= room) return paidFrom({ ...first, amount: asked, rest: 0n });
    if (asked + first.fee > have) throw new Trouble(isTied(bal, token.symbol, asked + first.fee) ? { code: 'tied' } : { code: 'feeShort', fee: said(first.fee) });
    throw new Trouble({ code: 'manyPieces', most: said(room > first.fee ? room - first.fee : 0n, 2) });
  }

  /**
   * "All" uses up the balance to the last unit: what is sold or sent, plus the fee. So no crumbs
   * are left behind, and the request has one record less to prove (no change). Only when the fee
   * keeps moving is a little room left instead. In an account of very many small records "all" is as
   * much as one request can hold, and `rest` stays.
   */
  async function everything(): Promise<T & Priced> {
    if (room <= 0n) throw new Trouble({ code: isTied(bal, token.symbol, 1n) ? 'tied' : 'badAmount' });
    const without = (fee: bigint) => {
      if (fee >= room) throw new Trouble({ code: 'nothingLeft' });
      return room - fee;
    };
    const rest = have - room;
    let fee = last > 0n && last < room ? last : (await ask(room, 0n)).fee;
    for (let i = 0; i < 3; i++) {
      const amount = without(fee);
      const next = await ask(amount, fee);
      // The same tolerance that settleFee has when the request is sent.
      if (isEnough(fee, next.fee) && !isTooMuch(fee, next.fee)) return paidFrom({ ...next, fee, amount, rest });
      fee = next.fee;
    }
    const amount = without(mayRiseTo(fee));
    return paidFrom({ ...(await ask(amount, 0n)), amount, rest });
  }

  return typeof wanted === 'object' ? again(wanted) : wanted === 'all' ? everything() : exactly(wanted);
}
