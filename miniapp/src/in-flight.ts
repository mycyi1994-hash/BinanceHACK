// What this phone has handed over a moment ago. AnomaPay's indexer learns of a transaction some seconds
// later, and in two steps: what it used up, and what it made. Until then this knows which records are not
// to be used again, and which are still missing. It is written down in the browser, so closing the app
// changes nothing, and what one window knows holds for the others, too.
import type { AppResource } from '@anomaorg/anoma-app-sdk';
import { type Handed, type Trace, MARKS_MS, recordId } from '../../src/core/balance';
import { isPast, now } from './clock';
import { memory, ofAccount } from './memory';

/** So many of the newest requests of this phone are remembered, with what each uses up and makes. */
const REQUESTS = 20;

/**
 * Names of records, each forgotten after a while. What stands in the browser counts: so closing the
 * app changes nothing, and what one tab has added or dropped holds for the others, too.
 */
class Recent {
  /** Only for a browser that keeps nothing. */
  private alone?: Array<[string, number]>;
  constructor(private name: string, private ms: number) {}

  all(): Set<string> {
    return new Set(this.entries().map(([id]) => id));
  }
  add(ids: string[]): void {
    const at = now();
    this.keep([...this.without(ids), ...ids.map((id): [string, number] => [id, at])]);
  }
  drop(ids: string[]): void {
    if (ids.length) this.keep(this.without(ids));
  }
  private without = (ids: string[]) => this.entries().filter(([id]) => !ids.includes(id));
  private keep(entries: Array<[string, number]>): void {
    this.alone = memory.write(this.name, Object.fromEntries(entries)) ? undefined : entries;
  }
  private entries(): Array<[string, number]> {
    const kept = this.alone ?? Object.entries((memory.read(this.name) ?? {}) as Record<string, unknown>);
    return kept.filter((x): x is [string, number] => typeof x[1] === 'number' && !isPast(x[1], this.ms));
  }
}

/** The requests of an account, as far as what stands there can be one. */
const requestsIn = (kept: unknown): Handed[] => (Array.isArray(kept) ? (kept as Array<Partial<Handed> | null>).filter((x): x is Handed => Array.isArray(x?.used) && Array.isArray(x.made)) : []);

export class InFlight {
  /** Records this phone handed over a moment ago: the indexer still lists them for a while. */
  private spent: Recent;
  /** Records of finished transactions that belong to this account: the indexer does not list them yet. */
  private coming: Recent;
  /** And what those transactions have used up for certain. */
  private gone: Recent;
  /** What the newest requests of this phone use up and make: also here, for a browser that keeps nothing. */
  private newest: Handed[] = [];
  /** Under this name they stand in the browser. */
  private handed: string;

  constructor(payAddress: string) {
    const mine = (what: string) => ofAccount(what, payAddress);
    this.spent = new Recent(mine('spent'), 10 * 60_000);
    // As long as it is known what is missing, nothing else may be taken for the truth. For how long, see `weigh` in balance.ts.
    this.coming = new Recent(mine('coming'), 86_400_000);
    this.gone = new Recent(mine('gone'), 86_400_000);
    this.handed = mine('handed');
  }

  /** The newest requests of this phone. */
  requests(): Handed[] {
    return [...requestsIn(memory.read(this.handed)), ...this.newest];
  }

  /**
   * Sets aside what a request uses up, before it is handed over and not only once AnomaPay has answered: the
   * app may be closed in between. It comes back when AnomaPay says that nothing became of the request
   * (`release`), and after a while without any word from it.
   */
  take({ used, made }: Handed): void {
    this.spent.add(used);
    this.newest.push({ used, made });
    memory.write(this.handed, [...requestsIn(memory.read(this.handed)), { used, made }].slice(-REQUESTS));
  }
  /** Nothing came of a request, so its records are free again. `held`: those that another open one has taken as well are not. */
  release(used: string[], held: string[] = []): void {
    this.spent.drop(used.filter((id) => !held.includes(id)));
  }
  /** AnomaPay is still at it: these records are tied up, however long that takes. */
  hold(used: string[]): void {
    this.spent.add(used);
  }
  /** It went through. */
  done({ used, made }: Handed): void {
    this.coming.add(made);
    this.gone.add(used);
  }

  /**
   * The transactions of which the indexer has said what they used up, and not yet what they made: a
   * purchase would look as if everything had been sent away. This phone knows what it has handed
   * over. But the same records may have been used by another phone with the same words, and then
   * what this one waits for never comes. So without AnomaPay's word that its own request went
   * through, it does not wait for long, and not at all once anything is listed that this
   * transaction has made.
   */
  partly(handed: Handed[], own: Map<string, Trace>): Set<string> {
    const coming = this.coming.all();
    const whole = new Set([...own.values()].map((r) => r.made?.hash));
    return new Set(
      handed.flatMap(({ used, made }) => {
        if (!made.length) return [];
        const certain = made.some((id) => coming.has(id));
        return used.flatMap((id) => own.get(id)?.spent ?? []).flatMap(({ hash, at }) => (!whole.has(hash) && (certain || !isPast(at, MARKS_MS)) ? [hash] : []));
      }),
    );
  }

  /**
   * Leaves out records this phone has just used up. The indexer needs a few seconds to learn of a
   * transaction: until then it still lists the old records, and using one again would only get the
   * request refused. `settling` also as long as the new ones are missing (`torn`): money that is
   * only changing places must not look as if it were gone.
   */
  usable(unspent: AppResource[], known: Array<{ nonce: string; randSeed: string }> = unspent): { usable: AppResource[]; settling: boolean; torn: boolean } {
    // Also those that another phone with the same words has used up since.
    const listed = new Set(known.map(recordId));
    const spent = new Set([...this.spent.all(), ...this.gone.all()]);
    const usable = unspent.filter((r) => !spent.has(recordId(r)));
    const coming = [...this.coming.all()];
    const here = coming.filter((id) => listed.has(id));
    this.coming.drop(here);
    const torn = here.length < coming.length;
    return { usable, settling: torn || usable.length < unspent.length, torn };
  }
}
