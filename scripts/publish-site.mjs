// Copies the built phone app into docs/, the folder a static host (GitHub Pages) serves.
// Opened there in an ordinary browser, the same screens work without any bot.
import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';

const from = new URL('../miniapp/dist/', import.meta.url);
const to = new URL('../docs/', import.meta.url);
mkdirSync(to, { recursive: true });
rmSync(new URL('assets/', to), { recursive: true, force: true });
cpSync(new URL('assets/', from), new URL('assets/', to), { recursive: true });
cpSync(new URL('index.html', from), new URL('index.html', to));
// Tells GitHub Pages to serve the files as they are.
writeFileSync(new URL('.nojekyll', to), '');
console.log('docs/ updated');
