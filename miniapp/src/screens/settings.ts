// Everything that is set once and then left alone.
import { depositKeyFromSeed } from '../../../src/core/account';
import { CASH_SYMBOL, isContract } from '../../../src/core/config';
import { held, price, shortAddress } from '../../../src/core/format';
import { HOME_PAGE, SOURCE } from '../../../src/core/places';
import { RULE_CHOICES, type Rules } from '../../../src/core/rules';
import { SHARED, cap } from '../../../src/core/shared-words';
import { lastLook } from '../balance-now';
import { mine } from '../discreet';
import { botWatches, dropPlanned, otherWatched, setCovered, setRule, stopWaiting, unlinkBot, wordsChecked } from '../link';
import { copyText, go, needsArrow, redraw, sheet, show, toast } from '../nav';
import { canLock, lastOpen, lockedBeside, openWallet, otherAccounts, removeAccount, secondAccount, setLang, unlockAccount, unlockForGood, wakeOtherAccounts } from '../session';
import { state, t } from '../state';
import { buzz, openLink, shareWith, withBot } from '../telegram';
import { Trouble } from '../trouble';
import { coin, coinRow, dayOf, disc, dotted, esc, facts, flat, group, icon, kv, label, leg, momentOf, pill, segments, sentences, topRow } from '../ui';
import type { Wallet } from '../wallet';
import { addressList, addressSheet, keySheet } from './address';
import { restore, words } from './backup';
import { lockSheet } from './locked';
import { logSheet } from './message';
import { toWatching } from './watching';
import { goHome, hasReal, leavePractice, openAccount, openWords, startForReal, toPractice } from './ways';
import { opened } from './welcome';

/** `due`: something is still to be done here. `alarm`: it takes something away. */
const row = (act: string, title: string, o: { sub?: string; value?: string; with?: string; due?: boolean; alarm?: boolean } = {}) =>
  `<button class="row${o.alarm ? ' alarm' : ''}" data-do="${act}"${o.with ? ` data-with="${o.with}"` : ''}><span><b>${title}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>${o.value ? `<span class="value num${o.due ? ' due' : ''}">${o.value}</span>` : ''}${icon('chev', 18)}</button>`;
/** Something that opens outside of the app. */
const outside = (act: string, title: string, sub = '', sign: 'out' | 'share' = 'out') => `<button class="row" data-do="${act}"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span>${icon(sign, 18)}</button>`;
/** Something that is on or off. */
const onOff = (act: string, title: string, on: boolean, sub = '') =>
  `<button class="row" role="switch" aria-checked="${on}" data-do="${act}"><span><b>${title}</b>${sub ? `<small>${sub}</small>` : ''}</span><span class="switch"></span></button>`;

function ruleText(rule: keyof Rules, value: number | null | undefined): string {
  const w = t().settings;
  if (value === null || value === undefined) return isLimit(rule) ? w.none : w.off;
  return rule === 'stopLossPct' ? `−${value}%` : rule === 'takeProfitPct' ? `+${value}%` : `${value} USDT`;
}
const nameOf = (rule: keyof Rules): string => {
  const w = t().settings;
  return { maxPerTrade: w.perBuy, maxPerDay: w.perDay, stopLossPct: w.fall, takeProfitPct: w.rise }[rule];
};
const isLimit = (rule: keyof Rules) => rule.startsWith('max');
const RULES = Object.keys(RULE_CHOICES) as Array<keyof Rules>;

/** Whether this phone has a lock of its own to offer. It is asked once, for the answer comes a moment later than the screen. */
let lockIsOffered = false;

export function settings(): void {
  const w = t().settings;
  const { me, wallet, practice } = state;
  const real = hasReal();
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
    <div class="stack">${group([
      wallet ? row('words', w.words, { value: wordsChecked() ? w.checked : w.unchecked, due: !wordsChecked() }) : '',
      wallet && lockIsOffered ? onOff('lock', t().lock.title, state.kept === 'locked', t().lock.each) : '',
      real ? onOff('practice', w.practice, !!practice) : '',
      real && !wallet ? row('open', openWords()) : '',
      `<div class="row"><span aria-hidden="true"><b>${w.language}</b></span>${segments('lang', w.language, ['<span lang="en">English</span>', '<span lang="ko">한국어</span>'], state.lang === 'ko' ? 1 : 0)}</div>`,
    ])}</div>
    ${me ? '<div id="rules"></div>' : ''}
    ${wallet ? `<h2 class="part">${w.accountHead}</h2>${group([
      row('account', w.account, { sub: w.accountSub, value: `<span class="addr">${shortAddress(wallet.payAddress)}</span>` }),
      withBot && real && me ? onOff('watch', w.watch, botWatches(), w.watchSub) : '',
      row('manage', w.manage, { sub: w.manageSub }),
    ])}<div id="others"></div>` : ''}
    <h2 class="part">${w.aboutHead}</h2>${group([
      outside('page', w.page),
      outside('share', w.share, w.shareSub, 'share'),
      row('log', w.log, { sub: w.logWhen }),
      outside('source', w.source),
      outside('licences', w.licences),
    ])}
    <p class="said below">${t().unofficial}</p><div class="foot"></div>`);

  /** What the bot does with orders from the chat, and what it says by itself. */
  const drawRules = () => {
    const now = state.me;
    const rows = (limits: boolean) => RULES.filter((rule) => isLimit(rule) === limits).map((rule) => row('rule', nameOf(rule), { value: ruleText(rule, now?.rules[rule]), with: rule }));
    page.fill('rules', `<h2 class="part">${w.limits}</h2>${group(rows(true))}<p class="said below">${w.limitsNote}</p>
      <h2 class="part">${w.news}</h2>${group([...rows(false), onOff('cover', w.cover, !!now?.covered, w.coverSub)])}
      ${plannedRows().length ? `<h2 class="part">${w.planned}</h2>${group(plannedRows())}<p class="said below">${w.plannedNote}</p>` : ''}`);
  };
  drawRules();
  let others: Wallet[] = [];
  if (wallet && !lockIsOffered) void canLock().then((can) => can && (lockIsOffered = true) && page.live && redraw());
  if (wallet) {
    void otherAccounts().then((found) => {
      others = found.wallets;
      const rows = [
        ...lockedBeside().map((of) => row('beside', t().lock.beside, { with: of, sub: t().lock.besideSub, value: `<span class="addr">…${of}</span>` })),
        ...others.map((x, i) => {
          const at = lastOpen(x);
          return row('other', shortAddress(x.payAddress), { with: String(i), sub: at === undefined ? '' : w.lastOpen(dayOf(at)), value: otherWatched() === x.payAddress ? w.watched : '' });
        }),
        found.asleep ? row('wake', w.wakeOthers, { sub: w.wakeOthersSub }) : '',
        found.silent ? row('reread', w.maybeMore, { sub: w.maybeMoreSub }) : '',
      ];
      if (rows.some(Boolean)) page.fill('others', `<h2 class="part">${w.others}</h2>${group(rows)}${others.length ? `<p class="said below">${w.othersSub}</p>` : ''}`);
    });
  }

  page.el('lang').addEventListener('click', (e) => {
    const to = (e.target as HTMLElement).closest<HTMLElement>('button[data-at]')?.dataset.at;
    const lang = to === '1' ? 'ko' : 'en';
    if (to === undefined || lang === state.lang) return;
    buzz('tap');
    setLang(lang);
    redraw();
  });
  page.acts({
    words: () => go(words()),
    practice: () => (practice ? leavePractice() : toPractice(page)),
    lock: async () => {
      if (state.kept !== 'locked') return lock();
      await unlockForGood();
      buzz('pick');
      toast(t().lock.off);
      redraw();
    },
    beside: async (of) => {
      await unlockAccount(of);
      opened('other');
    },
    open: () => {
      startForReal();
      go(openAccount);
    },
    rule: (rule) => ruleSheet(rule as keyof Rules, drawRules),
    planned: (id) => plannedSheet(id, drawRules),
    waiting: () => waitingSheet(drawRules),
    cover: async () => {
      await setCovered(!state.me!.covered);
      buzz('pick');
      drawRules();
    },
    account: () => (wordsChecked() ? addressSheet(w.account, t().deposit.secondSub, wallet!.payAddress) : go(words(true))),
    watch: () => (botWatches() ? unwatchSheet() : toWatching()),
    manage: () => go(manage),
    // The one that is open now is in that list afterwards, so the same press leads back.
    other: async (i) => {
      const other = others[Number(i)];
      if (!other) return;
      await openWallet(other.seed);
      opened('other');
    },
    wake: async () => {
      const all = await wakeOtherAccounts();
      if (page.live) redraw();
      if (!all) throw new Trouble({ code: 'notWoken' });
    },
    reread: redraw,
    share: async () => {
      const said = SHARED[state.lang].tellOthers;
      if (!(await shareWith(said))) await copyText(`${said} ${HOME_PAGE}`, w.shareCopied);
    },
    log: logSheet,
    source: () => openLink(SOURCE),
    // The build writes this list, see scripts/licences.ts.
    licences: () => openLink(new URL('licences.txt', location.href).href),
    page: () => openLink(`${HOME_PAGE}#hidden`),
  });
}

/** The 24 words have to be proved first. After that the same sheet is there again, or whoever wanted the lock would believe that it is on. */
const prove = (sheet: () => void) => go(words(false, sheet));
const lock = (): void => lockSheet(redraw, () => prove(lock));

/** What is seldom needed, or takes something away: one step further off. */
function manage(): void {
  const w = t().settings;
  const wallet = state.wallet!;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.manage}</h1>
    <div class="stack">${group([row('second', w.second, { sub: w.secondSub }), row('restore', w.restore), row('rescue', w.rescue, { sub: w.rescueSub })])}</div>
    <div class="stack">${group([row('remove', w.remove, { alarm: true })])}</div><div class="foot"></div>`);
  page.acts({
    second: secondSheet,
    restore: () => go(restore()),
    rescue: () => rescueSheet(wallet),
    remove: () => removeSheet(wallet),
  });
}

function ruleSheet(rule: keyof Rules, changed: () => void): void {
  const now = state.me?.rules[rule] ?? null;
  const chip = (v: number | null) => `<button class="chip num" data-do="set" data-with="${v ?? ''}" aria-pressed="${v === now}">${ruleText(rule, v)}</button>`;
  const s = sheet(`<h2>${nameOf(rule)}</h2><p class="said">${t().settings.why[rule]}</p><div class="picks">${[...RULE_CHOICES[rule], null].map(chip).join('')}</div>`, nameOf(rule));
  s.acts({
    set: async (value) => {
      await setRule(rule, value === '' ? null : Number(value));
      buzz('pick');
      s.close();
      changed();
    },
  });
}

/** What was asked of the bot and is still ahead: scheduled buys, price alerts, coins that somebody waits for, and the moment when they are better hidden. */
function plannedRows(): string[] {
  const w = t().settings;
  const { plans = [], alerts = [], wanted = [], waitingFor } = state.me ?? {};
  const one = (act: string, picture: string, name: string, sub: string) => `<button class="coin opens" ${act}>${picture}<span><b>${name}</b><span class="sub">${sub}</span></span>${icon('chev', 18)}</button>`;
  return [
    ...plans.map((p) => coinRow(coin(p.symbol), { act: 'planned', with: p.id, opens: true, sub: dotted(SHARED[state.lang].when(p), p.practice ? t().review.kinds.practice : ''), figure: leg(p.amount, CASH_SYMBOL) })),
    ...alerts.map((a) => coinRow(coin(a.symbol), { act: 'planned', with: a.id, opens: true, sub: dotted(a.then ? cap(SHARED[state.lang].later(a.then)) : w.alertWhen[a.when], a.practice ? t().review.kinds.practice : ''), figure: `${price(a.price)} ${CASH_SYMBOL}` })),
    ...wanted.map((x) => one(`data-do="planned" data-with="${esc(x.id)}"`, x.word ? disc(coin(x.word)) : flat('bell'), wantedName(x.word), w.wantedSub)),
    ...(waitingFor ? [one('data-do="waiting"', flat('blind'), w.hiddenOf(leg(waitingFor.sum, CASH_SYMBOL)), w.hiddenSub)] : []),
  ];
}

/** What somebody waits for: a coin by its name or its contract, or whichever comes next. */
const wantedName = (word: string): string => esc(!word ? t().settings.anyNew : isContract(word) ? shortAddress(word) : word);

/** One of those, and the end of it. Where its title takes two lines, the first one ends behind what it is, and not within. */
function dropSheet(title: string, inside: string, text: string, drop: () => Promise<void>, changed: () => void): void {
  const s = sheet(`<h2>${title.replace(/^(.+?:) (.+)$/, '<span class="one">$1</span> <span class="one">$2</span>')}</h2>${inside}<div class="foot">${pill('drop', text, 'soft')}</div>`, title);
  s.on('drop', async () => {
    await drop();
    buzz('pick');
    s.close();
    changed();
  });
}
const said = (text: string) => `<p class="said">${sentences(text)}</p>`;

function wantedSheet(id: string, word: string, changed: () => void): void {
  const w = t().settings;
  dropSheet(word ? w.wantedOf(wantedName(word)) : w.anyNewHead, said(word ? w.wantedText : w.anyNewText), w.dropAlert, () => dropPlanned(id), changed);
}

/** They hold back a trade until they are better hidden. It can be an order from the chat, and that one goes with it. */
function waitingSheet(changed: () => void): void {
  const w = t().settings;
  const waits = state.me?.waitingFor;
  if (!waits) return changed();
  const { sum, order } = waits;
  const comes = order ? group([kv(w.comesBack, cap(SHARED[state.lang].order(label(coin(order.symbol)), order)))]) : '';
  dropSheet(w.hiddenHead, said(w.hiddenText(leg(sum, CASH_SYMBOL))) + comes, w.dropAlert, stopWaiting, changed);
}

function plannedSheet(id: string, changed: () => void): void {
  const w = t().settings;
  const wanted = state.me?.wanted?.find((x) => x.id === id);
  if (wanted) return wantedSheet(id, wanted.word, changed);
  const plan = state.me?.plans?.find((p) => p.id === id);
  const alert = state.me?.alerts?.find((a) => a.id === id);
  const what = plan ?? alert;
  if (!what) return changed();
  const name = label(coin(what.symbol));
  const title = plan ? w.planOf(name) : w.alertOf(name);
  const rows = plan
    ? [kv(w.amount, leg(plan.amount, CASH_SYMBOL)), kv(w.when, cap(SHARED[state.lang].when(plan))), kv(w.next, w.within(momentOf(plan.nextAt)))]
    : [kv(w.reached, w.orMore[alert!.when](`${price(alert!.price)} ${CASH_SYMBOL}`)), ...(alert!.then ? [kv(w.asks, cap(SHARED[state.lang].later(alert!.then)))] : [])];
  dropSheet(title, said(plan ? w.planText : alert!.then ? w.thenText : w.alertText) + group(rows), plan ? w.dropPlan : w.dropAlert, () => dropPlanned(id), changed);
}

function unwatchSheet(): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.watchOff}</h2>${facts([['blind', ...w.forgets], ['mute', ...w.silent], ['lock', ...w.stays]])}<div class="foot">${pill('unwatch', w.watchOff)}</div>`, w.watchOff);
  s.on('unwatch', async () => {
    await unlinkBot();
    s.close();
    redraw();
  });
}

function rescueSheet(wallet: Wallet): void {
  const w = t().settings;
  const all = wallet.depositAddresses;
  // Every address has a key of its own.
  const s = sheet(`<h2>${w.rescue}</h2>${facts([['lock', ...w.opensOnly], ['down', ...w.typedIn], ['alert', ...w.toNobody]])}
    ${all.length > 1 ? `<h3 class="tipshead below">${w.rescueWhich}</h3>${addressList(wallet, 'key', w.rescueShow)}` : `<div class="foot">${pill('showkey', w.rescueShow, 'soft')}</div>`}`, w.rescue);
  // The key is worked out only when somebody asks to see it.
  const show = (no: number) => keySheet(all[no]!, depositKeyFromSeed(wallet.seed, no));
  s.on('showkey', () => show(0));
  s.acts({ key: (no) => show(Number(no)) });
}

function removeSheet(wallet: Wallet): void {
  const w = t().settings;
  const safe = wordsChecked();
  // Which account it is, and what is in it: nobody should take the wrong one off.
  const total = state.practice ? undefined : lastLook()?.picture.total;
  const s = sheet(`<h2>${w.remove}</h2>${group([kv(w.account, shortAddress(wallet.payAddress)), ...(total === undefined ? [] : [kv(w.holds, mine(held.dollars(total)))])])}
    ${facts([['key', ...w.keyGone], ['lock', ...w.moneyStays], ...(botWatches() ? [['bell', ...w.goesOn] as const] : [])])}<div class="foot">${safe ? pill('forget', w.removeDo, 'alarm') : pill('check', w.removeWords)}</div>`, w.remove);
  s.on('forget', async () => {
    await removeAccount(wallet);
    // Another account on this phone would otherwise be out of sight: these settings lead to it, and they need an open one.
    const [next] = (await otherAccounts().catch(() => undefined))?.wallets ?? [];
    if (!next) return goHome();
    await openWallet(next.seed);
    opened('other');
  });
  s.on('check', () => {
    s.close();
    prove(() => removeSheet(wallet));
  });
}

/** Someone's words may have been seen, or they want an account nobody has paid yet. */
function secondSheet(): void {
  const w = t().settings;
  const safe = wordsChecked();
  const watched = botWatches();
  const s = sheet(`<h2>${w.second}</h2>${facts([['key', ...w.ownWords], ['lock', ...w.staysHere], ['out', ...w.moveIt], ...(watched ? [['bell', ...w.watchesNew] as const] : [])])}
    <div class="foot">${safe ? '' : pill('check', w.removeWords)}${pill('second', w.secondDo, safe ? 'main' : 'soft')}</div>`, w.second);
  s.on('second', async () => {
    await secondAccount();
    // Whoever does not want the bot to watch this one was not told that it would watch the next.
    opened('new', watched ? 'instead' : undefined);
  });
  s.on('check', () => {
    s.close();
    prove(secondSheet);
  });
}
