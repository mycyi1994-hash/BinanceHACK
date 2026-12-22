// Buying and selling: how much, of what. The price comes on the next screen.
import { type Coin, coinLabel, coinOf, shelfOf } from '../../../src/core/coins';
import { type TokenInfo, CASH_SYMBOL, toUnits } from '../../../src/core/config';
import { dollars, percent, price } from '../../../src/core/format';
import { lastTrade } from '../../../src/core/trail';
import { Amount, amountHint, amountHtml, attachAmount, keypadHtml } from '../amount';
import type { Holding } from '../holdings';
import { type Screen, go, needsArrow, sheet, show } from '../nav';
import { type Look, lastLook, look, marketOf } from '../session';
import { state, t } from '../state';
import { buzz } from '../telegram';
import { explain } from '../trouble';
import { coin, disc, esc, icon, label, leg, note, numberOf, pill, topRow, wait } from '../ui';
import { deposit } from './deposit';
import { review } from './review';

export type Side = 'buy' | 'sell';
/** Round amounts are the easier ones to disappear with: many others use the same. */
const ROUND = [5, 10, 25, 50];
const PARTS = [25, 50, 75, 100];

export function trade(first: Side, wanted?: string): Screen {
  // What was typed stays when the person comes back from the price.
  let side = first;
  const picked: Partial<Record<Side, string>> = { [first]: wanted };
  let entry: Amount | undefined;

  const draw = async (): Promise<void> => {
    const w = t().trade;
    const seg = `<div class="seg" id="side" data-at="${side === 'buy' ? 0 : 1}"><button data-side="buy" aria-pressed="${side === 'buy'}">${t().buy}</button><button data-side="sell" aria-pressed="${side === 'sell'}">${t().sell}</button></div>`;
    let l: Look;
    const known = lastLook();
    if (known) l = known;
    else {
      const page = show(`${topRow({ back: needsArrow(), middle: seg })}<div id="wait" style="margin-top:40px;text-align:center">${wait(8)}</div>`);
      try {
        l = await look(60_000);
      } catch (e) {
        if (page.live) page.el('wait').innerHTML = note('alert', t().home.noData, { sub: explain(e, state.lang), kind: 'bad' });
        return;
      }
      if (!page.live) return;
    }
    const { chain, picture, bal } = l;
    const cash = chain.tokens.find((x) => x.symbol === CASH_SYMBOL)!;
    const mine = picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL);
    const listed = (symbol?: string) => chain.tokens.find((x) => x.symbol === symbol && x.symbol !== CASH_SYMBOL && x.swapProviders.length > 0);
    // Buying starts with the coin of the last trade, selling with the most valuable one.
    const last = lastTrade(bal.past);
    const symbol = side === 'buy' ? (listed(picked.buy) ?? listed(last?.got?.symbol) ?? listed(last?.paid?.symbol) ?? listed('PEPE'))!.symbol : (mine.find((h) => h.symbol === picked.sell) ?? mine[0])?.symbol;
    picked[side] = symbol;
    const token = listed(symbol) ?? chain.tokens.find((x) => x.symbol === symbol);
    const giving: TokenInfo = side === 'buy' ? cash : (token ?? cash);
    if (!entry || entry.token.symbol !== giving.symbol) entry = new Amount(giving);
    const typed = entry;
    const have = bal.bySymbol.get(giving.symbol) ?? 0n;
    const holding: Holding | undefined = picture.holdings.find((h) => h.symbol === symbol);
    const c = symbol ? coin(symbol, token) : undefined;
    const nothing = have === 0n;

    const page = show(`
      ${topRow({ back: needsArrow(), middle: seg })}
      <h1 class="quiet">${side === 'buy' ? t().buy : t().sell}</h1>
      <div class="entry">
        ${amountHtml(side === 'buy' ? CASH_SYMBOL : c ? label(c) : t().sell, '', esc(coinLabel(coinOf(giving.symbol, state.lang, giving))))}
        <p id="about" class="sub num">&nbsp;</p>
        ${c ? `<button id="pick" class="pick">${disc(c, true)}${label(c)}${icon('dn', 18)}</button>` : ''}
      </div>
      <p id="hint" class="hint center" role="alert"></p>
      <button id="have" class="link center num"${nothing ? ' disabled' : ''}>${nothing ? (side === 'buy' ? w.noCash : w.noCoins) : w.have(leg(numberOf(have, giving), giving.symbol))}</button>
      <div class="chips" id="chips">${(side === 'buy' ? ROUND.map((n) => [n, String(n)]) : PARTS.map((n) => [n, n === 100 ? t().all : `${n}%`])).map(([n, text]) => `<button class="chip num" data-n="${n}" aria-pressed="false">${text}</button>`).join('')}</div>
      ${keypadHtml()}
      <div class="foot">${nothing && side === 'buy' ? pill('add', t().created.addMoney) : pill('see', w.see, 'main', true)}</div>`, 'entering');

    let priceNow = holding?.price;
    const unitsFor = (n: number): bigint => (side === 'buy' ? toUnits(String(n), giving.decimals) : n === 100 ? have : (have * BigInt(n)) / 100n);
    const changed = () => {
      const units = typed.odd ? 0n : typed.units;
      const n = numberOf(units, giving);
      page.el('about').innerHTML = units > 0n && priceNow && symbol ? `≈ ${side === 'buy' ? leg(n / priceNow, symbol) : dollars(n * priceNow)}` : priceNow && c ? `1 ${label(c)} = $${price(priceNow)}` : '&nbsp;';
      page.el('hint').textContent = amountHint(typed, have);
      const see = page.has('see') as HTMLButtonElement | null;
      if (see) see.disabled = units <= 0n || units > have || typed.odd;
      page.root.querySelectorAll<HTMLButtonElement>('.chip').forEach((b) => {
        const target = unitsFor(Number(b.dataset.n));
        b.disabled = target > have || target === 0n;
        b.setAttribute('aria-pressed', String(units > 0n && units === target));
      });
    };
    const redrawAmount = attachAmount(page, typed, changed);
    const put = (units: bigint, all = false) => {
      typed.set(units, all);
      buzz('pick');
      redrawAmount();
      changed();
    };
    changed();
    page.on('have', () => put(have, true));
    page.el('chips').addEventListener('click', (e) => {
      const n = Number((e.target as HTMLElement).closest<HTMLElement>('[data-n]')?.dataset.n);
      if (n) put(unitsFor(n), side === 'sell' && n === 100);
    });
    page.el('side').addEventListener('click', (e) => {
      const to = (e.target as HTMLElement).closest<HTMLElement>('[data-side]')?.dataset.side as Side | undefined;
      if (!to || to === side) return;
      side = to;
      // Going over to the other side of the same coin is what people mean.
      if (symbol && (to === 'buy' || mine.some((h) => h.symbol === symbol))) picked[to] = symbol;
      buzz('tap');
      void draw();
    });
    page.on('pick', () =>
      picker(l, side, symbol, (next) => {
        picked[side] = next;
        void draw();
      }),
    );
    page.on('add', () => go(deposit));
    page.on('see', () => go(review({ side, symbol: symbol!, wanted: typed.all ? 'all' : typed.units, shown: numberOf(typed.units, giving) })));
    if (!priceNow && symbol) {
      priceNow = (await marketOf(chain, [symbol]))[symbol]?.price;
      if (page.live) changed();
    }
  };
  return draw;
}

/** The list to choose from: everything that can be bought, or what there is to sell. */
function picker(l: Look, side: Side, now: string | undefined, choose: (symbol: string) => void): void {
  const w = t().trade;
  const held = new Map(l.picture.holdings.map((h) => [h.symbol, h]));
  const shelves: Array<[string, Coin[]]> =
    side === 'sell'
      ? [['', l.picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL).map((h) => coin(h.symbol, h.token))]]
      : [[w.memes, shelfOf(l.chain, 'meme', state.lang)], [w.stocks, shelfOf(l.chain, 'stock', state.lang)], [w.coins, shelfOf(l.chain, 'coin', state.lang)]];
  const all = shelves.flatMap(([, list]) => list);
  const page = sheet(`<h2>${side === 'buy' ? w.pickBuy : w.pickSell}</h2>${all.length > 6 ? `<label class="find">${icon('search', 20)}<input id="find" placeholder="${w.search}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>` : ''}<div id="shelves"></div>`, side === 'buy' ? w.pickBuy : w.pickSell);
  if (all.length > 6) page.root.querySelector('.sheet')!.classList.add('tall');
  let prices: Awaited<ReturnType<typeof marketOf>> = {};
  const row = (c: Coin): string => {
    const m = prices[c.symbol];
    const h = held.get(c.symbol);
    const right =
      side === 'sell' && h
        ? `<b>${h.value === undefined ? '' : dollars(h.value)}</b><span class="sub">${leg(h.amount, h.symbol).split(' ')[0]}</span>`
        : m
          ? `<b>$${price(m.price)}</b><span class="${(m.day ?? 0) < 0 ? 'down' : 'up'}">${m.day === undefined ? '' : percent(m.day)}</span>`
          : '';
    return `<button class="coin${c.symbol === now ? ' on' : ''}" data-do="choose" data-with="${esc(c.symbol)}">${disc(c)}<span><b>${label(c)}</b><span class="sub">${esc(c.shelf === 'stock' ? c.symbol : c.name)}</span></span><span class="r num small">${right}</span></button>`;
  };
  const draw = () => {
    const query = ((page.has('find') as HTMLInputElement | null)?.value ?? '').trim().toLowerCase();
    const fits = (c: Coin) => !query || [c.symbol, c.short, c.name, coinOf(c.symbol, 'en').name, coinOf(c.symbol, 'ko').name].some((x) => x.toLowerCase().includes(query));
    const html = shelves.map(([name, list]) => [name, list.filter(fits)] as const).filter(([, list]) => list.length).map(([name, list]) => `${name ? `<h3 class="shelf">${name}</h3>` : ''}${list.map(row).join('')}`).join('');
    page.el('shelves').innerHTML = html || `<p class="sub" style="padding:30px 0;text-align:center">${w.none}</p>`;
  };
  draw();
  page.has('find')?.addEventListener('input', draw);
  page.acts({
    choose: (symbol) => {
      buzz('pick');
      page.close();
      choose(symbol);
    },
  });
  void marketOf(l.chain, all.map((c) => c.symbol)).then((m) => {
    prices = m;
    if (page.live) draw();
  });
}
