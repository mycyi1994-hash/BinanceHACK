// The phone app. Inside Telegram it opens from the bot's buttons; in an ordinary browser the same
// screens work on their own, without any bot. One rule shapes all of it: the key that can move
// money is made here, stays here and signs here.
import { initSdk } from '@anomaorg/anoma-app-sdk';
import { type Hex, hexToBytes } from 'viem';
import { type Screen, back, restart } from './nav';
import { homeAsOthers, home, startPractice } from './screens/home';
import { words } from './screens/backup';
import { deposit } from './screens/deposit';
import { offer, order } from './screens/order';
import { message } from './screens/progress';
import { send } from './screens/send';
import { trade } from './screens/trade';
import { chooseAccount, welcome } from './screens/welcome';
import { SEED_KEY, linkBot, meet } from './session';
import { state, t } from './state';
import './style.css';
import { followTheme, openFrame, recall } from './telegram';
import { explain } from './trouble';
import { Wallet, log } from './wallet';

/** An order made in the chat, or one that a button under a message of the bot stands for. */
function orderOf(q: URLSearchParams): Screen | undefined {
  const practice = q.get('practice') === '1';
  const [id, plan, sell] = [q.get('order'), q.get('plan'), q.get('sell')];
  if (id) return order(id);
  if (plan) return offer({ plan, practice });
  if (sell) return offer({ sell, share: Number(q.get('share')) || 100, practice });
  return undefined;
}

const SCREENS: Record<string, () => Screen> = { deposit: () => deposit, withdraw: () => send(), trade: () => trade('buy'), backup: () => (state.wallet ? words() : home) };

async function open(): Promise<void> {
  const q = new URLSearchParams(location.search);
  const name = q.get('screen') ?? '';
  if (name === 'practice' && !state.practice) return startPractice();
  // The bot's button for a real account leads there from practice too.
  const toReal = name === 'create';
  if (state.wallet && (toReal || !state.practice)) {
    const theirs = await linkBot();
    if (theirs !== undefined) return restart(chooseAccount(theirs), undefined, 'none');
    if (toReal) state.practice = null;
  }
  const inside = state.wallet || (state.practice && !toReal);
  // Without an account, an order still opens: it says by itself what is missing.
  restart(!inside ? welcome : name === 'eye' ? homeAsOthers : home, orderOf(q) ?? (inside ? SCREENS[name]?.() : undefined), 'none');
}

followTheme();
openFrame(back);
try {
  const [found] = await Promise.all([recall(SEED_KEY), meet(), initSdk()]);
  if (found && /^0x[0-9a-f]{64}$/.test(found.value)) {
    state.kept = found.kept;
    state.wallet = new Wallet(hexToBytes(found.value as Hex) as Uint8Array<ArrayBuffer>);
  }
  await open();
} catch (e) {
  log(`failed: ${String(e)}`);
  message(t().crash, explain(e, state.lang), t().retry, () => location.reload())();
}
