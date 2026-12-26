// What a button of the bot opens the app with: whatever the bot can write into the address, the app reads again.
import { describe, expect, it } from 'vitest';
import { OURS, type Opening, linkTo, openingOf } from '../src/core/links.js';

describe('a link that opens the app', () => {
  it('means the same at both ends, and says which money it is about', () => {
    const all: Array<Partial<Opening>> = [
      {}, { place: 'eye' }, { place: 'deposit' }, { place: 'backup' },
      { order: 'k3x9' }, { offer: { plan: 'k3x9' } },
      { offer: { buy: 'PEPE', amount: 10 } }, { offer: { buy: 'PEPE', amount: 0.0000001 } }, { offer: { buy: 'WBNB', amount: 123456.789 } },
      { offer: { sell: 'PEPE', share: 100 } }, { offer: { sell: 'TSLAB', share: 33.3333 } },
    ];
    for (const what of all) for (const practice of [false, true]) {
      const link = linkTo({ ...what, practice });
      expect(openingOf(link), link).toEqual({ ...(!what.order && !what.offer && { place: undefined }), ...what, practice });
      // None of its fields can be taken for one of those that Telegram adds.
      for (const [name] of new URLSearchParams(link)) expect(OURS.has(name), name).toBe(true);
    }
    // Nothing to say: the address of the app and no more.
    expect([linkTo(), linkTo({ practice: false }), linkTo({ place: 'eye' }), linkTo({ offer: { buy: 'PEPE', amount: 1e-7 }, practice: true })]).toEqual(['', '', '?screen=eye', '?buy=PEPE&amount=0.0000001&practice=1']);
  });

  it('that names an order which cannot be made out is told apart: better none than another one', () => {
    for (const link of ['?buy=PEPE', '?buy=PEPE&amount=', '?buy=PEPE&amount=0', '?buy=PEPE&amount=-5', '?buy=PEPE&amount=ten', '?buy=PEPE&amount=1e15', '?buy=PEPE&amount=Infinity', '?sell=PEPE&share=0', '?sell=PEPE&share=-1', '?sell=PEPE&share=100.1', '?sell=PEPE&share=x'])
      expect(openingOf(`${link}&practice=1`), link).toEqual({ practice: true, broken: true });
    // Without a share it is all of it. That was so before there were shares, and such buttons are still in chats.
    expect(openingOf('?sell=PEPE')).toEqual({ practice: false, offer: { sell: 'PEPE', share: 100 } });
  });

  it('is about real money unless it says otherwise, and leads to no screen that there is not', () => {
    expect([openingOf(''), openingOf('?screen=eye&practice=0'), openingOf('?screen=admin'), openingOf('?practice=yes')]).toEqual([
      { practice: false, place: undefined }, { practice: false, place: 'eye' }, { practice: false, place: undefined }, { practice: false, place: undefined },
    ]);
    // An order comes before all else that stands there.
    expect(openingOf('?screen=eye&order=k3x9&buy=PEPE&amount=5')).toEqual({ practice: false, order: 'k3x9' });
  });
});
