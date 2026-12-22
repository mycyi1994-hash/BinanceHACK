// The two screens that open inside Telegram: "make my account" and "approve this order".
// Both exist because of one rule: the key that can move money is made here, stays here,
// and signs here. The bot's server never sees it.
import { initSdk } from '@anomaorg/anoma-app-sdk';
import { bytesToHex, hexToBytes, type Hex } from 'viem';
import { depositAccountFromSeed, keyringFromSeed, newSeed, payAddressOf, viewKeysOf } from '../../src/core/account';
import { type OrderView, executeOrder } from './live';
import './style.css';
import { type Kept, api, inTelegram, keep, recall, tg } from './telegram';

const SEED_KEY = 'seed-v1';
const app = document.getElementById('app')!;
const params = new URLSearchParams(location.search);

const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);
const short = (a: string) => `${a.slice(0, 8)}…${a.slice(-8)}`;
const banner = inTelegram ? '' : '<div class="banner">미리보기: 텔레그램 밖에서 연 화면입니다. 봇에는 아무것도 보내지 않습니다.</div>';
const show = (html: string): void => {
  app.innerHTML = banner + html;
};
const on = (id: string, fn: () => void) => document.getElementById(id)?.addEventListener('click', fn);

const KEPT_TEXT: Record<Kept, string> = {
  secure: '이 폰의 보안 저장소 (iOS 키체인 / Android 키스토어)',
  device: '이 기기의 텔레그램 저장소',
  browser: '이 브라우저의 저장소',
};

async function seedOnThisDevice(): Promise<{ seed: Uint8Array<ArrayBuffer>; kept: Kept } | null> {
  const found = await recall(SEED_KEY);
  if (!found || !/^0x[0-9a-f]{64}$/.test(found.value)) return null;
  return { seed: hexToBytes(found.value as Hex) as Uint8Array<ArrayBuffer>, kept: found.kept };
}

function describe(seed: Uint8Array<ArrayBuffer>) {
  const keyring = keyringFromSeed(seed);
  return { payAddress: payAddressOf(keyring), depositAddress: depositAccountFromSeed(seed).address, viewKeys: viewKeysOf(keyring) };
}

// ---------- screen 1: make my account ----------

async function createScreen(): Promise<void> {
  const existing = await seedOnThisDevice();
  if (existing) return accountReady(existing.seed, existing.kept, false);
  show(`
    <h1>계좌 만들기</h1>
    <p>이 폰에서 열쇠를 만듭니다. 가입, 이메일, 심사는 없습니다.</p>
    <div class="card"><ul class="plain">
      <li><b>폰에만 남는 것</b> · 돈을 옮기는 서명 열쇠</li>
      <li><b>봇에게 가는 것</b> · 계좌 주소와 보기 전용 열쇠</li>
    </ul></div>
    <p class="hint">봇은 잔고를 보고 알려 줄 수는 있지만, 돈을 옮길 수는 없습니다.</p>
    <button id="go">계좌 만들기</button>`);
  on('go', async () => {
    const seed = newSeed();
    const kept = await keep(SEED_KEY, bytesToHex(seed));
    await accountReady(seed, kept, true);
  });
}

async function accountReady(seed: Uint8Array<ArrayBuffer>, kept: Kept, fresh: boolean): Promise<void> {
  const account = describe(seed);
  let linked = '';
  if (inTelegram) {
    const { status } = await api('/api/account', account);
    linked = status === 200 || status === 409 ? '' : '<p class="error">봇에 연결하지 못했습니다. 잠시 뒤 이 화면을 다시 열어 주세요.</p>';
  }
  show(`
    <h1>${fresh ? '계좌가 만들어졌습니다' : '이 폰에 계좌가 있습니다'}</h1>
    <div class="card">
      <div class="row"><span>계좌 주소</span><span class="mono" id="address">${esc(short(account.payAddress))}</span></div>
      <div class="row"><span>서명 열쇠</span><span>${KEPT_TEXT[kept]}</span></div>
    </div>
    ${kept === 'secure' ? '' : '<p class="hint">이 기기는 보안 저장소를 쓸 수 없어 일반 저장소에 두었습니다. 큰돈은 폰 앱에서 만든 계좌에 두세요.</p>'}
    <p class="hint">폰을 잃어버리면 이 계좌의 돈도 꺼낼 수 없습니다. 백업 기능은 다음 단계에서 만듭니다.</p>
    ${linked}
    <button id="back">채팅으로 돌아가기</button>`);
  on('back', () => tg?.close());
}

// ---------- screen 2: approve this order ----------

async function orderScreen(id: string): Promise<void> {
  const mine = await seedOnThisDevice();
  if (!mine) return show('<h1>이 폰에 계좌가 없습니다</h1><p>주문은 계좌를 만든 폰에서만 승인할 수 있습니다.</p>');
  const { status, data: order } = await api<OrderView>(`/api/order/${encodeURIComponent(id)}`);
  if (status !== 200) return show('<h1>주문을 찾지 못했습니다</h1><p>채팅에서 다시 주문해 주세요.</p>');
  if (order.status !== 'pending' || Date.now() > order.expiresAt) return show('<h1>지난 주문입니다</h1><p>가격이 바뀌었을 수 있으니 채팅에서 다시 주문해 주세요.</p>');

  const buy = order.side === 'buy';
  show(`
    <h1>주문 승인</h1>
    <div class="card">
      <div class="row"><span>${buy ? '살 것' : '팔 것'}</span><span>${esc(order.symbol)}</span></div>
      <div class="row"><span>${buy ? '쓸 돈' : '팔 양'}</span><span>${esc(order.sellAmount)} ${buy ? 'USDT' : '개'}</span></div>
      <div class="row"><span>${buy ? '받을 양(예상)' : '받을 돈(예상)'}</span><span>약 ${esc(order.expected)} ${buy ? '개' : 'USDT'}</span></div>
    </div>
    <p class="hint">승인하면 이 폰이 서명해서 AnomaPay로 보냅니다. 보통 13초쯤 걸립니다.</p>
    <p id="status" class="hint"></p>
    <button id="approve">승인</button>
    <button id="cancel" class="secondary">닫기</button>`);
  on('cancel', () => tg?.close());
  on('approve', async () => {
    const button = document.getElementById('approve') as HTMLButtonElement;
    const line = document.getElementById('status')!;
    button.disabled = true;
    try {
      const result = await executeOrder(mine.seed, order, (step) => (line.textContent = `${step}…`));
      await api(`/api/order/${encodeURIComponent(id)}/result`, { ok: true, ...result });
      line.textContent = '끝났습니다. 결과는 채팅에 보냈습니다.';
      setTimeout(() => tg?.close(), 1200);
    } catch (e) {
      const message = e instanceof Error ? e.message : String(e);
      await api(`/api/order/${encodeURIComponent(id)}/result`, { ok: false, error: message }).catch(() => undefined);
      line.className = 'error';
      line.textContent = `실패했습니다: ${message}`;
    }
  });
}

// ---------- start ----------

tg?.ready();
tg?.expand();
show('<p class="hint">준비 중…</p>');
try {
  await initSdk();
  const order = params.get('order');
  await (order ? orderScreen(order) : createScreen());
} catch (e) {
  show(`<h1>열지 못했습니다</h1><p class="error">${esc(e instanceof Error ? e.message : String(e))}</p>`);
}
