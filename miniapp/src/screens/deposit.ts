// Adding money. USDT first arrives at an ordinary address of this account, in the open; one tap
// moves it into the hidden account. Whoever already uses AnomaPay can send it in hidden at once.
import { renderSVG } from 'uqr';
import type { DepositState } from '../../../src/core/chain';
import { type TokenInfo, CASH_SYMBOL, atLeast, cashToken, fromUnits, numberOf } from '../../../src/core/config';
import { crowdOf, daysFor } from '../../../src/core/crowd';
import { shortAddress, tailOf } from '../../../src/core/format';
import { CROWD } from '../../../src/core/hiding';
import { SHARED } from '../../../src/core/shared-words';
import { ask } from '../bot';
import { ago, now } from '../clock';
import { job, start, underWay } from '../job';
import { log } from '../log';
import { type Screen, back, copyText, go, needsArrow, repeat, restart, show, turnInto } from '../nav';
import { movedIn } from '../notes';
import { botWatches, countedFor, expectMoney, isDust, lastLook, turnedAway, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz, inBrowserTelegram } from '../telegram';
import { contractsIn, raw } from '../trouble';
import { bound, coin, disc, facts, group, grouped, icon, note, nums, open, paperToBe, pill, remark, sentences, topRow, wait } from '../ui';
import { failure, topUp } from './answers';
import { words } from './backup';
import { home, toPractice } from './home';
import { logSheet, message } from './message';
import { outcome } from './progress';

/** What the bot pays is there within seconds. After so long it is better to say how else it can go on. */
const BOT_PAYS_MS = 45_000;

export async function deposit(): Promise<void> {
  if (state.practice) return pretend();
  if (underWay() && job()?.what.kind === 'add') return turnInto(outcome);
  if (!wordsChecked()) return gate();
  // The balance was read a moment ago, so AnomaPay opens here.
  const chain = lastLook()?.chain;
  if (chain) return (chain.enabled ? where : blocked(t().deposit.pausedSub))();
  const page = show(`${topRow({ back: needsArrow() })}<h1>${t().deposit.head}</h1><div class="waiting">${wait(14)}</div>`);
  const away = await turnedAway();
  if (page.live) (away ? blocked(t().deposit.blockedSub) : where)();
}

function pretend(): void {
  const w = t().deposit;
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${disc(coin(CASH_SYMBOL), 'l')}<h1>${w.head}</h1><p class="sub">${sentences(w.practice)}</p></div><div class="foot">${pill('more', w.more)}</div>`, 'saying');
  page.on('more', async () => {
    await topUp();
    if (page.live) back();
  });
}

/**
 * The key can get lost: with the phone, with a browser's storage, and inside Telegram with the bot, for no other
 * can open the drawer that it lies in. So nobody gets an address to send money to before there is another way back.
 */
export const gate: Screen = () => {
  const w = t().deposit;
  message({ head: w.gate, sub: w.gateSub[state.kept !== 'browser' ? 'telegram' : inBrowserTelegram ? 'page' : 'browser'], mark: ['pen', 'calm'], ways: [{ id: 'words', text: w.gateDo, go: () => go(words(true)) }] })();
};

/** Nothing can be moved in from here right now, or nothing at all. */
const blocked = (why: string): Screen => () => {
  const w = t().deposit;
  message({
    head: w.blocked, sub: why, mark: ['alert', 'warn'],
    ways: [{ id: 'anyway', text: w.showAnyway, kind: 'bare', go: () => turnInto(where) }],
    open: (page) => {
      page.root.querySelector('.foot')!.insertAdjacentHTML('afterbegin', bound(pill('try', t().welcome.tryIt)));
      page.on('try', () => toPractice(page));
    },
  })();
};

/** The bot can pay the first fee, if the person wants that. */
const botPays = (): boolean => botWatches() && !!state.me?.paysGas;
/** What may be sent to the address. `given`: the permission that costs a fee was given already. */
const onlyThis = (given = movedIn(tailOf(state.wallet!.payAddress))): string => {
  const w = t().deposit;
  return given || !botPays() ? w.only : `${w.only} ${w.onlyBot}`;
};

/** The same where the address stands alone: which coin it is for and on which network, and what the first time costs. */
export const aloneWith = (): string => {
  const w = t().deposit;
  return [w.alone, movedIn(tailOf(state.wallet!.payAddress)) ? '' : botPays() ? w.onlyBot : w.fee].filter(Boolean).join(' ');
};

/** The address, and what has arrived there. */
const where: Screen = () => {
  const w = t().deposit;
  const wallet = state.wallet!;
  const { address } = wallet.depositAccount;
  const page = show(`${topRow({ back: needsArrow() })}
    <h1 id="head" aria-live="polite">${w.head}</h1><div id="sub" class="sub"></div>
    <div id="state" class="state" aria-live="polite"></div>
    <div id="where" class="where">
      <div class="qr" role="img" aria-label="${w.code}">${renderSVG(address, { border: 4, ecc: 'M' })}</div>
      <p>${grouped(address)}</p>
      ${pill('copy', w.copy)}
    </div>
    <div id="only" class="notices"><div id="usdt"></div><p id="looking" class="looking said" aria-live="polite" aria-atomic="true"></p></div>
    <div id="why"><h2 class="part">${t().eye.tipsHead}</h2>${facts([['eye', ...w.why.from], ['wait', w.why.rest[0], `${w.why.rest[1]} <span id="pace"></span>`]])}</div>
    <div id="second"><h2 class="part">${w.second}</h2><div class="card"><p class="said">${w.secondSub}</p>${pill('copyaccount', w.copyAccount, 'soft')}</div></div>
    <div class="foot" id="foot"></div>`);
  // How long that takes changes from day to day. Said only where the others are counted already.
  void wallet.chain().then((chain) => countedFor(chain, false)).then((marks) => {
    const days = marks && daysFor(CROWD, crowdOf(marks));
    if (days !== undefined) page.fill('pace', w.why.now(SHARED[state.lang].span(days)));
  }, () => undefined);
  page.on('copy', () => copyText(address));
  page.on('copyaccount', () => copyText(wallet.payAddress));
  let move: (() => void) | undefined;
  /** Set when AnomaPay names contracts that the person has to say yes to first. */
  let contracts: string | undefined;
  /** Something still has to be sent to the address: the money, or the BNB for its fee. */
  let needed = true;
  /** Whether the permission is there that costs a fee. The next look says it for certain. */
  let given: boolean | undefined;
  /**
   * A coin is moved out of an ordinary address only with its permission, and giving that costs a
   * fee once, in BNB. A bot with a gas helper can pay it. But then everybody can see that this
   * address belongs to one of its users, so that is for the person to say.
   */
  let fee: 'open' | 'own' | 'refused' | { paidAt: number } = 'open';
  const feeNote = (s: DepositState): string => {
    if (fee === 'open' && !botPays()) fee = 'own';
    if (typeof fee === 'object' && ago(fee.paidAt) > BOT_PAYS_MS) fee = 'refused';
    if (typeof fee === 'object') return note('wait', w.gasSent, { sub: w.gasSentSub });
    if (fee !== 'open') return note('wait', fee === 'refused' ? w.gasNot : w.gasHead, { sub: w.gas(atLeast(s.approvalCost * 2n, 18, 6)), kind: 'warn' });
    const way = (id: string, title: string, sub: string) => `<button id="${id}" class="row"><span><b>${title}</b><small>${sub}</small></span>${icon('chev', 18)}</button>`;
    return `<h2 class="part">${w.gasAsk}</h2><p class="said">${w.gasWhy}</p>${group([way('bot', w.gasBot, w.gasBotSub), way('own', w.gasOwn, w.gasOwnSub)])}`;
  };
  page.acts({
    move: () => move?.(),
    later: back,
    agree: () => (wallet.agree(contracts!), again()),
    log: logSheet,
    own: () => ((fee = 'own'), again()),
    bot: async () => {
      const ok = await ask<{ ok?: boolean }>('/api/gas', {}).then((x) => x.ok === true, (e) => (log(`bot: ${raw(e)}`), false));
      fee = ok ? { paidAt: now() } : 'refused';
      await again();
    },
  });
  expectMoney(wallet.payAddress);
  /** How much it is stands in the head, what it costs and how long it takes right above the button. This is who sees it. */
  const lastWord = (sum: string): string => {
    const p = t().paper;
    return `<h2 class="part">${p.seen}</h2>${paperToBe([[p.from, open(shortAddress(address))], [p.to, 'AnomaPay'], [p.amount, sum]])}<p class="said below">${w.moveNote}</p>`;
  };

  /** What the last look that got through has shown: how much is there, and what was said about it. */
  let seen = { arrived: '', html: '' };
  const draw = ({ arrived, html }: typeof seen, trouble = '') => {
    if (arrived && arrived !== seen.arrived) buzz('success');
    seen = { arrived, html };
    // In this order they are read out, too.
    page.fill('head', arrived ? w.arrived(arrived) : w.head);
    page.fill('sub', arrived ? w.still : nums([w.how, ...((given ?? movedIn(tailOf(wallet.payAddress))) || botPays() ? [] : [w.fee]), w.then, w.rest]));
    page.fill('state', trouble + html);
    page.fill('usdt', remark('alert', onlyThis(given), 'warn'));
    page.hide('where', !needed);
    // "Only USDT" would contradict the word on the BNB that has to follow it.
    page.hide('only', !!arrived);
    for (const id of ['why', 'second']) page.hide(id, !!arrived);
    page.fill('foot', move ? `<p class="said center">${w.terms}</p>${pill('move', w.move, 'go')}` : contracts ? pill('later', t().review.stop.add) + pill('agree', t().review.sure, 'bare') : '');
  };
  const look = async (): Promise<number> => {
    try {
      const chain = await wallet.chain();
      const token = cashToken(chain);
      const s = await wallet.waiting(token);
      const there = !isDust(s.tokenBalance, token);
      const arrived = there ? fromUnits(s.tokenBalance, token.decimals, 2) : '';
      const permission = s.allowance < s.tokenBalance;
      const short = there && permission && s.gasBalance < s.approvalCost;
      const no = there ? wallet.objection(chain) : undefined;
      if (!page.live) return 0;
      const html = !there ? '' : no ? failure(no) : short ? feeNote(s) : lastWord(`${arrived} ${CASH_SYMBOL}`);
      page.fill('looking', `<i></i>${w.nothing}`);
      contracts = contractsIn(no);
      given = s.allowance > 0n;
      needed = !there || (short && !no && (fee === 'own' || fee === 'refused'));
      move = there && !short && !no ? () => moveIn(token, s.tokenBalance, permission) : undefined;
      draw({ arrived, html });
    } catch (e) {
      log(`failed: ${raw(e)}`);
      // What was there a moment ago is still there: only the look at it failed. But whether nothing
      // has arrived is not known then, and it is what somebody reads who has just sent money.
      if (page.live && !move) {
        page.fill('looking', '');
        draw(seen, note('alert', w.unseen, { sub: w.unseenSub, kind: 'bad' }));
      }
    }
    // Soon again while the fee is on its way.
    return typeof fee === 'object' && !move ? 2000 : 7000;
  };
  draw(seen);
  const again = repeat(page, look);
};

function moveIn(token: TokenInfo, units: bigint, permission: boolean): void {
  const wallet = state.wallet!;
  start({ what: { kind: 'add', amount: { symbol: token.symbol, amount: numberOf(units, token) }, permission }, practice: false, account: wallet.payAddress, again: deposit }, (step, options) => wallet.deposit(token, units, step, options));
  restart(home, outcome, 'forward');
}
