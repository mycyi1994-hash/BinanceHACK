// Runs before anything is drawn.
(function () {
  var asked = new URLSearchParams(location.search);
  // A language named in the link is a choice like the one the button makes: it is kept, for this
  // page and for the app, and taken out of the address, so that it does not overrule a later one.
  var named = asked.get('lang');
  if (named === 'ko' || named === 'en') {
    try {
      localStorage.setItem('lang-v1', named);
      asked.delete('lang');
      history.replaceState(null, '', location.pathname + (asked.toString() && '?' + asked) + location.hash);
    } catch (e) { /* the browser keeps nothing: then it stays in the address */ }
  }
  // The app used to live at this address. Links into it, such as an order from the chat, go on to
  // where it lives now.
  var intoApp = ['screen', 'order', 'plan', 'sell'].some(function (k) { return asked.has(k); }) || /tgWebApp/.test(location.hash);
  if (intoApp) return location.replace('./app/' + location.search + location.hash);

  var root = document.documentElement;
  var kept = null;
  try { kept = localStorage.getItem('lang-v1'); } catch (e) { /* the browser keeps nothing */ }
  root.lang = /^ko/i.test(asked.get('lang') || kept || navigator.language) ? 'ko' : 'en';
  // The file holds the English page. Keep it out of sight until the Korean one is drawn.
  if (root.lang === 'ko') root.classList.add('hold');
  var apple = /^Apple/.test(navigator.vendor);
  // The letters that only one of the two languages needs. While one works on the page they have no name yet.
  var letters = document.currentScript.dataset[root.lang];
  if (letters) {
    var ahead = Object.assign(document.createElement('link'), { rel: 'preload', as: 'font', type: 'font/woff2', href: letters });
    // Safari asks for letters of the page's own address in another way than all the others. What was asked for in theirs it
    // does not take, and fetches it a second time.
    if (!apple) ahead.crossOrigin = '';
    document.head.append(ahead);
  }
  // Whether somebody loads the page anew, or comes back to it. The newer way to ask that has no answer in Safari before the whole file has come.
  var again = !!performance.navigation && [1, 2].indexOf(performance.navigation.type) >= 0;
  if (again) root.dataset.again = '';
  // Then they are to be where they were. Safari takes them there, and away again to the part that the address names, or to
  // no place at all. So it is not to see that name until everything is there, and the place is noted here.
  if (apple) {
    var KEY = 'place-v1';
    addEventListener('pagehide', function () { try { sessionStorage.setItem(KEY, String(Math.round(scrollY))); } catch (e) { /* the browser keeps nothing */ } });
    if (again && location.hash !== '#film') {
      var whole = location.href;
      var were = 0;
      var moved = false;
      try { were = Number(sessionStorage.getItem(KEY)) || 0; } catch (e) { /* as above */ }
      if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      ['wheel', 'touchstart', 'keydown'].forEach(function (what) { addEventListener(what, function () { moved = true; }, { once: true, passive: true }); });
      addEventListener('load', function () {
        document.fonts.ready.then(function () {
          requestAnimationFrame(function () {
            if (!moved && Math.abs(scrollY - were) > 1) scrollTo({ top: were, behavior: 'instant' });
            setTimeout(function () { if (!location.hash) history.replaceState(null, '', whole); }, 500);
          });
        });
      });
    }
  }
  root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  // Whoever opens many pages at once comes to this one later. Until then its first movement waits.
  if (document.hidden) {
    root.classList.add('unseen');
    document.addEventListener('visibilitychange', function () { root.classList.remove('unseen'); }, { once: true });
  }
})();
