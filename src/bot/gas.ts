// The gas helper: an ordinary address with a few dollars of BNB, which whoever runs the bot may set
// up (GAS_FUNDER_KEY). A new deposit address has to send one transaction in its life, its
// permission for AnomaPay, and that costs a fraction of a cent in BNB. The helper can pay it.
//
// Such a payment stands in public and shows that the address uses this bot. So it is made only when
// the person has read just that and asks for it. And since it gives money away, its limits do not
// rest on what the bot remembers of a person, who may have all of it erased: the chain itself says
// whether an address holds a deposit and has never sent anything, and that is true only once.
import type { Hex, PrivateKeyAccount } from 'viem';
import { APPROVAL_GAS, type DepositState, depositState, mined, publicClient, sendGas } from '../core/chain.js';
import { Limiter } from './limiter.js';

/** The most for one address: 25 times what it costs these days. A node that names a wild price must not empty the helper. */
const MOST_PER_GIFT = 3n * 10n ** 14n;
const MOST_PER_DAY = 2n * 10n ** 15n;
const DAY_MS = 86_400_000;
const PER_PERSON_AND_DAY = 3;
/** A deposit worth it: one dollar of the coin that is paid in. */
const LEAST_DEPOSIT = 10n ** 18n;
/** So long a payment counts as on its way. Meanwhile the same address gets no second one. */
const ON_ITS_WAY_MS = 10 * 60_000;

/** What the helper asks of the chain. Replaced in tests. */
export interface Ways {
  state: (owner: Hex) => Promise<DepositState>;
  /** How many transactions this address has ever sent. */
  sentBy: (owner: Hex) => Promise<number>;
  /** What the helper has left. */
  purse: () => Promise<bigint>;
  send: (to: Hex, wei: bigint, gasPrice: bigint) => Promise<Hex>;
  mined: (hash: Hex) => Promise<unknown>;
}
export const overNodes = (helper: PrivateKeyAccount, token: Hex): Ways => ({
  state: (owner) => depositState(owner, token),
  sentBy: (address) => publicClient().getTransactionCount({ address }),
  purse: () => publicClient().getBalance({ address: helper.address }),
  send: (to, wei, gasPrice) => sendGas(helper, to, wei, gasPrice),
  mined,
});

export class GasHelper {
  /** One payment after the other: the next one may only go out when the last one stands. */
  private queue: Promise<unknown> = Promise.resolve();
  private paid = new Map<Hex, { at: number; done: Promise<boolean> }>();
  private day = { since: -Infinity, given: 0n };
  private people: Limiter;

  constructor(private ways: Ways, private report: (what: string, why?: unknown) => void, private now: () => number = Date.now) {
    this.people = new Limiter(PER_PERSON_AND_DAY, DAY_MS, now);
  }

  /** Pays the fee of this person's deposit address if it is due. True: the BNB is on its way, or there already. */
  pay(userId: number, owner: Hex): Promise<boolean> {
    // The same address in other letters is the same address.
    const to = owner.toLowerCase() as Hex;
    for (const [address, { at }] of this.paid) if (this.now() - at >= ON_ITS_WAY_MS) this.paid.delete(address);
    const before = this.paid.get(to);
    if (before) return before.done;
    const sent = this.queue.then(() => this.give(userId, to));
    this.queue = sent.then((hash) => (typeof hash === 'string' ? this.ways.mined(hash) : undefined)).catch(() => undefined);
    const done = sent.then(Boolean, (e) => (this.report('The gas helper could not pay a fee', e), false));
    this.paid.set(to, { at: this.now(), done });
    // Whoever got nothing may ask again at once.
    void done.then((ok) => ok || this.paid.delete(to));
    return done;
  }

  /** The payment that went out. True: there is enough already. False: this address gets none. */
  private async give(userId: number, to: Hex): Promise<Hex | boolean> {
    const [s, sent] = await Promise.all([this.ways.state(to), this.ways.sentBy(to)]);
    if (s.gasBalance >= s.approvalCost) return true;
    if (sent > 0 || s.tokenBalance < LEAST_DEPOSIT || s.allowance >= s.tokenBalance) return false;
    // Twice what it costs right now: the price may go up until the person presses.
    const gift = s.approvalCost * 2n;
    if (gift > MOST_PER_GIFT) return this.report('The gas helper pays nothing for now', 'The network fee on BNB Chain is far higher than usual, or a public node names a wrong one.'), false;
    if (this.now() - this.day.since >= DAY_MS) this.day = { since: this.now(), given: 0n };
    if (this.day.given + gift > MOST_PER_DAY) return this.report('The gas helper has given all it may in one day'), false;
    if (!this.people.take(userId)) return false;
    const hash = await this.ways.send(to, gift, s.approvalCost / APPROVAL_GAS);
    this.day.given += gift;
    void this.ways.purse().then((left) => {
      if (left < gift * 11n) this.report('The gas helper has BNB for no more than ten people', 'Send its address a little more.');
    }, () => undefined);
    return hash;
  }
}
