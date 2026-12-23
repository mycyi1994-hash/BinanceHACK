// Sending money out: to whom, how much, one last look. An ordinary address can be seen by
// everybody; an AnomaPay account cannot. The screen says which it is before anything else.
import { type TokenInfo, CASH_SYMBOL, SNAPSHOT, chainOf, numberOf } from '../../../src/core/config';
import { dollars, shortAddress } from '../../../src/core/format';
import { type Destination, isDeadEnd, parseDestination } from '../../../src/core/transfer';
import { Amount, type Entry, attachEntry, entryHtml, sharesOf, wantedOf } from '../amount';
import { start } from '../job';
import { log } from '../log';
import { type Page, type Screen, back, changing, go, needsArrow, restart, sheet, show } from '../nav';
import type { Balances, Priced, Wanted } from '../purse';
import { type Look, lastLook, purseFor } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { raw } from '../trouble';
import { bar, coin, disc, esc, grouped, icon, kindOfMoney, kv, label, leg, owned, paper, pill, remark, small, topRow, wait } from '../ui';
import { deposit } from './deposit';
import { home } from './home';
import { withLook } from './looking';
import { logSheet } from './message';
import { outcome } from './progress';
import { failure, openBefore, staysBehind } from './review';

const open = (text: string) => `<span class="open">${text}</span>`;
/** What the public record will show of a payment. */
function seen(to: Destination, amount?: string): string {
  const p = t().paper;
  const rows: Array<[string, string]> =
    to.kind === 'wallet' ? [[p.from, bar(8)], [p.to, open(shortAddress(to.address))], [p.amount, amount ? open(amount) : '…']] : [[p.from, bar(8)], [p.to, bar(7)], [p.amount, bar(4.6)]];
  return paper(rows, { small: true });
}

/** Why money must not go there: the account's own addresses, and those that never give it back. */
function refusal(to: Destination): string {
  const { wallet } = state;
  const own = to.kind === 'anomapay' ? wallet?.payAddress === to.payAddress : wallet?.depositAccount.address.toLowerCase() === to.address.toLowerCase();
  if (own) return t().out.own;
  return to.kind === 'wallet' && isDeadEnd(to.address, lastLook()?.chain ?? chainOf(SNAPSHOT)) ? t().trouble.deadEnd : '';
}

export function send(): Screen {
  let typed = '';
  return () => {
    const w = t().out;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
      <div class="ask"><textarea id="to" class="field" rows="3" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea><button id="paste" class="chip">${w.paste}</button></div>
      <div id="kind" aria-live="polite"></div>
      <div class="foot">${pill('next', w.next, 'main', true)}</div>`);
    const field = page.el<HTMLTextAreaElement>('to');
    let to: Destination | null = null;
    /** `finished`: the person has gone on from the field, so what stands there is meant to be a whole address. */
    const read = (finished = false) => {
      typed = field.value;
      to = parseDestination(typed);
      const text = typed.trim();
      const no = to ? refusal(to) : text && (finished || text.length >= 42) ? w.bad : '';
      if (no) to = null;
      const about = to && `<p class="said">${to.kind === 'wallet' ? w.open : w.hidden}</p>${seen(to)}${to.kind === 'wallet' ? remark('alert', w.notBack, 'warn') : ''}`;
      page.fill('kind', no ? `<p class="hint">${no}</p>` : about ? `<div class="stack">${about}</div>` : '');
      page.el<HTMLButtonElement>('next').disabled = !to;
    };
    field.addEventListener('input', () => read());
    field.addEventListener('change', () => read(true));
    page.on('paste', async () => {
      // Where the clipboard cannot be read, the field is ready for pasting by hand.
      field.focus();
      const text = await navigator.clipboard?.readText?.().catch(() => '');
      if (!text) return;
      field.value = text.trim();
      read(true);
    });
    page.on('next', () => to && go(howMuch(to)));
    read();
  };
}

function howMuch(to: Destination): Screen {
  let symbol = CASH_SYMBOL;
  let typed: Amount | undefined;
  const top = () => topRow({ back: needsArrow() });
  const draw = () => withLook(top, enter);

  function enter({ picture: { holdings } }: Look): Page {
    const w = t().out;
    const h = holdings.find((x) => x.symbol === symbol) ?? holdings[0];
    if (!h) {
      const page = show(`${top()}<div class="empty"><h1>${w.nothing}</h1></div><div class="foot">${pill('add', t().created.addMoney)}</div>`);
      page.on('add', () => go(deposit));
      return page;
    }
    symbol = h.symbol;
    if (typed?.token.symbol !== symbol) typed = new Amount(h.token);
    const c = coin(symbol, h.token);
    const many = holdings.length > 1;
    const entry: Entry = { amount: typed, have: h.units, quick: sharesOf(h.units), about: (n) => (n > 0 && h.price && symbol !== CASH_SYMBOL ? `≈ ${dollars(n * h.price)}` : '&nbsp;') };
    const page = show(
      `${top()}<h1 class="quiet">${w.much}</h1>${entryHtml(entry, {
        name: w.much,
        unit: label(c),
        pick: `<button id="pick" class="pick"${many ? '' : ' disabled'}>${disc(c, true)}${label(c)}${many ? icon('dn', 18) : ''}</button>`,
        next: w.check,
        nothing: { text: '', act: '' },
      })}`,
      'entering',
    );
    attachEntry(page, entry);
    page.on('pick', () => {
      const row = (x: typeof h) =>
        `<button class="coin${x.symbol === symbol ? ' on' : ''}" data-do="choose" data-with="${esc(x.symbol)}">${disc(coin(x.symbol, x.token))}<span><b>${label(coin(x.symbol, x.token))}</b><span class="sub num">${owned(x.amount, x.symbol)}</span></span></button>`;
      const s = sheet(`<h2>${t().home.have}</h2>${holdings.map(row).join('')}`, t().home.have);
      s.acts({
        choose: (next) => {
          buzz('pick');
          s.close();
          symbol = next;
          draw();
        },
      });
    });
    page.on('see', () => go(check(to, h.token, wantedOf(entry), numberOf(entry.amount.units, h.token), !!state.practice)));
    return page;
  }
  return draw;
}

/** The last look. Sending cannot be undone, so the whole address stands there. */
const check = (to: Destination, token: TokenInfo, wanted: Wanted, shown: number, practice: boolean): Screen => () => {
  const w = t().out;
  const r = t().review;
  const { symbol } = token;
  const money = purseFor(practice)!;
  const page = show(`${topRow({ back: needsArrow(), middle: kindOfMoney(practice) })}<h1 id="title">${w.review(leg(shown, symbol))}</h1>
    <div id="warn" class="notices" aria-live="assertive"></div>
    <p class="said whose">${w.to} · ${to.kind === 'wallet' ? w.wallet : w.account}</p>
    <p class="whom">${to.kind === 'wallet' ? grouped(to.address) : `<span class="long">${esc(to.payAddress)}</span>`}</p>
    <div class="rows" id="rows" aria-live="polite"></div>
    <h2 class="part">${r.seen}</h2><div id="paper">${seen(to, leg(shown, symbol))}</div>
    <div class="foot stick"><p class="said center">${w.final}</p>${pill('go', w.go, 'go', true)}${pill('no', r.no, 'bare')}</div>`);
  const button = changing(page.el('go'));

  const load = async (): Promise<void> => {
    button(w.go, 'go');
    page.fill('warn', '');
    page.fill('rows', kv(w.gets, wait(5)) + kv(w.left, wait(5)) + kv(r.total, wait(5)));
    try {
      const bal = await money.balances();
      const p = await money.prepareSend(token, wanted, to, bal);
      if (!page.live) return;
      const [amount, fee] = [numberOf(p.amount, token), numberOf(p.fee, token)];
      page.fill('title', w.review(leg(amount, symbol)));
      page.fill('rows', kv(w.gets, leg(amount, symbol)) + kv(w.left, small(fee, symbol)) + kv(r.total, leg(amount + fee, symbol)));
      page.fill('paper', seen(to, leg(amount, symbol)));
      page.fill('warn', [...openBefore(practice), ...staysBehind(p.rest, token)].join(''));
      button(w.go, 'go', () => begin(p, bal));
    } catch (e) {
      log(`failed: ${raw(e)}`);
      if (!page.live) return;
      buzz('error');
      page.fill('rows', '');
      page.fill('warn', failure(e));
      button(t().retry, 'main', load);
    }
  };
  const begin = (p: Priced, bal: Balances) => {
    start(
      {
        what: { kind: 'send', sent: { symbol, amount: numberOf(p.amount, token) }, to },
        practice, fee: numberOf(p.fee, token), account: practice ? undefined : state.wallet!.payAddress, again: check(to, token, wanted, shown, practice),
      },
      (step, options) => money.sendOut(token, p.amount, to, bal.unspent, step, { ...options, shownFee: p.fee }),
    );
    restart(home, outcome, 'forward');
  };
  page.on('no', back);
  page.acts({ log: logSheet });
  void load();
};
