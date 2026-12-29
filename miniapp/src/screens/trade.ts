// Buying and selling: how much, of what. The price comes on the next screen.
import { type Coin, coinLabel, coinOf, shelfOf } from '../../../src/core/coins';
import { CASH_SYMBOL, cashToken, comingAs, tokenNamed, isContract, numberOf, tradableTokens } from '../../../src/core/config';
import { held, percent, price, shortAddress } from '../../../src/core/format';
import { lastTrade } from '../../../src/core/trail';
import { Amount, type Entry, attachEntry, entryHtml, notYet, sharesOf, sumsOf, wantedOf } from '../amount';
import { type Look, countFor, marketOf } from '../balance-now';
import { isTraded } from '../holdings';
import { isListNew, isWanted, tellsOfCoins, wantCoin } from '../link';
import { type Page, type Screen, go, needsArrow, sheet, show } from '../nav';
import { purse, state, t } from '../state';
import { buzz } from '../telegram';
import { choice, coin, disc, esc, figure, firm, group, icon, inRow, label, pill, sentences, side as sideOf, sign, token as tokenOf, topRow, wait, wheel } from '../ui';
import { withLook } from './looking';
import { review } from './review';
import { deposit } from './ways';

type Side = 'buy' | 'sell';

export function trade(first: Side, wanted?: string): Screen {
  // What was chosen and typed stays when the person comes back from the price.
  let side = first;
  const picked: Partial<Record<Side, string>> = { [first]: wanted };
  let typed: Amount | undefined;

  const top = () => {
    const sides = (['buy', 'sell'] as const).map((s) => `<button data-side="${s}" aria-pressed="${side === s}">${t()[s]}</button>`).join('');
    return topRow({ back: needsArrow(), middle: `<div class="seg" id="side" role="group" aria-label="${t().trade.side}" data-at="${side === 'buy' ? 0 : 1}">${sides}</div>` });
  };
  const turn = (to: Side) => {
    side = to;
    buzz('tap');
    draw();
  };
  /** The switch works from the first moment on, also while the balance is still being read. */
  const attach = (page: Page, symbol?: string) => {
    const over = (to: Side | undefined) => {
      if (!to || to === side) return;
      // Going over to the other side of the same coin is what people mean.
      if (symbol) picked[to] = symbol;
      turn(to);
    };
    page.el('side').addEventListener('click', (e) => over((e.target as HTMLElement).closest<HTMLElement>('[data-side]')?.dataset.side as Side | undefined));
  };
  const draw = () => withLook(top, enter, { attached: attach });

  function enter(l: Look): Page {
    const w = t().trade;
    const { chain, usable, bal } = l;
    const mine = usable.holdings.filter(isTraded);
    const onOffer = tradableTokens(chain).filter((x) => x.symbol !== CASH_SYMBOL);
    const offered = (symbol?: string) => onOffer.find((x) => x.symbol === symbol);
    // Buying starts with the coin of the last trade, selling with the most valuable one.
    const last = lastTrade(bal.past);
    const token =
      side === 'buy'
        ? (offered(picked.buy) ?? offered(last?.got?.symbol) ?? offered(last?.paid?.symbol) ?? offered('PEPE') ?? onOffer[0])
        : (mine.find((h) => h.symbol === picked.sell) ?? mine[0])?.token;

    if (!token) {
      const others = usable.holdings.some((h) => h.symbol !== CASH_SYMBOL);
      const later = bal.settling && (bal.torn || [...bal.owned.keys()].some((s) => s !== CASH_SYMBOL));
      // What is not there yet comes by itself: nothing to press.
      const [picture, head, sub] =
        side === 'buy' ? [sign('wait', 'calm'), w.noOffer, w.noOfferSub]
        : later ? [wheel, w.tied, w.tiedSub]
        : !bal.synced ? [wheel, w.loading, w.loadingSub]
        : others ? [sign('wait', 'calm'), w.noneTraded, w.noneTradedSub]
        : [sign('minus', 'calm'), w.noCoins, w.noCoinsSub];
      const page = show(`${top()}<div class="word">${picture}<h1>${head}</h1><p class="sub">${sentences(sub)}</p></div><div class="foot">${side === 'buy' || picture === wheel ? '' : pill('other', t().buy)}</div>`, 'saying');
      attach(page);
      page.on('other', () => turn('buy'));
      return page;
    }
    const { symbol } = token;
    picked[side] = symbol;
    const giving = side === 'buy' ? cashToken(chain) : token;
    if (typed?.token.symbol !== giving.symbol) typed = new Amount(giving);
    const have = bal.bySymbol.get(giving.symbol) ?? 0n;
    const c = coin(symbol, token);
    /** What one of it costs. `null`: nobody says so right now. */
    const known = usable.holdings.find((h) => h.symbol === symbol);
    let costs: number | null | undefined = known?.price;
    let made = known?.example;
    const buying = side === 'buy';
    const entry: Entry = {
      amount: typed,
      have,
      later: notYet(bal, giving.symbol, have),
      quick: buying ? sumsOf(giving) : sharesOf(have, giving, costs),
      about: (n) => {
        if (n <= 0) return '<span class="none">0</span>';
        if (costs === undefined) return wait(3);
        if (costs === null) return '<span class="none">—</span>';
        return `<small>≈</small>${buying ? figure(n / costs, symbol) : figure(n * costs, CASH_SYMBOL)}`;
      },
    };
    const chosen = `<button id="pick" class="token" aria-haspopup="dialog">${disc(c, 's')}<span>${label(c)}</span>${icon('dn', 16)}</button>`;
    const cash = tokenOf(coin(CASH_SYMBOL));
    const page = show(
      `${top()}<h1 class="quiet">${buying ? t().buy : t().sell}</h1>${entryHtml(entry, {
        title: buying ? t().review.pays : t().review.sells,
        token: buying ? cash : chosen,
        get: `${sideOf({ name: t().review.gets, right: '<span id="rate" class="num"></span>', figure: '<div id="about" class="figure num"></div>', token: buying ? chosen : cash })}<span class="flip">${icon('down', 20)}</span>`,
        next: w.see,
        nothing: { text: w.noCash, act: t().created.addMoney },
      })}`,
      'entering',
    );
    // A coin that is not held cannot be sold: then the other side starts with one that is.
    attach(page, side === 'sell' || mine.some((h) => h.symbol === symbol) ? symbol : undefined);
    const changed = attachEntry(page, entry);
    const priced = () => page.fill('rate', costs === undefined ? wait(7) : costs === null ? t().coin.noPrice : `${made ? t().coin.example : `1 ${label(c)} =`} $${price(costs)}`);
    priced();
    page.on('pick', () =>
      picker(l, side, symbol, (next) => {
        picked[side] = next;
        draw();
      }),
    );
    page.on('add', () => go(deposit));
    // So that whoever is quick reads, too, how well they are hidden. With real money no public node may learn that a trade is near.
    if (state.practice) void countFor(purse());
    page.on('see', () => go(review({ side, symbol, wanted: wantedOf(entry), shown: numberOf(entry.amount.units, giving), practice: !!state.practice })));
    if (!costs) {
      void marketOf(chain, [symbol]).then((m) => {
        costs = m[symbol]?.price ?? null;
        made = m[symbol]?.example;
        if (!page.live) return;
        priced();
        changed();
      });
    }
    return page;
  }
  return draw;
}

type Kind = 'all' | Exclude<Coin['shelf'], 'cash'>;

/** The list to choose from: everything that can be bought, or what there is to sell. */
export function picker(l: Look, side: Side, now: string, choose: (symbol: string) => void): void {
  const w = t().trade;
  const buying = side === 'buy';
  const mine = new Map(l.usable.holdings.map((h) => [h.symbol, h]));
  const owns = l.usable.holdings.filter(isTraded).map((h) => coin(h.symbol, h.token));
  const shelf = (kind: Exclude<Kind, 'all'>, name: string) => ({ kind: kind as Kind, name, list: shelfOf(l.chain, kind, state.lang) });
  const shelves = buying ? [shelf('meme', w.memes), shelf('stock', w.stocks), shelf('coin', w.coins)].filter((s) => s.list.length > 0) : [{ kind: 'all', name: '', list: owns }];
  const all = shelves.flatMap(({ list }) => list);
  const long = all.length > 6;
  const head = buying ? w.pickBuy : w.pickSell;
  /** One shelf alone, or all of them. */
  let only: Kind = 'all';
  const find = `<div class="find"><label>${icon('search', 20)}<input id="find" type="search" placeholder="${w.search}" aria-label="${w.search}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></label><button id="clear" aria-label="${w.clear}" hidden><span>${icon('x', 12)}</span></button></div>`;
  const kinds = shelves.length > 1 ? `<div id="kinds" class="chips" role="group" aria-label="${w.kind}"></div>` : '';
  // The question and the search stay in sight while the list goes by below them.
  const page = sheet(`<div class="stays"><h2>${head}</h2>${long ? find + kinds : ''}<p id="count" class="quiet" aria-live="polite" aria-atomic="true"></p></div><div id="shelves"></div>`, head, long ? 'tall' : '');

  let prices: Awaited<ReturnType<typeof marketOf>> | undefined;
  const figures = (c: Coin): string => {
    const h = side === 'sell' ? mine.get(c.symbol) : undefined;
    if (h) return `${firm(h.value === undefined ? '' : held.dollars(h.value))}<span class="sub">${inRow(h.amount, h.symbol)}</span>`;
    // Until the prices are there a place is kept for them; what then has none says so.
    if (!prices) return wait(4);
    const m = prices[c.symbol];
    if (!m) return `<span class="sub">${t().coin.priceless}</span>`;
    if (m.example) return `${firm(`$${price(m.price)}`)}<span class="sub">${t().coin.example}</span>`;
    return `${firm(`$${price(m.price)}`)}<span class="sub ${(m.day ?? 0) < 0 ? 'down' : 'up'}">${m.day === undefined ? '' : percent(m.day)}</span>`;
  };
  const row = (c: Coin): string => choice(c, c.symbol === now, esc(c.shelf === 'stock' ? c.symbol : c.name), figures(c));
  const contracts = new Map(l.chain.tokens.map((x) => [x.symbol, x.address]));
  // Both languages, the ticker and the contract are searched, whichever language the screen is in.
  const names = (c: Coin) => [c.symbol, c.short, coinLabel(c), c.name, coinOf(c.symbol, 'en').name, coinOf(c.symbol, 'ko').name, contracts.get(c.symbol) ?? ''].map((x) => x.toLowerCase());
  let pause: ReturnType<typeof setTimeout> | undefined;
  /** `typing`: more may follow at once. */
  const draw = (typing = false) => {
    const typed = (page.has<HTMLInputElement>('find')?.value ?? '').trim().toLowerCase();
    // A contract may come with a link around it, and a ticker with a "$" in front.
    const contract = typed.match(/0x[\da-f]{40}/)?.[0];
    const query = contract ?? typed.replace(/^\$/, '');
    /** What goes by this nickname. */
    const called = query ? tokenNamed(l.chain, query)?.symbol : undefined;
    // Whoever types a name does not know on which shelf it stands.
    if (query) only = 'all';
    page.fill('kinds', (['all', ...shelves.map((s) => s.kind)] as Kind[]).map((k) => `<button class="chip" data-do="kind" data-with="${k}" aria-pressed="${k === only}">${w.kinds[k]}</button>`).join(''));
    // What somebody has already comes first, and then stands on no other shelf.
    const first = buying && !query && only === 'all' ? owns.filter((c) => all.some((x) => x.symbol === c.symbol)) : [];
    const has = new Set(first.map((c) => c.symbol));
    const found = [{ name: t().home.have, list: first }, ...shelves.filter((s) => only === 'all' || s.kind === only).map(({ name, list }) => ({ name, list: list.filter((c) => !has.has(c.symbol) && (names(c).some((x) => x.includes(query)) || c.symbol === called)) }))].filter((s) => s.list.length > 0);
    // Over the first shelf it says what the small numbers mean.
    const html = found.map(({ name, list }, i) => `${name ? `<h3 class="shelf">${name}${i ? '' : `<span>${t().coin.day}</span>`}</h3>` : ''}${group(list.map(row))}`).join('');
    const clear = page.has('clear');
    if (clear) clear.hidden = !query;
    clearTimeout(pause);
    // Half a Korean syllable is in no name. What was found stays until the rest of it had time to come.
    if (!html && typing) return void (pause = setTimeout(draw, 400));
    // Somebody looks for a coin that is not here. The bot can tell them once it is, if it would know it then.
    const [tells, cash] = [buying && tellsOfCoins(), buying && called === CASH_SYMBOL];
    const coming = tells && !cash ? comingAs(query) : undefined;
    const name = coming && esc(isContract(coming) ? shortAddress(coming) : coming);
    const asked = !!coming && isWanted(coming);
    const isNew = isListNew();
    const [head, sub] = cash ? w.isCash : asked ? w.wanted(name!) : [!contract ? w.none : isNew ? w.noneAt : w.noneOld, !buying ? w.noneMine : tells && !coming ? w.byTicker : isNew ? w.noneSub : `${w.noneSub} ${w.lately}`];
    const ways = [name && !asked ? `<button class="pill soft" data-do="want" data-with="${esc(coming!)}">${w.want(name)}</button>` : '', `<button class="pill ${name && !asked ? 'bare' : 'soft'}" data-do="clear">${w.clearSearch}</button>`];
    page.fill('shelves', html || `<div class="nothing"><b>${asked ? icon('check', 18, true) : ''}<span>${head}</span></b><p class="sub">${sentences(sub)}</p>${ways.join('')}</div>`);
    page.fill('count', !query ? '' : html ? w.found(found.reduce((n, s) => n + s.list.length, 0)) : w.none);
  };
  draw();
  page.has('find')?.addEventListener('input', () => draw(true));
  page.acts({
    clear: () => {
      const field = page.el<HTMLInputElement>('find');
      field.value = '';
      field.focus();
      draw();
    },
    want: async (word) => {
      await wantCoin(word);
      buzz('success');
      if (page.live) draw();
    },
    kind: (which) => {
      buzz('pick');
      only = which as Kind;
      const field = page.has<HTMLInputElement>('find');
      if (field) field.value = '';
      draw();
      page.root.querySelector('.inner')!.scrollTop = 0;
    },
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
