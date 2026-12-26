// What a screen reader makes of the app and the page. Both were listened to with a real one, Orca in Firefox. What was
// wrong then must not come back.
import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { slogan } from '../miniapp/src/marks.js';
import { page } from '../site/src/page.js';

const at = (path: string) => new URL(`../${path}`, import.meta.url);
const read = (path: string) => readFileSync(at(path), 'utf8');

describe('what speaks by itself', () => {
  const files = ['miniapp', 'site'].flatMap((part) => [`${part}/index.html`, ...readdirSync(at(`${part}/src`), { recursive: true }).map((file) => `${part}/src/${file}`).filter((file) => file.endsWith('.ts'))]);

  it('is said, and while it is empty nothing is said of it', () => {
    // An empty "status" is read out as "status bar" at the end of every screen, and what comes into an "alert" was not said.
    expect(files.flatMap((file) => [...read(file).matchAll(/role="(?:status|alert)"/g)].map(([role]) => `${file}: ${role}`))).toEqual([]);
  });

  it('is said as a whole wherever only a number of it changes', () => {
    const quiet = files.flatMap((file) => [...read(file).matchAll(/<\w+ id="(\w+)" class="quiet"[^>]*aria-live[^>]*>/g)]);
    expect(quiet.length).toBeGreaterThan(5);
    expect(quiet.filter(([tag]) => !tag.includes('aria-atomic="true"')).map(([tag]) => tag)).toEqual([]);
  });
});

describe('what is read out of the page', () => {
  it('is the slogan in one breath, although a word of it is struck out', () => {
    expect(slogan('Not <span class="mine secret">who</span><br>made it.')).toBe('<h1 aria-label="Not who made it.">Not <span class="mine secret">who</span><br>made it.</h1>');
    expect(page('ko', { on: false, link: '' })).toContain('<h1 aria-label="거래는 보여도, 누군지는 안 보입니다.">');
  });

  it.each(['en', 'ko'] as const)('is each step without its number, which would run into its first word (%s)', (lang) => {
    // "2" before "USDT를 조금 넣습니다" sounded like "put in 2 USDT".
    const titles = [...page(lang, { on: false, link: '' }).matchAll(/<h3><i([^>]*)>\d<\/i>/g)].map(([, how]) => how);
    expect(titles).toEqual(Array(4).fill(' aria-hidden="true"'));
  });
});
