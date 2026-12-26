// An order that was made in the chat, or by a button under one of the bot's messages.
import { ask } from '../bot';
import { now } from '../clock';
import { resume } from '../job';
import { askBot, botWatches, otherWatched } from '../link';
import type { OrderView } from '../live';
import { log } from '../log';
import { type Screen, needsArrow, show, turnInto } from '../nav';
import { state, t } from '../state';
import { Trouble, raw } from '../trouble';
import { topRow, wait } from '../ui';
import { broken, message, toAccount, toChat } from './message';
import { closedBy, over } from './order-over';
import { review } from './review';
import { askToWatch, chooseAccount } from './watching';
import { outcome } from './ways';

/** Draws a placeholder, does the work, and goes where it leads. */
const finding = (work: () => Promise<Screen>): Screen => async () => {
  const page = show(`${topRow({ back: needsArrow() })}<h1>${wait(8)}</h1><p>${wait(14)}</p>`);
  try {
    const next = await work();
    if (page.live) turnInto(next);
  } catch (e) {
    log(`failed: ${raw(e)}`);
    if (!page.live) return;
    const last = over(e);
    if (last) return turnInto(last);
    // Drawn over this screen and not in its place: "try again" runs it once more.
    broken(e, toChat())();
  }
};

export const order = (id: string): Screen =>
  finding(async () => {
    // Who may see this account must be known before a deal with real money, see below.
    if (!state.me) await askBot().catch((e) => log(`bot: ${raw(e)}`));
    const found = await ask<OrderView>(`/api/order/${encodeURIComponent(id)}`);
    const again = order(id);
    const until = now() + found.left;
    const closed = closedBy(found);
    // It is this phone that has it on its way, so it can show how it stands.
    if (closed && resume(id)) return outcome;
    if (closed) throw closed;
    if (found.left <= 0) throw new Trouble({ code: 'orderOld' });
    if (!found.practice) {
      const w = t().order;
      if (!state.wallet) return message({ head: w.noAccount, sub: w.noAccountSub, mark: ['key', 'calm'], ways: [toAccount(), toChat()] });
      // The bot is told how the deal ends. That is only done for a person who has said yes to that.
      if (otherWatched()) return chooseAccount(again);
      if (!botWatches()) return askToWatch(again);
    }
    return review({ order: found, until, again, less: (amount) => offer({ less: id, amount }, found.practice === true) });
  });

/** What a button under one of the bot's messages stands for: a scheduled buy, one for so much cash, or selling a share of a coin (in percent). `less`: a smaller one in place of this order, not quite all of what it sells or a purchase for `amount`. */
type Offer = { plan: string } | { buy: string; amount: number } | { sell: string; share: number } | { less: string; amount?: number };

/** Makes that order, at the price of now, and opens it. */
export const offer = (what: Offer, practice: boolean): Screen => finding(async () => order((await ask<{ id: string }>('/api/offer', { ...what, practice })).id));
