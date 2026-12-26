// Adding money. USDT first arrives at an ordinary address of this account, in the open; one tap
// moves it into the hidden account. Whoever already uses AnomaPay can send it in hidden at once.
import { renderSVG } from 'uqr';
import { FORESEEN, daysFor } from '../../../src/core/company';
import { type TokenInfo, CASH_SYMBOL, atLeast, cashToken, fromUnits, numberOf } from '../../../src/core/config';
import { shortAddress, tailOf } from '../../../src/core/format';
import { FEW, SCALE } from '../../../src/core/hiding';
import { pause } from '../../../src/core/patience';
import { SHARED, cap } from '../../../src/core/shared-words';
import { expectMoney, isDust } from '../arrivals';
import { countedFor, lastLook } from '../balance-now';
import { ask } from '../bot';
import { ago, now } from '../clock';
import { job, start, underWay } from '../job';
import { botWatches, wordsChecked } from '../link';
import { log } from '../log';
import { type Screen, back, copyText, needsArrow, repeat, show, turnInto } from '../nav';
import { movedIn } from '../notes';
import { turnedAway } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { contractsIn, raw } from '../trouble';
import { bound, coin, disc, facts, group, grouped, icon, kv, note, open, paperToBe, pill, remark, sentences, topRow, wait } from '../ui';
import { addressSheet } from './address';
import { failure, topUp } from './answers';
import { words } from './backup';
import { logSheet, message } from './message';
import { goHome, hasReal, openAccount, outcome, startForReal, toPractice } from './ways';

/** What the bot pays is there within seconds. After so long it is better to say how else it can go on. */
const BOT_PAYS_MS = 45_000;

export async function deposit(): Promise<void> {
  if (state.practice) return pretend();
  if (underWay() && job()?.what.kind === 'add') return turnInto(outcome);
  // The key can get lost, see `words`. So nobody gets an address to send money to before there is another way back.
  if (!wordsChecked()) return words(true)();
  // The balance was read a moment ago, so AnomaPay opens here.
  const chain = lastLook()?.chain;
  if (chain) return (chain.enabled ? where : blocked(t().deposit.pausedSub))();
  const page = show(`${topRow({ back: needsArrow() })}<h1>${t().deposit.head}</h1><div class="waiting">${wait(14)}</div>`);
  const away = await turnedAway();
  if (page.live) (away ? blocked(t().deposit.blockedSub) : where)();
}

function pretend(): void {
  const w = t().deposit;
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${disc(coin(CASH_SYMBOL), 'l')}<h1>${w.head}</h1><p class="sub">${sentences(w.practice)}</p></div><div class="foot">${pill('more', w.more)}${state.wallet || !hasReal() ? '' : pill('real', t().settings.open, 'bare')}</div>`, 'saying');
  page.on('real', () => {
    startForReal();
    turnInto(openAccount);
  });
  page.on('more', async () => {
    await topUp();
    if (page.live) back();
  });
}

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

/** What only somebody has to know who has never put anything in. Where the bot cannot pay the first fee, the address needs some BNB for it. */
const firstTime = (): string => {
  const w = t().deposit;
  return `<h2 class="part">${w.firstTime}</h2>${facts([['alert', ...w.little], ...(botPays() ? [] : [['plus', ...w.fee] as const])])}`;
};

/** The address, and what has arrived there. */
const where: Screen = () => {
  const w = t().deposit;
  const wallet = state.wallet!;
  const { address } = wallet.depositAccount;
  // What decides comes before the address, and what happens afterwards behind it.
  const page = show(`${topRow({ back: needsArrow() })}
    <h1 id="head" aria-live="polite">${w.head}</h1><p id="sub" class="sub"></p>
    <div id="state" class="state" aria-live="polite"></div>
    <div id="which" class="which">${group([kv(w.coin, CASH_SYMBOL), kv(w.network, 'BNB Chain (BEP20)')])}<div class="notices">${remark('alert', w.only, 'warn')}</div></div>
    <div id="where" class="where">
      <div class="qr" role="img" aria-label="${w.code}">${renderSVG(address, { border: 4, ecc: 'M' })}</div>
      <p>${grouped(address)}</p>
      ${pill('copy', w.copy)}
    </div>
    <p id="looking" class="looking said" aria-live="polite" aria-atomic="true"></p>
    <div id="then"><div id="first"></div><h2 class="part">${w.rest}</h2><p class="said">${w.then}</p><div id="pace"></div>
      <h2 class="part">${w.from}</h2><p class="said">${w.fromSub}</p>
      <div class="stack">${group([`<button class="row" data-do="second"><span><b>${w.second}</b></span>${icon('chev', 18)}</button>`])}</div></div>
    <div class="foot" id="foot"></div>`);
  // How long that takes changes from day to day, and with the amount. Said only where the others are counted already.
  void wallet.chain().then((chain) => countedFor(chain, false)).then((marks) => {
    const all = SCALE.flatMap((amount) => {
      const days = marks && daysFor(FEW, marks, { symbol: CASH_SYMBOL, amount }, lastLook()?.seen.past ?? []);
      return days === undefined ? [] : [{ sum: `${amount} ${CASH_SYMBOL}`, days }];
    });
    // The larger the sum, the longer it takes. Of those that take as long, the largest says enough.
    const upTo = new Map(all.filter((x) => x.days <= FORESEEN).map((x) => [SHARED[state.lang].span(x.days), x.sum]));
    const paces = [...upTo].map(([span, sum]) => kv(w.toTrade(sum), cap(span)));
    // From the first one on that takes too long to be foretold, the same is true of all larger ones.
    const long = all.find((x) => x.days > FORESEEN);
    if (long) paces.push(kv(w.toTradeMore(long.sum), cap(w.overMonth)));
    page.fill('pace', paces.length ? `${group(paces)}<p class="said below">${sentences(w.guess)}</p>` : '');
  }, () => undefined);
  page.on('copy', () => copyText(address));
  let move: (() => unknown) | undefined;
  /** Set when AnomaPay names contracts that the person has to say yes to first. */
  let contracts: string | undefined;
  /** Something still has to be sent to the address: the money, or the BNB for its fee. */
  let needed = true;
  /** Whether the permission is there that costs a fee. The next look says it for certain. */
  let given: boolean | undefined;
  /**
   * A coin is moved out of an ordinary address only with its permission, and giving that costs a
   * fee once, in BNB. A bot with a gas helper can pay it. But then everybody can see that this
   * address belongs to one of its users, so that is said before the yes, with the other way next to it.
   */
  let fee: 'bot' | 'own' | 'refused' = botPays() ? 'bot' : 'own';
  /** The bot is paying: until its BNB is there, nothing on this screen changes. */
  let paying = false;
  page.acts({
    move: () => move?.(),
    later: back,
    agree: () => (wallet.settings.agree(contracts!), again()),
    log: logSheet,
    own: () => ((fee = 'own'), again()),
    second: () => addressSheet(t().settings.account, w.secondSub, wallet.payAddress, true),
  });
  expectMoney(wallet.payAddress);
  /** One yes for both: the bot pays, its BNB is there within seconds, and then the money moves. */
  const moveOnBot = async (token: TokenInfo, units: bigint): Promise<void> => {
    paying = true;
    try {
      const paid = await ask<{ ok?: boolean }>('/api/gas', {}).then((x) => x.ok === true, (e) => (log(`bot: ${raw(e)}`), false));
      for (const from = now(); paid && page.live && ago(from) < BOT_PAYS_MS; await pause(1500)) {
        const s = await wallet.waiting(token).catch(() => undefined);
        if (s && s.gasBalance >= s.approvalCost) return page.live ? moveIn(token, units, true) : undefined;
      }
    } finally {
      paying = false;
    }
    fee = 'refused';
    if (page.live) await again();
  };
  /** How much it is stands in the head, what it costs and how long it takes right above the button. This is who sees it. */
  const lastWord = (sum: string, byBot: boolean): string => {
    const p = t().paper;
    const rows: Array<[string, string]> = [[p.from, open(shortAddress(address))], [p.to, 'AnomaPay'], [p.amount, sum], ...(byBot ? [[w.gasBy, open('AnomaEASY')] as [string, string]] : [])];
    return `<h2 class="part">${p.seen}</h2>${paperToBe(rows)}<p class="said below">${w.moveNote}</p>${byBot ? `<p class="said below">${w.gasNote}</p>` : ''}`;
  };

  /** What the last look that got through has shown: how much is there, and what was said about it. */
  let seen = { arrived: '', html: '' };
  const draw = ({ arrived, html }: typeof seen, trouble = '') => {
    if (arrived && arrived !== seen.arrived) buzz('success');
    seen = { arrived, html };
    const first = !(given ?? movedIn(tailOf(wallet.payAddress)));
    // In this order they are read out, too.
    page.fill('head', arrived ? w.arrived(arrived) : w.head);
    page.fill('sub', arrived ? w.still : w.how);
    page.fill('state', trouble + html);
    page.hide('which', !!arrived);
    page.fill('first', first ? firstTime() : '');
    page.hide('where', !needed);
    page.hide('then', !!arrived);
    page.fill('foot', move ? `<p class="said center">${w.terms}</p>${pill('move', w.approve, 'go')}${move === onBot ? pill('own', w.gasOwn, 'bare') : ''}` : contracts ? pill('later', t().review.stop.add) + pill('agree', t().review.sure, 'bare') : '');
  };
  let onBot: typeof move;
  const look = async (): Promise<number> => {
    if (paying) return 1000;
    try {
      const chain = await wallet.chain();
      const token = cashToken(chain);
      const s = await wallet.waiting(token);
      const there = !isDust(s.tokenBalance, token);
      const arrived = there ? fromUnits(s.tokenBalance, token.decimals, 2) : '';
      const permission = s.allowance < s.tokenBalance;
      const short = there && permission && s.gasBalance < s.approvalCost;
      const no = there ? wallet.settings.objection(chain) : undefined;
      if (!page.live || paying) return 1000;
      const byBot = short && fee === 'bot';
      const html = !there ? '' : no ? failure(no) : short && !byBot
        ? note('wait', fee === 'refused' ? w.gasNot : w.gasHead, { sub: w.gas(atLeast(s.approvalCost * 2n, 18, 6)), kind: 'warn' })
        : lastWord(`${arrived} ${CASH_SYMBOL}`, byBot);
      contracts = contractsIn(no);
      given = s.allowance > 0n;
      needed = !there || (short && !byBot && !no);
      page.fill('looking', needed ? `<i></i>${there ? w.awaited : w.nothing}` : '');
      onBot = byBot ? () => moveOnBot(token, s.tokenBalance) : undefined;
      move = !there || no ? undefined : byBot ? onBot : short ? undefined : () => moveIn(token, s.tokenBalance, permission);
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
    return 7000;
  };
  draw(seen);
  const again = repeat(page, look);
};

function moveIn(token: TokenInfo, units: bigint, permission: boolean): void {
  const wallet = state.wallet!;
  start({ what: { kind: 'add', amount: { symbol: token.symbol, amount: numberOf(units, token) }, permission }, practice: false, account: wallet.payAddress, again: deposit }, (step, options) => wallet.deposit(token, units, step, options));
  goHome(outcome, 'forward');
}
