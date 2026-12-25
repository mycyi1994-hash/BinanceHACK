// What is different under a finger. Most of it is Safari's own way, and with it that of every app on an
// iPhone that shows a page, Telegram among them.

/**
 * A button there looks pressed only if the page listens to touches at all: without that nothing answers the finger.
 * And a button that is pressed does not get the focus. So nobody knows where to go back to when what it has opened is
 * closed again, and whoever has the screen read out loud would begin at its top each time.
 */
export function pressAsElsewhere(): void {
  document.addEventListener('touchstart', () => undefined, { passive: true });
  document.addEventListener(
    'click',
    (e) => {
      const pressed = (e.target as Element).closest<HTMLElement>('button, a[href]');
      const here = document.activeElement;
      // Whoever is typing goes on typing, and the keyboard stays open.
      if (pressed && pressed !== here && !here?.matches('input, textarea')) pressed.focus({ preventScroll: true });
    },
    true,
  );
}

/** Less than this is the browser's own bar, which comes and goes. */
const KEYBOARD_PX = 100;

/**
 * The keyboard of a phone lies over the page without making it any shorter, and with it over the button that one has
 * just filled in the field for. How high it reaches stands in `--keys`, and whatever keeps to the lower edge keeps above that.
 */
export function clearOfKeyboard(): void {
  const view = window.visualViewport;
  if (!view) return;
  /** How high the window is without a keyboard. Turned on its side, it is another one. On a computer a lower window is only that. */
  let full = { width: 0, height: 0 };
  const finger = window.matchMedia('(pointer: coarse)');
  const look = () => {
    const { innerWidth: width, innerHeight: height } = window;
    if (width !== full.width || height > full.height || !finger.matches) full = { width, height };
    // Enlarged with two fingers, the window shows less of the page as well.
    const typing = view.scale < 1.01 && !!document.activeElement?.matches('input:not([inputmode=none]), textarea');
    // It lies over the window, or the app around the page has made the window shorter for it.
    const up = typing && full.height - view.height > KEYBOARD_PX;
    document.documentElement.toggleAttribute('data-keys', up);
    document.documentElement.style.setProperty('--keys', `${up ? Math.max(0, Math.round(height - view.offsetTop - view.height)) : 0}px`);
  };
  view.addEventListener('resize', look);
  view.addEventListener('scroll', look);
  // Where the app around the page makes the page shorter as well, only the window says so.
  window.addEventListener('resize', look);
  look();
}
/** Nothing more is to be typed: the keyboard goes, and what it lay over can be read. On a computer whoever goes by keyboard stays in the field. */
export function closeKeyboard(field: HTMLElement): void {
  if (document.documentElement.hasAttribute('data-keys')) field.blur();
}
