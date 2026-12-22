// Home: what you have, and behind one switch what everybody else gets to see of it.
import { ApiError } from '../../../src/core/anomapay';
import { CASH_SYMBOL, fromUnits } from '../../../src/core/config';
import { amount, cash, dollars, percent, price } from '../../../src/core/format';
import type { Holding } from '../holdings';
import { clearJob, job, watch } from '../job';
import { type Screen, go, repeat, restart, sheet, show, toast } from '../nav';
import { type Look, balancesChanged, expectingMoney, lastLook, look, setPractice, wordsChecked } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { explain } from '../trouble';
import { coin, disc, esc, icon, kv, label, leg, note, pill, segments, wait } from '../ui';
import { log } from '../wallet';
import { words } from './backup';
import { deposit } from './deposit';
import { type Findings, eyePanel, investigate, lookUpLastTrade } from './eye';
import { failed, pending, progress } from './progress';
import { recordSheet, records, stepRow } from './records';
import { send } from './send';
import { settings } from './settings';
import { trade } from './trade';
import { welcome } from './welcome';

/** Which side of the switch is shown. Kept while the app is open. */
let others = false;
let ordinary = false;
/** When the deposit address was last asked for, and what was there. */
let asked = 0;
let arrived = 0n;

export const homeAsOthers: Screen = () => {
  others = true;
  return home();
};

const change = (pct: number) => `<span class="${pct < 0 ? 'down' : 'up'}">${percent(pct)}</span>`;
const resultOf = (h: Holding) => (h.cost && h.value !== undefined ? (h.value / h.cost - 1) * 100 : undefined);

function holdingRow(h: Holding): string {
  const c = coin(h.symbol, h.token);
  const isCash = h.symbol === CASH_SYMBOL;
  const result = resultOf(h);
  return `<button class="coin" data-do="coin" data-with="${h.token.address}">${disc(c)}
    <span><b>${label(c)}</b><span class="sub num">${isCash ? t().cash : h.price ? `$${price(h.price)}` : t().coin.noPrice}</span></span>
    <span class="r num"><b>${h.value === undefined ? '—' : dollars(h.value)}</b><span class="sub">${isCash ? cash(h.amount) : amount(h.amount)}${result === undefined ? '' : ` · ${change(result)}`}</span></span></button>`;
}

function coinSheet(h: Holding): void {
  const w = t().coin;
  const c = coin(h.symbol, h.token);
  const isCash = h.symbol === CASH_SYMBOL;
  const result = resultOf(h);
  const page = sheet(
    `<div class="coin" style="padding:0 44px 14px 0">${disc(c)}<span><b style="font-size:20px">${label(c)}</b><span class="sub">${isCash ? t().cash : c.shelf === 'stock' ? `${esc(c.symbol)} · ${t().trade.stocks}` : esc(c.name)}</span></span></div>
     ${isCash ? '' : `<div class="big num" style="font-size:38px">${h.price ? `$${price(h.price)}` : '—'}</div>`}
     <div class="rows" style="margin-top:14px">
       ${isCash || h.day === undefined ? '' : kv(w.day, change(h.day))}
       ${kv(w.have, leg(h.amount, h.symbol))}
       ${h.value === undefined ? '' : kv(w.worth, dollars(h.value))}
       ${h.cost ? kv(w.paid, dollars(h.cost)) : ''}
       ${result === undefined ? '' : kv(w.result, `${dollarsWithSign(h.value! - h.cost!)} · ${change(result)}`)}
     </div>
     <div class="foot two">${isCash ? pill('left', t().send, 'soft') + pill('right', t().buy) : pill('left', w.sellIt, 'soft') + pill('right', w.more)}</div>`,
    label(c),
  );
  const open = (screen: Screen) => {
    page.close();
    go(screen);
  };
  page.on('left', () => open(isCash ? send() : trade('sell', h.symbol)));
  page.on('right', () => open(isCash ? trade('buy') : trade('buy', h.symbol)));
}

const dollarsWithSign = (n: number) => `${n > 0 ? '+' : ''}${dollars(n)}`;

export async function home(): Promise<void> {
  const w = t().home;
  const practice = !!state.practice;
  const page = show(`
    ${practice ? `<div class="ribbon"><span>${w.pretend}</span><button data-do="top">${w.more}</button><button data-do="leave">${w.leave}</button></div>` : ''}
    <div class="homebar">${segments('eyes', [w.mine, w.others], others ? 1 : 0, 'eyes')}<button data-do="settings" class="round" aria-label="${t().settings.head}">${icon('dots')}</button></div>
    <h1 class="balance"><span id="total" class="mine secret"></span></h1>
    <div id="line"></div>
    <div id="body"></div>`, 'home');
  const total = page.el('total');
  const body = page.el('body');

  let l: Look | undefined = lastLook();
  let error: unknown;
  const found: Findings = {};
  let studied = '';

  const notices = (): string => {
    const out: string[] = [];
    const j = job();
    if (j && !j.end) out.push(note('wait', w.busy(j.title(), Math.round((Date.now() - j.startedAt) / 1000)), { kind: 'warn', act: 'job' }));
    else if (j?.end && !j.end.ok) out.push(j.end.pending ? note('alert', t().pending.head, { sub: t().pending.warn, kind: 'warn', act: 'job' }) : note('alert', t().failed.head, { sub: explain(j.end.error, state.lang), kind: 'bad', act: 'job' }));
    if (error instanceof ApiError && error.regionBlocked) out.push(note('alert', w.blocked, { sub: w.blockedSub, kind: 'warn', act: 'practise' }));
    else if (error) out.push(note('alert', w.noData, { sub: explain(error, state.lang), kind: 'bad', act: 'again' }));
    if (arrived > 0n && !practice) out.push(note('down', w.waiting(fromUnits(arrived, 18, 2)), { sub: w.waitingSub, kind: 'warn', act: 'deposit' }));
    if (!practice && !wordsChecked()) out.push(note('pen', w.words, { sub: w.wordsSub, act: 'words' }));
    return out.length ? `<div class="notices">${out.slice(0, 2).join('')}</div>` : '';
  };

  const mine = (): string => {
    const acts = `<div class="acts">
      <button class="act" data-do="buy"><span>${icon('plus')}</span>${t().buy}</button>
      <button class="act" data-do="sell"><span>${icon('minus')}</span>${t().sell}</button>
      <button class="act" data-do="deposit"><span>${icon('down')}</span>${t().add}</button>
      <button class="act" data-do="send"><span>${icon('out')}</span>${t().send}</button></div>`;
    if (!l) return `${acts}${notices()}${error ? '' : `<div class="ghosts">${`<div class="coin"><span class="disc"></span><span>${wait(6)}</span><span class="r">${wait(4)}</span></div>`.repeat(2)}</div>`}`;
    const { picture, bal } = l;
    const lines = [bal.settling ? w.settling : bal.synced ? '' : w.syncing, picture.unpriced ? w.unpriced : ''].filter(Boolean);
    const past = bal.past.length;
    return `${acts}${notices()}
      ${lines.map((x) => `<p class="said" style="margin-top:14px">${x}</p>`).join('')}
      ${
        picture.holdings.length
          ? `<div class="head"><h2>${w.have}</h2></div>${picture.holdings.map(holdingRow).join('')}`
          : `<div class="empty"><h2>${w.empty}</h2><p class="sub">${w.emptySub}</p></div>`
      }
      ${past ? `<div class="head"><h2>${w.latest}</h2><button class="link" data-do="records">${w.seeAll}</button></div>${bal.past.slice(-3).map((s, i) => stepRow(s, past - Math.min(3, past) + i)).reverse().join('')}` : ''}`;
  };

  let drawn = '';
  const draw = () => {
    const money = l ? dollars(l.picture.total) : error ? '—' : '';
    if (total.dataset.text !== money) {
      total.dataset.text = money;
      total.innerHTML = money || wait(3);
      // A long sum gets smaller instead of breaking into two lines.
      total.style.fontSize = `${Math.min(60, 520 / Math.max(money.length, 1))}px`;
    }
    total.parentElement!.className = `balance${others ? (ordinary ? ' shown' : ' struck') : ''}`;
    if (others && !ordinary) total.setAttribute('aria-label', t().paper.hidden);
    else total.removeAttribute('aria-label');
    const profit = l?.picture.profit;
    page.el('line').innerHTML = `<p class="sub">${others ? (ordinary ? t().eye.ordinaryCaption : t().eye.caption) : profit ? w.profit(`<span class="${profit.money < 0 ? 'down' : 'up'} num">${dollarsWithSign(profit.money)}`, `${percent(profit.pct)}</span>`) : '&nbsp;'}</p>`;
    const html = others ? (l ? eyePanel(l, found, ordinary) : notices()) : mine();
    if (html !== drawn) body.innerHTML = drawn = html;
  };
  const study = () => {
    if (!others || !l) return;
    // Worked out again when something happened, and every minute, because time passes.
    const key = `${l.bal.past.length}|${Math.floor(Date.now() / 60_000)}`;
    if (key !== studied) investigate(l, found, () => page.live && draw());
    studied = key;
  };
  const refresh = async (maxAge: number): Promise<number> => {
    try {
      l = await look(maxAge);
      error = undefined;
    } catch (e) {
      log(`failed: ${String(e)}`);
      error = e;
    }
    if (page.live) draw();
    study();
    return l && (l.bal.settling || !l.bal.synced) ? 5000 : 15_000;
  };
  /** Money that came in from outside waits at an ordinary address until it is moved in. */
  const lookForMoney = async () => {
    if (practice || !state.wallet || Date.now() - asked < 60_000) return;
    const { chain, picture } = await look(60_000);
    if (picture.holdings.length && !expectingMoney()) return;
    asked = Date.now();
    arrived = (await state.wallet.waiting(state.wallet.token(chain, CASH_SYMBOL))).tokenBalance;
    if (page.live) draw();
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
    if (!b) return;
    if (b.closest('#eyes')) return flip(b.dataset.at === '1');
    ordinary = b.dataset.at === '1';
    buzz('tap');
    draw();
  });
  body.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('#lookup') && l) void lookUpLastTrade(l, found, () => page.live && draw());
  });
  page.acts({
    settings: () => go(settings),
    buy: () => go(trade('buy')),
    sell: () => go(trade('sell')),
    deposit: () => go(deposit),
    send: () => go(send()),
    words: () => go(words()),
    records: () => go(records),
    record: (at) => recordSheet(l!.bal.past[Number(at)]),
    coin: (address) => {
      const h = l?.picture.holdings.find((x) => x.token.address === address);
      if (h) coinSheet(h);
    },
    job: () => {
      const j = job();
      if (!j) return;
      if (!j.end) return go(progress);
      if (!j.end.ok) go(j.end.pending ? pending : failed(j.end.error));
    },
    again: () => {
      error = undefined;
      draw();
      void refresh(0);
    },
    practise: () => void startPractice(),
    top: async () => {
      await state.practice?.books.top();
      balancesChanged();
      buzz('success');
      toast(`${icon('plus', 18, 3)} 100 USDT`);
      void refresh(0);
    },
    leave: () => void leavePractice(),
  });

  draw();
  watch(page, () => {
    const j = job();
    if (j?.end?.ok) {
      toast(`${icon('check', 18, 3)} ${t().receipt.toast(j.end.said)}`);
      clearJob();
      void refresh(0);
    }
    draw();
  });
  repeat(page, () => refresh(3000));
  void lookForMoney().catch((e) => log(`deposit address: ${String(e)}`));
}

/** The deposit screen saw or moved the money itself. */
export function moneyMovedIn(): void {
  arrived = 0n;
  asked = Date.now();
}

export async function startPractice(): Promise<void> {
  await setPractice(true);
  others = false;
  restart(home, undefined, 'forward');
}
export async function leavePractice(): Promise<void> {
  await setPractice(false);
  others = false;
  restart(state.wallet ? home : welcome);
}
