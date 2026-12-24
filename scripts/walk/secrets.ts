// What must never leave a phone: its key, what is worked out from it to sign with, and the 24
// words. Every request of the walk is searched for them, whoever it went to.
import { hexToBytes } from 'viem';
import { depositKeyFromSeed, keyringFromSeed, viewKeysOf } from '../../src/core/account.js';
import { seedToWords } from '../../src/core/backup.js';

/** The ways in which bytes may be written into a request. */
const writings = (bytes: Uint8Array): string[] => {
  const b = Buffer.from(bytes);
  return [b.toString('hex'), b.toString('hex').toUpperCase(), b.toString('base64').replace(/=+$/, ''), b.toString('base64url'), b.toString('latin1'), [...b].join(',')];
};

export function secretsOf(key: string): Record<string, string[]> {
  const seed = Uint8Array.from(Buffer.from(key.slice(2), 'hex'));
  const words = seedToWords(seed).split(' ');
  return {
    'the key': writings(seed),
    'the signing key': writings(keyringFromSeed(seed).authorityKeyPair.privateKey),
    'the key of the deposit address': writings(hexToBytes(depositKeyFromSeed(seed))),
    // Four words in a row are enough to recognise them.
    'the 24 words': [' ', ',', ', ', '","', '\\n'].flatMap((between) => Array.from({ length: 6 }, (_, i) => words.slice(i * 4, i * 4 + 4).join(between))),
  };
}
/** The view-only keys, which the bot is given. A search that does not find these finds nothing. */
export const seeOnlyOf = (key: string): string[] => Object.values(viewKeysOf(keyringFromSeed(Uint8Array.from(Buffer.from(key.slice(2), 'hex')))));

/** One request, all of it as text: the address, also as it was meant, what stands above, and the body byte by byte. */
export function wholeOf(r: { url(): string; headers(): Record<string, string>; postDataBuffer(): Buffer | null }): string {
  const url = r.url();
  let meant = url;
  try {
    meant = decodeURIComponent(url.replace(/\+/g, ' '));
  } catch {
    // Then it stands there as it is.
  }
  return [url, meant, ...Object.values(r.headers()), r.postDataBuffer()?.toString('latin1') ?? ''].join('\n');
}

/** Runs in the page: tells of every key that is put into one of the phone's storages. */
export const TELLS_KEYS = `(() => {
  const set = Storage.prototype.setItem;
  Storage.prototype.setItem = function (name, value) {
    if (/seed|telegram-/.test(name)) for (const key of String(value).match(/0x[0-9a-f]{64}/g) ?? []) window.__key?.(key);
    return set.call(this, name, value);
  };
})()`;
