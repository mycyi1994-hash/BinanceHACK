// The way to the page of the public record that a trade has. It belongs to somebody else, who then sees from where
// it is looked at. That is said before the first time. Whoever has gone there once has read it, and is not told again.
import { recordOf } from '../../src/core/places';
import { memory } from './memory';
import { t } from './state';
import { openLink } from './telegram';

const KNOWN_KEY = 'record-v1';

/** What to say next to the button. Nothing: it has been said. */
export const recordNote = (): string => (memory.get(KNOWN_KEY) ? '' : t().receipt.openNote);

export function openRecord(hash: string): void {
  memory.set(KNOWN_KEY, '1');
  openLink(recordOf(hash));
}
