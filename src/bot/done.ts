// What the chat says when a trade is done: what was traded, what the public record shows of it, and what can be done next.
import { CASH_SYMBOL } from '../core/config.js';
import { recordOf } from '../core/places.js';
import type { Desk } from './desk.js';
import { below, press } from './presses.js';
import type { UserRecord } from './records.js';
import type { Button, Reply } from './reply.js';

/** What a sale brings against what its coins had cost, in percent. */
export const changeOf = (brings: number, cost: number | undefined): number | undefined => (cost ? (brings / cost - 1) * 100 : undefined);

interface Onlooker {
  /** Below what others see: whether they could still tell who made it. */
  allTheSame(u: UserRecord, practice: boolean, paid: number, got: number): string;
}
export function tradeDone(desk: Desk, { allTheSame }: Onlooker) {
  const { bookTag, some, words } = desk;

  /**
   * A trade is done. What was traded comes first, then what the public record shows of it.
   * `cost`: what the coins of a sale had cost.
   * `first`: what to know about the public record is said once, and not below every trade.
   * `fee`: of a practice trade, in the coin that was given. A real one is told on the phone, before the yes and after it.
   * `elsewhere`: neither the chat nor the phone has told of it, or could not because the bot was off.
   * So it asks whether it was the person at all. What was given is then only known together with
   * AnomaPay's fee.
   */
  function done(u: UserRecord, side: 'buy' | 'sell', symbol: string, given: number, received: number, o: { fee?: number; first?: boolean; hash?: string; cost?: number; elsewhere?: 'unheard' | 'off' }): Reply {
    const w = words(u);
    const practice = o.fee !== undefined;
    const coins = some(u, { symbol, amount: side === 'buy' ? received : given });
    const cash = some(u, { symbol: CASH_SYMBOL, amount: side === 'buy' ? given : received });
    const line = side === 'buy' ? { paid: cash, got: coins } : { paid: coins, got: cash };
    const receipt = `${w.done(side)}\n${w.receipt(line, changeOf(received, o.cost))}${practice ? w.cashLeft(some(u, { symbol: side === 'buy' ? CASH_SYMBOL : symbol, amount: o.fee! }), u.practice!.cash) : ''}${w.inPublic(practice, o.first, allTheSame(u, practice, given, received))}${side === 'buy' && o.first ? w.watched(u.rules.stopLossPct, u.rules.takeProfitPct) : ''}`;
    return {
      text: bookTag(u, practice) + (o.elsewhere ? w.elsewhere(side, line, o.elsewhere === 'off') : receipt) + (o.hash && o.first ? `\n\n${w.recordNote}` : ''),
      buttons: receiptButtons(u, o.hash, !!o.elsewhere, side === 'buy' && !o.elsewhere ? symbol : undefined),
      // An alarm rings, however late it comes.
      ...(o.elsewhere && { quiet: false }),
    };
  }

  /** What can be done below the news of a trade. It stays in the chat. `asks`: it says that this may have been somebody else. `bought`: the coin that can be sold again. */
  function receiptButtons(u: UserRecord, hash: string | undefined, asks = false, bought?: string): Button[][] {
    const { b } = words(u);
    return [
      ...(asks ? [[{ text: b.notMe, data: below(press.notMe) }]] : []),
      [{ text: b.eye, data: below(press.eye) }, ...(hash ? [{ text: b.publicRecord, url: recordOf(hash) }] : [])],
      [...(bought ? [{ text: b.sell, data: below(press.sell(bought)) }] : []), { text: b.menu, data: below(press.menu) }],
    ];
  }

  return { done, receiptButtons };
}
export type Done = ReturnType<typeof tradeDone>;
