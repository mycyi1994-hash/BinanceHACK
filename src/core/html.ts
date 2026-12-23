// The chat's messages and the phone's sentences are both written as HTML. This is the way in for
// values from outside, and the way out for places that take plain text.

/** Makes a value from outside safe to put into HTML, also inside an attribute. Telegram reads these numbers too. */
export const esc = (s: string): string => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const NAMED: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"', nbsp: ' ' };

/** A sentence as it is read, without the marks. */
export const textOf = (html: string): string =>
  html
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:#(\d+)|(\w+));/g, (all, number: string | undefined, name: string) => (number ? String.fromCodePoint(Number(number)) : (NAMED[name] ?? all)));
