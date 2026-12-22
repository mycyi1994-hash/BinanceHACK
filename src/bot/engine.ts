// The conversation, without Telegram: text or a button press goes in, messages come out.
// Keeping it free of the chat transport lets the tests and the terminal preview drive it directly.
//
// Rules this file keeps:
// - The bot never trades on its own. Every order is shown first and needs the user's approval.
// - The user's own limits are checked before an order is even offered.
// - In practice mode nothing touches money or AnomaPay; every message says so.
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, findToken, tradableTokens } from '../core/config.js';
import { reconcile } from '../core/ledger.js';
import { type Intent, parseIntent } from '../core/orders.js';
import type { PriceSource } from '../core/prices.js';
import { type Rules, applyFill, checkBuy, stopHits } from '../core/rules.js';
import { amount, cash, percent, price, shortAddress } from './format.js';
import { type Order, type Sealer, type Store, type UserRecord, type ViewKeys, dayOf, newOrderId } from './store.js';

export interface Button {
  text: string;
  /** Sent back to the bot when pressed. */
  data?: string;
  /** Opens the mini app at this address instead. */
  webApp?: string;
}

export interface Reply {
  text: string;
  buttons?: Button[][];
}

export interface EngineOptions {
  store: Store;
  sealer: Sealer;
  chain: ChainSettings;
  prices: PriceSource;
  /** practice: made-up prices, no money. live: orders are signed on the phone and sent to AnomaPay. */
  mode: 'practice' | 'live';
  /** Public https address of the mini app. Without it, practice mode uses a key-less practice account. */
  miniAppUrl?: string;
  /** Live mode: re-reads this user's hidden balance from the chain before it is shown. */
  refresh?: (userId: number) => Promise<void>;
  /** Optional: turns a sentence the built-in reader did not understand into an order. It never trades. */
  understand?: (text: string) => Promise<Intent | null>;
  now?: () => number;
}

const ORDER_LIFETIME_MS = 60_000;
/** After the phone trades or sends out, arriving cash is not announced as a deposit for this long. */
const QUIET_AFTER_MOVE_MS = 3 * 60_000;
/** A sent order that the chain still does not show after this long is closed as not done. */
const SENT_ORDER_PATIENCE_MS = 10 * 60_000;
const TX_HASH = /^0x[0-9a-f]{64}$/i;
const PRACTICE_GRANT = 100;

const MEMES = new Set(['PEPE', '币安人生', 'FLOKI', 'CHEEMS', '$BANANA', 'BABYDOGE', 'MUBARAK', 'TUT', 'BROCCOLI', '哈基米', '龙虾']);
const STABLES = new Set(['USDT', 'USDC', 'USD1', 'USDe']);
const GROUPS: Array<[string, (t: TokenInfo) => boolean]> = [
  ['밈코인', (t) => MEMES.has(t.symbol)],
  ['주식 토큰', (t) => t.kind === 'bstock'],
  ['그 밖의 코인', (t) => t.kind === 'token' && !MEMES.has(t.symbol) && !STABLES.has(t.symbol)],
];

export class Engine {
  private store: Store;
  private sealer: Sealer;
  private chain: ChainSettings;
  private prices: PriceSource;
  private mode: 'practice' | 'live';
  private miniAppUrl?: string;
  private refresh?: (userId: number) => Promise<void>;
  private understand?: (text: string) => Promise<Intent | null>;
  private now: () => number;

  constructor(o: EngineOptions) {
    this.store = o.store;
    this.sealer = o.sealer;
    this.chain = o.chain;
    this.prices = o.prices;
    this.mode = o.mode;
    this.miniAppUrl = o.miniAppUrl?.replace(/\/$/, '');
    this.refresh = o.refresh;
    this.understand = o.understand;
    this.now = o.now ?? Date.now;
  }

  private get tag(): string {
    return this.mode === 'practice' ? '[연습] ' : '';
  }

  // ---------- what the user does ----------

  async onStart(userId: number): Promise<Reply[]> {
    const u = this.store.user(userId);
    if (u.account) return [this.menu(u)];
    return [
      {
        text:
          '보통 지갑으로 코인을 사면, 지갑 주소만 알면 누구나 내가 무엇을 얼마에 샀는지 볼 수 있습니다. 그래서 따라 사는 사람, 먼저 끼어드는 봇이 붙습니다.\n\n' +
          '이 봇은 AnomaPay의 "남들이 못 보는 계좌" 안에서 사고팝니다. 밖에서는 누가 샀는지 보이지 않습니다.\n\n' +
          '먼저 계좌를 만드세요. 가입도 이메일도 없습니다.' +
          (this.mode === 'practice' ? '\n\n지금은 연습 모드입니다. 실제 돈은 움직이지 않고, 가격은 지어낸 값입니다.' : ''),
        buttons: [[this.createAccountButton()]],
      },
    ];
  }

  async onText(userId: number, text: string): Promise<Reply[]> {
    const u = this.store.user(userId);
    if (!u.account) return this.onStart(userId);
    let intent = parseIntent(this.chain, text);
    if (intent.kind === 'unknown' && this.understand) {
      // The helper only names what was asked. The order still goes through the same limits and approval.
      intent = (await this.understand(text).catch(() => null)) ?? intent;
    }
    switch (intent.kind) {
      case 'buy':
        return this.offerBuy(u, intent.token, Number(intent.spend));
      case 'sell':
        return this.offerSell(u, intent.token, intent.fraction, 'user');
      case 'balance':
        return [await this.balance(u)];
      case 'deposit':
        return this.deposit(u);
      case 'withdraw':
        return [this.withdraw()];
      case 'rules':
        return [this.rules(u)];
      case 'tokens':
        return [this.tokenList()];
      case 'help':
        return [this.help()];
      case 'unknown':
        return [this.unknown(intent.reason, intent.word)];
    }
  }

  async onButton(userId: number, data: string): Promise<Reply[]> {
    const u = this.store.user(userId);
    const [action, a, b] = data.split(':');
    if (action === 'acct' && a === 'practice') return this.createPracticeAccount(u);
    if (!u.account) return this.onStart(userId);
    switch (action) {
      case 'menu':
        return [this.menu(u)];
      case 'bal':
        return [await this.balance(u)];
      case 'dep':
        return a === 'practice' ? this.practiceDeposit(u) : this.deposit(u);
      case 'wd':
        return [this.withdraw()];
      case 'tokens':
        return [this.tokenList()];
      case 'help':
        return [this.help()];
      case 'rules':
        return [this.rules(u)];
      case 'rule':
        return [this.ruleChoices(a as keyof Rules)];
      case 'set':
        return this.setRule(u, a as keyof Rules, b);
      case 'ok':
        return this.approve(u, a);
      case 'no':
        return this.cancel(u, a);
      case 'sell': {
        const token = findToken(this.chain, a);
        return token ? this.offerSell(u, token, 1, 'stop') : [{ text: '그 코인을 찾지 못했습니다.' }];
      }
      case 'keep':
        return [{ text: `${a}: 그대로 둡니다. 같은 알림은 다시 보내지 않습니다. 다시 사면 알림이 새로 켜집니다.` }];
      default:
        return [{ text: '이 버튼은 더 이상 쓸 수 없습니다.' }];
    }
  }

  // ---------- what the phone reports (mini app) ----------

  /** Called when the phone made the keys. The server receives the address and see-only keys, never the signing key. */
  onAccountCreated(userId: number, account: { payAddress: string; depositAddress: string; viewKeys: ViewKeys }): Reply[] {
    const u = this.store.update(userId, (x) => {
      x.account = {
        payAddress: account.payAddress,
        depositAddress: account.depositAddress,
        sealedViewKeys: this.sealer.seal(JSON.stringify(account.viewKeys)),
        createdAt: this.now(),
      };
      // A different account starts with an empty picture; the chain fills it in.
      x.cash = 0;
      x.positions = [];
      x.syncedAt = undefined;
      x.waitingTold = undefined;
      x.movedAt = undefined;
    });
    return [
      {
        text:
          '계좌가 만들어졌습니다.\n\n' +
          `주소: ${shortAddress(account.payAddress)}\n\n` +
          '돈을 옮길 수 있는 서명 열쇠는 이 폰에만 있습니다. 봇 서버가 가진 것은 "보기 전용" 열쇠뿐이라, 봇은 잔고를 볼 수는 있어도 돈을 옮길 수는 없습니다.\n\n' +
          '이제 돈을 넣어 보세요.',
        buttons: this.menu(u).buttons,
      },
    ];
  }

  /**
   * Called the moment AnomaPay takes an order the phone signed. AnomaPay then needs about a
   * minute to make the proof and put the trade on the chain. The phone is not needed for that:
   * the user may close the screen, and the bot reports the outcome when it sees it.
   */
  onOrderSent(userId: number, orderId: string): Reply[] {
    const order = this.store.order(orderId);
    if (!order || order.userId !== userId || order.status !== 'pending') return [];
    const held = this.store.user(userId).positions.find((p) => p.symbol === order.symbol)?.amount ?? 0;
    this.store.updateOrder(orderId, (o) => {
      o.status = 'sent';
      o.sentAt = this.now();
      o.before = held;
    });
    this.store.update(userId, (x) => {
      x.movedAt = this.now();
      // It is on its way, so a buy counts against today's limit at once.
      this.countBuy(x, order, +1);
    });
    return [
      {
        text:
          `${this.tag}${order.symbol} ${order.side === 'buy' ? '사는' : '파는'} 주문을 AnomaPay로 보냈습니다.\n\n` +
          'AnomaPay가 "누가 거래했는지"를 가리는 증명을 만들어 체인에 올리는 데 보통 1분쯤 걸립니다.\n\n' +
          '폰 화면은 닫아도 됩니다. 끝나면 여기로 알려 드립니다.',
      },
    ];
  }

  /** Called when the phone finished (or failed) a real order. */
  onOrderResult(userId: number, orderId: string, result: { ok: true; received: number; txHash?: string } | { ok: false; error: string; pending?: boolean }): Reply[] {
    const order = this.store.order(orderId);
    if (!order || order.userId !== userId) return [];
    if (order.status === 'filled' && !order.txHash && result.ok && result.txHash && TX_HASH.test(result.txHash)) {
      // The bot saw this order on the chain before the phone reported it. Only the link is new.
      this.store.updateOrder(orderId, (o) => (o.txHash = result.txHash));
      return [{ text: `거래 기록: https://bscscan.com/tx/${result.txHash}\n이 기록에는 무엇을 얼마나 바꿨는지만 남고, 누가 했는지는 남지 않습니다.` }];
    }
    if (order.status !== 'pending' && order.status !== 'sent') return [];
    const counted = order.status === 'sent';
    if (!result.ok && result.pending) {
      // AnomaPay took the request, but the phone could not learn how it ended. It may still go
      // through, so this is not called a failure, and the user is told not to order again yet.
      const held = this.store.user(userId).positions.find((p) => p.symbol === order.symbol)?.amount ?? 0;
      this.store.updateOrder(orderId, (o) => {
        o.status = 'unknown';
        o.sentAt ??= this.now();
        o.before ??= held;
      });
      this.store.update(userId, (x) => {
        x.movedAt = this.now();
        // It may well have gone through, so a buy counts against today's limit (once).
        if (!counted) this.countBuy(x, order, +1);
      });
      return [
        {
          text:
            `${order.symbol} 주문을 AnomaPay가 받았지만, 결과를 아직 확인하지 못했습니다.\n\n` +
            '지금 다시 주문하지 마세요. 같은 주문이 두 번 될 수 있습니다. 체인에 나타나면 여기로 알려 드립니다. "잔고"라고 보내면 체인에 실제로 있는 값을 볼 수 있습니다.',
        },
      ];
    }
    if (!result.ok) {
      this.store.updateOrder(orderId, (o) => (o.status = 'failed'));
      // AnomaPay itself said it failed: nothing was spent, so it no longer counts against the limit.
      if (counted) this.store.update(userId, (x) => this.countBuy(x, order, -1));
      return [{ text: `주문이 끝까지 가지 못했습니다.\n사유: ${result.error}\n\n잠시 뒤 "잔고"라고 보내면 체인에 실제로 있는 값을 보여 드립니다.` }];
    }
    return [this.fill(this.store.user(userId), order, result.received, result.txHash)];
  }

  /** Adds a buy to (or takes it back from) what was spent today. Sells do not count. */
  private countBuy(x: UserRecord, order: Order, sign: 1 | -1): void {
    if (order.side !== 'buy') return;
    const day = dayOf(this.now());
    const today = x.spent.day === day ? x.spent.amount : 0;
    x.spent = { day, amount: Math.max(0, today + sign * Number(order.sellAmount)) };
  }

  /**
   * Compares what the chain shows now with what the account held when each awaited order was
   * sent. This is how the user hears "bought" even if the phone screen was closed right after
   * signing. The amounts in the message are the chain's, not the phone's.
   */
  private settleAwaited(u: UserRecord, seen: Record<string, number>): Reply[] {
    const out: Reply[] = [];
    for (const order of this.store.awaited(u.id)) {
      const before = order.before ?? 0;
      const now = seen[order.symbol] ?? 0;
      const moved = order.side === 'buy' ? now - before : before - now;
      const least = (order.side === 'buy' ? Number(order.expected) : Number(order.sellAmount)) * 0.5;
      if (moved > 0 && moved >= least) {
        const received = order.side === 'buy' ? moved : Math.max(0, (seen[CASH_SYMBOL] ?? 0) - u.cash);
        out.push(this.fill(u, order, received, undefined, true));
      } else if (order.status === 'sent' && this.now() - (order.sentAt ?? 0) > SENT_ORDER_PATIENCE_MS) {
        this.store.updateOrder(order.id, (o) => (o.status = 'failed'));
        this.store.update(u.id, (x) => this.countBuy(x, order, -1));
        out.push({ text: `${order.symbol} 주문이 10분이 지나도 체인에 나타나지 않았습니다. 거래되지 않은 것으로 보고 주문을 닫았습니다. "잔고"라고 보내면 체인에 실제로 있는 값을 보여 드립니다.` });
      }
    }
    return out;
  }

  /**
   * The phone says it has just traded or sent money out. Used for one thing only: cash that
   * shows up in the next few minutes is proceeds or change, so it is not announced as a deposit.
   */
  onPhoneMoved(userId: number): void {
    if (this.store.user(userId).account) this.store.update(userId, (x) => (x.movedAt = this.now()));
  }

  // ---------- what the chain shows (live mode, read with the see-only keys) ----------

  /**
   * Called with the hidden account's balances as just read from the chain. The chain's amounts
   * replace whatever the bot believed, so a phone cannot make the bot show a balance that is not
   * there. Returns a notice when money arrived.
   */
  async onBalances(userId: number, seen: Record<string, number>): Promise<Reply[]> {
    const u = this.store.user(userId);
    if (!u.account) return [];
    // Orders on their way are checked first, against the balance as it was before this reading.
    const settled = this.settleAwaited(u, seen);
    const grew = Object.keys(seen).filter((s) => s !== CASH_SYMBOL && (seen[s] ?? 0) > (u.positions.find((p) => p.symbol === s)?.amount ?? 0));
    const prices = grew.length ? await this.prices.prices(grew).catch(() => ({}) as Record<string, number>) : {};
    const next = reconcile({ cash: u.cash, positions: u.positions }, seen, CASH_SYMBOL, (s) => prices[s]);
    this.store.update(userId, (x) => {
      x.cash = next.cash;
      x.positions = next.positions;
      x.syncedAt = this.now();
    });
    const moved = this.store.user(userId).movedAt;
    if (next.cashIn <= 0 || (moved !== undefined && this.now() - moved < QUIET_AFTER_MOVE_MS)) return settled;
    return [
      ...settled,
      {
        text: `남들이 못 보는 계좌에 ${cash(next.cashIn)} ${CASH_SYMBOL}가 들어왔습니다.\n\n쓸 수 있는 돈: ${cash(next.cash)} ${CASH_SYMBOL}\n\n이제 사 보세요. 예: 페페 30달러어치 사`,
      },
    ];
  }

  /** Called with the amount of cash sitting in the ordinary deposit address. Speaks once per arrival. */
  onDepositWaiting(userId: number, waiting: number): Reply[] {
    const u = this.store.user(userId);
    if (!u.account) return [];
    const told = waiting.toFixed(4);
    if (u.waitingTold === told) return [];
    this.store.update(userId, (x) => (x.waitingTold = told));
    if (waiting < 0.01) return [];
    return [
      {
        text:
          `입금 주소에 ${cash(waiting)} ${CASH_SYMBOL}가 도착했습니다.\n\n` +
          '아직은 보통 주소에 있어서 밖에서 보입니다. 아래 버튼을 눌러 남들이 못 보는 계좌로 옮기세요. 옮기는 서명은 폰에서만 할 수 있습니다.',
        buttons: this.miniAppUrl ? [[{ text: '남들이 못 보는 계좌로 옮기기', webApp: `${this.miniAppUrl}/?screen=deposit` }]] : undefined,
      },
    ];
  }

  // ---------- what the bot does on its own: watch and speak first ----------

  /** Run on a timer. Returns the alerts to send; it never sells by itself. */
  async checkStops(): Promise<Array<{ userId: number; reply: Reply }>> {
    const out: Array<{ userId: number; reply: Reply }> = [];
    for (const u of this.store.users()) {
      if (!u.account || u.positions.length === 0 || u.rules.stopLossPct === null) continue;
      const prices = await this.prices.prices(u.positions.map((p) => p.symbol));
      for (const hit of stopHits(u.rules, u.positions, (s) => prices[s])) {
        this.store.update(u.id, (x) => {
          const p = x.positions.find((q) => q.symbol === hit.symbol);
          if (p) p.alerted = true;
        });
        out.push({
          userId: u.id,
          reply: {
            text:
              `${this.tag}${hit.symbol} 가격이 산 값보다 ${percent(hit.changePct).replace('-', '')} 내렸습니다. (정해 둔 선: -${u.rules.stopLossPct}%)\n\n` +
              `보유: ${amount(hit.amount)}개\n` +
              `산 값 ${cash(hit.cost)} ${CASH_SYMBOL} → 지금 ${cash(hit.value)} ${CASH_SYMBOL}\n\n` +
              '팔까요? 누르기 전에는 아무것도 팔지 않습니다.',
            buttons: [[{ text: '전부 팔기', data: `sell:${hit.symbol}` }, { text: '그냥 두기', data: `keep:${hit.symbol}` }]],
          },
        });
      }
    }
    return out;
  }

  // ---------- screens ----------

  private createAccountButton(): Button {
    return this.miniAppUrl ? { text: '계좌 만들기', webApp: `${this.miniAppUrl}/?screen=create` } : { text: '계좌 만들기', data: 'acct:practice' };
  }

  private createPracticeAccount(u: UserRecord): Reply[] {
    if (u.account) return [this.menu(u)];
    if (this.mode !== 'practice') return [{ text: '실거래 계좌는 폰 화면에서 만들어야 합니다.', buttons: [[this.createAccountButton()]] }];
    const fresh = this.store.update(u.id, (x) => {
      x.account = { payAddress: '', depositAddress: '', sealedViewKeys: '', createdAt: this.now() };
    });
    return [
      {
        text:
          '[연습] 연습 계좌가 만들어졌습니다.\n\n' +
          '실제 계좌는 폰 화면에서 열쇠를 만들고, 서명 열쇠는 폰에만 남습니다. 지금은 열쇠 없이 흐름만 체험합니다.\n\n' +
          '이제 돈을 넣어 보세요.',
        buttons: this.menu(fresh).buttons,
      },
    ];
  }

  private menu(u: UserRecord): Reply {
    return {
      text:
        `${this.tag}무엇을 할까요?\n\n` +
        '이렇게 말하면 됩니다.\n' +
        '· 페페 30달러어치 사\n' +
        '· 페페 전부 팔아\n' +
        '· 잔고',
      buttons: [
        [{ text: '입금', data: 'dep' }, { text: '잔고', data: 'bal' }, { text: '출금', data: 'wd' }],
        [{ text: '살 수 있는 것', data: 'tokens' }, { text: '내 규칙', data: 'rules' }],
        ...(this.mode === 'live' && this.miniAppUrl ? [[{ text: '지갑 화면 열기', webApp: `${this.miniAppUrl}/` }]] : []),
      ],
    };
  }

  private help(): Reply {
    return {
      text:
        '쓸 수 있는 말\n\n' +
        '· 페페 30달러어치 사 — 주문 내용을 먼저 보여 주고, 승인을 눌러야 삽니다\n' +
        '· 페페 전부 팔아 / 절반 팔아 / 30% 팔아\n' +
        '· 잔고 — 가진 것과 손익\n' +
        '· 입금 — 돈 넣는 방법\n' +
        '· 출금 — 돈 꺼내는 방법\n' +
        '· 규칙 — 한 번·하루 한도와 손절 알림\n' +
        '· 목록 — 살 수 있는 코인과 주식 토큰\n\n' +
        '봇은 스스로 사고팔지 않습니다. 가격이 정해 둔 선까지 내리면 먼저 알려 주고, 팔지 말지는 직접 정합니다.',
    };
  }

  private unknown(reason: string, word?: string): Reply {
    const hint = '\n\n예: 페페 30달러어치 사 / 페페 전부 팔아 / 잔고';
    switch (reason) {
      case 'no-token':
        return { text: `${word ? `"${word}": ` : ''}AnomaPay 안에서 살 수 있는 목록에 없습니다. "목록"이라고 보내면 살 수 있는 것을 보여 드립니다.`, buttons: [[{ text: '살 수 있는 것', data: 'tokens' }]] };
      case 'not-tradable':
        return { text: `${word}: 보관과 송금만 되고, 지금은 AnomaPay 안에서 사고팔 수 없습니다.` };
      case 'cash-token':
        return { text: `${CASH_SYMBOL}는 사고파는 데 쓰는 돈입니다. 살 코인 이름을 말해 주세요.${hint}` };
      case 'no-amount':
        return { text: `얼마나 할지 알려 주세요.${hint}` };
      default:
        return { text: `무슨 뜻인지 모르겠습니다.${hint}` };
    }
  }

  private tokenList(): Reply {
    const all = tradableTokens(this.chain);
    const lines = GROUPS.map(([title, pick]) => `${title}\n${all.filter(pick).map((t) => t.symbol).join(', ')}`);
    return { text: `AnomaPay 안에서 사고팔 수 있는 것 (BNB Chain)\n\n${lines.join('\n\n')}\n\n값은 모두 ${CASH_SYMBOL}로 치릅니다.` };
  }

  private deposit(u: UserRecord): Reply[] {
    if (this.mode === 'practice') {
      return [
        {
          text: `[연습] 실제 입금 대신 연습용 돈을 넣습니다.\n\n실거래에서는 여기에 입금 주소가 나오고, 거래소나 지갑에서 ${CASH_SYMBOL}(BNB Chain)를 보내면 됩니다.`,
          buttons: [[{ text: `연습용 ${PRACTICE_GRANT} ${CASH_SYMBOL} 받기`, data: 'dep:practice' }]],
        },
      ];
    }
    return [
      {
        text:
          '입금 방법\n\n' +
          `1. 아래 주소로 ${CASH_SYMBOL}를 BNB Chain(BEP20) 네트워크로 보내세요. 거래소 출금이나 지갑 전송 모두 됩니다.\n` +
          '2. 도착하면 제가 먼저 알려 드립니다.\n' +
          '3. 알림의 버튼을 눌러 "남들이 못 보는 계좌로 옮기기"를 하면 끝입니다.\n\n' +
          '이 입금 주소는 보통 주소라서 밖에서 보입니다. 옮긴 뒤부터는 무엇을 사고파는지 보이지 않습니다.',
        buttons: this.miniAppUrl ? [[{ text: '입금 화면 열기', webApp: `${this.miniAppUrl}/?screen=deposit` }]] : undefined,
      },
      // The address alone in its own message, so it can be copied with one long press.
      { text: u.account?.depositAddress ?? '' },
    ];
  }

  private withdraw(): Reply {
    if (this.mode === 'practice') {
      return { text: '[연습] 연습 모드에는 꺼낼 실제 돈이 없습니다.\n\n실거래에서는 폰 화면에서 받는 주소와 수량을 넣고 승인합니다. 돈을 옮기는 서명 열쇠가 폰에만 있기 때문입니다.' };
    }
    return {
      text:
        '출금은 폰 화면에서 합니다. 돈을 옮기는 서명 열쇠가 폰에만 있기 때문입니다.\n\n' +
        '· 보통 지갑 주소(0x…)로 보내면 그 출금은 밖에서 보입니다.\n' +
        '· AnomaPay 계좌 주소로 보내면 누가 누구에게 보냈는지 보이지 않습니다.',
      buttons: this.miniAppUrl ? [[{ text: '출금 화면 열기', webApp: `${this.miniAppUrl}/?screen=withdraw` }]] : undefined,
    };
  }

  private practiceDeposit(u: UserRecord): Reply[] {
    if (this.mode !== 'practice') return this.deposit(u);
    const fresh = this.store.update(u.id, (x) => (x.cash += PRACTICE_GRANT));
    return [
      {
        text: `[연습] ${PRACTICE_GRANT} ${CASH_SYMBOL}가 들어왔습니다. 남들이 못 보는 계좌로 옮겼습니다.\n\n쓸 수 있는 돈: ${cash(fresh.cash)} ${CASH_SYMBOL}\n\n이제 사 보세요. 예: 페페 30달러어치 사`,
      },
    ];
  }

  private async balance(u: UserRecord): Promise<Reply> {
    if (this.mode === 'live') {
      // Ask the chain again first; if that fails, the last picture is shown with its age.
      // Wait a few seconds at most, so a slow indexer does not leave the chat hanging.
      await Promise.race([this.refresh?.(u.id).catch(() => undefined), new Promise((ok) => setTimeout(ok, 6000).unref?.())]);
      u = this.store.user(u.id);
      if (!u.syncedAt) return { text: '잔고를 아직 읽지 못했습니다. 잠시 뒤 다시 "잔고"라고 보내 주세요.' };
    }
    const prices = await this.prices.prices(u.positions.map((p) => p.symbol));
    let total = u.cash;
    const lines = [`${CASH_SYMBOL} ${cash(u.cash)}`];
    for (const p of [...u.positions].sort((a, b) => b.cost - a.cost)) {
      const px = prices[p.symbol];
      if (px === undefined) {
        lines.push(`${p.symbol} ${amount(p.amount)}개 · 가격을 못 가져왔습니다`);
        continue;
      }
      const value = p.amount * px;
      total += value;
      lines.push(
        p.cost > 0
          ? `${p.symbol} ${amount(p.amount)}개 · 지금 ${cash(value)} · 산 값 ${cash(p.cost)} · ${percent((value / p.cost - 1) * 100)}`
          : `${p.symbol} ${amount(p.amount)}개 · 지금 ${cash(value)}`,
      );
    }
    const age = this.mode === 'live' && u.syncedAt && this.now() - u.syncedAt > 120_000 ? `\n\n(${Math.round((this.now() - u.syncedAt) / 60_000)}분 전에 읽은 값입니다)` : '';
    return { text: `${this.tag}잔고\n\n${lines.join('\n')}\n\n합계 ${cash(total)} ${CASH_SYMBOL}${age}` };
  }

  private rules(u: UserRecord): Reply {
    const r = u.rules;
    const limit = (v: number | null) => (v === null ? '제한 없음' : `${cash(v)} ${CASH_SYMBOL}`);
    return {
      text:
        '내 규칙\n\n' +
        `한 번에 살 수 있는 돈: ${limit(r.maxPerTrade)}\n` +
        `하루에 살 수 있는 돈: ${limit(r.maxPerDay)}\n` +
        `손절 알림: ${r.stopLossPct === null ? '꺼짐' : `산 값보다 ${r.stopLossPct}% 내리면 알림`}\n\n` +
        '한도를 넘는 주문은 봇이 받지 않습니다. 바꿀 항목을 누르세요.',
      buttons: [[{ text: '한 번 한도', data: 'rule:maxPerTrade' }, { text: '하루 한도', data: 'rule:maxPerDay' }, { text: '손절 선', data: 'rule:stopLossPct' }]],
    };
  }

  private ruleChoices(rule: keyof Rules): Reply {
    const pick = (values: number[], unit: string, off: string): Button[][] => [
      values.map((v) => ({ text: `${v}${unit}`, data: `set:${rule}:${v}` })),
      [{ text: off, data: `set:${rule}:off` }],
    ];
    if (rule === 'maxPerTrade') return { text: `한 번에 최대 얼마까지 살 수 있게 할까요? (${CASH_SYMBOL})`, buttons: pick([30, 50, 100, 300], '', '제한 없음') };
    if (rule === 'maxPerDay') return { text: `하루에 최대 얼마까지 살 수 있게 할까요? (${CASH_SYMBOL})`, buttons: pick([100, 300, 500, 1000], '', '제한 없음') };
    if (rule === 'stopLossPct') return { text: '산 값보다 몇 % 내리면 알려 드릴까요?', buttons: pick([5, 10, 20, 30], '%', '알림 끄기') };
    return { text: '이 버튼은 더 이상 쓸 수 없습니다.' };
  }

  private setRule(u: UserRecord, rule: keyof Rules, raw: string | undefined): Reply[] {
    if (!['maxPerTrade', 'maxPerDay', 'stopLossPct'].includes(rule)) return [{ text: '이 버튼은 더 이상 쓸 수 없습니다.' }];
    const value = raw === 'off' ? null : Number(raw);
    if (value !== null && !(value > 0 && value <= 1_000_000)) return [{ text: '이 버튼은 더 이상 쓸 수 없습니다.' }];
    const fresh = this.store.update(u.id, (x) => {
      x.rules[rule] = value;
    });
    return [{ ...this.rules(fresh), text: `바꿨습니다.\n\n${this.rules(fresh).text}` }];
  }

  // ---------- orders ----------

  private spentToday(u: UserRecord): number {
    return u.spent.day === dayOf(this.now()) ? u.spent.amount : 0;
  }

  private async offerBuy(u: UserRecord, token: TokenInfo, spend: number): Promise<Reply[]> {
    if (!(spend > 0)) return [this.unknown('no-amount')];
    const check = checkBuy(u.rules, spend, this.spentToday(u), u.cash);
    if (!check.ok) {
      if (check.rule === 'balance') {
        return [{ text: `돈이 모자랍니다. 쓸 수 있는 돈은 ${cash(check.limit)} ${CASH_SYMBOL}인데, 주문은 ${cash(spend)} ${CASH_SYMBOL}입니다.\n주문을 넣지 않았습니다.`, buttons: [[{ text: '입금', data: 'dep' }]] }];
      }
      const what =
        check.rule === 'maxPerTrade'
          ? `한 번에 ${cash(check.limit)} ${CASH_SYMBOL}까지만 사도록 정해 두셨습니다. 지금 주문은 ${cash(spend)} ${CASH_SYMBOL}입니다.`
          : `하루에 ${cash(check.limit)} ${CASH_SYMBOL}까지만 사도록 정해 두셨습니다. 오늘 이미 ${cash(this.spentToday(u))} ${CASH_SYMBOL}를 썼고, 이 주문까지 하면 ${cash(check.wanted)} ${CASH_SYMBOL}가 됩니다.`;
      return [{ text: `${what}\n주문을 넣지 않았습니다.`, buttons: [[{ text: '내 규칙', data: 'rules' }]] }];
    }
    const px = (await this.prices.prices([token.symbol]))[token.symbol];
    if (px === undefined) return [{ text: `${token.symbol}의 가격을 가져오지 못했습니다. 잠시 뒤 다시 해 보세요.` }];
    const expected = spend / px;
    const order = this.newOrder(u.id, 'buy', token.symbol, spend, expected, 'user');
    return [
      {
        text:
          `${this.tag}주문 확인\n\n` +
          `살 것: ${token.symbol} (${token.name})\n` +
          `쓸 돈: ${cash(spend)} ${CASH_SYMBOL}\n` +
          `받을 양(예상): 약 ${amount(expected)}개\n` +
          `가격: 1개 ≈ ${price(px)} ${CASH_SYMBOL}\n\n` +
          '승인을 눌러야 삽니다. 60초 뒤에는 이 주문이 사라집니다.',
        buttons: [this.approveButtons(order)],
      },
    ];
  }

  private async offerSell(u: UserRecord, token: TokenInfo, fraction: number, reason: Order['reason']): Promise<Reply[]> {
    const held = u.positions.find((p) => p.symbol === token.symbol);
    if (!held || held.amount <= 0) return [{ text: `${token.symbol} 보유분이 없습니다.` }];
    const px = (await this.prices.prices([token.symbol]))[token.symbol];
    if (px === undefined) return [{ text: `${token.symbol}의 가격을 가져오지 못했습니다. 잠시 뒤 다시 해 보세요.` }];
    const sellAmount = held.amount * fraction;
    const expected = sellAmount * px;
    const cost = held.cost * fraction;
    const order = this.newOrder(u.id, 'sell', token.symbol, sellAmount, expected, reason);
    return [
      {
        text:
          `${this.tag}주문 확인\n\n` +
          `팔 것: ${token.symbol} ${amount(sellAmount)}개${fraction < 1 ? ` (가진 것의 ${Math.round(fraction * 100)}%)` : ' (전부)'}\n` +
          `받을 돈(예상): 약 ${cash(expected)} ${CASH_SYMBOL}\n` +
          (cost > 0 ? `산 값: ${cash(cost)} ${CASH_SYMBOL} → 손익 ${percent((expected / cost - 1) * 100)}\n\n` : '\n') +
          '승인을 눌러야 팝니다. 60초 뒤에는 이 주문이 사라집니다.',
        buttons: [this.approveButtons(order)],
      },
    ];
  }

  private newOrder(userId: number, side: Order['side'], symbol: string, sellAmount: number, expected: number, reason: Order['reason']): Order {
    const now = this.now();
    const order: Order = { id: newOrderId(), userId, side, symbol, sellAmount: String(sellAmount), expected: String(expected), status: 'pending', reason, createdAt: now, expiresAt: now + ORDER_LIFETIME_MS };
    this.store.putOrder(order);
    return order;
  }

  /** Practice: approve right in the chat. Live: approval opens the phone screen that holds the signing key. */
  private approveButtons(order: Order): Button[] {
    const approve: Button = this.mode === 'live' && this.miniAppUrl ? { text: '승인', webApp: `${this.miniAppUrl}/?order=${order.id}` } : { text: '승인', data: `ok:${order.id}` };
    return [approve, { text: '취소', data: `no:${order.id}` }];
  }

  private pendingOrder(u: UserRecord, orderId: string | undefined): Order | Reply {
    const order = orderId ? this.store.order(orderId) : undefined;
    if (!order || order.userId !== u.id) return { text: '이 주문을 찾지 못했습니다.' };
    if (order.status !== 'pending') return { text: '이미 처리된 주문입니다.' };
    if (this.now() > order.expiresAt) {
      this.store.updateOrder(order.id, (o) => (o.status = 'expired'));
      return { text: '60초가 지나 주문이 사라졌습니다. 가격이 바뀌었을 수 있으니 다시 말해 주세요.' };
    }
    return order;
  }

  private async approve(u: UserRecord, orderId: string | undefined): Promise<Reply[]> {
    const order = this.pendingOrder(u, orderId);
    if ('text' in order) return [order];
    if (this.mode === 'live') return [{ text: '실거래 승인은 폰 화면에서 합니다. 주문 메시지의 승인 버튼을 눌러 주세요.' }];

    // Practice fill: at the practice price of this moment, checked against the rules once more.
    const px = (await this.prices.prices([order.symbol]))[order.symbol];
    if (px === undefined) return [{ text: `${order.symbol}의 가격을 가져오지 못했습니다. 잠시 뒤 다시 해 보세요.` }];
    if (order.side === 'buy') {
      const spend = Number(order.sellAmount);
      const check = checkBuy(u.rules, spend, this.spentToday(u), u.cash);
      if (!check.ok) {
        this.store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
        return [{ text: '주문을 보여 드린 뒤에 잔고나 규칙이 바뀌어 이 주문은 넣지 않았습니다.' }];
      }
      return [this.fill(u, order, spend / px)];
    }
    return [this.fill(u, order, Number(order.sellAmount) * px)];
  }

  private cancel(u: UserRecord, orderId: string | undefined): Reply[] {
    const order = this.pendingOrder(u, orderId);
    if ('text' in order) return [order];
    this.store.updateOrder(order.id, (o) => (o.status = 'cancelled'));
    return [{ text: '취소했습니다. 아무것도 사고팔지 않았습니다.' }];
  }

  /** Books a finished order. `received` is what came back: tokens for a buy, cash for a sell. */
  /** `onChain`: the bot itself saw the trade in the account, so the balance already includes it. */
  private fill(u: UserRecord, order: Order, received: number, txHash?: string, onChain = false): Reply {
    const sold = Number(order.sellAmount);
    // A sent or unknown order was already counted against today's limit when it was sent.
    const counted = order.status === 'sent' || order.status === 'unknown';
    const hash = txHash && TX_HASH.test(txHash) ? txHash : undefined;
    this.store.updateOrder(order.id, (o) => {
      o.status = 'filled';
      if (hash) o.txHash = hash;
    });
    const fresh = this.store.update(u.id, (x) => {
      if (this.mode === 'live') x.movedAt = this.now();
      if (!counted) this.countBuy(x, order, +1);
      // Live: the balance itself is not taken from the phone's word. It changes when the chain shows it.
      if (this.mode === 'live') return;
      if (order.side === 'buy') {
        x.cash -= sold;
        x.positions = applyFill(x.positions, { side: 'buy', symbol: order.symbol, amount: received, cash: sold });
      } else {
        x.cash += received;
        x.positions = applyFill(x.positions, { side: 'sell', symbol: order.symbol, amount: sold, cash: received });
      }
    });
    // A link anyone can open: the public record shows what was swapped, and no wallet of the user's.
    const proof = hash ? `\n\n거래 기록: https://bscscan.com/tx/${hash}\n이 기록에는 무엇을 얼마나 바꿨는지만 남고, 누가 했는지는 남지 않습니다.` : '';
    const left = (label: string) =>
      onChain
        ? '\n\n체인에서 확인했습니다. "잔고"라고 보내면 지금 가진 것을 보여 드립니다.'
        : this.mode === 'live'
          ? '\n\n잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.'
          : `\n${label}: ${cash(fresh.cash)} ${CASH_SYMBOL}`;
    if (order.side === 'buy') {
      return { text: `${this.tag}샀습니다.\n\n${order.symbol} ${amount(received)}개 (${cash(sold)} ${CASH_SYMBOL})${left('남은 돈')}${proof}` };
    }
    return { text: `${this.tag}팔았습니다.\n\n${order.symbol} ${amount(sold)}개 → ${cash(received)} ${CASH_SYMBOL}${left('쓸 수 있는 돈')}${proof}` };
  }
}
