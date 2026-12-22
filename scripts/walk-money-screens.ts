// Walks the phone app in a real browser, the way a person would: opening an account and proving
// the 24 words, putting money in, buying, selling, sending, looking at oneself with a stranger's
// eyes, practising with pretend money, and approving orders that were made in the Telegram chat.
//   npm run walk:money                  prints one line per check; exits 1 if any fails
//   npm run walk:money -- --shots DIR   also saves pictures of the screens
// What is real and what is a stand-in is written at the top of scripts/walk/stage.ts. No real
// money and no real AnomaPay transaction is involved.
// Needs Playwright with a Chromium browser on this machine (npm i -D playwright; npx playwright install chromium).
import { parseTransaction } from 'viem';
import { seedToWords } from '../src/core/backup.js';
import { check, pause, perform, shot, text, until } from './walk/report.js';
import { type World, chain, newWorld, openStage } from './walk/stage.js';

const stage = await openStage({ web: 5199, api: 8798 });
const { web, engine, store, sent, signedIn } = stage;
const said = (id: number) => sent.filter((m) => m.to === id).map((m) => m.text);
const created = (b: any) => b.resources.filter((r: any) => r.created).length;
const consumed = (b: any) => b.resources.filter((r: any) => r.consumed).length;

// ---------- what a person does, in small steps ----------
/** A new account, straight to the home screen. */
async function open(p: any, at = web): Promise<void> {
  await p.goto(at);
  await p.locator('#open').click();
  await p.locator('.stampmark').waitFor();
  await p.locator('#home').click();
  await p.locator('.homebar').waitFor();
}
const home = async (p: any) => {
  await p.locator('.homebar').waitFor();
  await p.locator('[data-do=coin]').first().waitFor();
};
/** From the home screen to the price: which side, which coin, which keys of the number pad. */
async function price(p: any, side: 'buy' | 'sell', coin: string, keys: string): Promise<void> {
  await p.locator(`[data-do=${side}]`).click();
  await p.locator('#amount').waitFor();
  await choose(p, coin);
  if (keys === 'all') await p.locator('.chip[data-n="100"]').click();
  else for (const k of keys) await p.locator(`[data-key="${k}"]`).click();
  await p.locator('#see').click();
  await p.locator('#approve:not([disabled])').waitFor();
}
/** Opens the settings and reads this account's AnomaPay address there. */
async function accountOf(p: any): Promise<string> {
  await p.locator('[data-do=settings]').click();
  await p.locator('[data-do=account]').click();
  return (await p.locator('.sheet .long').innerText()).trim();
}
async function choose(p: any, coin: string): Promise<void> {
  if (!(await p.locator('#pick').isEnabled())) return;
  await p.locator('#pick').click();
  await p.locator(`[data-do=choose][data-with="${coin}"]`).click();
  await p.locator('.over').waitFor({ state: 'detached' });
}

const acts: Record<string, () => Promise<void>> = {
  async 'a new account and its 24 words'() {
    const world = newWorld();
    const p = await stage.phone(world);
    await p.goto(web);
    await p.locator('#open').waitFor();
    check('welcome: shows the public record with the trader covered, and says it is unofficial', /거래한 사람/.test(await text(p)) && /만든 것이 아닙니다/.test(await text(p)));
    await p.locator('#lang').click();
    await p.getByText('No one sees you.').waitFor();
    check('language: one tap changes every word to English', /Open an account/.test(await text(p)) && !/[가-힣]/.test((await text(p)).replace('한국어', '')), (await text(p)).slice(0, 120));
    await p.locator('#lang').click();
    await p.locator('#open').click();
    await p.locator('.stampmark').waitFor();
    check('account opened in one tap: says where the key is and what comes next', /이 브라우저에만 있습니다/.test(await text(p)) && /24개 단어 적어 두기/.test(await text(p)));
    await p.locator('#words').click();
    await p.locator('#show').waitFor();
    const covered = await p.locator('.words').innerText();
    check('24 words: not even in the page before "show" is pressed', !/[a-z]{3,}/.test(covered), covered.replace(/\s+/g, ' ').slice(0, 60));
    await shot(p, 'words');
    await p.locator('#show').click();
    const words: string[] = await p.locator('.words li span').allInnerTexts();
    const kept = await p.evaluate(() => localStorage.getItem('seed-v1'));
    check('24 words: they are the words of the key on this phone', words.length === 24 && words.join(' ') === seedToWords(Uint8Array.from(Buffer.from(kept!.slice(2), 'hex'))));
    await p.locator('#wrote').click();
    await p.locator('.choices').waitFor();
    const asked = async () => Number((await p.locator('h1').innerText()).match(/\d+/)![0]);
    const n = await asked();
    const other = (await p.locator('.choices button').allInnerTexts()).find((x: string) => x !== words[n - 1])!;
    await p.locator(`.choices [data-with="${other}"]`).click();
    check('word check: a wrong answer is noticed and nothing moves on', (await text(p, '#hint')).length > 5 && (await asked()) === n, await text(p, '#hint'));
    for (let i = 0; i < 3; i++) {
      const at = await asked();
      await p.locator(`.choices [data-with="${words[at - 1]}"]`).click();
      await pause(420);
    }
    await p.locator('.stampmark').waitFor();
    check('word check: three right answers finish it', /단어가 맞습니다/.test(await text(p)));
    await p.locator('#home').click();
    await home(p);
    check('home after the check: no more reminder about the words', !/단어/.test(await text(p)));

    // Another phone: the words bring the same account back.
    const q = await stage.phone(newWorld());
    await q.goto(web);
    await q.locator('#words').click();
    await q.locator('#go').waitFor();
    await q.locator('textarea').fill([...words.slice(0, 23), 'zebra'].join(' '));
    await q.locator('#go').click();
    const refused = await text(q, '#hint');
    await q.locator('textarea').fill(words.join('  \n'));
    await q.locator('#go').click();
    await q.locator('.stampmark').waitFor();
    const same = await q.evaluate(() => localStorage.getItem('seed-v1'));
    check('the 24 words on another phone: a wrong word is refused, the right ones bring back the same key', refused.length > 5 && same === kept, refused);
    worlds.push(world);
  },

  async 'buying and selling'() {
    const world = newWorld({ costs: [['PEPE', 3.75]] });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    const first = await text(p);
    check('home: total and coins at the live price', /\$54\.00/.test(first) && /PEPE \$0\.000004/.test(first) && /1,000,000/.test(first), first.slice(0, 160));
    await shot(p, 'home');

    await price(p, 'buy', 'PEPE', '3');
    const card = await text(p);
    check('buy: every number before approving', /받는 것 \(최소\) 742,500 PEPE/.test(card) && /내는 것 3 USDT/.test(card) && /수수료 0\.05 USDT/.test(card) && /1분쯤/.test(card), card.slice(0, 180));
    check('buy: shows what others will see before the yes', /남에게는 이렇게 보입니다 낸 것 3 USDT 받은 것 742,500 PEPE 거래한 사람/.test(card) && !/0x/.test(card));
    await shot(p, 'review');
    // Changing the amount throws the price away: approve does not exist until a new price is there.
    await p.locator('#back').click();
    await p.locator('#amount').waitFor();
    check('going back keeps what was typed', (await p.locator('#amount').inputValue()) === '3' && (await p.locator('#approve').count()) === 0);
    await p.locator('[data-key="del"]').click();
    await p.locator('[data-key="4"]').click();
    const quotes = world.asked.quotes;
    await p.locator('#see').click();
    await p.locator('#approve:not([disabled])').waitFor();
    check('another amount gets its own price', world.asked.quotes === quotes + 1 && world.quotedAmounts.at(-1) === 4n * 10n ** 18n);
    // AnomaPay goes through its stages slowly: the screen must name the stage and count the seconds.
    world.stages = ['pending', 'validating', ...Array(6).fill('proofGeneration'), 'broadcast'];
    const fees = world.asked.fees;
    await p.locator('#approve').click();
    const named = await p.getByText('누가 했는지 숨기는 계산입니다').waitFor({ timeout: 20_000 }).then(() => true, () => false);
    const during = await text(p);
    check('while waiting: names the stage, counts the seconds, shows AnomaPay\'s own estimate', named && /\d+초 지남 · 보통 1분쯤/.test(during) && world.asked.durations === 1, during.slice(0, 120));
    await shot(p, 'progress');
    await p.locator('#compare').waitFor();
    const done = await text(p);
    check('receipt: what was bought, and the public page without the person', /PEPE 990,000개를 샀습니다/.test(done) && /보낸 곳 AnomaPay/.test(done) && !/0x[0-9a-f]{4}/i.test(done), done.slice(0, 160));
    check('one request sent, built from real records, with one fee question instead of two', world.submitted.length === 1 && consumed(world.submitted[0]) >= 1 && created(world.submitted[0]) >= 3 && world.asked.fees - fees === 1, `consumed ${consumed(world.submitted[0])}, created ${created(world.submitted[0])}`);
    await shot(p, 'receipt');
    await p.locator('#compare [data-at="1"]').click();
    check('receipt: the same trade by an ordinary bot shows the address', /거래한 사람 0x[0-9a-fA-F]{4}/.test(await text(p, '#page')), await text(p, '#page'));
    await p.locator('#done').click();
    await home(p);
    const settling = await text(p);
    check('home after the trade: the spent piece is set aside and the screen says so', /적히는 중/.test(settling) && !/\$54\.00/.test(settling), settling.slice(0, 140));

    // A price that has nearly run out: approve fetches a new one by itself. Same price: goes through.
    world.expiryIn = 5;
    await price(p, 'buy', 'PEPE', '2');
    let asked = world.asked.quotes;
    await p.locator('#approve').click();
    await p.locator('#compare').waitFor();
    check('a price about to run out is fetched again before signing', world.asked.quotes > asked && world.submitted.length === 2);
    await p.locator('#done').click();
    await home(p);
    // Worse on the second look: stop and show it.
    await price(p, 'buy', 'PEPE', '2');
    world.rate = 0.9;
    await p.locator('#approve').click();
    await p.getByText('가격이 움직였습니다').waitFor();
    check('a price that got worse is shown again instead of signed', world.submitted.length === 2 && /445,500 PEPE/.test(await text(p)), (await text(p)).slice(0, 160));
    Object.assign(world, { rate: 1, expiryIn: 60 });
    await p.locator('#back').click();
    await p.locator('#back').click();
    await home(p);

    // Everything: nothing may be left over, so the fee is taken from the amount itself.
    await price(p, 'sell', 'PEPE', 'all');
    const all = await text(p);
    check('sell all: the fee is counted in, nothing is left behind', /수수료 12,500 PEPE/.test(all) && world.quotedAmounts.at(-1) === 987_500n * 10n ** 18n, all.slice(0, 170));
    await p.locator('#approve').click();
    await p.locator('#compare').waitFor();
    check('sell all: sent, with three records instead of four', world.submitted.length === 3 && created(world.submitted[2]) === 3, `created ${created(world.submitted[2])}`);

    // The number pad and its limits.
    await p.locator('#done').click();
    await home(p);
    await p.locator('[data-do=buy]').click();
    await p.locator('#amount').waitFor();
    for (const k of '999') await p.locator(`[data-key="${k}"]`).click();
    check('more than there is: said at once, and the button stays off', /가진 것보다 많/.test(await text(p, '#hint')) && (await p.locator('#see').isDisabled()), await text(p, '#hint'));
    worlds.push(world);
  },

  async 'things that go wrong'() {
    // AnomaPay says that it failed.
    const world = newWorld({ outcome: 'failed' });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await price(p, 'buy', 'PEPE', '3');
    await p.locator('#approve').click();
    await p.getByText('끝까지 가지 못했습니다').waitFor();
    check('failed: the reason, and that the money is still there', /slippage too high/.test(await text(p)) && /돈은 그대로 있습니다/.test(await text(p)), await text(p));
    worlds.push(world);

    // AnomaPay accepts and then never says how it ended.
    const lost = newWorld({ outcome: 'pending' });
    const q = await stage.phone(lost, { patience: { total: 2500, pause: 300 } });
    await open(q);
    await home(q);
    await price(q, 'buy', 'PEPE', '25');
    await q.locator('#approve').click();
    await q.getByText('결과를 기다리는 중').waitFor();
    check('no answer: its own screen, and nothing to press again', /다시 하지 마세요/.test(await text(q)) && lost.submitted.length === 1 && (await q.locator('#approve').count()) === 0, (await text(q)).slice(0, 130));
    await shot(q, 'pending');
    await q.locator('.foot button').first().click();
    await home(q);
    const left = await text(q);
    check('no answer: the money in that request is set aside', /\$24\.00/.test(left) && /적히는 중/.test(left), left.slice(0, 120));
    worlds.push(lost);

    // A country AnomaPay does not serve: heard before any money is sent, and practice still works.
    const blocked = newWorld({ blocked: true });
    const r = await stage.phone(blocked);
    await r.goto(web);
    await r.locator('#open').click();
    await r.locator('.sheet').waitFor();
    check('refused region: said before an account is opened, with practice as the way on', /가짜 돈으로 해 보기/.test(await text(r, '.sheet')) && (await r.evaluate(() => localStorage.getItem('seed-v1'))) === null, await text(r, '.sheet'));
    await r.locator('.sheet #try').click();
    await r.locator('.ribbon').waitFor();
    check('refused region: practice opens', /돈은 가짜, 가격은 진짜/.test(await text(r)));
    worlds.push(blocked);
  },

  async 'sending money out'() {
    const world = newWorld();
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    const own = await accountOf(p);
    await p.locator('#closesheet').click();
    await p.locator('#back').click();
    await home(p);
    await p.locator('[data-do=send]').click();
    const to = p.locator('#to');
    await to.fill('0x12345678901234567890123456789012345678901');
    check('send: what is no address is refused', /주소.*아닙니다/.test(await text(p, '#kind')) && (await p.locator('#next').isDisabled()), await text(p, '#kind'));
    await to.fill(own);
    check('send: the own account is refused', /내 계좌 주소/.test(await text(p, '#kind')) && (await p.locator('#next').isDisabled()));
    await to.fill('0x1111111111111111111111111111111111111111');
    const open1 = await text(p, '#kind');
    check('send: an ordinary address is said to be public, with a warning about the wallet the money came from', /누구에게나 보입니다/.test(open1) && /넣었던 그 지갑은 쓰지 마세요/.test(open1), open1);
    await p.locator('#next').click();
    const amount = p.locator('#amount');
    await amount.fill('1,5');
    check('send: "1,5" is refused, not read as 1.5 or 15', /점으로/.test(await text(p, '#hint')) && (await p.locator('#see').isDisabled()), await text(p, '#hint'));
    await amount.fill('');
    for (const k of '20') await p.locator(`[data-key="${k}"]`).click();
    await p.locator('#see').click();
    await p.locator('#go:not([disabled])').waitFor();
    const last = await text(p);
    check('send: one last look with the whole address, and nothing sent yet', world.submitted.length === 0 && /20 USDT 보내기/.test(last) && last.replace(/[^0-9a-fx]/g, '').includes(`0x${'1'.repeat(40)}`) && /되돌릴 수 없습니다/.test(last), last.slice(0, 160));
    await shot(p, 'send-check');
    await p.locator('#go').click();
    await p.getByText('보냈습니다').first().waitFor();
    const done = await text(p);
    check('send: done, and the public page shows the payee but not the sender', world.submitted.length === 1 && /20 USDT 보냈습니다/.test(done) && /받는 주소 0x1111/.test(done), done.slice(0, 160));

    // To an AnomaPay account of somebody else: nothing about it is public.
    const other = await stage.phone(newWorld());
    await open(other);
    await home(other);
    const theirs = await accountOf(other);
    await p.locator('#done').click();
    await home(p);
    await p.locator('[data-do=send]').click();
    await to.fill(theirs);
    check('send: an AnomaPay account is said to stay hidden', /다른 사람은 볼 수 없습니다/.test(await text(p, '#kind')) && !/쓰지 마세요/.test(await text(p, '#kind')), await text(p, '#kind'));
    worlds.push(world);
  },

  async 'the first money in'() {
    const world = newWorld();
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await p.locator('[data-do=deposit]').click();
    await p.locator('.qr svg').waitFor();
    check('deposit: address as text and as a picture, and which coin on which chain', /BNB Chain\(BEP20\)/.test(await text(p)) && /USDT만 보내세요/.test(await text(p)));
    world.deposit = { token: 3n * 10n ** 18n, gas: 0n, allowance: 0n };
    await p.locator('#state .note').waitFor();
    check('deposit: arrived money is noticed by itself; without gas it asks for a little BNB and offers no button', /3 USDT가 도착했습니다/.test(await text(p)) && /BNB가 아주 조금/.test(await text(p, '#state')) && (await p.locator('#move').count()) === 0, await text(p, '#state'));
    world.deposit.gas = 10n ** 15n;
    await p.locator('#move').waitFor();
    check('deposit: before moving it in, shows what others will see', /남에게는 이렇게 보입니다 보낸 주소 0x/.test(await text(p, '#state')));
    await p.locator('#move').click();
    await p.locator('#buy').waitFor({ timeout: 60_000 });
    const approval = world.rawSent[0] ? parseTransaction(world.rawSent[0]) : undefined;
    const usdt = chain.tokens.find((x) => x.symbol === 'USDT')!;
    check('deposit: one permission to the USDT contract, then one request', world.rawSent.length === 1 && approval?.to?.toLowerCase() === usdt.address.toLowerCase() && approval.chainId === 56 && world.submitted.length === 1);
    check('deposit: the receipt says that this step was public', /3 USDT가 숨은 계좌에 들어갔습니다/.test(await text(p)) && /누구나 볼 수 있습니다/.test(await text(p)), (await text(p)).slice(0, 170));
    // A later deposit needs no permission any more.
    world.deposit.token = 5n * 10n ** 18n;
    await p.goto(`${web}?screen=deposit`);
    await p.locator('#move').click();
    await p.locator('#buy').waitFor({ timeout: 60_000 });
    check('deposit: a later one sends no second permission', world.rawSent.length === 1 && world.submitted.length === 2);
    worlds.push(world);
  },

  async 'with a stranger\'s eyes'() {
    const day = 86_400_000;
    const [now, h] = [Date.now(), (n: number) => `0x${String(n).padStart(64, '0')}` as const];
    const world = newWorld({
      costs: [['PEPE', 3.75]],
      past: [
        { kind: 'in', at: now - 3 * day, got: { symbol: 'USDT', amount: 60 }, hash: h(1), seen: true },
        { kind: 'trade', at: now - 3 * day + 90_000, paid: { symbol: 'USDT', amount: 3.75 }, got: { symbol: 'PEPE', amount: 1_000_000 }, hash: h(2), seen: true },
      ],
    });
    const p = await stage.phone(world);
    await open(p);
    await home(p);
    await p.locator('#eyes [data-at="1"]').click();
    await p.locator('.level').waitFor();
    await p.locator('.crowd').waitFor();
    const hidden = await text(p);
    check('others see: neither balance nor coins nor address', /내 주소 잔액 가진 코인 거래/.test(hidden) && !/\$54/.test(await text(p, '.paper')), hidden.slice(0, 160));
    check('others see: honest about a trade right after the deposit', (await p.locator('.level').getAttribute('data-level')) === 'easy', await text(p, '.level'));
    check('others see: how many hidden records there are, from the chain', /11,659/.test(await text(p, '.crowd')), await text(p, '.crowd'));
    check('others see: without the bot, only AnomaPay sees more than a stranger', /남보다 더 보는 곳 AnomaPay/.test(hidden) && !/봇 서버/.test(hidden));
    const before = world.asked.durations;
    await p.locator('#compare [data-at="1"]').click();
    check('an ordinary bot: address, balance, coins and trades in the open', /내 주소 0x/.test(await text(p, '.paper')) && /\$54\.00/.test(await text(p, '.paper')) && /PEPE/.test(await text(p, '.paper')) && before === world.asked.durations, await text(p, '.paper'));
    await p.locator('#eyes [data-at="0"]').click();
    await p.locator('[data-do=records]').click();
    await p.locator('#list .coin').first().waitFor();
    check('records: the list is worked out from the own keys', /PEPE 삼/.test(await text(p)) && /들어옴/.test(await text(p)), (await text(p)).slice(0, 140));
    worlds.push(world);
  },

  async 'practice without a bot'() {
    const world = newWorld({ blocked: true });
    const p = await stage.phone(world);
    await p.goto(`${web}?screen=practice`);
    await p.locator('.ribbon').waitFor();
    await home(p);
    check('practice: 100 pretend dollars at once, no account, no key', /\$100\.00/.test(await text(p)) && (await p.evaluate(() => localStorage.getItem('seed-v1'))) === null, (await text(p)).slice(0, 100));
    await price(p, 'buy', 'PEPE', '10');
    await p.locator('#approve').click();
    await p.locator('#compare').waitFor({ timeout: 40_000 });
    const done = await text(p);
    check('practice: a trade at the live price, said to be practice', /PEPE [\d,]+개를 샀습니다/.test(done) && /연습/.test(done) && world.submitted.length === 0, done.slice(0, 150));
    await p.locator('#done').click();
    await home(p);
    await price(p, 'sell', 'PEPE', 'all');
    await p.locator('#approve').click();
    await p.locator('#compare').waitFor({ timeout: 40_000 });
    await p.locator('#done').click();
    await home(p);
    const after = await text(p);
    check('practice: selling everything leaves only cash', /\$99\.\d\d/.test(after) && !/PEPE \$0\.000004/.test(after), after.slice(0, 120));
    await p.reload();
    await home(p);
    check('practice: still there after closing the page', /\$99\.\d\d/.test(await text(p)));
    worlds.push(world);
  },

  async 'orders from the chat'() {
    const ID = 4242;
    const world = newWorld();
    const t = await stage.phone(world, { patience: { total: 2500, pause: 300 } });
    const at = (query: string) => `${web}?${query}${signedIn(ID)}`;
    await open(t, at('screen=create'));
    check('telegram: the see-only keys reached the bot, the signing key did not', Boolean(store.user(ID).account?.payAddress) && !JSON.stringify(store.user(ID)).includes((await t.evaluate(() => localStorage.getItem('seed-v1')))!.slice(2)));
    await t.goto(at('screen=eye'));
    await t.getByText('남보다 더 보는 곳').waitFor();
    check('telegram: the stranger view also names the ones that see more, the bot itself first', /남보다 더 보는 곳 봇 서버 .*텔레그램 .*AnomaPay /.test(await text(t)), (await text(t)).split('남보다 더 보는 곳')[1]?.slice(0, 160));
    await engine.onBalances(ID, { USDT: 50, PEPE: 1_000_000 });
    const order = async (words: string) => {
      const card = (await engine.onText(ID, words)).pop()!;
      const link = card.buttons?.flat().find((x: any) => x.webApp)?.webApp as string;
      return { id: new URL(link).searchParams.get('order')!, open: at(new URL(link).search.slice(1)) };
    };
    sent.length = 0;
    const o1 = await order('페페 3달러어치 사');
    await t.goto(o1.open);
    await t.locator('#approve:not([disabled])').waitFor();
    check('order: AnomaPay\'s own numbers on the phone', /내는 것 3 USDT/.test(await text(t)) && /742,500 PEPE/.test(await text(t)), (await text(t)).slice(0, 140));
    await shot(t, 'order');
    world.stages = ['pending', 'validating', 'proofGeneration', 'proofGeneration', 'broadcast'];
    const closeable = t.getByText('이 화면은 닫아도 됩니다').waitFor().then(() => true, () => false);
    await t.locator('#approve').click();
    const told = await until(() => said(ID).length > 0);
    check('order: as soon as AnomaPay takes it, the chat is told and the screen may be closed', told && store.order(o1.id)?.status !== 'pending' && /주문을 보냈습니다/.test(said(ID)[0]) && (await closeable), `${(said(ID)[0] ?? '').replace(/\n+/g, ' ').slice(0, 90)}`);
    await t.locator('#compare').waitFor();
    await until(() => store.order(o1.id)?.status === 'filled');
    check('order done: the chat is told once more, with the public record, and the order is closed', store.order(o1.id)?.status === 'filled' && said(ID).length === 2 && sent.some((m) => m.links.some((x) => /bscscan\.com\/tx\/0x(ab){32}/.test(x))), said(ID).join(' | ').replace(/\n+/g, ' ').slice(0, 200));
    check('order done: the way back leads to the chat', /채팅으로 돌아가기/.test(await text(t)));
    check('the bot\'s balance did not move on the phone\'s word, and the buy counts once against today\'s limit', store.user(ID).cash === 50 && store.user(ID).spent.amount === 3, `cash ${store.user(ID).cash}, spent today ${store.user(ID).spent.amount}`);

    // The phone is closed right after AnomaPay took the order. The bot reports it from the chain.
    sent.length = 0;
    world.stages = Array(200).fill('proofGeneration');
    const oc = await order('페페 2달러어치 사');
    await t.goto(oc.open);
    await t.locator('#approve').click();
    await until(() => store.order(oc.id)?.status === 'sent');
    await t.goto('about:blank');
    world.stages = [];
    check('closed screen: on its way, nothing is called done or failed yet', store.order(oc.id)?.status === 'sent' && said(ID).length === 1 && !/샀습니다|실패/.test(said(ID).join(' ')), `order ${store.order(oc.id)?.status}`);
    const expected = Number(store.order(oc.id)!.expected);
    const news: string[] = (await engine.onBalances(ID, { USDT: 47.95, PEPE: 1_000_000 + expected * 0.98 })).map((r: any) => r.text);
    check('closed screen: the bot itself reports the trade once the chain shows it', store.order(oc.id)?.status === 'filled' && /샀습니다/.test(news.at(-1) ?? ''), (news.at(-1) ?? '').replace(/\n+/g, ' ').slice(0, 140));
    await engine.onBalances(ID, { USDT: 50, PEPE: 1_000_000 });

    // The chat's picture is out of date: it thinks there are 3,000,000 PEPE, the account has 1,000,000.
    store.update(ID, (u: any) => (u.positions = [{ symbol: 'PEPE', amount: 3_000_000, cost: 12, alerted: false }]));
    const o2 = await order('페페 절반 팔아');
    await t.goto(o2.open);
    await t.locator('.note.bad').waitFor();
    check('a sell larger than the account holds is refused, not turned into "everything"', !/승인/.test(await text(t, '#approve')), await text(t, '.note.bad'));
    store.update(ID, (u: any) => (u.positions = [{ symbol: 'PEPE', amount: 1_000_000, cost: 4, alerted: false }]));

    // No answer on a chat order.
    world.outcome = 'pending';
    sent.length = 0;
    const o3 = await order('페페 5달러어치 사');
    await t.goto(o3.open);
    await t.locator('#approve').click();
    await t.getByText('결과를 기다리는 중').waitFor();
    await until(() => store.order(o3.id)?.status === 'unknown');
    check('no answer on a chat order: the chat says not to order again, and never calls it failed', store.order(o3.id)?.status === 'unknown' && /다시 주문하지 마세요/.test(said(ID).join(' ')) && !/실패/.test(said(ID).join(' ')), said(ID).join(' ').replace(/\n+/g, ' ').slice(0, 120));
    world.outcome = 'completed';

    // Cancelled in the chat while the phone screen was open.
    const o4 = await order('페페 2달러어치 사');
    await t.goto(o4.open);
    await t.locator('#approve:not([disabled])').waitFor();
    await engine.onButton(ID, `no:${o4.id}`);
    const m = world.submitted.length;
    await t.locator('#approve').click();
    const stopped = await until(async () => /지난 주문입니다/.test(await text(t)));
    check('an order cancelled in the chat cannot be approved from an open screen', stopped && world.submitted.length === m, (await text(t)).slice(0, 120));
    await t.goto('about:blank');
    await t.goto(o4.open);
    check('opening an old order again says that it is over', (await until(async () => /지난 주문입니다/.test(await text(t)))) && (await t.locator('#approve').count()) === 0, (await text(t)).slice(0, 110));

    // A button under one of the bot's own messages makes the order at that moment.
    await t.goto(at('sell=PEPE&share=50'));
    await t.locator('#approve:not([disabled])').waitFor();
    check('the button under a price alert: sells half, at the price of now', /500,000 PEPE/.test(await text(t)), (await text(t)).slice(0, 140));
    worlds.push(world);
  },

  async 'practice inside Telegram'() {
    const ID = 5151;
    const world = newWorld({ blocked: true });
    const t = await stage.phone(world, { lang: 'en' });
    const at = (query: string) => `${web}?${query}${signedIn(ID, 'en')}`;
    await t.goto(at('screen=create'));
    await t.locator('#try').click();
    await t.locator('.ribbon').waitFor();
    await home(t);
    check('telegram practice: the bot keeps the pretend money, so chat and phone agree', store.user(ID).practising === true && /\$100\.00/.test(await text(t)), (await text(t)).slice(0, 90));
    const card = (await engine.onText(ID, 'buy 5 usdt of pepe')).pop()!;
    const link = card.buttons?.flat().find((x: any) => x.webApp)?.webApp as string;
    await t.goto(at(new URL(link).search.slice(1)));
    await t.locator('#approve:not([disabled])').waitFor();
    await t.locator('#approve').click();
    await t.locator('#compare').waitFor({ timeout: 40_000 });
    check('telegram practice: an order from the chat is approved on the phone like a real one', /You bought/.test(await text(t)) && /Practice/i.test(await text(t)) && world.submitted.length === 0, (await text(t)).slice(0, 140));
    check('telegram practice: the chat has the same balance', Math.abs((store.user(ID).practice?.cash ?? 0) - 95) < 0.2, `cash ${store.user(ID).practice?.cash}`);
    worlds.push(world);
  },

  async 'how many taps the first trade takes'() {
    // Every press counts, in the chat and on the phone. Buttons only: typing "buy 10 PEPE" saves two or three.
    let taps = 0;
    const lap = () => { const n = taps; taps = 0; return n; };
    /** Presses a button of the bot's last answer: the chat's next answer, or the phone screen it opens. */
    const press = async (id: number, replies: any[], label: string): Promise<{ replies: any[]; opens: string }> => {
      const b = replies.flatMap((r) => r.buttons ?? []).flat().find((x: any) => x.text.includes(label));
      if (!b) throw new Error(`no button "${label}" in: ${replies.flatMap((r) => r.buttons ?? []).flat().map((x: any) => x.text).join(' | ')}`);
      taps++;
      return { replies: b.data ? await engine.onButton(id, b.data) : [], opens: b.webApp ? `${web}?${new URL(b.webApp).search.slice(1)}${signedIn(id, 'en')}` : '' };
    };
    const tap = async (p: any, what: string) => {
      await p.locator(what).click();
      taps++;
    };
    const order = async (p: any, id: number, start: any[]) => {
      const coin = await press(id, start, 'PEPE');
      const card = await press(id, coin.replies, '10 USDT');
      await p.goto((await press(id, card.replies, 'Approve on my phone')).opens);
      await p.locator('#approve:not([disabled])').waitFor();
      await tap(p, '#approve');
      await p.locator('#compare').waitFor({ timeout: 40_000 });
    };

    const [A, B] = [7171, 7272];
    engine.see(A, 'en');
    const a = await stage.phone(newWorld({ blocked: true }), { lang: 'en' });
    await order(a, A, (await press(A, await engine.onStart(A), 'pretend money')).replies);
    const practice = lap();
    check('taps: from Start to a first practice trade, five', practice === 5 && store.user(A).practice!.positions.length === 1, String(practice));

    engine.see(B, 'en');
    const world = newWorld();
    const p = await stage.phone(world, { lang: 'en' });
    await p.goto((await press(B, await engine.onStart(B), 'real account')).opens);
    await tap(p, '#open');
    await p.locator('.stampmark').waitFor();
    const account = lap();
    await tap(p, '#words');
    await tap(p, '#show');
    const words: string[] = await p.locator('.words li span').allInnerTexts();
    await tap(p, '#wrote');
    for (let i = 0; i < 3; i++) {
      await p.locator('.choices').waitFor();
      const at = Number((await p.locator('h1').innerText()).match(/\d+/)![0]);
      await tap(p, `.choices [data-with="${words[at - 1]}"]`);
      await pause(420);
    }
    await p.locator('.stampmark').waitFor();
    const proof = lap();
    await until(() => sent.some((m) => m.to === B));
    const copied = (await engine.onText(B, 'deposit')).flatMap((r) => r.buttons ?? []).flat().find((x: any) => x.copy)?.copy;
    if (copied === store.user(B).account!.depositAddress) taps++; // "Copy the address"
    world.deposit = { token: 10n ** 20n, gas: 10n ** 15n, allowance: 0n };
    await p.goto((await press(B, engine.onDepositWaiting(B, 100), 'Move it in')).opens);
    await tap(p, '#move');
    await p.locator('#buy').waitFor({ timeout: 60_000 });
    const money = lap();
    await order(p, B, (await press(B, await engine.onBalances(B, { USDT: 100 }), 'Buy')).replies);
    const trade = lap();
    check('taps: with real money two for the account, six for the 24 words, three to put money in, five for the trade', [account, proof, money, trade].join() === '2,6,3,5', [account, proof, money, trade].join(' + '));
    worlds.push(world);
  },

  async 'a second phone'() {
    const ID = 6161;
    const at = `${web}?screen=create${signedIn(ID)}`;
    const p = await stage.phone(newWorld());
    await open(p, at);
    const first = store.user(ID).account!.payAddress;
    const q = await stage.phone(newWorld());
    await q.goto(at);
    await q.locator('#fresh').waitFor();
    check('a new phone: the bot knows an account, so it first offers to bring that one back', /되찾기/.test(await text(q)) && store.user(ID).account!.payAddress === first, (await text(q)).slice(0, 150));
    await q.locator('#fresh').click();
    await q.locator('.stampmark').waitFor();
    check('a new phone: only a clear choice switches the bot over', await until(() => store.user(ID).account!.payAddress !== first));
    // The first phone still holds its own key and is asked, not overruled.
    await p.goto(`${web}?again${signedIn(ID)}`);
    await p.locator('#use').waitFor();
    check('the old phone: told that the bot now watches another account', /이 폰/.test(await text(p)), (await text(p)).slice(0, 150));
  },
};
const worlds: World[] = [];

await perform(acts, worlds, stage.close, () => ` | requests handed to the stand-in: ${worlds.reduce((n, w) => n + w.submitted.length, 0)}`);
