// Tells whoever runs the bot when something breaks, in their own Telegram chat. The same trouble
// is reported at most once an hour. Neither the chat nor the log says who was affected.

/** An error without what could point at a person: addresses, transactions and Telegram numbers. */
export const anonymous = (text: string): string => text.replace(/0x[0-9a-fA-F]{8,}/g, '0x…').replace(/\d{6,}/g, '…');

export class Operator {
  private told = new Map<string, number>();
  constructor(
    private chatId: number | undefined,
    private send: (chatId: number, text: string) => Promise<unknown>,
    private now: () => number = Date.now,
  ) {}

  is(userId: number): boolean {
    return this.chatId === userId;
  }

  /** `what`: a short name for the trouble; `detail`: the error, cut short for the chat. */
  report(what: string, detail?: unknown): void {
    const text = anonymous(detail instanceof Error ? detail.message : detail === undefined ? '' : String(detail));
    console.error(`${what}${text ? `: ${text}` : ''}`);
    if (this.chatId === undefined || this.now() - (this.told.get(what) ?? -Infinity) < 3600_000) return;
    this.told.set(what, this.now());
    const clean = text.replace(/[<>&]/g, ' ').slice(0, 300);
    void this.send(this.chatId, `⚠️ ${what}${clean ? `\n${clean}` : ''}`).catch(() => undefined);
  }
}
