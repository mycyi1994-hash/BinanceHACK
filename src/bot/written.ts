// The words of a message, whatever kind of message they came in.
import type { Message } from 'grammy/types';

/** What of a message holds words, or something that does. In the order in which it is read. */
const PARTS = ['title', 'question', 'text', 'summary', 'credit', 'caption', 'description', 'explanation', 'blocks', 'items', 'cells', 'tasks', 'options'] as const;
type Part = Partial<Record<(typeof PARTS)[number], unknown>>;

/** One piece of writing: a text, several side by side, or one inside another that makes it bold or a link. */
const inOne = (x: unknown): string => (typeof x === 'string' ? x : Array.isArray(x) ? x.map(inOne).join('') : inOne((x as Part | undefined)?.text ?? ''));

/** Everything else, a line for each. */
const inLines = (x: Part): string =>
  PARTS.map((name) => {
    const part = x[name];
    const several = Array.isArray(part) && !['text', 'summary', 'credit', 'caption'].includes(name);
    return several ? part.flat().map(inLines).join('\n') : inOne(part);
  })
    .filter(Boolean)
    .join('\n');

/**
 * What somebody has written. With Telegram Premium that need not be a `text`: its editor makes headings, lists and
 * tables, and there are lists to tick off. The 24 words of an account fit into each of them, and into a poll as well.
 */
export const wordsOf = (m: Message | undefined): string => m?.text ?? m?.caption ?? inLines(m?.rich_message ?? m?.checklist ?? m?.poll ?? {});
