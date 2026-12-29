// What must be copied without a mistake, alone on a sheet: the address of an account, or the key of
// one of its deposit addresses. And the list of these addresses, wherever one of them is chosen.
import { encodeQR } from 'qr';
import { shortAddress } from '../../../src/core/format';
import { copyText, sheet } from '../nav';
import { t } from '../state';
import { esc, group, icon, inFull, pill, remark } from '../ui';
import type { Wallet } from '../wallet';

/** The address of an account. Another phone may take it down with its camera, too. */
export function addressSheet(title: string, sub: string, address: string): void {
  const code = `<div class="qr" role="img" aria-label="${t().deposit.code}">${encodeQR(address, 'svg', { border: 4, ecc: 'low' })}</div>`;
  const s = sheet(`<h2>${title}</h2><p class="said">${sub}</p><div class="where">${code}<p>${inFull(address)}</p></div><div class="foot stick">${pill('copy', t().copy)}</div>`, title);
  s.on('copy', () => copyText(address));
}

/** The key of one deposit address: as good as the money that lies there. No picture of it, and what it can do stands next to it. */
export function keySheet(address: string, key: string): void {
  const w = t().settings;
  const s = sheet(`<h2>${w.rescue}</h2><p class="said">${w.rescueOf(shortAddress(address))}</p><p class="long card">${esc(key)}</p><div class="notices">${remark('alert', w.takesAll, 'warn')}</div>
    <div class="foot stick">${pill('copy', w.copyKey)}</div>`, w.rescue);
  s.on('copy', () => copyText(key));
}

/** The deposit addresses of an account, the newest first. `what`: said at the right of each one that can be pressed. `still`: the one in use cannot, for it is chosen already. */
export function addressList(wallet: Wallet, act: string, what: string, still = false): string {
  const w = t().deposit;
  const one = (address: string, no: number) => {
    const on = no === wallet.depositNo;
    const name = `<span><b>${on ? w.inUse : w.before}${on && still ? icon('check', 18, true) : ''}</b><small class="num">${shortAddress(address)}</small></span>`;
    return on && still ? `<div class="row" aria-current="true">${name}</div>` : `<button class="row" data-do="${act}" data-with="${no}">${name}<span class="value do">${what}</span></button>`;
  };
  return group(wallet.depositAddresses.map(one).reverse());
}
