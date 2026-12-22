// The account's seed as 24 ordinary words, so it can be written down and typed back in.
// Standard BIP-39 encoding of the 32 seed bytes; nothing is stored or sent here.
import { entropyToMnemonic, mnemonicToEntropy, validateMnemonic } from '@scure/bip39';
import { wordlist } from '@scure/bip39/wordlists/english';

export function seedToWords(seed: Uint8Array): string {
  if (seed.length !== 32) throw new Error('Seed must be 32 bytes');
  return entropyToMnemonic(seed, wordlist);
}

/** Returns the seed, or null when the words are not a valid 24-word backup. */
export function wordsToSeed(words: string): Uint8Array<ArrayBuffer> | null {
  const clean = words.trim().toLowerCase().split(/\s+/).join(' ');
  if (clean.split(' ').length !== 24 || !validateMnemonic(clean, wordlist)) return null;
  return new Uint8Array(mnemonicToEntropy(clean, wordlist)) as Uint8Array<ArrayBuffer>;
}
