import { existsSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { Engine } from '../src/bot/engine.js';
import { Limiter } from '../src/bot/limiter.js';
import { Operator } from '../src/bot/operator.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createBot, setProfile } from '../src/bot/telegram.js';
import { newSeed } from '../src/core/account.js';
import { seedToWords } from '../src/core/backup.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PRACTICE_PRICES, PracticePrices } from '../src/core/prices.js';

const BOT = { id: 99, is_bot: true as const, first_name: 'bot', username: 'test_bot', can_join_groups: true, can_read_all_group_messages: false, supports_inline_queries: false, can_connect_to_business: false, has_main_web_app: false, has_topics_enabled: false, allows_users_to_create_topics: false };
let updateId = 1;
const person = (language_code = 'en') => ({ id: 5, is_bot: false, first_name: 'U', language_code });
const text = (t: string, o: { chatType?: 'private' | 'group'; lang?: string } = {}) => ({
  update_id: updateId++,
  message: {
    message_id: 5000 + updateId, date: 0, text: t, from: person(o.lang),
    chat: o.chatType === 'group' ? { id: -100, type: 'group' as const, title: 'G' } : { id: 5, type: 'private' as const, first_name: 'U' },
    ...(t.startsWith('/') ? { entities: [{ type: 'bot_command' as const, offset: 0, length: t.split(' ')[0].length }] } : {}),
  },
});
const tap = (data: string, messageId = 1) => ({
  update_id: updateId++,
  callback_query: { id: String(updateId), from: person(), chat_instance: 'x', data, message: { message_id: messageId, date: 0, chat: { id: 5, type: 'private' as const, first_name: 'U' } } },
});

type Answer = { ok: true; result: unknown } | { ok: false; error_code: number; description: string; parameters?: { retry_after?: number } };

function setup(o: { miniAppUrl?: string; mode?: 'practice' | 'live'; limiter?: Limiter; operator?: Operator; onHere?: (userId: number) => void; answer?: (method: string, payload: any, nth: number) => Answer | undefined } = {}) {
  const store = new Store();
  const prices = new PracticePrices();
  const engine = new Engine({ store, sealer: new Sealer(), chain: chainOf(SNAPSHOT), prices, mode: o.mode ?? 'practice', miniAppUrl: o.miniAppUrl });
  const { bot, send, idle } = createBot('1:TEST', engine, store, { botInfo: BOT as never, limiter: o.limiter, operator: o.operator, miniAppUrl: o.miniAppUrl?.replace(/\/$/, ''), onHere: o.onHere, apartMs: 0 });
  /** Something arrives from Telegram, and everything it leads to is done. */
  const hear = async (update: unknown) => {
    await bot.handleUpdate(update as never);
    await idle();
  };
  const calls: Array<{ method: string; payload: any; id?: number }> = [];
  let nextMessage = 100;
  // Nothing leaves the process: every call to Telegram is caught here.
  bot.api.config.use(async (_prev, method, payload) => {
    const special = o.answer?.(method, payload, calls.filter((c) => c.method === method).length);
    const id = method === 'sendMessage' && !special ? nextMessage++ : undefined;
    calls.push({ method, payload, id });
    return (special ?? { ok: true, result: id ? { message_id: id } : true }) as never;
  });
  const buttons = () => (calls.filter((c) => c.payload.reply_markup).at(-1)?.payload.reply_markup.inline_keyboard ?? []).flat() as any[];
  return { bot, hear, idle, send, calls, store, engine, prices, buttons, sent: () => calls.filter((c) => c.method === 'sendMessage' || c.method === 'editMessageText') };
}

describe('telegram wiring', () => {
  it('answers in the language of the person’s Telegram, and a pressed button changes the message it was on', async () => {
    const { hear, calls, store, buttons, sent } = setup();
    await hear(text('/start'));
    expect(calls[0]).toMatchObject({ method: 'sendMessage', payload: { chat_id: 5, parse_mode: 'HTML', link_preview_options: { is_disabled: true } } });
    expect(calls[0].payload.text).toContain('No one sees you');
    expect(buttons()[0]).toEqual({ text: '🧪 Try it with pretend money', callback_data: 'practice:on', style: 'primary' });

    await hear(tap('practice:on', 100));
    expect(calls.map((c) => c.method)).toEqual(['sendMessage', 'answerCallbackQuery', 'editMessageText']);
    expect(calls.at(-1)!.payload.message_id).toBe(100);
    expect(store.user(5).practice!.cash).toBe(100);

    // A typed order comes as a new message; its approval turns that message into the result.
    await hear(text('buy 10 pepe'));
    const card = sent().at(-1)!;
    expect(card.method).toBe('sendMessage');
    expect(buttons().map((b) => b.text)).toEqual(['Approve', 'Cancel']);
    const order = store.order(buttons()[0].callback_data.slice(3))!;
    expect(order.messageId).toBe(card.id);
    await hear(tap(buttons()[0].callback_data, card.id));
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: card.id } });
    expect(calls.at(-1)!.payload.text).toContain('You bought');
  });

  it('speaks Korean to someone whose Telegram is Korean, and starts practice straight from a link', async () => {
    const { hear, calls, store } = setup();
    await hear(text('/start practice', { lang: 'ko' }));
    expect(calls[0].payload.text).toContain('가짜');
    expect(store.user(5)).toMatchObject({ lang: 'ko', practising: true });
  });

  /** How wide a label is drawn, counted in Latin letters: a Korean or Chinese sign and a coin's picture are two wide. */
  const width = (label: string) => [...label.replace(/\uFE0F/g, '')].reduce((n, sign) => n + (/[\u1100-\u9fff\uac00-\ud7a3]|\p{Extended_Pictographic}/u.test(sign) ? 2 : 1), 0);
  /** What fits on a button when so many stand side by side on a phone. Telegram cuts off the rest. */
  const ROOM = [0, 38, 18, 12, 8, 6];

  it.each(['en', 'ko'])('shows no screen that Telegram would refuse or cut off, and none without a way on: all of them, tapped through (%s)', async (lang) => {
    const { hear, calls, store, engine } = setup({ mode: 'live', miniAppUrl: 'https://example.test', limiter: new Limiter(100_000, 1) });
    store.update(5, (u) => (u.account = { payAddress: 'x', depositAddress: `0x${'a'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 }));
    engine.see(5, lang);
    await engine.onStart(5, 'practice');
    await engine.onText(5, 'buy 10 pepe').then(([card]) => engine.approvePractice(5, card.card));
    await engine.onText(5, 'alert BNB above 1000');
    const seen = new Set<string>();
    const open = ['menu', 'forget', 'sell:c:PEPE', 'sell:f:PEPE:50:p', 'buy:a:PEPE:10:p', 'alert:c:哈基米'];
    while (open.length) {
      const data = open.pop()!;
      if (seen.has(data)) continue;
      seen.add(data);
      const before = calls.length;
      await hear(tap(data));
      for (const { method, payload } of calls.slice(before)) {
        if (method !== 'editMessageText' && method !== 'sendMessage') continue;
        const rows = (payload.reply_markup?.inline_keyboard ?? []) as any[][];
        expect(rows.length, `${data} leads nowhere: ${payload.text}`).toBeGreaterThan(0);
        for (const row of rows) for (const b of row) expect(width(b.text), `${b.text} (${row.length} in a row)`).toBeLessThanOrEqual(ROOM[row.length]);
        // One colour at a time, and each has one meaning: green leads to an approval, red deletes.
        const coloured = rows.flat().filter((b) => b.style);
        expect(coloured.length, coloured.map((b) => b.text).join(', ')).toBeLessThanOrEqual(1);
        for (const b of coloured) {
          if (b.style === 'success') expect(b.callback_data ?? b.web_app.url).toMatch(/^ok:|[?](order|plan)=|[?]screen=deposit/);
          if (b.style === 'danger') expect(b.callback_data).toBe('forget:yes');
        }
        for (const b of rows.flat()) {
          expect(Buffer.byteLength(b.callback_data ?? ''), b.callback_data).toBeLessThanOrEqual(64);
          expect(b.text.length).toBeGreaterThan(0);
          // Follow every button except the ones that would go on for ever (orders and deletions).
          if (b.callback_data && !/^(ok|no|alert:p|alert:del|plan:s:[^:]+:[^:]+:[^:]|plan:del|buy:a|lang|practice|forget:yes)/.test(b.callback_data)) open.push(b.callback_data);
        }
      }
    }
    expect(seen.size).toBeGreaterThan(80);
    expect([...seen].some((d) => d.includes('哈基米'))).toBe(true);
  }, 20_000);

  it('greets with a picture where there is an address to fetch it from, and the picture goes when the message becomes another', async () => {
    const { hear, sent } = setup({ miniAppUrl: 'https://example.test/' });
    for (const lang of ['en', 'ko']) {
      await hear(tap(`lang:${lang}`));
      expect(sent().at(-1)!.payload.link_preview_options).toEqual({ url: `https://example.test/hello-${lang}.jpg`, prefer_large_media: true, show_above_text: true });
      expect(existsSync(new URL(`../miniapp/public/hello-${lang}.jpg`, import.meta.url)), lang).toBe(true);
    }
    await hear(tap('practice:on'));
    expect(sent().at(-1)!.payload.link_preview_options).toEqual({ is_disabled: true });
  });

  it('opens the phone for a real account and for approval when a mini app address is set', async () => {
    const { hear, store, buttons } = setup({ miniAppUrl: 'https://example.test/', mode: 'live' });
    await hear(text('/start'));
    expect(buttons()[1]).toEqual({ text: 'Open a real account', web_app: { url: 'https://example.test/?screen=create' } });
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: `0x${'b'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
    });
    await hear(text('buy 50 tesla'));
    expect(buttons()[0]).toMatchObject({ text: 'Approve on my phone', style: 'success' });
    expect(buttons()[0].web_app.url).toMatch(/^https:\/\/example\.test\/\?order=[A-Za-z0-9_-]+$/);
    // The deposit address can be copied with one tap.
    await hear(text('deposit'));
    expect(buttons()[0]).toEqual({ text: 'Copy the address', copy_text: { text: `0x${'b'.repeat(40)}` }, style: 'primary' });
  });

  it('stays silent in groups', async () => {
    const { hear, calls } = setup();
    await hear(text('/start', { chatType: 'group' }));
    await hear(text('balance', { chatType: 'group' }));
    expect(calls).toEqual([]);
  });

  it('slows down someone who sends a flood, and says so once', async () => {
    const { hear, sent } = setup({ limiter: new Limiter(3, 3_600_000) });
    for (let i = 0; i < 8; i++) await hear(text('/id'));
    const said = sent().map((c) => c.payload.text);
    expect(said).toHaveLength(4);
    expect(said[0]).toContain('<code>5</code>');
    expect(said[3]).toContain('a lot at once');
  });

  it('gives the totals to whoever runs the bot, and to nobody else', async () => {
    const mine = setup({ operator: new Operator(5, async () => undefined) });
    await mine.engine.onStart(5, 'practice');
    await mine.hear(text('/stats'));
    expect(mine.sent().at(-1)!.payload.text).toBe('0 accounts, 0 trades\n1 people tried practice, 0 practice trades');
    const other = setup({ operator: new Operator(6, async () => undefined) });
    await other.engine.onStart(5, 'practice');
    await other.hear(text('/stats'));
    expect(other.sent().at(-1)!.payload.text).toContain('did not understand');
  });

  it('writes a new message when the old one cannot be changed, and leaves an unchanged one alone', async () => {
    let why = 'Bad Request: message to edit not found';
    const { hear, calls } = setup({ answer: (m) => (m === 'editMessageText' ? { ok: false, error_code: 400, description: why } : undefined) });
    await hear(tap('menu'));
    expect(calls.map((c) => c.method)).toEqual(['answerCallbackQuery', 'editMessageText', 'sendMessage']);
    why = 'Bad Request: message is not modified';
    await hear(tap('menu'));
    expect(calls.slice(3).map((c) => c.method)).toEqual(['answerCallbackQuery', 'editMessageText']);
  });

  it('forgets someone who blocked the bot until they write again, and waits when Telegram asks for it', async () => {
    let answer: Answer | undefined = { ok: false, error_code: 403, description: 'Forbidden: bot was blocked by the user' };
    const { hear, send, store, calls } = setup({ answer: (m) => (m === 'sendMessage' ? answer : undefined) });
    await send(5, [{ text: 'a' }, { text: 'b' }]);
    expect(calls).toHaveLength(1);
    expect(store.user(5).blocked).toBe(true);
    answer = undefined;
    await hear(text('/start'));
    expect(store.user(5).blocked).toBeFalsy();

    const slow = setup({ answer: (m, _p, nth) => (m === 'sendMessage' && nth === 0 ? { ok: false, error_code: 429, description: 'Too Many Requests', parameters: { retry_after: 1 } } : undefined) });
    await slow.send(5, [{ text: 'a' }]);
    expect(slow.calls.map((c) => c.method)).toEqual(['sendMessage', 'sendMessage']);
  });

  it('lets nobody wait for somebody else’s slow answer, and keeps one person’s answers in order', async () => {
    const { bot, idle, engine, sent } = setup();
    const from = (id: number, said: string) => {
      const update = text(said);
      return { ...update, message: { ...update.message, from: { ...update.message.from, id }, chat: { ...update.message.chat, id } } };
    };
    let release = () => {};
    const slow = new Promise<void>((ok) => (release = ok));
    const answer = engine.onText.bind(engine);
    engine.onText = async (id, said) => {
      if (said === 'slow') await slow;
      return [{ text: `${id}: ${said}` }, ...(said === '?' ? await answer(id, said) : [])];
    };
    // The next update is taken although the first is not answered yet.
    for (const [id, said] of [[5, 'slow'], [5, 'after'], [6, 'quick']] as const) await bot.handleUpdate(from(id, said) as never);
    await new Promise((ok) => setTimeout(ok, 20));
    expect(sent().map((c) => c.payload.text)).toEqual(['6: quick']);
    release();
    await idle();
    expect(sent().map((c) => c.payload.text)).toEqual(['6: quick', '5: slow', '5: after']);
  });

  it('answers a photo or a voice message instead of staying silent', async () => {
    const { hear, sent, buttons } = setup();
    const { message, ...rest } = text('');
    const { text: _none, ...bare } = message;
    await hear({ ...rest, message: { ...bare, photo: [{ file_id: 'x', file_unique_id: 'y', width: 1, height: 1 }] } });
    expect(sent().at(-1)!.payload.text).toContain('I can only read text');
    expect(buttons()[0].callback_data).toBe('menu');
  });

  it('names the wallet button in the person’s language, once', async () => {
    const here: number[] = [];
    const { hear, calls, store } = setup({ miniAppUrl: 'https://example.test', onHere: (id) => void here.push(id) });
    const named = () => calls.filter((c) => c.method === 'setChatMenuButton');
    await hear(text('/start', { lang: 'ko' }));
    await hear(text('/start', { lang: 'ko' }));
    expect(named()).toHaveLength(1);
    expect(named()[0].payload).toMatchObject({ chat_id: 5, menu_button: { type: 'web_app', text: '지갑', web_app: { url: 'https://example.test/' } } });
    await hear(tap('lang:en'));
    expect(named().at(-1)!.payload.menu_button.text).toBe('Wallet');
    expect(store.user(5).buttonLang).toBe('en');
    expect(here).toEqual([5, 5, 5]);
    const english = setup({ miniAppUrl: 'https://example.test' });
    await english.hear(text('/start'));
    expect(english.calls.some((c) => c.method === 'setChatMenuButton')).toBe(false);
  });

  it('sets the bot’s own page in both languages, one call after another', async () => {
    const { bot, calls } = setup();
    let running = 0;
    bot.api.config.use(async (prev, method, payload, signal) => {
      expect(++running).toBe(1);
      const r = await prev(method, payload, signal);
      running--;
      return r;
    });
    await setProfile(bot, 'https://example.test');
    expect(calls.map((c) => `${c.method}${c.payload.language_code ? `:${c.payload.language_code}` : ''}`)).toEqual([
      'setMyCommands', 'setMyShortDescription', 'setMyDescription',
      'setMyCommands:ko', 'setMyShortDescription:ko', 'setMyDescription:ko',
      'setChatMenuButton',
    ]);
    expect(calls[0].payload.commands.map((c: any) => c.command)).toContain('stranger');
    expect(calls.at(-1)!.payload.menu_button).toMatchObject({ type: 'web_app', web_app: { url: 'https://example.test/' } });
  });

  it('gives itself a picture only while it has none', async () => {
    const kept = (total_count: number) => setup({ answer: (m) => (m === 'getMe' ? { ok: true, result: { id: 99 } } : m === 'getUserProfilePhotos' ? { ok: true, result: { total_count, photos: [] } } : undefined) });
    const picture = new URL('../miniapp/public/logo.jpg', import.meta.url).pathname;
    expect(existsSync(picture)).toBe(true);
    const fresh = kept(0);
    await setProfile(fresh.bot, undefined, picture);
    expect(fresh.calls.at(-1)).toMatchObject({ method: 'setMyProfilePhoto', payload: { photo: { type: 'static' } } });
    const chosen = kept(1);
    await setProfile(chosen.bot, undefined, picture);
    expect(chosen.calls.some((c) => c.method === 'setMyProfilePhoto')).toBe(false);
  });

  it('takes a typed secret out of the chat before it says anything, and says so if that fails', async () => {
    const words = seedToWords(newSeed());
    const { hear, calls } = setup();
    await hear(text('/start'));
    calls.length = 0;
    const update = text(words);
    await hear(update);
    expect(calls.map((c) => c.method)).toEqual(['sendChatAction', 'deleteMessage', 'sendMessage']);
    expect(calls[1].payload).toEqual({ chat_id: 5, message_id: update.message.message_id });
    expect(calls[2].payload.text).toContain('I deleted your message');

    const old = setup({ answer: (method) => (method === 'deleteMessage' ? { ok: false, error_code: 400, description: 'Bad Request: message can\'t be deleted' } : undefined) });
    await old.hear(text(words));
    expect(old.sent().at(-1)!.payload.text).toContain('Please delete your message now');
    expect(JSON.stringify(old.calls)).not.toContain(words.split(' ').slice(0, 3).join(' '));
  });

  it('answers every command it lists', async () => {
    const { bot, hear, calls, engine, sent } = setup();
    await engine.onStart(5, 'practice');
    await setProfile(bot);
    const listed = calls[0].payload.commands.map((c: any) => c.command) as string[];
    for (const name of listed) {
      await hear(text(`/${name}`));
      expect(sent().at(-1)!.payload.text, name).not.toContain('did not understand');
    }
  });
});

describe('what the bot sends on its own', () => {
  it('turns the order’s own message into “on its way” and then into the result', async () => {
    const { hear, send, engine, store, calls, buttons } = setup({ miniAppUrl: 'https://example.test', mode: 'live' });
    engine.see(5, 'en');
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: `0x${'b'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
    });
    await hear(text('buy 10 pepe'));
    const id = new URL(buttons()[0].web_app.url).searchParams.get('order')!;
    const card = store.order(id)!.messageId;
    await send(5, engine.onOrder(5, id, { state: 'going' }));
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: card } });
    expect(calls.at(-1)!.payload.text).toContain('on its way');
    // The result is news, so it comes as a message of its own and makes the phone ring.
    await send(5, engine.onOrder(5, id, { state: 'done', got: { symbol: 'PEPE', amount: 10 / PRACTICE_PRICES.PEPE } }));
    expect(calls.at(-1)!.method).toBe('sendMessage');
    expect(calls.at(-1)!.payload.text).toContain('You bought');
  });
});
