// The people: they press Start, practise, open accounts, trade, set alerts and scheduled buys, sleep by their
// own clock, block the bot and come back, get another phone, and ask to be forgotten. Each has a phone of
// their own, which speaks to the bot's web server the way the phone app does.
import http from 'node:http';
import { type Hex, bytesToHex, hexToBytes } from 'viem';
import { keyringFromSeed, viewKeysOf } from '../../src/core/account.js';
import { clockIn } from '../../src/core/schedule.js';
import { signInitData } from '../../test/telegram-signs.js';
import { at, now, sleep } from './clock.js';
import type { Outside } from './outside.js';
import type { Telegram } from './telegram.js';
import { type Coming, type Hidden, type Person, type Sent, type World, note } from './world.js';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
const FEE = 0.03;
const ZONES = ['Asia/Seoul', 'Asia/Seoul', 'Asia/Seoul', 'Europe/Berlin', 'America/New_York', 'America/Los_Angeles', 'Asia/Kolkata', 'Europe/London', 'America/Sao_Paulo', 'Asia/Dubai', 'Australia/Sydney', 'Asia/Kathmandu', 'Africa/Casablanca', 'Pacific/Auckland'];
const MEMES = ['PEPE', 'FLOKI', 'MUBARAK', 'TUT', 'CHEEMS'];
const OTHERS = ['BNB', 'ETH', 'Tesla', 'NVDAB', 'gold', 'LINK'];
const KINDS: Array<Person['kind']> = ['once', 'practice', 'practice', 'trader', 'trader'];
const CHAT = ['balance', 'others see', 'what are the fees?', 'help', 'is it private?', 'what can I trade?', 'hello', 'asdf qwer', '👍', 'my alerts', 'plans', 'how long does it take?', 'thanks', 'limits', '잔고', '페페 얼마야?'];

export function people(w: World, rnd: () => number, tg: Telegram, out: Outside, port: () => number, token: string) {
  const pick = <T>(all: readonly T[]): T => all[Math.floor(rnd() * all.length)];
  const some = (from: number, to: number) => from + rnd() * (to - from);
  const chance = (p: number) => rnd() < p;
  const random = (length: number) => bytesToHex(Uint8Array.from({ length }, () => Math.floor(rnd() * 256)));
  const name = () => random(12).slice(2);

  // ---------- what comes to stand on the chain ----------
  /** The transaction of each step that has gone through, by the phone's name for it. */
  const hashes = new Map<string, string>();
  const land = (c: Coming): void =>
    at(c.at, () => {
      w.coming = w.coming.filter((x) => x !== c);
      const p = w.people.find((x) => x.id === c.user);
      const h = [...(p?.old ?? []), ...(p?.account ? [p.account] : [])].find((x) => x.finder === c.finder);
      if (!h) return;
      if (c.moves) h.waiting = 0;
      out.step(h, c.gives, c.gets, c.at).then(
        (hash) => (hashes.set(c.id, hash), note('landed', { chat: c.user, id: c.id, hash, gives: c.gives, gets: c.gets })),
        (e) => note('not landed', { chat: c.user, why: String(e) }),
      );
    });
  for (const c of w.coming) land(c);
  const send = (c: Coming) => (w.coming.push(c), land(c));

  // ---------- the phone ----------
  const agent = new http.Agent({ keepAlive: false });
  const once = (p: Person, path: string, body?: object): Promise<{ status: number; data: any }> =>
    new Promise((ok) => {
      const headers = { 'x-telegram-init-data': signInitData({ id: p.id, first_name: 'P', language_code: p.lang }, token, Math.floor(now() / 1000)), 'x-time-zone': p.zone, ...(body && { 'content-type': 'application/json' }) };
      const req = http.request({ host: '127.0.0.1', port: port(), path, agent, method: body ? 'POST' : 'GET', headers }, (res) => {
        const chunks: Buffer[] = [];
        res.on('data', (c) => chunks.push(c)).on('end', () => ok({ status: res.statusCode!, data: JSON.parse(Buffer.concat(chunks).toString('utf8')) }));
      });
      req.on('error', (e) => ok({ status: 0, data: { error: String(e) } }));
      req.end(body && JSON.stringify(body));
    });
  /** Asks the bot's server, and again for some seconds when it does not answer. With a `body` it tells it of something that they have done. */
  async function ask(p: Person, path: string, body?: object) {
    if (body) note('did', { chat: p.id });
    let r = await once(p, path, body);
    for (let rest = 500; (r.status === 0 || r.status >= 500) && rest < 8000; rest *= 2) (await sleep(rest), (r = await once(p, path, body)));
    if (r.status === 0 || r.status >= 500) note('phone without an answer', { chat: p.id, path: path.replace(/order\/[^/]+/, 'order/…'), status: r.status, error: r.data?.error });
    return r;
  }

  // ---------- the chat ----------
  const chat = (p: Person) => tg.chatOf(p.id);
  /** Waits until the bot has answered, and returns its newest message. After three minutes nobody goes on looking. */
  async function answered(p: Person, what: string): Promise<Sent | undefined> {
    const asked = now();
    const last = (m: Sent) => Math.max(m.at, m.edited ?? 0);
    note('asked', { chat: p.id, text: what });
    while (now() - asked < 3 * MINUTE) {
      await sleep(now() - asked < 10_000 ? 500 : 3_000);
      const m = chat(p).has.filter((x) => last(x) >= asked).sort((a, b) => last(a) - last(b)).at(-1);
      if (m) return note('answered', { chat: p.id, asked, after: last(m) - asked }), m;
    }
    note('no answer', { chat: p.id, asked, text: what });
    return undefined;
  }
  async function write(p: Person, text: string) {
    tg.write(p.id, p.lang, text);
    return answered(p, text);
  }
  async function press(p: Person, m: Sent | undefined, which: (data: string) => boolean) {
    const data = m?.buttons.find(which);
    if (!m || !data) return undefined;
    tg.press(p.id, p.lang, data, m.id);
    return answered(p, `[${data}]`);
  }

  // ---------- money ----------
  const has = (h: Hidden, symbol: string) => h.has.filter((r) => r.symbol === symbol).reduce((n, r) => n + r.amount, 0);
  /** Without what another step of theirs is about to use up. The phone app counts like that, too. */
  const free = (h: Hidden, symbol: string) => has(h, symbol) - w.coming.filter((c) => c.finder === h.finder && c.gives?.[0] === symbol).reduce((n, c) => n + c.gives![1], 0);
  const tail = (h: Hidden) => h.payAddress.slice(-12);
  async function openAccount(p: Person, replace = false): Promise<void> {
    const h = out.open(random(32));
    if (p.account) p.old.push(p.account);
    p.account = h;
    p.practising = false;
    const viewKeys = viewKeysOf(keyringFromSeed(hexToBytes(h.seed as Hex) as Uint8Array<ArrayBuffer>));
    await ask(p, '/api/account', { payAddress: h.payAddress, depositAddress: h.depositAddress, viewKeys, replace, backedUp: false });
  }
  /** Money from an exchange arrives at the deposit address; a while later the person moves it in. */
  async function deposit(p: Person): Promise<void> {
    const h = p.account!;
    h.waiting = Math.round(some(30, 400));
    note('paid in', { chat: p.id });
    await sleep(some(1, 15) * MINUTE);
    if (p.account !== h || !h.waiting) return;
    const amount = h.waiting - FEE;
    const job = { id: name(), of: tail(h), got: { symbol: 'USDT', amount } };
    await ask(p, '/api/me');
    await ask(p, '/api/sync', { ...job, ago: 0, state: 'handed' });
    send({ at: now() + some(40, 75) * 1000, user: p.id, finder: h.finder, gets: ['USDT', amount], moves: true, id: job.id });
    await sleep(2_000);
    await ask(p, '/api/sync', { ...job, ago: 2_000, state: 'going' });
  }
  /** What the phone does with a real order: it takes it, hands it over, and tells how it ends if it is still open then. */
  async function carryOut(p: Person, side: 'buy' | 'sell', symbol: string, sell: number, expected: number, order?: string): Promise<void> {
    const h = p.account!;
    const give = side === 'buy' ? 'USDT' : symbol;
    const fee = side === 'buy' ? FEE : FEE / (expected / sell);
    const paid = Math.min(sell, free(h, give) - fee);
    if (!(paid > 0)) return;
    const got = expected * (paid / sell) * some(0.996, 1.001);
    const job = { id: name(), of: tail(h), paid: { symbol: give, amount: paid }, got: { symbol: side === 'buy' ? symbol : 'USDT', amount: got }, leaves: paid + fee };
    const path = order ? `/api/order/${order}` : '/api/sync';
    const { status } = order ? await ask(p, `${path}/take`, { ...job, ago: 0 }) : await ask(p, path, { ...job, ago: 0, state: 'handed' });
    if (order && status !== 200) return;
    const began = now();
    send({ at: now() + some(40, 80) * 1000, user: p.id, finder: h.finder, gives: [give, paid + fee], gets: [job.got.symbol, got], id: job.id });
    await sleep(1_500);
    await ask(p, order ? `${path}/result` : path, { ...job, ago: now() - began, state: 'going' });
    if (chance(0.5)) return;
    // The app stays open until the end.
    await sleep(85_000);
    const hash = hashes.get(job.id);
    if (!hash) return;
    await ask(p, order ? `${path}/result` : path, { ...job, ago: now() - began, state: 'done', hash });
    // Of a trade on the phone's own screens, seen there to its end, the chat says nothing. That is meant so.
    if (!order) note('seen on the phone', { hash });
  }
  async function approve(p: Person, m: Sent | undefined): Promise<void> {
    const id = m?.buttons.map((b) => /\?order=(\w+)/.exec(b)?.[1]).find(Boolean);
    if (!id) return;
    await sleep(some(4, 60) * 1000);
    await approveOrder(p, id);
  }
  async function approveOrder(p: Person, id: string): Promise<void> {
    await ask(p, '/api/me');
    const { status, data } = await ask(p, `/api/order/${id}`);
    if (status !== 200 || data.status !== 'pending') return;
    await sleep(some(3, 25) * 1000);
    if (data.practice) return void (await ask(p, `/api/order/${id}/approve`, { id: name() }));
    if (p.account) await carryOut(p, data.side, data.symbol, Number(data.sellAmount), Number(data.expected), id);
  }

  // ---------- one visit ----------
  /** What the bot has said since they last looked: a scheduled buy that is due, a coin that fell. */
  async function answerNews(p: Person): Promise<void> {
    for (const m of [...chat(p).has].reverse().slice(0, 4)) {
      const link = m.buttons.map((b) => /\?(plan|sell)=([^&]+)(?:&share=(\d+))?(&practice=1)?/.exec(b)).find(Boolean);
      if (!link || now() - m.at > 5 * HOUR || !chance(0.6)) continue;
      const [, kind, what, share, practice] = link;
      const { status, data } = await ask(p, '/api/offer', { ...(kind === 'plan' ? { plan: what } : { sell: decodeURIComponent(what), share: Number(share ?? 100) }), practice: Boolean(practice) });
      if (status === 200) await approveOrder(p, data.id);
      return;
    }
  }
  const types = (say: () => string) => async (p: Person) => void (await write(p, say()));
  const coin = () => pick([...MEMES, ...OTHERS]);
  /** What they may do, and how often each kind of person does it. */
  const wishes: Record<string, { practice: number; trader: number; does: (p: Person) => Promise<void> }> = {
    chat: { practice: 4, trader: 4, does: types(() => pick(CHAT)) },
    trade: { practice: 6, trader: 6, does: async (p) => {
      const symbol = pick(chance(0.6) ? MEMES : OTHERS);
      if (chance(0.6)) return approve(p, await write(p, pick([`buy $${pick([5, 10, 20, 50])} ${symbol}`, `${symbol} ${pick([5, 10, 30])}달러 사`])));
      const share = await press(p, await write(p, 'sell'), (d) => d.startsWith('sell:c:'));
      return approve(p, await press(p, share, (d) => d.startsWith('sell:f:')));
    } },
    alert: { practice: 1.5, trader: 1.2, does: types(() => `alert ${coin()} ${pick(['up', 'down'])} ${pick([2, 3, 5, 8])}%`) },
    limit: { practice: 1, trader: 0.8, does: types(() => `buy $10 ${pick(MEMES)} if it falls ${pick([2, 4, 6])}%`) },
    plan: { practice: 0.6, trader: 0.5, does: types(() => `buy $${pick([5, 10])} ${coin()} ${pick(['every day at 9', 'every day at 21:30', 'every Monday at 8am', 'every day at 0:15', 'every month on the 1st', 'every Friday at 23:45'])}`) },
    drop: { practice: 1, trader: 1, does: async (p) => void (await press(p, await write(p, pick(['plans', 'alerts'])), (d) => /^(plan|alert):del:/.test(d))) },
    look: { practice: 3, trader: 4, does: async (p) => void (await ask(p, '/api/me'), await ask(p, '/api/crowd'), await ask(p, '/api/prices')) },
    deposit: { practice: 0, trader: 0.7, does: async (p) => void (p.account && !p.practising && !p.account.waiting && (await deposit(p))) },
    /** A trade on the phone's own screens. */
    own: { practice: 0, trader: 2, does: async (p) => {
      if (!p.account || p.practising || free(p.account, 'USDT') < 12) return;
      const symbol = pick(MEMES);
      await ask(p, '/api/limit', { spend: 10 });
      await carryOut(p, 'buy', symbol, 10, 10 / out.prices()[symbol]);
    } },
    /** With the same 24 words in another app: nobody tells the bot. */
    elsewhere: { practice: 0, trader: 0.1, does: async (p) => {
      if (!p.account || free(p.account, 'USDT') < 12) return;
      const symbol = pick(MEMES);
      send({ at: now() + 5_000, user: p.id, finder: p.account.finder, gives: ['USDT', 10 + FEE], gets: [symbol, 10 / out.prices()[symbol]], id: `alone-${name()}` });
    } },
    /** To an ordinary address. */
    pay: { practice: 0, trader: 0.4, does: async (p) => {
      const h = p.account;
      if (!h || free(h, 'USDT') < 8) return;
      const job = { id: name(), of: tail(h), paid: { symbol: 'USDT', amount: 5 }, leaves: 5 + FEE, open: true };
      await ask(p, '/api/sync', { ...job, ago: 0, state: 'handed' });
      send({ at: now() + 55_000, user: p.id, finder: h.finder, gives: ['USDT', 5 + FEE], id: job.id });
      await sleep(1_500);
      await ask(p, '/api/sync', { ...job, ago: 1_500, state: 'going' });
    } },
    practice: { practice: 0.3, trader: 0.2, does: async (p) => {
      if (p.kind === 'trader' && p.account && chance(0.8)) return;
      p.practising = !p.practising || p.kind === 'practice';
      await write(p, p.practising ? 'practice' : 'leave practice');
    } },
    forget: { practice: 0.06, trader: 0.03, does: async (p) => {
      if (!(await press(p, await write(p, '/forget'), (d) => d === 'forget:yes'))) return;
      note('left', { chat: p.id });
      if (p.account) p.old.push(p.account);
      Object.assign(p, { account: undefined, practising: undefined, state: 'gone', next: now() + some(3, 40) * DAY });
    } },
    block: { practice: 0.15, trader: 0.1, does: async (p) => {
      chat(p).blocked = true;
      note('left', { chat: p.id });
      Object.assign(p, { state: 'away', next: now() + some(0.5, 9) * DAY });
    } },
    phone: { practice: 0, trader: 0.05, does: async (p) => {
      if (!p.account || p.practising) return;
      note('left', { chat: p.id });
      await openAccount(p, true);
      await deposit(p);
      note('back', { chat: p.id });
    } },
  };
  function wish(p: Person): (p: Person) => Promise<void> {
    const kind = p.kind === 'trader' ? 'trader' : 'practice';
    const all = Object.values(wishes);
    let left = rnd() * all.reduce((n, x) => n + x[kind], 0);
    return (all.find((x) => (left -= x[kind]) <= 0) ?? all[0]).does;
  }

  async function visit(p: Person): Promise<void> {
    if (p.state === 'stranger' || p.state === 'gone') {
      if (p.state === 'gone') note('back', { chat: p.id });
      p.state = 'here';
      const hello = await write(p, '/start');
      await sleep(some(2, 40) * 1000);
      if (p.kind === 'once') {
        if (chance(0.5)) await press(p, hello, (d) => d === 'practice:on');
        if (chance(0.3)) await write(p, pick(CHAT));
        if (chance(0.2)) await wishes.block.does(p);
        p.next = Infinity;
        return;
      }
      if (p.kind === 'practice') {
        p.practising = true;
        await press(p, hello, (d) => d === 'practice:on');
        return approve(p, await write(p, 'buy $10 PEPE'));
      }
      await openAccount(p);
      await sleep(some(1, 30) * MINUTE);
      return deposit(p);
    }
    if (p.state === 'away') {
      p.state = 'here';
      chat(p).blocked = false;
      note('back', { chat: p.id });
      await write(p, pick(['/start', 'balance', 'hello']));
    }
    await answerNews(p);
    for (let n = 1 + Math.floor(rnd() * 4); n > 0 && p.state === 'here'; n--) {
      await wish(p)(p);
      await sleep(some(5, 90) * 1000);
    }
  }

  /** Awake from eight in the morning until midnight, on their own clock. */
  const awake = (p: Person, t: number) => clockIn(p.zone, t).hour >= 8;
  /** They come one after another; nobody waits for anybody. */
  const wait = (p: Person): void => {
    if (p.next === Infinity) return;
    at(Math.max(p.next, now() + 1_000), () => {
      // Before the visit: if the bot is killed in the middle of it, they come again at another time.
      p.next = now() + some(0.3, p.kind === 'trader' ? 14 : 30) * HOUR;
      while (!awake(p, p.next)) p.next += HOUR;
      visit(p)
        .catch((e) => note('stumbled', { chat: p.id, why: String((e as Error)?.stack ?? e).slice(0, 400) }))
        .finally(() => wait(p));
    });
  };
  return {
    start: () => w.people.forEach(wait),
    /** The bot has spoken first. Some look at it soon, as long as they are awake. */
    hear(chat: number): void {
      const p = w.people.find((x) => x.id === chat);
      if (p?.state === 'here' && awake(p, now()) && chance(0.5)) at(now() + some(1, 90) * MINUTE, () => void answerNews(p).catch(() => undefined));
    },
    /** So many people, who come for the first time within three days. */
    invite(many: number): void {
      for (let i = 0; i < many; i++) w.people.push({ id: 700_000_001 + i * 7919, lang: chance(0.5) ? 'ko' : 'en', zone: pick(ZONES), kind: KINDS[i % KINDS.length], next: now() + rnd() * 3 * DAY, state: 'stranger', old: [] });
    },
  };
}
