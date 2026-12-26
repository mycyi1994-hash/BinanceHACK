// Home: what you have, and behind one switch what everybody else gets to see of it.
import { ApiError } from '../../../src/core/anomapay';
import { coinLabel } from '../../../src/core/coins';
import { CASH_SYMBOL, cashToken, fromUnits, isNameless, toUnits, tradableTokens } from '../../../src/core/config';
import type { Mark } from '../../../src/core/crowd';
import { dollars, held, percent, price, tailOf } from '../../../src/core/format';
import { REPORT } from '../../../src/core/places';
import { SHARED } from '../../../src/core/shared-words';
import { type Step, lastTrade } from '../../../src/core/trail';
import { ago, now } from '../clock';
import { dealOf, failedOf, givenOf, isUnclear, saidOf, titleOf } from '../closing';
import { cover, discreet, mine, publicly } from '../discreet';
import { type Holding, type Quoted, isTraded, moversOf } from '../holdings';
import { type Job, askAgain, clearJob, hear, isOpen, job, watch } from '../job';
import { log } from '../log';
import { aloud, mayTurn, sayFront } from '../marks';
import { memory } from '../memory';
import { type Page, type Screen, go, repeat, restart, sheet, show, toast } from '../nav';
import { isUnsure } from '../purse';
import { type Look, arrived, askBot, askToBeTold, botWatches, countedFor, lastLook, look, lookForMoney, marketOf, startPractising, stopPractising, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz, lookWith, openLink, withBot } from '../telegram';
import { explain, raw, reassure } from '../trouble';
import { change, coin, coinRow, dayOf, disc, dotted, esc, fit, group, icon, kv, label, note, owned, pill, segments, sentences, signed, wait, whenOf } from '../ui';
import { topUp, weekLater } from './answers';
import { words } from './backup';
import { deposit } from './deposit';
import { type Findings, answerSheet, cameInAt, countOthers, eyePanel, giveaway, helperSheet, isFresh, lookUpLastTrade, openPanel, standing, versus } from './eye';
import { lightOf, outcome } from './progress';
import { recordSheet, records, stepRow } from './records';
import { review } from './review';
import { send } from './send';
import { settings } from './settings';
import { picker, trade } from './trade';
import { toWatching, unwatchedNote } from './watching';
import { welcome } from './welcome';

/** Which side of the card is shown: what you see, or what others see. Kept while the app is open. */
let others = false;
/** With which side the next look at the home screen starts. */
export const startWith = (side: 'mine' | 'others') => void (others = side === 'others');

/** At most this many notices are shown at once; the rest is one tap away. */
const NOTICES = 2;
/** As long as nobody knows how a step has ended, AnomaPay is asked about it this often. */
const ASK_MS = 30_000;
/** So many of the coins on offer stand on this screen, with their prices. The rest is one tap away, too. */
const MOVERS = 3;
/** The ones that have moved most. Kept while the app is open, so that they are there at once. */
let movers: Quoted[] = [];

const resultOf = (h: Holding) => (h.cost && h.value !== undefined ? (h.value / h.cost - 1) * 100 : undefined);

// ---------- coins ----------

/** `still`: only to be read, as others would get to see it. */
function holdingRow(h: Holding, still = false): string {
  const isCash = h.symbol === CASH_SYMBOL;
  const nameless = isNameless(h.symbol);
  const result = resultOf(h);
  const written = (text: string, width: number) => (still ? publicly(text) : mine(text, width));
  const number = (n: number) => written(isCash ? held.cash(n) : held.amount(n), 2.6);
  const heard = (what: string, text: string) => `${what} ${discreet() ? t().paper.hidden : text}`;
  const c = coin(h.symbol, h.token);
  return coinRow(c, {
    act: still ? undefined : 'coin', with: h.token.address,
    // The eye sees by its place which number is which. Whoever listens needs a word before each.
    said: isCash || nameless || !h.price || h.value === undefined ? undefined
      : [`${coinLabel(c)} $${price(h.price)}`, heard(t().coin.worth, held.dollars(h.value)), heard(t().coin.have, held.amount(h.amount)), result === undefined ? '' : `${t().home.since} ${percent(result)}`].filter(Boolean).join(', '),
    sub: isCash ? t().cash : nameless ? t().coin.unlisted : h.price ? `$${price(h.price)}` : t().coin.noPrice,
    figure: h.value === undefined ? '—' : written(held.dollars(h.value), 3.2),
    // Of cash there are as many dollars as there are of it, so the number stands there once.
    below: nameless ? '' : h.free < h.amount ? t().home.free(number(h.free)) : isCash ? '' : dotted(number(h.amount), result === undefined ? '' : change(result)),
  });
}

function offerRow(q: Quoted): string {
  const c = coin(q.symbol, q.token);
  return coinRow(c, { act: 'offer', with: q.symbol, sub: esc(c.shelf === 'stock' ? c.symbol : c.name), figure: `$${price(q.price!)}`, below: change(q.day!) });
}

/** What can be done with a coin from its sheet, as buttons. */
function waysFor(q: Quoted | Holding): string[] {
  const w = t().coin;
  if (q.symbol === CASH_SYMBOL) return [pill('left', t().send, 'soft'), pill('right', w.buyOne)];
  // Of a coin that is on no list nobody can say how much to send.
  if (!isTraded(q)) return isNameless(q.symbol) ? [] : [pill('only', t().send)];
  return 'amount' in q ? [pill('left', w.sellIt, 'soft'), pill('right', w.more)] : [pill('right', t().buy)];
}

/** A coin with its price, and what the account has of it. */
function coinSheet(q: Quoted | Holding): void {
  const w = t().coin;
  const c = coin(q.symbol, q.token);
  const isCash = q.symbol === CASH_SYMBOL;
  const nameless = isNameless(q.symbol);
  const h = 'amount' in q ? q : undefined;
  const result = h && resultOf(h);
  const moves = [[w.hour, q.hour], [w.day, q.day]].flatMap(([time, pct]) => (typeof pct === 'number' ? [`${time} ${change(pct)}`] : []));
  const facts = h && [
    nameless ? kv(w.contract, `<span class="long">${esc(h.token.address)}</span>`) : kv(w.have, mine(owned(h.amount, h.symbol), 6)),
    h.free < h.amount ? kv(w.free, mine(owned(h.free, h.symbol), 6)) : '',
    isCash || h.value === undefined ? '' : kv(w.worth, mine(held.dollars(h.value), 4)),
    h.cost ? kv(w.paid, mine(dollars(h.cost), 4)) : '',
    result === undefined ? '' : kv(w.result, dotted(mine(signed(h.value! - h.cost!), 3), change(result))),
  ];
  const ways = waysFor(q);
  const page = sheet(
    `<div class="coin title">${disc(c)}<span><b>${label(c)}</b><span class="sub">${isCash ? t().cash : nameless ? w.unlisted : c.shelf === 'stock' ? dotted(esc(c.symbol), t().trade.stocks) : esc(c.name)}</span></span></div>
     ${isCash || nameless ? '' : `<div class="big num"><span id="price">${q.price ? `$${price(q.price)}` : '—'}</span>${moves.length ? `<small>${dotted(...moves)}</small>` : ''}</div>`}
     ${isCash || isTraded(q) ? '' : `<p class="sub">${nameless ? w.unlistedText : w.untraded}</p>`}
     ${facts ? group(facts) : ''}
     ${q.chart ? group([`<button class="row" data-do="chart"><span><b>${w.chart}</b><small>${w.chartNote}</small></span>${icon('out', 18)}</button>`], facts ? 'more' : '') : ''}
     ${[c.shelf === 'stock' ? w.stock : '', h?.cost && state.me && (state.practice || botWatches()) ? w.watched(state.me.rules.stopLossPct, state.me.rules.takeProfitPct) : ''].filter(Boolean).map((x) => `<p class="said below">${sentences(x)}</p>`).join('')}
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
  page.on('left', () => open(isCash ? send() : trade('sell', q.symbol)));
  page.on('right', () => open(isCash ? trade('buy') : trade('buy', q.symbol)));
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
  return `<button id="going" class="note" data-do="job">${disc(coin((w.kind === 'buy' ? w.got : givenOf(w)).symbol), 's filling')}<span><b>${dotted(titleOf(w), '<span id="clock" class="num"></span>')}</b><small class="num">${mine(dealOf(w), 9)}</small></span>${icon('chev', 18)}</button>`;
}

/** What needs a word right now, the most pressing first. `easy`: a stranger could easily tell who made the last trade. */
function noticesOf(error: unknown, easy: boolean): string[] {
  const w = t().home;
  const out: string[] = [];
  const j = job();
  if (j && !j.end) out.push(onItsWay(j));
  else if (j?.end && !j.end.ok) out.push(j.end.pending ? note('alert', t().pending.head, { sub: t().pending.warn, kind: 'warn', act: 'job' }) : note('alert', failedOf(j.what, j.end.error), { sub: explain(j.end.error, state.lang), kind: isUnclear(j.end.error) ? 'warn' : 'bad', act: 'job' }));
  // Its server for payments may be silent while the records can still be read.
  const l = lastLook();
  const silent = l?.bal.silent;
  if ([error, silent].some((e) => e instanceof ApiError && e.regionBlocked)) out.push(note('alert', w.blocked, { sub: w.blockedSub, kind: 'warn', act: 'practise' }));
  else if (error) out.push(note('alert', w.noData, { sub: reassure(error, state.lang, 'look', !!state.practice), kind: 'bad', act: 'again' }));
  else if (silent) out.push(note('alert', w.trouble, { sub: w.troubleSub, kind: 'warn' }));
  if (!state.practice) {
    if (l?.chain.enabled === false) out.push(note('alert', w.paused, { sub: w.pausedSub, kind: 'warn' }));
    // An empty account says it in larger letters, see `firstStep`.
    if (toMoveIn() > 0n && !isEmpty(l, error)) out.push(note('down', cameIn(), { sub: w.waitingSub, act: 'deposit' }));
    if (!wordsChecked()) out.push(note('pen', w.words, { sub: w.wordsSub[withBot ? 'bot' : 'phone'], act: 'words' }));
    if (unwatchedNote()) out.push(unwatchedNote());
    if (withBot && !state.me) out.push(note('bell', w.botSilent, { sub: w.botSilentSub }));
  }
  if (easy) {
    const { eye } = SHARED[state.lang];
    const says = eye.verdict.trade.easy.replace(/\.$/, '');
    out.push(note('alert', state.practice ? eye.supposed(says) : says, { sub: w.why, kind: 'warn', act: 'why' }));
  }
  return out;
}

/** The last trade whose other side was looked at: its transaction, or in practice its time. Then there is nothing more to say of it here. */
const seenName = () => `looked-v1-${state.practice ? 'practice' : tailOf(state.wallet!.payAddress)}`;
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
  return !!was && was.made === was.used;
}

/** What somebody who practises may begin with, at one press. */
const TRY = { symbol: 'PEPE', spend: 10 };
/** Practice in which nothing has been traded yet. */
const untried = (l: Look): boolean => !!state.practice && !lastTrade(l.seen.past) && !job() && l.picture.total >= TRY.spend && tradableTokens(l.chain).some((x) => x.symbol === TRY.symbol);

const WAYS = ['buy', 'sell', 'deposit', 'send'] as const;
const SIGNS = { buy: 'plus', sell: 'minus', deposit: 'down', send: 'out' } as const;
const waysOn = () => `<div class="acts">${WAYS.map((way) => `<button class="act" data-do="${way}">${icon(SIGNS[way])}${way === 'deposit' ? t().add : t()[way]}</button>`).join('')}</div>`;

/** With nothing in the account there is one thing to do, and it stands where the four ways on would be. */
function firstStep(l?: Look): string {
  const w = t().home;
  const card = (head: string, sub: string, ways: string) => `<div class="empty"><h2>${head}</h2><p class="sub">${sentences(sub)}</p>${ways}</div>`;
  if (movingIn()) return '';
  // Whoever practises wants to see what this is about, and that is behind the first trade.
  if (l && untried(l)) return card(w.tryHead, w.trySub, pill('first', w.tryDo) + pill('else', w.tryElse, 'bare'));
  if (state.practice) return card(w.emptyNow, w.emptyPractice, pill('top', t().deposit.more));
  if (toMoveIn() > 0n) return card(cameIn(), w.waitingSub, pill('fill', t().deposit.move));
  if (l ? l.seen.past.length : state.wallet!.extent?.made) return card(w.emptyNow, w.emptyNowSub, pill('fill', t().created.addMoney));
  return card(w.empty, w.emptySub, pill('fill', t().created.addMoney) + pill('practise', w.tryFirst, 'bare'));
}

/** How much a step on its way has tied up. Nobody can say while the balance fits neither the time before it nor the one after it. */
const tiedUp = ({ picture, bal }: Look) => (bal.settling && !bal.torn && picture.tied >= 0.01 ? picture.tied : 0);

/** Nothing found so far is not the same as nothing there. */
const unread = ({ picture, bal }: Look) => !picture.holdings.length && isUnsure(bal);

/** Below the sum: what of it cannot be used right now, or what is missing in it, or else how the coins have done. */
function underTheSum(l: Look): string {
  const w = t().home;
  const { profit } = l.picture;
  if (tiedUp(l)) return w.tied(mine(dollars(tiedUp(l)), 2.4));
  if (isUnsure(l.bal)) return l.bal.settling ? w.settling : w.reading;
  return profit ? w.profit(mine(signed(profit.money), 2.4), percent(profit.pct)) : '';
}

/** Below that, each in a box of its own: when prices or the coins on offer change, a finger on its way to another row does not miss it. */
const BOXES = ['lines', 'there', 'latest', 'more'] as const;
/** What goes into them: what is there, what happened last, and what else there is. */
function restOf(l: Look): string[] {
  const w = t().home;
  const { picture, seen } = l;
  const link = (act: string) => `<button class="link" data-do="${act}">${w.seeAll}${icon('chev', 16)}</button>`;
  const part = (head: string, right: string, rows: string[]) => (rows.length ? `<div class="head"><h2>${head}</h2>${right}</div>${group(rows)}` : '');
  const told = picture.holdings.some((h) => resultOf(h) !== undefined && h.free >= h.amount);
  const have = part(w.have, told ? `<span class="said">${w.since}</span>` : '', picture.holdings.map((h) => holdingRow(h)));
  const past = seen.past.length;
  const latest = part(w.latest, link('records'), seen.past.slice(-3).map((s, i) => stepRow(s, past - Math.min(3, past) + i, dayOf(s.at) === t().today ? whenOf(s.at) : dayOf(s.at))).reverse());
  const offers = part(w.movers, link('offers'), movers.map(offerRow));
  return [picture.unpriced ? `<p class="said below">${w.unpriced}</p>` : '', have || offers, latest, have && offers];
}

/** When money last came in, as this phone saw it: so that how well one is hidden has its place before the account is read. */
const cameName = () => `came-v1-${state.practice ? 'practice' : tailOf(state.wallet!.payAddress)}`;
function noteCame(l: Look): number | undefined {
  const at = cameInAt(l);
  if (l.bal.synced && String(at ?? '') !== (memory.get(cameName()) ?? '')) memory.set(cameName(), String(at ?? ''));
  return at;
}

const ghosts = () => `<div aria-hidden="true"><div class="head"><h2>${t().home.have}</h2></div>${group(Array(2).fill(`<div class="coin"><span class="disc flat"></span><span>${wait(6)}</span><span class="r">${wait(4)}</span></div>`))}</div>`;

/** So long the title of the screen is being said. What is said in the same moment would be cut off by it. */
const TITLE_MS = 1000;

export function home(): void {
  if (!state.practice && !state.wallet) return welcome();
  const w = t().home;
  const practice = !!state.practice;
  const page = show(`
    ${practice ? `<div class="ribbon"><span>${w.pretend}</span><button data-do="leave">${w.leave}</button></div>` : ''}
    <div class="homebar">${segments('eyes', w.view, [w.mine, w.others], others ? 1 : 0, 'eyes')}<button data-do="settings" class="round" aria-label="${t().settings.head}">${icon('set')}</button></div>
    <h1 id="head" class="quiet">${others ? w.others : w.balance}</h1>
    <div class="purse${others ? ' turned' : ''}" id="purse"><div>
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
  const wear = () => lookWith(!others ? undefined : red ? 'open' : 'others');
  wear();

  let error: unknown;
  /** When AnomaPay was asked the last time how a step ended of which nobody knows. */
  let askedAt = 0;
  let allNotices = false;
  const found: Findings = {};
  /** How many others there were, as far as this phone knows without asking a public node about it, and whether that has been looked up. */
  let marks: Mark[] | undefined;
  let counted = false;

  /** What comes up here by itself is said, too, to those who listen instead of look: the sum when it is there, and the head of every new notice. */
  let known: string[] | undefined;
  let unsaid: string[] = [];
  let quiet: ReturnType<typeof setTimeout> | undefined;
  const openedAt = performance.now();
  /** A head as it is told: without what lies under the glass, also while the glass is still on its way over it. */
  const headOf = (x: Element): string => {
    const told = x.cloneNode(true) as Element;
    if (discreet()) told.querySelectorAll('.slide > span').forEach((amount) => amount.remove());
    return told.textContent!.replace(/\s+/g, ' ').replace(/ ·.*/, '').trim();
  };
  let veiled = discreet();
  const tell = (l?: Look) => {
    if (others) return;
    const all = [...(l && !unread(l) ? [w.balance] : []), ...[...page.root.querySelectorAll('#ways h2, #notices b')].map(headOf)];
    // That the amounts are covered now, or no longer, is no news: whoever listens has just pressed that.
    const news = known && veiled === discreet() && all.filter((x) => !known!.includes(x));
    [known, veiled] = [all, discreet()];
    if (!news || !news.length) return;
    unsaid.push(...news);
    clearTimeout(quiet);
    quiet = setTimeout(() => {
      if (others) return;
      // While the glass slides over the sum, the sum still stands below it.
      page.fill('news', unsaid.map((x) => (x === w.balance ? `${x}: ${discreet() ? t().paper.hidden : total.textContent}` : esc(x))).join('. '));
      unsaid = [];
      // Heard by then. An amount that is covered later must not stand here any longer.
      quiet = setTimeout(() => page.fill('news', ''), 5000);
    }, Math.max(0, openedAt + TITLE_MS - performance.now()));
  };
  /** Nothing of what was to be said, or stands there to be read, is said any more. */
  const hush = () => {
    clearTimeout(quiet);
    unsaid = [];
    page.fill('news', '');
    aloud('');
  };

  const draw = () => {
    if (!page.live) return;
    const l = lastLook();
    if (others && l) noteSeen(l);
    page.fill('cover', `<button class="round" data-do="cover" aria-label="${discreet() ? w.show : w.hide}">${icon(discreet() ? 'blind' : 'eye', 22)}</button>`);
    // What is still on its way shimmers. A black line on the lime would look like a cover.
    page.fill('total', l && !unread(l) ? mine(held.dollars(l.picture.total), 3.4) : error ? '—' : wait(3));
    // A long sum gets smaller instead of breaking into two lines.
    fit(total);
    page.fill('line', l ? underTheSum(l) : '');
    page.fill('versus', versus(l, !l && !error, red, swapped));
    page.root.querySelectorAll<HTMLElement>('#versus .sum').forEach(fit);

    const easy = Boolean(l && unseen(l) && giveaway(l, marks));
    const notices = noticesOf(error, easy);
    const more = notices.length - NOTICES;
    // On the other side of the switch only what is about the picture itself.
    page.fill('ways', others ? '' : isEmpty(l, error) || (l && untried(l)) ? firstStep(l) : waysOn());
    // For the first days after money came in. Whoever practises and has not traded yet is to do that first, and what is said of the last trade is enough for once.
    const fresh = !error && !easy && isFresh(l ? noteCame(l) : Number(memory.get(cameName())) || undefined) && !(l && (isEmpty(l, error) || untried(l)));
    page.fill('hidden', others || !fresh ? '' : standing(counted ? l : undefined, marks ?? found.marks ?? undefined));
    page.fill('notices', others && l ? '' : allNotices || more <= 0 ? notices.join('') : `${notices.slice(0, NOTICES).join('')}<button class="link" data-do="notices">${w.came(more)}</button>`);
    const rest = others ? [] : l ? restOf(l) : error || isEmpty(l, error) ? [] : ['', ghosts()];
    BOXES.forEach((id, i) => page.fill(id, rest[i] ?? ''));
    page.fill('eye', !others || !l ? '' : red ? openPanel(l, found, l.picture.holdings.map((h) => holdingRow(h, true))) : eyePanel(l, found));
    page.fill('head', others ? w.others : w.balance);
    tell(l);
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
    if (others && l) void countOthers(l, found, draw);
  };
  /** What is good to know and nobody waits for. */
  const beside = (l: Look) => {
    void marketOf(l.chain, tradableTokens(l.chain).map((x) => x.symbol)).then((market) => {
      movers = moversOf(l.chain, market, MOVERS);
      draw();
    });
    // From the first try it is one press to the last look, and there it has to be known already.
    if (unseen(l) || untried(l) || isFresh(cameInAt(l)))
      void countedFor(l.chain, practice).then((all) => {
        marks = all;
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
    return l && isUnsure(l.bal) ? 5000 : 15_000;
  };

  /** What somebody can do who is not hidden well yet: be told when they are, or let the time go by where that costs nothing. */
  const waits = (): { text: string; act: () => unknown } | undefined => {
    const { b } = SHARED[state.lang];
    if (practice) return { text: b.week, act: () => weekLater(home) };
    if (!withBot || !botWatches() || state.me?.waiting) return undefined;
    return {
      text: b.waitCrowd,
      act: async () => {
        await askToBeTold();
        buzz('success');
        toast(t().review.willTell);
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
    if (others === to) return;
    others = to;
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
    if (!(e.target as HTMLElement).closest('button') && !getSelection()?.toString() && mayTurn()) flip(!others);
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
    words: () => go(words()),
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
    why: () => flip(true),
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
      answerSheet(l, found, { better: waits() });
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
    helper: helperSheet,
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

/** Into practice, unless the person has gone somewhere else while the bot was answering. */
export async function toPractice(from: Page): Promise<void> {
  if (!(await startPractising(() => from.live))) return;
  others = false;
  restart(home, undefined, 'forward');
}
export function leavePractice(): void {
  stopPractising();
  others = false;
  restart(home);
}
