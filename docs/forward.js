// Runs before anything is drawn.
(function () {
  var asked = new URLSearchParams(location.search);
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
  root.dataset.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
})();
