// Home: what you have, and behind one switch what everybody else gets to see of it.
import { ApiError } from '../../../src/core/anomapay';
import { coinLabel } from '../../../src/core/coins';
import { CASH_SYMBOL, fromUnits } from '../../../src/core/config';
import { dollars, held, percent, price } from '../../../src/core/format';
import { saidOf, titleOf } from '../closing';
import type { Holding } from '../holdings';
import { clearJob, hear, job, watch } from '../job';
import { log } from '../log';
import { type Page, type Screen, go, repeat, restart, sheet, show, toast } from '../nav';
import { type Look, arrived, askBot, balancesChanged, lastLook, look, lookForMoney, notWatched, otherWatched, startPractising, stopPractising, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz, inTelegram } from '../telegram';
import { explain, raw } from '../trouble';
import { coin, disc, esc, icon, kv, label, note, owned, pill, segments, wait } from '../ui';
import { words } from './backup';
import { deposit } from './deposit';
import { type Findings, eyePanel, investigate, lookUpLastTrade } from './eye';
import { outcome } from './progress';
import { recordSheet, records, stepRow } from './records';
import { send } from './send';
import { settings } from './settings';
import { trade } from './trade';
import { askToWatch, chooseAccount } from './watching';
import { welcome } from './welcome';

/** Which side of the switch is shown. Kept while the app is open. */
let others = false;
let ordinary = false;
/** The next look at the home screen starts with what others see. */
export const startWithOthers = () => void (others = true);

/** At most this many notices are shown at once; the rest is one tap away. */
const NOTICES = 2;

const change = (pct: number) => `<span class="${pct < 0 ? 'down' : 'up'}">${percent(pct)}</span>`;
const signed = (n: number) => `${n > 0 ? '+' : ''}${dollars(n)}`;
const resultOf = (h: Holding) => (h.cost && h.value !== undefined ? (h.value / h.cost - 1) * 100 : undefined);

function holdingRow(h: Holding): string {
  const c = coin(h.symbol, h.token);
  const isCash = h.symbol === CASH_SYMBOL;
  const result = resultOf(h);
  return `<button class="coin" data-do="coin" data-with="${h.token.address}">${disc(c)}
    <span><b>${label(c)}</b><span class="sub num">${isCash ? t().cash : h.price ? `$${price(h.price)}` : t().coin.noPrice}</span></span>
    <span class="r num"><b>${h.value === undefined ? '—' : held.dollars(h.value)}</b><span class="sub">${isCash ? held.cash(h.amount) : held.amount(h.amount)}${result === undefined ? '' : ` · ${change(result)}`}</span></span></button>`;
}

function coinSheet(h: Holding): void {
  const w = t().coin;
  const c = coin(h.symbol, h.token);
  const isCash = h.symbol === CASH_SYMBOL;
  const result = resultOf(h);
  const page = sheet(
    `<div class="coin title">${disc(c)}<span><b>${label(c)}</b><span class="sub">${isCash ? t().cash : c.shelf === 'stock' ? `${esc(c.symbol)} · ${t().trade.stocks}` : esc(c.name)}</span></span></div>
     ${isCash ? '' : `<div class="big num">${h.price ? `$${price(h.price)}` : '—'}</div>`}
     <div class="rows">
       ${isCash || h.day === undefined ? '' : kv(w.day, change(h.day))}
       ${kv(w.have, owned(h.amount, h.symbol))}
       ${h.value === undefined ? '' : kv(w.worth, held.dollars(h.value))}
       ${h.cost ? kv(w.paid, dollars(h.cost)) : ''}
       ${result === undefined ? '' : kv(w.result, `${signed(h.value! - h.cost!)} · ${change(result)}`)}
     </div>
     <div class="foot two">${isCash ? pill('left', t().send, 'soft') + pill('right', t().buy) : pill('left', w.sellIt, 'soft') + pill('right', w.more)}</div>`,
    coinLabel(c),
  );
  const open = (screen: Screen) => {
    page.close();
    go(screen);
  };
  page.on('left', () => open(isCash ? send() : trade('sell', h.symbol)));
  page.on('right', () => open(isCash ? trade('buy') : trade('buy', h.symbol)));
}

/** What needs a word right now, the most pressing first. */
function noticesOf(error: unknown): string[] {
  const w = t().home;
  const out: string[] = [];
  const j = job();
  if (j && !j.end) out.push(note('wait', `${titleOf(j.what)} · <span id="clock"></span>`, { kind: 'warn', act: 'job' }));
  else if (j?.end && !j.end.ok) out.push(j.end.pending ? note('alert', t().pending.head, { sub: t().pending.warn, kind: 'warn', act: 'job' }) : note('alert', t().failed.head, { sub: explain(j.end.error, state.lang), kind: 'bad', act: 'job' }));
  if (error instanceof ApiError && error.regionBlocked) out.push(note('alert', w.blocked, { sub: w.blockedSub, kind: 'warn', act: 'practise' }));
  else if (error) out.push(note('alert', w.noData, { sub: explain(error, state.lang), kind: 'bad', act: 'again' }));
  if (state.practice) return out;
  if (arrived() > 0n) out.push(note('down', w.waiting(fromUnits(arrived(), 18, 2)), { sub: w.waitingSub, kind: 'warn', act: 'deposit' }));
  if (!wordsChecked()) out.push(note('pen', w.words, { sub: w.wordsSub, act: 'words' }));
  if (notWatched()) out.push(note('eye', otherWatched() ? t().known.botHead : w.unlinked, { sub: w.unlinkedSub, act: 'watch' }));
  if (inTelegram && !state.me) out.push(note('bell', w.botSilent, { sub: w.botSilentSub }));
  return out;
}

/** What is there, and what happened last. */
function restOf({ picture, bal }: Look): string {
  const w = t().home;
  const lines = [bal.settling ? w.settling : bal.synced ? '' : w.syncing, picture.unpriced ? w.unpriced : ''].filter(Boolean);
  const past = bal.past.length;
  const has = picture.holdings.length > 0;
  // As long as something is still on its way, "nothing in here yet" would be wrong.
  const empty = has || bal.settling || !bal.synced ? '' : `<div class="empty"><h2>${w.empty}</h2><p class="sub">${w.emptySub}</p></div>`;
  return `${lines.map((x) => `<p class="said">${x}</p>`).join('')}
    ${has ? `<div class="head"><h2>${w.have}</h2></div>${picture.holdings.map(holdingRow).join('')}` : empty}
    ${past ? `<div class="head"><h2>${w.latest}</h2><button class="link" data-do="records">${w.seeAll}</button></div>${bal.past.slice(-3).map((s, i) => stepRow(s, past - Math.min(3, past) + i)).reverse().join('')}` : ''}`;
}

const ghosts = () => `<div class="ghosts" aria-hidden="true">${`<div class="coin"><span class="disc"></span><span>${wait(6)}</span><span class="r">${wait(4)}</span></div>`.repeat(2)}</div>`;

export function home(): void {
  if (!state.practice && !state.wallet) return welcome();
  const w = t().home;
  const practice = !!state.practice;
  const page = show(`
    ${practice ? `<div class="ribbon"><span>${w.pretend}</span><button data-do="top">${w.more}</button><button data-do="leave">${w.leave}</button></div>` : ''}
    <div class="homebar">${segments('eyes', [w.mine, w.others], others ? 1 : 0, 'eyes')}<button data-do="settings" class="round" aria-label="${t().settings.head}">${icon('dots')}</button></div>
    <h1 class="balance"><span id="total" class="mine secret"></span></h1>
    <p id="line" class="sub"></p>
    <div id="body">
      <div class="acts" id="acts">
        <button class="act" data-do="buy"><span>${icon('plus')}</span>${t().buy}</button>
        <button class="act" data-do="sell"><span>${icon('minus')}</span>${t().sell}</button>
        <button class="act" data-do="deposit"><span>${icon('down')}</span>${t().add}</button>
        <button class="act" data-do="send"><span>${icon('out')}</span>${t().send}</button></div>
      <div id="notices" class="notices"></div><div id="rest"></div><div id="eye"></div>
    </div>`, 'home');
  const total = page.el('total');
  const body = page.el('body');

  let error: unknown;
  let allNotices = false;
  const found: Findings = {};
  let studied = '';

  const draw = () => {
    if (!page.live) return;
    const l = lastLook();
    const sum = l ? held.dollars(l.picture.total) : error ? '—' : '';
    page.fill('total', sum || wait(3));
    // A long sum gets smaller instead of breaking into two lines.
    total.style.fontSize = `${Math.min(60, 520 / Math.max(sum.length, 1))}px`;
    total.parentElement!.className = `balance${others ? (ordinary ? ' shown' : ' struck') : ''}`;
    if (others && !ordinary) total.setAttribute('aria-label', t().paper.hidden);
    else total.removeAttribute('aria-label');
    const profit = l?.picture.profit;
    page.fill('line', others ? (ordinary ? t().eye.ordinaryCaption : t().eye.caption) : profit ? w.profit(`<span class="${profit.money < 0 ? 'down' : 'up'} num">${signed(profit.money)}`, `${percent(profit.pct)}</span>`) : '&nbsp;');

    const notices = noticesOf(error);
    const more = notices.length - NOTICES;
    // On the other side of the switch only what is about the picture itself.
    page.fill('notices', others && l ? '' : allNotices || more <= 0 ? notices.join('') : `${notices.slice(0, NOTICES).join('')}<button class="link" data-do="notices">${w.came(more)}</button>`);
    page.el('acts').classList.toggle('gone', others);
    page.fill('rest', others ? '' : l ? restOf(l) : error ? '' : ghosts());
    page.fill('eye', others && l ? eyePanel(l, found, ordinary) : '');
    tick();
  };
  /** The seconds of a step on its way are written by themselves: everything around them stays as it is. */
  const tick = () => {
    const j = job();
    const clock = page.has('clock');
    if (j && clock) clock.textContent = t().progress.clock(Math.round((Date.now() - j.startedAt) / 1000));
  };

  const study = () => {
    const l = lastLook();
    if (!others || !l) return;
    // Worked out again when something happened, and every minute, because time passes.
    const key = `${l.bal.past.length}|${Math.floor(Date.now() / 60_000)}`;
    if (key !== studied) investigate(l, found, draw);
    studied = key;
  };
  const refresh = async (maxAge: number): Promise<number> => {
    // It did not answer when the app was opened. Nothing here waits for it.
    if (inTelegram && !state.me) void askBot().then(draw, (e) => log(`bot: ${raw(e)}`));
    try {
      const l = await look(maxAge);
      error = undefined;
      if (state.wallet && !practice) hear(state.wallet, l.bal);
      void lookForMoney(l).then(draw, (e) => log(`deposit address: ${raw(e)}`));
    } catch (e) {
      log(`failed: ${raw(e)}`);
      error = e;
    }
    draw();
    study();
    const l = lastLook();
    return l && (l.bal.settling || !l.bal.synced) ? 5000 : 15_000;
  };

  const flip = (to: boolean) => {
    if (others === to) return;
    others = to;
    ordinary = false;
    buzz('tap');
    page.el('eyes').dataset.at = to ? '1' : '0';
    page.root.querySelectorAll('#eyes button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === Number(to))));
    body.classList.remove('come');
    draw();
    void body.offsetWidth;
    body.classList.add('come');
    study();
  };
  page.root.addEventListener('click', (e) => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('.seg [data-at]');
    if (!b?.parentElement?.matches('.seg')) return;
    if (b.closest('#eyes')) return flip(b.dataset.at === '1');
    ordinary = b.dataset.at === '1';
    buzz('tap');
    draw();
  });
  page.acts({
    settings: () => go(settings),
    buy: () => go(trade('buy')),
    sell: () => go(trade('sell')),
    deposit: () => go(deposit),
    send: () => go(send()),
    words: () => go(words()),
    watch: () => go(otherWatched() ? chooseAccount() : askToWatch()),
    records: () => go(records),
    record: (at) => recordSheet(lastLook()!.bal.past[Number(at)]),
    coin: (address) => {
      const h = lastLook()?.picture.holdings.find((x) => x.token.address === address);
      if (h) coinSheet(h);
    },
    notices: () => {
      allNotices = true;
      draw();
    },
    job: () => go(outcome),
    again: () => refresh(0),
    practise: () => toPractice(page),
    lookup: () => lookUpLastTrade(lastLook()!, found, draw),
    traces: () => {
      found.all = true;
      draw();
    },
    top: async () => {
      await state.practice?.books.top();
      balancesChanged();
      buzz('success');
      toast(`${icon('plus', 18, 3)} 100 USDT`);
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
      toast(`${icon('check', 18, 3)} ${t().receipt.toast(saidOf(j.what))}`);
      clearJob();
      void refresh(0);
    }
    draw();
  });
  repeat(page, () => refresh(3000));
}

/** Into practice, unless the person has gone somewhere else while the bot was answering. */
export async function toPractice(from: Page): Promise<void> {
  await startPractising();
  others = false;
  if (from.live) restart(home, undefined, 'forward');
}
export function leavePractice(): void {
  stopPractising();
  others = false;
  restart(home);
}
