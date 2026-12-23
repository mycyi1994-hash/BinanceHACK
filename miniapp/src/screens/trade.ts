// Buying and selling: how much, of what. The price comes on the next screen.
import { type Coin, coinLabel, coinOf, shelfOf } from '../../../src/core/coins';
import { CASH_SYMBOL, numberOf, toUnits, tradableTokens } from '../../../src/core/config';
import { dollars, held, percent, price } from '../../../src/core/format';
import { ROUND_AMOUNTS } from '../../../src/core/hiding';
import { lastTrade } from '../../../src/core/trail';
import { Amount, type Entry, attachEntry, entryHtml, sharesOf, wantedOf } from '../amount';
import { type Page, type Screen, go, needsArrow, sheet, show } from '../nav';
import { type Look, marketOf } from '../session';
import { purse, state, t } from '../state';
import { buzz } from '../telegram';
import { coin, disc, esc, figure, icon, label, leg, pill, topRow } from '../ui';
import { deposit } from './deposit';
import { withLook } from './looking';
import { review } from './review';

export type Side = 'buy' | 'sell';

export function trade(first: Side, wanted?: string): Screen {
  // What was chosen and typed stays when the person comes back from the price.
  let side = first;
  const picked: Partial<Record<Side, string>> = { [first]: wanted };
  let typed: Amount | undefined;

  const top = () => {
    const sides = (['buy', 'sell'] as const).map((s) => `<button data-side="${s}" aria-pressed="${side === s}">${t()[s]}</button>`).join('');
    return topRow({ back: needsArrow(), middle: `<div class="seg" id="side" data-at="${side === 'buy' ? 0 : 1}">${sides}</div>` });
  };
  const turn = (to: Side) => {
    side = to;
    buzz('tap');
    draw();
  };
  /** The switch works from the first moment on, also while the balance is still being read. */
  const attach = (page: Page, symbol?: string) =>
    page.el('side').addEventListener('click', (e) => {
      const to = (e.target as HTMLElement).closest<HTMLElement>('[data-side]')?.dataset.side as Side | undefined;
      if (!to || to === side) return;
      // Going over to the other side of the same coin is what people mean.
      if (symbol) picked[to] = symbol;
      turn(to);
    });
  const draw = () => withLook(top, enter, attach);

  function enter(l: Look): Page {
    const w = t().trade;
    const { chain, picture, bal } = l;
    const mine = picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL);
    const onOffer = tradableTokens(chain).filter((x) => x.symbol !== CASH_SYMBOL);
    const offered = (symbol?: string) => onOffer.find((x) => x.symbol === symbol);
    // Buying starts with the coin of the last trade, selling with the most valuable one.
    const last = lastTrade(bal.past);
    const token =
      side === 'buy'
        ? (offered(picked.buy) ?? offered(last?.got?.symbol) ?? offered(last?.paid?.symbol) ?? offered('PEPE') ?? onOffer[0])
        : (mine.find((h) => h.symbol === picked.sell) ?? mine[0])?.token;

    if (!token) {
      const page = show(`${top()}<div class="empty"><h1>${side === 'sell' ? w.noCoins : w.none}</h1></div><div class="foot">${side === 'sell' ? pill('other', t().buy) : ''}</div>`);
      attach(page);
      page.on('other', () => turn('buy'));
      return page;
    }
    const { symbol } = token;
    picked[side] = symbol;
    const giving = side === 'buy' ? purse().token(chain, CASH_SYMBOL) : token;
    if (typed?.token.symbol !== giving.symbol) typed = new Amount(giving);
    const have = bal.bySymbol.get(giving.symbol) ?? 0n;
    const c = coin(symbol, token);
    let now = picture.holdings.find((h) => h.symbol === symbol)?.price;
    const entry: Entry = {
      amount: typed,
      have,
      quick: side === 'buy' ? ROUND_AMOUNTS.map((n) => ({ n, text: String(n), units: toUnits(String(n), giving.decimals) })) : sharesOf(have),
      about: (n) => (!now ? '&nbsp;' : n <= 0 ? `1 ${label(c)} = $${price(now)}` : `≈ ${side === 'buy' ? leg(n / now, symbol) : dollars(n * now)}`),
    };
    const page = show(
      `${top()}<h1 class="quiet">${side === 'buy' ? t().buy : t().sell}</h1>${entryHtml(entry, {
        name: side === 'buy' ? CASH_SYMBOL : label(c),
        unit: label(coin(giving.symbol, giving)),
        pick: `<button id="pick" class="pick">${disc(c, true)}${label(c)}${icon('dn', 18)}</button>`,
        next: w.see,
        nothing: { text: w.noCash, act: t().created.addMoney },
      })}`,
      'entering',
    );
    // A coin that is not held cannot be sold: then the other side starts with one that is.
    attach(page, side === 'sell' || mine.some((h) => h.symbol === symbol) ? symbol : undefined);
    const changed = attachEntry(page, entry);
    page.on('pick', () =>
      picker(l, side, symbol, (next) => {
        picked[side] = next;
        draw();
      }),
    );
    page.on('add', () => go(deposit));
    page.on('see', () => go(review({ side, symbol, wanted: wantedOf(entry), shown: numberOf(entry.amount.units, giving), practice: !!state.practice })));
    if (!now) {
      void marketOf(chain, [symbol]).then((m) => {
        now = m[symbol]?.price;
        if (page.live) changed();
      });
    }
    return page;
  }
  return draw;
}

/** The list to choose from: everything that can be bought, or what there is to sell. */
function picker(l: Look, side: Side, now: string, choose: (symbol: string) => void): void {
  const w = t().trade;
  const mine = new Map(l.picture.holdings.map((h) => [h.symbol, h]));
  const owns = l.picture.holdings.filter((h) => h.symbol !== CASH_SYMBOL).map((h) => coin(h.symbol, h.token));
  const shelves: Array<[string, Coin[]]> =
    side === 'sell' ? [['', owns]] : [[w.memes, shelfOf(l.chain, 'meme', state.lang)], [w.stocks, shelfOf(l.chain, 'stock', state.lang)], [w.coins, shelfOf(l.chain, 'coin', state.lang)]];
  const all = shelves.flatMap(([, list]) => list);
  const long = all.length > 6;
  const head = side === 'buy' ? w.pickBuy : w.pickSell;
  const find = `<label class="find">${icon('search', 20)}<input id="find" type="search" placeholder="${w.search}" aria-label="${w.search}" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`;
  const page = sheet(`<h2>${head}</h2>${long ? find : ''}<div id="shelves"></div>`, head);
  if (long) page.root.querySelector('.sheet')!.classList.add('tall');

  let prices: Awaited<ReturnType<typeof marketOf>> = {};
  const figures = (c: Coin): string => {
    const h = side === 'sell' ? mine.get(c.symbol) : undefined;
    if (h) return `<b>${h.value === undefined ? '' : held.dollars(h.value)}</b><span class="sub">${figure(h.amount, h.symbol)}</span>`;
    const m = prices[c.symbol];
    if (!m) return '';
    return `<b>$${price(m.price)}</b><span class="${(m.day ?? 0) < 0 ? 'down' : 'up'}">${m.day === undefined ? '' : percent(m.day)}</span>`;
  };
  const row = (c: Coin): string =>
    `<button class="coin${c.symbol === now ? ' on' : ''}" data-do="choose" data-with="${esc(c.symbol)}"${c.symbol === now ? ' aria-current="true"' : ''}>${disc(c)}<span><b>${label(c)}</b><span class="sub">${esc(c.shelf === 'stock' ? c.symbol : c.name)}</span></span><span class="r num small">${figures(c)}</span></button>`;
  // Both languages and the ticker are searched, whichever language the screen is in.
  const names = (c: Coin) => [c.symbol, c.short, coinLabel(c), c.name, coinOf(c.symbol, 'en').name, coinOf(c.symbol, 'ko').name].map((x) => x.toLowerCase());
  const draw = () => {
    const query = (page.has<HTMLInputElement>('find')?.value ?? '').trim().toLowerCase();
    const found = shelves.map(([name, list]) => ({ name, list: list.filter((c) => names(c).some((x) => x.includes(query))) })).filter((s) => s.list.length > 0);
    const html = found.map(({ name, list }) => `${name ? `<h3 class="shelf">${name}</h3>` : ''}${list.map(row).join('')}`).join('');
    page.fill('shelves', html || `<p class="sub nothing">${w.none}</p>`);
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
