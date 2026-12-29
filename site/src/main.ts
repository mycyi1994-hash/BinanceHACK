import './style.css';
import { bound, icon, layOnTop, mayTurn, tears } from '../../miniapp/src/marks';
import { LANG_KEY, LOCKED_KEY, SEED_KEY, keptCrowd, memory } from '../../miniapp/src/memory';
import { pressAsElsewhere } from '../../miniapp/src/touch';
import { coinOf, quantity } from '../../src/core/coins';
import type { Leg } from '../../src/core/config';
import { CrowdReader, type Mark, isOfToday } from '../../src/core/crowd';
import { pad } from '../../src/core/format';
import { textOf } from '../../src/core/html';
import type { Lang } from '../../src/core/lang';
import type { Step } from '../../src/core/trail';
import { Chat, live, still } from './chat';
import { uncoverAll } from './message';
import { type Bot, START, chain, exampleSlip, fallText, fewOthers, film, hiding, page, slip, today } from './page';
import { Stranger } from './stranger';
import { SITE } from './texts';

const root = document.documentElement;
const el = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const setting = document.querySelector<HTMLMetaElement>('meta[name=bot]')!;
const bot: Bot = { on: setting.content === 'yes', link: setting.dataset.link! };
const crowd = new CrowdReader(chain, { keep: keptCrowd, onCount: () => tell() });
let lang: Lang = root.lang === 'ko' ? 'ko' : 'en';
/** There from the first drawing on. */
let chat: Chat;
let marks: Mark[] | undefined;
/** Where the slider stands, and whether somebody has moved it. */
let others = START;
let taken = false;

const clock = (at: number, seconds = false) => {
  const d = new Date(at);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}${seconds ? `:${pad(d.getSeconds())}` : ''}`;
};
/** "3 USDT", "742,500 PEPE". */
const leg = (l: Leg | undefined) => (l ? quantity(l.amount, coinOf(l.symbol, lang)) : '');

const written = new WeakMap<Element, string>();
/** Writes something into a place, unless it stands there already: names come in one by one, and somebody may be marking a number just then. */
function write(id: string, html: string): void {
  const place = el(id);
  if (written.get(place) === html) return;
  written.set(place, html);
  place.innerHTML = html;
}

/** Moves the thumb of a switch and tells which side it is on. */
function slide(seg: HTMLElement, to: string): void {
  seg.dataset.at = to;
  for (const b of seg.querySelectorAll('button')) b.setAttribute('aria-pressed', String(b.dataset.at === to));
}
function onSwitch(id: string, act: (at: string) => void): void {
  const seg = el(id);
  seg.onclick = (e) => {
    const b = (e.target as Element).closest('button');
    if (!b) return;
    slide(seg, b.dataset.at!);
    act(b.dataset.at!);
  };
}

// ---------- the first screen ----------

/** So long the glass takes to fall over the chat, and a breath more (milliseconds). See `--t-glass`. */
const FALLS_MS = 900;
let falls: ReturnType<typeof setTimeout> | undefined;
/** The other side of the page as everybody else sees it: struck out, line by line. */
function shut(on: boolean): void {
  clearTimeout(falls);
  if (on) {
    chat.others();
    // On a phone the chat would be out of the window before the glass has fallen, and that is what the press was for.
    falls = setTimeout(showSlip, still.matches ? 0 : FALLS_MS);
  }
  slide(el('eyes'), on ? '1' : '0');
  el('in').classList.toggle('shut', on);
  el('own').innerHTML = bound(SITE[lang].hero[on ? 'shut' : 'own']);
  // Nothing on that side can be pressed while it is struck out; a press opens it again.
  for (const part of ['log', 'guide', 'chips', 'ask']) el(part).inert = on;
}

// Whoever has begun to scroll by then goes where they want.
for (const by of ['wheel', 'touchmove']) addEventListener(by, () => clearTimeout(falls), { passive: true });

/** On a phone what gets out stands below the chat. Whoever looks at the other side now came to see that, so it is brought into the window. */
function showSlip(): void {
  if (!tradesOf(chat).length) return;
  // The place itself, not the slip: that one may still be on its way down out of the wall.
  const place = el('slips');
  const { top, bottom } = place.getBoundingClientRect();
  if (top < 0 || bottom > innerHeight) place.scrollIntoView({ block: 'center', behavior: still.matches ? 'instant' : 'smooth' });
}

/** Another slip of paper comes out. The older ones stay underneath. */
function print(step: Step, isNew = true): void {
  const w = SITE[lang].hero;
  const slips = el('slips');
  // Whichever page of the older one was on top: under a new slip it is the black one again.
  const turned = slips.querySelector<HTMLButtonElement>('.twice[data-at="1"] .apart[data-at="0"]');
  if (turned) layOnTop(turned);
  const below = el('seen');
  const stood = below.getBoundingClientRect().top;
  slips.insertAdjacentHTML('beforeend', slip(lang, { time: clock(step.at, true), note: isNew ? w.now : '', paid: leg(step.paid), got: leg(step.got) }));
  while (slips.children.length > 3) slips.firstElementChild!.remove();
  el('outcap').innerHTML = bound(w.outYours);
  el('outnote').innerHTML = `<a href="#seen">${bound(w.found)}${icon('down', 16)}</a>`;
  // On a phone there was no room for it so far. What stands below makes way for it, instead of being somewhere else at once.
  const down = below.getBoundingClientRect().top - stood;
  if (isNew && down > 1 && !still.matches) below.animate([{ transform: `translateY(${-down}px)` }, {}], { duration: 550, easing: way('--comes') });
  // "Just now" is true for a minute.
  const now = slips.lastElementChild!.querySelector('small');
  setTimeout(() => now?.remove(), 60_000);
}

// The same as in the app: a press on the line that looks out from behind another page lays its own one on top.
document.addEventListener('click', (e) => {
  const strip = (e.target as Element).closest<HTMLButtonElement>('button.apart');
  if (strip && mayTurn()) layOnTop(strip);
});

const tradesOf = (c: Chat): Step[] => (c.book?.trail ?? []).filter((s) => s.kind === 'trade');

/** `before`: the page is drawn in another language, and whoever has traded already keeps all of it. */
function newChat(before?: Chat): void {
  /** What came out of the last trade that has a slip. The trade itself may have been moved back by some weeks since. */
  let last: Leg | undefined;
  /** Gives every trade its slip that has none yet. */
  const printed = (isNew: boolean) => {
    const trades = tradesOf(chat);
    for (const trade of trades.slice(last ? trades.findIndex((t) => t.got === last) + 1 : 0).slice(-3)) print(trade, isNew);
    last = trades.at(-1)?.got;
  };
  chat = new Chat({ log: el('log'), guide: el('guide'), chips: el('chips'), prices: el('prices') }, lang, crowd, bot.on ? bot.link.replace(/\?.*/, '') : undefined, () => {
    printed(true);
    el('fall').innerHTML = fallText(lang, chat.falls);
    if (chat.book) stranger.traded(chat.book, chat.rates, clock);
  }, before);
  printed(false);
  void chat.start();
}

/** Up to the chat, which is opened if it was struck out. */
function toChat(): void {
  shut(false);
  // Whoever goes by keyboard comes along. To the window, not to the field in it: that would open the keyboard of a phone.
  const chat = el('try');
  chat.tabIndex = -1;
  chat.focus({ preventScroll: true });
  el('in').scrollIntoView();
}
const stranger = new Stranger(live, () => {
  toChat();
  void chat.say(SITE[lang].chat.first[0]);
}, drawLater);

// ---------- the film ----------

/** Higher than wide, as a phone is held. */
const upright = matchMedia('(orientation: portrait) and (max-width: 700px)');
/** Lays the film over the page. Nothing of it is loaded before somebody asks for it. */
function showFilm(play: boolean): void {
  const cinema = document.createElement('dialog');
  cinema.className = 'cinema';
  cinema.setAttribute('aria-label', SITE[lang].film.name);
  cinema.innerHTML = film(lang);
  cinema.onclick = (e) => {
    if (e.target === cinema || (e.target as Element).closest('button')) cinema.close();
  };
  cinema.onclose = () => cinema.remove();
  document.body.append(cinema);
  cinema.showModal();
  const video = cinema.querySelector('video')!;
  const spoken = cinema.querySelector<HTMLElement>('.spoken')!;
  // On a phone held upright the film is so low that its subtitles would lie over what it shows. There they stand below it, unless it fills the screen.
  let full = false;
  const inside = (): TextTrackMode => (upright.matches && !full ? 'hidden' : 'showing');
  // Which subtitles are meant stands in the page. Safari shows them only to whoever has asked for subtitles everywhere, unless it is told once the film is there.
  const tracks = [...video.querySelectorAll('track')];
  const say = () => (spoken.textContent = tracks.flatMap(({ track: t }) => (t.mode === 'hidden' ? [...(t.activeCues ?? [])] : [])).map((c) => (c as VTTCue).text).join(' '));
  const choose = () => {
    for (const t of tracks) t.track.mode = t.default ? inside() : 'disabled';
    say();
  };
  video.addEventListener('loadedmetadata', choose, { once: true });
  for (const { track } of tracks) track.oncuechange = say;
  const fills = (yes: boolean) => () => {
    full = yes;
    choose();
  };
  // An iPhone has words of its own for that.
  video.addEventListener('fullscreenchange', () => fills(document.fullscreenElement === video)());
  video.addEventListener('webkitbeginfullscreen', fills(true));
  video.addEventListener('webkitendfullscreen', fills(false));
  upright.onchange = choose;
  if (play) void video.play().catch(() => undefined);
}

// ---------- how well hidden ----------

const coinsOf = (box: ParentNode) => [...box.querySelectorAll<SVGElement>('.all circle')];
/** Where a coin is at this moment, also on its way. */
const placeOf = (coin: SVGElement): string => getComputedStyle(coin).transform;
/** Each of them costs a slow laptop time in every frame. */
const canMove = (coins: SVGElement[]) => !still.matches && coins.length <= 200;

/** One of the movements that the style sheet has a name for. */
const way = (name: '--comes' | '--quick'): string => getComputedStyle(document.documentElement).getPropertyValue(name);

/** Another crowd instead of the one that lies there. Whoever was in it moves over, and who is new comes in: so one can see what waiting does. */
function deal(svg: string): void {
  const box = el('crowd');
  const were = coinsOf(box).map(placeOf);
  box.innerHTML = svg;
  const coins = coinsOf(box);
  if (!were.length || !canMove(coins)) return;
  const mine = were.pop()!;
  coins.forEach((c, i) => {
    const from = i === coins.length - 1 ? mine : were[i];
    c.animate([from ? { transform: from } : { transform: `${c.style.transform} scale(0)` }, {}], { duration: 350, delay: from ? 0 : Math.min(120, 15 * (i - were.length)), easing: way('--comes'), fill: 'backwards' });
  });
}

/** "Which one is you?" is no question for somebody who has kept an eye on the lime one. So all of them change places, three times over. */
function shuffle(): void {
  const coins = coinsOf(el('crowd')).map((c) => ({ c, places: [placeOf(c)] }));
  for (let turn = 0; turn < 3; turn++) {
    const free = coins.map(({ c }) => c.style.transform);
    for (const { c, places } of coins) places.push((c.style.transform = free.splice(Math.floor(Math.random() * free.length), 1).join('')));
  }
  if (canMove(coins.map(({ c }) => c))) coins.forEach(({ c, places }) => c.animate(places.map((transform) => ({ transform, easing: way('--quick') })), { duration: 1_050, delay: 180, fill: 'backwards' }));
}

/**
 * Somebody turns a wheel, draws with a finger or presses something: they look. A screen reader brings the page along
 * without any of that, and what changes while it is being read out makes no sense.
 */
let looks = false;
for (const by of ['wheel', 'touchmove', 'pointerdown']) addEventListener(by, () => (looks = true), { once: true, passive: true });

/**
 * The first time that part comes into view the others come in by themselves, one after the other, until
 * there are enough of them. It stops as soon as somebody takes the slider.
 */
function walkSlider(): void {
  const slider = el<HTMLInputElement>('others');
  const go = (at: number) => {
    if (!slider.isConnected || taken || still.matches) return;
    others = at;
    slider.value = String(at);
    measure();
    if (at < START) setTimeout(go, 620, at + 1);
  };
  new IntersectionObserver((seen, me) => {
    if (!seen[0]?.isIntersecting) return;
    me.disconnect();
    if (looks) go(0);
  }, { threshold: 1 }).observe(slider);
}
/** From here on the visitor moves it, and what it says is read out as well. */
function take(): void {
  taken = true;
  el('verdict').setAttribute('aria-live', 'polite');
}

function measure(): void {
  const h = hiding(lang, others);
  const slider = el<HTMLInputElement>('others');
  el('since').innerHTML = h.since;
  slider.setAttribute('aria-valuetext', textOf(h.since));
  slider.style.setProperty('--at', String(others / Number(slider.max)));
  el('verdict').innerHTML = h.say;
  el('meter').dataset.level = h.level;
  deal(h.crowd);
  el('dots').innerHTML = h.dots;
}

/** The page is drawn with the numbers of an earlier day, until those of today are known. */
function showToday(): void {
  write('today', today(lang, marks));
  write('few', fewOthers(lang, marks));
}

// ---------- drawing the page ----------

/** The bars of a part further down are drawn as soon as its first edge shows. */
const inView = new IntersectionObserver((all) => {
  for (const e of all) if (e.isIntersecting) {
    e.target.classList.add('draw');
    inView.unobserve(e.target);
  }
});
function drawLater(): void {
  for (const part of document.querySelectorAll('.answer.hidden, .who tr:last-child, .notes')) inView.observe(part);
}

/** Is there a wallet of the app in this browser? Only whether, never what. */
const hasWallet = () => [SEED_KEY, LOCKED_KEY].some((key) => memory.get(key) !== null);

/** Have the buttons of the first screen gone out of sight, up under the bar? From there on the bar has them. */
const past = new IntersectionObserver(([ways]) => ways && el('bar').classList.toggle('past', !ways.isIntersecting && ways.boundingClientRect.top < innerHeight / 2), { rootMargin: '-56px 0px 0px' });

/** Of what opens over the page from a button. An older browser cannot do that, and has it in the page. */
const isOpen = (box: HTMLElement) => 'popover' in box && box.matches(':popover-open');

/** Where more of a box can be scrolled to, its edge fades out. */
function fade(box: HTMLElement, across: boolean): void {
  const tell = () => {
    const [at, room, all] = across ? [box.scrollLeft, box.clientWidth, box.scrollWidth] : [box.scrollTop, box.clientHeight, box.scrollHeight];
    box.classList.toggle('before', at > 2);
    box.classList.toggle('after', at + room < all - 2);
  };
  box.onscroll = tell;
  new ResizeObserver(tell).observe(box);
  new MutationObserver(tell).observe(box, { childList: true, subtree: true, attributeFilter: ['open'] });
}

function begin(): void {
  el('have').classList.toggle('gone', !hasWallet());
  past.disconnect();
  past.observe(document.querySelector('.hero .ways')!);
  el('back').onclick = toChat;
  fade(el('log'), false);
  fade(el('chips'), true);

  // In a narrow window the links open from a button, right below it.
  const links = el('links');
  el('menu').onclick = () => links.style.setProperty('--y', `${el('menu').getBoundingClientRect().bottom + 6}px`);
  links.onclick = () => {
    if (isOpen(links)) links.hidePopover();
  };

  onSwitch('eyes', (at) => shut(at === '1'));
  for (const way of document.querySelectorAll<HTMLAnchorElement>('a.film'))
    way.onclick = (e) => {
      e.preventDefault();
      showFilm(true);
    };
  // In braces: a handler that hands back `false` would call off the click, and with it the sending of the form.
  el('try').onclick = () => {
    if (el('in').classList.contains('shut')) shut(false);
  };
  el('again').onclick = () => {
    el('slips').innerHTML = exampleSlip(lang);
    el('outcap').innerHTML = bound(SITE[lang].hero.out);
    el('outnote').textContent = '';
    stranger.forget();
    chat.stop();
    newChat();
  };
  el<HTMLFormElement>('ask').onsubmit = (e) => {
    e.preventDefault();
    const line = el<HTMLInputElement>('line');
    void chat.say(line.value);
    line.value = '';
  };
  el('lang').onclick = () => {
    lang = lang === 'ko' ? 'en' : 'ko';
    // The app, and the page on the next visit, are to open in the same language.
    memory.set(LANG_KEY, lang);
    draw();
    // Drawn anew, but whoever goes by keyboard is where they were.
    el('lang').focus({ preventScroll: true });
  };

  const slider = el<HTMLInputElement>('others');
  slider.value = String(others);
  if (taken) take();
  slider.oninput = () => {
    take();
    others = Number(slider.value);
    measure();
  };
  onSwitch('crowdeyes', (at) => {
    el('hidden').classList.toggle('others', at === '1');
    if (at === '1') shuffle();
  });
  measure();
  showToday();
  walkSlider();

  el('fall').onclick = () => {
    toChat();
    void chat.drop();
  };
  el('askbot').onclick = () => {
    toChat();
    void chat.say(SITE[lang].ask.say);
  };
  for (const b of document.querySelectorAll<HTMLButtonElement>('.notes .veil')) b.onclick = () => uncoverAll(b.closest('li')!);
  const shelf = el('shelf');
  for (const b of shelf.querySelectorAll<HTMLButtonElement>('[data-coin]'))
    b.onclick = () => {
      if (isOpen(shelf)) shelf.hidePopover();
      toChat();
      void chat.pick(b.dataset.coin!);
    };
  stranger.begin(lang);
  newChat(chat);
}

/** Draws the whole page in the language that was chosen. */
function draw(): void {
  root.lang = lang;
  document.title = SITE[lang].title;
  el('page').innerHTML = page(lang, bot);
  root.classList.remove('hold');
  begin();
}

/**
 * The page follows the size that people have set for their letters, on an iPhone up to three times the usual one. So
 * large that fewer than these fit on a line it does not get: the longest words would be torn in two.
 */
const FEWEST = 9.4;
function sizeLetters(): void {
  root.style.fontSize = '';
  const most = innerWidth / FEWEST;
  if (parseFloat(getComputedStyle(root).fontSize) > most) root.style.fontSize = `${most}px`;
}
sizeLetters();
addEventListener('resize', sizeLetters);

pressAsElsewhere();
const dark = matchMedia('(prefers-color-scheme: dark)');
dark.addEventListener('change', () => (root.dataset.theme = dark.matches ? 'dark' : 'light'));

/** The part of the page that a link leads to. What is folded up there is what the link is about, so it opens. */
function partOf(link: string): HTMLElement | null {
  const part = document.getElementById(link.slice(1));
  if (part instanceof HTMLDetailsElement) part.open = true;
  return part;
}
addEventListener('click', (e) => {
  const link = e.target instanceof Element && e.target.closest('a')?.getAttribute('href');
  if (link && link.startsWith('#')) partOf(link);
});

// It comes drawn in English already, but not for a browser that tears numbers in two.
if (lang === 'en' && el('page').childElementCount && !tears()) begin();
else draw();
// A link from outside that leads straight to the film, or to a part of the page. That part has only now been
// drawn, and its place changes once more in the first frame with the right letters. Whoever comes back or loads
// the page anew is taken by the browser to where they were, see forward.js.
if (location.hash === '#film') showFilm(false);
else if (location.hash && root.dataset.again === undefined)
  void document.fonts.ready.then(() => requestAnimationFrame(() => {
    partOf(location.hash)?.scrollIntoView({ behavior: 'instant' });
  }));

/** Shows what was counted last, unless that is not what is so today. */
function tell(): void {
  const last = crowd.marks;
  marks = last && isOfToday(last, Date.now()) ? last : undefined;
  showToday();
}
/** How many others have put money in. The bot in the chat judges by the same marks. */
const countOthers = (): Promise<unknown> => crowd.read().finally(tell);
/** Does it again and again while somebody is looking. What fails is tried again the next time. */
const every = (ms: number, job: () => Promise<unknown>) => setInterval(() => void (document.hidden || job().catch(() => undefined)), ms);
/** The first time nobody waits ten minutes for the next try. */
const firstCount = (rests: number[]): void => void countOthers().catch(() => rests.length && setTimeout(firstCount, rests[0], rests.slice(1)));
firstCount([5_000, 20_000, 60_000]);
every(600_000, countOthers);
// Whoever comes back to the page after a week must not find the count of then called the one of right now.
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  tell();
  void countOthers().catch(() => undefined);
});
// Now and then the bot looks at prices on its own, as it does on its server.
every(20_000, () => chat.tick());
