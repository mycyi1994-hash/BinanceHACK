// Copies the built web page and the built phone app into docs/, the folder a static host (GitHub
// Pages) serves: the page at the top, the app in app/. Opened there in an ordinary browser, the
// app works without any bot.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const built = [
  [new URL('../site/dist/', import.meta.url), docs],
  [new URL('../miniapp/dist/', import.meta.url), new URL('app/', docs)],
];
// Built files carry a new name with every change. docs/pictures/ and docs/film/ have their own programs and stay.
for (const old of ['assets/', 'shots/', 'app/']) rmSync(new URL(old, docs), { recursive: true, force: true });
for (const [from, to] of built) {
  mkdirSync(to, { recursive: true });
  // The .jpg pictures are for Telegram, and only the bot's own server is asked for them.
  cpSync(from, to, { recursive: true, filter: (file) => !file.endsWith('.jpg') });
}
// Without a bot there is no Telegram either: the app loads nothing from it here, and may not.
const app = new URL('app/index.html', docs);
let html = readFileSync(app, 'utf8');
for (const theirs of [/ *<!-- Telegram's own script\.[^]*?-->\n/, / *<meta name="telegram-script"[^>]*>\n/, ' https://telegram.org']) {
  const without = html.replace(theirs, '');
  if (without === html) throw new Error(`Not found in the built app, so it could not be taken out: ${theirs}`);
  html = without;
}
if (html.includes('telegram.org')) throw new Error('The built app still names telegram.org');
writeFileSync(app, html);
// Tells GitHub Pages to serve the files as they are.
writeFileSync(new URL('.nojekyll', docs), '');
console.log('docs/ updated');
