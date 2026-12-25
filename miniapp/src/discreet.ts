// Somebody may be looking over a shoulder. With one press the amounts of this account are covered on
// this phone. What says nothing about its owner stays as it is: prices and percentages.
import { memory } from './memory';
import { t } from './state';
import { bar } from './ui';

const KEY = 'discreet-v1';
let covered: boolean | undefined;

/** Whether the person wants their amounts covered. Kept on this phone. */
export const discreet = (): boolean => (covered ??= memory.get(KEY) === 'yes');
export function setDiscreet(to: boolean): void {
  covered = to;
  memory.set(KEY, to ? 'yes' : 'no');
}

/** For a moment both are there: the amount, and the glass that slides over it or off it. */
let sliding = false;
const SLIDE = 340;

/** An amount that is theirs alone: as it is, or a bar in its place. */
export const mine = (text: string, width = 3): string =>
  sliding ? `<span class="slide ${discreet() ? 'on' : 'off'}"><span>${text}</span>${bar(width)}</span>` : discreet() ? bar(width) : text;

/** The same amount on a page that everybody gets. There a bar would say that others do not see it, so it is a word that covers it. */
export const publicly = (text: string): string => (discreet() ? t().eye.public : text);

/** Slides the glass over all amounts, or off them. Afterwards nothing of what is covered is left in the page, nor does it get into another screen meanwhile. */
export function cover(draw: () => void): void {
  setDiscreet(!discreet());
  sliding = true;
  draw();
  sliding = false;
  setTimeout(draw, SLIDE);
}
