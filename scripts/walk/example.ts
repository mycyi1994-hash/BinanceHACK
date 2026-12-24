// Nobody has the key of an account that was made for a film or for a picture: money sent to its
// address would be lost. So both show one address wherever the app shows one, and that one is
// plainly an example.
import { EXAMPLE_ADDRESS, inGroups, shortAddress } from '../../src/core/format';

export const EXAMPLE = { short: shortAddress(EXAMPLE_ADDRESS), groups: inGroups(EXAMPLE_ADDRESS) };

/** Runs in the page, where there is nothing of this file but what it is given. */
export function showExample(doc: Document, { short, groups }: typeof EXAMPLE): void {
  for (const whole of doc.querySelectorAll('.addr')) {
    if (whole.textContent!.startsWith('0x')) whole.querySelectorAll('i').forEach((part, i) => part.textContent !== groups[i] && (part.textContent = groups[i]));
  }
  const texts = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  while (texts.nextNode()) {
    const node = texts.currentNode as Text;
    const text = node.data.replace(/0x[\da-f]{4}…[\da-f]{4}/gi, short);
    if (node.data !== text) node.data = text;
  }
}
