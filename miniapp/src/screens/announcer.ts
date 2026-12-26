// What comes up on the home screen by itself is said, too, to those who listen instead of look: the sum when it
// is there, and the head of every new notice. Never what lies under the glass.
import { discreet } from '../discreet';
import { aloud } from '../marks';
import type { Page } from '../nav';
import { t } from '../state';
import { esc } from '../ui';
import { card } from './ways';

/** So long the title of the screen is being said. What is said in the same moment would be cut off by it. */
const TITLE_MS = 1000;

/** A head as it is told: without what lies under the glass, also while the glass is still on its way over it. */
function headOf(x: Element): string {
  const told = x.cloneNode(true) as Element;
  if (discreet()) told.querySelectorAll('.slide > span').forEach((amount) => amount.remove());
  return told.textContent!.replace(/\s+/g, ' ').replace(/ ·.*/, '').trim();
}

/** `total`: where the sum stands. */
export function announcer(page: Page, total: HTMLElement): { tell: (read: boolean) => void; hush: () => void } {
  const sum = t().home.balance;
  let known: string[] | undefined;
  let unsaid: string[] = [];
  let quiet: ReturnType<typeof setTimeout> | undefined;
  let veiled = discreet();
  const openedAt = performance.now();
  return {
    /** After every drawing. `read`: the sum is there. */
    tell: (read) => {
      if (card.turned) return;
      const all = [...(read ? [sum] : []), ...[...page.root.querySelectorAll('#ways h2, #notices b')].map(headOf)];
      // That the amounts are covered now, or no longer, is no news: whoever listens has just pressed that.
      const news = known && veiled === discreet() && all.filter((x) => !known!.includes(x));
      [known, veiled] = [all, discreet()];
      if (!news || !news.length) return;
      unsaid.push(...news);
      clearTimeout(quiet);
      quiet = setTimeout(() => {
        if (card.turned) return;
        // While the glass slides over the sum, the sum still stands below it.
        page.fill('news', unsaid.map((x) => (x === sum ? `${x}: ${discreet() ? t().paper.hidden : total.textContent}` : esc(x))).join('. '));
        unsaid = [];
        // Heard by then. An amount that is covered later must not stand here any longer.
        quiet = setTimeout(() => page.fill('news', ''), 5000);
      }, Math.max(0, openedAt + TITLE_MS - performance.now()));
    },
    /** Nothing of what was to be said, or stands there to be read, is said any more. */
    hush: () => {
      clearTimeout(quiet);
      unsaid = [];
      page.fill('news', '');
      aloud('');
    },
  };
}
