// Which account the bot watches. Its view-only keys show everything that ever happens in it, to the
// bot and to whoever that Telegram account belongs to. So the screens here say whose it is, and ask.
import { shortAddress } from '../../../src/core/format';
import { pause } from '../../../src/core/patience';
import { askForDigits, isLookedInto, leaveUnlinked, linkBot, needsDigits, notWatched, otherWatched } from '../link';
import { log } from '../log';
import { type Screen, back, go, hasBelow, needsArrow, show, toast, turnInto } from '../nav';
import { state, t } from '../state';
import { buzz, telegramUser } from '../telegram';
import { explain, isTrouble, raw } from '../trouble';
import { esc, facts, group, icon, kv, note, pill, remark, sentences, topRow } from '../ui';
import { restore } from './backup';
import { goHome } from './ways';

/** Who would see the account, or sees it already, and what to do if that is somebody else: `say` has the words for it. */
const whose = (say: (name: string) => string): string => {
  const name = telegramUser()?.name;
  return name ? remark('alert', say(esc(name))) : '';
};

/** On to where the person was going, or back to where they came from. */
const goOn = (next?: Screen) => (next ? turnInto(next) : hasBelow() ? back() : goHome(undefined, 'forward'));

/** One line that leads to the question. Nothing when the bot watches this account, or when the person does not want that. */
export const unwatchedNote = (): string => (notWatched() ? note('eye', otherWatched() ? t().known.botHead : t().home.unlinked, { sub: t().home.unlinkedSub, act: 'watch' }) : '');
export const toWatching = () => go(otherWatched() ? chooseAccount() : askToWatch());

/** This phone holds one account, the bot watches another. Nothing is replaced without a choice. `next`: where the person was going. */
export const chooseAccount = (next?: Screen): Screen => () => {
  const theirs = otherWatched();
  if (!theirs) return goOn(next);
  const w = t().known;
  // The account itself is the button, and below it stands what the choice means.
  const one = (id: string, name: string, address: string, means: string) => `<button id="${id}" class="row"><span><b>${name}</b><small class="num">${shortAddress(address)}</small><small>${means}</small></span>${icon('chev', 18)}</button>`;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.which}</h1>
    <div class="stack">${group([one('restore', w.theirs, theirs, w.theirsSub), one('use', w.mine, state.wallet!.payAddress, w.mineSub)])}${whose((name) => w.chooseWhose(name, w.mine))}</div>`);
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

/** So long the answer to a "no" is waited for. Without one the bot is told once more at the next opening. */
const HEARS_MS = 4_000;
/** The bot could watch the account on this phone and does not, or it does so already, from another phone or browser. */
export const askToWatch = (next?: Screen): Screen => () => {
  const w = t().known;
  const [theirs, still] = [otherWatched(), isLookedInto()];
  // Whoever has it already knows what it does. For them it counts who sees the account now, and what goes with a "no".
  const { forgets, silent, stays } = t().settings;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${still ? w.stillHead : w.askHead}</h1>${
    still
      ? `<p class="sub">${w.stillSub}</p><div class="stack">${whose(w.stillWhose)}</div><h2 class="part">${w.ifNot}</h2>${facts([['blind', ...forgets], ['mute', ...silent], ['lock', ...stays]])}`
      : `${facts([['bell', w.tells], ['eye', w.sees], ['lock', w.never]])}<div class="stack">${theirs ? `${group([kv(w.mine, shortAddress(state.wallet!.payAddress)), kv(w.theirs, shortAddress(theirs))])}<p class="said">${w.askInstead}</p>` : ''}${whose(w.askWhose)}</div><p class="said below">${w.elseNot}</p>`
  }
    <div class="foot stick whole">${pill('yes', still ? w.stillYes : w.yes)}${pill('no', still ? w.stillNo : w.no, 'bare')}</div>`);
  page.on('yes', async () => {
    // Both accounts stand on this screen, and what happens to the other one.
    if (needsDigits) return turnInto(typeDigits(!!theirs, next));
    const how = await linkBot(!!theirs);
    if (page.live) how === 'other' ? turnInto(chooseAccount(next)) : goOn(next);
  });
  page.on('no', async () => {
    const heard = await Promise.race([leaveUnlinked(), pause(HEARS_MS).then(() => false)]);
    if (page.live) goOn();
    if (!heard) toast(w.notHeard, true);
  });
};
