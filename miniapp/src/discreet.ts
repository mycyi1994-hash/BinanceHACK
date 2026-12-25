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

/** For a moment both are there: the amount, and the glass that slides over it or off it. */
let sliding = false;
const SLIDE = 340;

/** An amount that is theirs alone: as it is, or a bar in its place. */
export const mine = (text: string, width = 3): string =>
  sliding ? `<span class="slide ${discreet() ? 'on' : 'off'}"><span>${text}</span>${bar(width)}</span>` : discreet() ? bar(width) : text;

/** Slides the glass over all amounts, or off them. Afterwards nothing of what is covered is left in the page. */
export function cover(draw: () => void): void {
  setDiscreet(!discreet());
  sliding = true;
  draw();
  setTimeout(() => {
    sliding = false;
    draw();
  }, SLIDE);
}
