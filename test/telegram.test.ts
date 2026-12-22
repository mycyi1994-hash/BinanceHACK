import { describe, expect, it } from 'vitest';
import { Engine } from '../src/bot/engine.js';
import { Limiter } from '../src/bot/limiter.js';
import { Operator } from '../src/bot/operator.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createBot, setProfile } from '../src/bot/telegram.js';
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

function setup(o: { miniAppUrl?: string; mode?: 'practice' | 'live'; limiter?: Limiter; operator?: Operator; answer?: (method: string, payload: any, nth: number) => Answer | undefined } = {}) {
  const store = new Store();
  const prices = new PracticePrices();
  const engine = new Engine({ store, sealer: new Sealer(), chain: chainOf(SNAPSHOT), prices, mode: o.mode ?? 'practice', miniAppUrl: o.miniAppUrl });
  const { bot, send } = createBot('1:TEST', engine, store, { botInfo: BOT as never, limiter: o.limiter, operator: o.operator });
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
  return { bot, send, calls, store, engine, prices, buttons, sent: () => calls.filter((c) => c.method === 'sendMessage' || c.method === 'editMessageText') };
}

describe('telegram wiring', () => {
  it('answers in the language of the person’s Telegram, and a pressed button changes the message it was on', async () => {
    const { bot, calls, store, buttons, sent } = setup();
    await bot.handleUpdate(text('/start') as never);
    expect(calls[0]).toMatchObject({ method: 'sendMessage', payload: { chat_id: 5, parse_mode: 'HTML', link_preview_options: { is_disabled: true } } });
    expect(calls[0].payload.text).toContain('No one sees you');
    expect(buttons()[0]).toEqual({ text: '🧪 Try it with pretend money', callback_data: 'practice:on', style: 'primary' });

    await bot.handleUpdate(tap('practice:on', 100) as never);
    expect(calls.map((c) => c.method)).toEqual(['sendMessage', 'answerCallbackQuery', 'editMessageText']);
    expect(calls.at(-1)!.payload.message_id).toBe(100);
    expect(store.user(5).practice!.cash).toBe(100);

    // A typed order comes as a new message; its approval turns that message into the result.
    await bot.handleUpdate(text('buy 10 pepe') as never);
    const card = sent().at(-1)!;
    expect(card.method).toBe('sendMessage');
    expect(buttons().map((b) => b.text)).toEqual(['Approve', 'Cancel']);
    const order = store.order(buttons()[0].callback_data.slice(3))!;
    expect(order.messageId).toBe(card.id);
    await bot.handleUpdate(tap(buttons()[0].callback_data, card.id) as never);
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: card.id } });
    expect(calls.at(-1)!.payload.text).toContain('You bought');
  });

  it('speaks Korean to someone whose Telegram is Korean, and starts practice straight from a link', async () => {
    const { bot, calls, store } = setup();
    await bot.handleUpdate(text('/start practice', { lang: 'ko' }) as never);
    expect(calls[0].payload.text).toContain('가짜');
    expect(store.user(5)).toMatchObject({ lang: 'ko', practising: true });
  });

  it('keeps every button within Telegram’s 64 bytes, through every screen a person can tap to', async () => {
    const { bot, calls, store, engine } = setup({ mode: 'live', miniAppUrl: 'https://example.test', limiter: new Limiter(100_000, 1) });
    store.update(5, (u) => (u.account = { payAddress: 'x', depositAddress: `0x${'a'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 }));
    engine.see(5, 'ko');
    await engine.onStart(5, 'practice');
    const seen = new Set<string>();
    const open = ['menu'];
    while (open.length) {
      const data = open.pop()!;
      if (seen.has(data)) continue;
      seen.add(data);
      const before = calls.length;
      await bot.handleUpdate(tap(data) as never);
      for (const c of calls.slice(before)) {
        for (const b of (c.payload.reply_markup?.inline_keyboard ?? []).flat()) {
          expect(Buffer.byteLength(b.callback_data ?? ''), b.callback_data).toBeLessThanOrEqual(64);
          expect(b.text.length).toBeGreaterThan(0);
          // Follow every button except the ones that would go on for ever (orders and deletions).
          if (b.callback_data && !/^(ok|no|alert:p|alert:del|plan:e|plan:del|buy:a|lang|practice)/.test(b.callback_data)) open.push(b.callback_data);
        }
      }
    }
    expect(seen.size).toBeGreaterThan(80);
    expect([...seen].some((d) => d.includes('哈基米'))).toBe(true);
  }, 20_000);

  it('opens the phone for a real account and for approval when a mini app address is set', async () => {
    const { bot, store, buttons } = setup({ miniAppUrl: 'https://example.test/', mode: 'live' });
    await bot.handleUpdate(text('/start') as never);
    expect(buttons()[1]).toEqual({ text: 'Open a real account', web_app: { url: 'https://example.test/?screen=create' } });
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: `0x${'b'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
    });
    await bot.handleUpdate(text('buy 50 tesla') as never);
    expect(buttons()[0]).toMatchObject({ text: 'Approve on my phone', style: 'success' });
    expect(buttons()[0].web_app.url).toMatch(/^https:\/\/example\.test\/\?order=[A-Za-z0-9_-]+$/);
    // The deposit address can be copied with one tap.
    await bot.handleUpdate(text('deposit') as never);
    expect(buttons()[0]).toEqual({ text: '📋 Copy the address', copy_text: { text: `0x${'b'.repeat(40)}` } });
  });

  it('stays silent in groups', async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(text('/start', { chatType: 'group' }) as never);
    await bot.handleUpdate(text('balance', { chatType: 'group' }) as never);
    expect(calls).toEqual([]);
  });

  it('slows down someone who sends a flood, and says so once', async () => {
    const { bot, sent } = setup({ limiter: new Limiter(3, 3_600_000) });
    for (let i = 0; i < 8; i++) await bot.handleUpdate(text('/id') as never);
    const said = sent().map((c) => c.payload.text);
    expect(said).toHaveLength(4);
    expect(said[0]).toContain('<code>5</code>');
    expect(said[3]).toContain('a lot at once');
  });

  it('gives the totals to whoever runs the bot, and to nobody else', async () => {
    const mine = setup({ operator: new Operator(5, async () => undefined) });
    await mine.engine.onStart(5, 'practice');
    await mine.bot.handleUpdate(text('/stats') as never);
    expect(mine.sent().at(-1)!.payload.text).toBe('0 accounts, 0 trades\n1 people tried practice, 0 practice trades');
    const other = setup({ operator: new Operator(6, async () => undefined) });
    await other.engine.onStart(5, 'practice');
    await other.bot.handleUpdate(text('/stats') as never);
    expect(other.sent().at(-1)!.payload.text).toContain('did not understand');
  });

  it('writes a new message when the old one cannot be changed, and leaves an unchanged one alone', async () => {
    let why = 'Bad Request: message to edit not found';
    const { bot, calls } = setup({ answer: (m) => (m === 'editMessageText' ? { ok: false, error_code: 400, description: why } : undefined) });
    await bot.handleUpdate(tap('menu') as never);
    expect(calls.map((c) => c.method)).toEqual(['answerCallbackQuery', 'editMessageText', 'sendMessage']);
    why = 'Bad Request: message is not modified';
    await bot.handleUpdate(tap('menu') as never);
    expect(calls.slice(3).map((c) => c.method)).toEqual(['answerCallbackQuery', 'editMessageText']);
  });

  it('forgets someone who blocked the bot until they write again, and waits when Telegram asks for it', async () => {
    let answer: Answer | undefined = { ok: false, error_code: 403, description: 'Forbidden: bot was blocked by the user' };
    const { bot, send, store, calls } = setup({ answer: (m) => (m === 'sendMessage' ? answer : undefined) });
    await send(5, [{ text: 'a' }, { text: 'b' }]);
    expect(calls).toHaveLength(1);
    expect(store.user(5).blocked).toBe(true);
    answer = undefined;
    await bot.handleUpdate(text('/start') as never);
    expect(store.user(5).blocked).toBeFalsy();

    const slow = setup({ answer: (m, _p, nth) => (m === 'sendMessage' && nth === 0 ? { ok: false, error_code: 429, description: 'Too Many Requests', parameters: { retry_after: 1 } } : undefined) });
    await slow.send(5, [{ text: 'a' }]);
    expect(slow.calls.map((c) => c.method)).toEqual(['sendMessage', 'sendMessage']);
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

  it('answers every command it lists', async () => {
    const { bot, calls, engine, sent } = setup();
    await engine.onStart(5, 'practice');
    await setProfile(bot);
    const listed = calls[0].payload.commands.map((c: any) => c.command) as string[];
    for (const name of listed) {
      await bot.handleUpdate(text(`/${name}`) as never);
      expect(sent().at(-1)!.payload.text, name).not.toContain('did not understand');
    }
  });
});

describe('what the bot sends on its own', () => {
  it('turns the order’s own message into “on its way” and then into the result', async () => {
    const { bot, send, engine, store, calls, buttons } = setup({ miniAppUrl: 'https://example.test', mode: 'live' });
    engine.see(5, 'en');
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: `0x${'b'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
    });
    await bot.handleUpdate(text('buy 10 pepe') as never);
    const id = new URL(buttons()[0].web_app.url).searchParams.get('order')!;
    const card = store.order(id)!.messageId;
    await send(5, engine.onOrderSent(5, id));
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: card } });
    expect(calls.at(-1)!.payload.text).toContain('on its way');
    // The result is news, so it comes as a message of its own and makes the phone ring.
    await send(5, engine.onOrderResult(5, id, { ok: true, received: 10 / PRACTICE_PRICES.PEPE }));
    expect(calls.at(-1)!.method).toBe('sendMessage');
    expect(calls.at(-1)!.payload.text).toContain('You bought');
  });
});
