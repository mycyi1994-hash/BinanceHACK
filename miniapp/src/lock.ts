// A lock on the key that can move the money, for whoever wants one. The phone itself asks for a
// fingerprint, a face or its own code, and only then gives out a secret: that is a passkey with the
// "prf" part of WebAuthn (https://w3c.github.io/webauthn/#prf-extension). The key is kept encrypted
// with that secret. So whoever borrows the phone, or copies what the browser keeps, has nothing.
//
// A lock that does not open must never cost anybody their money. So five rules:
//  1. It is only for those who have their 24 words. They open the account without any of this.
//  2. The open key goes only after the locked one was opened once more, from what is written down.
//  3. An account without a lock is kept exactly as before (keys.ts).
//  4. Every account has a lock of its own. Whatever is done to one of them leaves the others as they are.
//  5. A passkey that has locked something stays, also where the lock comes off. What this browser keeps may have been copied to a
//     new phone or computer. Passkeys go along with it, and what is taken back here is gone there, too.
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { base64 } from '../../src/core/format';
import { LOCKED_KEY, memory } from './memory';
import { log } from './log';
import { Trouble, raw } from './trouble';

/** What lies in the browser in place of the key. `of`: which account it is, see `tailOf`. `id`: the passkey. */
interface Locked {
  v: 1;
  of: string;
  id: Hex;
  salt: Hex;
  iv: Hex;
  box: Hex;
}
const FIELDS = ['id', 'salt', 'iv', 'box'] as const;

const isLocked = (x: unknown): x is Locked => {
  const { v, of, ...rest } = (x ?? {}) as Partial<Locked>;
  return v === 1 && typeof of === 'string' && FIELDS.every((f) => /^0x([0-9a-f]{2})+$/.test(rest[f] ?? ''));
};
/** All that stands there, also what this version cannot read: a later one may have put it there, and it may be somebody's key. */
const standing = (): unknown[] => {
  const kept = memory.read(LOCKED_KEY);
  return Array.isArray(kept) ? kept : [];
};
/** The accounts that are locked on this phone, by their names. The first is the one that this phone opens as long as no other key lies open. */
export const lockedOnes = (): string[] => standing().filter(isLocked).map((x) => x.of);

/** In one step, so that never half of it stands there. */
function write(all: unknown[]): boolean {
  if (all.length) return memory.write(LOCKED_KEY, all);
  memory.drop(LOCKED_KEY);
  return true;
}
const allBut = (of: string) => standing().filter((x) => !(isLocked(x) && x.of === of));
/** Its key lies open again, or is to go from this phone. */
export const dropLock = (of: string): void => void write(allBut(of));
/** Takes a lock off that was put on this moment and is of no use. Nobody else can have it yet, so its passkey goes with it. */
export function undoLock(of: string): void {
  const made = standing().filter(isLocked).filter((x) => x.of === of);
  dropLock(of);
  for (const { id } of made) takeBack(id);
}
/** From now on this is the one that opens here. */
export function lockedFirst(of: string): void {
  const it = standing().filter((x) => isLocked(x) && x.of === of);
  if (it.length) write([...it, ...allBut(of)]);
}

/**
 * A passkey that has never locked anything would stay among the phone's passwords for good, one more with every try, and look like a
 * way back into the account. So the phone is told that it is of no use. Not every browser can do that.
 */
function takeBack(id: Hex): void {
  // As long as something stands there that it opens, it is somebody's key.
  if (standing().some((x) => (x as Partial<Locked> | null)?.id === id)) return;
  const credentialId = base64(bytes(id)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  const { PublicKeyCredential: can } = globalThis as { PublicKeyCredential?: { signalUnknownCredential?: (which: { rpId: string; credentialId: string }) => Promise<void> } };
  can?.signalUnknownCredential?.({ rpId: location.hostname, credentialId }).catch((e) => log(`passkey not taken back: ${raw(e)}`));
}

/** Whether this phone has something of its own to ask with, and a browser that lets a page use it. */
export const lockable = async (): Promise<boolean> =>
  (await globalThis.PublicKeyCredential?.isUserVerifyingPlatformAuthenticatorAvailable?.().catch(() => false)) === true;

const random = (n: number): Uint8Array<ArrayBuffer> => crypto.getRandomValues(new Uint8Array(n));
const bytes = (hex: Hex) => hexToBytes(hex) as Uint8Array<ArrayBuffer>;
/** The phone takes its time, and so does the person. */
const WAIT_MS = 120_000;
const secretIn = (c: Credential | null): BufferSource | undefined => (c as PublicKeyCredential | null)?.getClientExtensionResults().prf?.results?.first;

/** Has the phone ask who is there, and takes what it gives out for this passkey then. The same every time. */
async function secretOf({ id, salt }: Pick<Locked, 'id' | 'salt'>): Promise<BufferSource | undefined> {
  const publicKey: PublicKeyCredentialRequestOptions = {
    challenge: random(32), timeout: WAIT_MS, userVerification: 'required', allowCredentials: [{ type: 'public-key', id: bytes(id) }],
    extensions: { prf: { eval: { first: bytes(salt) } } },
  };
  return secretIn(await navigator.credentials.get({ publicKey }));
}

async function cipher(secret: BufferSource): Promise<CryptoKey> {
  const from = await crypto.subtle.importKey('raw', secret, 'HKDF', false, ['deriveKey']);
  const how = { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(), info: new TextEncoder().encode('AnomaEASY lock/v1') };
  return crypto.subtle.deriveKey(how, from, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}
/** What is in the box goes with the name of the account on it: neither can be changed without the other. */
const terms = ({ iv, of }: Pick<Locked, 'iv' | 'of'>) => ({ name: 'AES-GCM', iv: bytes(iv), additionalData: new TextEncoder().encode(of) });

const open = async (kept: Locked, secret: BufferSource): Promise<Uint8Array<ArrayBuffer>> => new Uint8Array(await crypto.subtle.decrypt(terms(kept), await cipher(secret), bytes(kept.box)));

/**
 * Locks this key, and proves from what was written down that it opens again. The phone asks twice: for
 * the lock, and for the proof. When anything about it goes wrong, nothing has changed. The open key is
 * still there afterwards: to take it away is up to the caller, who has to see to it that it lies open now.
 */
export async function lock(seed: Uint8Array<ArrayBuffer>, of: string): Promise<void> {
  const salt = random(32);
  const made = await navigator.credentials
    .create({
      publicKey: {
        rp: { name: 'AnomaEASY' }, user: { id: random(16), name: `AnomaEASY ${of}`, displayName: `AnomaEASY ${of}` }, challenge: random(32), timeout: WAIT_MS,
        pubKeyCredParams: [{ type: 'public-key', alg: -7 }, { type: 'public-key', alg: -257 }],
        authenticatorSelection: { authenticatorAttachment: 'platform', residentKey: 'required', userVerification: 'required' },
        extensions: { prf: { eval: { first: salt } } },
      },
    })
    .catch(refused('notLocked')) as PublicKeyCredential | null;
  if (!made) throw new Trouble({ code: 'notLocked' });
  const id = bytesToHex(new Uint8Array(made.rawId));
  try {
    // Some phones give the secret out at once, others only when they are asked for it.
    const [atOnce, later] = [secretIn(made), made.getClientExtensionResults().prf?.enabled === true];
    const secret = atOnce ?? (later ? await secretOf({ id, salt: bytesToHex(salt) }).catch(refused('notLocked')) : undefined);
    if (!secret) throw new Trouble({ code: 'noLock' });
    const about = { v: 1, of, id, salt: bytesToHex(salt), iv: bytesToHex(random(12)) } as const;
    const box = bytesToHex(new Uint8Array(await crypto.subtle.encrypt(terms(about), await cipher(secret), seed)));
    if (!write([{ ...about, box } satisfies Locked, ...allBut(of)])) throw new Trouble({ code: 'noStorage' });
    const kept = keptOf(of);
    const again = await open(kept, atOnce ? ((await secretOf(kept).catch(refused('notLocked'))) ?? new Uint8Array()) : secret);
    if (bytesToHex(again) !== bytesToHex(seed)) throw new Error('another key came out of the lock');
  } catch (e) {
    // Only this one. What another window has written in the meantime is not touched.
    write(standing().filter((x) => !(isLocked(x) && x.id === id)));
    takeBack(id);
    log(`not locked: ${raw(e)}`);
    throw e instanceof Trouble ? e : new Trouble({ code: 'noLock' });
  }
}

function keptOf(of?: string): Locked {
  const kept = standing().filter(isLocked).find((x) => of === undefined || x.of === of);
  if (!kept) throw new Trouble({ code: 'notOpened' });
  return kept;
}
/** Opens the key of this account, or of the first one that is locked here. It stays locked for the next time. */
export async function unlock(of?: string): Promise<Uint8Array<ArrayBuffer>> {
  const kept = keptOf(of);
  const secret = await secretOf(kept).catch(refused('notOpened'));
  if (!secret) throw new Trouble({ code: 'notOpened' });
  return open(kept, secret).catch(refused('notOpened'));
}

/** The person has pressed "Cancel", the phone did not know them, or the passkey is gone: a browser does not tell which. */
const refused = (code: 'notLocked' | 'notOpened') => (e: unknown): never => {
  log(`the phone's own lock: ${raw(e)}`);
  throw new Trouble({ code });
};
