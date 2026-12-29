// What belongs together stays on one line. A browser may end a line in front of what Korean adds to a word ("을 누르세요"
// would then begin a line of its own), after a word of one syllable ("한 / 번"), and between a number and what is counted.
import { describe, expect, it, vi } from 'vitest';
import { bound, cut } from '../miniapp/src/marks';
import { PHONE } from '../miniapp/src/texts';
import { EXAMPLE, showExample } from '../scripts/walk/example';
import { caption, cards, whatIsThere } from '../site/src/look';
import { message } from '../site/src/message';
import { FALL, fallText, fewOthers, hiding, page, today } from '../site/src/page';
import { SITE } from '../site/src/texts';
import type { Mark } from '../src/core/crowd';
import { shortAddress } from '../src/core/format';
import { textOf } from '../src/core/html';
import { SHARED } from '../src/core/shared-words';
import { withNames } from './counted';

const JOINED = '\u2060';
const LOOSE = /[”’)%]\p{Script=Hangul}/u;
/** With "~" where a line cannot end. */
const shown = (html: string) => bound(html).replaceAll('\u00a0', '~');

describe('endings of Korean words', () => {
  it('are held to a quotation mark, a bracket and a percent sign', () => {
    expect(bound('“승인”을, ‘승인’은, 테슬라(TSLAB)를 10%까지')).toBe(`“승인”${JOINED}을, ‘승인’${JOINED}은, 테슬라(TSLAB)${JOINED}를 10%${JOINED}까지`);
  });

  it('and so are the two ends of a shortened address to each other', () => {
    expect(bound('0x1234…5678에서 3fcF…v3My로')).toBe(`0x1234…${JOINED}5678에서 3fcF…${JOINED}v3My로`);
    expect(bound('기다리는 중… 다 됐습니다')).toBe('기다리는 중… 다\u00a0됐습니다');
  });

  it('are not mistaken for the next word: that may stand on the next line, and so may every English one', () => {
    for (const text of ['“승인” 다음에', '10% 이상', 'Press “Approve”, then (once) 10%.', '승인을']) expect(bound(text)).toBe(text);
  });
});

describe('words that belong together', () => {
  it('a Korean word of one syllable stays with the next one, or with the one it leans on', () => {
    expect(shown('두 번 될 수 있습니다')).toBe('두~번 될~수 있습니다');
    expect(shown('같은 것을 다시 하지 마세요')).toBe('같은~것을 다시 하지 마세요');
    expect(shown('몇 분 뒤 다시, 안 됐다면 그대로')).toBe('몇~분~뒤 다시, 안~됐다면 그대로');
    expect(shown('끝날 때까지 기다리는 중입니다')).toBe('끝날~때까지 기다리는 중입니다');
    expect(shown('“이 폰의 다른 계좌”')).toBe('“이~폰의 다른 계좌”');
    expect(shown('아직 모르는 것입니다. 내 AnomaPay 주소')).toBe('아직 모르는~것입니다. 내~AnomaPay 주소');
    expect(shown('만 18세 이상만 됩니다. 값 10이 넘으면')).toBe('만~18세 이상만 됩니다. 값 10이 넘으면');
  });

  it('a number stays with what is counted, in both languages', () => {
    expect(shown('With the 24 words you get everything back. 10 USDT → 0.01136 BNB')).toBe('With the 24~words you get everything back. 10~USDT → 0.01136~BNB');
    expect(shown('10 USDT가 도착했습니다')).toBe('10~USDT가 도착했습니다');
    expect(shown('10 USDT까지는 몇 사람 중 하나로 보임')).toBe('10~USDT까지는 몇~사람~중 하나로 보임');
    expect(shown('안 열리면 24개 단어로 되찾습니다')).toBe('안~열리면 24개~단어로 되찾습니다');
    // And not with the word before it, or the two would not fit on the line of large text together.
    expect(shown('산 값 10 USDT, 지금 값 8 USDT')).toBe('산~값 10~USDT, 지금 값 8~USDT');
    // A list of numbers, and a sign behind one, are no such pair.
    expect(shown('5, 10, 25 → 50')).toBe('5, 10, 25 → 50');
  });

  it('a name of two words stays in one piece', () => {
    expect(shown('An entry to the BNB Chain Privacy Hackathon')).toBe('An entry to the BNB~Chain Privacy Hackathon');
    expect(shown('BNB Chain의 밈코인')).toBe('BNB~Chain의 밈코인');
  });

  it('a tag ends nothing: what follows a closing one may be the rest of a word', () => {
    expect(shown('<b>승인</b>을 누르세요')).toBe('<b>승인</b>을 누르세요');
    expect(shown('<b>움직일</b> 수 있습니다')).toBe('<b>움직일</b>~수 있습니다');
    expect(shown('<p>이 화면</p>')).toBe('<p>이~화면</p>');
  });

  it('what stands inside a tag is never touched', () => {
    const tag = '<button data-with="이 폰 10 USDT" aria-label="한 번 더, “승인”을">';
    expect(bound(`${tag}이 폰</button>`)).toBe(`${tag}이\u00a0폰</button>`);
  });

  it('nothing changes when it is done twice, and nothing but the spaces', () => {
    for (const text of ['두 번 될 수 있습니다. “승인”을 한 번 더 누르세요.', '한 번 더 해 볼 수 있습니다']) {
      expect(bound(bound(text))).toBe(bound(text));
      expect(bound(text).replaceAll('\u00a0', ' ').replaceAll(JOINED, '')).toBe(text);
    }
  });

  it('no group gets so wide that it would not fit on the line of somebody who has made the text as large as it gets', () => {
    // How wide the letters of the app's fonts are at their heaviest, as a multiple of their size.
    const wide = (text: string) => [...text].reduce((n, c) => n + (/\p{Script=Hangul}/u.test(c) ? 0.871 : /\p{Lu}/u.test(c) ? 0.741 : /\p{Ll}/u.test(c) ? 0.696 : /\d/.test(c) ? 0.643 : 0.321), 0);
    // A card on a phone 390 wide: 16 stay free on each side of it, and 16 within. The largest text is a ninth of that phone.
    const line = (390 - 4 * 16) / (390 / 9);
    const groups = new Set<string>();
    const look = (table: unknown): void => {
      if (typeof table === 'object') return Object.values(table as object).forEach(look);
      for (const [group] of bound(String(table)).matchAll(/[^\s<>]+(?:\u00a0[^\s<>]+)+/g)) groups.add(group);
    };
    [PHONE, SITE, SHARED].forEach(look);
    expect(groups.size).toBeGreaterThan(200);
    expect([...groups].filter((g) => wide(g.replaceAll('\u2060', '')) > line)).toEqual([]);
    expect(Math.max(...[...groups].map(wide))).toBeGreaterThan(6.5);
  });

  it('and nowhere are two parted that belong together, because a third one before them has made the group too wide', () => {
    const parted: string[] = [];
    const look = (table: unknown): void => {
      if (typeof table === 'object') return Object.values(table as object).forEach(look);
      const groups = bound(String(table)).split(' ');
      groups.slice(1).forEach((next, i) => {
        const [last, first] = [groups[i]!.split('\u00a0').at(-1)!, next.split('\u00a0')[0]!];
        if (last !== groups[i] && /^\p{Script=Hangul}/u.test(first) && bound(`${last} ${first}`).includes('\u00a0')) parted.push(`${groups[i]} | ${next}`);
      });
    };
    [PHONE.ko, SITE.ko, SHARED.ko, { it: '한 사람이라는 것은' }].forEach(look);
    // "한 사람이라는 것은" is such a one. Say "같은 사람이라는 것은".
    expect(parted).toEqual(['한\u00a0사람이라는 | 것은']);
  });
});

/** The texts that a piece of HTML becomes, those of one element next to each other. */
const textsOf = (html: string): string[][] => html.split(/<[^!][^>]*>/).map((x) => x.split('<!---->').map((t) => t.replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))));
/** Where WebKit ends a line from 311090 to 324360 although no space is there, see `nextBreakableSpace` in its BreakablePositions.h. Without a comment in the HTML every text of it counts as Korean. */
const tornIn = (texts: string[]): string[] =>
  texts.flatMap((t) => (texts.length > 1 && /^[\0-\xff]*$/.test(t) ? [] : [...t.matchAll(/[\p{Ps}\p{Pe}\p{Pi}\p{Pf}\p{Po}](?=[^ \n])/gu)].map((x) => `${t.slice(Math.max(0, x.index - 6), x.index + 1)}|${t.slice(x.index + 1, x.index + 7)}`)));

describe('for the iPhones that end a line after every punctuation mark', () => {
  it('a text is cut where they would, and a number is a text of its own', () => {
    const cuts = (text: string) => cut(text).replaceAll('<!---->', '|');
    expect(cuts('받는 양이 이보다 0.5%\u2060까지 적을 수 있습니다.')).toBe('받는 양이 이보다| 0.5%|\u2060까지 적을 수 있습니다.');
    expect(cuts('3.80 USDT → 1,000,000\u00a0PEPE')).toBe('|3.80 USDT |→| 1,000,000\u00a0PEPE');
    expect(cuts('Now 8.82 USDT.')).toBe('|Now 8.82 USDT.');
    expect(cuts('설정의 “이\u00a0폰의 다른 계좌”\u2060에서')).toBe('설정의 “|이\u00a0폰의 다른 계좌”|\u2060에서');
    expect(cuts('0x1234…5678, 테슬라(TSLAB)\u2060를')).toBe('0x1234…|5678, 테슬라|(TSLAB)|\u2060를');
    expect(cuts('&#34;가&#34;')).toBe('|&#34;|가|&#34;');
    // Nothing to cut: no mark that goes on.
    for (const text of ['구매했습니다. 다음은 판매입니다.', '10 USDT → 5 PEPE', 'Bought. Next?', '']) expect(cut(text)).toBe(text);
  });

  it('they tear none of what the app and the page say, and nothing else of it changes', () => {
    const all: string[] = [page('ko', { on: true, link: 'https://t.me/x' })];
    const look = (table: unknown): void => (typeof table === 'object' ? Object.values(table as object).forEach(look) : typeof table === 'string' ? void all.push(table) : undefined);
    [PHONE.ko, SITE.ko, SHARED.ko].forEach(look);
    const before = all.flatMap((html) => textsOf(bound(html)).flatMap(tornIn));
    expect(before.length).toBeGreaterThan(60);
    const mended = all.map((html) => bound(html).replace(/(<[^>]*>|^)([^<]+)/g, (_, tag: string, text: string) => tag + cut(text)));
    expect(mended.flatMap((html) => textsOf(html).flatMap(tornIn))).toEqual([]);
    expect(mended.map((html) => html.replaceAll('<!---->', ''))).toEqual(all.map(bound));
    // A number with a mark in it is never parted: whoever listens would hear two.
    expect(mended.filter((html) => /\d[.,]?<!---->[.,]?\d/.test(html))).toEqual([]);
  });
});

describe('on the web page', () => {
  it('the numbers of that one day stay, and are called so, until it is known who has put the money in since', () => {
    const now = Date.UTC(2027, 0, 9, 12);
    /** Every day somebody puts in 3 USDT. */
    const untold = Array.from({ length: 36 * 24 }, (_, i): Mark => ({ at: now - i * 3_600_000, total: 12_000 - i, there: { USDT: 2_000 - 3 * Math.floor((i + 6) / 24) } })).reverse();
    const [then, nobody, all] = [undefined, untold, withNames(untold)].map((marks) => [today('en', marks), fewOthers('en', marks)].map((html) => textOf(html).replace(/\s/g, ' ')));
    expect(nobody).toEqual(then);
    expect(then).toEqual([expect.stringMatching(/^On BNB Chain in December 2026\s*28\s*\$1/), expect.stringMatching(/up to December 28, 2026, 28 people/)]);
    expect(all).toEqual([expect.stringMatching(/^On BNB Chain right now\s*28\s*\$1\s*28\s*\$2\s*0\s*\$5/), expect.stringMatching(/^In the last 4 weeks 28 people put in 1 USDT or more, and nobody as much as 10 USDT/)]);
  });

  it('everything is held together: what it begins with, and what is written into it later', () => {
    const none = { did: [], came: [] };
    const found = whatIsThere('ko', `0x${'ab'.repeat(20)}`, { holds: [], sent: 3, past: none }, {});
    const drawn = [
      page('ko', { on: true, link: 'https://t.me/x' }),
      page('ko', { on: false, link: 'https://t.me/x' }),
      caption(found) + cards('ko', found),
      ...[hiding('ko', 0), hiding('ko', 6)].flatMap((h) => [h.since, h.say, h.dots]),
      today('ko'),
      fallText('ko', FALL) + fallText('ko', undefined) + fewOthers('ko'),
      message('“승인”을 누르세요. 한 번 더, 10%까지', SITE.ko.paper, true),
    ];
    for (const html of drawn) {
      expect(LOOSE.exec(html)).toBeNull();
      // Doing it once more finds nothing left to hold.
      expect(bound(html)).toBe(html);
    }
    // There is something to hold.
    expect(drawn[0]).toContain(`”${JOINED}`);
    expect(drawn.at(-1)).toContain(`”${JOINED}을`);
    expect(drawn.at(-1)).toContain('한\u00a0번');
  });
});

it('shows the example in a picture and in the film wherever an address stands, also held together: nobody has the key of one that was made for a picture', () => {
  const nodes = [bound(shortAddress(`0x${'aB'.repeat(20)}`)), 'from 0xabcd…ef01 to 0xAbCd…9999', '0xab, 3fcF…v3My'].map((data) => ({ data }));
  let at = -1;
  const words = { nextNode: () => ++at < nodes.length, get currentNode() { return nodes[at]; } };
  vi.stubGlobal('NodeFilter', { SHOW_TEXT: 4 });
  showExample({ body: {}, querySelectorAll: () => [], createTreeWalker: () => words } as never, EXAMPLE);
  vi.unstubAllGlobals();
  expect(nodes.map((n) => n.data)).toEqual([bound(EXAMPLE.short), `from ${EXAMPLE.short} to ${EXAMPLE.short}`, '0xab, 3fcF…v3My']);
});
