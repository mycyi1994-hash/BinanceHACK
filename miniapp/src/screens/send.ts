// Sending money out: to whom, how much, one last look. An ordinary address can be seen by
// everybody; an AnomaPay account cannot. The screen says which it is before anything else.
import { type TokenInfo, CASH_SYMBOL } from '../../../src/core/config';
import { dollars, shortAddress } from '../../../src/core/format';
import { type Destination, parseDestination } from '../../../src/core/transfer';
import { Amount, amountHint, amountHtml, attachAmount, keypadHtml } from '../amount';
import { start } from '../job';
import { type Screen, back, go, needsArrow, sheet, show, turnInto } from '../nav';
import { writeNote } from '../notes';
import { balancesChanged, lastLook, look, tellBot } from '../session';
import { purse, state, t } from '../state';
import { buzz } from '../telegram';
import { explain } from '../trouble';
import { bar, coin, disc, esc, grouped, icon, kv, label, leg, note, numberOf, paper, pill, small, topRow, wait } from '../ui';
import { log } from '../wallet';
import { logSheet, progress } from './progress';
import { receipt } from './receipt';

const red = (text: string) => `<span class="open">${text}</span>`;
/** What the public record will show of a payment. */
function seen(to: Destination, amount?: string): string {
  const p = t().paper;
  return paper(to.kind === 'wallet' ? [[p.from, bar(8)], [p.to, red(shortAddress(to.address))], ...(amount ? [[p.amount, red(amount)] as [string, string]] : [])] : [[p.from, bar(8)], [p.to, bar(7)], [p.amount, bar(4.6)]], { small: true });
}

export function send(): Screen {
  let typed = '';
  return () => {
    const w = t().out;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
      <div class="ask"><textarea id="to" class="field" rows="3" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea><button id="paste" class="chip">${w.paste}</button></div>
      <div id="kind" aria-live="polite"></div>
      <div class="foot">${pill('next', w.next, 'main', true)}</div>`);
    const field = page.el<HTMLTextAreaElement>('to');
    let to: Destination | null = null;
    const read = () => {
      typed = field.value;
      to = parseDestination(typed);
      const own = to?.kind === 'anomapay' && to.payAddress === state.wallet?.payAddress;
      page.el('kind').innerHTML = own
        ? `<p class="hint">${w.own}</p>`
        : to
          ? `<p class="said" style="margin:18px 0 12px">${to.kind === 'wallet' ? w.open : w.hidden}</p>${seen(to)}${to.kind === 'wallet' ? `<div style="margin-top:14px">${note('alert', w.notBack, { kind: 'warn' })}</div>` : ''}`
          : typed.trim().length >= 42
            ? `<p class="hint">${w.bad}</p>`
            : '';
      if (own) to = null;
      page.el<HTMLButtonElement>('next').disabled = !to;
    };
    field.addEventListener('input', read);
    page.on('paste', async () => {
      // Where the clipboard cannot be read, the field is ready for pasting by hand.
      field.focus();
      const text = await navigator.clipboard?.readText?.().catch(() => '');
      if (text) field.value = text.trim();
      read();
    });
    page.on('next', () => to && go(howMuch(to)));
    read();
  };
}

function howMuch(to: Destination): Screen {
  let symbol = CASH_SYMBOL;
  let entry: Amount | undefined;
  const draw = async (): Promise<void> => {
    const w = t().out;
    const l = lastLook() ?? (await look(60_000));
    const held = l.picture.holdings;
    const h = held.find((x) => x.symbol === symbol) ?? held[0];
    if (!h) {
      show(`${topRow({ back: needsArrow() })}<h1>${w.much}</h1><p class="sub">${w.nothing}</p>`);
      return;
    }
    symbol = h.symbol;
    if (!entry || entry.token.symbol !== symbol) entry = new Amount(h.token);
    const typed = entry;
    const c = coin(symbol, h.token);
    const page = show(`${topRow({ back: needsArrow() })}<h1 class="quiet">${w.much}</h1>
      <div class="entry">${amountHtml(w.much, '', label(c))}<p id="about" class="sub num">&nbsp;</p>
      <button id="pick" class="pick"${held.length < 2 ? ' disabled' : ''}>${disc(c, true)}${label(c)}${held.length > 1 ? icon('dn', 18) : ''}</button></div>
      <p id="hint" class="hint center" role="alert"></p>
      <button id="have" class="link center num">${t().trade.have(leg(h.amount, symbol))}</button>
      <div class="chips" id="chips">${[25, 50, 75, 100].map((n) => `<button class="chip num" data-n="${n}" aria-pressed="false">${n === 100 ? t().all : `${n}%`}</button>`).join('')}</div>
      ${keypadHtml()}<div class="foot">${pill('see', w.check, 'main', true)}</div>`, 'entering');
    const part = (n: number) => (n === 100 ? h.units : (h.units * BigInt(n)) / 100n);
    const changed = () => {
      const units = typed.odd ? 0n : typed.units;
      page.el('about').innerHTML = units > 0n && h.price && symbol !== CASH_SYMBOL ? `≈ ${dollars(numberOf(units, h.token) * h.price)}` : '&nbsp;';
      page.el('hint').textContent = amountHint(typed, h.units);
      page.el<HTMLButtonElement>('see').disabled = units <= 0n || units > h.units || typed.odd;
      page.root.querySelectorAll<HTMLButtonElement>('.chip').forEach((b) => b.setAttribute('aria-pressed', String(units > 0n && units === part(Number(b.dataset.n)))));
    };
    const redraw = attachAmount(page, typed, changed);
    const put = (n: number) => {
      typed.set(part(n), n === 100);
      buzz('pick');
      redraw();
      changed();
    };
    changed();
    page.on('have', () => put(100));
    page.el('chips').addEventListener('click', (e) => {
      const n = Number((e.target as HTMLElement).closest<HTMLElement>('[data-n]')?.dataset.n);
      if (n) put(n);
    });
    page.on('pick', () => {
      const s = sheet(`<h2>${t().home.have}</h2>${held.map((x) => `<button class="coin${x.symbol === symbol ? ' on' : ''}" data-do="choose" data-with="${esc(x.symbol)}">${disc(coin(x.symbol, x.token))}<span><b>${label(coin(x.symbol, x.token))}</b><span class="sub num">${leg(x.amount, x.symbol)}</span></span></button>`).join('')}`, t().home.have);
      s.acts({
        choose: (next) => {
          s.close();
          symbol = next;
          void draw();
        },
      });
    });
    page.on('see', () => go(check(to, h.token, typed.all ? 'all' : typed.units, numberOf(typed.units, h.token))));
  };
  return draw;
}

/** The last look. Sending cannot be undone, so the whole address stands there. */
function check(to: Destination, token: TokenInfo, wanted: bigint | 'all', shown: number): Screen {
  return async () => {
    const w = t().out;
    const address = to.kind === 'wallet' ? to.address : to.payAddress;
    const page = show(`${topRow({ back: needsArrow() })}<h1 id="title">${w.review(leg(shown, token.symbol))}</h1>
      <div id="warn" class="notices"></div>
      <p class="said" style="margin-top:20px">${w.to} · ${to.kind === 'wallet' ? w.wallet : w.account}</p>
      <p class="whom">${to.kind === 'wallet' ? grouped(address) : `<span class="long">${esc(address)}</span>`}</p>
      <div class="rows" id="rows">${kv(w.gets, wait(5))}${kv(w.left, wait(5))}</div>
      <h2 class="part">${t().review.seen}</h2><div id="paper">${seen(to, leg(shown, token.symbol))}</div>
      <div class="foot stick"><p class="said center">${w.final}</p>${pill('go', w.go, 'go', true)}${pill('no', t().review.no, 'bare')}</div>`);
    page.on('no', back);
    page.acts({ log: logSheet });
    const money = purse();
    try {
      const bal = await money.balances();
      const p = await money.prepareSend(token, wanted, to, bal);
      if (!page.live) return;
      const amount = numberOf(p.amount, token);
      const fee = small(numberOf(p.fee, token), token.symbol);
      page.el('title').innerHTML = w.review(leg(amount, token.symbol));
      page.el('rows').innerHTML = kv(w.gets, leg(amount, token.symbol)) + kv(w.left, fee);
      page.el('paper').innerHTML = seen(to, leg(amount, token.symbol));
      const button = page.el<HTMLButtonElement>('go');
      button.disabled = false;
      button.addEventListener('click', () => {
        const sent = { symbol: token.symbol, amount };
        start({
          kind: 'send',
          practice: money.practice,
          toOther: true,
          title: () => t().progress.sending(label(coin(token.symbol, token))),
          run: (step, options) =>
            money.sendOut(token, p.amount, to, bal.unspent, step, {
              feeHint: p.fee,
              accepted: (id) => {
                options.accepted?.(id);
                void tellBot({ moved: true });
              },
            }),
          finish: (done, seconds) => {
            const at = Date.now();
            balancesChanged();
            writeNote(done.txHash, { kind: to.kind === 'wallet' ? 'open' : 'hidden', at, fee, seconds, to: to.kind === 'wallet' ? to.address : shortAddress(to.payAddress) });
            if (to.kind === 'wallet') void tellBot({ moved: true, out: sent });
            return { said: `−${leg(amount, token.symbol)}`, screen: receipt({ kind: 'sent', amount: sent, to, fee, seconds, hash: done.txHash, practice: money.practice, at }) };
          },
          fail: (_, pending) => {
            balancesChanged();
            if (pending) void tellBot({ moved: true });
          },
        });
        turnInto(progress);
      });
    } catch (e) {
      log(`failed: ${String(e)}`);
      if (!page.live) return;
      page.el('warn').innerHTML = `${note('alert', explain(e, state.lang), { kind: 'bad' })}<button data-do="log" class="link">${t().failed.log}</button>`;
      page.el('rows').innerHTML = '';
    }
  };
}
