// Sending money out: to whom, how much, one last look. An ordinary address can be seen by
// everybody; an AnomaPay account cannot. The screen says which it is before anything else.
import { type TokenInfo, CASH_SYMBOL, SNAPSHOT, chainOf, isNameless, numberOf, toUnits, tokenCalled } from '../../../src/core/config';
import type { Mark } from '../../../src/core/crowd';
import { dollars, plain, shortAddress } from '../../../src/core/format';
import { type Destination, WRAPPED_SYMBOL, addressInCode, isDeadEnd, isElsewhere, parseDestination } from '../../../src/core/transfer';
import { Amount, type Entry, attachEntry, entryHtml, notYet, mostOf, sharesOf, sumsOf, wantedOf } from '../amount';
import { type Look, lastLook, whenCounted } from '../balance-now';
import { hasCamera, readCode } from '../camera';
import { mine as discreetly } from '../discreet';
import { type What, hasGone, hear, openLike, start } from '../job';
import { log } from '../log';
import { type Page, type Screen, RETHINK_MS, back, go, needsArrow, sheet, show, turnInto } from '../nav';
import { inPublic, paidBefore } from '../notes';
import type { Balances, Priced, Wanted } from '../purse';
import { otherAccounts, purseFor } from '../session';
import { state, t } from '../state';
import { buzz, canScan, scanCode } from '../telegram';
import { closeKeyboard } from '../touch';
import { Trouble, explain, raw } from '../trouble';
import { choice, coin, dateOf, dayOf, disc, dotted, ends, esc, facts, figure, fit, glance, group, grouped, grow, icon, inFull, inRow, label, leg, note, owned, pill, remark, sentences, share, side, sign, titled, token as tokenOf, topRow, wait, wheel } from '../ui';
import { HIGH_FEE, answers, failure, handedEarly, onceMore, openBefore, othersJoin, staysBehind } from './answers';
import { type Foresight, foretell, foretelling } from './eye';
import { lookAhead, withLook } from './looking';
import { logSheet, message, toAccount } from './message';
import { smallPrint, withFee } from './price-words';
import { type Payment, deposit, goHome, outcome } from './ways';

/** `mine`: another account on this phone. */
type To = Destination & { mine?: boolean };

/** What is called BNB in here is WBNB. To an ordinary address it can go out as what it is called, or as what it is. */
const isWrapping = (to: To, symbol: string): boolean => symbol === WRAPPED_SYMBOL && to.kind === 'wallet';
const asNamed = (to: To, symbol: string): To => (to.kind === 'wallet' && isWrapping(to, symbol) ? { ...to, plain: true } : to);
const asItIs = ({ plain: _, ...to }: To & { plain?: true }): To => to as To;

const addressOf = (to: Destination): string => (to.kind === 'wallet' ? to.address : to.payAddress);
/** Where this phone has sent money before. Practice leaves no notes. */
const before = () => (state.practice ? [] : paidBefore(inPublic(lastLook()?.seen.past ?? [])));
const chainNow = () => lastLook()?.chain ?? chainOf(SNAPSHOT);

/** Why money must not go there: the account's own addresses, and those that never give it back. */
function refusal(to: Destination): string {
  const { wallet } = state;
  const own = to.kind === 'anomapay' ? wallet?.payAddress === to.payAddress : wallet?.owns(to.address);
  if (own) return t().out.own;
  return to.kind === 'wallet' && isDeadEnd(to.address, chainNow()) ? t().trouble.deadEnd : '';
}

/** The window of the camera, where Telegram has none of its own for it. */
function camera(read: (text: string) => void): void {
  const w = t().out;
  const s = sheet(`<h2>${w.scan}</h2><p id="aim" class="said">${w.scanHint}</p><div id="camera" aria-live="polite"><div class="sight"><video id="film" playsinline muted aria-hidden="true"></video></div><p class="said">${sentences(w.scanKept)}</p></div>`, w.scan);
  const seen = (text: string) => {
    s.close();
    read(text);
  };
  readCode(s.el<HTMLVideoElement>('film'), () => s.live, seen).catch((e) => {
    log(`camera: ${raw(e)}`);
    if (!s.live) return;
    s.hide('aim', true);
    s.fill('camera', note('alert', w.noCamera[0], { sub: w.noCamera[1], kind: 'warn' }));
  });
}

/** `first`: the coin that the screen for the amount starts with. */
export function send(first = CASH_SYMBOL): Screen {
  let typed = '';
  /** The other accounts on this phone, each with its two addresses. Not known before the place that keeps the keys has answered. */
  let mine: Array<{ hidden: string; open: string[] }> | undefined = state.practice ? [] : undefined;
  return () => {
    const w = t().out;
    const page = show(`${topRow({ back: needsArrow() })}<h1>${w.head}</h1>
      <div class="ask"><textarea id="to" class="field" rows="2" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" placeholder="${w.placeholder}" aria-label="${w.head}">${esc(typed)}</textarea><button id="scan" class="chip${canScan() ? '' : ' gone'}">${icon('scan', 18)}${w.scan}</button><button id="paste" class="chip"></button></div>
      <div id="kind" aria-live="polite"></div><div id="places"></div>
      <div class="foot">${pill('next', w.next, 'main', true)}</div>`);
    lookAhead(page);
    const field = page.el<HTMLTextAreaElement>('to');
    let to: To | null = null;
    const place = (address: string, title: string, sub: string) =>
      `<button class="row" data-do="to" data-with="${esc(address)}">${icon(address.startsWith('0x') ? 'eye' : 'lock')}<span><b class="num">${title}</b><small class="num">${sub}</small></span>${icon('chev', 18)}</button>`;
    const own = (x: { hidden: string }) => place(x.hidden, w.mine, shortAddress(x.hidden));
    /** While nothing is typed: what need not be typed at all, and what a stranger will see of it. */
    const places = () => {
      // An own account stands above, not here as well. So this list waits until it is known which ones are.
      const known = mine ? before().filter((x) => !mine!.some((m) => m.hidden === x.to)).slice(0, 3) : [];
      return [
        // Whoever moves to a new account need not copy its address, nor take the public one by mistake.
        mine?.length ? `<div class="stack">${group(mine.map(own))}</div>` : '',
        known.length ? `<h2 class="part">${w.before}</h2>${group(known.map((x) => place(x.to, shortAddress(x.to), dotted(dayOf(x.step.at), discreetly(leg(x.step.paid!.amount, x.step.paid!.symbol))))))}` : '',
        // Whoever has sent money from here has read this.
        known.length ? '' : `<p class="said below">${w.kinds}</p>`,
      ].join('');
    };
    /** `finished`: the person has gone on from the field, so what stands there is meant to be a whole address. */
    const read = (finished = false) => {
      typed = field.value;
      grow(field);
      to = parseDestination(typed);
      const text = typed.trim();
      const no = to ? refusal(to) : text && (finished || text.length >= 42) ? (isElsewhere(text, chainNow().chainId) ? w.elsewhere : w.bad) : '';
      if (no) to = null;
      const address = to && addressOf(to);
      if (to?.kind === 'anomapay' && mine?.some((m) => m.hidden === address)) to = { ...to, mine: true };
      // The address of an own account that was copied from its deposit screen: everybody would see what arrives there.
      const twin = mine?.find((m) => m.open.some((x) => x.toLowerCase() === address?.toLowerCase()));
      page.fill('places', text ? '' : places());
      page.fill('paste', text ? w.empty : w.paste);
      const about =
        to && twin ? facts([['eye', w.isMine, w.isMineSub]]) + group([own(twin)])
        : to && facts(to.kind === 'wallet' ? [['eye', w.isOpen, w.isOpenSub], ['alert', w.exchange, w.exchangeSub], ['again', w.notBack, w.notBackSub]] : [['lock', w.isHidden, w.hiddenSub]]);
      page.fill('kind', no ? `<p class="hint below">${no}</p>` : about ? `<div class="stack">${about}</div>` : '');
      page.el<HTMLButtonElement>('next').disabled = !to;
      // An address is as long as it is. What it means stands below the field, behind the keyboard.
      if (to) closeKeyboard(field);
    };
    field.addEventListener('input', () => read());
    field.addEventListener('change', () => read(true));
    let pasted = -RETHINK_MS;
    page.on('paste', async () => {
      // With something in it the same button empties the field. But a second tap in the same breath is still the first wish, and not its opposite.
      if (field.value.trim()) {
        if (performance.now() - pasted < RETHINK_MS) return;
        field.value = '';
        field.focus();
        return read();
      }
      const text = await navigator.clipboard?.readText?.().catch(() => '');
      // Where the clipboard cannot be read, the field is ready for pasting by hand. Not before that: the keyboard would come up over the answer.
      if (!text) return field.focus();
      field.value = text.trim();
      pasted = performance.now();
      read(true);
    });
    const scanned = (text: string) => {
      if (!page.live) return;
      field.value = addressInCode(text, chainNow().chainId);
      read(true);
    };
    page.on('scan', () => (canScan() ? scanCode(w.scanHint, scanned) : camera(scanned)));
    if (!canScan()) void hasCamera().then((yes) => page.live && page.hide('scan', !yes));
    page.on('next', () => to && go(howMuch(to, first)));
    page.acts({
      to: (address) => {
        field.value = address;
        read();
        if (to) go(howMuch(to, first));
      },
    });
    read();
    if (!state.practice) {
      void otherAccounts().then(({ wallets }) => wallets, () => []).then((wallets) => {
        mine = wallets.map((x) => ({ hidden: x.payAddress, open: x.depositAddresses }));
        if (page.live) read();
      });
    }
  };
}

function howMuch(to: To, symbol: string): Screen {
  let typed: Amount | undefined;
  // Who it goes to stays in sight while the amount is typed.
  const top = () => `${topRow({ back: needsArrow() })}<h1>${t().out.much}</h1><p class="goesto num">${t().out.to} ${shortAddress(addressOf(to))}</p>`;
  const draw = () => withLook(top, enter);

  function enter({ usable, bal }: Look): Page {
    const w = t().out;
    // Of a coin that is on no list nobody can say how much to send.
    const holdings = usable.holdings.filter((x) => !isNameless(x.symbol));
    const h = holdings.find((x) => x.symbol === symbol) ?? holdings[0];
    if (!h) {
      const [head, sub] = bal.settling ? [t().trade.tied, t().trade.tiedSub] : !bal.synced ? [t().trade.loading, t().trade.loadingSub] : [];
      const page = show(`${topRow({ back: needsArrow() })}<div class="word">${sub ? `${wheel}<h1>${head}</h1><p class="sub">${sentences(sub)}</p>` : `${sign('out', 'calm')}<h1>${w.nothing}</h1>`}</div><div class="foot">${sub ? '' : pill('add', t().created.addMoney)}</div>`, 'saying');
      page.on('add', () => go(deposit));
      return page;
    }
    symbol = h.symbol;
    if (typed?.token.symbol !== symbol) typed = new Amount(h.token);
    const c = coin(symbol, h.token);
    const many = holdings.length > 1;
    const entry: Entry = { amount: typed, have: h.units, later: notYet(bal, symbol, h.units), quick: symbol === CASH_SYMBOL ? sumsOf(h.token, h.units) : sharesOf(h.units, h.token, h.price), about: (n) => (n > 0 && h.price && symbol !== CASH_SYMBOL ? `≈ ${dollars(n * h.price)}` : '') };
    const page = show(
      `${top()}${entryHtml(entry, {
        title: w.gets,
        token: many ? `<button id="pick" class="token" aria-haspopup="dialog">${disc(c, 's')}<span>${label(c)}</span>${icon('dn', 16)}</button>` : tokenOf(c),
        next: w.check,
        nothing: { text: '', act: '' },
      })}`,
      'entering',
    );
    attachEntry(page, entry);
    page.on('pick', () => {
      const s = sheet(`<h2>${t().home.have}</h2>${group(holdings.map((x) => choice(coin(x.symbol, x.token), x.symbol === symbol, inRow(x.amount, x.symbol))))}`, t().home.have);
      s.acts({
        choose: (next) => {
          buzz('pick');
          s.close();
          symbol = next;
          draw();
        },
      });
    });
    page.on('see', () => go(check(asNamed(to, symbol), h.token, wantedOf(entry), numberOf(entry.amount.units, h.token), !!state.practice)));
    return page;
  }
  return draw;
}

/** The last look at a payment that is just like an open one. */
export function sendAgain({ id, what: { sent, to, units } }: Payment): Screen {
  const token = tokenCalled(chainNow(), sent.symbol)!;
  return check(to, token, units ? BigInt(units) : toUnits(plain(sent.amount), token.decimals), sent.amount, false, id);
}
/** Somebody was about to send it again, and it has turned out to be through. */
const goneAlready: Screen = () => message({ head: t().pending.gone, sub: explain(new Trouble({ code: 'theFirstWent' }), state.lang), mark: ['check', 'calm'], ways: [toAccount()] })();

/** The last look. Sending cannot be undone, so the whole address stands there. `first`: the name of the payment that is made again. */
const check = (to: To, token: TokenInfo, wanted: Wanted, shown: number, practice: boolean, first?: string): Screen => () => {
  const w = t().out;
  const r = t().review;
  const { symbol } = token;
  const money = purseFor(practice)!;
  const c = coin(symbol, token);
  const wrapping = isWrapping(to, symbol);
  /** Then it is a coin of its own, and whoever takes BNB need not take it. */
  const wrapped = wrapping && !('plain' in to);
  const { paper } = t();
  const address = addressOf(to);
  /** Whoever pastes an address that only looks like the one they know learns here that it is a new one. */
  const met = () => {
    if (practice || to.mine) return '';
    const last = before().find((x) => x.to.toLowerCase() === address.toLowerCase());
    return last ? w.met(dateOf(last.step.at)) : to.kind === 'wallet' ? w.unmet : w.unmetHidden;
  };
  const warned = (head: string, sub: string) => `<div class="final">${icon('alert', 20)}<p><b>${head}</b> ${sub}</p></div>`;
  /** What it arrives as. Inside AnomaPay it is WBNB all the time, and called BNB as everywhere. */
  const named = wrapped ? symbol : label(c);
  const page = show(`${titled(needsArrow(), w.review(named), practice)}
    <div class="stack near"><div class="pair fixed">${side({ name: w.gets, right: '<span id="withfee" class="num"></span>', figure: '<div id="gets" class="figure num"></div>', token: tokenOf(wrapped ? { ...c, short: symbol } : c) })}</div>
      <div class="card whom"><p class="said">${dotted(w.to, to.kind === 'wallet' ? w.wallet : to.mine ? w.mine : w.account)}</p>
        <div id="whole">${to.kind === 'wallet' ? grouped(address) : `${ends(address)}<button class="link" data-do="whole">${w.whole}</button>`}</div>
        ${warned(w.final, met())}${wrapping && !wrapped && !to.mine ? warned(...w.noExchange) : ''}</div></div>
    <div id="warn" class="notices" aria-live="assertive"></div>
    <div id="paper" class="after">${to.kind === 'wallet' ? glance(paper.openSent, paper.sender, 5.4) : glance(paper.openHidden, paper.whoWhom, 8)}</div>
    <div id="rows" class="after"></div>
    <div class="foot stick">${pill('go', r.okSend, 'go', true)}${pill('no', r.no, 'bare')}</div>`);
  let ready: { p: Priced; bal: Balances } | undefined;
  let counted: { marks?: Mark[] } | undefined;
  /** What a stranger could make of it. Between two AnomaPay accounts there is nothing to see, so nothing is said. */
  let found: Foresight | undefined;
  let most = 0n;
  const buttons = answers(page, 'go', { text: r.no, stop: r.stop.send, act: back }, practice, () => r.sendLess(owned(numberOf(most, token), symbol, named)), {
    ...(practice && { wait: ({ join }) => othersJoin(join!, check(to, token, wanted, shown, practice)) }),
    less: () => turnInto(check(to, token, most, numberOf(most, token), practice)),
  });
  const ahead = () => {
    if (to.kind !== 'wallet') return;
    found = ready && foretell(ready.bal, { kind: 'out', paid: { symbol, amount: numberOf(ready.p.amount, token) }, pieces: ready.p.pieces }, practice, counted);
    page.fill('tell', found ? found.html : (ready && counted) || page.has('warn')?.querySelector('.bad') ? '' : foretelling(practice));
    buttons.instead(found?.better.less && !most ? { ...found, better: { wait: found.better.wait } } : found);
  };
  const much = (n?: number) => {
    page.fill('gets', n === undefined ? wait(4) : figure(n, symbol));
    fit(page.el('gets'));
  };

  /** Of BNB there are two kinds to send. The way to the other one stays also when AnomaPay does not take the one that is chosen. */
  const other = `<button class="link lined" data-do="other">${wrapped ? w.asNamed : w.asItIs}</button>`;
  const otherKind = wrapping && !wrapped ? other : '';
  const asWrapped = wrapped ? `<div class="note sentence warn">${icon('alert')}<span>${sentences(w.wrapped)}${other}</span></div>` : '';

  const load = async (): Promise<void> => {
    buttons.yes(r.okSend, 'go');
    page.fill('warn', '');
    ahead();
    // "Everything" is only known once the fee is.
    much(wanted === 'all' ? undefined : shown);
    page.fill('withfee', '');
    // Read out once the fee is there, not while it is on its way.
    page.el('rows').ariaLive = 'off';
    page.fill('rows', smallPrint({ fee: undefined, given: 0, symbol, practice }));
    try {
      const bal = await money.balances();
      if (!page.live) return;
      const what: What = { kind: 'send', sent: { symbol, amount: shown }, to };
      // What has just been read may tell how an open one has ended.
      if (!practice) hear(bal);
      if (first && hasGone(first)) return turnInto(goneAlready);
      const twin = practice ? undefined : openLike(what);
      const p = await money.prepareSend(token, wanted, to, bal, twin?.used);
      if (!page.live) return;
      const [amount, fee] = [numberOf(p.amount, token), numberOf(p.fee, token)];
      much(amount);
      page.fill('withfee', withFee(fee, amount, symbol));
      page.el('rows').ariaLive = 'polite';
      page.fill('rows', smallPrint({ fee, given: amount, symbol, named, practice }) + otherKind);
      page.fill('warn', [asWrapped, ...openBefore(practice, twin && what), handedEarly(p.early), fee > amount * HIGH_FEE ? remark('alert', w.feeHigh(share(fee / amount)), 'warn') : '', ...staysBehind(p.rest, token)].join(''));
      ready = { p, bal };
      const nearly = mostOf(bal.bySymbol.get(symbol) ?? 0n, token, lastLook()?.picture.holdings.find((h) => h.symbol === symbol)?.price);
      most = nearly < p.amount ? nearly : 0n;
      ahead();
      buttons.yes(r.okSend, 'go', () => begin(p, bal, twin));
    } catch (e) {
      log(`failed: ${raw(e)}`);
      if (!page.live) return;
      buzz('error');
      page.fill('withfee', '');
      page.fill('rows', otherKind);
      page.fill('warn', asWrapped + failure(e));
      ahead();
      onceMore(buttons, e, load);
    }
  };
  const begin = (p: Priced, bal: Balances, twin?: ReturnType<typeof openLike>) => {
    start(
      {
        what: { kind: 'send', sent: { symbol, amount: numberOf(p.amount, token) }, to, units: String(p.amount) },
        practice, fee: numberOf(p.fee, token), found: found?.found, explain: found?.explain, account: practice ? undefined : state.wallet!.payAddress, again: check(to, token, wanted, shown, practice, first), repeats: twin?.ids,
      },
      (step, options) => money.sendOut(token, p.amount, to, p.shared ?? bal.unspent, step, { ...options, shownFee: p.fee, again: twin?.used }),
    );
    goHome(outcome, 'forward');
  };
  page.acts({ log: logSheet, explain: () => found?.explain(), other: () => turnInto(check(wrapped ? asNamed(to, symbol) : asItIs(to), token, wanted, shown, practice, first)), whole: () => page.fill('whole', inFull(address)) });
  void load();
  if (to.kind === 'wallet') {
    whenCounted(money, page, (marks) => {
      counted = { marks };
      ahead();
    });
  }
};
