// The bot writes in Telegram's small HTML. The web page shows the very same text: bold, slanted,
// example commands and the framed public record are let through, anything else is shown as it is.
import { barOf, esc, kv } from '../../miniapp/src/marks';

const PART = /(<\/?[bi]>|<code>[\s\S]*?<\/code>|<blockquote>[\s\S]*?<\/blockquote>)/;
const inside = (part: string) => part.replace(/^<\w+>|<\/\w+>$/g, '');
const words = (s: string, hidden: string) =>
  s
    .replace(/&(?!(?:amp|lt|gt);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/█+/g, (run) => barOf(hidden, run.length * 0.62));
const raw = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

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
      run += tap ? `<button type="button" class="say" data-say="${esc(raw(said))}">${words(said, hidden)}</button>` : `<code>${words(said, hidden)}</code>`;
    } else run += /^<\/?[bi]>$/.test(part) ? part : words(part, hidden);
  }
  close();
  return out;
}
