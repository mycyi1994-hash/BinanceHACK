// The account's seed as 24 ordinary words, so it can be written down and typed back in.
// Standard BIP-39 encoding of the 32 seed bytes; nothing is stored or sent here.
import { entropyToMnemonic, mnemonicToEntropy, validateMnemonic } from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english';

export function seedToWords(seed: Uint8Array): string {
  if (seed.length !== 32) throw new Error('Seed must be 32 bytes');
  return entropyToMnemonic(seed, wordlist);
}

/** The words in a typed text. Numbers, commas and line breaks between them do not matter: many people number their paper. */
export const wordsIn = (text: string): string[] => text.toLowerCase().split(/[\s\d.,;:()-]+/).filter(Boolean);

const KNOWN = new Set(wordlist);

/**
 * What a text gives away: the words that open an account, or its key. The key looks like a
 * transaction number; in a link it is one. Nothing the bot is asked in earnest consists of such words only.
 */
export function secretIn(text: string): 'words' | 'key' | undefined {
  if (/(?<![\w/])(?:0x)?[\da-f]{64}(?![\da-z])/i.test(text)) return 'key';
  const words = wordsIn(text);
  const known = words.filter((w) => KNOWN.has(w)).length;
  return (words.length >= 8 && known === words.length) || (words.length >= 12 && known >= words.length * 0.8) ? 'words' : undefined;
}

/** The same without a word that is still being typed: the last one counts once something follows it. */
export const finishedWordsIn = (text: string): string[] => wordsIn(text).slice(0, /[a-z]$/i.test(text) ? -1 : undefined);

/** The first word that is in no list, with its place (from 1). */
export function oddWord(words: string[]): { place: number; word: string } | undefined {
  const at = words.findIndex((x) => !KNOWN.has(x));
  return at < 0 ? undefined : { place: at + 1, word: words[at] };
}

/** Returns the seed, or null when the words are not a valid 24-word backup. */
export function wordsToSeed(text: string): Uint8Array<ArrayBuffer> | null {
  const words = wordsIn(text);
  const clean = words.join(' ');
  if (words.length !== 24 || !validateMnemonic(clean, wordlist)) return null;
  return new Uint8Array(mnemonicToEntropy(clean, wordlist)) as Uint8Array<ArrayBuffer>;
}
