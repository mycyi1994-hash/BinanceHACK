// The menu and the pages behind it: first contact, language, practice, balance, money in and out,
// and the person's own limits.
import type { Lang } from '../core/lang.js';
import type { Reason } from '../core/orders.js';
import { newBook, topUp } from '../core/practice.js';
import { type Rules, DEFAULT_RULES, RULE_CHOICES } from '../core/rules.js';
import type { choosing } from './choosing.js';
import type { Desk } from './desk.js';
import { type UserRecord, leaveAccount } from './records.js';
import { type Reply, within } from './reply.js';

export function menus(desk: Desk, { pickCoin }: ReturnType<typeof choosing>) {
  const { bookTag, clock, coin, hasAccount, lang, miniAppUrl, mode, money, o, practising, pricesOf, ready, screen, store, toMenu, words } = desk;

  function setLang(userId: number, lang: Lang): void {
    store.update(userId, (x) => (x.lang = lang));
  }

  function welcome(u: UserRecord, text?: string): Reply {
    const { b, start } = words(u);
    const create = mode === 'live' ? screen('?screen=create') : undefined;
    return {
      text: text ?? start(mode === 'practice'),
      ...(text === undefined && miniAppUrl && { picture: `${miniAppUrl}/hello-${lang(u)}.jpg` }),
      buttons: [
        [{ text: b.tryIt, data: 'practice:on', style: 'primary' }],
        ...(create ? [[{ text: b.openReal, webApp: create }]] : []),
        [{ text: b.otherLang, data: 'lang' }],
      ],
    };
  }

  function changeLang(u: UserRecord, to?: Lang): Reply {
    setLang(u.id, to ?? (lang(u) === 'ko' ? 'en' : 'ko'));
    return ready(u) ? menu(u, words(u).languageSet) : welcome(u);
  }

  function startPractice(u: UserRecord): Reply {
    const fresh = store.update(u.id, (x) => {
      x.practising = true;
      x.practice ??= { ...newBook(clock()), spent: { day: '', amount: 0 } };
    });
    const { b, practiceOn } = words(u);
    const list = pickCoin(fresh, { purpose: 'buy' });
    const leave = mode === 'live' && hasAccount(u) ? [{ text: b.practiceOff, data: 'practice:off' }] : [];
    return { ...list, text: practiceOn(fresh.practice!.cash), buttons: [...list.buttons!.slice(0, -1), [{ text: b.menu, data: 'menu' }, ...leave]] };
  }

  function leavePractice(u: UserRecord): Reply {
    const fresh = store.update(u.id, (x) => (x.practising = false));
    return hasAccount(fresh) ? menu(fresh, words(u).practiceOff) : welcome(fresh);
  }

  function addPretendMoney(u: UserRecord): Reply {
    if (!practising(u)) return startPractice(u);
    const fresh = store.update(u.id, (x) => Object.assign(x.practice!, topUp(x.practice!, clock())));
    return menu(fresh, words(u).practiceToppedUp(fresh.practice!.cash));
  }

  function menu(u: UserRecord, first = ''): Reply {
    const { b, menu } = words(u);
    const practice = practising(u);
    const wallet = screen('');
    const real = mode === 'live' ? screen('?screen=create') : undefined;
    return {
      text: `${bookTag(u, practice)}${first ? `${first}\n\n` : ''}${menu}`,
      buttons: [
        [{ text: b.buy, data: 'buy', style: 'primary' }, { text: b.sell, data: 'sell' }],
        [{ text: b.balance, data: 'bal' }, { text: b.eye, data: 'eye' }],
        [{ text: b.add, data: 'dep' }, { text: b.out, data: 'wd' }],
        [{ text: b.alerts, data: 'alerts' }, { text: b.plans, data: 'plans' }],
        ...(wallet ? [[{ text: b.wallet, webApp: wallet }]] : []),
        [{ text: b.limits, data: 'rules' }, { text: b.help, data: 'help' }, { text: b.otherLang, data: 'lang' }],
        ...(practice && !hasAccount(u) ? (real ? [[{ text: b.openReal, webApp: real }]] : []) : [[practice ? { text: b.practiceOff, data: 'practice:off' } : { text: b.practiceOn, data: 'practice:on' }]]),
      ],
    };
  }

  function help(u: UserRecord): Reply {
    const w = words(u);
    return { text: w.help + (o.understand ? w.helpClaude : ''), buttons: [toMenu(u)] };
  }

  /** Somebody typed the words or the key of an account into the chat. */
  function secretSeen(u: UserRecord, what: 'words' | 'key'): Reply {
    const { b, secret } = words(u);
    const wallet = screen('');
    return { text: secret(what, true), wipe: secret(what, false), buttons: [...(wallet ? [[{ text: b.wallet, webApp: wallet }]] : []), toMenu(u)] };
  }

  function unknown(u: UserRecord, reason: Reason, word?: string): Reply {
    const w = words(u);
    const list = [{ text: w.b.tradeList, data: 'tokens' }];
    switch (reason) {
      case 'no-token':
        return { text: w.noToken(word), buttons: [list] };
      case 'not-tradable':
        return { text: w.notTradable(word ?? ''), buttons: [list] };
      case 'cash-token':
        return { text: w.cashToken, buttons: [list] };
      case 'no-amount':
        return { text: w.noAmount, buttons: [toMenu(u)] };
      case 'one-at-a-time':
        return { text: w.oneAtATime, buttons: [toMenu(u)] };
      case 'only-usdt':
        return { text: w.onlyUsdt, buttons: [toMenu(u)] };
      case 'time':
        return { text: w.onlyTimes, buttons: [[{ text: w.b.newPlan, data: 'pick:plan' }]] };
      case 'alone':
        return { text: w.alone, buttons: [[{ text: w.b.newAlert, data: 'pick:alert' }, { text: w.b.newPlan, data: 'pick:plan' }]] };
      case 'unclear':
        return { text: w.unclear, buttons: [toMenu(u)] };
    }
  }

  async function balance(u: UserRecord): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    if (!practice) {
      // Ask the chain again first; if that fails, the last picture is shown with its age.
      // Wait a few seconds at most, so a slow indexer does not leave the chat hanging.
      await within(6_000, o.refresh?.(u.id));
      if (!u.syncedAt) return { text: w.balanceUnread, buttons: [[{ text: w.b.again, data: 'bal' }], toMenu(u)] };
    }
    const m = money(u, practice);
    const prices = await pricesOf(m.positions.map((p) => p.symbol));
    const rows = m.positions
      .map((p) => ({ p, value: prices[p.symbol] === undefined ? undefined : p.amount * prices[p.symbol] }))
      .sort((x, y) => (y.value ?? 0) - (x.value ?? 0));
    const total = rows.reduce((sum, r) => sum + (r.value ?? 0), m.cash);
    const lines = [w.cashLine(m.cash), ...rows.map(({ p, value }) => w.holding(coin(u, p.symbol), p.amount, value, value !== undefined && p.cost > 0 ? (value / p.cost - 1) * 100 : undefined))];
    const age = practice ? 0 : Math.round((clock() - u.syncedAt!) / 60_000);
    return {
      text: bookTag(u, practice) + w.balance(total, lines, age > 2 ? age : undefined),
      buttons: [[{ text: w.b.buy, data: 'buy' }, { text: w.b.sell, data: 'sell' }], [{ text: w.b.eye, data: 'eye' }], toMenu(u)],
    };
  }

  function deposit(u: UserRecord): Reply {
    const w = words(u);
    if (practising(u)) return { text: bookTag(u, true) + w.depositPractice, buttons: [[{ text: w.b.topUp, data: 'practice:top', style: 'primary' }], toMenu(u)] };
    const address = u.account!.depositAddress;
    const webApp = screen('?screen=deposit');
    return { text: w.deposit(address), buttons: [[{ text: w.b.copyAddress, copy: address, style: 'primary' }], ...(webApp ? [[{ text: w.b.openDeposit, webApp }]] : []), toMenu(u)] };
  }

  function withdraw(u: UserRecord): Reply {
    const w = words(u);
    const practice = practising(u);
    const webApp = screen(`?screen=withdraw${practice ? '&practice=1' : ''}`);
    return { text: bookTag(u, practice) + (practice ? w.withdrawPractice : w.withdraw), buttons: [...(webApp ? [[{ text: w.b.openSend, webApp, style: 'primary' as const }]] : []), toMenu(u)] };
  }

  function rules(u: UserRecord): Reply {
    const w = words(u);
    const r = { ...DEFAULT_RULES, ...u.rules };
    const line = (n: number | null, sign: string) => (n === null ? w.offWord : `${sign}${n}%`);
    return {
      text: w.rules({ trade: w.limit(r.maxPerTrade), day: w.limit(r.maxPerDay), fall: line(r.stopLossPct, '−'), rise: line(r.takeProfitPct, '+') }),
      buttons: [[{ text: w.b.perTrade, data: 'rule:maxPerTrade' }, { text: w.b.perDay, data: 'rule:maxPerDay' }], [{ text: w.b.fall, data: 'rule:stopLossPct' }, { text: w.b.rise, data: 'rule:takeProfitPct' }], toMenu(u)],
    };
  }

  function ruleChoices(u: UserRecord, rule: keyof Rules): Reply {
    const w = words(u);
    if (!Object.hasOwn(RULE_CHOICES, rule)) return { text: w.oldButton, buttons: [toMenu(u)] };
    const choices = RULE_CHOICES[rule];
    const money = rule === 'maxPerTrade' || rule === 'maxPerDay';
    const label = (n: number) => (money ? String(n) : `${rule === 'stopLossPct' ? '−' : '+'}${n}%`);
    const now = { ...DEFAULT_RULES, ...u.rules }[rule];
    /** The one that holds now is ticked. */
    const choice = (n: number | null, text: string) => ({ text: n === now ? `✓ ${text}` : text, data: `set:${rule}:${n ?? 'off'}` });
    return { text: w.ruleAsk[rule], buttons: [choices.map((n) => choice(n, label(n))), [choice(null, money ? w.b.noLimit : w.b.off)], [{ text: w.b.back, data: 'rules' }]] };
  }

  /** False when there is no such limit or the number makes no sense. */
  function setRule(u: UserRecord, rule: keyof Rules, value: number | null): boolean {
    if (!Object.hasOwn(RULE_CHOICES, rule) || (value !== null && !(value > 0 && value <= 1_000_000))) return false;
    store.update(u.id, (x) => {
      x.rules[rule] = value;
      // A new line is a new wish: what was told about the old one says nothing about it.
      for (const p of [...x.positions, ...(x.practice?.positions ?? [])]) {
        if (rule === 'stopLossPct') p.alerted = false;
        if (rule === 'takeProfitPct') p.cheered = false;
      }
    });
    return true;
  }

  // ---------- being forgotten ----------

  function askForget(u: UserRecord): Reply {
    const { b, forgetAsk } = words(u);
    return { text: forgetAsk, buttons: [[{ text: b.forget, data: 'forget:yes', style: 'danger' }], [{ text: b.keep, data: 'menu' }]] };
  }

  /** Takes out everything kept about this person. Their money is not touched: its key was never here. */
  function forget(u: UserRecord): Reply {
    const { forgotten } = words(u);
    store.remove(u.id);
    return { text: forgotten };
  }

  /** The person switched the bot's watching off on the phone: the see-only keys and what was read with them go. */
  function stopWatching(u: UserRecord): Reply[] {
    if (!hasAccount(u)) return [];
    store.dropOrders(u.id);
    store.update(u.id, (x) => {
      leaveAccount(x);
      x.plans = x.plans?.filter((p) => p.practice);
    });
    return [{ text: words(u).notWatching }];
  }

  return { setLang, welcome, changeLang, startPractice, leavePractice, addPretendMoney, menu, help, secretSeen, unknown, balance, deposit, withdraw, rules, ruleChoices, setRule, askForget, forget, stopWatching };
}
