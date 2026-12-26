// For screens that need the balance: a placeholder until it is there, the reason when it cannot be
// read, and the screen drawn anew when something comes in or goes out while it is open.
import { type Look, lastLook, look } from '../balance-now';
import { log } from '../log';
import { type Page, anew, repeat, show } from '../nav';
import { isUnsettled } from '../purse';
import { state, t } from '../state';
import { raw, reassure } from '../trouble';
import { note, pill, wait } from '../ui';

/** What a screen drawn from it shows: the past, what can be used now, and whether there may be more in a moment. */
const same = (a: Look, b: Look) =>
  a.seen.past.length === b.seen.past.length && a.bal.settling === b.bal.settling && a.bal.synced === b.bal.synced && a.bal.bySymbol.size === b.bal.bySymbol.size && [...a.bal.bySymbol].every(([symbol, units]) => b.bal.bySymbol.get(symbol) === units);

/** Money that was just put in shows up a few seconds later, and a trade from the chat can end at any time. */
function keepUp(page: Page, shown: Look, draw: (l: Look) => Page): void {
  repeat(page, async () => {
    const l = await look(isUnsettled(shown.bal) ? 3_000 : 60_000);
    if (page.live && !same(l, shown)) {
      const next = anew(() => draw(l));
      if (!next) return 1_000;
      keepUp(next, l, draw);
    }
    return isUnsettled(l.bal) ? 4_000 : 30_000;
  });
}

/**
 * `top`: what stands above the balance and needs none of it. `draw` draws the whole screen and
 * keeps by itself what was typed or chosen. `attached` gets the placeholder, for what can be
 * pressed in it already.
 */
export function withLook(top: () => string, draw: (l: Look) => Page, attached?: (page: Page) => void): void {
  const known = lastLook();
  if (known) return keepUp(draw(known), known, draw);
  const page = show(`${top()}<div id="wait" class="waiting" aria-live="polite">${wait(9)}</div>`);
  const read = async () => {
    page.fill('wait', wait(9));
    try {
      const l = await look(60_000);
      if (page.live) keepUp(draw(l), l, draw);
    } catch (e) {
      log(`failed: ${raw(e)}`);
      page.fill('wait', note('alert', t().home.noData, { sub: reassure(e, state.lang, 'look', !!state.practice), kind: 'bad' }) + pill('again', t().retry, 'soft'));
    }
  };
  page.acts({ again: read });
  attached?.(page);
  void read();
}
