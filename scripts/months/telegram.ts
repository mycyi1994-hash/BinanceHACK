// Telegram's Bot API, as far as this bot uses it: the same answers, refusals and limits, over a real line.
import { type IncomingMessage, type ServerResponse, createServer } from 'node:http';
import { refusedBy } from '../../test/telegram-rules.js';
import { after, hold, now } from './clock.js';
import { type Chat, type World, note, troubled } from './world.js';

/** So much at once, and so much a second after that: to everybody together, and into one chat. */
const ALL = { most: 40, perSecond: 30 };
const ONE = { most: 20, perSecond: 1 };
const DAY = 86_400_000;
/** The chat of whoever runs the bot. */
export const OPERATOR = 1;

class Bucket {
  private left: number;
  private at = now();
  constructor(private of: { most: number; perSecond: number }) {
    this.left = of.most;
  }
  /** Seconds to wait, or nothing. */
  take(): number | undefined {
    this.left = Math.min(this.of.most, this.left + (Math.max(0, now() - this.at) / 1000) * this.of.perSecond);
    this.at = now();
    if (this.left >= 1) return void this.left--;
    return Math.max(1, Math.ceil((1 - this.left) / this.of.perSecond));
  }
}

interface Said {
  ok: boolean;
  result?: unknown;
  error_code?: number;
  description?: string;
  parameters?: object;
}
const yes = (result: unknown = true): Said => ({ ok: true, result });
const no = (error_code: number, description: string, parameters?: object): Said => ({ ok: false, error_code, description, ...(parameters && { parameters }) });
const tooMany = (seconds: number) => no(429, `Too Many Requests: retry after ${seconds}`, { retry_after: seconds });

/** `onTaken`: told right after a message has come to stand in a chat, and before the bot hears of it. */
export function telegram(w: World, onTaken: (chat: number, method: string) => void) {
  const all = new Bucket(ALL);
  const ones = new Map<number, Bucket>();
  /** The bot's own page. */
  const page: Record<string, unknown> = {};
  let line: { answer: (x: Said) => void; offset: number } | undefined;
  let heard = false;

  const news = (offset: number) => {
    w.updates = w.updates.filter((u) => u.id >= offset && now() - u.at < DAY);
    return w.updates.slice(0, 100).map((u) => ({ update_id: u.id, ...u.body }));
  };
  const put = (body: Record<string, unknown>): void => {
    w.updates.push({ id: w.nextUpdate++, at: now(), body });
    if (line) line.answer(yes(news(line.offset)));
  };
  const chatOf = (id: number): Chat => {
    if (!w.chats.has(id)) w.chats.set(id, { started: id === OPERATOR, blocked: false, next: 1, has: [] });
    return w.chats.get(id)!;
  };
  const flooded = (chat?: number): Said | undefined => {
    if (chat !== undefined && !ones.has(chat)) ones.set(chat, new Bucket(ONE));
    const wait = all.take() ?? (chat === undefined ? undefined : ones.get(chat)!.take());
    return wait === undefined ? undefined : tooMany(wait);
  };

  function write(method: string, p: any): Said {
    const c = chatOf(p.chat_id);
    const busy = flooded(p.chat_id);
    if (busy) return busy;
    if (!c.started) return no(400, 'Bad Request: chat not found');
    if (c.blocked) return no(403, 'Forbidden: bot was blocked by the user');
    const buttons = ((p.reply_markup?.inline_keyboard ?? []) as any[][]).flat().map((b) => ({ text: b.text, data: b.callback_data, webApp: b.web_app?.url ?? b.login_url?.url, url: b.url }));
    const wrong = refusedBy({ text: p.text, buttons: buttons.length ? [buttons] : [] });
    if (wrong) return note('refused', { chat: p.chat_id, wrong, text: p.text }), no(400, `Bad Request: can't parse entities: ${wrong}`);
    const sends = buttons.map((b) => b.data ?? b.webApp ?? b.url ?? '');
    let m = c.has.find((x) => x.id === p.message_id);
    if (method === 'sendMessage') {
      m = { id: c.next++, at: now(), text: p.text, buttons: sends };
      c.has = [...c.has, m].slice(-25);
    } else {
      if (!m) return no(400, 'Bad Request: message to edit not found');
      if (m.text === p.text && JSON.stringify(m.buttons) === JSON.stringify(sends)) return no(400, 'Bad Request: message is not modified');
      Object.assign(m, { text: p.text, buttons: sends, edited: now() });
    }
    note(method === 'sendMessage' ? 'sent' : 'edited', { chat: p.chat_id, id: m.id, text: m.text, buttons: sends });
    onTaken(p.chat_id, method);
    return yes({ message_id: m.id, date: Math.floor(m.at / 1000), chat: { id: p.chat_id, type: 'private' }, text: m.text });
  }

  function says(method: string, p: any): Said {
    const key = `${method.slice(3)}${p.language_code ?? ''}`;
    switch (method) {
      case 'getMe': return yes({ id: 99, is_bot: true, first_name: 'AnomaEASY', username: 'stand_in_bot' });
      case 'sendMessage':
      case 'editMessageText': return write(method, p);
      case 'sendChatAction': return flooded() ?? (chatOf(p.chat_id).blocked ? no(403, 'Forbidden: bot was blocked by the user') : yes());
      case 'deleteWebhook':
      case 'answerCallbackQuery':
      case 'deleteMessage': return yes();
      case 'getMyCommands': return yes(page[key] ?? []);
      case 'getMyShortDescription': return yes(page[key] ?? { short_description: '' });
      case 'getMyDescription': return yes(page[key] ?? { description: '' });
      case 'getChatMenuButton': return yes(page[key] ?? { type: 'commands' });
      case 'setMyCommands': return (page[key] = p.commands), yes();
      case 'setMyShortDescription': return (page[key] = { short_description: p.short_description }), yes();
      case 'setMyDescription': return (page[key] = { description: p.description }), yes();
      case 'setChatMenuButton': return p.chat_id || (page[key] = p.menu_button), yes();
      case 'getUserProfilePhotos': return yes({ total_count: page.photo ? 1 : 0, photos: [] });
      case 'setMyProfilePhoto': return (page.photo = true), yes();
      default: return no(404, `Not Found: method ${method}`);
    }
  }

  async function answer(req: IncomingMessage, res: ServerResponse): Promise<void> {
    const method = req.url!.split('/').at(-1)!;
    const chunks: Buffer[] = [];
    for await (const c of req) chunks.push(c as Buffer);
    const raw = Buffer.concat(chunks).toString('utf8');
    const p = raw.startsWith('{') ? JSON.parse(raw) : {};
    const say = (x: Said) => res.destroyed || res.writeHead(x.error_code ?? 200, { 'content-type': 'application/json' }).end(JSON.stringify(x));
    const t = troubled(w, 'telegram');
    if (t?.how === 'down') return void req.socket.destroy();
    if (t?.how === 'gone') return void res.writeHead(502, { 'content-type': 'text/html' }).end('<html><h1>502 Bad Gateway</h1></html>');
    if (t?.how === 'flood') return void say(tooMany(t.n!));
    if (t?.how === 'unknown') return void say(no(401, 'Unauthorized'));
    if (method === 'getUpdates') {
      heard = true;
      line?.answer(no(409, 'Conflict: terminated by other getUpdates request; make sure that only one bot instance is running'));
      const offset = p.offset ?? 0;
      const there = news(offset);
      if (there.length) return void say(yes(there));
      // The line stays open until there is something to tell, for as long as it is asked to.
      const over = hold();
      const end = (x?: Said) => {
        if (line?.answer !== end) return;
        line = undefined;
        over();
        if (x) say(x);
      };
      line = { answer: end, offset };
      after((p.timeout ?? 0) * 1000, () => end(yes([])));
      return void res.once('close', () => end());
    }
    const said = says(method, p);
    if (t?.how === 'slow') {
      // It is done, and whoever asked hears so late.
      const over = hold();
      await new Promise<void>((ok) => (after(t.n! * 1000, ok), res.once('close', ok)));
      over();
    }
    say(said);
  }

  const from = (id: number, lang: string) => ({ from: { id, is_bot: false, first_name: 'P', language_code: lang } });
  const chat = (id: number) => ({ chat: { id, type: 'private', first_name: 'P' } });
  return {
    server: createServer((req, res) => void answer(req, res).catch((e) => (req.destroyed || note('stand-in', { why: String(e) }), res.destroy()))),
    chatOf,
    /** The bot has asked for news at least once. */
    asked: () => heard,
    /** Somebody writes to the bot. */
    write(id: number, lang: string, text: string): void {
      const c = chatOf(id);
      c.started = true;
      put({ message: { message_id: c.next++, date: Math.floor(now() / 1000), text, ...from(id, lang), ...chat(id), ...(text.startsWith('/') && { entities: [{ type: 'bot_command', offset: 0, length: text.split(' ')[0].length }] }) } });
    },
    /** Somebody presses a button below one of the bot's messages. */
    press: (id: number, lang: string, data: string, message: number): void => put({ callback_query: { id: String(w.nextUpdate), ...from(id, lang), chat_instance: 'x', data, message: { message_id: message, date: 1, ...chat(id) } } }),
  };
}
export type Telegram = ReturnType<typeof telegram>;
