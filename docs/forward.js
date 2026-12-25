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
  // The letters that only one of the two languages needs. While one works on the page they have no name yet.
  var letters = document.currentScript.dataset[root.lang];
  if (letters) document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', as: 'font', type: 'font/woff2', crossOrigin: '', href: letters }));
  root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  // Whoever opens many pages at once comes to this one later. Until then its first movement waits.
  if (document.hidden) {
    root.classList.add('unseen');
    document.addEventListener('visibilitychange', function () { root.classList.remove('unseen'); }, { once: true });
  }
})();
