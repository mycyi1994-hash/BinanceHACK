// The phone screens. Inside Telegram they open from the bot's buttons; in an ordinary browser
// the same screens work on their own, without any bot, as a small private-trading wallet.
// One rule shapes all of it: the key that can move money is made here, stays here, signs here.
import { initSdk } from '@anomaorg/anoma-app-sdk';
import { bytesToHex, hexToBytes, type Hex } from 'viem';
import { newSeed } from '../../src/core/account';
import { seedToWords, wordsToSeed } from '../../src/core/backup';
import { PendingError } from '../../src/core/anomapay';
import { type ChainSettings, type TokenInfo, CASH_SYMBOL, exactUnits, fromUnits, parseAmount, tradableTokens } from '../../src/core/config';
import { DexScreenerPrices } from '../../src/core/market';
import { quoteIsFresh } from '../../src/core/swap';
import { parseDestination } from '../../src/core/transfer';
import { type OrderView, type Prepared, executeOrder, prepareOrder } from './live';
import './style.css';
import { type Kept, api, inTelegram, keep, recall, tg } from './telegram';
import { type Balances, type Step, Wallet, diagnostics, explain, log } from './wallet';

const SEED_KEY = 'seed-v1';
const app = document.getElementById('app')!;
const params = new URLSearchParams(location.search);

let wallet: Wallet | null = null;
let kept: Kept = 'browser';
let balances: Balances | null = null;

// ---------- small helpers ----------

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const short = (a: string) => `${a.slice(0, 8)}…${a.slice(-8)}`;
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const on = (id: string, fn: () => void | Promise<void>) => document.getElementById(id)?.addEventListener('click', () => void fn());
const banner = inTelegram
  ? ''
  : '<div class="banner">봇 없이 브라우저에서 연 화면입니다. 실제 AnomaPay와 연결되며, 열쇠는 이 브라우저에만 저장됩니다. 시험용이니 큰돈은 넣지 마세요.</div>';
const back = '<p><a href="#" id="back" class="link">‹ 뒤로</a></p>';

function show(html: string, withBack = false): void {
  app.innerHTML = banner + (withBack ? back : '') + html;
  if (withBack) on('back', home);
}

async function copy(text: string, buttonId: string): Promise<void> {
  const b = el<HTMLButtonElement>(buttonId);
  try {
    await navigator.clipboard.writeText(text);
    b.textContent = '복사했습니다';
  } catch {
    // Some in-app browsers refuse the clipboard: show the text so it can be selected by hand.
    b.insertAdjacentHTML('afterend', `<textarea class="mono" rows="4" readonly>${esc(text)}</textarea>`);
  }
}

const KEPT_TEXT: Record<Kept, string> = {
  secure: '이 폰의 보안 저장소 (iOS 키체인 / Android 키스토어)',
  device: '이 기기의 텔레그램 저장소',
  browser: '이 브라우저의 저장소',
};

/**
 * AnomaPay took a request but did not say how it ended. Nothing can be tried again from here:
 * the only thing to do is look at the balance later.
 */
function pendingScreen(): void {
  show(`
    <h1>결과 확인 중</h1>
    <p>AnomaPay가 요청을 받았지만, 결과를 아직 알려 주지 않았습니다.</p>
    <p class="error">같은 것을 다시 하지 마세요. 두 번 될 수 있습니다.</p>
    <p class="hint">몇 분 뒤 처음 화면에서 잔고를 확인해 주세요. 됐다면 잔고가 바뀌어 있고, 안 됐다면 그대로입니다.</p>
    <button id="gohome">처음 화면으로</button>
    <button id="tolog" class="secondary">진단 기록 보기</button>`);
  on('gohome', home);
  on('tolog', logScreen);
}

/**
 * Runs a money step: locks the button, shows each stage, and on failure says why in one sentence.
 * `moved`: the step trades or sends money out (not a deposit); see nudgeBot.
 */
async function run(buttonId: string, work: (step: Step) => Promise<string>, moved = true): Promise<void> {
  const button = el<HTMLButtonElement>(buttonId);
  const line = el<HTMLParagraphElement>('status');
  button.disabled = true;
  line.className = 'hint';
  // The line says what is happening now. Once a step says how long it usually takes, the seconds
  // are counted next to it, so a long wait is never a frozen screen.
  let text = '';
  let since = 0;
  let expect = 0;
  const paint = () => {
    if (!since) return void (line.textContent = `${text}…`);
    const waited = Math.round((Date.now() - since) / 1000);
    line.textContent = `${text}… ${waited}초 지남 · 보통 ${expect}초쯤${waited > expect * 2 + 30 ? ' (평소보다 오래 걸리고 있습니다)' : ''}`;
  };
  const clock = setInterval(paint, 1000);
  const step: Step = (t, expectSeconds) => {
    text = t;
    if (expectSeconds !== undefined) {
      since = expectSeconds > 0 ? Date.now() : 0;
      expect = expectSeconds;
    }
    paint();
  };
  try {
    const said = await work(step);
    clearInterval(clock);
    // An empty answer means the work already showed its own closing screen.
    if (said) {
      line.textContent = said;
      line.className = 'good';
    }
  } catch (e) {
    clearInterval(clock);
    log(`failed: ${e instanceof Error ? `${e.name}: ${e.message}` : String(e)}`);
    if (e instanceof PendingError) {
      // It may still go through: the bot is told to look at the chain, and this screen is left,
      // so the same thing cannot be sent twice from it.
      void nudgeBot(moved);
      return pendingScreen();
    }
    line.className = 'error';
    line.innerHTML = `${esc(explain(e))}<br><a href="#" id="tolog" class="link">진단 기록 보기</a>`;
    on('tolog', logScreen);
    button.disabled = false;
  }
}

async function load(): Promise<{ chain: ChainSettings; bal: Balances }> {
  const chain = await wallet!.chain();
  balances = await wallet!.balances();
  return { chain, bal: balances };
}

/**
 * Tells the bot (when there is one) that the hidden balance changed, so the chat catches up.
 * `moved`: this was a trade or a send, not a deposit, so cash that shows up next is not a deposit either.
 */
const nudgeBot = (moved: boolean) => (inTelegram ? api('/api/sync', { moved }).catch(() => undefined) : undefined);

// ---------- no account yet ----------

async function createScreen(): Promise<void> {
  // The bot may already watch an account made on another phone (or before the app was reinstalled).
  const known = inTelegram ? (await api<{ hasAccount?: boolean; payAddress?: string | null }>('/api/me').catch(() => null))?.data : null;
  if (known?.hasAccount && known.payAddress) {
    show(`
      <h1>이미 계좌가 있습니다</h1>
      <p>이 텔레그램 계정의 봇은 이미 계좌 하나를 보고 있습니다. 그런데 이 폰에는 그 계좌의 열쇠가 없습니다 (폰을 바꿨거나 앱을 다시 설치한 경우입니다).</p>
      <div class="card"><div class="row"><span>봇이 보는 계좌</span><span class="mono">${esc(short(known.payAddress))}</span></div></div>
      <button id="restore">백업 단어로 되찾기</button>
      <button id="go" class="secondary">새 계좌 만들기</button>
      <p class="hint">새로 만들면 봇은 전 계좌를 더 이상 보지 않습니다. 전 계좌에 돈이 있다면 그 계좌의 백업 단어로만 꺼낼 수 있습니다.</p>`);
    on('restore', restoreScreen);
    // The person read the warning on this screen, so the bot is told to switch accounts.
    on('go', () => openWallet(newSeed(), true, true));
    return;
  }
  show(`
    <h1>계좌 만들기</h1>
    <p>이 폰에서 열쇠를 만듭니다. 가입, 이메일, 심사는 없습니다.</p>
    <div class="card"><ul class="plain">
      <li><b>폰에만 남는 것</b> · 돈을 옮기는 서명 열쇠</li>
      <li><b>봇에게 가는 것</b> · 계좌 주소와 보기 전용 열쇠</li>
    </ul></div>
    <p class="hint">봇은 잔고를 보고 알려 줄 수는 있지만, 돈을 옮길 수는 없습니다.</p>
    <button id="go">계좌 만들기</button>
    <button id="restore" class="secondary">백업 단어로 되찾기</button>`);
  on('go', () => openWallet(newSeed(), true));
  on('restore', restoreScreen);
}

function restoreScreen(): void {
  show(`
    <h1>계좌 되찾기</h1>
    <p>백업해 둔 24개 단어를 순서대로 넣어 주세요.</p>
    ${wallet ? '<p class="error">되찾으면 이 폰에 지금 있는 계좌의 열쇠는 지워집니다. 그 계좌에 돈이 있다면 먼저 그 계좌의 백업 단어를 적어 두세요.</p><button id="seewords" class="secondary small">지금 계좌의 백업 단어 보기</button>' : ''}
    <textarea id="words" rows="5" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="단어 24개"></textarea>
    <p id="status" class="hint"></p>
    <button id="go">되찾기</button>
    <button id="cancel" class="secondary">취소</button>`);
  on('cancel', () => (wallet ? home() : createScreen()));
  on('seewords', backupScreen);
  on('go', async () => {
    const seed = wordsToSeed(el<HTMLTextAreaElement>('words').value);
    if (!seed) {
      el('status').className = 'error';
      el('status').textContent = '단어가 맞지 않습니다. 24개인지, 철자와 순서가 맞는지 확인해 주세요.';
      return;
    }
    await openWallet(seed, true, false, true);
  });
}

async function openWallet(seed: Uint8Array<ArrayBuffer>, fresh: boolean, replace = false, restored = false): Promise<void> {
  if (fresh) kept = await keep(SEED_KEY, bytesToHex(seed));
  wallet = new Wallet(seed);
  if (!(await linkBot(replace))) return;
  if (fresh) return createdScreen(restored);
  await home();
}

/**
 * Tells the bot which account this phone holds (address and see-only keys). Returns false when the
 * bot already watches a different account: then the person chooses, and nothing is replaced silently.
 */
async function linkBot(replace = false): Promise<boolean> {
  if (!inTelegram) return true;
  const { status, data } = await api<{ payAddress?: string }>('/api/account', { ...wallet!.forServer(), replace });
  if (status === 200) return true;
  if (status !== 409) {
    log(`bot did not accept the account: HTTP ${status}`);
    return true;
  }
  show(`
    <h1>봇이 다른 계좌를 보고 있습니다</h1>
    <p>이 텔레그램 계정의 봇에는 이미 다른 계좌가 연결되어 있습니다.</p>
    <div class="card">
      <div class="row"><span>봇이 보는 계좌</span><span class="mono">${esc(short(data.payAddress ?? ''))}</span></div>
      <div class="row"><span>이 폰의 계좌</span><span class="mono">${esc(short(wallet!.payAddress))}</span></div>
    </div>
    <p>전에 쓰던 계좌에 돈이 있다면, 그 계좌의 백업 단어로 되찾으세요. 이 폰의 계좌로 바꾸면 봇은 전 계좌를 더 이상 보지 않습니다 (전 계좌의 돈은 그 백업 단어로만 꺼낼 수 있습니다).</p>
    <button id="restore">백업 단어로 전 계좌 되찾기</button>
    <button id="replace" class="secondary">이 폰의 계좌로 바꾸기</button>`);
  on('restore', restoreScreen);
  on('replace', async () => {
    if (await linkBot(true)) await home();
  });
  return false;
}

function createdScreen(restored = false): void {
  show(`
    <h1>${restored ? '계좌를 되찾았습니다' : '계좌가 만들어졌습니다'}</h1>
    <div class="card">
      <div class="row"><span>계좌 주소</span><span class="mono" id="address">${esc(short(wallet!.payAddress))}</span></div>
      <div class="row"><span>서명 열쇠</span><span>${KEPT_TEXT[kept]}</span></div>
    </div>
    ${kept === 'secure' ? '' : '<p class="hint">이 기기는 보안 저장소를 쓸 수 없어 일반 저장소에 두었습니다.</p>'}
    ${
      restored
        ? '<p>같은 계좌가 이 폰에 돌아왔습니다. 백업 단어는 계속 잘 보관해 주세요.</p>'
        : '<p><b>먼저 백업 단어를 적어 두세요.</b> 폰을 잃어버리거나 앱을 지우면, 이 단어 없이는 돈을 꺼낼 수 없습니다.</p><button id="backup">백업 단어 보기</button>'
    }
    <button id="later" class="${restored ? '' : 'secondary'}">${inTelegram ? '채팅으로 돌아가기' : restored ? '계좌 열기' : '나중에 하기'}</button>`);
  on('backup', backupScreen);
  on('later', () => (inTelegram ? tg?.close() : home()));
}

// ---------- home ----------

async function home(): Promise<void> {
  const w = wallet!;
  show(`
    <h1>남들이 못 보는 계좌</h1>
    <div class="card" id="balances"><p class="hint">잔고 읽는 중…</p></div>
    <div class="grid">
      <button id="deposit">입금</button>
      <button id="trade">사고팔기</button>
      <button id="withdraw">출금</button>
    </div>
    <div class="card">
      <div class="row"><span>계좌 주소</span><span class="mono">${esc(short(w.payAddress))}</span></div>
      <button id="copyaddr" class="secondary small">계좌 주소 복사</button>
    </div>
    <button id="refresh" class="secondary">새로 고침</button>
    <button id="backup" class="secondary">백업 단어 보기</button>
    <p><a href="#" id="tolog" class="link">진단 기록</a></p>`);
  on('deposit', depositScreen);
  on('trade', () => tradeScreen());
  on('withdraw', withdrawScreen);
  on('copyaddr', () => copy(w.payAddress, 'copyaddr'));
  on('refresh', home);
  on('backup', backupScreen);
  on('tolog', logScreen);

  const box = el('balances');
  try {
    const { chain, bal } = await load();
    const held = [...bal.bySymbol.entries()].filter(([, v]) => v > 0n);
    const prices = await new DexScreenerPrices(chain).prices(held.map(([s]) => s)).catch(() => ({}) as Record<string, number>);
    let total = 0;
    // A coin whose price could not be fetched is left out of the total, and the total says so.
    const unpriced = held.some(([s]) => s !== CASH_SYMBOL && !prices[s]);
    const rows = held
      .sort(([a], [b]) => (a === CASH_SYMBOL ? -1 : b === CASH_SYMBOL ? 1 : a.localeCompare(b)))
      .map(([symbol, units]) => {
        const token = w.token(chain, symbol);
        const value = Number(exactUnits(units, token.decimals)) * (symbol === CASH_SYMBOL ? 1 : (prices[symbol] ?? 0));
        total += value;
        const worth = symbol === CASH_SYMBOL || !prices[symbol] ? '' : ` <span class="hint">≈ ${value.toFixed(2)} ${CASH_SYMBOL}</span>`;
        return `<div class="row"><span>${esc(symbol)}</span><span>${fromUnits(units, token.decimals, 6)}${worth}</span></div>`;
      });
    box.innerHTML =
      (rows.length ? rows.join('') + `<div class="row total"><span>${unpriced ? '합계 (시세를 못 받은 코인 제외)' : '합계'}</span><span>≈ ${total.toFixed(2)} ${CASH_SYMBOL}</span></div>` : '<p>아직 비어 있습니다. 입금부터 해 보세요.</p>') +
      (bal.synced ? '' : '<p class="hint">AnomaPay가 이 계좌의 기록을 아직 모으는 중입니다. 20초쯤 뒤에 새로 고침 해 주세요.</p>') +
      (bal.settling ? '<p class="hint">방금 한 거래가 아직 반영되는 중입니다. 잠시 뒤 새로 고침 해 주세요.</p>' : '');
  } catch (e) {
    log(`failed: ${String(e)}`);
    box.innerHTML = `<p class="error">${esc(explain(e))}</p>`;
  }
}

/** Shown after money moved: says what happened and starts the next step from fresh balances. */
function doneScreen(message: string, againText: string, again: () => void | Promise<void>): void {
  show(`
    <h1>끝났습니다</h1>
    <p class="good">${esc(message)}</p>
    <p class="hint">잔고에는 체인에서 확인되는 대로 반영됩니다. 보통 1분 안입니다.</p>
    <button id="again">${esc(againText)}</button>
    <button id="gohome" class="secondary">처음 화면으로</button>`);
  on('again', again);
  on('gohome', home);
}

// ---------- deposit ----------

async function depositScreen(): Promise<void> {
  const w = wallet!;
  show(
    `
    <h1>입금</h1>
    <h2>방법 1 · 거래소나 지갑에서 보내기</h2>
    <p>아래 주소로 <b>${CASH_SYMBOL}</b>를 <b>BNB Chain(BEP20)</b> 네트워크로 보내세요. 도착하면 이 화면에서 남들이 못 보는 계좌로 옮깁니다.</p>
    <div class="card">
      <div class="mono wrap">${esc(w.depositAccount.address)}</div>
      <button id="copydep" class="secondary small">입금 주소 복사</button>
    </div>
    <div class="card" id="waiting"><p class="hint">도착한 돈 확인 중…</p></div>
    <p id="status" class="hint"></p>
    <button id="move" disabled>남들이 못 보는 계좌로 옮기기</button>
    <button id="recheck" class="secondary">다시 확인</button>
    <h2>방법 2 · AnomaPay를 이미 쓰고 있다면</h2>
    <p>AnomaPay 앱의 보내기에서 아래 계좌 주소로 보내면, 옮기는 단계 없이 바로 들어옵니다.</p>
    <button id="copyaddr" class="secondary small">계좌 주소 복사</button>`,
    true,
  );
  on('copydep', () => copy(w.depositAccount.address, 'copydep'));
  on('copyaddr', () => copy(w.payAddress, 'copyaddr'));
  on('recheck', depositScreen);

  const box = el('waiting');
  try {
    const chain = await w.chain();
    const token = w.token(chain, CASH_SYMBOL);
    const state = await w.waiting(token);
    const needsApproval = state.allowance < state.tokenBalance;
    const needsGas = needsApproval && state.gasBalance < state.approvalCost;
    box.innerHTML =
      `<div class="row"><span>도착한 돈</span><span>${fromUnits(state.tokenBalance, token.decimals, 6)} ${CASH_SYMBOL}</span></div>` +
      (needsApproval ? `<div class="row"><span>수수료용 BNB</span><span>${fromUnits(state.gasBalance, 18, 8)} (필요: 약 ${fromUnits(state.approvalCost, 18, 8)})</span></div>` : '');
    if (state.tokenBalance === 0n) {
      el('status').textContent = '아직 도착한 돈이 없습니다. 보낸 뒤 1분쯤 지나 "다시 확인"을 눌러 주세요.';
      return;
    }
    if (needsGas) {
      // The one on-chain step the deposit address itself must pay for. A bot can cover it; without one, the user sends a little BNB.
      const helped = inTelegram ? (await api<{ ok?: boolean }>('/api/gas', {})).data.ok === true : false;
      el('status').innerHTML = helped
        ? '처음 한 번 필요한 수수료(BNB)를 봇이 보내 드렸습니다. 30초쯤 뒤 "다시 확인"을 눌러 주세요.'
        : `처음 한 번만, 이 입금 주소에 수수료로 쓸 <b>BNB가 아주 조금</b> 필요합니다. 같은 주소로 BNB를 ${fromUnits(state.approvalCost * 2n, 18, 6)}개 이상(몇 원어치) 보낸 뒤 "다시 확인"을 눌러 주세요.`;
      return;
    }
    const button = el<HTMLButtonElement>('move');
    button.disabled = false;
    button.addEventListener('click', () =>
      void run('move', async (step) => {
        const done = await w.deposit(token, state.tokenBalance, step);
        void nudgeBot(false);
        doneScreen(
          `${fromUnits(state.tokenBalance, token.decimals, 6)} ${CASH_SYMBOL}가 남들이 못 보는 계좌에 들어갔습니다.${done.txHash ? ` (기록 ${short(done.txHash)})` : ''}`,
          '사고팔기',
          () => tradeScreen(),
        );
        return '';
      }, false),
    );
  } catch (e) {
    log(`failed: ${String(e)}`);
    box.innerHTML = `<p class="error">${esc(explain(e))}</p>`;
  }
}

// ---------- trade ----------

async function tradeScreen(side: 'buy' | 'sell' = 'buy'): Promise<void> {
  const w = wallet!;
  show('<h1>사고팔기</h1><p class="hint">목록 읽는 중…</p>', true);
  let chain: ChainSettings;
  let bal: Balances;
  try {
    ({ chain, bal } = await load());
  } catch (e) {
    return show(`<h1>사고팔기</h1><p class="error">${esc(explain(e))}</p>`, true);
  }
  const cash = w.token(chain, CASH_SYMBOL);
  const list = tradableTokens(chain).filter((t) => t.symbol !== CASH_SYMBOL && (side === 'buy' || (bal.bySymbol.get(t.symbol) ?? 0n) > 0n));
  const have = (t: TokenInfo) => bal.bySymbol.get(t.symbol) ?? 0n;
  show(
    `
    <h1>사고팔기</h1>
    <div class="tabs"><button id="tbuy" class="${side === 'buy' ? '' : 'secondary'}">사기</button><button id="tsell" class="${side === 'sell' ? '' : 'secondary'}">팔기</button></div>
    ${
      list.length === 0
        ? '<p>팔 수 있는 코인이 없습니다.</p>'
        : `<label>${side === 'buy' ? '살 것' : '팔 것'}<select id="token">${list.map((t) => `<option value="${esc(t.symbol)}">${esc(t.symbol)} · ${esc(t.name)}</option>`).join('')}</select></label>
    <label>${side === 'buy' ? `쓸 돈 (${CASH_SYMBOL})` : '팔 양'}<input id="amount" inputmode="decimal" placeholder="${side === 'buy' ? '예: 3' : '수량'}"></label>
    <p class="hint" id="avail"></p>
    ${side === 'sell' ? '<button id="all" class="secondary small">전부</button>' : ''}
    <div class="card" id="quote" hidden></div>
    <p id="status" class="hint"></p>
    <button id="price">가격 받기</button>
    <button id="approve" hidden>승인하고 거래하기</button>`
    }`,
    true,
  );
  on('tbuy', () => tradeScreen('buy'));
  on('tsell', () => tradeScreen('sell'));
  if (list.length === 0) return;

  const chosen = () => list.find((t) => t.symbol === el<HTMLSelectElement>('token').value)!;
  const sellToken = () => (side === 'buy' ? cash : chosen());
  const availability = () => (el('avail').textContent = `쓸 수 있는 양: ${fromUnits(have(sellToken()), sellToken().decimals, 6)} ${sellToken().symbol}`);
  availability();
  let wantAll = false;
  let prepared: (Awaited<ReturnType<Wallet['prepareSwap']>> & { sell: TokenInfo; buy: TokenInfo }) | null = null;
  let preparedAt = 0;
  /** A price belongs to one token and one amount: when either changes, it is thrown away. */
  const forget = () => {
    prepared = null;
    el('quote').hidden = true;
    el('approve').hidden = true;
    el('status').textContent = '';
  };
  el('token').addEventListener('change', () => {
    wantAll = false;
    el<HTMLInputElement>('amount').value = '';
    availability();
    forget();
  });
  on('all', () => {
    forget();
    wantAll = true;
    el<HTMLInputElement>('amount').value = exactUnits(have(chosen()), chosen().decimals);
  });
  el('amount').addEventListener('input', () => {
    wantAll = false;
    forget();
  });

  /** Gets AnomaPay's price for what is typed now and shows exactly what would be paid and received. */
  const price = async (): Promise<void> => {
    const sell = sellToken();
    const buy = side === 'buy' ? chosen() : cash;
    const wanted = wantAll ? 'all' : parseAmount(el<HTMLInputElement>('amount').value, sell.decimals);
    prepared = { ...(await w.prepareSwap(sell, buy, wanted, bal)), sell, buy };
    preparedAt = Date.now();
    const box = el('quote');
    box.hidden = false;
    box.innerHTML = `
      <div class="row"><span>내는 것</span><span>${fromUnits(prepared.sellAmount, sell.decimals, 6)} ${esc(sell.symbol)}</span></div>
      <div class="row"><span>받는 것</span><span>${fromUnits(BigInt(prepared.quote.minBuyAmount), buy.decimals, 6)} ${esc(buy.symbol)}</span></div>
      <div class="row"><span>AnomaPay 수수료</span><span>${fromUnits(prepared.fee, sell.decimals, 6)} ${esc(sell.symbol)}</span></div>
      <div class="row"><span>가격 제공</span><span>${esc(prepared.quote.provider)}</span></div>`;
  };
  on('price', () =>
    run('price', async () => {
      await price();
      el('approve').hidden = false;
      el<HTMLButtonElement>('approve').disabled = false;
      el<HTMLButtonElement>('price').disabled = false;
      el<HTMLButtonElement>('price').textContent = '가격 다시 받기';
      return '이 가격은 잠깐만 유효합니다. 맞으면 승인을 눌러 주세요.\n승인하면 AnomaPay가 거래한 사람을 가리는 증명을 만들어 체인에 올립니다. 보통 1분쯤 걸립니다.';
    }),
  );
  on('approve', () =>
    run('approve', async (step) => {
      // While a trade is on its way, asking for a new price would only confuse this screen.
      const priceButton = el<HTMLButtonElement>('price');
      priceButton.disabled = true;
      try {
        return await trade(step);
      } catch (e) {
        priceButton.disabled = false;
        throw e;
      }
    }),
  );
  const trade = async (step: Step): Promise<string> => {
    if (!prepared) throw new Error('먼저 "가격 받기"를 눌러 주세요.');
    // A price is only good for a short while. If the person took longer, get a new one first,
    // and go on only if it is about as good as the one they saw.
    if (!quoteIsFresh(prepared.quote, preparedAt)) {
      const before = BigInt(prepared.quote.minBuyAmount);
      step('가격 다시 받는 중');
      await price();
      if (BigInt(prepared.quote.minBuyAmount) * 1000n < before * 995n) throw new Error('그사이 가격이 바뀌었습니다. 위의 새 숫자를 확인하고 다시 승인해 주세요.');
    }
    const { sell, buy, sellAmount, quote, fee } = prepared;
    const done = await w.swap(sell, buy, sellAmount, quote, bal.unspent, step, { feeHint: fee });
    void nudgeBot(true);
    doneScreen(
      `${fromUnits(sellAmount, sell.decimals, 6)} ${sell.symbol}를 내고 ${fromUnits(BigInt(quote.minBuyAmount), buy.decimals, 6)} ${buy.symbol}를 받았습니다.${done.txHash ? ` (기록 ${short(done.txHash)})` : ''}`,
      '계속 거래하기',
      () => tradeScreen(side),
    );
    return '';
  };
}

// ---------- withdraw ----------

async function withdrawScreen(): Promise<void> {
  const w = wallet!;
  show('<h1>출금</h1><p class="hint">잔고 읽는 중…</p>', true);
  let chain: ChainSettings;
  let bal: Balances;
  try {
    ({ chain, bal } = await load());
  } catch (e) {
    return show(`<h1>출금</h1><p class="error">${esc(explain(e))}</p>`, true);
  }
  const held = [...bal.bySymbol.entries()].filter(([, v]) => v > 0n).map(([s]) => w.token(chain, s));
  if (held.length === 0) return show('<h1>출금</h1><p>보낼 것이 없습니다.</p>', true);
  show(
    `
    <h1>출금</h1>
    <label>보낼 것<select id="token">${held.map((t) => `<option value="${esc(t.symbol)}">${esc(t.symbol)} · ${fromUnits(bal.bySymbol.get(t.symbol)!, t.decimals, 6)}</option>`).join('')}</select></label>
    <label>수량<input id="amount" inputmode="decimal" placeholder="수량"></label>
    <button id="all" class="secondary small">전부</button>
    <label>받는 주소<textarea id="to" rows="3" autocapitalize="off" autocomplete="off" spellcheck="false" placeholder="0x로 시작하는 지갑 주소, 또는 AnomaPay 계좌 주소"></textarea></label>
    <p class="hint" id="kind"></p>
    <p id="status" class="hint"></p>
    <button id="send">보내기</button>`,
    true,
  );
  const chosen = () => held.find((t) => t.symbol === el<HTMLSelectElement>('token').value)!;
  let wantAll = false;
  on('all', () => {
    wantAll = true;
    el<HTMLInputElement>('amount').value = exactUnits(bal.bySymbol.get(chosen().symbol)!, chosen().decimals);
  });
  el('amount').addEventListener('input', () => (wantAll = false));
  el('token').addEventListener('change', () => {
    wantAll = false;
    el<HTMLInputElement>('amount').value = '';
  });
  el('to').addEventListener('input', () => {
    const d = parseDestination(el<HTMLTextAreaElement>('to').value);
    el('kind').textContent = !d
      ? ''
      : d.kind === 'wallet'
        ? '일반 지갑 주소입니다. 이 출금은 체인에 공개됩니다 (받는 주소와 금액이 보입니다).'
        : 'AnomaPay 계좌 주소입니다. 누가 누구에게 보냈는지 밖에서는 보이지 않습니다.';
  });
  // Sending out cannot be undone, so it takes two presses: the first shows exactly what will go where.
  let confirmed = '';
  const forget = () => {
    confirmed = '';
    el('send').textContent = '보내기';
  };
  for (const id of ['token', 'amount', 'to']) for (const event of ['input', 'change']) el(id).addEventListener(event, forget);
  on('all', forget);
  on('send', () =>
    run('send', async (step) => {
      const to = parseDestination(el<HTMLTextAreaElement>('to').value);
      if (!to) throw new Error('받는 주소를 확인해 주세요. 0x로 시작하는 지갑 주소나 AnomaPay 계좌 주소여야 합니다.');
      const token = chosen();
      const wanted = wantAll ? 'all' : parseAmount(el<HTMLInputElement>('amount').value, token.decimals);
      const where = to.kind === 'wallet' ? to.address : `AnomaPay 계좌 ${short(to.payAddress)}`;
      const what = `${wanted === 'all' ? `전부 (${fromUnits(bal.bySymbol.get(token.symbol)!, token.decimals, 6)}, 수수료 제외)` : fromUnits(wanted, token.decimals, 6)} ${token.symbol}`;
      const key = `${token.symbol}|${String(wanted)}|${to.kind === 'wallet' ? to.address : to.payAddress}`;
      if (confirmed !== key) {
        confirmed = key;
        el<HTMLButtonElement>('send').disabled = false;
        el('send').textContent = '맞습니다, 보내기';
        return `${what} → ${where}\n보내면 되돌릴 수 없습니다. 맞으면 한 번 더 눌러 주세요.`;
      }
      const done = await w.sendOut(token, wanted, to, bal, step);
      void nudgeBot(true);
      doneScreen(
        `${fromUnits(done.amount, token.decimals, 6)} ${token.symbol}를 보냈습니다 (수수료 ${fromUnits(done.fee, token.decimals, 6)} ${token.symbol}).${done.txHash ? ` 기록 ${short(done.txHash)}` : ''}`,
        '또 보내기',
        withdrawScreen,
      );
      return '';
    }),
  );
}

// ---------- backup, diagnostics ----------

function backupScreen(): void {
  show(
    `
    <h1>백업 단어</h1>
    <p>이 24개 단어가 있으면 누구든 이 계좌의 돈을 옮길 수 있습니다. 종이에 적어 혼자만 아는 곳에 두세요. 화면을 찍거나 메신저로 보내지 마세요.</p>
    <div class="card" id="words"><button id="reveal" class="secondary">단어 보기</button></div>
    <p class="hint">폰을 바꾸거나 잃어버렸을 때, 첫 화면의 "백업 단어로 되찾기"에 이 단어를 넣으면 같은 계좌가 돌아옵니다.</p>`,
    true,
  );
  on('reveal', () => {
    el('words').innerHTML = `<ol class="words">${seedToWords(wallet!.seed).split(' ').map((x) => `<li>${esc(x)}</li>`).join('')}</ol>`;
  });
}

function logScreen(): void {
  show(
    `
    <h1>진단 기록</h1>
    <p class="hint">문제가 생겼을 때 이 기록을 복사해 보내 주시면 원인을 찾을 수 있습니다. 열쇠나 백업 단어는 들어 있지 않습니다.</p>
    <button id="copylog" class="secondary">기록 복사</button>
    <pre class="log">${esc(diagnostics() || '아직 기록이 없습니다.')}</pre>`,
    true,
  );
  on('copylog', () => copy(diagnostics(), 'copylog'));
}

// ---------- approving an order that came from the chat ----------

async function orderScreen(id: string): Promise<void> {
  const w = wallet!;
  const path = `/api/order/${encodeURIComponent(id)}`;
  const { status, data: order } = await api<OrderView>(path);
  if (status !== 200) return show('<h1>주문을 찾지 못했습니다</h1><p>채팅에서 다시 주문해 주세요.</p>');
  if (order.status !== 'pending' || Date.now() > order.expiresAt) return show('<h1>지난 주문입니다</h1><p>가격이 바뀌었을 수 있으니 채팅에서 다시 주문해 주세요.</p>');

  const buy = order.side === 'buy';
  show(`
    <h1>주문 승인</h1>
    <div class="card" id="quote"><p class="hint">AnomaPay에서 실제 가격 받는 중…</p></div>
    <p class="hint">승인하면 이 폰이 서명해서 AnomaPay로 보냅니다. AnomaPay가 거래한 사람을 가리는 증명을 만들어 체인에 올리는 데 보통 1분쯤 걸립니다.</p>
    <p id="sent" class="good" hidden>AnomaPay가 주문을 받았습니다. 이 화면은 닫아도 됩니다. 끝나면 봇이 채팅으로 알려 드립니다.</p>
    <p id="status" class="hint"></p>
    <button id="approve" disabled>승인</button>
    <button id="cancel" class="secondary">닫기</button>`);
  on('cancel', () => tg?.close());

  let prepared: Prepared | null = null;
  let preparedAt = 0;
  /** Gets AnomaPay's real price for this order and shows exactly what will be paid and received. */
  const price = async (): Promise<void> => {
    prepared = await prepareOrder(w, order);
    preparedAt = Date.now();
    const p = prepared;
    const promised = Number(order.expected);
    const worse = promised > 0 ? (1 - p.received / promised) * 100 : 0;
    el('quote').innerHTML = `
      <div class="row"><span>${buy ? '살 것' : '팔 것'}</span><span>${esc(order.symbol)}</span></div>
      <div class="row"><span>내는 것</span><span>${fromUnits(p.sellAmount, p.sell.decimals, 6)} ${esc(p.sell.symbol)}</span></div>
      <div class="row"><span>받는 것</span><span>${fromUnits(BigInt(p.quote.minBuyAmount), p.buy.decimals, 6)} ${esc(p.buy.symbol)}</span></div>
      <div class="row"><span>AnomaPay 수수료</span><span>${fromUnits(p.fee, p.sell.decimals, 6)} ${esc(p.sell.symbol)}</span></div>
      ${worse > 3 ? `<p class="error">채팅에서 본 예상보다 ${worse.toFixed(1)}% 적게 받습니다. 괜찮을 때만 승인하세요.</p>` : ''}`;
  };

  try {
    await price();
    el<HTMLButtonElement>('approve').disabled = false;
  } catch (e) {
    log(`failed: ${String(e)}`);
    el('status').className = 'error';
    el('status').innerHTML = `${esc(explain(e))}<br><a href="#" id="tolog" class="link">진단 기록 보기</a>`;
    on('tolog', logScreen);
    return;
  }
  on('approve', () =>
    run('approve', async (step) => {
      // An order is meant to be approved right away. A screen left open for minutes is an old order.
      if (Date.now() > order.expiresAt + 120_000) throw new Error('주문한 지 시간이 많이 지났습니다. 채팅에서 다시 주문해 주세요.');
      // The order may have been cancelled in the chat while this screen was open.
      const latest = await api<OrderView>(path).catch(() => null);
      if (latest?.status === 200 && latest.data.status !== 'pending') throw new Error('이 주문은 채팅에서 취소되었거나 이미 처리되었습니다. 채팅에서 다시 주문해 주세요.');
      // A price is only good for a short while. If the person took longer, show the new one first.
      if (!quoteIsFresh(prepared!.quote, preparedAt)) {
        const before = prepared!.received;
        step('가격 다시 받는 중');
        await price();
        if (prepared!.received < before * 0.995) throw new Error('그사이 가격이 바뀌었습니다. 위의 새 숫자를 확인하고 다시 승인해 주세요.');
      }
      let result;
      try {
        result = await executeOrder(w, prepared!, step, () => {
          // AnomaPay has the order. The bot is told at once and watches the chain from here, so
          // this screen is no longer needed for the trade to finish.
          void api(`${path}/result`, { sent: true }).catch(() => undefined);
          el('sent').hidden = false;
        });
      } catch (e) {
        // "Not known yet" is told apart from "failed": the trade may still go through.
        await api(`${path}/result`, { ok: false, pending: e instanceof PendingError, error: explain(e) }).catch(() => undefined);
        throw e;
      }
      // The trade is done whether or not the bot hears of it; the bot reads the chain anyway.
      const told = await api(`${path}/result`, { ok: true, ...result }).catch(() => null);
      setTimeout(() => tg?.close(), 1500);
      return told?.status === 200 ? '끝났습니다. 결과는 채팅에 보냈습니다.' : '끝났습니다. 채팅에는 잔고가 확인되는 대로 반영됩니다.';
    }),
  );
}

// ---------- start ----------

tg?.ready();
tg?.expand();
show('<p class="hint">준비 중…</p>');
try {
  await initSdk();
  const found = await recall(SEED_KEY);
  if (found && /^0x[0-9a-f]{64}$/.test(found.value)) {
    kept = found.kept;
    wallet = new Wallet(hexToBytes(found.value as Hex) as Uint8Array<ArrayBuffer>);
  }
  const order = params.get('order');
  const screen = params.get('screen');
  if (!wallet) {
    if (order) show('<h1>이 폰에 계좌가 없습니다</h1><p>주문은 계좌를 만든 폰에서만 승인할 수 있습니다.</p>');
    else await createScreen();
  } else {
    if (!(await linkBot())) {
      // The person is choosing which account the bot should watch.
    } else if (order) await orderScreen(order);
    else if (screen === 'deposit') await depositScreen();
    else if (screen === 'withdraw') await withdrawScreen();
    else if (screen === 'trade') await tradeScreen();
    else if (screen === 'backup') backupScreen();
    else await home();
  }
} catch (e) {
  show(`<h1>열지 못했습니다</h1><p class="error">${esc(explain(e))}</p>`);
}
