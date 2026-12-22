// Adding money. USDT first arrives at an ordinary address of this account, in the open; one tap
// moves it into the hidden account. Whoever already uses AnomaPay can send it in hidden at once.
import { renderSVG } from 'uqr';
import { CASH_SYMBOL, fromUnits } from '../../../src/core/config';
import { shortAddress } from '../../../src/core/format';
import { start } from '../job';
import { back, copyText, needsArrow, repeat, show, toast, turnInto } from '../nav';
import { writeNote } from '../notes';
import { balancesChanged, expectMoney, tellBot } from '../session';
import { state, t } from '../state';
import { api, buzz, inTelegram } from '../telegram';
import { explain } from '../trouble';
import { grouped, icon, kv, leg, note, paper, pill, topRow } from '../ui';
import { log } from '../wallet';
import { moneyMovedIn } from './home';
import { progress } from './progress';
import { receipt } from './receipt';

function pretend(): void {
  const w = t().deposit;
  const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1><p class="sub">${w.practice}</p><div class="foot">${pill('more', w.more)}</div>`);
  page.on('more', async () => {
    page.el<HTMLButtonElement>('more').disabled = true;
    await state.practice!.books.top();
    balancesChanged();
    buzz('success');
    toast(`${icon('check', 18, 3)} +100 USDT`);
    back();
  });
}

export function deposit(): void {
  if (state.practice) return pretend();
  const w = t().deposit;
  const wallet = state.wallet!;
  const address = wallet.depositAccount.address;
  const page = show(`${topRow({ back: needsArrow() })}
    <h1 id="head">${w.head}</h1><p id="sub" class="sub">${w.how}</p>
    <div id="where" style="margin-top:20px">
      <div class="qr" role="img" aria-label="${address}">${renderSVG(address, { border: 0, ecc: 'M' })}</div>
      <p class="center" style="margin:16px 0 14px">${grouped(address)}</p>
      ${pill('copy', w.copy)}
      <p class="said center" style="margin-top:12px">${w.only}</p>
    </div>
    <div id="state" style="margin-top:18px"></div>
    <div id="second"><hr class="rule" style="margin:22px 0 18px"><h2>${w.second}</h2><p class="said" style="margin:4px 0 12px">${w.secondSub}</p>${pill('copyaccount', w.copyAccount, 'soft')}</div>
    <div class="foot" id="foot"></div>`);
  page.on('copy', () => void copyText(address));
  page.on('copyaccount', () => void copyText(wallet.payAddress));
  expectMoney(true);

  let gasAsked = false;
  let gasComing = false;
  let shown = '';
  repeat(page, async () => {
    let html: string;
    let ready: (() => void) | undefined;
    let arrived = '';
    try {
      const chain = await wallet.chain();
      const token = wallet.token(chain, CASH_SYMBOL);
      const s = await wallet.waiting(token);
      if (s.tokenBalance === 0n) html = `<p class="looking said center"><i></i>${w.nothing}</p>`;
      else {
        arrived = fromUnits(s.tokenBalance, token.decimals, 2);
        const permission = s.allowance < s.tokenBalance;
        if (permission && s.gasBalance < s.approvalCost) {
          // The one step on the chain that the ordinary address has to pay for itself. The bot can
          // cover it; without one, a very small amount of BNB has to be sent there.
          if (inTelegram && !gasAsked) {
            gasAsked = true;
            gasComing = (await api<{ ok?: boolean }>('/api/gas', {}).catch(() => null))?.data.ok === true;
          }
          html = note('wait', gasComing ? w.gasSent : w.gas(fromUnits(s.approvalCost * 2n, 18, 6)), { kind: 'warn' });
        } else {
          // The same three questions as before every other step that moves money: what, how long, and who sees it.
          const [r, p] = [t().review, t().paper];
          html = `<div class="rows">${kv(p.amount, `${arrived} USDT`)}${kv(r.fee, w.free)}${kv(r.takes, r.minute)}</div>
            <h2 class="part">${r.seen}</h2>${paper([[p.from, `<span class="open">${shortAddress(address)}</span>`], [p.to, 'AnomaPay'], [p.amount, `${arrived} USDT`]], { small: true })}<p class="said" style="margin-top:12px">${w.moveNote}</p>`;
          ready = () => moveIn(s.tokenBalance, permission);
        }
      }
    } catch (e) {
      log(`failed: ${String(e)}`);
      html = note('alert', explain(e, state.lang), { kind: 'bad' });
    }
    if (!page.live) return 0;
    const key = `${arrived}|${!!ready}|${html}`;
    if (key !== shown) {
      if (arrived && !shown.startsWith(arrived)) buzz('success');
      shown = key;
      page.el('state').innerHTML = html;
      page.el('head').textContent = arrived ? w.arrived(arrived) : w.head;
      page.el('sub').innerHTML = arrived ? w.still : w.how;
      // Once the money is here, the address is only needed again if BNB has to follow.
      page.el('where').classList.toggle('gone', !!ready);
      page.el('second').classList.toggle('gone', !!arrived);
      page.el('foot').innerHTML = ready ? pill('move', w.move, 'go') : '';
      page.on('move', () => ready!());
    }
    return 7000;
  });
}

function moveIn(units: bigint, permission: boolean): void {
  const wallet = state.wallet!;
  start({
    kind: 'add',
    practice: false,
    permission,
    title: () => t().progress.adding,
    run: async (step, options) => wallet.deposit(wallet.token(await wallet.chain(), CASH_SYMBOL), units, step, options),
    finish: (done, seconds) => {
      const at = Date.now();
      balancesChanged();
      expectMoney(false);
      moneyMovedIn();
      writeNote(done.txHash, { kind: 'deposit', at, seconds });
      void tellBot({ moved: false });
      const amount = { symbol: CASH_SYMBOL, amount: Number(fromUnits(units, 18, 6).replace(/,/g, '')) };
      return { said: `+${leg(amount.amount, CASH_SYMBOL)}`, screen: receipt({ kind: 'added', amount, seconds, hash: done.txHash, practice: false, at }) };
    },
    fail: (_, pending) => {
      if (pending) void tellBot({ moved: false });
    },
  });
  turnInto(progress);
}
