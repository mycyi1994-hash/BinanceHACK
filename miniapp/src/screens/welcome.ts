// The first screens: what this is, opening an account, and what to say when a key that should be
// on this phone cannot be had right now.
import { shortAddress } from '../../../src/core/format';
import { type Page, type Screen, go, needsArrow, redraw, restart, sheet, show } from '../nav';
import { type Link, linkBot, linkQuietly, newAccount, setLang, setWordsChecked, stopPractising, turnedAway, wakeAccount } from '../session';
import { state, t } from '../state';
import { inTelegram, telegramUser } from '../telegram';
import { Trouble } from '../trouble';
import { blank, coin, disc, esc, group, icon, kv, logo, note, paper, pill, remark, steps, topRow } from '../ui';
import { restore, words } from './backup';
import { EXAMPLE_ADDRESS } from './eye';
import { home, toPractice } from './home';
import { type Way, message } from './message';
import { chooseAccount } from './watching';

/** Where somebody without an open account begins. What is known about a missing key comes first. */
export function welcome(): void {
  const { me, missing } = state;
  if (missing === 'notLoaded') return void closed(t().keys.broken, t().keys.brokenSub)();
  const theirs = me?.hasAccount && me.payAddress ? me.payAddress : undefined;
  // A place that gives no answer may well hold the key, unless the bot says that there never was one.
  if (missing === 'silent' && (!me || theirs)) return void closed(t().keys.silent, t().keys.silentSub, theirs ? toRestore() : toFresh())();
  if (theirs || missing === 'asleep') return known(theirs);
  first();
}

function first(): void {
  const w = t().welcome;
  // A bot that was started for practice only has no real accounts.
  const real = state.me?.mode !== 'practice';
  // On one side of the record a coin that everybody knows, on the other what is left of it to see.
  const page = show(`${topRow({ back: needsArrow(), left: `<span class="brand">${logo(30)}AnomaEASY</span>`, right: `<button id="lang" class="lang">${t().otherLang}</button>` })}
    <div class="hero draw">${disc(coin('PEPE'), 'known')}${blank('hidden')}${paper([[t().paper.paid, '3 USDT'], [t().paper.got, '742,500 PEPE'], [t().paper.trader, `<span class="cover open num">${shortAddress(EXAMPLE_ADDRESS)}</span>`]])}</div>
    <h1 class="slogan">${w.head}</h1><p class="sub">${w.sub}</p>
    <div class="foot">${real ? pill('open', w.open) : ''}${pill('try', w.tryIt, real ? 'soft' : 'main')}${real ? pill('words', w.haveWords, 'bare') : ''}<p class="said center tiny">${t().unofficial}</p></div>`, 'welcome');
  page.on('lang', () => {
    setLang(state.lang === 'ko' ? 'en' : 'ko');
    redraw();
  });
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

/** `replace`: the person has read that the bot then stops watching the old account. */
async function openNew(page: Page, replace = false): Promise<void> {
  await newAccount();
  // Whoever went on to practice in the meantime finds the account when they come back.
  if (page.live) opened('new', replace);
}

/** An account that is new, that its 24 words brought back, that Telegram brought back, or another one that lay on this phone. */
type How = 'new' | 'typed' | 'woken' | 'other';

/** An account was just opened here. The bot is told while the person reads on. */
export function opened(how: How, replace = false): void {
  // Whoever has just typed all 24 words has them.
  if (how === 'typed') setWordsChecked();
  stopPractising();
  restart(created(how, linkQuietly(replace)), undefined, 'forward');
}

/** What happened, and what comes next. Two of the three steps can wait. */
const created = (how: How, link: Promise<Link | 'failed'>): Screen => () => {
  const w = t().created;
  const restored = how !== 'new';
  const name = telegramUser()?.name;
  const watched = remark('eye', `${w.botSees}${name ? ` ${w.whose(esc(name))}` : ''}`);
  const page = show(`${topRow()}<span class="stampmark">${icon('check', 32, 3.2)}</span><h1>${how === 'other' ? w.headOther : restored ? w.headBack : w.head}</h1>
    ${restored ? '' : `<div class="group">${steps([{ text: w.one, sub: `${w.oneSub} ${w.kept[state.kept]}`, at: 'done' }, { text: w.two, sub: w.twoSub, at: 'now' }, { text: w.three, sub: w.threeSub, at: 'next' }])}</div>`}
    <div id="bot" class="notices" aria-live="polite">${inTelegram ? watched : remark('key', w.onlyYou)}</div>
    <div class="foot">${restored ? pill('home', w.home) : pill('words', w.words) + pill('home', t().later, 'bare')}</div>`);
  const tell = (how: Link | 'failed') => {
    if (!page.live || how === 'none' || how === 'linked') return;
    page.el('bot').innerHTML = how === 'other' ? note('alert', t().known.botHead, { kind: 'warn', act: 'choose' }) : note('alert', t().home.linkFailed, { sub: t().home.unlinkedSub, kind: 'warn', act: 'link' });
  };
  void link.then(tell);
  page.acts({
    choose: () => go(chooseAccount()),
    link: async () => {
      const how = await linkBot();
      if (how === 'linked' && page.live) page.el('bot').innerHTML = watched;
      tell(how);
    },
  });
  page.on('words', () => restart(home, words(true), 'forward'));
  page.on('home', () => restart(home, undefined, 'forward'));
};

/** There is an account, but this phone does not have its key at hand: a new phone, or the app was installed again. */
function known(theirs?: string): void {
  const w = t().known;
  const asleep = state.missing === 'asleep';
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${asleep ? w.wakeNote : w.sub}</p>
    ${theirs ? `<div class="stack">${group([kv(w.theirs, shortAddress(theirs))])}</div><p class="said below">${w.freshNote}</p>` : ''}
    <div class="foot">${asleep ? pill('wake', w.wake) : ''}${pill('restore', w.restore, asleep ? 'soft' : 'main')}${pill('fresh', w.fresh, 'soft')}${pill('try', t().welcome.tryIt, 'bare')}</div>`);
  page.on('wake', async () => {
    if (!(await wakeAccount())) throw new Trouble({ code: 'notWoken' });
    if (page.live) opened('woken');
  });
  page.on('restore', () => go(restore()));
  // The person read the warning on this screen, so the bot is told to switch accounts.
  page.on('fresh', () => openNew(page, true));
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

/** Telegram opened the page, but its script did not come: neither the bot nor the key can be reached. */
export const cutFromTelegram: Screen = () => message({ head: t().keys.broken, sub: t().keys.brokenSub, mark: ['alert', 'warn'], ways: [{ id: 'again', text: t().retry, go: () => location.reload() }] })();

/** Another page has put this one inside itself. It could lay something of its own over the buttons. */
export const framed: Screen = () => message({ head: t().keys.framed, sub: t().keys.framedSub, mark: ['alert', 'bad'], ways: [{ id: 'alone', text: t().keys.framedDo, go: () => window.open(location.href, '_blank', 'noopener') }] })();
