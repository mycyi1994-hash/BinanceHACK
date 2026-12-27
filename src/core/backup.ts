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

/** The words of the list are from three to eight letters long. */
const LENGTHS = [3, 4, 5, 6, 7, 8];
/** By place in a lump of letters: into how many words of the list all that follows can be cut. */
function cuts(lump: string): Array<Set<number>> {
  const from = Array.from({ length: lump.length + 1 }, () => new Set<number>());
  from[lump.length]!.add(0);
  for (let i = lump.length - LENGTHS[0]!; i >= 0; i--) for (const n of LENGTHS) if (KNOWN.has(lump.slice(i, i + n))) for (const more of from[i + n] ?? []) from[i]!.add(more + 1);
  return from;
}
/** Whether so many words of the list, or more, were run together here, with nothing in between: "abandonabilityable". */
const isLump = (word: string): boolean => word.length >= 8 * LENGTHS[0]! && [...cuts(word)[0]!].some((n) => n >= 8);

/**
 * The 24 words with spaces between them, out of a text where some of them have run together. There may be more than one
 * way to cut it: "actor" is a word, and so is "act". Then the last letters tell which one is meant, for they are a check
 * of all the others. Nothing when it is not certain, nor while every word is one of the list: somebody is still typing.
 */
export function spaced(text: string): string | undefined {
  const words = wordsIn(text);
  if (words.every((w) => KNOWN.has(w))) return undefined;
  const lump = words.join('');
  if (words.length >= 24 || lump.length < 24 * LENGTHS[0]! || lump.length > 24 * LENGTHS.at(-1)!) return undefined;
  const from = cuts(lump);
  const found: string[] = [];
  let tries = 0;
  const go = (at: number, left: number, taken: string[]): void => {
    if (found.length > 1 || ++tries > 100_000) return;
    if (!left) return void (validateMnemonic(taken.join(' '), wordlist) && found.push(taken.join(' ')));
    for (const n of LENGTHS) if (from[at + n]?.has(left - 1) && KNOWN.has(lump.slice(at, at + n))) go(at + n, left - 1, [...taken, lump.slice(at, at + n)]);
  };
  if (from[0]!.has(24)) go(0, 24, []);
  return found.length === 1 && tries <= 100_000 ? found[0] : undefined;
}

/** The key may be written in groups. Behind a slash it is the number of a transaction, in a link. */
const KEY = /(?<![\w/])(?:0x)?(?:[\da-f]\s?){63}[\da-f](?![\da-z])/i;

/**
 * What a text gives away: the words that open an account, or its key, which looks like the number
 * of a transaction. The words: eight side by side, also with nothing in between, or twelve and more with a slip among them.
 * Measured on two million ordinary English sentences: one in 24,000 looks like that.
 */
export function secretIn(text: string): 'words' | 'key' | undefined {
  if (KEY.test(text)) return 'key';
  const { words, known } = listed(text);
  if (words >= 12 && known >= words * 0.8) return 'words';
  if (wordsIn(text).some(isLump)) return 'words';
  let inARow = 0;
  return wordsIn(text).some((w) => (inARow = KNOWN.has(w) ? inARow + 1 : 0) >= 8) ? 'words' : undefined;
}

/** The same without a word that is still being typed: the last one counts once something follows it. */
export const finishedWordsIn = (text: string): string[] => wordsIn(text).slice(0, /\p{L}$/u.test(text) ? -1 : undefined);

/** The first word that is in no list, with its place (from 1). */
export function oddWord(words: string[]): { place: number; word: string } | undefined {
  const word = words.find((x) => !KNOWN.has(x));
  return word === undefined ? undefined : { place: words.indexOf(word) + 1, word };
}

/** How many slips of the pen lie between two words: a letter too many, one too few, another one, or two that changed places. */
function slips(a: string, b: string): number {
  /** By row and column: how many between the first letters of the one and of the other, so many of each. */
  const so = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i + j));
  const at = (i: number, j: number): number => so[i]?.[j] ?? Infinity;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      const changed = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      so[i]![j] = Math.min(at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + (a[i - 1] === b[j - 1] ? 0 : 1), changed ? at(i - 2, j - 2) + 1 : Infinity);
    }
  return at(a.length, b.length);
}

const MOST = 3;
/**
 * Words of the list that somebody may mean by one that is not in it. First those that begin like
 * it: some note only the first four letters, which are enough to tell all of the words apart.
 */
function meant(word: string): string[] {
  const within = word.length < 5 ? 1 : 2;
  // By length first: what was pasted may be one endless word.
  const close = wordlist.filter((w) => Math.abs(w.length - word.length) <= within).map((w) => ({ w, off: slips(word, w) })).filter((x) => x.off <= within).sort((a, b) => a.off - b.off);
  return [...new Set([...beginning(word), ...close.map((x) => x.w)])].slice(0, MOST);
}
const beginning = (start: string): string[] => wordlist.filter((w) => w !== start && w.startsWith(start));

/**
 * What to propose to somebody who is typing their words in, and for which of them (from 1). A word
 * that is in no list comes first. Otherwise it is the one in front of the cursor, from its third
 * letter on.
 */
export function proposed(text: string, cursor = text.length): { place: number; words: string[] } {
  const slip = oddWord(finishedWordsIn(text));
  if (slip) return { place: slip.place, words: meant(slip.word) };
  const [before, after] = [text.slice(0, cursor), text.slice(cursor)];
  const typed = wordsIn(before);
  const word = /\p{L}$/u.test(before) && !/^\p{L}/u.test(after) ? typed.at(-1)! : '';
  if (word.length < 3) return { place: typed.length, words: [] };
  const words = beginning(word).slice(0, MOST);
  return { place: typed.length, words: words.length || KNOWN.has(word) ? words : meant(word) };
}

/** The text with another word in that place, and where the cursor goes then: behind it, ready for the next one. */
export function putWord(typed: string, place: number, word: string): { text: string; cursor: number } {
  const text = typed.normalize('NFKC');
  const old = [...text.matchAll(/\p{L}+/gu)][place - 1];
  // It has been taken out meanwhile, so it goes to the end.
  if (!old) return putWord(`${text} ${word}`.trim(), wordsIn(text).length + 1, word);
  const rest = text.slice(old.index + old[0].length) || ' ';
  return { text: text.slice(0, old.index) + word + rest, cursor: old.index + word.length + 1 };
}

/** Returns the seed, or null when the words are not a valid 24-word backup. */
export function wordsToSeed(text: string): Uint8Array<ArrayBuffer> | null {
  const words = wordsIn(text);
  const clean = words.join(' ');
  if (words.length !== 24 || !validateMnemonic(clean, wordlist)) return null;
  return new Uint8Array(mnemonicToEntropy(clean, wordlist)) as Uint8Array<ArrayBuffer>;
}
