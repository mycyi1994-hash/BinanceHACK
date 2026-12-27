// For screens that need the balance: a placeholder until it is there, the reason when it cannot be
// read, and the screen drawn anew when something comes in or goes out while it is open.
import { ApiError } from '../../../src/core/anomapay';
import { type Look, lastLook, look } from '../balance-now';
import { whenBack } from '../line';
import { log } from '../log';
import { type Page, anew, repeat, show, turnInto } from '../nav';
import { isUnsettled } from '../purse';
import { state, t } from '../state';
import { raw, reassure } from '../trouble';
import { note, pill, wait } from '../ui';
import { notHere } from './message';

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

/** AnomaPay turns this place away: to try again would lead back here. */
const isAway = (e: unknown): boolean => e instanceof ApiError && e.regionBlocked;
/** For a screen that asks for something before it needs the balance. Who cannot go on from it hears so before they type anything, and the balance is there sooner. */
export const lookAhead = (page: Page): void => void look(60_000).catch((e: unknown) => page.live && isAway(e) && turnInto(notHere));

/**
 * `top`: what stands above the balance and needs none of it. `draw` draws the whole screen and
 * keeps by itself what was typed or chosen. `attached` gets the placeholder, for what can be
 * pressed in it already. `noData`: what could not be read, where that is not the balance.
 */
export function withLook(top: () => string, draw: (l: Look) => Page, { attached, noData = t().home.noData }: { attached?: (page: Page) => void; noData?: string } = {}): void {
  const known = lastLook();
  if (known) return keepUp(draw(known), known, draw);
  const page = show(`${top()}<div id="wait" class="waiting" aria-live="polite">${wait(9)}</div>`);
  /** While it is on its way it shimmers in the middle. Why it did not come stands where the rest would: right below the title. */
  const say = (html: string, waiting: boolean) => {
    page.el('wait').classList.toggle('waiting', waiting);
    page.fill('wait', html);
  };
  let failed = false;
  const read = async () => {
    failed = false;
    say(wait(9), true);
    try {
      const l = await look(60_000);
      if (page.live) keepUp(draw(l), l, draw);
    } catch (e) {
      log(`failed: ${raw(e)}`);
      if (!page.live) return;
      if (isAway(e)) return turnInto(notHere);
      failed = true;
      say(`<div class="notices">${note('alert', noData, { sub: reassure(e, state.lang, 'look', !!state.practice), kind: 'bad' })}</div>${pill('again', t().retry, 'soft')}`, false);
    }
  };
  page.acts({ again: read });
  whenBack(() => page.live, () => failed && read());
  attached?.(page);
  void read();
}
