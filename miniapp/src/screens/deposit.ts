// Adding money. USDT first arrives at an ordinary address of this account, in the open; one tap
// moves it into the hidden account. Whoever already uses AnomaPay can send it in hidden at once.
import { renderSVG } from 'uqr';
import type { DepositState } from '../../../src/core/chain';
import { type TokenInfo, CASH_SYMBOL, atLeast, fromUnits, numberOf } from '../../../src/core/config';
import { shortAddress } from '../../../src/core/format';
import { ask } from '../bot';
import { job, start, underWay } from '../job';
import { log } from '../log';
import { type Screen, back, copyText, go, needsArrow, repeat, restart, show, toast, turnInto } from '../nav';
import { balancesChanged, botWatches, expectMoney, isDust, lastLook, turnedAway, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { explain, raw } from '../trouble';
import { coin, disc, group, grouped, icon, kv, note, open, paper, pill, remark, topRow, wait } from '../ui';
import { words } from './backup';
import { home, toPractice } from './home';
import { message } from './message';
import { outcome } from './progress';

/** The bot can pay the one small network fee, but not every few seconds. */
const ASK_FOR_GAS_MS = 90_000;

export async function deposit(): Promise<void> {
  if (state.practice) return pretend();
  if (underWay() && job()?.what.kind === 'add') return turnInto(outcome);
  // Where the key can get lost with a browser's storage, there must be another way back to the money.
  if (state.kept === 'browser' && !wordsChecked()) return gate();
  // The balance was read a moment ago, so AnomaPay opens here.
  if (lastLook()) return where();
  const page = show(`${topRow({ back: needsArrow() })}<h1>${t().deposit.head}</h1><div class="waiting">${wait(14)}</div>`);
  const away = await turnedAway();
  if (page.live) (away ? blocked : where)();
}

function pretend(): void {
  const w = t().deposit;
  const page = show(`${topRow({ back: needsArrow() })}<div class="word">${disc(coin(CASH_SYMBOL), 'l')}<h1>${w.head}</h1><p class="sub">${w.practice}</p></div><div class="foot">${pill('more', w.more)}</div>`, 'saying');
  page.on('more', async () => {
    await state.practice!.books.top();
    balancesChanged();
    buzz('success');
    toast(`${icon('plus', 18, 3)} 100 USDT`);
    if (page.live) back();
  });
}

const gate: Screen = () => {
  const w = t().deposit;
  message({ head: w.gate, sub: w.gateSub, mark: ['pen', 'calm'], ways: [{ id: 'words', text: w.gateDo, go: () => go(words(true)) }] })();
};

const blocked: Screen = () => {
  const w = t().deposit;
  message({
    head: w.blocked, sub: w.blockedSub, mark: ['alert', 'warn'],
    ways: [{ id: 'anyway', text: w.showAnyway, kind: 'bare', go: () => turnInto(where) }],
    open: (page) => {
      page.root.querySelector('.foot')!.insertAdjacentHTML('afterbegin', pill('try', t().welcome.tryIt));
      page.on('try', () => toPractice(page));
    },
  })();
};

/** The address, and what has arrived there. */
const where: Screen = () => {
  const w = t().deposit;
  const wallet = state.wallet!;
  const { address } = wallet.depositAccount;
  const page = show(`${topRow({ back: needsArrow() })}
    <h1 id="head">${w.head}</h1><p id="sub" class="sub">${w.how}</p>
    <div id="state" class="state" aria-live="polite"></div>
    <div id="where" class="where">
      <div class="qr" role="img" aria-label="${address}">${renderSVG(address, { border: 0, ecc: 'M' })}</div>
      <p>${grouped(address)}</p>
      ${pill('copy', w.copy)}
    </div>
    <div id="only" class="notices">${remark('alert', w.only, 'warn')}<p id="looking" class="looking said" role="status"></p></div>
    <div id="second"><h2 class="part">${w.second}</h2><div class="card"><p class="said">${w.secondSub}</p>${pill('copyaccount', w.copyAccount, 'soft')}</div></div>
    <div class="foot" id="foot"></div>`);
  page.on('copy', () => copyText(address));
  page.on('copyaccount', () => copyText(wallet.payAddress));
  let move: (() => void) | undefined;
  page.acts({ move: () => move?.() });
  expectMoney(true);

  const gas = { asked: 0, coming: false };
  /** A coin is moved out of an ordinary address only with its permission, and giving that costs a fee once. The bot can cover it. */
  const feeNote = async (s: DepositState): Promise<string> => {
    if (botWatches() && Date.now() - gas.asked > ASK_FOR_GAS_MS) {
      gas.asked = Date.now();
      gas.coming = await ask<{ ok?: boolean }>('/api/gas', {}).then((x) => x.ok === true, (e) => (log(`bot: ${raw(e)}`), false));
    }
    return remark('wait', gas.coming ? w.gasSent : w.gas(atLeast(s.approvalCost * 2n, 18, 6)), 'warn');
  };
  /** The same questions as before every other step that moves money: what, for how much, how long, and who sees it. */
  const lastWord = (sum: string): string => {
    const [r, p] = [t().review, t().paper];
    return `${group([kv(p.amount, sum), kv(r.fee, w.free), kv(r.takes, r.minute)])}<h2 class="part">${r.seen}</h2>${paper([[p.from, open(shortAddress(address))], [p.to, 'AnomaPay'], [p.amount, sum]], { plain: true })}<p class="said below">${w.moveNote}</p>`;
  };

  let before = '';
  const draw = (arrived: string, html: string) => {
    if (arrived && arrived !== before) buzz('success');
    before = arrived;
    page.fill('state', html);
    page.fill('head', arrived ? w.arrived(arrived) : w.head);
    page.fill('sub', arrived ? w.still : w.how);
    // Once the money is here, the address is only needed again if BNB has to follow.
    page.el('where').classList.toggle('gone', !!move);
    // "Only USDT" would contradict the word on the BNB that has to follow it.
    page.el('only').classList.toggle('gone', !!arrived);
    page.el('second').classList.toggle('gone', !!arrived);
    page.fill('foot', move ? pill('move', w.move, 'go') : '');
  };
  repeat(page, async () => {
    try {
      const token = wallet.token(await wallet.chain(), CASH_SYMBOL);
      const s = await wallet.waiting(token);
      const there = !isDust(s.tokenBalance, token);
      const arrived = there ? fromUnits(s.tokenBalance, token.decimals, 2) : '';
      const permission = s.allowance < s.tokenBalance;
      const short = there && permission && s.gasBalance < s.approvalCost;
      const html = !there ? '' : short ? await feeNote(s) : lastWord(`${arrived} ${CASH_SYMBOL}`);
      if (!page.live) return 0;
      page.fill('looking', `<i></i>${w.nothing}`);
      move = there && !short ? () => moveIn(token, s.tokenBalance, permission) : undefined;
      draw(arrived, html);
    } catch (e) {
      log(`failed: ${raw(e)}`);
      // What was there a moment ago is still there: only the look at it failed.
      if (page.live && !move) draw(before, note('alert', t().home.noData, { sub: explain(e, state.lang), kind: 'bad' }));
    }
    return 7000;
  });
};

function moveIn(token: TokenInfo, units: bigint, permission: boolean): void {
  const wallet = state.wallet!;
  start({ what: { kind: 'add', amount: { symbol: token.symbol, amount: numberOf(units, token) }, permission }, practice: false, account: wallet.payAddress, again: deposit }, (step, options) => wallet.deposit(token, units, step, options));
  restart(home, outcome, 'forward');
}
