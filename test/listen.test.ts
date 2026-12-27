// How the bot listens to Telegram: through an outage, beside a second program, and until it is told
// to stop.
import { GrammyError } from 'grammy';
import { describe, expect, it } from 'vitest';
import { listen, pauseAfter } from '../src/bot/listen.js';

const refused = (error_code: number, description = 'x', parameters = {}) => new GrammyError(description, { ok: false, error_code, description, parameters }, 'x', {});
const away = Object.assign(new Error("Network request for 'getMe' failed!"), { error: { code: 'ECONNREFUSED' } });
const ME = { id: 1, is_bot: true, first_name: 'Played' };
const update = (update_id: number) => ({ update_id });

/** A Telegram that gives these answers one after another, and then holds the line open. */
function setup(answers: Partial<Record<'getMe' | 'deleteWebhook' | 'getUpdates', unknown[]>>, handle: (id: number) => void = () => undefined, firstPauseMs = 0.01, doubtMs?: number) {
  const asked: Array<[method: string, about?: any]> = [];
  const ending = new AbortController();
  let settled = () => {};
  /** All answers have been given. */
  const through = new Promise<void>((ok) => (settled = ok));
  const say = (method: keyof typeof answers, usual: unknown) => async (about: unknown, signal: AbortSignal) => {
    asked.push(method === 'getUpdates' ? [method, about] : [method]);
    const next = answers[method]?.shift();
    if (next instanceof Error) throw next;
    if (next !== undefined || method !== 'getUpdates' || (about as any).limit) return next ?? usual;
    settled();
    return new Promise((_, no) => signal.addEventListener('abort', () => no(new Error('called off'))));
  };
  const getMe = say('getMe', ME);
  const bot: any = { api: { getMe: (signal: AbortSignal) => getMe(undefined, signal), deleteWebhook: say('deleteWebhook', true), getUpdates: say('getUpdates', []) }, handleUpdate: async ({ update_id }: any) => handle(update_id) };
  const log: string[] = [];
  const seen = { ready: 0, twin: 0, trouble: [] as unknown[] };
  const over = listen(bot, { stop: ending.signal, onReady: () => (seen.ready += 1), onTwin: () => (seen.twin += 1), onTrouble: (e) => seen.trouble.push(e), log: (line) => log.push(line), firstPauseMs, doubtMs });
  return { bot, asked, log, seen, through, over, stop: () => ending.abort() };
}
const many = (n: number, what: unknown) => Array(n).fill(what);

describe('listening to Telegram', () => {
  it('fetches what people write, goes on where it stopped, and confirms what it has fetched at the end', async () => {
    const heard: number[] = [];
    const { bot, asked, seen, through, over, stop, log } = setup({ getUpdates: [[update(7), update(8)], [], [update(12)]] }, (id) => heard.push(id));
    await through;
    expect(heard).toEqual([7, 8, 12]);
    expect([bot.botInfo, seen.ready]).toEqual([ME, 1]);
    stop();
    await over;
    expect(asked.map(([method, about]) => [method, about?.offset, about?.timeout])).toEqual([['getMe', undefined, undefined], ['deleteWebhook', undefined, undefined], ['getUpdates', 0, 30], ['getUpdates', 9, 30], ['getUpdates', 9, 30], ['getUpdates', 13, 30], ['getUpdates', 13, 0]]);
    expect(log).toEqual([]);
    // A secret can also be written into an older message. That is reported as an edited one.
    expect(asked.find(([method]) => method === 'getUpdates')![1].allowed_updates).toEqual(['message', 'edited_message', 'callback_query']);
  });

  it('goes on after an update that could not be handled', async () => {
    const heard: number[] = [];
    const broken = new Error('broken');
    const { seen, through, stop, over } = setup({ getUpdates: [[update(1), update(2)]] }, (id) => {
      if (id === 1) throw broken;
      heard.push(id);
    });
    await through;
    expect([heard, seen.trouble]).toEqual([[2], [broken]]);
    stop();
    await over;
  });

  it.each(['getMe', 'deleteWebhook', 'getUpdates'] as const)('asks on for as long as Telegram is away (%s), and says so once', async (method) => {
    const { seen, log, through, stop, over } = setup({ [method]: [...many(12, away), method === 'getUpdates' ? [] : ME] });
    await through;
    expect(log).toEqual(["Telegram does not answer: Network request for 'getMe' failed! (ECONNREFUSED) Trying again.", 'Telegram answers again.']);
    expect(seen).toEqual({ ready: 1, twin: 0, trouble: [] });
    stop();
    await over;
  });

  it('gives way to a second program with the same token for a while, stays, and tells whoever runs the bot when the other one does too', async () => {
    const other = refused(409, 'Conflict: terminated by other getUpdates request');
    const short = setup({ getUpdates: [...many(6, other), []] });
    await short.through;
    expect([short.seen.twin, short.log]).toEqual([0, ['Another program is listening with this BOT_TOKEN. Waiting for it to stop.', 'Telegram answers again.']]);
    // An answer in between, and it counts from the beginning: overlaps at new versions do not add up.
    const now = setup({ getUpdates: [...many(6, other), [], ...many(6, other), []] });
    await now.through;
    expect(now.seen.twin).toBe(0);
    const long = setup({ getUpdates: many(14, other) });
    await long.through;
    expect(long.seen.twin).toBe(1);
    for (const { stop, over } of [short, now, long]) {
      stop();
      await over;
    }
  });

  it('asks less and less often while nobody answers, but at least every half minute', async () => {
    expect([1, 2, 3, 4, 5, 6, 7, 500].map((failed) => pauseAfter(failed))).toEqual([1_000, 2_000, 4_000, 8_000, 16_000, 30_000, 30_000, 30_000]);
    const { through, stop, over } = setup({ getMe: many(6, away) }, undefined, 4);
    const began = performance.now();
    await through;
    // 4, 8, 16, 32, 64 and 128 thousandths of a second.
    expect(performance.now() - began).toBeGreaterThan(245);
    stop();
    await over;
  });

  it('waits at least as long as Telegram asks for', async () => {
    const { through, stop, over } = setup({ getUpdates: [refused(429, 'Too Many Requests', { retry_after: 0.3 })] });
    const began = performance.now();
    await through;
    expect(performance.now() - began).toBeGreaterThan(290);
    stop();
    await over;
  });

  it.each([401, 404])('ends when Telegram does not know the token (%i)', async (code) => {
    await expect(setup({ getMe: [away, refused(code)] }).over).rejects.toThrow('Telegram rejected BOT_TOKEN');
    // One that it has known is taken back only when it is refused for a while.
    await expect(setup({ getUpdates: [[update(1)], ...many(9, refused(code))] }, undefined, 1, 5).over).rejects.toThrow('Telegram rejected BOT_TOKEN');
  });

  it('does not believe one wrong word about a token that it has used', async () => {
    const { through, stop, over, log } = setup({ getUpdates: [[update(1)], refused(401, 'Unauthorized'), refused(404, 'Not Found'), []] });
    await through;
    expect(log).toEqual([expect.stringContaining('Telegram does not answer'), 'Telegram answers again.']);
    stop();
    await over;
  });

  it('begins to doubt it anew each time, however often it was wrong before', async () => {
    const wrong = [refused(401, 'Unauthorized'), []];
    const { through, stop, over, log } = setup({ getUpdates: [[update(1)], ...wrong, ...wrong, ...wrong] }, undefined, 40, 60);
    await through;
    expect(log.filter((line) => line === 'Telegram answers again.')).toHaveLength(3);
    stop();
    await over;
  });

  it('begins to doubt it anew after an outage, too: what lies in between says nothing about the token', async () => {
    const { through, stop, over, log } = setup({ getUpdates: [[update(1)], refused(401, 'Unauthorized'), away, refused(401, 'Unauthorized'), []] }, undefined, 40, 60);
    await through;
    expect(log.at(-1)).toBe('Telegram answers again.');
    stop();
    await over;
  });

  it('can be told to stop at any moment', async () => {
    const pausing = setup({ getMe: [refused(429, 'Too Many Requests', { retry_after: 3600 })] });
    await new Promise((ok) => setTimeout(ok, 20));
    pausing.stop();
    await pausing.over;
    expect(pausing.asked).toEqual([['getMe']]);
    // Nothing was fetched, so there is nothing to confirm.
    const idle = setup({});
    await idle.through;
    idle.stop();
    await idle.over;
    expect(idle.asked.filter(([method]) => method === 'getUpdates')).toHaveLength(1);
  });
});
