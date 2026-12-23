// Sending money out: to whom, how much, one last look. An ordinary address can be seen by
// everybody; an AnomaPay account cannot. The screen says which it is before anything else.
import { type TokenInfo, CASH_SYMBOL, SNAPSHOT, chainOf, isNameless, numberOf } from '../../../src/core/config';
import { dollars, shortAddress } from '../../../src/core/format';
import { type Destination, isDeadEnd, parseDestination } from '../../../src/core/transfer';
import type { Mark } from '../../../src/core/crowd';
import { Amount, type Entry, attachEntry, entryHtml, sharesOf, wantedOf } from '../amount';
import { start } from '../job';
import { log } from '../log';
import { type Page, type Screen, back, changing, go, needsArrow, restart, sheet, show, turnInto } from '../nav';
import type { Balances, Priced, Wanted } from '../purse';
import { type Look, countedFor, lastLook, otherAccounts, purseFor } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { raw } from '../trouble';
import { bar, blank, coin, disc, esc, figure, fit, group, grouped, icon, kindOfMoney, kv, label, leg, open, owned, paperToBe, pill, remark, side, small, token as tokenOf, topRow, wait } from '../ui';
import { deposit } from './deposit';
import { foretell, foretelling } from './eye';
import { home } from './home';
import { withLook } from './looking';
import { logSheet } from './message';
import { outcome } from './progress';
import { failure, goOn, handedEarly, mostOf, openBefore, staysBehind, wayOut } from './review';

/** `mine`: another account on this phone. */
type To = Destination & { mine?: boolean };

/** What the public record will show of a payment. */
function seen(to: Destination, amount?: string): string {
  const p = t().paper;
  const rows: Array<[string, string]> =
    to.kind === 'wallet' ? [[p.from, bar(8)], [p.to, open(shortAddress(to.address))], [p.amount, amount ?? '…']] : [[p.from, bar(8)], [p.to, bar(7)], [p.amount, bar(4.6)]];
  return paperToBe(rows);
}

/** Why money must not go there: the account's own addresses, and those that never give it back. */
function refusal(to: Destination): string {
  const { wallet } = state;
  const own = to.kind === 'anomapay' ? wallet?.payAddress === to.payAddress : wallet?.depositAccount.address.toLowerCase() === to.address.toLowerCase();
  if (own) return t().out.own;
  return to.kind === 'wallet' && isDeadEnd(to.address, lastLook()?.chain ?? chainOf(SNAPSHOT)) ? t().trouble.deadEnd : '';
}

/** `first`: the coin that the screen for the amount starts with. */
export function send(first = CASH_SYMBOL): Screen {
  let typed = '';
  let mine: string[] = [];
  return () => {
    const w = t().out;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
      <div class="ask"><textarea id="to" class="field" rows="2" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea><button id="paste" class="chip">${w.paste}</button></div>
      <div id="mine" class="state"></div><div id="kind" aria-live="polite"></div>
      <div class="foot">${pill('next', w.next, 'main', true)}</div>`);
    const field = page.el<HTMLTextAreaElement>('to');
    let to: To | null = null;
    // Whoever moves to a new account need not copy its address, nor take the public one by mistake.
    const offered = () =>
      mine.length ? group(mine.map((x) => `<button class="row" data-do="mine" data-with="${esc(x)}"><span><b>${w.mine}</b><small class="num">${shortAddress(x)}</small></span>${icon('chev', 18)}</button>`)) : '';
    /** `finished`: the person has gone on from the field, so what stands there is meant to be a whole address. */
    const read = (finished = false) => {
      typed = field.value;
      to = parseDestination(typed);
      const text = typed.trim();
      const no = to ? refusal(to) : text && (finished || text.length >= 42) ? w.bad : '';
      if (no) to = null;
      if (to?.kind === 'anomapay' && mine.includes(to.payAddress)) to = { ...to, mine: true };
      page.fill('mine', text ? '' : offered());
      const about = to && `${remark(to.kind === 'wallet' ? 'eye' : 'lock', to.kind === 'wallet' ? w.open : w.hidden)}${seen(to)}${to.kind === 'wallet' ? remark('alert', w.notBack, 'warn') : ''}`;
      page.fill('kind', no ? `<p class="hint">${no}</p>` : about ? `<div class="stack near">${about}</div>` : '');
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
    page.on('next', () => to && go(howMuch(to, first)));
    page.acts({
      mine: (address) => {
        field.value = address;
        read();
        if (to) go(howMuch(to, first));
      },
    });
    read();
    if (!state.practice) {
      void otherAccounts().then(({ wallets }) => {
        mine = wallets.map((x) => x.payAddress);
        if (page.live) read();
      }, () => undefined);
    }
  };
}

function howMuch(to: To, symbol: string): Screen {
  let typed: Amount | undefined;
  // Who it goes to stays in sight while the amount is typed.
  const top = () => topRow({ back: needsArrow(), middle: `<span class="goesto num">${t().out.to} ${shortAddress(to.kind === 'wallet' ? to.address : to.payAddress)}</span>` });
  const draw = () => withLook(top, enter);

  function enter({ picture }: Look): Page {
    const w = t().out;
    // Of a coin that is on no list nobody can say how much to send.
    const holdings = picture.holdings.filter((x) => !isNameless(x.symbol));
    const h = holdings.find((x) => x.symbol === symbol) ?? holdings[0];
    if (!h) {
      const page = show(`${top()}<div class="word">${blank('l')}<h1>${w.nothing}</h1></div><div class="foot">${pill('add', t().created.addMoney)}</div>`, 'saying');
      page.on('add', () => go(deposit));
      return page;
    }
    symbol = h.symbol;
    if (typed?.token.symbol !== symbol) typed = new Amount(h.token);
    const c = coin(symbol, h.token);
    const many = holdings.length > 1;
    const entry: Entry = { amount: typed, have: h.units, quick: sharesOf(h.units, h.token, h.price), about: (n) => (n > 0 && h.price && symbol !== CASH_SYMBOL ? `≈ ${dollars(n * h.price)}` : '') };
    const page = show(
      `${top()}<h1>${w.much}</h1>${entryHtml(entry, {
        name: w.much,
        title: w.gets,
        token: many ? `<button id="pick" class="token">${disc(c, 's')}<span>${label(c)}</span>${icon('dn', 16, 2.6)}</button>` : tokenOf(c),
        next: w.check,
        nothing: { text: '', act: '' },
      })}`,
      'entering',
    );
    attachEntry(page, entry);
    page.on('pick', () => {
      const row = (x: typeof h) =>
        `<button class="coin${x.symbol === symbol ? ' on' : ''}" data-do="choose" data-with="${esc(x.symbol)}">${disc(coin(x.symbol, x.token))}<span><b>${label(coin(x.symbol, x.token))}</b><span class="sub num">${owned(x.amount, x.symbol)}</span></span></button>`;
      const s = sheet(`<h2>${t().home.have}</h2>${group(holdings.map(row))}`, t().home.have);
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
const check = (to: To, token: TokenInfo, wanted: Wanted, shown: number, practice: boolean): Screen => () => {
  const w = t().out;
  const r = t().review;
  const { symbol } = token;
  const money = purseFor(practice)!;
  const c = coin(symbol, token);
  const page = show(`${topRow({ back: needsArrow(), middle: kindOfMoney(practice) })}<h1>${w.review(label(c))}</h1>
    <div id="warn" class="notices" aria-live="assertive"></div>
    <div class="stack near"><div class="pair fixed">${side({ name: w.gets, figure: '<div id="gets" class="figure num"></div>', token: tokenOf(c) })}</div>
      <div class="card whom"><p class="said">${w.to} · ${to.kind === 'wallet' ? w.wallet : to.mine ? w.mine : w.account}</p>${to.kind === 'wallet' ? grouped(to.address) : `<span class="long">${esc(to.payAddress)}</span>`}</div>
      ${remark('alert', w.final, 'warn')}
      <div id="rows" aria-live="polite"></div></div>
    <h2 class="part">${r.seen}</h2><div id="paper">${seen(to, leg(shown, symbol))}</div>
    <div class="foot stick"><div id="tell" class="tell" aria-live="polite"></div>${pill('go', w.go, 'go', true)}${pill('no', r.no, 'bare')}</div>`);
  const button = changing(page.el('go'));
  let ready: { p: Priced; bal: Balances } | undefined;
  let counted: { marks?: Mark[] } | undefined;
  let most = 0n;
  const others = wayOut(page, { text: r.no, act: back }, { less: () => turnInto(check(to, token, most, numberOf(most, token), practice)) });
  /** What a stranger could make of it. Between two AnomaPay accounts there is nothing to see, so nothing is said. */
  const ahead = () => {
    if (to.kind !== 'wallet') return others(undefined);
    const known = ready && counted;
    const found = known && foretell(ready!.bal.past, { kind: 'out', paid: { symbol, amount: numberOf(ready!.p.amount, token) } }, practice, counted!.marks);
    page.fill('tell', found ? found.html : known || page.has('warn')?.querySelector('.bad') ? '' : foretelling());
    others(found?.better === 'less' && !most ? undefined : found);
  };
  const much = (n?: number) => {
    page.fill('gets', n === undefined ? wait(4) : figure(n, symbol));
    fit(page.el('gets'));
  };

  const load = async (): Promise<void> => {
    button(w.go, 'go');
    page.fill('warn', '');
    ahead();
    // "Everything" is only known once the fee is.
    much(wanted === 'all' ? undefined : shown);
    page.fill('rows', group([kv(w.left, wait(5)), kv(r.total, wait(5))]));
    try {
      const bal = await money.balances();
      const p = await money.prepareSend(token, wanted, to, bal);
      if (!page.live) return;
      const [amount, fee] = [numberOf(p.amount, token), numberOf(p.fee, token)];
      much(amount);
      page.fill('rows', group([kv(w.left, small(fee, symbol)), kv(r.total, leg(amount + fee, symbol))]));
      page.fill('paper', seen(to, leg(amount, symbol)));
      page.fill('warn', [...openBefore(practice), handedEarly(p.early), ...staysBehind(p.rest, token)].join(''));
      ready = { p, bal };
      most = mostOf(bal.bySymbol.get(symbol), token, symbol === CASH_SYMBOL ? 1 : lastLook()?.picture.holdings.find((h) => h.symbol === symbol)?.price ?? undefined);
      ahead();
      button(w.go, 'go', () => begin(p, bal));
    } catch (e) {
      log(`failed: ${raw(e)}`);
      if (!page.live) return;
      buzz('error');
      page.fill('rows', '');
      page.fill('warn', failure(e));
      ahead();
      goOn(button, e, load);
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
  page.acts({ log: logSheet });
  void load();
  if (to.kind === 'wallet') {
    void money.chain().then((chain) => countedFor(chain, practice)).catch(() => undefined).then((marks) => {
      counted = { marks };
      if (page.live) ahead();
    });
  }
};
