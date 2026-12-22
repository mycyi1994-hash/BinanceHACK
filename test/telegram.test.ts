import { describe, expect, it } from 'vitest';
import { Engine } from '../src/bot/engine.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createBot } from '../src/bot/telegram.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { PracticePrices } from '../src/core/prices.js';

const BOT = { id: 99, is_bot: true as const, first_name: 'bot', username: 'test_bot', can_join_groups: true, can_read_all_group_messages: false, supports_inline_queries: false, can_connect_to_business: false, has_main_web_app: false, has_topics_enabled: false, allows_users_to_create_topics: false };
const me = { id: 5, is_bot: false, first_name: 'U' };
let updateId = 1;
const text = (t: string, chatType: 'private' | 'group' = 'private') => ({
  update_id: updateId++,
  message: {
    message_id: updateId, date: 0, text: t, from: me,
    chat: chatType === 'private' ? { id: 5, type: 'private' as const, first_name: 'U' } : { id: -100, type: 'group' as const, title: 'G' },
    ...(t.startsWith('/') ? { entities: [{ type: 'bot_command' as const, offset: 0, length: t.length }] } : {}),
  },
});
const tap = (data: string) => ({
  update_id: updateId++,
  callback_query: { id: String(updateId), from: me, chat_instance: 'x', data, message: { message_id: 1, date: 0, chat: { id: 5, type: 'private' as const, first_name: 'U' } } },
});

function setup(miniAppUrl?: string, mode: 'practice' | 'live' = 'practice') {
  const store = new Store();
  const engine = new Engine({ store, sealer: new Sealer(), chain: chainOf(SNAPSHOT), prices: new PracticePrices(), mode, miniAppUrl });
  const { bot } = createBot('1:TEST', engine, BOT as never);
  const calls: Array<{ method: string; payload: any }> = [];
  // Nothing leaves the process: every call to Telegram is caught here.
  bot.api.config.use(async (_prev, method, payload) => {
    calls.push({ method, payload });
    return { ok: true, result: true } as never;
  });
  return { bot, calls, store };
}

describe('telegram wiring', () => {
  it('answers /start with a button, and a button press with the next message', async () => {
    const { bot, calls, store } = setup();
    await bot.handleUpdate(text('/start') as never);
    expect(calls[0].method).toBe('sendMessage');
    expect(calls[0].payload.chat_id).toBe(5);
    const button = calls[0].payload.reply_markup.inline_keyboard[0][0];
    expect(button).toEqual({ text: '계좌 만들기', callback_data: 'acct:practice' });

    await bot.handleUpdate(tap(button.callback_data) as never);
    expect(calls.map((c) => c.method)).toEqual(['sendMessage', 'answerCallbackQuery', 'sendMessage']);
    expect(store.user(5).account).toBeDefined();

    await bot.handleUpdate(tap('dep:practice') as never);
    await bot.handleUpdate(text('페페 30달러어치 사') as never);
    const offer = calls.at(-1)!.payload;
    expect(offer.text).toContain('주문 확인');
    expect(offer.reply_markup.inline_keyboard[0].map((b: any) => b.text)).toEqual(['승인', '취소']);
    // Every button fits Telegram's 64-byte limit for callback data.
    for (const c of calls) for (const row of c.payload.reply_markup?.inline_keyboard ?? []) for (const b of row) expect(Buffer.byteLength(b.callback_data ?? '')).toBeLessThanOrEqual(64);
  });

  it('opens the phone screen for account creation and approval when a mini app address is set', async () => {
    const { bot, calls, store } = setup('https://example.test/', 'live');
    await bot.handleUpdate(text('/start') as never);
    expect(calls[0].payload.reply_markup.inline_keyboard[0][0]).toEqual({ text: '계좌 만들기', web_app: { url: 'https://example.test/?screen=create' } });
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: '0x0', sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
    });
    await bot.handleUpdate(text('테슬라 50달러어치 사') as never);
    expect(calls.at(-1)!.payload.reply_markup.inline_keyboard[0][0].web_app.url).toMatch(/^https:\/\/example\.test\/\?order=[A-Za-z0-9_-]+$/);
  });

  it('stays silent in groups', async () => {
    const { bot, calls } = setup();
    await bot.handleUpdate(text('/start', 'group') as never);
    await bot.handleUpdate(text('잔고', 'group') as never);
    expect(calls).toEqual([]);
  });
});
