// The bot writes in Telegram's small HTML. The web page shows the very same text, with a look of
// its own for everything that Telegram has a look for. Whatever else is in it is shown as it is.
import { barOf, bound, esc, kv } from '../../miniapp/src/marks';
import { textOf } from '../../src/core/html';
import { cap } from '../../src/core/shared-words';

/** How a button of the bot looks here, by what it does: lime moves money, black is the next step, red cannot be undone. */
export const KEY = { success: 'go', primary: 'next', danger: 'alarm', plain: '' } as const;

/** What is said to those who cannot see them: of the black bars in a record, and of a cover that a tap takes away. */
interface Unseen {
  hidden: string;
  covered: string;
  /** How the line of a record begins that says what an ordinary bot would have written. */
  ordinary: string;
}

const BLOCK = /(<blockquote(?: expandable)?>[\s\S]*?<\/blockquote>)/;
const MARK = /(<\/?(?:b|i|tg-spoiler)>|<\/?tg-time[^>]*>|<code>[\s\S]*?<\/code>)/;
const inside = (part: string) => part.replace(/^<[^>]*>|<\/[^>]*>$/g, '');

const words = (s: string, say: Unseen) =>
  s
    // What the bot has written as a sign's number, such as the "&" of S&P 500, stays that sign.
    .replace(/&(?!(?:amp|lt|gt|#\d+);)/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    // The bar drawn here says by itself what the word behind it is there for.
    .replace(/(█+) \([^)]*\)/g, (_, run: string) => barOf(say.hidden, run.length));

function marked(text: string, say: Unseen, tap: boolean): string {
  const one = (part: string): string => {
    if (part === '<tg-spoiler>') return `<button type="button" class="veil" aria-label="${esc(say.covered)}"><span>`;
    if (part === '</tg-spoiler>') return '</span></button>';
    // Around a moment that Telegram would tell in the reader's own time. The page knows that time and never needs it.
    if (/^<\/?tg-time/.test(part)) return '';
    if (/^<\/?[bi]>$/.test(part)) return part;
    if (!part.startsWith('<code>')) return words(part, say);
    const said = inside(part);
    return tap ? `<button type="button" class="say" data-say="${esc(textOf(said))}">${words(said, say)}</button>` : `<code>${words(said, say)}</code>`;
  };
  // A mark behind a button would stand on the next line alone.
  return text.split(MARK).map(one).join('').replace(/<button type="button" class="say"[^>]*>(?:(?!<\/button>).)*<\/button>[.,!?)]/gs, '<span class="with">$&</span>');
}

/**
 * "Trader: ███" and the lines around it, as a small page of the public record. What an ordinary bot would have
 * written is no line of that page: it looks out from behind, in red, as wherever else the two are shown.
 */
function record(text: string, say: Unseen): string {
  const rows = text.split('\n').map((line) => {
    const [label = '', ...value] = line.split(/ {2,}|: /);
    return [marked(label, say, false), marked(value.map(cap).join(' '), say, false)] as const;
  });
  const lines = (some: typeof rows) => some.map(([label, value]) => kv(label, value)).join('');
  const [who, bot] = rows.slice(-2);
  if (!who || bot?.[0] !== say.ordinary) return `<div class="paper s draw">${lines(rows)}</div>`;
  const [[trader, hidden], [ordinary, shown]] = [who, bot];
  return `<div class="twice draw" data-at="0"><div class="paper s"><div class="same">${lines(rows.slice(0, -2))}</div><div class="apart"><span><span>${trader}</span><span></span></span>${hidden}</div></div><div class="paper s naked"><div class="apart"><span><span></span><span>${ordinary}</span></span><span class="open">${shown}</span></div></div></div>`;
}

/** A list that stays folded until somebody wants to know. Its first line says what is in it. */
function fold(text: string, say: Unseen): string {
  const [head = '', ...list] = text.split('\n');
  return `<details class="fold"><summary><span class="t">${marked(head, say, false)}</span></summary><span class="t">${marked(list.join('\n'), say, false)}</span></details>`;
}

/** `tap`: example commands become buttons that send themselves. */
export const message = (text: string, say: Unseen, tap = false): string =>
  bound(
    text
      .split(BLOCK)
      .map((part) => {
        if (part.startsWith('<blockquote>')) return record(inside(part), say);
        if (part.startsWith('<blockquote')) return fold(inside(part), say);
        const run = part.replace(/^\n+|\n+$/g, '');
        return run.trim() ? `<span class="t">${marked(run, say, tap)}</span>` : '';
      })
      .join(''),
  );

/** One tap takes away all covers of a message. Whoever went by keyboard goes on at what they have uncovered. */
export function uncoverAll(shown: Element): void {
  const here = shown.contains(document.activeElement);
  shown.querySelectorAll('.veil').forEach((veil, i) => {
    const seen = document.createElement('span');
    seen.className = 'seen';
    seen.append(...veil.firstElementChild!.childNodes);
    veil.replaceWith(seen);
    if (i || !here) return;
    seen.tabIndex = -1;
    seen.focus({ preventScroll: true });
  });
}
