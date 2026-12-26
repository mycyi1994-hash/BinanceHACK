// Everything that is set once and then left alone.
import { renderSVG } from 'uqr';
import { depositKeyFromSeed } from '../../../src/core/account';
import { CASH_SYMBOL } from '../../../src/core/config';
import { held, price, shortAddress } from '../../../src/core/format';
import { HOME_PAGE, SOURCE } from '../../../src/core/places';
import { RULE_CHOICES, type Rules } from '../../../src/core/rules';
import { SHARED, cap } from '../../../src/core/shared-words';
import { mine } from '../discreet';
import { type Screen, copyText, go, needsArrow, redraw, restart, sheet, show } from '../nav';
import { botWatches, dropPlanned, lastLook, lastOpen, openWallet, otherAccounts, otherWatched, removeAccount, secondAccount, setCovered, setLang, setRule, unlinkBot, wakeOtherAccounts, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz, openLink, withBot } from '../telegram';
import { Trouble } from '../trouble';
import { coin, coinRow, dateOf, dotted, ends, esc, facts, group, grouped, icon, kv, label, leg, momentOf, pill, segments, sentences, topRow } from '../ui';
import type { Wallet } from '../wallet';
import { restore, words } from './backup';
import { aloneWith, gate } from './deposit';
import { home, leavePractice, toPractice } from './home';
import { logSheet } from './message';
import { toWatching } from './watching';
import { opened, welcome } from './welcome';

/** `due`: something is still to be done here. `alarm`: it takes something away. */
const row = (act: string, title: string, o: { sub?: string; value?: string; with?: string; due?: boolean; alarm?: boolean } = {}) =>
  `<button class="row${o.alarm ? ' alarm' : ''}" data-do="${act}"${o.with ? ` data-with="${o.with}"` : ''}><span><b>${title}</b>${o.sub ? `<small>${o.sub}</small>` : ''}</span>${o.value ? `<span class="value num${o.due ? ' due' : ''}">${o.value}</span>` : ''}${icon('chev', 18)}</button>`;
/** Something that opens outside of the app. */
const outside = (act: string, title: string) => `<button class="row" data-do="${act}"><span><b>${title}</b></span>${icon('out', 18)}</button>`;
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

export function settings(): void {
  const w = t().settings;
  const { me, wallet, practice } = state;
  // A bot that was started for practice only has nothing to do with real money.
  const real = me?.mode !== 'practice';
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
    <div class="stack">${group([
      wallet ? row('words', w.words, { value: wordsChecked() ? w.checked : w.unchecked, due: !wordsChecked() }) : '',
      real ? onOff('practice', w.practice, !!practice) : '',
      real && !wallet ? row('open', w.open) : '',
      `<div class="row"><span aria-hidden="true"><b>${w.language}</b></span>${segments('lang', w.language, ['<span lang="en">English</span>', '<span lang="ko">한국어</span>'], state.lang === 'ko' ? 1 : 0)}</div>`,
    ])}</div>
    ${me ? '<div id="rules"></div>' : ''}
    ${wallet ? `<h2 class="part">${w.accountHead}</h2>${group([
      row('account', w.account, { sub: w.accountSub, value: shortAddress(wallet.payAddress) }),
      row('address', w.address, { sub: w.addressSub, value: shortAddress(wallet.depositAccount.address) }),
      withBot && real && me ? onOff('watch', w.watch, botWatches(), w.watchSub) : '',
      row('manage', w.manage, { sub: w.manageSub }),
    ])}<div id="others"></div>` : ''}
    <h2 class="part">${w.aboutHead}</h2>${group([
      outside('page', w.page),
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
  if (wallet) {
    void otherAccounts().then((found) => {
      others = found.wallets;
      const rows = [
        ...others.map((x, i) => {
          const at = lastOpen(x);
          return row('other', shortAddress(x.payAddress), { with: String(i), sub: at === undefined ? '' : w.lastOpen(dateOf(at)), value: otherWatched() === x.payAddress ? w.watched : '' });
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
    open: () => go(welcomeAgain),
    rule: (rule) => ruleSheet(rule as keyof Rules, drawRules),
    planned: (id) => plannedSheet(id, drawRules),
    cover: async () => {
      await setCovered(!state.me!.covered);
      buzz('pick');
      drawRules();
    },
    account: () => (wordsChecked() ? addressSheet(w.account, t().deposit.secondSub, wallet!.payAddress, true) : go(gate)),
    address: () => (wordsChecked() ? addressSheet(w.address, aloneWith(), wallet!.depositAccount.address, true) : go(gate)),
    watch: () => (botWatches() ? unwatchSheet() : toWatching()),
    manage: () => go(manage),
    other: (i) => {
      const other = others[Number(i)];
      if (other) otherSheet(other);
    },
    wake: async () => {
      const all = await wakeOtherAccounts();
      if (page.live) redraw();
      if (!all) throw new Trouble({ code: 'notWoken' });
    },
    reread: redraw,
    log: logSheet,
    source: () => openLink(SOURCE),
    // The build writes this list, see scripts/licences.ts.
    licences: () => openLink(new URL('licences.txt', location.href).href),
    page: () => openLink(`${HOME_PAGE}#hidden`),
  });
}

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

/** What was asked for in the chat and is still ahead: scheduled buys and price alerts. */
function plannedRows(): string[] {
  const w = t().settings;
  const { plans = [], alerts = [] } = state.me ?? {};
  return [
    ...plans.map((p) => coinRow(coin(p.symbol), { act: 'planned', with: p.id, sub: dotted(SHARED[state.lang].when(p), p.practice ? t().review.kinds.practice : ''), figure: leg(p.amount, CASH_SYMBOL) })),
    ...alerts.map((a) => coinRow(coin(a.symbol), { act: 'planned', with: a.id, sub: dotted(a.then ? cap(SHARED[state.lang].later(a.then)) : w.alertWhen[a.when], a.practice ? t().review.kinds.practice : ''), figure: `${price(a.price)} ${CASH_SYMBOL}` })),
  ];
}

function plannedSheet(id: string, changed: () => void): void {
  const w = t().settings;
  const plan = state.me?.plans?.find((p) => p.id === id);
  const alert = state.me?.alerts?.find((a) => a.id === id);
  const what = plan ?? alert;
  if (!what) return changed();
  const name = label(coin(what.symbol));
  const title = plan ? w.planOf(name) : w.alertOf(name);
  const rows = plan
    ? [kv(w.amount, leg(plan.amount, CASH_SYMBOL)), kv(w.when, cap(SHARED[state.lang].when(plan))), kv(w.next, w.within(momentOf(plan.nextAt)))]
    : [kv(w.reached, w.orMore[alert!.when](`${price(alert!.price)} ${CASH_SYMBOL}`)), ...(alert!.then ? [kv(w.asks, cap(SHARED[state.lang].later(alert!.then)))] : [])];
  const s = sheet(`<h2>${title}</h2><p class="said">${sentences(plan ? w.planText : alert!.then ? w.thenText : w.alertText)}</p>${group(rows)}<div class="foot">${pill('drop', plan ? w.dropPlan : w.dropAlert, 'soft')}</div>`, title);
  s.on('drop', async () => {
    await dropPlanned(id);
    buzz('pick');
    s.close();
    changed();
  });
}

/** A text that must be copied without a mistake. `code`: another phone may take it down with its camera, too. Never for a key. */
function addressSheet(title: string, sub: string, address: string, code = false): void {
  const words = address.startsWith('0x') && code ? grouped(address) : esc(address);
  const shown = code ? `<div class="where"><div class="qr" role="img" aria-label="${t().deposit.code}">${renderSVG(address, { border: 4, ecc: 'L' })}</div><p class="long">${words}</p></div>` : `<p class="long card">${words}</p>`;
  const s = sheet(`<h2>${title}</h2><p class="said">${sub}</p>${shown}<div class="foot stick">${pill('copy', t().copy)}</div>`, title);
  s.on('copy', () => copyText(address));
}

function unwatchSheet(): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.watchOff}</h2>${facts([['blind', ...w.forgets], ['bell', ...w.silent], ['lock', ...w.stays]])}<div class="foot">${pill('unwatch', w.watchOff)}</div>`, w.watchOff);
  s.on('unwatch', async () => {
    await unlinkBot();
    s.close();
    redraw();
  });
}

function rescueSheet(wallet: Wallet): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.rescue}</h2>${facts([['lock', ...w.opensOnly], ['down', ...w.typedIn], ['alert', ...w.toNobody]])}<div class="foot">${pill('showkey', w.rescueShow, 'soft')}</div>`, w.rescue);
  // The key is worked out only when somebody asks to see it.
  s.on('showkey', () => addressSheet(w.rescue, w.rescueSub, depositKeyFromSeed(wallet.seed)));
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
    if (!next) return restart(home);
    await openWallet(next.seed);
    opened('other');
  });
  s.on('check', () => {
    s.close();
    go(words());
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
    go(words());
  });
}

function otherSheet(other: Wallet): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.openThis}</h2><p class="said">${w.openThisSub}</p><p class="card">${ends(other.payAddress)}</p><div class="foot">${pill('openthis', w.openThis)}</div>`, w.openThis);
  s.on('openthis', async () => {
    await openWallet(other.seed);
    opened('other');
  });
}

/** From practice to a real account: the first screen, with a way back. */
const welcomeAgain: Screen = () => welcome();
