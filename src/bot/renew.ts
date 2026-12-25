// Which coins there are and at which contracts: AnomaPay says so, and may change it at any time.
// The bot starts with what it heard last, or with the copy in its code, and takes over newer
// settings while it runs, in the one `chain` that all of its parts look at. Orders do not depend on
// it: the phone asks AnomaPay by itself. But a coin the bot does not know can neither be ordered in
// the chat nor called by its name.
import { type ChainSettings, checkedSettings } from '../core/config.js';

/**
 * Renews `chain` each time it is called, and hands it to `keep` for the next start. Whatever goes
 * wrong, the bot goes on with what it has, and whoever runs it hears of it once, and once more when
 * it is `over`.
 */
export function renewal(chain: ChainSettings, read: () => Promise<unknown>, report: (what: string, why?: unknown) => void, { keep, over }: { keep?: (chain: ChainSettings) => void; over?: (what: string) => void } = {}): () => Promise<void> {
  let told = '';
  const say = (what: string, why?: unknown) => {
    if (what === told) return;
    if (what) report(what, why);
    else over?.(told);
    told = what;
  };
  return async () => {
    try {
      Object.assign(chain, checkedSettings(await read(), chain));
    } catch (e) {
      return say('AnomaPay’s list of coins could not be read from here. The bot goes on with the one it has, so it does not know coins that were added since', e);
    }
    if (!chain.enabled) return say('AnomaPay has switched BNB Chain off. People see what they have, but cannot trade until it is back');
    keep?.(chain);
    if (chain.strange) return say('AnomaPay names contracts that this version does not know. Every phone asks before it signs for them. Look for a new version of AnomaEASY', chain.strange);
    say('');
  };
}
