// What people see of the bot besides its messages: what they read before they press Start, its picture, the
// list of commands, and the button next to the message box.
import { Bot, InputFile } from 'grammy';
import { existsSync } from 'node:fs';
import type { Lang } from '../core/lang.js';
import { insist, isRefusal } from './outbox.js';
import type { Records, UserRecord } from './records.js';
import { WORDS } from './texts.js';
import { Gate } from './turns.js';

const walletButton = (lang: Lang, url: string) => ({ type: 'web_app' as const, text: WORDS[lang].profile.menuButton, web_app: { url: `${url}/` } });

interface ButtonOptions {
  /** Where the button leads: only into Telegram itself. Otherwise it is the list of commands, which needs no words. */
  beside?: string;
  /** Lets the messages of others go first. */
  gate: Gate;
  /** Runs this when it is that person's turn. */
  inTurn: (id: number, job: () => Promise<void>) => Promise<void>;
}

export function walletButtons({ api }: Pick<Bot, 'api'>, store: Records, { beside, gate, inTurn }: ButtonOptions) {
  /**
   * It speaks the person's language too. Until then it is the one that every chat has, in English, see `setProfile`.
   * One of its own opens the address it was made with, so it is made anew when the bot has moved. `was`: what this chat
   * had. For somebody who is forgotten, and where the screens open in the browser by now, it goes back to that of a stranger.
   */
  const nameWalletButton = async (id: number, was: Pick<UserRecord, 'buttonLang' | 'buttonUrl'>): Promise<void> => {
    const url = beside;
    if (!url || !store.has(id)) {
      if (was.buttonLang) await api.setChatMenuButton({ chat_id: id });
      if (store.has(id) && was.buttonLang) store.update(id, (x) => void Object.assign(x, { buttonLang: undefined, buttonUrl: undefined }));
      return;
    }
    const { lang = 'en' } = store.user(id);
    if (was.buttonLang ? was.buttonLang === lang && was.buttonUrl === url : lang === 'en') return;
    await api.setChatMenuButton({ chat_id: id, menu_button: walletButton(lang, url) });
    store.update(id, (x) => void Object.assign(x, { buttonLang: lang, buttonUrl: url }));
  };
  /**
   * The same for everybody whose button still opens an address that the bot has left, whether they write or not.
   * Rejects when Telegram did not answer. Whoever has closed the chat gets theirs once they write again.
   */
  const moved = async (): Promise<void> => {
    for (const { id, buttonLang, buttonUrl, blocked } of store.users()) {
      if (!buttonLang || buttonUrl === beside || blocked) continue;
      await gate.pass(false);
      // In their turn, and as they are by then: they may just have chosen another language, or be forgotten.
      await inTurn(id, () => insist(() => nameWalletButton(id, store.user(id)), false)).catch((e) => {
        if (!isRefusal(e)) throw e;
      });
    }
  };

  return { nameWalletButton, moved };
}

/** What a bot can be asked in besides its own chat, and in topics. This one has no answers there, and would seem to be broken. */
const UNUSED = { can_join_groups: false, supports_inline_queries: false, supports_guest_queries: false, can_connect_to_business: false, has_topics_enabled: false };

/**
 * What people read before they press Start, the command list, and the button next to the message
 * box, in both languages. `picture`: a JPG file for a bot that has no picture yet. One that whoever
 * runs the bot has chosen stays, and without the file there is none. Throws if a part could not be set; the others are set all the same,
 * and only what is still missing is set when it is called again. `inside`: the phone screens open
 * inside Telegram, at this address.
 */
export async function setProfile({ api }: Pick<Bot, 'api'>, inside?: string, picture?: string): Promise<void> {
  /** Telegram lets these be changed only now and then. So what is right already is left alone. */
  const make = (wanted: unknown, now: () => Promise<unknown>, set: () => Promise<unknown>) => async () => {
    if (JSON.stringify(await now()) !== JSON.stringify(wanted)) await set();
  };
  const parts: Array<() => Promise<unknown>> = [];
  for (const [lang, language_code] of [['en', undefined], ['ko', 'ko']] as const) {
    const { short, about, commands } = WORDS[lang].profile;
    const list = Object.entries(commands).map(([command, description]) => ({ command, description }));
    parts.push(
      make(list, () => api.getMyCommands({ language_code }), () => api.setMyCommands(list, { language_code })),
      make({ short_description: short }, () => api.getMyShortDescription({ language_code }), () => api.setMyShortDescription(short, { language_code })),
      make({ description: about }, () => api.getMyDescription({ language_code }), () => api.setMyDescription(about, { language_code })),
    );
  }
  const button = inside ? walletButton('en', inside) : { type: 'commands' as const };
  parts.push(make(button, () => api.getChatMenuButton(), () => api.setChatMenuButton({ menu_button: button })));
  parts.push(async () => {
    const now = await api.getMe();
    if (Object.keys(UNUSED).some((x) => now[x as keyof typeof UNUSED])) await api.setMySettings(UNUSED);
  });
  if (picture && existsSync(picture)) {
    parts.push(async () => {
      const { id } = await api.getMe();
      if ((await api.getUserProfilePhotos(id, { limit: 1 })).total_count === 0) await api.setMyProfilePhoto({ type: 'static', photo: new InputFile(picture) });
    });
  }
  const failed: unknown[] = [];
  // One after another: sent at the same moment, Telegram kept the texts but lost the list.
  for (const part of parts) await part().catch((e) => failed.push(e));
  if (failed.length) throw failed[0];
}
