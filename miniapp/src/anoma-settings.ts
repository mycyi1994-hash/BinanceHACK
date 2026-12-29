// AnomaPay's settings for BNB Chain, the way this phone has them: which coins there are, at which
// contracts, and with which keys a fee is paid. They hardly ever change, so they are kept for a while,
// and those that were named last on this phone will do while AnomaPay is silent.
import { type AnomaPayBackend, ApiError } from '../../src/core/anomapay';
import { type ChainSettings, type Heard, SNAPSHOT, chainOf, checkedSettings, keptSettings } from '../../src/core/config';
import { ago, now } from './clock';
import { memory } from './memory';
import { Trouble } from './trouble';

/** AnomaPay's settings (tokens, contracts, fee keys) are good for this long, then they are asked for again. */
const SETTINGS_MS = 3600_000;
/** And for so long when there was no answer, or when AnomaPay had switched BNB Chain off. */
const SETTINGS_SOON_MS = 60_000;
/** Whoever only wants to look does not wait longer than this for them (milliseconds). */
const LOOK_MS = 3_000;
/** What AnomaPay has named last on this phone (`Heard`). */
const SETTINGS_KEY = 'settings-v1';
/** The contracts that this version does not know and the person has said yes to. */
const AGREED_KEY = 'agreed-contracts-v1';

export class AnomaSettings {
  /** `good`: how long they are used without asking again (milliseconds). */
  private asked?: { at: number; good: number; chain: Promise<ChainSettings> };
  /** The newest settings that AnomaPay itself has named on this phone, today or on another day. */
  private known = keptSettings(memory.read(SETTINGS_KEY));
  /** Why the last question about them had no good answer, if it had none. */
  silent?: unknown;
  /** Whether AnomaPay itself has answered since this page was opened. Then it opens here. */
  heard = false;
  private agreed?: string;

  constructor(private backend: AnomaPayBackend) {}

  /** AnomaPay's current settings for BNB Chain: token list, contract addresses, fee keys. */
  current(): Promise<ChainSettings> {
    const old = this.asked;
    if (old && ago(old.at) < old.good) return old.chain;
    const next = { at: now(), good: SETTINGS_MS, chain: this.backend.settings().then((s) => checkedSettings(s, this.known)) };
    next.chain = next.chain.then(
      (said) => {
        this.silent = undefined;
        this.heard = true;
        // The same settings stay the same object: what was found out with them, such as prices, holds on to it.
        const chain = this.known && JSON.stringify(said) === JSON.stringify(this.known) ? this.known : said;
        if (chain.enabled) memory.write(SETTINGS_KEY, { at: now(), chain: (this.known = chain) } satisfies Heard);
        else next.good = SETTINGS_SOON_MS;
        return chain;
      },
      (e) => {
        this.silent = e;
        // They hardly ever change, so older ones are better than none.
        if (this.asked === next) this.asked = old && { at: now(), good: SETTINGS_SOON_MS, chain: old.chain };
        if (old) return old.chain;
        throw e;
      },
    );
    this.asked = next;
    return next.chain;
  }

  /**
   * The settings for somebody who only looks. The records of the account lie with another server of
   * AnomaPay's. So when the one that names the settings is silent or slow, those it has named before
   * will do, or on a phone that it has never answered yet, those that came with this app. But where it
   * turns the whole region away, this app does not look for a way around that. It says so then (451),
   * and does not just keep silent.
   */
  async forLooking(): Promise<ChainSettings> {
    const asked = this.current();
    const known = this.known ?? chainOf(SNAPSHOT);
    const inTime = LOOK_MS - ago(this.asked!.at);
    return Promise.race([
      asked.catch((e) => {
        if (e instanceof ApiError && e.regionBlocked) throw e;
        return known;
      }),
      new Promise<ChainSettings>((ok) => setTimeout(() => ok(known), inTime)),
    ]);
  }

  get likely(): ChainSettings | undefined {
    return this.known;
  }
  /** Whether AnomaPay has not answered so far, or not in a way that this app can read. Whoever wants to put money in has to wait then. */
  get mute(): boolean {
    return !this.heard || this.silent !== undefined;
  }

  /** What keeps this app from moving money with these settings of AnomaPay, if anything does. */
  objection(chain: ChainSettings): Trouble | undefined {
    if (!chain.enabled) return new Trouble({ code: 'paused' });
    if (!chain.strange || [this.agreed, memory.get(AGREED_KEY)].includes(chain.strange)) return undefined;
    return new Trouble({ code: 'newContracts', contracts: chain.strange });
  }
  /** The person has read about these `newContracts` and goes on. */
  agree(contracts: string): void {
    this.agreed = contracts;
    memory.set(AGREED_KEY, contracts);
  }
  /** The settings for a step that moves money. */
  async forMoney(): Promise<ChainSettings> {
    const chain = await this.current();
    const no = this.objection(chain);
    if (no) throw no;
    return chain;
  }
}
