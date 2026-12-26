// Whether the phone has a line: when the browser is believed, when it is not, and who asks again once there is one.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Line = typeof import('../miniapp/src/line.js');

/** The browser around it: what it says about the line, whether the app's own address answers, and the screen. */
function around() {
  const win = new EventTarget();
  const it = { onLine: true, answers: true, asked: 0, screen: '', aloud: '' };
  const cut = { classList: { add: () => undefined }, remove: () => (it.screen = '') };
  const screen = { insertAdjacentHTML: (_: string, html: string) => (it.screen = html) };
  vi.stubGlobal('window', win);
  vi.stubGlobal('navigator', { get onLine() { return it.onLine; }, language: 'en' });
  vi.stubGlobal('location', { pathname: '/app/' });
  vi.stubGlobal('document', {
    querySelector: (what: string) => (what === '.screen' ? screen : it.screen ? cut : null),
  });
  vi.doMock('../miniapp/src/marks.js', () => ({ aloud: (x: string) => void (it.aloud = x), bound: (x: string) => x, icon: () => '' }));
  vi.stubGlobal('fetch', async (path: string) => {
    it.asked += 1;
    if (path !== '/app/' || !it.answers) throw new TypeError('Failed to fetch');
    return {};
  });
  const says = async (what: 'online' | 'offline', answers: boolean) => {
    Object.assign(it, { onLine: what === 'online', answers });
    win.dispatchEvent(new Event(what));
    await vi.advanceTimersByTimeAsync(0);
  };
  return { it, says };
}

describe('the line', () => {
  let line: Line;
  let world: ReturnType<typeof around>;
  beforeEach(async () => {
    vi.useFakeTimers();
    vi.resetModules();
    world = around();
    line = await import('../miniapp/src/line.js');
    line.watchLine();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    vi.doUnmock('../miniapp/src/marks.js');
  });

  it('is not called gone when the browser says so and the app\'s own address answers all the same', async () => {
    await world.says('offline', true);
    expect([line.lineIsGone(), world.it.screen, line.cutNote(), world.it.asked]).toEqual([false, '', '', 1]);
  });

  it('is gone when nobody answers either: every screen says so, and it is said aloud once', async () => {
    await world.says('offline', false);
    expect(line.lineIsGone()).toBe(true);
    expect(world.it.screen).toContain('You are offline');
    expect(line.cutNote()).toBe(world.it.screen);
    expect(world.it.aloud).toBe('You are offline');
    world.it.aloud = '';
    await vi.advanceTimersByTimeAsync(20_000);
    expect([world.it.aloud, line.lineIsGone()]).toEqual(['', true]);
  });

  it('is looked for as long as it is gone, also when the browser does not say that it is back', async () => {
    await world.says('offline', false);
    const asked = world.it.asked;
    await vi.advanceTimersByTimeAsync(8_100);
    expect(world.it.asked).toBe(asked + 2);
    world.it.answers = true;
    await vi.advanceTimersByTimeAsync(4_000);
    expect([line.lineIsGone(), line.cutNote()]).toEqual([false, '']);
    const last = world.it.asked;
    // From here on nobody asks any more.
    await vi.advanceTimersByTimeAsync(60_000);
    expect(world.it.asked).toBe(last);
    // The word on it goes when it has faded out.
    expect(world.it.screen).toBe('');
  });

  it('once it is back, whoever is still there asks again, each time, and nobody else', async () => {
    const heard: string[] = [];
    let open = true;
    line.whenBack(() => open, () => heard.push('open'));
    line.whenBack(() => false, () => heard.push('closed'));
    await world.says('offline', false);
    expect(heard).toEqual([]);
    await world.says('online', true);
    expect(heard).toEqual(['open']);
    await world.says('offline', false);
    await world.says('online', true);
    expect(heard).toEqual(['open', 'open']);
    open = false;
    await world.says('offline', false);
    await world.says('online', true);
    expect(heard).toEqual(['open', 'open']);
  });

  it('is believed to be back after three questions when only the app\'s own address stays silent', async () => {
    let again = 0;
    line.whenBack(() => true, () => (again += 1));
    await world.says('offline', false);
    await world.says('online', false);
    expect(line.lineIsGone()).toBe(true);
    await vi.advanceTimersByTimeAsync(1_000);
    expect([line.lineIsGone(), again]).toEqual([true, 0]);
    await vi.advanceTimersByTimeAsync(1_000);
    expect([line.lineIsGone(), again]).toEqual([false, 1]);
  });

  it('that was gone before the app was opened is noticed, too', async () => {
    vi.resetModules();
    Object.assign(world.it, { onLine: false, answers: false });
    const other: Line = await import('../miniapp/src/line.js');
    other.watchLine();
    await vi.advanceTimersByTimeAsync(0);
    expect(other.lineIsGone()).toBe(true);
  });
});
