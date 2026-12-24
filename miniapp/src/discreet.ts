// Somebody may be looking over a shoulder. With one press the amounts of this account are covered on
// this phone. What everybody can see anyway stays as it is: prices, percentages, the public record.
import { memory } from './memory';
import { bar } from './ui';

const KEY = 'discreet-v1';
let covered: boolean | undefined;

/** Whether the person wants their amounts covered. Kept on this phone. */
export const discreet = (): boolean => (covered ??= memory.get(KEY) === 'yes');
export function setDiscreet(to: boolean): void {
  covered = to;
  memory.set(KEY, to ? 'yes' : 'no');
}

/** An amount that is theirs alone: as it is, or a bar in its place. */
export const mine = (text: string, width = 3): string => (discreet() ? bar(width) : text);
