// What Korean adds to a word stays with it. Browsers may end the line between a closing quotation mark, a bracket
// or a percent sign and the ending that belongs to it: "을 누르세요" would then begin a line of its own.
import { describe, expect, it } from 'vitest';
import { bound } from '../miniapp/src/marks';
import { caption, cards, whatIsThere } from '../site/src/look';
import { message } from '../site/src/message';
import { FALL, fallText, fewOthers, hiding, page } from '../site/src/page';
import { SITE } from '../site/src/texts';

const JOINED = '\u2060';
const LOOSE = /[”’)%]\p{Script=Hangul}/u;

describe('endings of Korean words', () => {
  it('are held to a quotation mark, a bracket and a percent sign', () => {
    expect(bound('“승인”을, ‘승인’은, 테슬라(TSLAB)를 10%까지')).toBe(`“승인”${JOINED}을, ‘승인’${JOINED}은, 테슬라(TSLAB)${JOINED}를 10%${JOINED}까지`);
  });

  it('are the only thing that is held: the next word may stand on the next line, and English stays as it is', () => {
    for (const text of ['“승인” 다음에', '10% 이상', 'Press “Approve”, then (once) 10%.', '승인을']) expect(bound(text)).toBe(text);
  });

  it('are held everywhere on the web page', () => {
    const none = { did: [], came: [] };
    const found = whatIsThere('ko', `0x${'ab'.repeat(20)}`, { holds: [], sent: 3, past: none }, {});
    const drawn = [
      page('ko', { on: true, link: 'https://t.me/x' }),
      page('ko', { on: false, link: 'https://t.me/x' }),
      caption(found) + cards('ko', found),
      Object.values(hiding('ko', 0, 0)).join(' ') + Object.values(hiding('ko', 6, 1)).join(' '),
      fallText('ko', FALL) + fallText('ko', undefined) + fewOthers('ko'),
      message('“승인”을 누르세요. 10%까지', SITE.ko.paper, true),
    ];
    for (const html of drawn) expect(LOOSE.exec(html)).toBeNull();
    // There is something to hold.
    expect(drawn[0]).toContain(`”${JOINED}`);
    expect(drawn.at(-1)).toContain(`”${JOINED}을`);
  });
});
