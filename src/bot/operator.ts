// Tells whoever runs the bot when something breaks, in their own Telegram chat. The same trouble
// is reported at most once an hour. Neither the chat nor the log says who was affected.

/** An error without what could point at a person: addresses, transactions and Telegram numbers. */
export const anonymous = (text: string): string => text.replace(/0x[0-9a-fA-F]{8,}/g, '0x…').replace(/\d{6,}/g, '…');

/**
 * What an error says. Why a connection was lost stands one level deeper: Node calls that `cause`,
 * the Telegram library `error`. Only its code is taken, because its text may hold the bot's token.
 */
export function reasonOf(e: unknown): string {
  if (!(e instanceof Error)) return e === undefined ? '' : String(e);
  const { cause, error } = e as { cause?: { code?: unknown }; error?: { code?: unknown } };
  const code = (cause ?? error)?.code;
  return typeof code === 'string' ? `${e.message} (${code})` : e.message;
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
