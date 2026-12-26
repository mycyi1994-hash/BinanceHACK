// Which account the bot watches. Its view-only keys show everything that ever happens in it, to the
// bot and to whoever that Telegram account belongs to. So the screens here say whose it is, and ask.
import { shortAddress } from '../../../src/core/format';
import { log } from '../log';
import { type Screen, back, go, hasBelow, needsArrow, restart, show, toast, turnInto } from '../nav';
import { askForDigits, leaveUnlinked, linkBot, needsDigits, notWatched, otherWatched } from '../session';
import { state, t } from '../state';
import { buzz, telegramUser } from '../telegram';
import { explain, isTrouble, raw } from '../trouble';
import { esc, facts, group, icon, kv, note, pill, remark, sentences, topRow } from '../ui';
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
    if (needsDigits) return turnInto(typeDigits(true, next));
    await linkBot(true);
    if (page.live) goOn(next);
  });
};

/** What stands at the top right after something was done with the account, and below it the head of what comes next. */
const after = (just: string | undefined, head: string): string =>
  just ? `<div class="gotten"><span class="stampmark">${icon('check', 32, true)}</span><h1>${just}</h1></div><h2 class="part">${head}</h2>` : `<h1>${head}</h1>`;

const DIGITS = 4;
/** The last step to it, in the phone's browser: the digits that the bot has just written into the chat, see `needsDigits`. */
export const typeDigits = (replace: boolean, next?: Screen, just?: string): Screen => () => {
  const w = t().known;
  const page = show(`${topRow({ back: needsArrow() })}${after(just, w.digits)}<p class="sub">${sentences(w.digitsSub)}</p>
    <label class="digits"><input id="digits" inputmode="numeric" autocomplete="one-time-code" maxlength="${DIGITS}" aria-label="${w.digits}" aria-describedby="hint"><span id="tiles" aria-hidden="true"></span></label>
    <p id="hint" class="hint" aria-live="assertive" aria-atomic="true"></p>
    <div class="stack">${remark('alert', w.digitsNone)}</div>
    <div class="foot">${pill('anew', w.digitsAgain, 'soft')}${pill('no', t().later, 'bare')}</div>`);
  const field = page.el<HTMLInputElement>('digits');
  const draw = (busy = false) => {
    page.fill('tiles', Array.from({ length: DIGITS }, (_, i) => `<i${i === Math.min(field.value.length, DIGITS - 1) ? ' class="at"' : ''}>${field.value[i] ?? ''}</i>`).join(''));
    page.el('tiles').toggleAttribute('data-busy', busy);
    field.readOnly = busy;
  };
  /** Begins with empty tiles, and says why. */
  const again = (why = '') => {
    field.value = '';
    draw();
    page.fill('hint', why);
  };
  const ask = async (why?: string) => {
    again(why);
    await askForDigits();
  };
  const failed = (e: unknown) => {
    log(`digits: ${raw(e)}`);
    buzz('error');
    again(explain(e, state.lang));
  };
  field.addEventListener('input', async () => {
    field.value = field.value.replace(/\D/g, '');
    page.fill('hint', '');
    draw(field.value.length === DIGITS);
    if (field.value.length < DIGITS) return;
    try {
      const how = await linkBot(replace, field.value);
      if (!page.live) return;
      buzz('success');
      if (how === 'other') turnInto(chooseAccount(next));
      else goOn(next);
    } catch (e) {
      if (!page.live) return;
      failed(e);
      field.focus({ preventScroll: true });
      // Guessed at too often, or too old: the bot writes new ones by itself.
      if (isTrouble(e, 'digitsOver')) askForDigits().catch(failed);
    }
  });
  page.on('anew', async () => {
    await ask();
    if (page.live) toast(w.digitsSent);
  });
  page.on('no', () => goOn(just ? next : undefined));
  ask().catch(failed);
};

/** The bot could watch the account on this phone and does not. `just`: what was done with that account a moment ago. */
export const askToWatch = (next?: Screen, just?: string): Screen => () => {
  const w = t().known;
  const theirs = otherWatched();
  const page = show(`${topRow({ back: needsArrow() })}${after(just, w.askHead)}
    ${facts([['bell', w.tells, w.tellsSub], ['eye', w.sees, w.seesSub], ['lock', w.never, w.neverSub]])}
    <div class="stack">${group([kv(w.mine, shortAddress(state.wallet!.payAddress)), theirs ? kv(w.theirs, shortAddress(theirs)) : ''])}${theirs ? `<p class="said">${w.askInstead}</p>` : ''}${whose()}</div>
    <div class="foot">${pill('yes', w.yes)}${pill('no', w.no, 'bare')}</div>`);
  page.on('yes', async () => {
    // Both accounts stand on this screen, and what happens to the other one.
    if (needsDigits) return turnInto(typeDigits(!!theirs, next));
    const how = await linkBot(!!theirs);
    if (page.live) how === 'other' ? turnInto(chooseAccount(next)) : goOn(next);
  });
  page.on('no', () => {
    leaveUnlinked();
    goOn();
  });
};
