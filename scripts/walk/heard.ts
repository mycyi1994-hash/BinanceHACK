// What a screen reader says by itself: whatever comes into a part of the page that is marked as live.
// No screen reader runs here. This notes what the browser would hand over to one, and when.

const EAR = `(() => {
  if (window.__heard) return void (window.__heard.length = window.__heardAt.length = 0);
  const heard = (window.__heard = []);
  const at = (window.__heardAt = []);
  const LIVE = { status: 'polite', log: 'polite', alert: 'assertive' };
  const region = (node) => {
    for (let e = node.nodeType === 1 ? node : node.parentElement; e; e = e.parentElement) {
      const live = e.getAttribute('aria-live') ?? LIVE[e.getAttribute('role')];
      if (live) return live === 'off' ? undefined : e;
    }
  };
  /** What is read of a part: a picture by its name, and nothing of what is marked as drawn only. */
  const read = (n) => {
    if (n.nodeType === 3) return n.data;
    if (n.nodeType !== 1 || n.getAttribute('aria-hidden') === 'true' || !n.checkVisibility({ visibilityProperty: true })) return '';
    if (n.getAttribute('role') === 'img') return n.getAttribute('aria-label') ?? '';
    const inside = [...n.childNodes].map(read).join('');
    return getComputedStyle(n).display.startsWith('inline') ? inside : ' ' + inside + ' ';
  };
  const say = (n) => {
    const words = read(n).replace(/\\u2060/g, '').replace(/\\s+/g, ' ').trim();
    if (words) heard.push(words), at.push(performance.now());
  };
  new MutationObserver((changes) => {
    // What comes with the page itself is not news.
    if (document.readyState === 'loading') return;
    const whole = new Set();
    for (const { type, target, addedNodes } of changes) {
      const box = region(target);
      if (!box?.isConnected || !box.checkVisibility({ visibilityProperty: true }) || box.closest('[inert], [aria-hidden=true]')) continue;
      // An alarm is read as a whole, and whatever asks for it. Of any other part only what has changed.
      if (box.ariaAtomic === 'true' || /^(status|alert)$/.test(box.getAttribute('role') ?? '')) whole.add(box);
      else for (const n of type === 'characterData' ? [target] : addedNodes) say(n);
    }
    for (const box of whole) say(box);
  }).observe(document, { subtree: true, childList: true, characterData: true });
})()`;

/** From here on it listens. What it has heard until now is forgotten. */
export const listen = (p: any): Promise<void> => p.evaluate(EAR);
/** It listens from the first moment of every page that this window opens after this. */
export const listenAhead = (p: any): Promise<void> => p.addInitScript(EAR);
export const heard = (p: any): Promise<string[]> => p.evaluate('window.__heard');
/** When each of them was said, in the time of the page. */
export const heardAt = (p: any): Promise<number[]> => p.evaluate('window.__heardAt');
