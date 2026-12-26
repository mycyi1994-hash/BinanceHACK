// What the bot says by itself may pop up on a locked phone, in front of others. So the texts carry
// their coins and amounts under a cover, and here is decided how a person gets to read them.
import { isCovered, uncover } from '../core/html.js';
import type { UserRecord } from './records.js';
import { WORDS } from './texts.js';

/** `explains`: this once, a line below says what the cover is for. */
export function coveredFor({ openly, coverTold, lang }: Pick<UserRecord, 'openly' | 'coverTold' | 'lang'>, text: string): { text: string; explains: boolean } {
  if (openly) return { text: uncover(text), explains: false };
  const explains = !coverTold && isCovered(text);
  return { text: explains ? `${text}\n\n${WORDS[lang ?? 'en'].covered}` : text, explains };
}
