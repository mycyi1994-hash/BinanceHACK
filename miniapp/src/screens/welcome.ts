// The first screens: what this is, opening an account, and what to say when a key that should be
// on this phone cannot be had right now.
import { EXAMPLE_ADDRESS, EXAMPLE_TRADE, shortAddress } from '../../../src/core/format';
import { botWatches, linkQuietly, needsDigits, notWatched, setWordsChecked } from '../link';
import { type Page, type Screen, go, needsArrow, redraw, restart, sheet, show, toast } from '../nav';
import { fromHomeScreen } from '../opened';
import { layable, twice } from '../pair';
import { lockedBeside, newAccount, setLang, stopPractising, turnedAway, wakeAccount } from '../session';
import { inBrowser, state, t } from '../state';
import { closeApp, inTelegram, telegramUser, withBot } from '../telegram';
import { Trouble } from '../trouble';
import { brand, carried, esc, facts, icon, open, pill, remark, sentences, slogan, topRow } from '../ui';
import { restore, words } from './backup';
import { locked } from './locked';
import { type Way, message } from './message';
import { askToWatch, toWatching, typeDigits, unwatchedNote } from './watching';
import { came, card, goHome, hasReal, toPractice } from './ways';

/** Where somebody without an open account begins. What is known about a missing key comes first. */
export function welcome(): void {
  const { me, missing } = state;
  if (missing === 'locked') return void locked(() => goHome(undefined, 'forward'))();
  if (missing === 'notLoaded') return void closed(t().keys.broken, t().keys.brokenSub)();
  const theirs = me?.hasAccount && me.payAddress ? me.payAddress : undefined;
  // Without Telegram there is only the browser to keep a key. One that keeps nothing never had one.
  if (missing === 'silent' && !inTelegram) return void closed(t().keys.noStore, t().trouble.noStorage)();
  // A place that gives no answer may well hold the key, unless the bot says that there never was one.
  if (missing === 'silent' && (!me || theirs)) return void closed(t().keys.silent, t().keys.silentSub, theirs ? toRestore() : toFresh())();
  if (theirs || missing === 'asleep') return known(theirs);
  first();
}

/** One of the two buttons that open an account, on either of these screens. */
function opens(page: Page): void {
  page.on('words', () => go(restore()));
  page.on('open', async () => {
    if (!(await turnedAway())) return openNew(page);
    if (!page.live) return;
    const w = t().welcome;
    const s = sheet(`<h2>${t().home.blocked}</h2><p class="sub">${w.blockedSub}</p><div class="foot">${pill('try', w.tryIt)}${pill('anyway', w.anyway, 'bare')}</div>`, t().home.blocked);
    s.on('try', () => toPractice(page));
    s.on('anyway', () => openNew(page));
  });
}

const legal = () => `<p class="said center tiny">${t().unofficial}</p>`;
/** They have decided already, so this is not said what it is once more, but what an account takes and who can do what with it. */
function forAnAccount(): void {
  const w = t().welcome;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.open}</h1>
    ${facts([['check', w.asks], ['key', w.keyHere], ...(withBot ? [['eye', w.openNote[needsDigits ? 'page' : 'inside']] as const] : [])])}
    <div class="foot">${pill('open', w.open)}${pill('words', w.haveOne, 'bare')}${legal()}</div>`);
  opens(page);
}

/** Another language, for whoever is met in the wrong one. */
const otherLang = () => `<button id="lang" class="topword" lang="${state.lang === 'ko' ? 'en' : 'ko'}">${t().otherLang}</button>`;
function turnsLang(page: Page): void {
  page.on('lang', () => {
    setLang(state.lang === 'ko' ? 'en' : 'ko');
    redraw();
  });
}

/** Whoever has put the app on the home screen has used it before, and looks for their balance here. It is where it was, in Safari. */
function apart(): void {
  const [w, k] = [t().apart, t().known];
  const page = show(`${topRow({ back: needsArrow(), left: brand(), right: otherLang() })}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
    ${carried(w.there, w.by, w.here, true)}
    <div class="foot">${pill('words', k.restore)}${pill('open', k.fresh, 'soft')}${pill('try', t().welcome.tryIt, 'bare')}${legal()}</div>`);
  turnsLang(page);
  page.on('try', () => toPractice(page));
  opens(page);
}

function first(): void {
  const w = t().welcome;
  const real = hasReal();
  if (real && came.forReal) return forAnAccount();
  if (real && fromHomeScreen()) return apart();
  // The same trade twice. The address lies in the open for a moment, and then the glass goes over it.
  const [p, r] = [t().paper, t().receipt];
  const rows: Array<[string, string]> = [[p.paid, EXAMPLE_TRADE.paid], [p.got, EXAMPLE_TRADE.got]];
  const address = shortAddress(EXAMPLE_ADDRESS);
  const both = twice([
    { head: [p.cap, p.anyone], rows, who: `<span class="cover open num" role="img" aria-label="${p.hidden}">${address}</span>`, name: r.here },
    { head: [r.asOrdinary, p.anyone], rows, who: open(address), name: r.ordinary },
  ]);
  const page = show(`${topRow({ back: needsArrow(), left: brand(), right: otherLang() })}
    ${slogan(w.head, 'slogan')}<p class="sub">${sentences(w.sub)}</p>
    <div class="hero">${both}</div>
    <div class="foot">${pill('try', w.tryIt)}${real ? pill('open', w.open, 'soft') + openNote() + pill('words', w.haveOne, 'bare') : ''}${legal()}</div>`, 'welcome');
  turnsLang(page);
  layable(page);
  page.on('try', () => toPractice(page));
  opens(page);
}

/** What the bot gets when a new account is opened. It stands where the account is opened, so nobody hears it afterwards. */
const openNote = (): string => (withBot ? `<p class="said center">${sentences(t().welcome.openNote[needsDigits ? 'page' : 'inside'])}</p>` : '');

/** `instead`: the person has read that the bot then stops watching the old account. */
async function openNew(page: Page, instead = false): Promise<void> {
  await newAccount();
  // Whoever went on to practice in the meantime finds the account when they come back.
  if (page.live) opened('new', instead ? 'instead' : 'watch');
}

/** An account that is new, that its 24 words brought back, that Telegram brought back, or another one that lay on this phone. */
type How = 'new' | 'typed' | 'woken' | 'other';

/**
 * An account was just opened here. `bot`: what the person was told about a new one before, that the
 * bot watches it, or that it does so instead of the one so far. The bot is then told while they
 * read on. Every other account has a past that the bot would see, and where Telegram does not keep
 * the key, this page may have been opened by somebody else's link. There the person is asked.
 */
export function opened(how: How, bot?: 'watch' | 'instead'): void {
  // Whoever has just typed all 24 words has them.
  if (how === 'typed') setWordsChecked();
  stopPractising();
  // Others see nothing of it yet, and there is no way to put money in on that side.
  card.turned = false;
  if (bot && !inBrowser()) void linkQuietly(bot === 'instead');
  const { head, headBack, headOther } = t().created;
  if (how !== 'new') {
    const back = how === 'other' ? headOther : headBack;
    if (!notWatched()) return restart(isBack(back), undefined, 'forward');
    restart(askToWatch(), undefined, 'forward');
    return toast(`${icon('check', 18, true)} ${back}`);
  }
  // A new account is worth nothing before there is a way back to it. So that comes first.
  if (bot && needsDigits && notWatched()) return restart(typeDigits(bot === 'instead', words(true), head), undefined, 'forward');
  goHome(words(true), 'forward');
  toast(`${icon('check', 18, true)} ${head}`);
}

/** An account that was somewhere else is open here now. */
const isBack = (head: string): Screen => () => {
  const w = t().created;
  const name = telegramUser()?.name;
  const page = show(`${topRow()}<div class="word"><span class="stampmark">${icon('check', 32, true)}</span><h1>${head}</h1></div>
    <div class="notices">${botWatches() ? remark('eye', `${w.botSees}${name ? ` ${w.whose(esc(name))}` : ''}`) : unwatchedNote()}</div>
    <div class="foot stick">${pill('home', w.home)}</div>`, 'saying');
  page.acts({ watch: toWatching });
  page.on('home', () => goHome(undefined, 'forward'));
};

/** There is an account, but this phone does not have its key at hand: a new phone, or the app was installed again. */
function known(theirs?: string): void {
  const w = t().known;
  const asleep = state.missing === 'asleep';
  // Whoever could not open the one that is locked here has come this far, see locked.ts.
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${asleep ? w.wakeNote : lockedBeside().length ? w.lockedNote : w.sub}</p>
    ${theirs ? `${carried([w.theirs, shortAddress(theirs)], t().apart.by, w.here)}<p class="said below">${w.freshNote}</p>` : ''}
    <div class="foot">${asleep ? pill('wake', w.wake) : ''}${pill('restore', w.restore, asleep ? 'soft' : 'main')}${pill('fresh', w.fresh, 'soft')}${theirs ? '' : openNote()}${pill('try', t().welcome.tryIt, 'bare')}</div>`);
  page.on('wake', async () => {
    if (!(await wakeAccount())) throw new Trouble({ code: 'notWoken' });
    if (page.live) opened('woken');
  });
  page.on('restore', () => go(restore()));
  page.on('fresh', () => openNew(page, !!theirs));
  page.on('try', () => toPractice(page));
}

// ---------- when the key cannot be had right now ----------

const toRestore = (): Way => ({ id: 'restore', text: t().known.restore, kind: 'soft', go: () => go(restore()) });
const toFresh = (): Way => ({
  id: 'fresh',
  text: t().keys.fresh,
  kind: 'soft',
  go: () => {
    state.missing = undefined;
    redraw();
  },
});

/** Nothing is lost, but the account does not open now. Trying again is the first thing to do; practice always works. */
function closed(head: string, sub: string, other?: Way): Screen {
  let here: Page;
  return message({
    head, sub, mark: ['alert', 'warn'],
    ways: [{ id: 'again', text: t().retry, go: () => location.reload() }, ...(other ? [other] : []), { id: 'try', text: t().welcome.tryIt, kind: 'bare', go: () => toPractice(here) }],
    open: (page) => (here = page),
  });
}

/** Another bot shows this page as if it were its own. What is kept in Telegram's storage then lies in the drawer of that bot. */
export const otherBot: Screen = () => message({ head: t().keys.otherBot, sub: t().keys.otherBotSub, mark: ['alert', 'bad'], ways: inTelegram ? [{ id: 'shut', text: t().close, go: () => closeApp() }] : [] })();

/** Telegram opened the page, but its script did not come: neither the bot nor the key can be reached. */
export const cutFromTelegram: Screen = () => message({ head: t().keys.cut, sub: t().keys.cutSub, mark: ['alert', 'warn'], ways: [{ id: 'again', text: t().retry, go: () => location.reload() }] })();

/** Another page has put this one inside itself. It could lay something of its own over the buttons. */
export const framed: Screen = () => message({ head: t().keys.framed, sub: t().keys.framedSub, mark: ['alert', 'bad'], ways: [{ id: 'alone', text: t().keys.framedDo, go: () => window.open(location.href, '_blank', 'noopener') }] })();
