// An order that was made in the chat, or by a button under one of the bot's messages.
import type { OrderView } from '../live';
import { type Screen, show } from '../nav';
import { PracticeWallet, ServerBooks } from '../practice';
import { state, t } from '../state';
import { api, closeApp } from '../telegram';
import { esc, topRow, wait } from '../ui';
import { message } from './progress';
import { review } from './review';

const toChat = () => closeApp();

export const order = (id: string): Screen => async () => {
  const w = t().order;
  const page = show(`${topRow()}<h1>${wait(8)}</h1><p>${wait(14)}</p>`);
  const { status, data } = await api<OrderView>(`/api/order/${encodeURIComponent(id)}`).catch(() => ({ status: 0, data: {} as OrderView }));
  if (!page.live) return;
  const end = (head: string, text: string) => message(head, text, t().receipt.toChat, toChat)();
  if (status === 0) return end(t().crash, t().trouble.offline);
  if (status !== 200) return end(w.none, w.noneSub);
  if (data.status !== 'pending' || Date.now() > data.expiresAt) return end(w.old, w.oldSub);
  if (data.practice) return review({ order: data, purse: state.practice ?? new PracticeWallet(new ServerBooks()) })();
  if (!state.wallet) return end(w.noAccount, w.noAccountSub);
  return review({ order: data, purse: state.wallet })();
};

/** Makes the order a button of the bot stands for, at the price of now. */
export const offer = (ask: { plan: string; practice: boolean } | { sell: string; share: number; practice: boolean }): Screen => async () => {
  const page = show(`${topRow()}<h1>${wait(8)}</h1><p>${wait(14)}</p>`);
  const { status, data } = await api<{ id?: string; text?: string }>('/api/offer', ask).catch(() => ({ status: 0, data: {} as { id?: string; text?: string } }));
  if (!page.live) return;
  if (status === 200 && data.id) return order(data.id)();
  return message(t().order.refused, status === 0 ? t().trouble.offline : esc(data.text ?? '').replace(/\n/g, '<br>'), t().receipt.toChat, toChat)();
};
