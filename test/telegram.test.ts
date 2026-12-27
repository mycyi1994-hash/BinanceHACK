import type { Message } from 'grammy/types';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Engine, type Reply } from '../src/bot/engine.js';
import { Limiter } from '../src/bot/limiter.js';
import { Operator } from '../src/bot/operator.js';
import { setProfile } from '../src/bot/profile.js';
import { Sealer, Store } from '../src/bot/store.js';
import { createBot } from '../src/bot/telegram.js';
import { WORDS } from '../src/bot/texts.js';
import { newSeed } from '../src/core/account.js';
import { seedToWords } from '../src/core/backup.js';
import { SNAPSHOT, chainOf } from '../src/core/config.js';
import { MadeUpPrices } from '../src/core/prices.js';
import { phoneOf } from './played-phone.js';
import { refusedBy } from './telegram-rules.js';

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
/** A message without text of its own: a photo, or a note by Telegram. */
const of = (what: object) => ({ update_id: updateId++, message: { message_id: 5000 + updateId, date: 0, from: person(), chat: { id: 5, type: 'private' as const, first_name: 'U' }, ...what } });
const edited = (message_id: number, t: string) => ({ update_id: updateId++, edited_message: { message_id, date: 0, edit_date: 1, text: t, from: person(), chat: { id: 5, type: 'private' as const, first_name: 'U' } } });
const tap = (data: string, messageId = 1) => ({
  update_id: updateId++,
  callback_query: { id: String(updateId), from: person(), chat_instance: 'x', data, message: { message_id: messageId, date: 0, chat: { id: 5, type: 'private' as const, first_name: 'U' } } },
});

/** What Telegram's editor makes of it. */
const inBlocks = (...blocks: object[]) => ({ blocks });

/** Every kind of message that Telegram knows. What it adds one day does not pass the types until it stands in one of these lists. */
const READ = ['text', 'entities', 'rich_message'] as const;
const ANSWERED = ['animation', 'audio', 'document', 'live_photo', 'paid_media', 'photo', 'sticker', 'story', 'video', 'video_note', 'voice', 'widget', 'contact', 'dice', 'game', 'poll', 'venue', 'location', 'checklist'] as const;
/** Telegram's own notes, and what belongs in groups, channels, shops and gifts. */
const LEFT_ALONE = [
  'boost_added', 'channel_chat_created', 'chat_background_set', 'chat_owner_changed', 'chat_owner_left', 'chat_shared', 'checklist_tasks_added', 'checklist_tasks_done', 'community_chat_added', 'community_chat_joined',
  'community_chat_removed', 'connected_website', 'delete_chat_photo', 'direct_message_price_changed', 'forum_topic_closed', 'forum_topic_created', 'forum_topic_edited', 'forum_topic_reopened', 'general_forum_topic_hidden',
  'general_forum_topic_unhidden', 'gift', 'gift_upgrade_sent', 'giveaway', 'giveaway_completed', 'giveaway_created', 'giveaway_winners', 'group_chat_created', 'invoice', 'left_chat_member', 'managed_bot_created',
  'message_auto_delete_timer_changed', 'migrate_from_chat_id', 'migrate_to_chat_id', 'new_chat_members', 'new_chat_photo', 'new_chat_title', 'paid_message_price_changed', 'paid_messages_waived', 'passport_data', 'pinned_message',
  'poll_option_added', 'poll_option_deleted', 'proximity_alert_triggered', 'refunded_payment', 'successful_payment', 'suggested_post_approval_failed', 'suggested_post_approved', 'suggested_post_declined', 'suggested_post_info',
  'suggested_post_paid', 'suggested_post_refunded', 'supergroup_chat_created', 'ton_wallet_transfer', 'unique_gift', 'users_shared', 'video_chat_ended', 'video_chat_participants_invited', 'video_chat_scheduled', 'video_chat_started',
  'web_app_data', 'write_access_allowed',
] as const;
type Known = (typeof READ)[number] | (typeof ANSWERED)[number] | (typeof LEFT_ALONE)[number];
type Forgotten = Exclude<keyof Message, keyof Message.MediaMessage | Known>;
export const nothingForgotten: [Forgotten] extends [never] ? true : Forgotten = true;

/** What is set of the bot's page in Telegram, with the language where it is for one only. */
const nameOf = ({ method, payload }: { method: string; payload: any }) => `${method}${payload.language_code ? `:${payload.language_code}` : ''}`;
const PROFILE = ['setMyCommands', 'setMyShortDescription', 'setMyDescription', 'setMyCommands:ko', 'setMyShortDescription:ko', 'setMyDescription:ko', 'setChatMenuButton'];

type Answer = { ok: true; result: unknown } | { ok: false; error_code: number; description: string; parameters?: { retry_after?: number } };

/** What Telegram would say to a message that breaks its rules. */
const refusal = (method: string, { text, parse_mode, reply_markup }: any): Answer | undefined => {
  if (!/^(sendMessage|editMessageText)$/.test(method) || parse_mode !== 'HTML') return undefined;
  const buttons = reply_markup?.inline_keyboard?.map((row: any[]) => row.map((b) => ({ text: b.text, data: b.callback_data, webApp: b.web_app?.url, url: b.url })));
  const why = refusedBy({ text, buttons });
  return why ? { ok: false, error_code: 400, description: `Bad Request: ${why}` } : undefined;
};

function setup(o: { store?: Store; appUrl?: string; miniApp?: boolean; mode?: 'practice' | 'live'; limiter?: Limiter; operator?: Operator; onHere?: (userId: number) => void; apartMs?: number; answer?: (method: string, payload: any, nth: number) => Answer | undefined } = {}) {
  const store = o.store ?? new Store();
  const prices = new MadeUpPrices();
  const engine = new Engine({ store, sealer: new Sealer(), chain: chainOf(SNAPSHOT), prices, mode: o.mode ?? 'practice', appUrl: o.appUrl });
  const { bot, send, announce, idle, moved } = createBot('1:TEST', engine, store, { botInfo: BOT as never, limiter: o.limiter, operator: o.operator, appUrl: o.appUrl?.replace(/\/$/, ''), miniApp: o.miniApp ?? true, onHere: o.onHere, apartMs: o.apartMs ?? 0 });
  /** Something arrives from Telegram, and everything it leads to is done. */
  const hear = async (update: unknown) => {
    await bot.handleUpdate(update as never);
    await idle();
  };
  const calls: Array<{ method: string; payload: any; id?: number; at: number }> = [];
  let nextMessage = 100;
  // Nothing leaves the process: every call to Telegram is caught here.
  bot.api.config.use(async (_prev, method, payload) => {
    const nth = calls.filter((c) => c.method === method).length;
    const call: (typeof calls)[number] = { method, payload, at: performance.now() };
    calls.push(call);
    const special = o.answer?.(method, payload, nth) ?? refusal(method, payload);
    if (method === 'sendMessage' && !special) call.id = nextMessage++;
    return (special ?? { ok: true, result: call.id ? { message_id: call.id } : true }) as never;
  });
  const buttons = () => (calls.filter((c) => c.payload.reply_markup).at(-1)?.payload.reply_markup.inline_keyboard ?? []).flat() as any[];
  return { bot, hear, idle, moved, send, announce, calls, store, engine, prices, buttons, sent: () => calls.filter((c) => c.method === 'sendMessage' || c.method === 'editMessageText') };
}

describe('a Telegram that does not answer', () => {
  it('is waited for twenty seconds, and as long again as it was asked to hold the line. After that a minute, because it may only be slow', async () => {
    // Takes every question and says nothing, unless it is told to.
    let says = false;
    const silent = createServer((_, res) => void (says && res.end('{"ok":true,"result":true}'))).listen(0, '127.0.0.1');
    await once(silent, 'listening');
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'Date'] });
    try {
      const { engine, store } = setup();
      const { bot } = createBot('1:TEST', engine, store, { botInfo: BOT as never, apiRoot: `http://127.0.0.1:${(silent.address() as AddressInfo).port}` });
      const ended: Record<string, number> = {};
      const began = Date.now();
      const ask = (question: Promise<unknown>) => void question.catch((e) => (ended[e.message] = Math.round((Date.now() - began) / 1000)));
      ask(bot.api.sendMessage(5, 'x'));
      ask(bot.api.getUpdates({ timeout: 30 }));
      await vi.advanceTimersByTimeAsync(120_000);
      expect(ended).toEqual({ 'No answer within 20 seconds': 20, 'No answer within 50 seconds': 50 });
      ask(bot.api.sendMessage(5, 'x'));
      await vi.advanceTimersByTimeAsync(120_000);
      expect(ended['No answer within 60 seconds']).toBe(180);
      // Once it has answered in time again, twenty seconds are enough again.
      says = true;
      await bot.api.deleteWebhook();
      says = false;
      ask(bot.api.sendMessage(5, 'x'));
      await vi.advanceTimersByTimeAsync(30_000);
      expect(ended['No answer within 20 seconds']).toBe(260);
    } finally {
      vi.useRealTimers();
      silent.closeAllConnections();
      silent.close();
    }
  });
});

describe('a Telegram that does not take a message at once', () => {
  afterEach(() => void vi.useRealTimers());
  const DOWN: Answer = { ok: false, error_code: 502, description: 'Bad Gateway' };
  const flood = (retry_after: number): Answer => ({ ok: false, error_code: 429, description: `Too Many Requests: retry after ${retry_after}`, parameters: { retry_after } });
  const NOT_FOUND: Answer = { ok: false, error_code: 400, description: 'Bad Request: chat not found' };
  /** What was asked for, and how many seconds after the first of it. */
  const when = (calls: Array<{ method: string; at: number }>, method = /^(send|edit)Message/) => {
    const mine = calls.filter((c) => method.test(c.method));
    return mine.map((c) => `${c.method} ${Math.round((c.at - mine[0].at) / 1000)}`);
  };

  it('is asked again after one second, three and nine, and a message that can be changed is not written a second time', async () => {
    vi.useFakeTimers();
    for (const method of ['sendMessage', 'editMessageText'] as const) {
      const lost = [() => { throw new Error('the line broke'); }, () => DOWN, () => { throw new Error('No answer within 20 seconds'); }];
      const { hear, calls } = setup({ answer: (m, _p, nth) => (m === method ? lost[nth]?.() : undefined) });
      const done = hear(method === 'sendMessage' ? text('menu') : tap('menu', 77));
      await vi.advanceTimersByTimeAsync(20_000);
      await done;
      expect(when(calls), method).toEqual([`${method} 0`, `${method} 1`, `${method} 4`, `${method} 13`]);
      if (method === 'editMessageText') expect(calls.at(-1)!.payload.message_id).toBe(77);
    }
  });

  it('is given up after a minute when the line breaks in the middle, and whoever runs the bot hears of it', async () => {
    vi.useFakeTimers();
    const reports: string[] = [];
    const { hear, calls } = setup({ operator: new Operator(1, async (_, said) => void reports.push(said)), answer: (m) => { if (m === 'sendMessage') throw new Error('No answer within 20 seconds'); return undefined; } });
    const done = hear(text('menu'));
    await vi.advanceTimersByTimeAsync(120_000);
    await done;
    // Each time the message may have come to stand there.
    expect(when(calls)).toEqual([0, 1, 4, 13, 40].map((s) => `sendMessage ${s}`));
    expect(reports).toEqual([expect.stringContaining('A message could not be answered')]);
  });

  it('is asked every half minute for a quarter of an hour while nobody is there, and what was asked right before gets its answer', async () => {
    vi.useFakeTimers();
    const gone = [
      DOWN,
      // For some minutes it does not know its own bot. It happens, and the token is good all the same.
      { ok: false, error_code: 401, description: 'Unauthorized' },
      Object.assign(new Error("Network request for 'sendMessage' failed!"), { error: { code: 'ECONNREFUSED' } }),
    ] as const;
    for (const no of gone) for (const minutes of [3, 20]) {
      const [began, reports] = [performance.now(), [] as string[]];
      const { hear, calls, sent } = setup({
        operator: new Operator(1, async (_, said) => void reports.push(said)),
        answer: (m) => { if (m !== 'sendMessage' || performance.now() - began >= minutes * 60_000) return undefined; if (no instanceof Error) throw no; return no; },
      });
      const done = hear(text('menu'));
      await vi.advanceTimersByTimeAsync(25 * 60_000);
      await done;
      const tried = when(calls).map((x) => Number(x.split(' ')[1]));
      expect(tried.slice(0, 7)).toEqual([0, 1, 4, 13, 40, 70, 100]);
      expect(sent().at(-1)!.id !== undefined, `${minutes} minutes`).toBe(minutes === 3);
      expect(tried.at(-1)! <= (minutes === 3 ? 210 : 900) && tried.at(-1)! >= (minutes === 3 ? 180 : 870), String(tried.at(-1))).toBe(true);
      expect(reports.length).toBe(minutes === 3 ? 0 : 1);
    }
  });

  it('is asked again after as long as it says itself. What the bot says by itself does not wait longer than a minute here', async () => {
    vi.useFakeTimers();
    const wait = async (seconds: number, by: 'send' | 'announce') => {
      const bot = setup({ answer: (m, _p, nth) => (m === 'sendMessage' && nth === 0 ? flood(seconds) : undefined) });
      const said = (by === 'send' ? bot.send(5, [{ text: 'a' }]) : bot.announce(5, { text: 'a' }, true, () => true)).then((r) => r ?? 'done', () => 'given up');
      await vi.advanceTimersByTimeAsync(100_000);
      return [await said, ...when(bot.calls)];
    };
    expect(await wait(5, 'send')).toEqual(['done', 'sendMessage 0', 'sendMessage 5']);
    expect(await wait(5, 'announce')).toEqual([true, 'sendMessage 0', 'sendMessage 5']);
    expect(await wait(90, 'send')).toEqual(['done', 'sendMessage 0', 'sendMessage 90']);
    expect(await wait(90, 'announce')).toEqual(['given up', 'sendMessage 0']);
    // "After 0 seconds" is not taken at its word, or the bot would ask all the time.
    expect(await wait(0, 'send')).toEqual(['done', 'sendMessage 0', 'sendMessage 1']);
  });

  it('is given up after a quarter of an hour when it asks to wait again and again, and after a minute when it does not say for how long', async () => {
    vi.useFakeTimers();
    for (const [no, asked] of [[flood(35), Array.from({ length: 26 }, (_, i) => i * 35)], [{ ok: false, error_code: 429, description: 'Too Many Requests' } as Answer, [0, 1, 4, 13, 40]]] as const) {
      const { send, calls } = setup({ answer: (m) => (m === 'sendMessage' ? no : undefined) });
      const said = send(5, [{ text: 'a' }]).catch(() => 'given up');
      await vi.advanceTimersByTimeAsync(1000_000);
      expect(await said).toBe('given up');
      expect(when(calls)).toEqual(asked.map((s) => `sendMessage ${s}`));
    }
  });

  it('is not pressed when the bot speaks by itself: what it did not take comes again later, see post.ts', async () => {
    const { announce, calls } = setup({ answer: (m) => (m === 'sendMessage' ? DOWN : undefined) });
    await expect(announce(5, { text: 'a' }, true, () => true)).rejects.toThrow('502');
    expect(when(calls)).toEqual(['sendMessage 0']);
  });

  it('is told apart from one that will never take it: that is reported, and holds nothing up', async () => {
    const reports: string[] = [];
    const { send, announce, sent } = setup({
      operator: new Operator(1, async (_, said) => void reports.push(said)),
      answer: (m, p) => (m === 'sendMessage' && p.text === '<x>' ? { ok: false, error_code: 400, description: 'Bad Request: can\'t parse entities: Unsupported start tag "x" at byte offset 0' } : undefined),
    });
    await send(5, [{ text: '<x>' }, { text: 'b' }]);
    // Said again it would be refused again.
    expect(await announce(5, { text: '<x>' }, true, () => true)).toBe(true);
    expect(sent().map((c) => c.payload.text)).toEqual(['<x>', 'b', '<x>']);
    expect(reports).toEqual([expect.stringMatching(/Telegram refuses a message\n.*can't parse entities/)]);
  });

  it('is told apart from a person who cannot be reached: who has blocked the bot, or never pressed Start', async () => {
    for (const no of [NOT_FOUND, { ok: false, error_code: 403, description: 'Forbidden: bot was blocked by the user' } as const]) {
      for (const method of ['sendMessage', 'editMessageText']) {
        const { announce, send, store, calls } = setup({ answer: (m) => (m === 'sendMessage' || (m === method && no.error_code === 403) ? no : undefined) });
        store.meet(5);
        store.putOrder({ id: 'order-1', userId: 5, messageId: 77 } as never);
        const reply = { text: 'a', ...(method === 'editMessageText' && { replaces: 'order-1' }) };
        if (method === 'editMessageText' && no === NOT_FOUND) store.updateOrder('order-1', (x) => (x.messageId = undefined));
        expect(await announce(5, reply, true, () => true)).toBe(false);
        expect(store.user(5).blocked).toBe(true);
        expect(calls).toHaveLength(1);
        store.update(5, (u) => (u.blocked = undefined));
        await send(5, [reply, reply]);
        expect(store.user(5).blocked).toBe(true);
        expect(calls).toHaveLength(2);
      }
    }
  });

  it('does not make a pressed button wait: while news does not get through, and while a thousand people are told of a price', async () => {
    vi.useFakeTimers();
    let stuck = true;
    const { announce, hear, calls, store } = setup({ apartMs: 40, answer: (m, p) => (stuck && m === 'sendMessage' && p.text === 'news' ? flood(50) : undefined) });
    store.meet(5);
    const news = announce(5, { text: 'news' }, true, () => true);
    await vi.advanceTimersByTimeAsync(1000);
    const [first] = calls;
    const pressed = hear(tap('menu', 77));
    await vi.advanceTimersByTimeAsync(100);
    await pressed;
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: 77 } });
    stuck = false;
    await vi.advanceTimersByTimeAsync(50_000);
    expect(await news).toBe(true);

    calls.length = 0;
    const alerts = Array.from({ length: 1000 }, (_, i) => announce(1000 + i, { text: 'alert' }, false, () => true));
    await vi.advanceTimersByTimeAsync(500);
    const at = performance.now();
    const again = hear(tap('menu', 88));
    const money = announce(6, { text: 'bought' }, true, () => true);
    await vi.advanceTimersByTimeAsync(200);
    await Promise.all([again, money]);
    const mine = calls.filter((c) => c.payload.message_id === 88 || c.payload.text === 'bought');
    expect(mine).toHaveLength(2);
    for (const c of mine) expect(c.at - at).toBeLessThanOrEqual(80);
    await vi.advanceTimersByTimeAsync(41_000);
    await Promise.all(alerts);
    // Never more than 25 a second: Telegram takes about thirty.
    const times = calls.filter((c) => /^(send|edit)Message/.test(c.method)).map((c) => c.at);
    expect(times).toHaveLength(1002);
    expect(Math.min(...times.slice(1).map((t, i) => t - times[i]))).toBeGreaterThanOrEqual(39);
    expect(first.payload.text).toBe('news');
  });

  it('gets nothing that is not wanted any more when its turn has come', async () => {
    const { announce, calls } = setup();
    expect(await announce(5, { text: 'a' }, false, () => false)).toBe(false);
    expect(calls).toEqual([]);
  });

  it('is asked again to take a secret out of the chat, and one that is gone already is gone', async () => {
    vi.useFakeTimers();
    const secret = seedToWords(newSeed());
    const broken = setup({ answer: (m, _p, nth) => (m === 'deleteMessage' && nth === 0 ? DOWN : undefined) });
    const done = broken.hear(text(secret));
    await vi.advanceTimersByTimeAsync(5000);
    await done;
    expect(when(broken.calls, /^(delete|send)Message/)).toEqual(['deleteMessage 0', 'deleteMessage 1', 'sendMessage 1']);
    expect(broken.sent()[0].payload.text).toContain('I deleted your message');
    const gone = setup({ answer: (m) => (m === 'deleteMessage' ? { ok: false, error_code: 400, description: 'Bad Request: message to delete not found' } : undefined) });
    await gone.hear(text(secret));
    expect(gone.sent()[0].payload.text).toContain('I deleted your message');
  });
});

describe('telegram wiring', () => {
  it('answers in the language of the person’s Telegram, and a pressed button changes the message it was on', async () => {
    const { hear, calls, store, buttons, sent } = setup();
    await hear(text('/start'));
    expect(calls[0]).toMatchObject({ method: 'sendMessage', payload: { chat_id: 5, parse_mode: 'HTML', link_preview_options: { is_disabled: true } } });
    expect(calls[0].payload.text).toContain('Not who made it');
    expect(buttons()[0]).toEqual({ text: '🧪 Try it with pretend money', callback_data: 'practice:on', style: 'primary' });

    await hear(tap('practice:on', 100));
    expect(calls.map((c) => c.method)).toEqual(['sendMessage', 'answerCallbackQuery', 'editMessageText']);
    expect(calls.at(-1)!.payload.message_id).toBe(100);
    expect(store.user(5).practice!.cash).toBe(100);

    // A typed order comes as a new message; its approval turns that message into the result.
    await hear(text('buy 10 pepe'));
    const card = sent().at(-1)!;
    expect(card.method).toBe('sendMessage');
    expect(buttons().map((b) => b.text)).toEqual(['Approve', 'Let 10 others put in as much', 'Cancel']);
    const order = store.order(buttons()[0].callback_data.slice(3))!;
    expect(order.messageId).toBe(card.id);
    await hear(tap(buttons()[0].callback_data, card.id));
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: card.id } });
    expect(calls.at(-1)!.payload.text).toContain('Your purchase is done');
    // What is pressed below that comes as a message of its own. The news of a trade stays in the chat.
    await hear(tap(buttons()[0].callback_data, card.id));
    expect(calls.at(-1)).toMatchObject({ method: 'sendMessage', payload: { text: expect.stringContaining('What others see') } });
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

  it.each(['en', 'ko'] as const)('shows no screen that Telegram would refuse or cut off, and none without a way on: all of them, tapped through (%s)', async (lang) => {
    const { hear, calls, store, engine } = setup({ mode: 'live', appUrl: 'https://example.test', limiter: new Limiter(100_000, 1) });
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
        expect(payload.text, data).not.toBe(WORDS[lang].oldButton);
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
    const { hear, sent } = setup({ appUrl: 'https://example.test/' });
    for (const lang of ['en', 'ko']) {
      await hear(tap(`lang:${lang}`));
      expect(sent().at(-1)!.payload.link_preview_options).toEqual({ url: `https://example.test/hello-${lang}.jpg`, prefer_large_media: true, show_above_text: true });
      expect(existsSync(new URL(`../miniapp/public/hello-${lang}.jpg`, import.meta.url)), lang).toBe(true);
    }
    await hear(tap('practice:on'));
    expect(sent().at(-1)!.payload.link_preview_options).toEqual({ is_disabled: true });
  });

  it('says where it has only pretend money, and offers no real account there', async () => {
    for (const mode of ['practice', 'live'] as const) {
      const { hear, buttons, sent } = setup({ appUrl: 'https://example.test/', mode });
      const offers = () => buttons().some((b) => b.text === 'Open a real account');
      await hear(text('/start'));
      expect([sent()[0]!.payload.text.includes('practice mode only'), offers()], mode).toEqual(mode === 'live' ? [false, true] : [true, false]);
      await hear(tap('practice:on'));
      // Out of it leads only the way to an account, and there is none yet.
      expect(buttons().map((b) => b.callback_data), mode).not.toContain('practice:off');
      await hear(tap('menu'));
      expect(offers(), mode).toBe(mode === 'live');
    }
  });

  it('opens the phone for a real account and for approval when a mini app address is set', async () => {
    const { hear, store, buttons } = setup({ appUrl: 'https://example.test/', mode: 'live' });
    await hear(text('/start'));
    expect(buttons()[1]).toEqual({ text: 'Open a real account', web_app: { url: 'https://example.test/?screen=create' } });
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: `0x${'b'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
      u.syncedAt = 1;
    });
    await hear(text('buy 50 tesla'));
    expect(buttons()[0]).toMatchObject({ text: 'Approve in my wallet', style: 'success' });
    expect(buttons()[0].web_app.url).toMatch(/^https:\/\/example\.test\/\?order=[A-Za-z0-9_-]+$/);
    await hear(text('deposit'));
    expect(buttons()[0]).toEqual({ text: 'Open the deposit screen', web_app: { url: 'https://example.test/?screen=deposit' }, style: 'primary' });
  });

  describe('as an ordinary bot, whose screens open in the phone’s browser', () => {
    const ordinary = (o: Parameters<typeof setup>[0] = {}) => setup({ appUrl: 'https://example.test', miniApp: false, mode: 'live', ...o });

    it('has no trace of a Mini App: its buttons ask Telegram to sign the person in on the page', async () => {
      const { hear, buttons, calls, bot } = ordinary();
      await hear(text('/start'));
      expect(buttons().find((b) => b.login_url)).toMatchObject({ text: 'Open a real account', login_url: { url: 'https://example.test/?screen=create' } });
      await hear(tap('practice:on', 100));
      await hear(text('buy 10 pepe'));
      expect(buttons()[0]).toEqual({ text: 'Approve in my wallet', login_url: { url: expect.stringMatching(/^https:\/\/example\.test\/\?order=/) }, style: 'success' });
      await hear(text('/start', { lang: 'ko' }));
      await setProfile(bot);
      // The button next to the message box shows the commands. One that opens a page is a Mini App, too.
      expect(calls.filter((c) => c.method === 'setChatMenuButton').map((c) => c.payload)).toEqual([{ menu_button: { type: 'commands' } }]);
      expect(JSON.stringify(calls)).not.toContain('web_app');
    });

    it('answers all the same while Telegram does not know its address, and says to whoever runs it what is missing', async () => {
      const reports: string[] = [];
      const strange = (method: string, payload: any): Answer | undefined =>
        /^(sendMessage|editMessageText)$/.test(method) && JSON.stringify(payload.reply_markup ?? '').includes('login_url') ? { ok: false, error_code: 400, description: 'Bad Request: BOT_DOMAIN_INVALID' } : undefined;
      const { hear, buttons, sent } = ordinary({ operator: new Operator(1, async (_, said) => void reports.push(said)), answer: strange });
      await hear(text('/start'));
      expect(sent().map((c) => c.payload.text)).toEqual(Array(2).fill(expect.stringContaining('Everyone sees the trade')));
      expect(buttons().find((b) => b.url)).toEqual({ text: 'Open a real account', url: 'https://example.test/?screen=create' });
      expect(reports).toEqual([expect.stringMatching(/\/setdomain.*https:\/\/example\.test/)]);
      // The message whose button was pressed is changed that way, too, and not written a second time.
      const before = sent().length;
      await hear(tap('menu', 100));
      expect(sent().slice(before).map((c) => c.method)).toEqual(['editMessageText', 'editMessageText']);
    });

    it('takes back the buttons that it had as a Mini App', async () => {
      const store = new Store();
      const inside = setup({ appUrl: 'https://example.test', store });
      await inside.hear(text('/start', { lang: 'ko' }));
      expect(store.user(5)).toMatchObject({ buttonLang: 'ko', buttonUrl: 'https://example.test' });
      const now = ordinary({ store });
      await now.moved();
      expect(now.calls.filter((c) => c.method === 'setChatMenuButton').map((c) => c.payload)).toEqual([{ chat_id: 5 }]);
      expect(store.user(5).buttonLang).toBeUndefined();
      now.calls.length = 0;
      await now.moved();
      await now.hear(text('menu'));
      expect(now.calls.map((c) => c.method)).not.toContain('setChatMenuButton');
    });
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

  it('stops the spinning of a button for whoever presses a few times too many, and not for somebody who never stops', async () => {
    const { hear, calls } = setup({ limiter: new Limiter(3, 3_600_000) });
    const answered = () => calls.filter((c) => c.method === 'answerCallbackQuery').length;
    for (let i = 0; i < 13; i++) await hear(tap('menu'));
    expect(answered()).toBe(13);
    for (let i = 0; i < 200; i++) await hear(tap('menu'));
    expect(answered()).toBeLessThan(30);
  });

  it('gives the totals to whoever runs the bot, and to nobody else', async () => {
    const mine = setup({ operator: new Operator(5, async () => undefined) });
    await mine.engine.onStart(5, 'practice');
    await mine.hear(text('/stats'));
    expect(mine.sent().at(-1)!.payload.text).toBe('Accounts: 0, trades: 0\nTried practice: 1, practice trades: 0');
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

  it('leaves someone alone who blocked the bot until they write again', async () => {
    let answer: Answer | undefined = { ok: false, error_code: 403, description: 'Forbidden: bot was blocked by the user' };
    const { hear, send, store, calls } = setup({ answer: (m) => (m === 'sendMessage' ? answer : undefined) });
    store.meet(5);
    await send(5, [{ text: 'a' }, { text: 'b' }]);
    expect(calls).toHaveLength(1);
    expect(store.user(5).blocked).toBe(true);
    // One the bot does not know is not made known by that.
    await send(6, [{ text: 'a' }]);
    expect(store.has(6)).toBe(false);
    answer = undefined;
    // Their Telegram speaks English, but they had chosen Korean. That stays.
    store.update(5, (u) => (u.lang = 'ko'));
    await hear(text('/start'));
    expect(store.user(5)).toMatchObject({ blocked: undefined, lang: 'ko' });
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
    const { hear, calls, store } = setup({ appUrl: 'https://example.test', onHere: (id) => void here.push(id) });
    const named = () => calls.filter((c) => c.method === 'setChatMenuButton');
    await hear(text('/start', { lang: 'ko' }));
    await hear(text('/start', { lang: 'ko' }));
    expect(named()).toHaveLength(1);
    expect(named()[0].payload).toMatchObject({ chat_id: 5, menu_button: { type: 'web_app', text: '지갑', web_app: { url: 'https://example.test/' } } });
    await hear(tap('lang:en'));
    expect(named().at(-1)!.payload.menu_button.text).toBe('Wallet');
    expect(store.user(5).buttonLang).toBe('en');
    expect(here).toEqual([5, 5, 5]);
    const english = setup({ appUrl: 'https://example.test' });
    await english.hear(text('/start'));
    expect(english.calls.some((c) => c.method === 'setChatMenuButton')).toBe(false);
  });

  describe('when the bot has moved to another address, the wallet button of a chat', () => {
    const [OLD, NEW] = ['https://old.test', 'https://new.test'];
    /** Three people have a button of their own. The third has gone back to English, and a fourth never had one. */
    const before = async () => {
      const w = setup({ appUrl: OLD });
      await w.hear(text('/start', { lang: 'ko' }));
      for (const id of [6, 7, 8]) w.engine.see(id, 'en');
      for (const [id, lang] of [[6, 'ko'], [7, 'en']] as const) w.store.update(id, (x) => void Object.assign(x, { lang, buttonLang: lang, buttonUrl: OLD }));
      return w.store;
    };
    const buttonsOf = (w: ReturnType<typeof setup>) => w.calls.filter((c) => c.method === 'setChatMenuButton').map((c) => [c.payload.chat_id, c.payload.menu_button.text, c.payload.menu_button.web_app.url]);

    it('is made anew for everybody, also for those who write nothing, once', async () => {
      const w = setup({ appUrl: NEW, store: await before() });
      await w.moved();
      const all = [[5, '지갑', `${NEW}/`], [6, '지갑', `${NEW}/`], [7, 'Wallet', `${NEW}/`]];
      expect(buttonsOf(w)).toEqual(all);
      await w.moved();
      await w.hear(text('/start', { lang: 'ko' }));
      expect(buttonsOf(w)).toEqual(all);
    });

    it('is made anew with the next word of somebody, too', async () => {
      const w = setup({ appUrl: NEW, store: await before() });
      await w.hear(text('/start', { lang: 'ko' }));
      expect(buttonsOf(w)).toEqual([[5, '지갑', `${NEW}/`]]);
    });

    it('is not held up by a chat that is closed, and waits for those who have blocked the bot', async () => {
      const store = await before();
      store.update(7, (x) => (x.blocked = true));
      const w = setup({ appUrl: NEW, store, answer: (method, p) => (method === 'setChatMenuButton' && p.chat_id === 5 ? { ok: false, error_code: 403, description: 'Forbidden: bot was blocked by the user' } : undefined) });
      await w.moved();
      expect(buttonsOf(w).map(([id]) => id)).toEqual([5, 6]);
      expect(store.user(6).buttonUrl).toBe(NEW);
      expect(store.user(5).buttonUrl).toBe(OLD);
    });

    it('is tried again later when Telegram does not answer', async () => {
      const w = setup({ appUrl: NEW, store: await before(), answer: (method, _, nth) => (method === 'setChatMenuButton' && nth === 1 ? { ok: false, error_code: 502, description: 'Bad Gateway' } : undefined) });
      await expect(w.moved()).rejects.toThrow('Bad Gateway');
      await w.moved();
      expect(buttonsOf(w).map(([id]) => id)).toEqual([5, 6, 6, 7]);
    });

    it('does not bring somebody back who is forgotten in the meantime', async () => {
      const w = setup({ appUrl: NEW, store: await before() });
      const going = w.moved();
      w.store.remove(6);
      await going;
      expect(buttonsOf(w).map(([id]) => id)).toEqual([5, 7]);
      expect(w.store.has(6)).toBe(false);
    });
  });

  it('gives the wallet button its first name back when somebody is forgotten, and meets them anew with their next word', async () => {
    const { hear, calls, store, engine, sent } = setup({ appUrl: 'https://example.test' });
    await hear(text('/start', { lang: 'ko' }));
    await hear(text('/forget', { lang: 'ko' }));
    // Both arrive at once, and the price list or the chain may take a moment: still one after the other.
    const forget = engine.onButton.bind(engine);
    engine.onButton = async (...args) => (await new Promise((ok) => setTimeout(ok, 20)), forget(...args));
    calls.length = 0;
    await Promise.all([hear(tap('forget:yes')), hear(text('/start', { lang: 'en' }))]);
    expect(calls.filter((c) => c.method === 'setChatMenuButton').map((c) => c.payload)).toEqual([{ chat_id: 5 }]);
    expect(sent().map((c) => c.payload.text)).toEqual([expect.stringContaining('모두 지웠습니다'), expect.stringContaining('Not who made it')]);
    expect(store.user(5)).toMatchObject({ lang: 'en' });
    expect(store.user(5).buttonLang).toBeUndefined();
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
    const set = calls.filter((c) => c.method.startsWith('set'));
    expect(set.map(nameOf)).toEqual(PROFILE);
    expect(set[0].payload.commands.map((c: any) => c.command)).toContain('stranger');
    expect(set.at(-1)!.payload.menu_button).toMatchObject({ type: 'web_app', web_app: { url: 'https://example.test/' } });
  });

  it('sets of its page only what is not right yet, and one refused part does not keep the others from being set', async () => {
    const kept: Record<string, unknown> = {};
    let refused = 'setMyDescription:ko';
    const telegram = setup({
      answer: (method, payload) => {
        const name = nameOf({ method, payload });
        if (name === refused) return { ok: false, error_code: 429, description: 'Too Many Requests: retry after 3600', parameters: { retry_after: 3600 } };
        const { commands, short_description, description, menu_button } = payload;
        if (method.startsWith('set')) kept[name.slice(3)] = commands ?? menu_button ?? (description ? { description } : { short_description });
        return { ok: true, result: method.startsWith('get') ? (kept[name.slice(3)] ?? {}) : true };
      },
    });
    const { bot, calls } = telegram;
    const setNow = async () => {
      calls.length = 0;
      const failed = await setProfile(bot, 'https://example.test').then(() => undefined, (e: Error) => e.message);
      return { failed, set: calls.filter((c) => c.method.startsWith('set')).map(nameOf) };
    };
    expect(await setNow()).toEqual({ failed: expect.stringContaining('Too Many Requests'), set: PROFILE });
    expect(await setNow()).toEqual({ failed: expect.stringContaining('Too Many Requests'), set: [refused] });
    refused = '';
    expect(await setNow()).toEqual({ failed: undefined, set: ['setMyDescription:ko'] });
    expect(await setNow()).toEqual({ failed: undefined, set: [] });
  });

  it('switches off what it has no answers for: groups, topics and being asked from other chats', async () => {
    const now: Record<string, unknown> = { id: 99, can_join_groups: true, supports_inline_queries: false, supports_guest_queries: true, can_connect_to_business: false, has_topics_enabled: false, can_read_all_group_messages: false };
    const { bot, calls } = setup({ answer: (m, payload) => (m === 'setMySettings' ? (Object.assign(now, payload), undefined) : m === 'getMe' ? { ok: true, result: { ...now } } : undefined) });
    const set = async () => {
      calls.length = 0;
      await setProfile(bot);
      return calls.filter((c) => c.method === 'setMySettings').map((c) => c.payload);
    };
    expect(await set()).toEqual([{ can_join_groups: false, supports_inline_queries: false, supports_guest_queries: false, can_connect_to_business: false, has_topics_enabled: false }]);
    expect(await set(), 'all of it is off').toEqual([]);
  });

  it('gives itself a picture only while it has none', async () => {
    const kept = (total_count: number) => setup({ answer: (m) => (m === 'getMe' ? { ok: true, result: { id: 99 } } : m === 'getUserProfilePhotos' ? { ok: true, result: { total_count, photos: [] } } : undefined) });
    const picture = fileURLToPath(new URL('../miniapp/public/logo.jpg', import.meta.url));
    expect(existsSync(picture)).toBe(true);
    const fresh = kept(0);
    await setProfile(fresh.bot, undefined, picture);
    expect(fresh.calls.at(-1)).toMatchObject({ method: 'setMyProfilePhoto', payload: { photo: { type: 'static' } } });
    const chosen = kept(1);
    await setProfile(chosen.bot, undefined, picture);
    expect(chosen.calls.some((c) => c.method === 'setMyProfilePhoto')).toBe(false);
    // It is part of what is built. Where nobody has built that, there is none, and that is no trouble.
    const bare = kept(0);
    await setProfile(bare.bot, undefined, `${picture}.not`);
    expect(bare.calls.some((c) => c.method === 'setMyProfilePhoto')).toBe(false);
  });

  it('takes a typed secret out of the chat before it says anything, and says so if that fails', async () => {
    const words = seedToWords(newSeed());
    const { hear, calls } = setup();
    await hear(text('/start'));
    calls.length = 0;
    const update = text(words);
    await hear(update);
    expect(calls.map((c) => c.method)).toEqual(['deleteMessage', 'sendMessage']);
    expect(calls[0].payload).toEqual({ chat_id: 5, message_id: update.message.message_id });
    expect(calls[1].payload.text).toContain('I deleted your message');

    const old = setup({ answer: (method) => (method === 'deleteMessage' ? { ok: false, error_code: 400, description: 'Bad Request: message can\'t be deleted' } : undefined) });
    await old.hear(text(words));
    expect(old.sent().at(-1)!.payload.text).toContain('Please delete your message now');
    expect(JSON.stringify(old.calls)).not.toContain(words.split(' ').slice(0, 3).join(' '));
  });

  it('takes it out of any kind of message, also from somebody who has sent too many', async () => {
    const words = seedToWords(newSeed());
    const { hear, calls, sent, engine } = setup();
    engine.see(5, 'en');
    const kinds: Record<string, unknown> = {
      'under a photo': of({ photo: [{ file_id: 'x', file_unique_id: 'x', width: 1, height: 1 }], caption: words }),
      'behind a command': text(`/start ${words}`),
      'in a command nobody knows': text(`/restore ${words}`),
      'in an earlier message that was changed': edited(77, words),
    };
    for (const [name, update] of Object.entries(kinds)) {
      calls.length = 0;
      await hear(update);
      const { message_id } = Object.values(update as object)[1];
      expect(calls.map((c) => c.method), name).toEqual(['deleteMessage', 'sendMessage']);
      expect(calls[0].payload, name).toEqual({ chat_id: 5, message_id });
      expect(calls[1].payload.text, name).toContain('That looked like secret words. I deleted your message');
    }
    for (let i = 0; i < 25; i++) await hear(text('menu'));
    expect(sent().at(-1)!.payload.text).toContain('a lot at once');
    calls.length = 0;
    for (let i = 0; i < 9; i++) await hear(text(words));
    // Every one of them goes, but five answers in twenty seconds are enough, and four were given above.
    expect(calls.filter((c) => c.method === 'deleteMessage')).toHaveLength(9);
    expect(sent()).toHaveLength(1);
  });

  it('takes it out of whatever Telegram Premium can write as well: headings, lists, tables, lists to tick off', async () => {
    const words = seedToWords(newSeed());
    const kinds: Record<string, unknown> = {
      'as a paragraph of the editor': of({ rich_message: inBlocks({ type: 'paragraph', text: [{ type: 'bold', text: 'my words: ' }, words] }) }),
      'as a numbered list of the editor': of({ rich_message: inBlocks({ type: 'list', items: words.split(' ').map((w, i) => ({ label: `${i + 1}.`, blocks: [{ type: 'paragraph', text: w }] })) }) }),
      'as a table of the editor': of({ rich_message: inBlocks({ type: 'table', cells: [0, 6, 12, 18].map((at) => words.split(' ').slice(at, at + 6).map((text) => ({ text, align: 'left', valign: 'top' }))) }) }),
      'folded away in the editor': of({ rich_message: inBlocks({ type: 'details', summary: 'open me', blocks: [{ type: 'paragraph', text: words }] }) }),
      'on the line that folds something away': of({ rich_message: inBlocks({ type: 'details', summary: words, blocks: [] }) }),
      'in a changed message of the editor': { update_id: updateId++, edited_message: { ...of({ rich_message: inBlocks({ type: 'paragraph', text: words }) }).message, message_id: 78, edit_date: 1 } },
      'as a list to tick off': of({ checklist: { title: 'my words', tasks: words.split(' ').map((text, id) => ({ id, text })) } }),
      'as a poll': of({ poll: { id: 'x', question: 'which?', options: words.split(' ').map((text) => ({ persistent_id: text, text, voter_count: 0 })) } }),
    };
    for (const [name, update] of Object.entries(kinds)) {
      const { hear, calls, engine } = setup();
      engine.see(5, 'en');
      await hear(update);
      const { message_id } = Object.values(update as object)[1];
      expect(calls.map((c) => c.method), name).toEqual(['deleteMessage', 'sendMessage']);
      expect(calls[0].payload, name).toEqual({ chat_id: 5, message_id });
      expect(calls[1].payload.text, name).toContain('That looked like secret words. I deleted your message');
    }
  });

  it('takes it out at once, even while an earlier message is still being answered', async () => {
    const { bot, calls, idle, engine } = setup();
    let free = () => {};
    const onText = engine.onText.bind(engine);
    engine.onText = async (id, said, message) => {
      if (said === 'balance') await new Promise<void>((ok) => (free = ok));
      return onText(id, said, message);
    };
    await bot.handleUpdate(text('balance') as never);
    await bot.handleUpdate(text(seedToWords(newSeed())) as never);
    await new Promise((ok) => setTimeout(ok, 5));
    expect(calls.map((c) => c.method)).toEqual(['deleteMessage']);
    free();
    await idle();
    expect(calls.filter((c) => c.method === 'sendMessage')).toHaveLength(2);
  });

  it('takes out all the messages in which it came bit by bit, and says so if one of them stays', async () => {
    const six = ['abandon ability able about above absent', 'absorb abstract absurd abuse access accident'];
    const { hear, calls, sent } = setup();
    const [first, second] = six.map((t) => text(t));
    await hear(first);
    expect(calls.some((c) => c.method === 'deleteMessage')).toBe(false);
    await hear(second);
    const gone = () => calls.filter((c) => c.method === 'deleteMessage').map((c) => c.payload.message_id);
    expect(gone()).toEqual([second.message.message_id, first.message.message_id]);
    expect(sent().at(-1)!.payload.text).toContain('I deleted your messages');
    // One of them is two days old: Telegram does not let the bot delete it any more.
    const stays = setup({ answer: (method, _, nth) => (method === 'deleteMessage' && nth === 1 ? { ok: false, error_code: 400, description: 'Bad Request: message can\'t be deleted' } : undefined) });
    const last = text(six[1]);
    await stays.hear(text(six[0]));
    await stays.hear(last);
    expect(stays.sent().at(-1)!.payload.text).toContain('Please delete your messages now');
    // Nothing of it is remembered. Whoever writes something else over the words has not sent anything new.
    const said = stays.sent().length;
    await stays.hear(edited(last.message.message_id, 'xxx'));
    expect(stays.sent()).toHaveLength(said);
  });

  it('reads what somebody typed last once more when they correct it', async () => {
    const { hear, sent, store, calls } = setup();
    await hear(text('/start practice'));
    const [older, slip] = [text('menu'), text('buy 10 peep')];
    await hear(older);
    await hear(slip);
    expect(sent().at(-1)!.payload.text).toContain('“peep” is not on AnomaPay’s list');
    const answers = () => sent().length;
    let before = answers();
    await hear(edited(slip.message.message_id, 'buy 10 pepe'));
    expect(answers()).toBe(before + 1);
    expect(sent().at(-1)).toMatchObject({ method: 'sendMessage', payload: { text: expect.stringContaining('Buy Pepe (PEPE) with 10 USDT') } });
    expect(store.pending(5)).toHaveLength(1);
    // Telegram reports it again without any change, or an older message is changed: no second order.
    before = answers();
    await hear(edited(slip.message.message_id, 'buy 10 pepe'));
    await hear(edited(older.message.message_id, 'buy 20 pepe'));
    expect(answers()).toBe(before);
    expect(store.pending(5)).toHaveLength(1);
    // A correction is nothing that whoever had themselves forgotten still wants, nor does it make them known again.
    const leaving = text('/forget');
    await hear(leaving);
    await hear(tap('forget:yes'));
    before = calls.length;
    await hear(edited(leaving.message.message_id, 'buy 30 pepe'));
    expect(calls).toHaveLength(before);
    expect(store.has(5)).toBe(false);
  });

  it('reads what was written in Telegram’s own editor like anything else, also when it is corrected', async () => {
    const { hear, sent, calls } = setup();
    await hear(text('/start practice'));
    calls.length = 0;
    const order = (coin: string, message_id: number) => ({ message_id, rich_message: inBlocks({ type: 'heading', size: 1, text: [{ type: 'bold', text: 'b' }, 'uy 10 ', { type: 'italic', text: coin }] }) });
    await hear(of(order('pepe', 71)));
    expect(sent().at(-1)!.payload.text).toMatch(/PEPE/);
    const corrected = { update_id: updateId++, edited_message: { ...of(order('cake', 71)).message, edit_date: 1 } };
    await hear(corrected);
    expect(sent()).toHaveLength(2);
    expect(sent().at(-1)!.payload.text).toMatch(/Cake/i);
    await hear({ ...corrected, update_id: updateId++ });
    expect(sent(), 'the same once more, with nothing changed').toHaveLength(2);
  });

  it('says once that it reads only text, for a whole album too, and nothing to what Telegram itself writes', async () => {
    const file = { file_id: 'x', file_unique_id: 'x' };
    const photo = { photo: [{ ...file, width: 1, height: 1 }] };
    const kinds = [
      photo, { sticker: { ...file, type: 'regular', width: 1, height: 1, is_animated: false, is_video: false } }, { voice: { ...file, duration: 1 } }, { video_note: { ...file, length: 1, duration: 1 } }, { document: file },
      { audio: { ...file, duration: 1 } }, { video: { ...file, width: 1, height: 1, duration: 1 } }, { animation: { ...file, width: 1, height: 1, duration: 1 }, document: file }, { contact: { phone_number: '1', first_name: 'x' } },
      { location: { latitude: 1, longitude: 1 } }, { poll: { id: 'x', question: 'x', options: [] } }, { dice: { emoji: '🎲', value: 1 } }, { story: { id: 1 } }, { paid_media: { star_count: 1, paid_media: [] } }, { game: { title: 'x' } }, { checklist: { title: 'x', tasks: [] } },
      { live_photo: { ...file, width: 1, height: 1, duration: 1 }, ...photo }, { widget: { html: 'x' } }, { venue: { title: 'x', address: 'x' }, location: { latitude: 1, longitude: 1 } },
    ] satisfies Array<Partial<Record<(typeof ANSWERED)[number], unknown>>>;
    expect(kinds.flatMap((kind) => Object.keys(kind)).filter((x, i, all) => all.indexOf(x) === i).sort()).toEqual([...ANSWERED].sort());
    for (const kind of kinds) {
      const { hear, sent } = setup();
      await hear(of(kind));
      expect(sent().map((c) => c.payload.text), Object.keys(kind)[0]).toEqual([expect.stringContaining('I can only read text')]);
    }
    const { hear, sent } = setup();
    for (let i = 0; i < 5; i++) await hear(of({ ...photo, media_group_id: '1' }));
    expect(sent()).toHaveLength(1);
    const quiet = setup();
    const notes = [{ message_auto_delete_timer_changed: { message_auto_delete_time: 86_400 } }, { pinned_message: text('x').message }, { chat_background_set: { type: {} } }, { write_access_allowed: {} }, { something_new: {} }];
    for (const note of notes) await quiet.hear(of(note));
    expect(quiet.sent()).toEqual([]);
  });

  it('shows that an answer is on its way, unless it is there at once', async () => {
    const { hear, calls, engine } = setup();
    for (const ask of [tap('menu'), text('menu')]) await hear(ask);
    expect(calls.map((c) => c.method)).not.toContain('sendChatAction');
    const [press, type] = [engine.onButton.bind(engine), engine.onText.bind(engine)];
    const later = () => new Promise((ok) => setTimeout(ok, 1000));
    engine.onButton = async (...a) => (await later(), press(...a));
    engine.onText = async (...a) => (await later(), type(...a));
    calls.length = 0;
    for (const ask of [tap('menu'), text('menu')]) await hear(ask);
    // Not once more afterwards.
    await later();
    expect(calls.map((c) => c.method)).toEqual(['answerCallbackQuery', 'sendChatAction', 'editMessageText', 'sendChatAction', 'sendMessage']);
    expect(calls[1].payload).toEqual({ chat_id: 5, action: 'typing' });
  });

  it('leaves that out while many wait for their answers', async () => {
    const { hear, calls, engine, send } = setup({ apartMs: 100 });
    const type = engine.onText.bind(engine);
    engine.onText = async (...a) => (await new Promise((ok) => setTimeout(ok, 900)), type(...a));
    const waiting = Array.from({ length: 16 }, (_, i) => send(100 + i, [{ text: 'x' }]));
    await hear(text('menu'));
    await Promise.all(waiting);
    expect(calls.map((c) => c.method)).toEqual(Array(17).fill('sendMessage'));
    // A few are no crowd.
    const few = Array.from({ length: 9 }, (_, i) => send(200 + i, [{ text: 'x' }]));
    await hear(text('menu'));
    await Promise.all(few);
    expect(calls.filter((c) => c.method === 'sendChatAction')).toHaveLength(1);
  });

  it('lets what can wait arrive without a sound', async () => {
    const { announce, sent } = setup();
    for (const quiet of [true, false, undefined]) await announce(5, { text: 'x', quiet }, true, () => true);
    expect(sent().map((c) => c.payload.disable_notification)).toEqual([true, undefined, undefined]);
  });

  it('answers every command it lists', async () => {
    const { bot, hear, calls, engine, sent } = setup();
    await engine.onStart(5, 'practice');
    await setProfile(bot);
    const listed = calls.find((c) => c.method === 'setMyCommands')!.payload.commands.map((c: any) => c.command) as string[];
    for (const name of listed) {
      await hear(text(`/${name}`));
      expect(sent().at(-1)!.payload.text, name).not.toContain('did not understand');
    }
  });
});

describe('what the bot sends on its own', () => {
  it('goes out with its covers, and the answer to whoever is looking at the chat without any', async () => {
    const { hear, announce, send, sent } = setup();
    const half: Reply = { text: 'Come in: <tg-spoiler>5 <b>USDT</b></tg-spoiler>, and <tg-spoiler>1 PEPE</tg-spoiler>' };
    await announce(5, half, true, () => true);
    expect(sent().at(-1)!.payload.text).toBe(half.text);
    await send(5, [half, half]);
    expect(sent().slice(-2).map((c) => c.payload.text)).toEqual(Array(2).fill('Come in: 5 <b>USDT</b>, and 1 PEPE'));
    // The receipt of a trade that was approved right here, in the chat.
    await hear(text('/start practice'));
    await hear(text('buy 10 pepe'));
    await hear(tap(sent().at(-1)!.payload.reply_markup.inline_keyboard[0][0].callback_data));
    expect(sent().at(-1)!.payload.text).toMatch(/Your purchase is done<\/b>\n10 USDT → [\d,]+ PEPE\n/);
  });

  it('turns the order’s own message into “on its way” and then into the result', async () => {
    const { hear, send, engine, store, calls, buttons } = setup({ appUrl: 'https://example.test', mode: 'live' });
    engine.see(5, 'en');
    store.update(5, (u) => {
      u.account = { payAddress: 'x', depositAddress: `0x${'b'.repeat(40)}`, sealedViewKeys: '', createdAt: 0 };
      u.cash = 100;
      u.syncedAt = 1;
    });
    await hear(text('buy 10 pepe'));
    const id = new URL(buttons()[0].web_app.url).searchParams.get('order')!;
    const card = store.order(id)!.messageId;
    const phone = phoneOf(engine, store, 5);
    await send(5, phone.send(id));
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: card } });
    expect(calls.at(-1)!.payload.text).toContain('on its way');
    // The result is news, so it comes as a message of its own and makes the phone ring.
    await send(5, phone.say(id, { state: 'done' }));
    expect(calls.at(-1)!.method).toBe('sendMessage');
    expect(calls.at(-1)!.payload.text).toContain('Your purchase is done');
    // An ordinary link is one here, too, and opens in the browser.
    const hash = `0x${'c'.repeat(64)}`;
    await send(5, [{ text: 'the record', buttons: [[{ text: 'Open it', url: `https://bscscan.com/tx/${hash}` }]] }]);
    expect(buttons()).toEqual([{ text: 'Open it', url: `https://bscscan.com/tx/${hash}` }]);

    // An order put together with buttons stands in the message that was pressed.
    await hear(tap('buy:a:PEPE:10:r', 77));
    const other = new URL(buttons()[0].web_app.url).searchParams.get('order')!;
    expect([other === id, store.order(other)!.messageId]).toEqual([false, 77]);
    await send(5, phone.send(other));
    expect(calls.at(-1)).toMatchObject({ method: 'editMessageText', payload: { message_id: 77 } });
  });
});
