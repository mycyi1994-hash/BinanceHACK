// The account's seed as 24 ordinary words, so it can be written down and typed back in.
// Standard BIP-39 encoding of the 32 seed bytes; nothing is stored or sent here.
import { entropyToMnemonic, mnemonicToEntropy, validateMnemonic } from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english';

export function seedToWords(seed: Uint8Array): string {
  if (seed.length !== 32) throw new Error('Seed must be 32 bytes');
  return entropyToMnemonic(seed, wordlist);
}

/**
 * The words in a typed text. Whatever stands between them does not matter: many people number their
 * paper, put each word on a line of its own, or copy them out of a list with quotation marks.
 */
export const wordsIn = (text: string): string[] => text.normalize('NFKC').toLowerCase().split(/[^\p{L}]+/u).filter(Boolean);

const KNOWN = new Set(wordlist);

/**
 * How many different words a text has, and how many of them stand in the list that the 24 words
 * come from. Different ones: a label in front of every word, as in "no. 1 …, no. 2 …", hides nothing.
 */
export function listed(text: string): { words: number; known: number } {
  const words = [...new Set(wordsIn(text))];
  return { words: words.length, known: words.filter((w) => KNOWN.has(w)).length };
}

/** The key may be written in groups. Behind a slash it is the number of a transaction, in a link. */
const KEY = /(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;

/**
 * What a text gives away: the words that open an account, or its key, which looks like the number
 * of a transaction. The words: eight side by side, or twelve and more with a slip among them.
 * Measured on two million ordinary English sentences: one in 24,000 looks like that.
 */
export function secretIn(text: string): 'words' | 'key' | undefined {
  if (KEY.test(text)) return 'key';
  const { words, known } = listed(text);
  if (words >= 12 && known >= words * 0.8) return 'words';
  let inARow = 0;
  return wordsIn(text).some((w) => (inARow = KNOWN.has(w) ? inARow + 1 : 0) >= 8) ? 'words' : undefined;
}

/** The same without a word that is still being typed: the last one counts once something follows it. */
export const finishedWordsIn = (text: string): string[] => wordsIn(text).slice(0, /\p{L}$/u.test(text) ? -1 : undefined);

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
