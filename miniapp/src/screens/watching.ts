// Which account the bot watches. Its view-only keys show everything that ever happens in it, to the
// bot and to whoever that Telegram account belongs to. So the screens here say whose it is, and ask.
import { shortAddress } from '../../../src/core/format';
import { type Screen, back, go, hasBelow, needsArrow, restart, show, turnInto } from '../nav';
import { leaveUnlinked, linkBot, notWatched, otherWatched } from '../session';
import { state, t } from '../state';
import { telegramUser } from '../telegram';
import { esc, facts, group, icon, kv, note, pill, remark, topRow } from '../ui';
import { restore } from './backup';
import { home } from './home';

/** Whose Telegram this is. Where Telegram does not keep the key, the page may also have been opened by somebody else's link. */
const whose = (): string => {
  const w = t().known;
  const name = telegramUser()?.name;
  const byLink = state.kept === 'browser';
  return name || byLink ? remark('alert', name ? w.askWhose(esc(name), byLink) : w.askLink) : '';
};

/** On to where the person was going, or back to where they came from. */
const goOn = (next?: Screen) => (next ? turnInto(next) : hasBelow() ? back() : restart(home, undefined, 'forward'));

/** One line that leads to the question. Nothing when the bot watches this account, or when the person does not want that. */
export const unwatchedNote = (): string => (notWatched() ? note('eye', otherWatched() ? t().known.botHead : t().home.unlinked, { sub: t().home.unlinkedSub, act: 'watch' }) : '');
export const toWatching = () => go(otherWatched() ? chooseAccount() : askToWatch());

/** This phone holds one account, the bot watches another. Nothing is replaced without a choice. `next`: where the person was going. */
export const chooseAccount = (next?: Screen): Screen => () => {
  const theirs = otherWatched();
  if (!theirs) return goOn(next);
  const w = t().known;
  // What each choice means stands with the account it is about.
  const one = (name: string, address: string, means: string) => `<div class="which">${kv(name, shortAddress(address))}<p class="said">${means}</p></div>`;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.botHead}</h1><p class="sub">${w.botSub}</p>
    <div class="stack">${group([one(w.theirs, theirs, w.theirsSub), one(w.mine, state.wallet!.payAddress, w.mineSub)])}${whose()}</div>
    <div class="foot">${pill('restore', w.restore)}${pill('use', w.use, 'soft')}</div>`);
  page.on('restore', () => go(restore()));
  page.on('use', async () => {
    await linkBot(true);
    if (page.live) goOn(next);
  });
};

/** The bot could watch the account on this phone and does not. `just`: what was done with that account a moment ago. */
export const askToWatch = (next?: Screen, just?: string): Screen => () => {
  const w = t().known;
  const theirs = otherWatched();
  const page = show(`${topRow({ back: needsArrow() })}${just ? `<div class="gotten"><span class="stampmark">${icon('check', 32, 3.2)}</span><h1>${just}</h1></div><h2 class="part">${w.askHead}</h2>` : `<h1>${w.askHead}</h1>`}
    ${facts([['bell', w.tells, w.tellsSub], ['eye', w.sees, w.seesSub], ['lock', w.never, w.neverSub]])}
    <div class="stack">${group([kv(w.mine, shortAddress(state.wallet!.payAddress)), theirs ? kv(w.theirs, shortAddress(theirs)) : ''])}${theirs ? `<p class="said">${w.askInstead}</p>` : ''}${whose()}</div>
    <div class="foot">${pill('yes', w.yes)}${pill('no', w.no, 'bare')}</div>`);
  page.on('yes', async () => {
    // Both accounts stand on this screen, and what happens to the other one.
    const how = await linkBot(!!theirs);
    if (page.live) how === 'other' ? turnInto(chooseAccount(next)) : goOn(next);
  });
  page.on('no', () => {
    leaveUnlinked();
    goOn();
  });
};
