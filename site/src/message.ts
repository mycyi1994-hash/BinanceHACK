// The bot writes in Telegram's small HTML. The web page shows the very same text: bold, slanted,
// example commands and the framed public record are let through, anything else is shown as it is.
import { barOf, esc, kv } from '../../miniapp/src/marks';
import { textOf } from '../../src/core/html';

/** How a button of the bot looks here, by what it does: lime moves money, black is the next step, red cannot be undone. */
export const KEY = { success: 'go', primary: 'next', danger: 'alarm', plain: '' } as const;

const PART = /(<\/?[bi]>|<code>[\s\S]*?<\/code>|<blockquote>[\s\S]*?<\/blockquote>)/;
const inside = (part: string) => part.replace(/^<\w+>|<\/\w+>$/g, '');
const words = (s: string, hidden: string) =>
  s
    // What the bot has written as a sign's number, such as the "&" of S&P 500, stays that sign.
    .replace(/&(?!(?:amp|lt|gt|#\d+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // Korean goes on right after the sign, and no line may end between the two.
    .replace(/%(?=\p{L})/gu, '%\u2060')
    .replace(/█+/g, (run) => barOf(hidden, run.length * 0.62));

/** "Paid  10 USDT" and the lines after it, as a small page of the public record. */
const record = (text: string, hidden: string) =>
  `<div class="paper s draw">${text
    .split('\n')
    .map((line) => line.split(/ {2,}/))
    .map(([label, ...value]) => kv(words(label, hidden), words(value.join(' '), hidden)))
    .join('')}</div>`;

/** `tap`: example commands become buttons that send themselves. */
export function message(text: string, hidden: string, tap = false): string {
  let out = '';
  let run = '';
  const close = () => {
    if (run.trim()) out += `<span class="t">${run.replace(/^\n+|\n+$/g, '')}</span>`;
    run = '';
  };
  for (const part of text.split(PART)) {
    if (part.startsWith('<blockquote>')) {
      close();
      out += record(inside(part), hidden);
    } else if (part.startsWith('<code>')) {
      const said = inside(part);
      run += tap ? `<button type="button" class="say" data-say="${esc(textOf(said))}">${words(said, hidden)}</button>` : `<code>${words(said, hidden)}</code>`;
    } else run += /^<\/?[bi]>$/.test(part) ? part : words(part, hidden);
  }
  close();
  return out;
}
