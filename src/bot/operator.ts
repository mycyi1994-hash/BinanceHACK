// Tells whoever runs the bot when something breaks, in their own Telegram chat and in the language they
// have chosen there. The log is in English. The same trouble is reported at most once an hour. Neither
// the chat nor the log says who was affected.
import type { Lang } from '../core/lang.js';
import { endInKorean, inKorean } from './operator-ko.js';

/** An error without what could point at a person: addresses, transactions and Telegram numbers. */
export const anonymous = (text: string): string => text.replace(/0x[0-9a-fA-F]{8,}/g, '0x…').replace(/\d{6,}/g, '…');

interface Deeper {
  code?: unknown;
  status?: unknown;
  cause?: Deeper;
  error?: Deeper;
}

/**
 * What an error says, in one line. Those of viem go on for pages: the whole question, with every
 * address it was about. Why a connection was lost stands deeper down: Node calls that `cause`, the
 * Telegram library `error`. Only a code or a status is taken from there, because the text may hold
 * the bot's token.
 */
export function reasonOf(e: unknown): string {
  if (!(e instanceof Error)) return e === undefined ? '' : String(e);
  const said = e.message.replace(/\n[^]*/, '');
  let x: Deeper | undefined = e as Deeper;
  for (let depth = 0; x && depth < 6; depth++, x = x.cause ?? x.error) {
    const why = typeof x.code === 'string' ? x.code : typeof x.status === 'number' ? String(x.status) : undefined;
    if (why) return said.includes(why) ? said : `${said} (${why})`;
  }
  return said;
}

const HOUR_MS = 3600_000;

/** In the language of whoever runs the bot. In both while the bot does not know it: they have not pressed Start yet, or it has lost its memory. */
const inTheirs = (lang: Lang | undefined, ko: string | undefined, en: string): string => (!ko || lang === 'en' ? en : lang === 'ko' ? ko : `${ko}\n\n${en}`);

/** What a start says. An empty memory and an end that was none are the two things nobody would notice otherwise. */
function greeting(cutOff: boolean, people: number, accounts: number, lang: Lang): string {
  if (lang === 'ko') {
    if (!people) return '⚠️ 봇이 켜졌는데 아는 사람이 없습니다. 처음 켠 것이라면 맞습니다. 전에 쓰던 사람들이 있었다면 데이터 볼륨이 빠진 것입니다. 호스트에서 볼륨을 /data에 다시 연결하고 봇을 다시 시작하세요. 사람들의 돈은 그대로입니다.';
    const knows = `아는 사람 ${people}명, 그중 계좌가 있는 사람 ${accounts}명.`;
    return cutOff ? `⚠️ 봇이 다시 켜졌습니다. 앞서 스스로 끝난 것이 아니라 갑자기 꺼졌습니다. 메모리가 모자랐거나 호스트가 껐을 수 있습니다. ${knows} 자주 보이면 호스트에서 메모리를 확인하세요.` : `✅ 봇이 켜졌습니다. ${knows} 문제가 생기면 여기로 알려 드립니다.`;
  }
  if (!people) return '⚠️ The bot is running and knows nobody. On its very first start that is right. If people have used it before, its volume is missing: at your host, connect it to /data again and restart. Nobody’s money is touched.';
  const knows = people === 1 ? `It knows one person, ${accounts ? 'who has an account' : 'who has no account yet'}.` : `It knows ${people} people, ${accounts} of them with an account.`;
  return cutOff ? `⚠️ The bot is running again. It had been cut off: killed by the host, or short of memory. ${knows} If you read this often, look at the memory at your host.` : `✅ The bot is running. ${knows} When something breaks, it tells you here.`;
}

/** Why the bot ends. Which language to speak stands in the file that may be what is wrong, so it is told in both. */
export const farewell = (why: string): string =>
  `❌ 봇이 멈췄습니다. 몇 분 안에 다시 켜졌다는 말이 없으면 호스트에서 봇을 확인하세요.\n${endInKorean(why)}\n\nThe bot has stopped. If it does not say within a few minutes that it is running again, look at it at your host.\n${why}`;

export class Operator {
  /** When each trouble may be told again. */
  private again = new Map<string, number>();
  /** What was told and is not over yet, as far as anybody has said. */
  private open = new Set<string>();
  /** Trouble that goes on, see `lasting`. */
  private lasts = new Set<string>();
  /** How often in a row it did not get through. */
  private failed = new Map<string, number>();
  constructor(
    private chatId: number | undefined,
    private send: (chatId: number, text: string) => Promise<unknown>,
    private now: () => number = Date.now,
    private lang: () => Lang | undefined = () => 'en',
  ) {}

  is(userId: number): boolean {
    return this.chatId === userId;
  }

  /**
   * The first word after the start shows that reports arrive. If it does not, the log says so.
   * `cutOff`: the bot did not end in order before. `people`, `accounts`: whom it knows.
   */
  async greet(cutOff: boolean, people: number, accounts: number): Promise<void> {
    console.log(greeting(cutOff, people, accounts, 'en'));
    if (this.chatId === undefined) return;
    const said = (lang: Lang) => greeting(cutOff, people, accounts, lang);
    await this.send(this.chatId, inTheirs(this.lang(), said('ko'), said('en'))).catch((e) =>
      console.error(`Reports to OPERATOR_CHAT_ID do not arrive (${anonymous(reasonOf(e))}). Open the bot in Telegram and press Start there.`),
    );
  }

  /** `what`: a short name for the trouble; `detail`: the error, cut short for the chat. `aloud`: false for what only the log has to know. */
  report(what: string, detail?: unknown, aloud = true): void {
    const text = anonymous(reasonOf(detail));
    console.error(`${what}${text ? `: ${text}` : ''}`);
    if (!aloud || this.chatId === undefined || this.now() < (this.again.get(what) ?? 0)) return;
    this.again.set(what, this.now() + HOUR_MS);
    this.open.add(what);
    // One that did not get through does not count as told: it comes again after a minute, then after two, four and so on. It may have got through all the same.
    void this.send(this.chatId, `⚠️ ${this.words(what, text)}`).then(
      () => this.failed.delete(what),
      () => {
        const times = this.failed.get(what) ?? 0;
        this.failed.set(what, times + 1);
        this.again.set(what, this.now() + Math.min(HOUR_MS, (HOUR_MS / 60) * 2 ** times));
      },
    );
  }

  /** That it is over is told whenever the trouble was, however soon. `untold`: nobody could be told of it before, because it was Telegram that did not answer. */
  over(what: string, said: string, detail = '', untold = false): void {
    console.log(`${said}${detail ? `: ${detail}` : ''}`);
    if (this.chatId === undefined || !(this.open.delete(what) || untold)) return;
    void this.send(this.chatId, `✅ ${this.words(said, detail)}`).catch(() => undefined);
  }

  /** Trouble that goes on for hours is told when it begins and when it is over, and not every hour in between. `detail`: nothing while all is well. */
  lasting(what: string, detail: string | undefined, over: string): void {
    if (this.lasts.has(what) === (detail !== undefined)) return;
    if (detail === undefined) {
      this.lasts.delete(what);
      return this.over(what, over);
    }
    this.lasts.add(what);
    this.report(what, detail);
  }

  private words(what: string, detail: string): string {
    const clean = detail.replace(/[<>&]/g, ' ').slice(0, 500);
    return inTheirs(this.lang(), inKorean(what, clean), `${what}${clean ? `\n${clean}` : ''}`);
  }
}
