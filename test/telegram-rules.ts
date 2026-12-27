// What Telegram takes, and what it would send back with "400 Bad Request": then a person gets
// nothing at all. The stand-ins for Telegram in these tests ask this.
//   https://core.telegram.org/bots/api#html-style , #sendmessage , #inlinekeyboardbutton

import { readPress } from '../src/bot/presses.js';
import type { Reply } from '../src/bot/reply.js';

const TAGS = new Set(['b', 'strong', 'i', 'em', 'u', 'ins', 's', 'strike', 'del', 'span', 'tg-spoiler', 'a', 'tg-emoji', 'code', 'pre', 'blockquote', 'tg-time']);
const SIGNS: Record<string, string> = { lt: '<', gt: '>', amp: '&', quot: '"' };

/** What is wrong with a message as Telegram sees it, or nothing. */
export function refusedBy({ text, buttons = [] }: Pick<Reply, 'text' | 'buttons'>): string | undefined {
  const open: string[] = [];
  let plain = '';
  for (let at = 0; at < text.length; ) {
    if (text[at] === '<') {
      const tag = /^<(\/?)([a-z][a-z-]*)((?:\s+[a-z-]+(?:="[^"<>]*")?)*)\s*>/i.exec(text.slice(at));
      if (!tag) return `"<" begins no tag, at "${text.slice(at, at + 30)}"`;
      const [whole, closing, name] = tag;
      if (!TAGS.has(name)) return `unsupported tag "${name}"`;
      if (!closing) open.push(name);
      else if (open.pop() !== name) return `"${whole}" closes what is not open`;
      at += whole.length;
    } else if (text[at] === '&') {
      const sign = /^&(?:#(\d+)|#x([\da-f]+)|(\w+));/i.exec(text.slice(at));
      const said = sign && (sign[1] ? String.fromCodePoint(Number(sign[1])) : sign[2] ? String.fromCodePoint(parseInt(sign[2], 16)) : SIGNS[sign[3]]);
      if (!sign || said === undefined) return `"&" stands for nothing that Telegram knows, at "${text.slice(at, at + 30)}"`;
      plain += said;
      at += sign[0].length;
    } else plain += text[at++];
  }
  if (open.length) return `"${open.at(-1)}" is never closed`;
  if (!plain.trim()) return 'the text is empty';
  if (plain.length > 4096) return `the text is too long: ${plain.length} of 4096`;
  if (buttons.some((row) => !row.length)) return 'a row without a button';
  const all = buttons.flat();
  if (all.length > 100) return `too many buttons: ${all.length}`;
  for (const b of all) {
    if (!b.text.trim()) return 'a button without a text';
    if ([b.webApp, b.url, b.data].filter((x) => x !== undefined).length !== 1) return `a button has to do one thing and no more: ${b.text}`;
    if (b.webApp !== undefined && !/^https:\/\/\S+$/.test(b.webApp)) return `no address for a web app: ${b.webApp}`;
    if (b.url !== undefined && !/^(https?|tg):\/\/\S+$/.test(b.url)) return `no address for a button: ${b.url}`;
    if (b.data !== undefined && (!b.data || Buffer.byteLength(b.data) > 64)) return `a button may send 64 bytes: ${b.data}`;
    // Telegram would take this one. The bot itself would not know what it means.
    if (b.data !== undefined && !readPress(b.data)) return `the bot does not understand its own button: ${b.data}`;
  }
  return undefined;
}

/** How many signs a person reads. */
export const lengthOf = (text: string): number => text.replace(/<[^>]*>/g, '').replace(/&#?\w+;/g, 'x').length;
