// Copies the built web page and the built phone app into docs/, the folder a static host (GitHub
// Pages) serves: the page at the top, the app in app/. Opened there in an ordinary browser, the
// app works without any bot.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';

const docs = new URL('../docs/', import.meta.url);
const built = [
  [new URL('../site/dist/', import.meta.url), docs],
  [new URL('../miniapp/dist/', import.meta.url), new URL('app/', docs)],
];
// Built files carry a new name with every change. The pictures in docs/pictures/ stay.
for (const old of ['assets/', 'shots/', 'app/']) rmSync(new URL(old, docs), { recursive: true, force: true });
for (const [from, to] of built) {
  mkdirSync(to, { recursive: true });
  cpSync(from, to, { recursive: true });
}
// Tells GitHub Pages to serve the files as they are.
writeFileSync(new URL('.nojekyll', docs), '');
console.log('docs/ updated');
