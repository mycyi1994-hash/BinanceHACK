// The phone app. Inside Telegram it opens from the bot's buttons; in an ordinary browser the same
// screens work on their own, without any bot. One rule shapes all of it: the key that can move
// money is made here, stays here and signs here.
import { bytesToHex } from 'viem';
import { whenForeign } from './bot';
import { checkClock, sureOfTime } from './clock';
import { resume, underWay } from './job';
import { type Place, wishOf } from './links';
import { log } from './log';
import { memory } from './memory';
import { type Screen, back, end, redraw, restart, toast, whenBroken } from './nav';
import { words } from './screens/backup';
import { deposit } from './screens/deposit';
import { home, startWithOthers } from './screens/home';
import { message, toAccount, toLog } from './screens/message';
import { gone, offer, order } from './screens/order';
import { send } from './screens/send';
import { trade } from './screens/trade';
import { cutFromTelegram, framed, otherBot } from './screens/welcome';
import { SEED_KEY, findAccount, meet, ownLang, startPractising, stopPractising } from './session';
import { state, t } from './state';
import './style.css';
import { cutOff, followTheme, inTelegram, openFrame } from './telegram';
import { explain, raw } from './trouble';
import { keepFitting } from './ui';

/** Screens that lie on top of home and that a link can open. */
const ABOVE: Partial<Record<Place, () => Screen>> = { deposit: () => deposit, withdraw: send, trade: () => trade('buy'), backup: () => words() };

/**
 * Goes where the link leads. Afterwards the address is a plain one: loading the page again must not
 * repeat an order. In a browser a sign-in that somebody put into it goes, too.
 */
async function open(): Promise<void> {
  const { place, order: id, offer: what, broken, practice } = wishOf(location.search);
  history.replaceState(history.state, '', location.pathname + (inTelegram ? location.hash : ''));
  let trouble: unknown;
  if (place === 'practice') await startPractising().catch((e) => (trouble = e));
  if (place === 'eye') startWithOthers();
  // A link means real money unless it says otherwise. So it must not open on the pretend one.
  if (place === 'create' || (place && ABOVE[place] && !practice && state.wallet)) stopPractising();
  // An order says by itself what is missing. The other screens need an account, and the 24 words a real one.
  const inside = practice ? state.practice : (state.practice ?? state.wallet);
  const above = id ? order(id) : what ? offer(what, practice) : broken ? gone : inside && place && (place !== 'backup' || state.wallet) ? ABOVE[place]?.() : undefined;
  restart(home, above, 'none');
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

followTheme();
keepFitting();
openFrame(back);
ownLang();
whenForeign(() => end(otherBot));
whenBroken((e) => message({ head: t().crash, sub: explain(e, state.lang), mark: ['alert', 'warn'], ways: [{ id: 'again', text: t().retry, go: redraw }, toAccount(), toLog()] })());

if (cutOff) restart(cutFromTelegram, undefined, 'none');
// Telegram's web versions show this app inside their own page. Anybody else who does so has something in mind.
else if (window.top !== window.self && !inTelegram) restart(framed, undefined, 'none');
else {
  void checkClock();
  await Promise.all([meet(), findAccount(), sureOfTime(1_000)]);
  resume();
  await open();
  window.addEventListener('storage', followKey);
}
