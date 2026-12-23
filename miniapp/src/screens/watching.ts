// Which account the bot watches. It gets see-only keys, and whoever that Telegram account belongs
// to can read the balance from then on. So the screens here say whose it is and ask first.
import { shortAddress } from '../../../src/core/format';
import { type Screen, back, go, needsArrow, restart, show, turnInto } from '../nav';
import { leaveUnlinked, linkBot, otherWatched } from '../session';
import { state, t } from '../state';
import { telegramUser } from '../telegram';
import { Trouble } from '../trouble';
import { esc, kv, pill, remark, topRow } from '../ui';
import { restore } from './backup';
import { home } from './home';

const whose = () => {
  const name = telegramUser()?.name;
  return name ? remark('bell', t().known.askWhose(esc(name))) : '';
};
const goOn = (next?: Screen) => (next ? turnInto(next) : restart(home, undefined, 'forward'));

/** This phone holds one account, the bot watches another. Nothing is replaced without a choice. `next`: where the person was going. */
export const chooseAccount = (next?: Screen): Screen => () => {
  const theirs = otherWatched();
  if (!theirs) return goOn(next);
  const w = t().known;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.botHead}</h1><p class="sub">${w.botSub}</p>
    <div class="rows">${kv(w.theirs, shortAddress(theirs))}${kv(w.mine, shortAddress(state.wallet!.payAddress))}</div>${whose()}
    <div class="foot">${pill('restore', w.restore)}${pill('use', w.use, 'soft')}</div>`);
  page.on('restore', () => go(restore()));
  page.on('use', async () => {
    if ((await linkBot(true)) !== 'linked') throw new Trouble({ code: 'slow' });
    if (page.live) goOn(next);
  });
};

/** The bot could watch the account on this phone and does not. */
export const askToWatch = (next?: Screen): Screen => () => {
  const w = t().known;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.askHead}</h1><p class="sub">${w.askSub}</p>
    <div class="rows">${kv(w.mine, shortAddress(state.wallet!.payAddress))}</div>${whose()}
    <div class="foot">${pill('yes', w.yes)}${pill('no', w.no, 'bare')}</div>`);
  page.on('yes', async () => {
    const how = await linkBot();
    if (how === 'failed') throw new Trouble({ code: 'slow' });
    if (page.live) how === 'other' ? turnInto(chooseAccount(next)) : goOn(next);
  });
  page.on('no', () => {
    leaveUnlinked();
    back();
  });
};
