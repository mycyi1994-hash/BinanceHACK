// Tells whoever runs the bot when something breaks, in their own Telegram chat. The same trouble
// is reported at most once an hour. Neither the chat nor the log says who was affected.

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
  const said = e.message.split('\n', 1)[0];
  let x: Deeper | undefined = e as Deeper;
  for (let depth = 0; x && depth < 6; depth++, x = x.cause ?? x.error) {
    const why = typeof x.code === 'string' ? x.code : typeof x.status === 'number' ? String(x.status) : undefined;
    if (why) return said.includes(why) ? said : `${said} (${why})`;
  }
  return said;
}

const HOUR_MS = 3600_000;

export class Operator {
  /** When each trouble may be told again. */
  private again = new Map<string, number>();
  constructor(
    private chatId: number | undefined,
    private send: (chatId: number, text: string) => Promise<unknown>,
    private now: () => number = Date.now,
  ) {}

  is(userId: number): boolean {
    return this.chatId === userId;
  }

  /** The first word after the start shows that reports arrive. If it does not, the log says so. */
  async greet(): Promise<void> {
    if (this.chatId === undefined) return;
    await this.send(this.chatId, '✅ The bot is running. When something breaks, it tells you here.').catch((e) =>
      console.error(`Reports to OPERATOR_CHAT_ID do not arrive (${anonymous(reasonOf(e))}). Open the bot in Telegram and press Start there.`),
    );
  }

  /** `what`: a short name for the trouble; `detail`: the error, cut short for the chat. */
  report(what: string, detail?: unknown): void {
    const text = anonymous(reasonOf(detail));
    console.error(`${what}${text ? `: ${text}` : ''}`);
    if (this.chatId === undefined || this.now() < (this.again.get(what) ?? 0)) return;
    this.again.set(what, this.now() + HOUR_MS);
    const clean = text.replace(/[<>&]/g, ' ').slice(0, 500);
    // One that did not get through does not count as told.
    void this.send(this.chatId, `⚠️ ${what}${clean ? `\n${clean}` : ''}`).catch(() => this.again.set(what, this.now() + HOUR_MS / 60));
  }
}
