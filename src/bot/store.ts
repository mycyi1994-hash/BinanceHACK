// The bot server's memory: everything in one JSON file, with the see-only keys encrypted in it.
// A file is enough for one server; the same interface can sit on a database later.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'node:crypto';
import { closeSync, copyFileSync, existsSync, fsyncSync, mkdirSync, openSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { type Data, Records } from './records.js';

/**
 * Encrypts small secrets at rest with AES-256-GCM. The key is either 32 random bytes in base64,
 * or any phrase of 20 characters or more (stretched into a key), so that it can be typed straight
 * into a host's settings page without running a command first.
 */
export class Sealer {
  private key: Buffer;
  constructor(secret?: string) {
    if (!secret) {
      this.key = randomBytes(32);
      return;
    }
    const raw = Buffer.from(secret, 'base64');
    const isBase64Key = raw.length === 32 && raw.toString('base64').replace(/=+$/, '') === secret.trim().replace(/=+$/, '');
    if (isBase64Key) this.key = raw;
    else if (secret.length >= 20) this.key = scryptSync(secret, 'anomapay-telegram-bot/data-key', 32);
    else throw new Error('DATA_KEY must be 32 random bytes in base64, or any phrase of 20 characters or more');
  }
  seal(plain: string): string {
    const iv = randomBytes(12);
    const c = createCipheriv('aes-256-gcm', this.key, iv);
    const body = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
    return Buffer.concat([iv, c.getAuthTag(), body]).toString('base64');
  }
  /** Was this sealed with the same key? */
  fits(sealed: string): boolean {
    try {
      this.open(sealed);
      return true;
    } catch {
      return false;
    }
  }
  open(sealed: string): string {
    const raw = Buffer.from(sealed, 'base64');
    const d = createDecipheriv('aes-256-gcm', this.key, raw.subarray(0, 12));
    d.setAuthTag(raw.subarray(12, 28));
    return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString('utf8');
  }
}

/** How long changes are gathered before they are written. */
const GATHER_MS = 200;

export class Store extends Records {
  private timer?: ReturnType<typeof setTimeout>;
  /** Told when the disk does not take what is to be written. It is tried again with the next change. */
  onTrouble: (error: unknown) => void = (e) => console.error('not saved:', e);

  constructor(private file?: string) {
    super();
    if (!file) return;
    mkdirSync(dirname(file), { recursive: true });
    this.data = read(file) ?? this.data;
    // Found out now rather than at the first order: this place can be written to.
    this.flush();
    copyFileSync(file, `${file}.bak`);
  }

  protected override save(): void {
    if (!this.file || this.timer) return;
    this.timer = setTimeout(() => {
      try {
        this.flush();
      } catch (e) {
        this.onTrouble(e);
      }
    }, GATHER_MS);
  }

  /**
   * Writes everything to the disk now. The new file takes the old one's place only once it is
   * complete, so a power cut leaves the one or the other, never half of one.
   */
  flush(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    if (!this.file) return;
    const tmp = `${this.file}.tmp`;
    // For this program only: the keys in it are encrypted, but who trades what is not.
    const out = openSync(tmp, 'w', 0o600);
    try {
      writeFileSync(out, JSON.stringify(this.data));
      fsyncSync(out);
    } finally {
      closeSync(out);
    }
    renameSync(tmp, this.file);
  }
}

/** The kept file, or the copy made at the last start if the file is damaged. Nothing if there never was one. */
function read(file: string): Data | undefined {
  const parse = (f: string): Data => {
    const data = JSON.parse(readFileSync(f, 'utf8')) as Data;
    if (!data?.users || !data.orders) throw new Error('not a file of this bot');
    return data;
  };
  if (!existsSync(file)) return undefined;
  try {
    return parse(file);
  } catch (e) {
    try {
      const older = parse(`${file}.bak`);
      console.error(`${file} is damaged (${String(e)}). Going on with the copy from the last start.`);
      renameSync(file, `${file}.damaged`);
      return older;
    } catch {
      // An empty memory written over a damaged one would lose everybody for good.
      throw new Error(`${file} is damaged (${String(e)}), and there is no usable copy. Repair it or move it away, then start again.`);
    }
  }
}
