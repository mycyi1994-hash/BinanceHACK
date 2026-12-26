// The menu and the pages behind it: first contact, language, practice, balance, money in and out,
// and the settings.
import { shelfOf } from '../core/coins.js';
import { CASH_SYMBOL, isNameless } from '../core/config.js';
import type { Lang } from '../core/lang.js';
import type { Reason } from '../core/orders.js';
import { newBook, topUp, weekLater } from '../core/practice.js';
import { type Topic, TOPICS } from '../core/questions.js';
import { type Rules, RULE_CHOICES, isRule } from '../core/rules.js';
import type { choosing } from './choosing.js';
import type { Desk } from './desk.js';
import type { UserRecord } from './records.js';
import { type Button, type Reply, rowsThatFit, within, yesOrNo } from './reply.js';
import { pastOf } from './under-way.js';

/** What the phone calls done shows up in the account within a minute. After this long nobody should be told that it is about to. */
const SOON_MS = 10 * 60_000;

export function menus(desk: Desk, { pickCoin }: ReturnType<typeof choosing>) {
  const { bookTag, chain, clock, coin, hasAccount, lang, appUrl, mode, money, o, practising, pricesOf, ready, screen, store, toDeposit, toMenu, toSend, unread, words } = desk;

  function setLang(userId: number, lang: Lang): void {
    store.update(userId, (x) => (x.lang = lang));
  }

  /** It names a language and means that one, however old the button is and however often it is pressed. */
  const otherLang = (u: UserRecord): Button => ({ text: words(u).b.otherLang, data: `lang:${lang(u) === 'ko' ? 'en' : 'ko'}` });

  function welcome(u: UserRecord, text?: string): Reply {
    const { b, start } = words(u);
    const create = mode === 'live' ? screen('?screen=create') : undefined;
    return {
      text: text ?? start(mode === 'practice', shelfOf(chain, 'meme').length, shelfOf(chain, 'stock').length),
      ...(text === undefined && appUrl && { picture: `${appUrl}/hello-${lang(u)}.jpg` }),
      buttons: [
        [{ text: b.tryIt, data: 'practice:on', style: 'primary' }],
        ...(create ? [[{ text: b.openReal, webApp: create }]] : []),
        [otherLang(u)],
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
      x.practice ??= { ...newBook(clock()), spent: [] };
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

  const letWeekPass = (u: UserRecord): void => void store.update(u.id, (x) => (x.practice &&= weekLater(x.practice)));

  function menu(u: UserRecord, first = ''): Reply {
    const { b, menu } = words(u);
    const practice = practising(u);
    const wallet = screen('');
    const create = mode === 'live' ? screen('?screen=create') : undefined;
    const real: Button | undefined = hasAccount(u) ? { text: b.practiceOff, data: 'practice:off' } : create ? { text: b.openReal, webApp: create } : undefined;
    return {
      text: `${bookTag(u, practice)}${first ? `${first}\n\n` : ''}${menu}`,
      buttons: [
        [{ text: b.buy, data: 'buy' }, { text: b.sell, data: 'sell' }],
        [{ text: b.balance, data: 'bal' }, { text: b.eye, data: 'eye' }],
        [{ text: b.alerts, data: 'alerts' }, { text: b.plans, data: 'plans' }],
        practice ? [{ text: b.add, data: 'dep' }, { text: b.out, data: 'wd' }] : [toDeposit(u), toSend(u)],
        [...(wallet ? [{ text: b.wallet, webApp: wallet }] : []), { text: b.more, data: 'more' }],
        ...(practice && real ? [[real]] : []),
      ],
    };
  }

  /** What is not needed every day. */
  function more(u: UserRecord): Reply {
    const { b, more } = words(u);
    const practice = practising(u);
    return {
      text: more(practice),
      buttons: [
        [{ text: b.settings, data: 'rules' }, { text: b.help, data: 'help' }],
        [otherLang(u), ...(practice ? [] : [{ text: b.practiceOn, data: 'practice:on' }])],
        [{ text: b.myData, data: 'forget' }],
        toMenu(u),
      ],
    };
  }

  function help(u: UserRecord): Reply {
    const w = words(u);
    const claude = u.askClaude === true;
    const change = o.understand ? [[{ text: claude ? w.b.claudeOff : w.b.claudeOn, data: claude ? 'claude:off' : 'claude:on' }]] : [];
    return { text: w.help(o.understand ? w.helpClaude(claude) : ''), buttons: [[{ text: w.b.questions, data: 'ask' }], ...change, toMenu(u)] };
  }

  /** What people ask most, each on a button. Typed, it gets the same answer. */
  function questions(u: UserRecord): Reply {
    const { asks, b, questions } = words(u);
    return { text: questions, buttons: [...rowsThatFit(TOPICS.map((t) => ({ text: asks[t], data: `ask:${t}` }))), [{ text: b.back, data: 'help' }]] };
  }

  /** The answer to one of them, and a way on where there is one. */
  function answer(u: UserRecord, topic: Topic): Reply {
    const { answers, b } = words(u);
    const practice = practising(u);
    const history = screen(`?screen=records${practice ? '&practice=1' : ''}`);
    const on: Button[] = !ready(u)
      ? [{ text: b.tryIt, data: 'practice:on' }]
      : topic === 'private' ? [{ text: b.eye, data: 'eye' }]
      : topic === 'wait' ? [...(hasAccount(u) && !u.waitForCrowd ? [{ text: b.waitCrowd, data: 'wait' }] : []), { text: b.eye, data: 'eye' }]
      : topic === 'words' ? toWallet(u).flat()
      : topic === 'stocks' ? [{ text: b.stocks, data: 'pick:buy:stock' }]
      : topic === 'advice' ? [{ text: b.tradeList, data: 'tokens' }, { text: b.newAlert, data: 'pick:alert' }]
      : topic === 'history' && history ? [{ text: b.history, webApp: history }]
      : [];
    return { text: answers[topic], buttons: [...rowsThatFit(on), [{ text: b.moreQuestions, data: 'ask' }, ...toMenu(u)]] };
  }

  /** "I did not understand that", with the question whether Claude may read it. */
  function offerClaude(u: UserRecord, own: Reply): Reply {
    const w = words(u);
    const asked = yesOrNo({ text: w.b.claudeNow, data: 'claude:now' }, { text: w.b.claudeNo, data: 'claude:off' });
    return { ...own, ...asked, text: own.text + w.claudeAsk, buttons: [...asked.buttons, ...(own.buttons ?? [])] };
  }

  const claudeSet = (u: UserRecord, wish: string): Reply => ({ text: wish === 'off' ? words(u).claudeOff : words(u).claudeOn(wish === 'now'), buttons: [toMenu(u)] });

  /** Somebody typed the words or the key of an account into the chat. `earlier`: the messages that hold the first of the words. */
  function secretSeen(u: UserRecord, what: 'words' | 'key', earlier: number[] = []): Reply {
    const { secret } = words(u);
    const several = earlier.length > 0;
    return { text: secret(what, true, several), wipe: secret(what, false, several), wipeAlso: earlier, buttons: [...toWallet(u, 'primary'), toMenu(u)] };
  }

  /** A few words that all stand in the list of the 24 and make no sense together: somebody may have begun to type theirs. */
  const maybeWords = (u: UserRecord): Reply => ({ text: words(u).maybeWords, buttons: [...toWallet(u), toMenu(u)] });

  function toWallet(u: UserRecord, style?: Button['style']): Button[][] {
    const wallet = screen('');
    return wallet ? [[{ text: words(u).b.wallet, webApp: wallet, ...(style && { style }) }]] : [];
  }

  /** The answer to "Was that you?", when the account did something that nobody has told the bot of. */
  const wasMe = (u: UserRecord): Reply => ({ text: words(u).wasMe, buttons: [toMenu(u)] });
  const notMe = (u: UserRecord): Reply => ({ text: words(u).notMe, buttons: toWallet(u, 'primary') });

  function unknown(u: UserRecord, reason: Reason, word?: string): Reply {
    const w = words(u);
    const list = [{ text: w.b.tradeList, data: 'tokens' }];
    const ways = [[{ text: w.b.help, data: 'help' }, { text: w.b.questions, data: 'ask' }], toMenu(u)];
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
      case 'word':
        return { text: w.noWord(word ?? ''), buttons: [list, ...ways] };
      case 'address': {
        const send = screen('');
        return { text: w.noAddress(word ?? '', Boolean(send)), buttons: [list, ...(send ? [[{ text: w.b.out, data: 'wd' }]] : []), toMenu(u)] };
      }
      case 'link':
        return { text: w.noLink, buttons: [list, toMenu(u)] };
      case 'unclear':
        return { text: w.unclear, buttons: ways };
    }
  }

  async function balance(u: UserRecord): Promise<Reply> {
    const w = words(u);
    const practice = practising(u);
    if (!practice) {
      // Ask the chain again first; if that fails, the last picture is shown with its age.
      // Wait a few seconds at most, so a slow indexer does not leave the chat hanging.
      await within(6_000, o.refresh?.(u.id));
      const none = unread(u, practice, 'bal');
      if (none) return none;
    }
    const m = money(u, practice);
    const prices = await pricesOf(m.positions.map((p) => p.symbol));
    const rows = m.positions
      .map((p) => ({ p, px: prices[p.symbol] }))
      .map(({ p, px }) => ({ p, value: px === undefined ? undefined : p.amount * px }))
      .sort((x, y) => (y.value ?? 0) - (x.value ?? 0));
    const total = rows.reduce((sum, r) => sum + (r.value ?? 0), m.cash);
    const line = ({ p, value }: (typeof rows)[number]) =>
      isNameless(p.symbol) ? w.nameless(coin(u, p.symbol)) : w.holding(coin(u, p.symbol), p.amount, value, value !== undefined && p.cost > 0 ? (value / p.cost - 1) * 100 : undefined);
    const lines = [w.cashLine(m.cash), ...rows.map(line)];
    const age = practice ? 0 : Math.round((clock() - u.syncedAt!) / 60_000);
    // Done, as the phone says, but not in here yet.
    const coming = practice ? undefined : u.going?.findLast((g) => g.state === 'done' && g.paid && g.got && clock() - g.since < SOON_MS)?.got;
    const soon = coming && (coming.symbol === CASH_SYMBOL ? w.soonSold : w.soonBought(coin(u, coming.symbol)));
    return {
      text: bookTag(u, practice) + w.balance(total, lines, rows.some((r) => r.value === undefined), age > 2 ? age : undefined, soon),
      buttons: [[{ text: w.b.buy, data: 'buy' }, { text: w.b.sell, data: 'sell' }], [{ text: w.b.eye, data: 'eye' }, ...toMenu(u)]],
    };
  }

  function deposit(u: UserRecord): Reply {
    const w = words(u);
    if (practising(u)) return { text: bookTag(u, true) + w.depositPractice, buttons: [[{ text: w.b.topUp, data: 'practice:top', style: 'primary' }], toMenu(u)] };
    return { text: w.deposit(!pastOf(u).some((s) => s.kind === 'in')), buttons: [[{ ...toDeposit(u), text: w.b.openDeposit, style: 'primary' }], toMenu(u)] };
  }

  function withdraw(u: UserRecord): Reply {
    const w = words(u);
    const practice = practising(u);
    const webApp = screen(`?screen=withdraw${practice ? '&practice=1' : ''}`);
    return { text: bookTag(u, practice) + (practice ? w.withdrawPractice : w.withdraw), buttons: [...(webApp ? [[{ text: w.b.openSend, webApp, style: 'primary' as const }]] : []), toMenu(u)] };
  }

  /** `changed`: what was just pressed has been done. */
  function settings(u: UserRecord, changed = ''): Reply {
    const w = words(u);
    const r = u.rules;
    const covered = !u.openly;
    const line = (n: number | null, sign: string) => (n === null ? w.offWord : `${sign}${n}%`);
    return {
      text: changed + w.settings({ trade: w.limit(r.maxPerTrade), day: w.limit(r.maxPerDay), fall: line(r.stopLossPct, '−'), rise: line(r.takeProfitPct, '+'), covered }),
      buttons: [
        [{ text: w.b.perTrade, data: 'rule:maxPerTrade' }, { text: w.b.perDay, data: 'rule:maxPerDay' }],
        [{ text: w.b.fall, data: 'rule:stopLossPct' }, { text: w.b.rise, data: 'rule:takeProfitPct' }],
        [covered ? { text: w.b.uncover, data: 'cover:off' } : { text: w.b.cover, data: 'cover:on' }],
        toMenu(u),
      ],
    };
  }

  /** Whether coins and amounts are covered in what the bot says by itself. */
  function setCover(u: UserRecord, on: boolean): void {
    store.update(u.id, (x) => (x.openly = on ? undefined : true));
  }

  function ruleChoices(u: UserRecord, rule: keyof Rules): Reply {
    const w = words(u);
    if (!Object.hasOwn(RULE_CHOICES, rule)) return { text: w.oldButton, buttons: [toMenu(u)] };
    const choices = RULE_CHOICES[rule];
    const money = rule === 'maxPerTrade' || rule === 'maxPerDay';
    const label = (n: number) => (money ? String(n) : `${rule === 'stopLossPct' ? '−' : '+'}${n}%`);
    const now = u.rules[rule];
    /** The one that holds now is ticked. */
    const choice = (n: number | null, text: string) => ({ text: n === now ? `✓ ${text}` : text, data: `set:${rule}:${n ?? 'off'}` });
    return { text: `${w.ruleAsk[rule]}\n\n${w.ruleOwn}`, buttons: [choices.map((n) => choice(n, label(n))), [choice(null, money ? w.b.noLimit : w.b.off)], [{ text: w.b.back, data: 'rules' }]], rule };
  }

  /** False when it cannot be set like this. */
  function setRule(u: UserRecord, rule: string, value: number | null): boolean {
    if (!isRule(rule, value)) return false;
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

  /** `typed`: they have answered it with a typed yes, which does not count. */
  function askForget(u: UserRecord, typed = false): Reply {
    const { b, forgetAsk, typedYes } = words(u);
    return { text: `${typed ? `${typedYes(b.forget)}\n\n` : ''}${forgetAsk}`, buttons: [[{ text: b.forget, data: 'forget:yes', style: 'danger' }], [{ text: b.keep, data: 'menu' }]] };
  }

  /** Takes out everything kept about this person. Their money is not touched: its key was never here. */
  function forget(u: UserRecord): Reply {
    const { forgotten } = words(u);
    return { text: forgotten(store.remove(u.id)), buttons: toWallet(u) };
  }

  /** The person switched the bot's watching off on the phone: the view-only keys and what was read with them go. */
  function stopWatching(u: UserRecord): Reply[] {
    if (!hasAccount(u)) return [];
    store.update(u.id, (x) => {
      x.hadAccount = true;
      x.plans = x.plans?.filter((p) => p.practice);
    });
    return [{ text: words(u).notWatching(store.dropAccount(u.id)), buttons: toWallet(u) }];
  }

  return { setLang, welcome, changeLang, startPractice, leavePractice, addPretendMoney, letWeekPass, menu, more, help, questions, answer, offerClaude, claudeSet, secretSeen, maybeWords, wasMe, notMe, unknown, balance, deposit, withdraw, settings, setCover, ruleChoices, setRule, askForget, forget, stopWatching };
}
