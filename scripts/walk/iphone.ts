// The ways of an iPhone, for a Chromium that has none of them. Safari has them, and so has every app there that
// shows a page, since all of them show it with Safari's engine. Telegram is one of those.
//   A button that is pressed gets no focus, and what had it loses it, unless one was typing there
//     (HTMLFormControlElement::isMouseFocusable in WebKit's source).
//   It looks pressed only on a page that listens to touches (Apple's Safari Web Content Guide, "Highlighting Elements").
//   The keyboard lies over the page: only `visualViewport` gets shorter, not the window, and not 100dvh.
// `__listens` tells what the page listens to, and `__keyboard(px)` brings the keyboard up or, with 0, down. It goes by
// itself as well, once nobody is in a field any more.
export const IPHONE = `{
  addEventListener('mousedown', (e) => {
    const pressed = e.target instanceof Element && e.target.closest('button, a, input[type=range]');
    if (!pressed || pressed.hasAttribute('tabindex')) return;
    e.preventDefault();
    const had = document.activeElement;
    if (had && had !== document.body && !had.matches('input, textarea')) had.blur();
  }, true);
  window.__listens = [];
  const add = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (type, ...rest) {
    if (this === document || this === document.body) __listens.push(type);
    return add.call(this, type, ...rest);
  };
  let keys = 0;
  const view = Object.assign(new EventTarget(), { scale: 1, offsetTop: 0, offsetLeft: 0, pageTop: 0, pageLeft: 0 });
  Object.defineProperties(view, { height: { get: () => innerHeight - keys }, width: { get: () => innerWidth } });
  Object.defineProperty(window, 'visualViewport', { value: view });
  window.__keyboard = (px) => { keys = px; view.dispatchEvent(new Event('resize')); };
  const typing = () => !!document.activeElement?.matches('input, textarea');
  addEventListener('focusout', () => setTimeout(() => keys && !typing() && __keyboard(0), 50));
}`;
