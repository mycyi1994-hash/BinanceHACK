// The phone app. Inside Telegram it opens from the bot's buttons; in an ordinary browser the same
// screens work on their own, without any bot. One rule shapes all of it: the key that can move
// money is made here, stays here and signs here.
import { bytesToHex } from 'viem';
import { type Opening, type Place, openingOf } from '../../src/core/links';
import { whenForeign } from './bot';
import { sureOfTime } from './clock';
import { setTheDesk } from './desk';
import { watchLine } from './line';
import { tail, tellAgain, tellOfTaps } from './link';
import { lockedOnes } from './lock';
import { log } from './log';
import { LOCKED_KEY, SEED_KEY, memory } from './memory';
import { type Screen, back, end, restart, toast, whenBroken } from './nav';
import { words } from './screens/backup';
import { deposit } from './screens/deposit';
import { locked } from './screens/locked';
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
import { job, resume, underWay } from './job';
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

/** A link means real money unless it says otherwise. So it must not open on the pretend one. */
const isReal = ({ place, practice }: Opening): boolean => place === 'create' || (!!place && !!ABOVE[place] && !practice);

/** Telegram says behind the "#" who is here. In a browser that is where somebody's sign-in stands. */
function makePlain(): void {
  const { pathname, search, hash } = location;
  if (search || (hash && !inTelegram)) history.replaceState(history.state, '', pathname + (inTelegram ? hash : ''));
}
/**
 * Goes where the link leads. Afterwards the address is a plain one: loading the page again must not
 * repeat an order. In a browser a sign-in that somebody put into it goes, too.
 */
async function open(wish: Opening): Promise<void> {
  const { place } = wish;
  makePlain();
  // Whoever has typed their words before a locked door has gone a step on, and the one before still has it.
  window.addEventListener('popstate', makePlain);
  let trouble: unknown;
  if (place === 'practice') await startPractising().catch((e) => (trouble = e));
  if (place === 'eye') card.turned = true;
  if (place === 'create') startForReal();
  if (isReal(wish) && (place === 'create' || state.wallet)) stopPractising();
  goHome(aboveOf(wish), 'none');
  if (!trouble) return;
  log(`failed: ${raw(trouble)}`);
  toast(explain(trouble, state.lang), true);
}

/** Whether the account that is open here, or the lock screen, still goes by what lies in this browser. */
function stillSo(): boolean {
  const { wallet, kept, missing } = state;
  const open = memory.get(SEED_KEY);
  if (!wallet) return missing !== 'locked' || (!open && lockedOnes().length > 0);
  if (kept === 'locked') return !open && lockedOnes().includes(tail(wallet));
  return kept !== 'browser' || open === bytesToHex(wallet.seed);
}
/** Another window has put a different key in the place of this account's, has taken it away, or has put a lock on it or taken that off. */
function followKey(e: StorageEvent): void {
  if (e.key !== null && e.key !== SEED_KEY && e.key !== LOCKED_KEY) return;
  const look = () => {
    if (stillSo()) return;
    if (underWay()) return void setTimeout(look, 1000);
    location.reload();
  };
  look();
}

/** A locked account does not stay open behind other things for longer than this. */
const AWAY_MS = 5 * 60_000;
let leftAt = Infinity;
function lockAgain(): void {
  if (document.hidden) return void (leftAt = Date.now());
  if (Date.now() - leftAt <= AWAY_MS || !state.wallet || state.kept !== 'locked') return;
  // With the page the key goes from its memory, too. But a step that is on its way would be cut off, and of one that has failed nobody could say why: the lock screen stands before it.
  if (!job()) return location.reload();
  restart(locked(() => goHome(job() && outcome)), undefined, 'none');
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
  setWays({ home, deposit, openAccount: () => welcome(), restored: () => opened('typed'), outcome, payAgain: sendAgain });
  await Promise.all([meet(), findAccount(), sureOfTime(1_000)]);
  window.addEventListener('storage', followKey);
  document.addEventListener('visibilitychange', lockAgain);
  tellOfTaps();
  const wish = openingOf(location.search);
  // Whatever the link leads to waits until the account is open.
  if (state.missing === 'locked' && (!state.practice || isReal(wish))) await new Promise<void>((ok) => restart(locked(ok), undefined, 'none'));
  resume();
  void tellAgain();
  await open(wish);
}
