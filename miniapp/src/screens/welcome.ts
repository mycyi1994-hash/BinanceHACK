// The first screens: what this is, opening an account, and what to say when a key that should be
// on this phone cannot be had right now.
import { EXAMPLE_ADDRESS, EXAMPLE_TRADE, shortAddress } from '../../../src/core/format';
import { type Page, type Screen, go, needsArrow, redraw, restart, sheet, show } from '../nav';
import { layable, twice } from '../pair';
import { botWatches, linkQuietly, needsDigits, newAccount, notWatched, setLang, setWordsChecked, stopPractising, turnedAway, wakeAccount } from '../session';
import { state, t } from '../state';
import { closeApp, inBrowserTelegram, inTelegram, telegramUser, withBot } from '../telegram';
import { Trouble } from '../trouble';
import { claim, esc, group, icon, kv, logo, open, pill, remark, sentences, steps, topRow } from '../ui';
import { restore, words } from './backup';
import { home, startWith, toPractice } from './home';
import { type Way, message } from './message';
import { askToWatch, toWatching, typeDigits, unwatchedNote } from './watching';

/** Where somebody without an open account begins. What is known about a missing key comes first. */
export function welcome(): void {
  const { me, missing } = state;
  if (missing === 'notLoaded') return void closed(t().keys.broken, t().keys.brokenSub)();
  const theirs = me?.hasAccount && me.payAddress ? me.payAddress : undefined;
  // Without Telegram there is only the browser to keep a key. One that keeps nothing never had one.
  if (missing === 'silent' && !inTelegram) return void closed(t().keys.noStore, t().trouble.noStorage)();
  // A place that gives no answer may well hold the key, unless the bot says that there never was one.
  if (missing === 'silent' && (!me || theirs)) return void closed(t().keys.silent, t().keys.silentSub, theirs ? toRestore() : toFresh())();
  if (theirs || missing === 'asleep') return known(theirs);
  first();
}

/** They come by the button that opens a real account. So that is what the large button does. */
let forReal = false;
export const startForReal = () => void (forReal = true);

function first(): void {
  const w = t().welcome;
  // A bot that was started for practice only has no real accounts.
  const real = state.me?.mode !== 'practice';
  // The same trade twice. The address lies in the open for a moment, and then the glass goes over it.
  const [p, r] = [t().paper, t().receipt];
  const rows: Array<[string, string]> = [[p.paid, EXAMPLE_TRADE.paid], [p.got, EXAMPLE_TRADE.got]];
  const address = shortAddress(EXAMPLE_ADDRESS);
  const both = twice([
    { head: [p.cap, p.anyone], rows, who: `<span class="cover open num" role="img" aria-label="${p.hidden}">${address}</span>`, name: r.here },
    { head: [r.asOrdinary, p.anyone], rows, who: open(address), name: r.ordinary },
  ]);
  const page = show(`${topRow({ back: needsArrow(), left: `<span class="brand">${logo(30)}AnomaEASY</span>`, right: `<button id="lang" class="lang" lang="${state.lang === 'ko' ? 'en' : 'ko'}">${t().otherLang}</button>` })}
    ${claim(w.head, 'slogan')}<p class="sub">${sentences(w.sub)}</p>
    <div class="hero">${both}</div>
    <div class="foot">${real && forReal ? pill('open', w.open) + openNote() + pill('try', w.tryIt, 'soft') : pill('try', w.tryIt) + (real ? pill('open', w.open, 'soft') + openNote() : '')}${real ? pill('words', w.haveWords, 'bare') : ''}<p class="said center tiny">${t().unofficial}</p></div>`, 'welcome');
  page.on('lang', () => {
    setLang(state.lang === 'ko' ? 'en' : 'ko');
    redraw();
  });
  layable(page);
  page.on('try', () => toPractice(page));
  page.on('words', () => go(restore()));
  page.on('open', async () => {
    if (!(await turnedAway())) return openNew(page);
    if (!page.live) return;
    const s = sheet(`<h2>${t().home.blocked}</h2><p class="sub">${w.blockedSub}</p><div class="foot">${pill('try', w.tryIt)}${pill('anyway', w.anyway, 'bare')}</div>`, t().home.blocked);
    s.on('try', () => toPractice(page));
    s.on('anyway', () => openNew(page));
  });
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
  startWith('mine');
  const told = bot && state.kept !== 'browser' ? linkQuietly(bot === 'instead') : undefined;
  const { head, headBack, headOther } = t().created;
  const next = created(how, told);
  restart(how !== 'new' && notWatched() ? askToWatch(undefined, how === 'other' ? headOther : headBack) : bot && needsDigits && notWatched() ? typeDigits(bot === 'instead', next, head) : next, undefined, 'forward');
}

/** What happened, and what comes next. Two of the three steps can wait. `told`: the bot is just getting to know the account. */
const created = (how: How, told?: Promise<unknown>): Screen => () => {
  const w = t().created;
  const restored = how !== 'new';
  const name = telegramUser()?.name;
  const watched = remark('eye', `${w.botSees}${name ? ` ${w.whose(esc(name))}` : ''}`);
  const bot = () => (botWatches() ? watched : unwatchedNote());
  const page = show(`${topRow()}<div class="${restored ? 'word' : 'gotten'}"><span class="stampmark">${icon('check', 32, true)}</span><h1>${how === 'other' ? w.headOther : restored ? w.headBack : w.head}</h1></div>
    ${restored ? '' : `<div class="group">${steps([{ text: w.one, sub: `${w.oneSub} ${w.kept[state.kept === 'browser' && inBrowserTelegram ? 'page' : state.kept]}`, at: 'done' }, { text: w.two, sub: w.twoSub[withBot ? 'bot' : 'phone'], at: 'now' }, { text: w.three, sub: w.threeSub, at: 'next' }])}</div>`}
    <div id="bot" class="notices" aria-live="polite">${told ? watched : bot()}</div>
    <div class="foot stick">${restored ? pill('home', w.home) : pill('words', w.words) + pill('home', t().later, 'bare')}</div>`, restored ? 'saying' : '');
  void told?.then(() => page.fill('bot', bot()));
  page.acts({ watch: toWatching });
  page.on('words', () => restart(home, words(true), 'forward'));
  page.on('home', () => restart(home, undefined, 'forward'));
};

/** There is an account, but this phone does not have its key at hand: a new phone, or the app was installed again. */
function known(theirs?: string): void {
  const w = t().known;
  const asleep = state.missing === 'asleep';
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${asleep ? w.wakeNote : w.sub}</p>
    ${theirs ? `<div class="stack">${group([kv(w.theirs, shortAddress(theirs))])}</div><p class="said below">${w.freshNote}</p>` : ''}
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
