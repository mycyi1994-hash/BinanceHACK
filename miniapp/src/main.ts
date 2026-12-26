// The phone app. Inside Telegram it opens from the bot's buttons; in an ordinary browser the same
// screens work on their own, without any bot. One rule shapes all of it: the key that can move
// money is made here, stays here and signs here.
import { bytesToHex } from 'viem';
import { type Opening, type Place, openingOf } from '../../src/core/links';
import { whenForeign } from './bot';
import { sureOfTime } from './clock';
import { setTheDesk } from './desk';
import { watchLine } from './line';
import { log } from './log';
import { SEED_KEY, memory } from './memory';
import { type Screen, back, end, restart, toast, whenBroken } from './nav';
import { words } from './screens/backup';
import { deposit } from './screens/deposit';
import { broken, toAccount } from './screens/message';
import { offer, order } from './screens/order';
import { gone } from './screens/order-over';
import { outcome } from './screens/progress';
import { records } from './screens/records';
import { send, sendAgain } from './screens/send';
import { trade } from './screens/trade';
import { card, goHome, setWays, startForReal } from './screens/ways';
import { cutFromTelegram, framed, opened, otherBot, welcome } from './screens/welcome';
import { state } from './state';
import './style.css';
import { cutOff, followTheme, inTelegram, openFrame } from './telegram';
import { clearOfKeyboard, pressAsElsewhere } from './touch';
import { explain, logTheUnforeseen, raw } from './trouble';
import { keepFitting } from './ui';
import { resume, underWay } from './job';
import { findAccount, meet, ownLang, startPractising, stopPractising } from './session';
import { home } from './screens/home';

/** Screens that lie on top of home and that a link can open. */
const ABOVE: Partial<Record<Place, () => Screen>> = { deposit: () => deposit, withdraw: send, trade: () => trade('buy'), records: () => records, backup: () => words() };

/** What the link puts on top of home. An order says by itself what is missing. The other screens need an account, and the 24 words a real one. */
function aboveOf({ place, order: id, offer: what, broken, practice }: Opening): Screen | undefined {
  if (id) return order(id);
  if (what) return offer(what, practice);
  if (broken) return gone;
  const inside = practice ? state.practice : (state.practice ?? state.wallet);
  if (!place || !inside || (place === 'backup' && !state.wallet)) return undefined;
  return ABOVE[place]?.();
}

/**
 * Goes where the link leads. Afterwards the address is a plain one: loading the page again must not
 * repeat an order. In a browser a sign-in that somebody put into it goes, too.
 */
async function open(): Promise<void> {
  setWays({ home, deposit, openAccount: () => welcome(), restored: () => opened('typed'), outcome, payAgain: sendAgain });
  const wish = openingOf(location.search);
  const { place, practice } = wish;
  history.replaceState(history.state, '', location.pathname + (inTelegram ? location.hash : ''));
  let trouble: unknown;
  if (place === 'practice') await startPractising().catch((e) => (trouble = e));
  if (place === 'eye') card.turned = true;
  if (place === 'create') startForReal();
  // A link means real money unless it says otherwise. So it must not open on the pretend one.
  if (place === 'create' || (place && ABOVE[place] && !practice && state.wallet)) stopPractising();
  goHome(aboveOf(wish), 'none');
  if (!trouble) return;
  log(`failed: ${raw(trouble)}`);
  toast(explain(trouble, state.lang), true);
}

/** Another window has put a different key in the place of this account's, or taken it away. What stands here is then about the old one. */
function followKey(e: StorageEvent): void {
  if (e.key !== null && e.key !== SEED_KEY) return;
  const look = () => {
    if (!state.wallet || state.kept !== 'browser' || memory.get(SEED_KEY) === bytesToHex(state.wallet.seed)) return;
    if (underWay()) return void setTimeout(look, 1000);
    location.reload();
  };
  look();
}

logTheUnforeseen();
followTheme();
keepFitting();
watchLine();
pressAsElsewhere();
clearOfKeyboard();
if (!inTelegram) setTheDesk();
openFrame(back);
ownLang();
whenForeign(() => end(otherBot));
whenBroken((e) => broken(e, toAccount())());

if (cutOff) restart(cutFromTelegram, undefined, 'none');
// Telegram's web versions show this app inside their own page. Anybody else who does so has something in mind.
else if (window.top !== window.self && !inTelegram) restart(framed, undefined, 'none');
else {
  await Promise.all([meet(), findAccount(), sureOfTime(1_000)]);
  resume();
  await open();
  window.addEventListener('storage', followKey);
}
