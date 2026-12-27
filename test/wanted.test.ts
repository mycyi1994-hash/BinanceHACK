// Coins that AnomaPay does not trade yet: whoever asks for one may hear of it here once it does. The bot
// promises only what it can keep, tells it once and to the end, and buys nothing.
import { beforeAll, describe, expect, it } from 'vitest';
import type { Reply } from '../src/bot/engine.js';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { type TokenInfo, SNAPSHOT, chainOf } from '../src/core/config.js';
import { textOf } from '../src/core/html.js';
import { parseIntent } from '../src/core/intent.js';
import { chatOf } from './played-chat.js';

const WIF: TokenInfo = { symbol: 'WIF', name: 'dogwifhat', address: `0x${'3c'.repeat(20)}`, decimals: 18, swapProviders: ['bebop'], kind: 'token', feeEnabled: true };
const GOAT: TokenInfo = { ...WIF, symbol: 'GOAT', name: 'Goat', address: `0x${'4d'.repeat(20)}` };
const said = (r: Reply) => textOf(r.text);
const datas = (r: Reply) => (r.buttons ?? []).flat().map((b) => b.data);
const offers = (r: Reply) => datas(r).filter((d) => d?.startsWith('want'));

beforeAll(() => initSdkNode());

describe('a coin that is not there', () => {
  it.each([
    ['buy 10 usdt of WIF', ['want:WIF']],
    ['WIF 10달러 사줘', ['want:WIF']],
    ['wif', ['want:WIF']],
    ['$wif', ['want:WIF']],
    [`buy 0x${'3C'.repeat(20)}`, [`want:0x${'3c'.repeat(20)}`]],
    [`0x${'3c'.repeat(20)}`, [`want:0x${'3c'.repeat(20)}`]],
    // Known by another name, and by the ticker that it would have there.
    ['도지 10달러 사줘', ['want:DOGE']],
    ['buy $5 bitcoin', ['want:BTC']],
    ['아마존 10달러 사줘', ['want:AMZNB']],
    // On AnomaPay's list no name is in Korean letters, so this one would never be recognised.
    ['고트 10달러 사줘', []],
    // One odd word that looks like no ticker, an address of another chain, a sentence that nobody understood.
    ['안녕하세용', []],
    ['wumbologically', []],
    ['So11111111111111111111111111111111111111112', []],
    ['buy So11111111111111111111111111111111111111112', []],
    ['what a lovely day it is today', []],
  ])('is offered to be told of after "%s": %j', async (typed, wanted) => {
    const w = await chatOf();
    expect(offers((await w.say(typed)).at(-1)!)).toEqual(wanted);
  });

  it('is waited for at a press, stands among the alerts, and can be taken off there', async () => {
    const w = await chatOf();
    const [reply] = await w.press('want:wif');
    expect(said(reply!)).toBe('🔔 I will tell you when you can buy it\nWIF\n\nI look at AnomaPay’s list every ten minutes. I know it only if it has this name or ticker there. I only tell you. I buy nothing.');
    // Whoever is not sure of the name can hear of every new one instead.
    expect(datas(reply!)).toEqual(['want', 'alerts', 'menu']);
    // Asked for twice, it is there once.
    await w.press('want:$WIF');
    await w.press(`want:${WIF.address.toUpperCase().replace('0X', '0x')}`);
    await w.press('want');
    const [list] = await w.press('alerts');
    expect(said(list!)).toMatch(/^🔔 Alerts\n\nOnce you can buy it\nWIF\n0x3c3c…3c3c\nAny new coin\n\nTap one below to delete it\./);
    expect(said(list!)).not.toContain('None yet');
    const drops = list!.buttons!.flat().filter((b) => b.text.startsWith('✕'));
    expect(drops.map((b) => b.text)).toEqual(['✕ WIF', '✕ 0x3c3c…3c3c', '✕ Any new coin']);
    // Whoever waits for any of them is not asked again whether they want to.
    expect(offers(list!)).toEqual([]);
    const [left] = await w.press(drops[0]!.data!);
    expect(said(left!)).not.toContain('\nWIF');
    expect(w.store.user(7).wanted!.map((x) => x.word)).toEqual([WIF.address, '']);
  });

  it('is told of once when it comes, with its contract where only the name was typed, and never bought', async () => {
    const w = await chatOf();
    await w.press('want:wif');
    await w.round();
    expect(w.news()).toEqual([]);
    // On the list, but nobody trades it yet.
    w.chain.tokens.push({ ...WIF, swapProviders: [] });
    await w.round();
    expect(w.news()).toEqual([]);
    w.chain.tokens.at(-1)!.swapProviders = ['bebop'];
    await w.round();
    const [came, more] = w.came();
    expect([said(came!), more]).toEqual([
      `🆕 You can buy dogwifhat (WIF) now\n\nYou wanted to know when AnomaPay has it.\n\nTwo coins can have the same name. Before you buy, check that this is the contract of the one you mean:\n${WIF.address}`,
      undefined,
    ]);
    expect(datas(came!)).toEqual(['buy:c:WIF', 'menu']);
    await w.round();
    expect([w.news(), w.store.user(7).wanted, w.store.user(7).positions]).toEqual([[], [], []]);
  });

  it('is that very one if its contract was typed, so nothing has to be checked', async () => {
    const w = await chatOf('ko');
    await w.press(`want:${WIF.address}`);
    // Another coin of that name is not it.
    w.chain.tokens.push({ ...WIF, address: GOAT.address });
    await w.round();
    expect(w.news()).toEqual([]);
    w.chain.tokens.push({ ...WIF, symbol: 'WIF2' });
    await w.round();
    expect(w.came().map(said)).toEqual(['🆕 이제 살 수 있습니다: dogwifhat (WIF2)\n\nAnomaPay에 들어오면 알려 달라고 하셨던 코인입니다.']);
  });

  it('is told of to somebody without an account, too, and leads them to one', async () => {
    const w = await chatOf();
    await w.engine.onButton(8, 'want:WIF');
    w.chain.tokens.push(WIF);
    const news = await w.engine.tick();
    expect(news.map((x) => [x.userId, said(x.reply).split('\n')[0]])).toEqual([[8, '🆕 You can buy dogwifhat (WIF) now']]);
    expect(said((await w.engine.onButton(8, 'buy:c:WIF'))[0]!)).toMatch(/account/);
  });

  it('is told of later when Telegram does not take the message at once', async () => {
    const w = await chatOf();
    await w.press('want:WIF');
    w.chain.tokens.push(WIF);
    const [word] = await w.engine.tick();
    expect([word!.about.startsWith('want '), w.store.user(7).wanted!.length]).toEqual([true, 1]);
    word!.told!();
    expect([w.store.user(7).wanted, await w.engine.tick()]).toEqual([[], []]);
  });

  it('may be any new one: those that come are named, and the next ones are told as well', async () => {
    const w = await chatOf();
    await w.press('want');
    await w.round();
    expect(w.news()).toEqual([]);
    w.chain.tokens.push(WIF);
    await w.round();
    const [one] = w.came();
    expect([said(one!), datas(one!)]).toEqual(['🆕 AnomaPay has a new coin\n🪙 dogwifhat (WIF)\n\nIf you do not know a coin, find out first who is behind it. I only know that AnomaPay trades it.', ['buy:c:WIF', 'menu']]);
    await w.round();
    expect(w.news()).toEqual([]);
    w.chain.tokens.push(GOAT, ...Array.from({ length: 5 }, (_, i) => ({ ...WIF, symbol: `NEW${i}`, name: `New ${i}`, address: `0x${`${i}e`.repeat(20)}` })));
    await w.round();
    const [many] = w.came();
    expect(said(many!)).toMatch(/^🆕 AnomaPay has 6 new coins\n🪙 GOAT[\s\S]*New 3 \(NEW3\)\nand 1 more\n/i);
    expect(datas(many!)).toEqual(['tokens', 'menu']);
    // One that was off the list for a while and is back is no new coin.
    w.chain.tokens.at(-1)!.swapProviders = [];
    await w.round();
    w.chain.tokens.at(-1)!.swapProviders = ['bebop'];
    await w.round();
    expect(w.news()).toEqual([]);
  });

  it('may not be one that was only off the list in the moment in which somebody asked', async () => {
    const w = await chatOf();
    const pepe = w.chain.tokens.find((t) => t.symbol === 'PEPE')!;
    const was = pepe.swapProviders;
    const listedOnly: TokenInfo = { ...GOAT, swapProviders: [] };
    pepe.swapProviders = [];
    // This one stands on the list, but nobody has traded it yet.
    w.chain.tokens.push(listedOnly);
    await w.press('want');
    pepe.swapProviders = was;
    await w.round();
    expect(w.news()).toEqual([]);
    listedOnly.swapProviders = ['bebop'];
    await w.round();
    expect(w.came().map((r) => said(r).split('\n')[1])).toEqual(['🪙 Goat (GOAT)']);
  });

  it('is told of once, also to somebody who waits for it by its name and by its contract', async () => {
    const w = await chatOf();
    for (const wanted of ['want:wif', 'want:dogwifhat', `want:${WIF.address}`, 'want:GOAT']) await w.press(wanted);
    expect(w.store.user(7).wanted!.map((x) => x.word)).toEqual(['WIF', WIF.address, 'GOAT']);
    w.chain.tokens.push(WIF);
    await w.round();
    // The contract was among it, so there is nothing to check.
    expect(w.came().map(said)).toEqual(['🆕 You can buy dogwifhat (WIF) now\n\nYou wanted to know when AnomaPay has it.']);
    expect(w.store.user(7).wanted!.map((x) => x.word)).toEqual(['GOAT']);
  });

  it('is waited for once, whatever it is called', async () => {
    const w = await chatOf();
    for (const typed of ['비트코인', 'btc', '$BTC', 'bitcoin', 'BTC']) await w.press(`want:${typed}`);
    expect(w.store.user(7).wanted!.map((x) => x.word)).toEqual(['BTC']);
    // And so it is not offered again under another name.
    expect(offers((await w.say('buy 10 usdt of bitcoin')).at(-1)!)).toEqual([]);
  });

  it('is recognised by the names that people have for it, and a stock by its ordinary ticker', async () => {
    const w = await chatOf();
    const coins: Array<[typed: string, kept: string, there: Partial<TokenInfo>]> = [
      ['도지', 'DOGE', { symbol: 'DOGE', name: 'Dogecoin' }], ['비트코인', 'BTC', { symbol: 'BTCB', name: 'BTCB Token' }], ['amzn', 'AMZNB', { symbol: 'AMZNB', name: 'Amazon', kind: 'bstock' }],
      ['ORCL', 'ORCL', { symbol: 'ORCLB', name: 'Oracle', kind: 'bstock' }], ['$wif', 'WIF', { symbol: '$WIF', name: 'dogwifhat' }], ['Moonbird', 'Moonbird', { symbol: 'BIRB', name: 'Moonbird' }],
    ];
    for (const [i, [typed, kept, there]] of coins.entries()) {
      await w.press(`want:${typed}`);
      expect(w.store.user(7).wanted!.map((x) => x.word), typed).toEqual([kept]);
      w.chain.tokens.push({ ...WIF, address: `0x${`${i}d`.repeat(20)}`, ...there });
      await w.round();
      expect([w.news().length, w.store.user(7).wanted], typed).toEqual([1, []]);
    }
  });

  it('is not promised by a name that would never be recognised, and says what would be', async () => {
    const w = await chatOf('ko');
    for (const typed of ['want:고트', 'want:ㅋㅋㅋ', 'want:wif?!…']) {
      const [no] = await w.press(typed);
      expect([said(no!).includes('이 이름으로는 알아볼 수 없습니다'), datas(no!)], typed).toEqual([true, ['want', 'menu']]);
    }
    expect(w.store.user(7).wanted).toBeUndefined();
  });

  it('is not promised while AnomaPay’s list cannot be read from here, as in a country that it does not serve', async () => {
    let reads = false;
    const w = await chatOf('en', { hearsOfCoins: () => reads });
    expect([offers((await w.say('buy 10 usdt of WIF')).at(-1)!), offers((await w.press('alerts'))[0]!), w.engine.hearsOfCoins()]).toEqual([[], [], false]);
    expect(said((await w.say('tell me when WIF is listed'))[0]!)).toBe('I cannot read AnomaPay’s list from here right now, so I would not hear of a new coin.');
    expect(w.engine.want(7, 'WIF')).toBeDefined();
    reads = true;
    expect([offers((await w.say('buy 10 usdt of WIF')).at(-1)!), w.engine.want(7, 'WIF'), w.store.user(7).wanted!.length]).toEqual([['want:WIF'], undefined, 1]);
  });

  it('is told of once to somebody who waits for it by name and for any new one', async () => {
    const w = await chatOf();
    for (const wanted of ['want', 'want:wif', `want:${GOAT.address}`]) await w.press(wanted);
    w.chain.tokens.push(WIF);
    await w.round();
    expect(w.came().map((r) => said(r).split('\n')[0])).toEqual(['🆕 You can buy dogwifhat (WIF) now']);
    await w.round();
    expect(w.news()).toEqual([]);
    // Two at once: one of them by its name, the other because it is new.
    w.chain.tokens.push(GOAT, { ...WIF, symbol: 'CAT', name: 'Cat', address: `0x${'8c'.repeat(20)}` });
    await w.round();
    expect(w.came().map((r) => said(r).split('\n').slice(0, 2).join())).toEqual(['🆕 You can buy Goat (GOAT) now,', '🆕 AnomaPay has a new coin,🪙 Cat (CAT)']);
    await w.round();
    expect([w.news(), w.store.user(7).wanted!.map((x) => x.word)]).toEqual([[], ['']]);
  });

  it('is waited for by at most ten names, and not when it is there already or is the money itself', async () => {
    const w = await chatOf();
    for (let i = 0; i < 10; i++) await w.press(`want:COIN${i}`);
    const [full] = await w.press('want:ONEMORE');
    expect([said(full!), full!.why]).toEqual(['I can wait for up to 10 coins. Please delete one first.', 'The bot can wait for up to 10 coins. Please delete one first, in the settings under “Schedules and alerts I set”.']);
    expect(said((await w.press('want:COIN3'))[0]!)).toContain('I will tell you when you can buy it\nCOIN3');
    expect(w.store.user(7).wanted).toHaveLength(10);
    const [here] = await w.press('want:pepe');
    expect([said(here!), datas(here!)]).toEqual(['Pepe (PEPE) is here already. You can trade it now.', ['buy:c:PEPE', 'menu']]);
    expect(said((await w.press('want:usdt'))[0]!)).toContain('USDT is the money you trade with');
    expect(w.store.user(7).wanted).toHaveLength(10);
  });

  it('is not promised by a bot that knows pretend money only: it never hears of a new one', async () => {
    const w = await chatOf('en', { mode: 'practice' });
    for (const typed of ['buy 10 usdt of WIF', 'wif', 'coins', 'alerts', 'tell me when WIF is listed']) expect(offers((await w.say(typed)).at(-1)!), typed).toEqual([]);
    for (const way of ['want:WIF', 'want']) expect(said((await w.press(way))[0]!), way).toBe('I know pretend money only, so I do not hear of new coins.');
    expect(w.store.user(7).wanted).toBeUndefined();
  });
});

describe('to wait for a coin', () => {
  const chain = chainOf(SNAPSHOT);
  it.each([
    ['tell me when WIF is listed', 'WIF'],
    ['Please let me know as soon as $wif is available on AnomaPay!', 'wif'],
    ['notify me when dogwifhat coin comes to anoma pay', 'dogwifhat'],
    ['alert me once goat gets added', 'goat'],
    ['WIF 들어오면 알려줘', 'WIF'],
    ['위프 코인 상장되면 바로 알려주세요', '위프'],
    ['위프가 아노마페이에 나오면 알림', '위프'],
    ['고트 코인 추가되면 말해줘', '고트'],
    ['고트가 아노마페이에 나오면 알려줘', '고트'],
    ['도지 들어오면 알려줘', '도지'],
    ['도지가 상장되면 알려줄래?', '도지'],
    ['WIF 거래되면 알려줘', 'WIF'],
    ['can you tell me when shib is listed?', 'shib'],
    ['let me know when $goat is live', 'goat'],
    ['tell me when the dogwifhat token is available please', 'dogwifhat'],
    // Any new one.
    ['tell me about new coins', undefined],
    ['let me know when a new coin is listed', undefined],
    ['notify me when there is a new token', undefined],
    ['새 코인 나오면 알려줘', undefined],
    ['신규 상장되면 알려줘', undefined],
    ['새로 들어온 코인 있으면 알려줘', undefined],
    ['새로운 코인 알림', undefined],
    ['새 코인 나올 때마다 알려줘', undefined],
    ['tell me about new memecoins', undefined],
    ['새 밈코인 나오면 알려줘', undefined],
    ['새로 상장되면 알려줘', undefined],
    ['tell me when AnomaPay adds new coins', undefined],
    ['tell me when memecoins are listed', undefined],
    ['밈코인 나오면 알려줘', undefined],
    ['코인 추가되면 알려줘', undefined],
    // As the buttons say it.
    ['tell me when I can buy WIF', 'WIF'],
    ['WIF 살 수 있게 되면 알림', 'WIF'],
    ['WIF 살 수 있게 되면 알림 받기', 'WIF'],
    ['위프 살 수 있으면 알려줘', '위프'],
    // It is there already, and that is the answer.
    ['tell me when I can buy PEPE', 'PEPE'],
    ['페페 나오면 알려줘', '페페'],
    ['페페 살 수 있게 되면 알려줘', '페페'],
    // However it is said that it has come.
    ['tell me when WIF is available', 'WIF'],
    ['tell me when wif is live', 'wif'],
    ['tell me when WIF is here', 'WIF'],
    ['tell me when WIF comes out', 'WIF'],
    ['tell me when WIF arrives', 'WIF'],
    ['tell me when WIF can be traded', 'WIF'],
    ['tell me when I can get WIF', 'WIF'],
    ['let me know if WIF is ever listed', 'WIF'],
    ['tell me when you support WIF', 'WIF'],
    ['tell me when AnomaPay lists WIF', 'WIF'],
    ['위프 상장되면 연락 줘', '위프'],
    ['위프 상장되면 알려줄 수 있어?', '위프'],
    ['위프 상장되면 알려주면 좋겠어', '위프'],
    ['위프 상장되면 알림 보내줘', '위프'],
    ['WIF 추가되면 알려줘 고마워', 'WIF'],
    ['위프 거래 가능하면 알려줘', '위프'],
    ['위프 지원되면 알려줘', '위프'],
    // Names of two words, and stocks.
    ['tell me when bitcoin cash is listed', 'bitcoincash'],
    ['이더리움 클래식 상장되면 알려줘', '이더리움클래식'],
    ['tell me when shiba inu is listed', 'shibainu'],
    ['아마존 주식 상장되면 알려줘', '아마존'],
    ['tell me when I can buy amazon stock', 'amazon'],
    // Whichever comes next.
    ['새 코인 알려줘', undefined],
    ['새로 나온 코인 알려줘', undefined],
    ['tell me when a coin is listed', undefined],
    ['tell me when there is something new', undefined],
  ])('can be typed: "%s"', (typed, word) => {
    expect(parseIntent(chain, typed)).toEqual({ kind: 'want', ...(word && { word }) });
  });

  it.each([
    'tell me when PEPE is up',
    'tell me when BNB is at 1000',
    'alert BNB above 1000',
    'tell me when it is here',
    'let me know when my deposit is here',
    'tell me when money is in',
    'tell me when the price is up',
    'tell me when a payment arrives',
    '페페 10% 내리면 알려줘',
    '입금 들어오면 알려줘',
    '송금이 들어오면 알려줘',
    '비앤비 1000 넘으면 알려줘',
    '돈 들어오면 알려줘',
    'WIF 들어오면 10달러 사고 알려줘',
    // A no, and an end of it.
    '새 코인 알림 꺼줘',
    '새 코인 알림 그만',
    '새 코인 알림 지워줘',
    'WIF 들어오면 알려주지 마세요',
    'WIF 상장돼도 알려주지 않아도 돼',
    'do not tell me about new coins',
    'stop telling me about new coins',
    'tell me when WIF is not listed',
    // Something else that comes, or is up.
    '새 알림 추가해줘',
    '돈이 들어오면 알려줘',
    '문제 생기면 알려줘',
    '결과 나오면 알려줘',
    '수수료가 내리면 알려줘',
    '에어드랍 나오면 알려줘',
    '호재 나오면 알려줘',
    'tell me when AnomaPay is up',
    'tell me when trading is available',
    'tell me when btc is up',
    'tell me when stocks are up',
    'tell me when memes are up',
    'tell me when coins are up',
    '코인 들어오면 알려줘',
    // Two wishes.
    '도지 들어오면 알려주고 페페 전부 팔아줘',
    'tell me when WIF is listed and buy 10 PEPE',
  ])('is something else than "%s"', (typed) => {
    expect(parseIntent(chain, typed).kind).not.toBe('want');
  });

  it.each([
    // The bot tells of money and of the end of a trade by itself, and these answers say so.
    ['돈이 들어오면 알려줘', { kind: 'deposit' }],
    ['입금되면 알려줘', { kind: 'deposit' }],
    ['USDT 들어오면 알려줘', { kind: 'deposit' }],
    ['비앤비 들어오면 알려줘', { kind: 'deposit' }],
    ['let me know when my money arrives', { kind: 'deposit' }],
    ['tell me when my deposit has landed', { kind: 'deposit' }],
    ['거래 끝나면 알려줘', { kind: 'about', topic: 'time' }],
    ['tell me when it is done', { kind: 'about', topic: 'time' }],
    ['let me know when my order goes through', { kind: 'about', topic: 'time' }],
    // What it knows nothing of: it does not take the verb for a coin.
    ['결과 나오면 알려줘', { kind: 'unknown', reason: 'unclear' }],
    ['내일 나오면 알려 줘', { kind: 'unknown', reason: 'unclear' }],
    ['let me know when it is out', { kind: 'unknown', reason: 'unclear' }],
    ['tell me when trading is available', { kind: 'unknown', reason: 'unclear' }],
    ['tell me when it is listed', { kind: 'unknown', reason: 'unclear' }],
    // A name that it does not know is still said back, where a price belongs to it.
    ['tell me when dogecoin hits 0.5', { kind: 'unknown', reason: 'no-token', word: 'dogecoin' }],
    ['도지 0.5달러 되면 알려줘', { kind: 'unknown', reason: 'no-token', word: '도지' }],
    // How somebody wants to trade is no coin.
    ['tell me when I can trade privately', { kind: 'about', topic: 'private' }],
    ['tell me when i can trade safely', { kind: 'about', topic: 'safe' }],
    ['tell me when I can trade hidden', { kind: 'about', topic: 'wait' }],
    ['tell me when leverage is added', { kind: 'about', topic: 'none' }],
    ['let me know when fees drop', { kind: 'about', topic: 'cost' }],
    ['let me know when i can buy the dip', { kind: 'unknown', reason: 'alone' }],
    ['let me know when I can buy more', { kind: 'unknown', reason: 'alone' }],
    ['tell me when I can get rich', { kind: 'unknown', reason: 'alone' }],
    ['들어온 거 있어?', { kind: 'deposit' }],
    ['새 코인 뭐 있어', { kind: 'tokens' }],
    // One that is here comes up when its price does.
    ['비앤비 올라오면 알려줘', { kind: 'pick', purpose: 'alert', token: expect.objectContaining({ symbol: 'WBNB' }) }],
  ])('leads "%s" to %j', (typed, intent) => {
    expect(parseIntent(chain, typed)).toEqual(intent);
  });
});
