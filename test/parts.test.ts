// Which part may load what. The phone holds the key that moves money and has to load everything
// before it shows anything, so nothing of the server comes along with it. The server, for its part,
// has no use for the code that builds a payment. And whatever runs in a browser must do without Node.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { posix } from 'node:path';
import { describe, expect, it } from 'vitest';

const at = (file: string) => new URL(`../${file}`, import.meta.url);
const read = (file: string) => readFileSync(at(file), 'utf8');

/** What a file loads. Types are gone by the time it runs. */
const loads = (file: string): string[] =>
  [...read(file).matchAll(/^(?:import|export)\s+(?!type\b)(?:([^'"();]*?)\s*from\s*)?'([^']+)'|\bimport\('([^']+)'\)/gm)]
    .filter(([, names]) => !/^\{(\s*type\s[^,}]*,?)+\s*\}$/.test(names ?? ''))
    .map(([, , from, later]) => from ?? later);

/** Everything that comes along when this file is loaded: our own files by their path, and other people's by name. */
function broughtBy(first: string): string[] {
  const found = new Set([first]);
  for (const file of found) {
    if (!file.endsWith('.ts')) continue;
    for (const name of loads(file)) {
      const path = posix.join(posix.dirname(file), name).replace(/\.js$/, '');
      found.add(!name.startsWith('.') ? name : ([path, `${path}.ts`].find((p) => /\.\w+$/.test(p) && existsSync(at(p))) ?? `missing: ${path}`));
    }
  }
  return [...found];
}

describe('what a part loads', () => {
  const [phone, page, server] = ['miniapp/src/start.ts', 'site/src/main.ts', 'src/bot/main.ts'].map(broughtBy);

  it('is found by following every import', () => {
    expect([...phone, ...page, ...server].filter((x) => x.startsWith('missing'))).toEqual([]);
    expect(phone).toEqual(expect.arrayContaining(['miniapp/src/screens/home.ts', 'src/core/chain.ts', 'src/core/shared-words.ts', 'viem', '@anomaorg/anoma-app-sdk']));
    // The page's chat is the bot itself.
    expect(page).toEqual(expect.arrayContaining(['src/bot/engine.ts', 'src/bot/texts.ts']));
    expect(server).toEqual(expect.arrayContaining(['src/bot/engine.ts', 'src/bot/watcher.ts', 'src/core/balance.ts', 'grammy']));
  });

  it('is nothing of the server on the phone', () => {
    expect(phone.filter((x) => /^(src\/bot|site)\//.test(x))).toEqual([]);
    // viem's ready-made clients bring all of viem along, which is a fifth of everything the phone loads.
    expect(phone.filter((x) => x.endsWith('.ts') && /create(Public|Wallet)Client/.test(read(x)))).toEqual([]);
  });

  it('is nothing on the server that builds a payment', () => {
    const builds = ['swap', 'deposit', 'transfer', 'pieces', 'request'].map((x) => `src/core/${x}.ts`);
    expect(phone).toEqual(expect.arrayContaining(builds));
    expect(server.filter((x) => builds.includes(x) || /^(miniapp|site)\//.test(x))).toEqual([]);
  });

  it('is nothing of Node in a browser, nor in what all of them share', () => {
    const shared = readdirSync(at('src/core')).filter((f) => f.endsWith('.ts')).flatMap((f) => broughtBy(`src/core/${f}`));
    expect([...phone, ...page, ...shared].filter((x) => /^(node:|grammy|tsx|@anthropic-ai)/.test(x))).toEqual([]);
    expect(shared.filter((x) => /^(src\/bot|miniapp|site|test|scripts)\//.test(x))).toEqual([]);
  });
});
