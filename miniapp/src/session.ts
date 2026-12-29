// Who is here, and with which account: the language, practice on and off, and which key lies on this
// phone. What the bot knows of that is in link.ts, the balance in balance-now.ts.
import { initSdk } from '@anomaorg/anoma-app-sdk';
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { newSeed } from '../../src/core/account';
import { AnomaPayBackend, ApiError } from '../../src/core/anomapay';
import { type Lang, langOf } from '../../src/core/lang';
import { inTime, pause } from '../../src/core/patience';
import { sourcesOf } from './balance-now';
import { ask } from './bot';
import { ago, now } from './clock';
import { letGo, resume, underWay } from './job';
import { forget, keep, others, recall, setAside, wake, wakeOthers } from './keys';
import { askBot, dropLink, learn, tail } from './link';
import { dropLock, lock, lockable, lockedFirst, lockedOnes, undoLock, unlock } from './lock';
import { log, loggedFetch } from './log';
import { LANG_KEY, SEED_KEY, memory } from './memory';
import { dropNotes } from './notes';
import { BrowserBooks, PracticeWallet, ServerBooks } from './practice';
import type { Purse } from './purse';
import { inBrowser, state } from './state';
import { inTelegram, languageTag, withBot } from './telegram';
import { Trouble, raw } from './trouble';
import { Wallet } from './wallet';

/** The language was changed while the bot did not answer: it is told the next time. */
const LANG_LEFT_KEY = 'lang-untold-v1';
const PRACTISING_KEY = 'practising-v1';
/** Practice was left while the bot did not answer: it is told the next time. */
const LEFT_KEY = 'left-practice-v1';
const ASIDE_KEY = 'put-aside-v1';

type Seed = Uint8Array<ArrayBuffer>;
const isSeed = (text: string) => /^0x[0-9a-f]{64}$/.test(text);
const seedOf = (text: string) => hexToBytes(text as Hex) as Seed;

// ---------- the person ----------

function speak(lang: Lang): void {
  state.lang = lang;
  document.documentElement.lang = lang;
}

/** The language chosen here before, or the one this device is set to. */
export const ownLang = () => speak(langOf(memory.get(LANG_KEY) ?? languageTag()));

const practising = () => new PracticeWallet(withBot ? new ServerBooks() : new BrowserBooks(), (chain) => sourcesOf(chain).prices);

/** At the opening: what this phone remembers, and what the bot says, if there is one and it answers soon. */
export async function meet(): Promise<void> {
  await Promise.race([askBot().catch((e) => log(`bot: ${raw(e)}`)), pause(withBot ? 4_000 : 0)]);
  const { me } = state;
  // It may have heard so, and only its answer was lost. What is chosen in the chat after that is newer.
  if (me && me.lang === state.lang) memory.drop(LANG_LEFT_KEY);
  if (me && !(me.practising && (me.practisingFor ?? Infinity) > ago(Number(memory.get(LEFT_KEY))))) memory.drop(LEFT_KEY);
  if (memory.get(LANG_LEFT_KEY) !== null) tellLang();
  else if (me?.lang) speak(me.lang);
  const left = memory.get(LEFT_KEY) !== null;
  if (left && me) tellLeft();
  if (!left && (me ? me.practising : memory.get(PRACTISING_KEY) !== null)) state.practice = practising();
}

/** The money that a deal is made with. The deal itself says which; it may not be the one on the screen now. */
export const purseFor = (practice: boolean): Purse | null => (practice ? (state.practice ?? practising()) : state.wallet);

export function setLang(lang: Lang): void {
  speak(lang);
  memory.set(LANG_KEY, lang);
  tellLang();
}

/** The chat follows. The screen does not wait for it, and if the bot does not hear it now, it is told the next time. */
function tellLang(): void {
  if (!withBot) return;
  const { lang } = state;
  memory.set(LANG_LEFT_KEY, '1');
  ask('/api/settings', { lang }).then(
    () => state.lang === lang && memory.drop(LANG_LEFT_KEY),
    (e) => log(`bot: ${raw(e)}`),
  );
}

let wishes = 0;
/**
 * Changes over to pretend money, once the bot does so too. `still`: whether the person is still
 * where they asked for it. If not, pretend money would turn up on a screen for real money, so
 * nothing changes here and the bot is told to change back. False then.
 */
export async function startPractising(still = () => true): Promise<boolean> {
  const wish = ++wishes;
  if (withBot) await learn('/api/practice', { do: 'on' });
  if (!still()) {
    // Unless they have asked for it again somewhere else by now.
    if (withBot && wish === wishes) tellLeft();
    return false;
  }
  memory.set(PRACTISING_KEY, '1');
  memory.drop(LEFT_KEY);
  state.practice = practising();
  return true;
}

/** If the bot does not hear it now, it is told the next time. */
function tellLeft(): void {
  memory.set(LEFT_KEY, String(now()));
  learn('/api/practice', { do: 'off' }).then(
    () => memory.drop(LEFT_KEY),
    (e) => log(`bot: ${raw(e)}`),
  );
}

/** Real money must be in reach also while the bot is not, so this happens at once. */
export function stopPractising(): void {
  if (!state.practice) return;
  state.practice = null;
  memory.drop(PRACTISING_KEY);
  if (withBot) tellLeft();
}

// ---------- the account on this phone ----------

let toolkit: Promise<unknown> | undefined;
/** Loads the calculating part of AnomaPay's toolkit. Without it there are no keys and no accounts, only practice. */
function loadToolkit(): Promise<unknown> {
  toolkit ??= inTime(30_000, () => Promise.resolve(initSdk())).catch((e) => {
    toolkit = undefined;
    log(`toolkit: ${raw(e)}`);
    throw new Trouble({ code: 'notLoaded' });
  });
  return toolkit;
}

/** Looks for this phone's key and opens its account. When it does not find one, `state.missing` says why. */
export async function findAccount(): Promise<void> {
  // Practice works without it, so a failure only matters if there is an account at all.
  const loaded = loadToolkit().then(() => true, () => false);
  const found = await recall(SEED_KEY, isSeed);
  state.missing = found.value ? undefined : found.asleep ? 'asleep' : found.silent.length ? 'silent' : undefined;
  if (!found.value && lockedOnes().length) state.missing = 'locked';
  if (!found.value) return;
  if (!(await loaded)) {
    state.missing = 'notLoaded';
    return;
  }
  state.kept = found.kept!;
  state.wallet = new Wallet(seedOf(found.value));
}

/** A step on its way belongs to the account it was made with, so until it has ended there is no changing over. */
function settled(): void {
  if (state.wallet && underWay()) throw new Trouble({ code: 'busy' });
}

/**
 * Keeps a key on this phone and opens its account. Another key that lies there is put aside, not
 * overwritten. Telegram has a drawer of its own for each bot, and this page may have been opened by
 * another one. So nothing is laid into it before our own server has known the sign-in for its own.
 */
export async function openWallet(seed: Seed): Promise<Wallet> {
  // It is the one that is open, and stays locked.
  if (state.wallet && state.kept === 'locked' && isOpen(seed)) return state.wallet;
  settled();
  if (!state.me) await askBot();
  await loadToolkit();
  const wallet = new Wallet(seed);
  const kept = await keep(SEED_KEY, bytesToHex(seed)).catch(async (e) => {
    log(`key not kept: ${raw(e)}`);
    // Only where a storage of Telegram's gives no answer may there be a key that cannot be read right now.
    const { asleep, silent } = await recall(SEED_KEY, isSeed);
    throw new Trouble({ code: !inTelegram ? 'noStorage' : asleep || silent.some((x) => x !== 'browser') ? 'keySilent' : 'noStorageHere' });
  });
  // Its key lies open now: somebody has typed its 24 words, because the phone does not open it any more.
  dropLock(tail(wallet));
  isIn(wallet, kept);
  return wallet;
}
const isOpen = (seed: Seed): boolean => !!state.wallet && bytesToHex(seed) === bytesToHex(state.wallet.seed);
/** This account is the one that is open here from now on. */
function isIn(wallet: Wallet, kept: typeof state.kept): void {
  if (state.wallet) memory.write(ASIDE_KEY, { ...putAside(), [tail(state.wallet)]: now() });
  state.kept = kept;
  state.missing = undefined;
  state.wallet = wallet;
  letGo();
  resume();
}

/**
 * Opens a new account, or the one that turns out to lie here already: a second press or another
 * window may have been faster, and its key must not make way for a fresh one.
 */
export async function newAccount(): Promise<Wallet> {
  const { value } = await recall(SEED_KEY, isSeed);
  return value ? openWallet(seedOf(value)) : secondAccount();
}

/** A fresh account next to the present one, whose key is put aside (see otherAccounts). */
export const secondAccount = async (): Promise<Wallet> => (await openWallet(newSeed())).isNew();

// ---------- the lock ----------

/** Whether this phone can put a lock on the account. Where Telegram keeps the key, the phone guards it already. */
export const canLock = async (): Promise<boolean> => inBrowser() && (state.kept === 'locked' || (await lockable()));

/** Whether to offer a lock without being asked: where the key lies open, and this phone has something to lock it with. */
export const couldLock = async (): Promise<boolean> => state.kept === 'browser' && (await canLock().catch(() => false));

/** Locks the account that is open. From then on this phone asks who is there each time it is opened. */
export async function lockAccount(): Promise<void> {
  settled();
  const wallet = state.wallet!;
  if (state.kept === 'locked') return;
  await lock(wallet.seed as Seed, tail(wallet));
  // Proved to open. Only now does the open key go, wherever it lies.
  await forget(SEED_KEY, bytesToHex(wallet.seed)).catch((e) => {
    log(`open key not removed: ${raw(e)}`);
    undoLock(tail(wallet));
    throw new Trouble({ code: 'keySilent' });
  });
  state.kept = 'locked';
}

/** Takes the lock off the account that is open, once the phone knows who asks for that. Its key lies open again before the locked one goes. */
export async function unlockForGood(): Promise<void> {
  if (!isOpen(await unlock(tail(state.wallet!)).catch(() => Promise.reject(new Trouble({ code: 'stillLocked' }))))) throw new Trouble({ code: 'stillLocked' });
  state.kept = await keep(SEED_KEY, bytesToHex(state.wallet!.seed)).catch((e) => {
    log(`key not kept: ${raw(e)}`);
    throw new Trouble({ code: 'noStorage' });
  });
  dropLock(tail(state.wallet!));
}

/** Has the phone ask who is there, and opens this account, or the one that opens here first. It stays locked. */
export async function unlockAccount(of?: string): Promise<void> {
  const seed = await unlock(of);
  // It was open all the time, with the lock screen before it.
  if (isOpen(seed)) return;
  settled();
  await loadToolkit();
  const wallet = new Wallet(seed);
  // A key that lies open would be the one that opens the next time.
  await setAside(SEED_KEY).catch((e) => {
    log(`open key not put aside: ${raw(e)}`);
    throw new Trouble({ code: 'keySilent' });
  });
  lockedFirst(tail(wallet));
  isIn(wallet, 'locked');
}

/** The accounts that are locked on this phone beside the one in use: enough of their addresses to tell them by. */
export const lockedBeside = (): string[] => lockedOnes().filter((x) => !state.wallet || x !== tail(state.wallet));

/** Lets Telegram bring back the key of an earlier installation. False when it does not. */
export async function wakeAccount(): Promise<boolean> {
  const found = await wake(SEED_KEY, isSeed);
  if (found) await openWallet(seedOf(found.value));
  return Boolean(found);
}

/** The accounts whose keys were put aside on this phone. `asleep`: Telegram holds more of an earlier installation. */
export async function otherAccounts(): Promise<{ wallets: Wallet[]; asleep: boolean; silent: boolean }> {
  await loadToolkit();
  const { keys, ...more } = await others(SEED_KEY, state.wallet ? bytesToHex(state.wallet.seed) : '', isSeed);
  return { wallets: keys.map((x) => new Wallet(seedOf(x))), ...more };
}

/** When each of them was open last, by this phone's clock: it tells them apart. */
const putAside = () => (memory.read(ASIDE_KEY) ?? {}) as Record<string, unknown>;
export function lastOpen(wallet: Wallet): number | undefined {
  const at = putAside()[tail(wallet)];
  return typeof at === 'number' ? at : undefined;
}

/** Lets Telegram bring back those too. False when it does not. */
export async function wakeOtherAccounts(): Promise<boolean> {
  await wakeOthers(SEED_KEY);
  return !(await otherAccounts()).asleep;
}

/** Takes the account's key off this phone, and everything that was noted about it here. Other accounts stay. */
export async function removeAccount(wallet: Wallet): Promise<void> {
  settled();
  await forget(SEED_KEY, bytesToHex(wallet.seed)).catch((e) => {
    log(`key not removed: ${raw(e)}`);
    throw new Trouble({ code: 'keySilent' });
  });
  dropLock(tail(wallet));
  dropLink(wallet);
  dropNotes(tail(wallet));
  const { [tail(wallet)]: _, ...others } = putAside();
  memory.write(ASIDE_KEY, others);
  memory.dropAccount(wallet.payAddress);
  state.wallet = null;
  state.kept = 'browser';
  state.missing = lockedOnes().length ? 'locked' : undefined;
  letGo();
}

// ---------- where AnomaPay opens ----------

/**
 * Whether AnomaPay turns this place away. Better to hear that before sending money than after.
 * No answer within four seconds counts as no.
 */
export const turnedAway = (): Promise<boolean> =>
  Promise.race([new AnomaPayBackend(undefined, loggedFetch).settings().then(() => false, (e: unknown) => e instanceof ApiError && e.regionBlocked), pause(4_000).then(() => false)]);
