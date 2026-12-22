// The first screens: what this is, opening an account, and what to do when the bot already knows one.
import { AnomaPayBackend, ApiError } from '../../../src/core/anomapay';
import { shortAddress } from '../../../src/core/format';
import { type Screen, go, redraw, restart, sheet, show } from '../nav';
import { linkBot, setLang } from '../session';
import { state, t } from '../state';
import { inTelegram } from '../telegram';
import { icon, kv, note, paper, pill, steps, topRow } from '../ui';
import { openAccount, restore, words } from './backup';
import { EXAMPLE_ADDRESS } from './eye';
import { home, startPractice } from './home';

export function welcome(): void {
  const w = t().welcome;
  const { me } = state;
  // The bot already watches an account whose key is not here: that comes first.
  if (me?.hasAccount && me.payAddress && !state.wallet) return known(me.payAddress);
  // A bot that was started for practice only has no real accounts.
  const real = me?.mode !== 'practice';
  const page = show(`<div class="top"><span></span><span></span><button id="lang" class="chip" style="height:38px;margin-right:10px">${t().otherLang}</button></div>
    <div class="hero draw">${paper([[t().paper.paid, '3 USDT'], [t().paper.got, '742,500 PEPE'], [t().paper.trader, `<span class="cover open num">${shortAddress(EXAMPLE_ADDRESS)}</span>`]])}</div>
    <h1 class="slogan">${w.head}</h1><p class="sub" style="margin-top:12px">${w.sub}</p>
    <div class="foot">${real ? pill('open', w.open) : ''}${pill('try', w.tryIt, real ? 'soft' : 'main')}${real ? pill('words', w.haveWords, 'bare') : ''}<p class="said center tiny">${t().unofficial}</p></div>`, 'welcome');
  page.on('lang', async () => {
    await setLang(state.lang === 'ko' ? 'en' : 'ko');
    redraw();
  });
  page.on('try', () => void startPractice());
  page.on('words', () => go(restore));
  page.on('open', async () => {
    const button = page.el<HTMLButtonElement>('open');
    button.disabled = true;
    // Better to hear now than after sending money that AnomaPay does not open from here.
    const blocked = await new AnomaPayBackend().settings().then(() => false, (e) => e instanceof ApiError && e.regionBlocked);
    if (!page.live) return;
    button.disabled = false;
    if (!blocked) return void openAccount();
    const s = sheet(`<h2>${t().home.blocked}</h2><p class="sub">${w.blockedSub}</p><div class="foot">${pill('try', w.tryIt)}${pill('anyway', w.anyway, 'bare')}</div>`, t().home.blocked);
    s.on('try', () => void startPractice());
    s.on('anyway', () => void openAccount());
  });
}

/** What happened, what comes next. Two of the three steps can wait. */
export const created = (restored: boolean): Screen => () => {
  const w = t().created;
  const page = show(`${topRow()}<span class="stampmark">${icon('check', 28, 3)}</span><h1 style="margin:18px 0 26px">${restored ? w.headBack : w.head}</h1>
    ${restored ? '' : steps([{ text: w.one, sub: `${w.oneSub} ${w.kept[state.kept]}`, at: 'done' }, { text: w.two, sub: w.twoSub, at: 'now' }, { text: w.three, sub: w.threeSub, at: 'next' }])}
    ${note('eye', inTelegram ? w.botSees : w.onlyYou)}
    <div class="foot">${restored ? pill('home', w.home) : pill('words', w.words) + pill('home', t().later, 'bare')}</div>`);
  page.on('words', () => {
    restart(home);
    go(words(true));
  });
  page.on('home', () => restart(home, undefined, 'forward'));
};

/** The bot knows an account, but this phone has no key: a new phone, or the app was installed again. */
function known(payAddress: string): void {
  const w = t().known;
  const page = show(`${topRow()}<h1>${w.head}</h1><p class="sub">${w.sub}</p>
    <div class="rows" style="margin:18px 0">${kv(w.theirs, shortAddress(payAddress))}</div>
    <p class="said">${w.freshNote}</p>
    <div class="foot">${pill('restore', w.restore)}${pill('fresh', w.fresh, 'soft')}${pill('try', t().welcome.tryIt, 'bare')}</div>`);
  page.on('restore', () => go(restore));
  // The person read the warning on this screen, so the bot is told to switch accounts.
  page.on('fresh', () => void openAccount(undefined, false, true));
  page.on('try', () => void startPractice());
}

/** This phone holds one account, the bot watches another. Nothing is replaced without a choice. */
export const chooseAccount = (theirs: string): Screen => () => {
  const w = t().known;
  const page = show(`${topRow()}<h1>${w.botHead}</h1><p class="sub">${w.botSub}</p>
    <div class="rows" style="margin:18px 0">${kv(w.theirs, shortAddress(theirs))}${kv(w.mine, shortAddress(state.wallet!.payAddress))}</div>
    <div class="foot">${pill('restore', w.restore)}${pill('use', w.use, 'soft')}</div>`);
  page.on('restore', () => go(restore));
  page.on('use', async () => {
    await linkBot(true);
    restart(home, undefined, 'forward');
  });
};
