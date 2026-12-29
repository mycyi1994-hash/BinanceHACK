// Home: what you have, and behind one switch what everybody else gets to see of it.
import { ApiError } from '../../../src/core/anomapay';
import { coinLabel } from '../../../src/core/coins';
import { CASH_SYMBOL, cashToken, fromUnits, isNameless, toUnits, tradableTokens } from '../../../src/core/config';
import { brief, dollars, held, percent, price, tailOf } from '../../../src/core/format';
import { REPORT } from '../../../src/core/places';
import { SHARED } from '../../../src/core/shared-words';
import { type Step, lastTrade } from '../../../src/core/trail';
import { arrived, lookForMoney } from '../arrivals';
import { type Look, countedFor, lastCount, lastLook, look, marketOf } from '../balance-now';
import { ago, now } from '../clock';
import { cover, discreet, mine, publicly } from '../discreet';
import { type Holding, type Quoted, isTraded, moversOf } from '../holdings';
import { type Job, askAgain, clearJob, hear, isOpen, job, watch } from '../job';
import { lineIsGone } from '../line';
import { askBot, askToBeTold, botWatches, isListNew, wordsChecked } from '../link';
import { log } from '../log';
import { mayTurn, sayFront } from '../marks';
import { memory, ofAccount } from '../memory';
import { type Screen, go, repeat, sheet, show, toast } from '../nav';
import { movedIn } from '../notes';
import { isUnsettled } from '../purse';
import { state, t } from '../state';
import { dealOf, doingOf, failedOf, givenOf, isUnclear, saidOf } from '../step-words';
import { buzz, lookWith, openLink, withBot } from '../telegram';
import { explain, raw, reassure } from '../trouble';
import { change, coin, coinRow, dayOf, disc, dotted, esc, fit, group, icon, inFull, kv, label, leg, note, owned, pill, roll, segments, sentences, signed, timeOf, wait } from '../ui';
import { announcer } from './announcer';
import { othersJoin, topUp, willTell } from './answers';
import { words } from './backup';
import { type Findings, answerSheet, cameInAt, countOthers, explainNow, eyePanel, giveaway, isFresh, lookUpLastTrade, openPanel, standingNow, sumToJoin, versus } from './eye';
import { lightOf } from './progress';
import { recordSheet, records, stepRow } from './records';
import { review } from './review';
import { send } from './send';
import { settings } from './settings';
import { picker, trade } from './trade';
import { toWatching, unwatchedNote } from './watching';
import { card, deposit, hasReal, leavePractice, openAccount, outcome, startForReal, toPractice } from './ways';
import { welcome } from './welcome';

/** At most this many notices are shown at once; the rest is one tap away. */
const NOTICES = 2;
/** As long as nobody knows how a step has ended, AnomaPay is asked about it this often. */
const ASK_MS = 30_000;
/** So many of the coins on offer stand on this screen, with their prices. The rest is one tap away, too. */
const MOVERS = 3;
/** All of them, the ones that have moved most first. Kept while the app is open, so that they are there at once. */
let movers: Quoted[] = [];

const resultOf = (h: Holding) => (h.cost && h.value !== undefined ? (h.value / h.cost - 1) * 100 : undefined);

// ---------- coins ----------

/** `still`: only to be read, as others would get to see it. */
function holdingRow(h: Holding, still = false): string {
  const isCash = h.symbol === CASH_SYMBOL;
  const nameless = isNameless(h.symbol);
  const result = resultOf(h);
  const written = (text: string, width: number) => (still ? publicly(text) : mine(text, width));
  const amount = (n: number) => (isCash ? held.cash(n) : brief(n, state.lang));
  const number = (n: number) => written(amount(n), 2.6);
  const heard = (what: string, text: string) => `${what} ${discreet() ? t().paper.hidden : text}`;
  const c = coin(h.symbol, h.token);
  return coinRow(c, {
    // Of cash there is nothing to look up, and what can be done with it stands above.
    act: still || isCash ? undefined : 'coin', with: h.token.address,
    // The eye sees by its place which number is which. Whoever listens needs a word before each.
    said: isCash || nameless || !h.price || h.value === undefined ? undefined
      : [`${coinLabel(c)} $${price(h.price)}`, heard(t().coin.worth, held.dollars(h.value)), heard(t().coin.have, amount(h.amount)), result === undefined ? '' : `${t().home.since} ${percent(result)}`].filter(Boolean).join(', '),
    sub: isCash ? t().cash : nameless ? t().coin.unlisted : h.price ? `$${price(h.price)}` : t().coin.noPrice,
    // Without a price nobody knows what it is worth, but how much there is of it is known all the same.
    figure: h.value !== undefined ? written(held.dollars(h.value), 3.2) : nameless ? '' : number(h.amount),
    // Of cash there are as many dollars as there are of it, so the number stands there once.
    below: nameless ? '' : h.free < h.amount ? t().home.free(number(h.free)) : isCash || h.value === undefined ? '' : dotted(number(h.amount), result === undefined ? '' : change(result)),
  });
}

function offerRow(q: Quoted): string {
  const c = coin(q.symbol, q.token);
  return coinRow(c, { act: 'offer', with: q.symbol, sub: esc(c.shelf === 'stock' ? c.symbol : c.name), figure: `$${price(q.price!)}`, below: change(q.day!) });
}

/** What can be done with a coin from its sheet, as buttons. */
function waysFor(q: Quoted | Holding): string[] {
  const w = t().coin;
  // Of a coin that is on no list nobody can say how much to send.
  if (!isTraded(q)) return isNameless(q.symbol) ? [] : [pill('only', t().send)];
  return 'amount' in q ? [pill('left', w.sellIt, 'soft'), pill('right', w.more)] : [pill('right', t().buy)];
}

/** A coin with its price, and what the account has of it. */
function coinSheet(q: Quoted | Holding): void {
  const w = t().coin;
  const c = coin(q.symbol, q.token);
  const nameless = isNameless(q.symbol);
  const h = 'amount' in q ? q : undefined;
  const result = h && resultOf(h);
  const moves = q.example ? [w.example] : [[w.hour, q.hour], [w.day, q.day]].flatMap(([time, pct]) => (typeof pct === 'number' ? [`${time} ${change(pct)}`] : []));
  const facts = h && [
    nameless ? kv(w.contract, inFull(h.token.address)) : kv(w.have, mine(owned(h.amount, h.symbol), 6)),
    h.free < h.amount ? kv(w.free, mine(owned(h.free, h.symbol), 6)) : '',
    h.value === undefined ? '' : kv(w.worth, mine(held.dollars(h.value), 4)),
    h.cost ? kv(w.paid, mine(dollars(h.cost), 4)) : '',
    result === undefined ? '' : kv(w.result, dotted(mine(signed(h.value! - h.cost!), 3), change(result))),
  ];
  const ways = waysFor(q);
  const page = sheet(
    `<div class="coin title">${disc(c)}<span><b>${label(c)}</b><span class="sub">${nameless ? w.unlisted : c.shelf === 'stock' ? dotted(esc(c.symbol), t().trade.stocks) : esc(c.name)}</span></span></div>
     ${nameless ? '' : `<div class="big num"><span id="price">${q.price ? `$${price(q.price)}` : '<span class="none">—</span>'}</span>${moves.length ? `<small>${dotted(...moves)}</small>` : ''}</div>`}
     ${isTraded(q) ? '' : `<p class="sub">${!nameless ? w.untraded : isListNew() ? w.unlistedText : w.unlistedOld}</p>`}
     ${facts ? group(facts) : ''}
     ${q.chart ? group([`<button class="row" data-do="chart"><span><b>${w.chart}</b><small>${w.chartNote}</small></span>${icon('out', 18)}</button>`], facts ? 'more' : '') : ''}
     ${[c.shelf === 'stock' ? SHARED[state.lang].stock(c.shares) : '', h?.cost && state.me && (state.practice || botWatches()) ? w.watched(state.me.rules.stopLossPct, state.me.rules.takeProfitPct) : ''].filter(Boolean).map((x) => `<p class="said below">${sentences(x)}</p>`).join('')}
     ${ways.length ? `<div class="foot stick${ways.length > 1 ? ' two' : ''}">${ways.join('')}</div>` : ''}`,
    coinLabel(c),
  );
  const open = (screen: Screen) => {
    page.close();
    go(screen);
  };
  // On two lines it would be read as another price.
  const figure = page.has('price');
  if (figure) fit(figure);
  page.acts({ chart: () => openLink(q.chart!) });
  page.on('only', () => open(send(q.symbol)));
  page.on('left', () => open(trade('sell', q.symbol)));
  page.on('right', () => open(trade('buy', q.symbol)));
}

// ---------- what needs a word ----------

/** Money is being moved in, or nobody knows yet whether it was. As long as that lasts it still lies outside, and that is no news. */
function movingIn(): boolean {
  const j = job();
  return j?.what.kind === 'add' && (!j.end || (!j.end.ok && j.end.pending));
}
const toMoveIn = () => (state.practice || movingIn() ? 0n : arrived());
const cameIn = () => t().home.waiting(mine(fromUnits(toMoveIn(), 18, 2), 2));

/** A step on its way: what it does, how long it has been at it, and how far the light has gone round its coin. */
function onItsWay({ what: w }: Job): string {
  return `<button id="going" class="note" data-do="job">${disc(coin((w.kind === 'buy' ? w.got : givenOf(w)).symbol), 's filling')}<span><b>${dotted(doingOf(w), '<span id="clock" class="num"></span>')}</b><small class="num">${mine(dealOf(w), 9)}</small></span>${icon('chev', 18)}</button>`;
}

/** What needs a word right now, the most pressing first. `easy`: a stranger could easily tell who made the last trade. */
function noticesOf(error: unknown, easy: boolean): string[] {
  const w = t().home;
  const out: string[] = [];
  const j = job();
  if (j && !j.end) out.push(onItsWay(j));
  else if (j?.end && !j.end.ok) out.push(j.end.pending ? note('alert', t().pending.head, { sub: j.what.kind === 'send' ? t().pending.mayRepeat : t().pending.warn, kind: 'warn', act: 'job' }) : note('alert', failedOf(j.what, j.end.error), { sub: explain(j.end.error, state.lang), kind: isUnclear(j.end.error) ? 'warn' : 'bad', act: 'job' }));
  // Its server for payments may be silent while the records can still be read.
  const l = lastLook();
  const silent = l?.bal.silent;
  // Without a line nobody has answered. What stands here is still what was read last, and why it does not change is said at the top.
  const cut = lineIsGone();
  if ([error, silent].some((e) => e instanceof ApiError && e.regionBlocked)) out.push(note('alert', w.blocked, { sub: w.blockedSub, kind: 'warn', act: 'practise' }));
  else if (error && !(cut && l)) out.push(note('alert', w.noData, { sub: reassure(error, state.lang, 'look', !!state.practice), kind: 'bad', act: 'again' }));
  else if (silent && !cut) out.push(note('alert', w.trouble, { sub: w.troubleSub, kind: 'warn' }));
  if (l?.bal.invented?.length) out.push(note('alert', w.invented(l.bal.invented.map((x) => mine(leg(x.amount, x.symbol), 4)).join(', ')), { sub: w.inventedSub, kind: 'bad' }));
  if (!state.practice) {
    if (l?.chain.enabled === false) out.push(note('alert', w.paused, { sub: w.pausedSub, kind: 'warn' }));
    // An empty account says it in larger letters, see `firstStep`.
    if (toMoveIn() > 0n && !isEmpty(l, error)) out.push(note('down', cameIn(), { sub: w.waitingSub, act: 'deposit' }));
    // Nor is it said twice that the words come first.
    if (!wordsChecked() && !(isEmpty(l, error) && firstIs() === 'words')) out.push(note('pen', w.words, { sub: w.wordsSub[withBot ? 'bot' : 'phone'], act: 'words' }));
    if (unwatchedNote()) out.push(unwatchedNote());
    if (withBot && !state.me && !cut) out.push(note('bell', w.botSilent, { sub: w.botSilentSub }));
  }
  if (easy) {
    const { eye } = SHARED[state.lang];
    const says = eye.done.trade.easy.replace(/\.$/, '');
    out.push(note('alert', state.practice ? eye.supposed(says) : says, { sub: w.why, kind: 'warn', act: 'why' }));
  }
  // Whoever has seen what this is about may want it for real, and nothing else here leads there.
  if (state.practice && !state.wallet && hasReal() && l && lastTrade(l.seen.past)) out.push(note('plus', w.real, { sub: w.realSub, act: 'real' }));
  return out;
}

/** The last trade whose other side was looked at: its transaction, or in practice its time. Then there is nothing more to say of it here. */
const seenName = () => ofAccount('looked', state.practice ? 'practice' : state.wallet!.payAddress);
const markOf = (s: Step) => s.hash ?? String(s.at);
/** The last trade, until this person has looked at it with a stranger's eyes. */
const unseen = (l: Look): Step | undefined => {
  const s = lastTrade(l.seen.past);
  return s && memory.get(seenName()) !== markOf(s) ? s : undefined;
};
const noteSeen = (l: Look) => {
  const s = unseen(l);
  if (s) memory.set(seenName(), markOf(s));
};

// ---------- the parts of the screen ----------

/** Nothing in it, and nothing known to be on its way into it. While the answer is on its way, that is as this phone saw it last, so that nothing jumps when it is there. When none comes, nobody can say. */
function isEmpty(l: Look | undefined, error: unknown): boolean {
  if (l) return l.picture.holdings.length === 0 && !l.bal.settling && l.bal.synced;
  const was = error || state.practice ? undefined : state.wallet!.extent;
  return !!was && was.made === was.used && !was.open && !justIn();
}
/** The first money was moved in with this phone, and the account has not been read since. Until it is, "put some in" would be wrong. */
const justIn = (): boolean => !state.practice && !state.wallet!.extent?.made && movedIn(tailOf(state.wallet!.payAddress));

/** What somebody who practises may begin with, at one press. */
const TRY = { symbol: 'PEPE', spend: 10 };
/** Practice in which nothing has been traded yet. */
const untried = (l: Look): boolean => !!state.practice && !lastTrade(l.seen.past) && !job() && l.picture.total >= TRY.spend && tradableTokens(l.chain).some((x) => x.symbol === TRY.symbol);

const WAYS = ['buy', 'sell', 'deposit', 'send'] as const;
const SIGNS = { buy: 'plus', sell: 'minus', deposit: 'down', send: 'out' } as const;
const waysOn = () => `<div class="acts">${WAYS.map((way) => `<button class="act" data-do="${way}">${icon(SIGNS[way])}${way === 'deposit' ? t().add : t()[way]}</button>`).join('')}</div>`;

/** With nothing in the account there is one thing to do: move in what has arrived, get the 24 words onto paper, or put money in. No address is given out before there are words for the way back. */
const firstIs = (): 'move' | 'words' | 'money' => (toMoveIn() > 0n ? 'move' : wordsChecked() ? 'money' : 'words');
/** It stands where the four ways on would be. */
function firstStep(l?: Look): string {
  const w = t().home;
  const said = (head: string, sub: string, ways: string) => `<div class="empty"><h2>${head}</h2><p class="sub">${sentences(sub)}</p>${ways}</div>`;
  if (movingIn()) return '';
  // Whoever practises wants to see what this is about, and that is behind the first trade.
  if (l && untried(l)) return said(w.tryHead, w.trySub, pill('first', w.tryDo) + pill('else', w.tryElse, 'bare'));
  if (state.practice) return said(w.emptyNow, w.emptyPractice, pill('top', t().deposit.more));
  const first = firstIs();
  if (first === 'move') return said(cameIn(), w.waitingSub, pill('fill', t().deposit.move));
  // Whoever has traded here needs no practice, and no first coin.
  const again = l ? l.seen.past.length > 0 : !!state.wallet!.extent?.made;
  if (first === 'words') return again ? said(w.emptyNow, w.wordsBefore, pill('words', w.firstWordsDo)) : said(w.firstWords, w.firstWordsSub, pill('words', w.firstWordsDo) + pill('practise', w.tryFirst, 'bare'));
  if (again) return said(w.emptyNow, w.emptyNowSub, pill('fill', t().created.addMoney));
  return said(w.empty, w.emptySub, pill('fill', t().created.addMoney) + pill('practise', w.tryFirst, 'bare'));
}

/** How much a step on its way has tied up. Nobody can say while the balance fits neither the time before it nor the one after it. */
const tiedUp = ({ picture, bal }: Look) => (bal.settling && !bal.torn && picture.tied >= 0.01 ? picture.tied : 0);

/** Nothing found so far is not the same as nothing there. */
const unread = ({ picture, bal }: Look) => !picture.holdings.length && isUnsettled(bal);

/** Below the sum: what of it cannot be used right now, or what is missing in it, or else how the coins have done. */
function underTheSum(l: Look): string {
  const w = t().home;
  const { profit, unpriced } = l.picture;
  if (tiedUp(l)) return w.tied(mine(dollars(tiedUp(l)), 2.4));
  if (isUnsettled(l.bal)) return l.bal.settling ? w.settling : w.reading;
  if (unpriced) return w.unpriced;
  // It is what the coins have brought, not the whole sum above it. Of what is left after a sale that may be less than a cent.
  return profit && Math.abs(profit.money) >= 0.005 ? w.profit(mine(signed(profit.money), 2.4), percent(profit.pct)) : '';
}

/** Below that, each in a box of its own: when prices or the coins on offer change, a finger on its way to another row does not miss it. */
const BOXES = ['there', 'latest', 'more'] as const;
/** What goes into them: what is there, what happened last, and what else there is. */
function restOf(l: Look): string[] {
  const w = t().home;
  const { picture: { holdings }, seen } = l;
  const link = (act: string) => `<button class="link" data-do="${act}">${w.seeAll}${icon('chev', 16)}</button>`;
  const part = (head: string, right: string, rows: string[]) => (rows.length ? `<div class="head"><h2>${head}</h2>${right}</div>${group(rows)}` : '');
  const told = holdings.some((h) => resultOf(h) !== undefined && h.free >= h.amount);
  // Where there is only cash, the card above has said it all.
  const have = part(w.have, told ? `<span class="said">${w.since}</span>` : '', holdings.some((h) => h.symbol !== CASH_SYMBOL) ? holdings.map((h) => holdingRow(h)) : []);
  const past = seen.past.length;
  // Pretend money comes out of nowhere. That is no news before something was done with it.
  const latest = state.practice && !lastTrade(seen.past) ? '' : part(w.latest, link('records'), seen.past.slice(-3).map((s, i) => stepRow(s, past - Math.min(3, past) + i, dayOf(s.at) === t().today ? timeOf(s.at) : dayOf(s.at))).reverse());
  const offers = part(w.movers, link('offers'), movers.filter((q) => !holdings.some((h) => h.symbol === q.symbol)).slice(0, MOVERS).map(offerRow));
  return [have || offers, latest, have && offers];
}

/** When money last came in, as this phone saw it: so that how well one is hidden has its place before the account is read. */
const cameName = () => ofAccount('came', state.practice ? 'practice' : state.wallet!.payAddress);
function noteCame(l: Look): number | undefined {
  const at = cameInAt(l);
  if (l.bal.synced && String(at ?? '') !== (memory.get(cameName()) ?? '')) memory.set(cameName(), String(at ?? ''));
  return at;
}

const ghosts = () => `<div aria-hidden="true"><div class="head"><h2>${t().home.have}</h2></div>${group(Array(2).fill(`<div class="coin"><span class="disc wait"></span><span>${wait(6)}</span><span class="r">${wait(4)}</span></div>`))}</div>`;

export function home(): void {
  if (!state.practice && !state.wallet) return welcome();
  const w = t().home;
  const practice = !!state.practice;
  const page = show(`
    ${practice ? `<div class="ribbon"><span id="pretend"></span><button data-do="leave">${w.leave}</button></div>` : ''}
    <div class="homebar">${segments('eyes', w.view, [w.mine, w.others], card.turned ? 1 : 0, 'eyes')}<button data-do="settings" class="round" aria-label="${t().settings.head}">${icon('set')}</button></div>
    <h1 id="head" class="quiet">${card.turned ? w.others : w.balance}</h1>
    <div class="purse${card.turned ? ' turned' : ''}" id="purse"><div>
      <div class="front"><div class="over-sum"><span class="name" aria-hidden="true">${w.balance}</span><span id="cover"></span></div><p class="balance"><span id="total" class="num"></span></p><p id="line" class="num"></p></div>
      <div class="back" id="versus"></div></div></div>
    <p id="news" class="quiet" aria-live="polite" aria-atomic="true"></p>
    <div id="body"><div id="ways"></div><div id="notices" class="notices"></div><div id="hidden"></div>${BOXES.map((id) => `<div id="${id}"></div>`).join('')}<div id="eye"></div></div>`, 'home');
  const total = page.el('total');
  const body = page.el('body');
  /** Whether others are shown what an ordinary bot would have left them. */
  let red = false;
  /** That was changed by a press: then the other page is drawn out from behind. */
  let swapped = false;
  const wear = () => lookWith(!card.turned ? undefined : red ? 'open' : 'others');
  wear();

  let error: unknown;
  /** When AnomaPay was asked the last time how a step ended of which nobody knows. */
  let askedAt = 0;
  let allNotices = false;
  const found: Findings = {};
  /** How many others there were, as far as this phone knows without asking a public node about it, and whether that has been looked up. */
  let marks = lastCount(practice)?.marks;
  let counted = lastCount(practice) !== undefined;

  const { tell, hush } = announcer(page, total);

  const draw = () => {
    if (!page.live) return;
    const l = lastLook();
    if (card.turned && l) noteSeen(l);
    page.fill('cover', `<button class="round" data-do="cover" aria-label="${discreet() ? w.show : w.hide}">${icon(discreet() ? 'blind' : 'eye', 22)}</button>`);
    const was = total.textContent!;
    if (practice) page.fill('pretend', l?.picture.holdings.some((h) => h.example) ? w.pretendAt : w.pretend);
    // What is still on its way shimmers. A black line on the lime would look like a cover.
    page.fill('total', l && !unread(l) ? mine(held.dollars(l.picture.total), 3.4) : error ? '<span class="none">—</span>' : wait(3));
    // A long sum gets smaller instead of breaking into two lines.
    fit(total);
    roll(total, was);
    page.fill('line', l ? underTheSum(l) : !error && justIn() ? w.settling : '');
    page.fill('versus', versus(l, !l && !error, red, swapped));
    page.root.querySelectorAll<HTMLElement>('#versus .sum').forEach(fit);

    const easy = Boolean(l && unseen(l) && giveaway(l, marks));
    const notices = noticesOf(error, easy);
    const more = notices.length - NOTICES;
    // On the other side of the switch only what is about the picture itself.
    page.fill('ways', card.turned ? '' : isEmpty(l, error) || (l && untried(l)) ? firstStep(l) : waysOn());
    // For the first days after money came in. Whoever practises and has not traded yet is to do that first, and what is said of the last trade is enough for once.
    const fresh = !error && !easy && isFresh(l ? noteCame(l) : Number(memory.get(cameName())) || undefined) && !(l && (isEmpty(l, error) || untried(l)));
    page.fill('hidden', card.turned || !fresh ? '' : standingNow(counted ? l : undefined, marks ?? found.marks ?? undefined));
    page.fill('notices', card.turned && l ? '' : allNotices || more <= 0 ? notices.join('') : `${notices.slice(0, NOTICES).join('')}<button class="link" data-do="notices">${w.came(more)}</button>`);
    const rest = card.turned ? [] : l ? restOf(l) : error || isEmpty(l, error) ? [] : [ghosts()];
    BOXES.forEach((id, i) => page.fill(id, rest[i] ?? ''));
    page.fill('eye', !card.turned || !l ? '' : red ? openPanel(l, found, l.picture.holdings.map((h) => holdingRow(h, true))) : eyePanel(l, found));
    page.fill('head', card.turned ? w.others : w.balance);
    tell(!!l && !unread(l));
    tick();
  };
  /** The seconds of a step on its way are written by themselves: everything around them stays as it is. */
  const tick = () => {
    const j = job();
    const row = page.has('going');
    if (!j || !row) return;
    page.fill('clock', t().home.going(Math.round(ago(j.startedAt) / 1000)));
    row.style.setProperty('--full', lightOf(j));
  };

  const study = () => {
    const l = lastLook();
    if (card.turned && l) void countOthers(l, found, draw);
  };
  /** What is good to know and nobody waits for. */
  const beside = (l: Look) => {
    void marketOf(l.chain, tradableTokens(l.chain).map((x) => x.symbol)).then((market) => {
      movers = moversOf(l.chain, market);
      draw();
    });
    // From the first try it is one press to the last look, and there it has to be known already.
    if (unseen(l) || untried(l) || isFresh(cameInAt(l)))
      void countedFor(l.chain, practice).then((all) => {
        marks = all;
        // Meanwhile it may have become known who put some of it in. What a press opens is to know that, too.
        found.marks &&= all ?? found.marks;
        counted = true;
        draw();
      });
  };
  const refresh = async (maxAge: number): Promise<number> => {
    // It did not answer when the app was opened. Nothing here waits for it.
    if (withBot && !state.me) void askBot().then(draw, (e) => log(`bot: ${raw(e)}`));
    try {
      const l = await look(maxAge);
      error = undefined;
      hear(l.bal);
      // AnomaPay may have an answer by now that the account itself cannot give: that a step was turned down.
      if (!practice && isOpen() && ago(askedAt) > ASK_MS) {
        askedAt = now();
        void askAgain().then(draw, (e) => log(`outcome: ${raw(e)}`));
      }
      void lookForMoney(l).then(draw, (e) => log(`deposit address: ${raw(e)}`));
      if (page.live) beside(l);
    } catch (e) {
      log(`failed: ${raw(e)}`);
      error = e;
    }
    draw();
    study();
    const l = lastLook();
    return l && isUnsettled(l.bal) ? 5000 : 15_000;
  };

  /** What somebody can do who is not hidden well yet: be told when they are, or have others come where they do so at a press. Without `act` they have done it already. */
  const waits = (l: Look): { text: string; act?: () => unknown } | undefined => {
    const { b } = SHARED[state.lang];
    const sum = sumToJoin(l, found.marks ?? undefined);
    if (sum === undefined) return undefined;
    if (practice) return { text: b.joins(sum), act: () => othersJoin(sum, home) };
    if (!withBot || !botWatches()) return undefined;
    if (state.me?.waiting) return { text: t().eye.waits };
    return {
      text: b.waitCrowd,
      act: async () => {
        await askToBeTold();
        buzz('success');
        toast(willTell());
      },
    };
  };
  /** Draws the screen anew, and lets what stands in this box come in instead of being there at once. */
  const comeIn = (box: HTMLElement) => {
    // Now there may be less to show below. The page would jump up, and what has just been pressed away from under the finger.
    page.root.style.minHeight = window.scrollY > 0 ? `${window.innerHeight - page.root.getBoundingClientRect().top}px` : '';
    box.classList.remove('swap');
    draw();
    void box.offsetWidth;
    box.classList.add('swap');
  };
  const flip = (to: boolean) => {
    if (card.turned === to) return;
    card.turned = to;
    red = swapped = false;
    // What was told of the own side is not said on this one.
    hush();
    wear();
    buzz('tap');
    page.el('eyes').dataset.at = to ? '1' : '0';
    page.el('purse').classList.toggle('turned', to);
    page.root.querySelectorAll('#eyes button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === Number(to))));
    comeIn(body);
    study();
  };
  page.el('eyes').addEventListener('click', (e) => {
    const at = (e.target as HTMLElement).closest<HTMLElement>('button')?.dataset.at;
    if (!at) return;
    mayTurn();
    flip(at === '1');
  });
  // The card itself turns over, too. Whoever is marking a number on it does not mean that, nor does a press that was
  // meant for something on the card and finds it still turning.
  page.el('purse').addEventListener('click', (e) => {
    if (!(e.target as HTMLElement).closest('button') && !getSelection()?.toString() && mayTurn()) flip(!card.turned);
  });
  page.acts({
    settings: () => go(settings),
    cover: () => {
      buzz('tap');
      // Nor may it still be read out.
      hush();
      cover(draw);
    },
    buy: () => go(trade('buy')),
    else: () => go(trade('buy')),
    first: () => {
      const cash = cashToken(lastLook()!.chain);
      go(review({ side: 'buy', symbol: TRY.symbol, wanted: toUnits(String(TRY.spend), cash.decimals), shown: TRY.spend, practice: true }));
    },
    sell: () => go(trade('sell')),
    deposit: () => go(deposit),
    fill: () => go(deposit),
    send: () => go(send()),
    words: () => go(words(isEmpty(lastLook(), error))),
    real: () => {
      startForReal();
      go(openAccount);
    },
    watch: toWatching,
    records: () => go(records),
    record: (at) => recordSheet(lastLook()!.seen.past, Number(at)),
    coin: (address) => {
      const h = lastLook()?.picture.holdings.find((x) => x.token.address === address);
      if (h) coinSheet(h);
    },
    offer: (symbol) => {
      const q = [...(lastLook()?.picture.holdings ?? []), ...movers].find((x) => x.symbol === symbol);
      if (q) coinSheet(q);
    },
    offers: () => {
      const l = lastLook();
      if (l) picker(l, 'buy', '', (symbol) => go(trade('buy', symbol)));
    },
    notices: () => {
      allNotices = true;
      draw();
    },
    job: () => go(outcome),
    again: () => refresh(0),
    practise: () => toPractice(page),
    why: async () => {
      const l = lastLook()!;
      found.marks ??= marks;
      if (found.marks === undefined) await countOthers(l, found, draw);
      noteSeen(l);
      answerSheet(l, found);
      draw();
    },
    lookup: () => lookUpLastTrade(lastLook()!, found, draw),
    traces: () => {
      found.all = true;
      draw();
    },
    answer: () => answerSheet(lastLook()!, found),
    stand: async () => {
      const l = lastLook()!;
      // Nobody has counted the others for this person yet. Now they ask for it.
      found.marks ??= marks;
      if (!found.marks) await countOthers(l, found, draw);
      explainNow(l, found, waits(l));
    },
    ordinary: (to) => {
      if (!mayTurn()) return;
      red = to === '1';
      swapped = true;
      // Once it lies there it is not drawn out again by whatever is news here.
      setTimeout(() => (swapped = false), 700);
      buzz('tap');
      wear();
      // White cards on a ground that is still black would flash.
      comeIn(page.el('eye'));
      sayFront(page.el('page'));
      // Whoever goes by keyboard goes on at the line that looks out now.
      page.root.querySelector<HTMLElement>('#versus .apart:not(:disabled)')?.focus({ preventScroll: true });
    },
    report: () => openLink(REPORT),
    top: async () => {
      await topUp();
      await refresh(0);
    },
    leave: leavePractice,
  });

  draw();
  let ended = job()?.end;
  watch(page, () => {
    const j = job();
    if (j?.end === ended) return tick();
    ended = j?.end;
    if (j?.end?.ok) {
      toast(`${icon('check', 18, true)} ${t().receipt.toast(saidOf(j.what))}`);
      clearJob();
      void refresh(0);
    }
    draw();
  });
  repeat(page, () => refresh(3000));
}
