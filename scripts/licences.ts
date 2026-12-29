// A built page carries the code of others in it. All of it is free to use, and asks for one thing in
// return: that its licence goes along. So each build writes a list of what went into it.
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import type { Plugin } from 'vite';

/** The folder of the package that a file belongs to, also where one package lies inside another. */
const HOME = /^\0?(.*\/node_modules\/(?:@[^/]+\/)?[^/]+)\//;

export const licences = (): Plugin => ({
  name: 'licences',
  generateBundle(_, bundle) {
    const files = Object.values(bundle).flatMap((part) => (part.type === 'chunk' ? Object.keys(part.modules) : []));
    const homes = new Set(files.flatMap((file) => HOME.exec(file)?.[1] ?? []));
    /** Which packages come under which text. Some share one word for word. */
    const texts = new Map<string, string[]>();
    for (const home of homes) {
      const { name, version, license, repository } = JSON.parse(readFileSync(join(home, 'package.json'), 'utf8'));
      const own = readdirSync(home).find((file) => /^licen[cs]e(\.|$)/i.test(file));
      const text = own ? readFileSync(join(home, own), 'utf8').trim() : '';
      // A choice of two comes in brackets of its own.
      texts.set(text, [...(texts.get(text) ?? []), `${name} ${version} (${license.replace(/^\((.*)\)$/, '$1')}) ${repository?.url ?? repository ?? ''}`.trim()]);
    }
    if (!texts.size) this.error('This build has no code of others in it, which cannot be right');
    const parts = [...texts].map(([text, names]) => [...names.sort(), ...(text ? ['', text] : [])].join('\n')).sort();
    this.emitFile({ type: 'asset', fileName: 'licences.txt', source: `The code of others in this page, and the licences it comes under.\n\n${parts.join(`\n\n${'-'.repeat(80)}\n\n`)}\n` });
  },
});
