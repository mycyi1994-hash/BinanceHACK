// An address that must be copied without a mistake, alone on a sheet.
import { renderSVG } from 'uqr';
import { copyText, sheet } from '../nav';
import { t } from '../state';
import { esc, grouped, pill } from '../ui';

/** `code`: another phone may take it down with its camera, too. Never for a key. */
export function addressSheet(title: string, sub: string, address: string, code = false): void {
  const words = address.startsWith('0x') && code ? grouped(address) : esc(address);
  const shown = code ? `<div class="where"><div class="qr" role="img" aria-label="${t().deposit.code}">${renderSVG(address, { border: 4, ecc: 'L' })}</div><p class="long">${words}</p></div>` : `<p class="long card">${words}</p>`;
  const s = sheet(`<h2>${title}</h2><p class="said">${sub}</p>${shown}<div class="foot stick">${pill('copy', t().copy)}</div>`, title);
  s.on('copy', () => copyText(address));
}
