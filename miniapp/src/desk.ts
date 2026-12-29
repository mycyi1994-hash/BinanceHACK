// On the wide screen of a computer the app keeps the shape of a phone, see "a wide window" in style.css. What stands
// beside it says why, and how to open it on a real one. The screens themselves know nothing of all this.
import { encodeQR } from 'qr';
import { HOME_PAGE } from '../../src/core/places';
import { discOf, logo } from './marks';
import { PHONE } from './texts';

/** Where there is room for more than the phone. The same measure stands in style.css. */
const ROOMY = '(min-width: 1080px) and (min-height: 640px)';

/** In both languages, and the style sheet shows one of them: so it need not be drawn anew when somebody changes over. */
const beside = (): string => {
  const words = (['en', 'ko'] as const).map((lang) => {
    const w = PHONE[lang].desk;
    return `<div lang="${lang}"><h2>${w.head}</h2><p>${w.sub}</p><b>${w.scan}</b></div>`;
  });
  return `<div class="beside"><a href="${HOME_PAGE}">${logo(30)}AnomaEASY</a>${words.join('')}<span class="code">${encodeQR(location.origin + location.pathname, 'svg', { border: 1 })}</span></div>
    <div class="glow" aria-hidden="true">${['🐸', '🚗', '🔶'].map((sign) => discOf(sign)).join('')}</div>`;
};

export function setTheDesk(): void {
  const roomy = window.matchMedia(ROOMY);
  const look = () => {
    if (!roomy.matches || document.getElementById('desk')) return;
    const desk = document.createElement('aside');
    desk.id = 'desk';
    desk.innerHTML = beside();
    document.body.append(desk);
  };
  roomy.addEventListener('change', look);
  look();
}
