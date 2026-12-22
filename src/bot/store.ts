// The bot server's memory: everything in one JSON file, with the see-only keys encrypted in it.
// A file is enough for one server; the same interface can sit on a database later.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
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
  open(sealed: string): string {
    const raw = Buffer.from(sealed, 'base64');
    const d = createDecipheriv('aes-256-gcm', this.key, raw.subarray(0, 12));
    d.setAuthTag(raw.subarray(12, 28));
    return Buffer.concat([d.update(raw.subarray(28)), d.final()]).toString('utf8');
  }
}

export class Store extends Records {
  constructor(private file?: string) {
    super();
    if (file && existsSync(file)) this.data = JSON.parse(readFileSync(file, 'utf8')) as Data;
  }

  protected override save(): void {
    if (!this.file) return;
    mkdirSync(dirname(this.file), { recursive: true });
    const tmp = `${this.file}.tmp`;
    writeFileSync(tmp, JSON.stringify(this.data));
    renameSync(tmp, this.file);
  }
}
