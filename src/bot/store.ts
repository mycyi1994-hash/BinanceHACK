// The bot server's memory: everything in one file, encrypted with DATA_KEY. A file is enough for one
// server. For a database it would take more than another class: see at the top of records.ts what the
// bot relies on.
import { createCipheriv, createDecipheriv, randomBytes, scryptSync } from 'node:crypto';
import { closeSync, copyFileSync, existsSync, fsyncSync, mkdirSync, openSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { DEFAULT_RULES } from '../core/rules.js';
import { type Data, Records } from './records.js';

/** What stands in front of a sealed text, in bytes: the salt its key was made with, a number used once, and the seal itself. */
const [SALT, ONCE, SEAL] = [16, 12, 16];

/**
 * Encrypts with AES-256-GCM. `secret` is either 32 random bytes in base64, or any phrase of 20
 * characters or more, so that it can be typed straight into a host's settings page. A phrase is
 * stretched into a key, which makes every guess at it slow, and with a salt, so that no guess serves
 * for two data files. Without a secret the key is random and gone when the program ends.
 */
export class Sealer {
  private readonly keyFor: (salt: Buffer) => Buffer;
  private salt = randomBytes(SALT);

  constructor(secret?: string) {
    const raw = secret ? Buffer.from(secret, 'base64') : randomBytes(32);
    if (!secret || (raw.length === 32 && raw.toString('base64').replace(/=+$/, '') === secret.trim().replace(/=+$/, ''))) {
      this.keyFor = () => raw;
      return;
    }
    if (secret.length < 20) throw new Error('DATA_KEY must be 32 random bytes in base64, or any phrase of 20 characters or more');
    const made = new Map<string, Buffer>();
    this.keyFor = (salt) => {
      const name = salt.toString('hex');
      const key = made.get(name) ?? scryptSync(secret, salt, 32, { N: 2 ** 16, r: 8, p: 1, maxmem: 2 ** 27 });
      made.set(name, key);
      return key;
    };
  }

  seal(plain: string): string {
    const once = randomBytes(ONCE);
    const c = createCipheriv('aes-256-gcm', this.keyFor(this.salt), once);
    const body = Buffer.concat([c.update(plain, 'utf8'), c.final()]);
    return Buffer.concat([this.salt, once, c.getAuthTag(), body]).toString('base64');
  }

  open(sealed: string): string {
    const raw = Buffer.from(sealed, 'base64');
    const salt = Buffer.from(raw.subarray(0, SALT));
    const d = createDecipheriv('aes-256-gcm', this.keyFor(salt), raw.subarray(SALT, SALT + ONCE));
    d.setAuthTag(raw.subarray(SALT + ONCE, SALT + ONCE + SEAL));
    const plain = Buffer.concat([d.update(raw.subarray(SALT + ONCE + SEAL)), d.final()]).toString('utf8');
    // A data file keeps the salt it began with. Stretching a phrase takes a moment, and each start would add another one.
    this.salt = salt;
    return plain;
  }
}

/** So long changes are gathered before they are written: this, or ten times what the last writing took. With very many people it would keep the bot from answering otherwise. */
const GATHER_MS = 200;
const REST = 10;
/** When the disk takes nothing, it is tried again after so long. */
const AGAIN_MS = 60_000;
/** What the phone wanted to say a moment before the end, or right after the start, may not have got through either. */
const OFF_BY_MS = 60_000;

export class Store extends Records {
  private timer?: ReturnType<typeof setTimeout>;
  private gather = GATHER_MS;
  /** Something was taken out that older copies on the disk still hold. */
  private outdated = false;
  /** What whoever runs the bot should know about the file as it was found. */
  readonly notice?: string;
  /** From when what was found in the file dates, and when it was found. */
  private readonly off?: [from: number, to: number];
  /** Whether the file still is this copy's. One that was stopped for a while wakes up with an old memory, and another copy may have taken over. */
  mine: () => boolean = () => true;
  /** Told when the disk does not take what is to be written. It is tried again every minute. */
  onTrouble: (error: unknown) => void = (e) => console.error('not saved:', e);
  /** Told when it does again. */
  onBetter: () => void = () => undefined;
  private refused = false;

  /**
   * `sealer`: what lies on the disk is encrypted with it, so that a copy of the disk tells nobody
   * who trades what. A bot for practice only may do without. Throws, and leaves the file as it is,
   * when what is kept there cannot be read.
   */
  constructor(private file?: string, private sealer?: Sealer) {
    super();
    if (!file) return;
    try {
      mkdirSync(dirname(file), { recursive: true });
      const kept = read(file, sealer);
      this.data = kept.data ?? this.data;
      // What an earlier version did not know yet, or kept in another form: one sum for one day.
      for (const [id, u] of Object.entries(this.data.users)) {
        // What is no entry at all must not keep the bot from starting for everybody else.
        if (typeof u !== 'object' || u === null) {
          delete this.data.users[id];
          continue;
        }
        if (typeof u.practice !== 'object' || u.practice === null) delete u.practice;
        u.rules = { ...DEFAULT_RULES, ...u.rules };
        for (const m of [u, u.practice]) if (m && !Array.isArray(m.spent)) m.spent = [];
      }
      this.notice = kept.notice;
      if (this.data.savedAt) this.off = [this.data.savedAt, Date.now()];
      // Found out now rather than at the first order: this place can be written to.
      this.flush();
      copyFileSync(file, copyOf(file));
    } catch (e) {
      // What the disk says for itself does not name the setting that is wrong.
      throw typeof (e as { code?: unknown }).code === 'string' ? new Error(`Nothing can be kept in ${file} (DATA_FILE): ${messageOf(e)}`) : e;
    }
  }

  protected override save(after = this.gather): void {
    if (!this.file || this.timer) return;
    this.timer = setTimeout(() => this.write(), after);
    this.timer.unref();
  }

  /** Brings the copy up to date that the bot goes on with when the file is damaged. A new one takes the old one's place only once it is complete. */
  copy(): void {
    if (!this.file) return;
    this.flush();
    copyFileSync(this.file, `${copyOf(this.file)}.tmp`);
    renameSync(`${copyOf(this.file)}.tmp`, copyOf(this.file));
  }

  override settle(): void {
    if (this.timer) this.write();
  }

  /** Writes down that the bot is still there, although nothing has changed. */
  stamp(): void {
    this.save();
  }

  override wasOff(at: number): boolean {
    return !!this.off && at > this.off[0] - OFF_BY_MS && at < this.off[1] + OFF_BY_MS;
  }

  /** What was taken out is not to be found on the disk any more either, in no older copy. */
  protected override erase(): boolean {
    this.outdated = true;
    return this.write();
  }

  /** Writes now. If the disk does not take it, it is tried again every minute until it does. */
  private write(): boolean {
    try {
      this.flush();
      if (this.refused) this.onBetter();
      this.refused = false;
      return true;
    } catch (e) {
      this.refused = true;
      this.onTrouble(e);
      this.save(AGAIN_MS);
      return false;
    }
  }

  /**
   * Writes everything to the disk now. The new file takes the old one's place only once it is
   * complete, so a power cut leaves the one or the other, never half of one.
   */
  flush(): void {
    clearTimeout(this.timer);
    this.timer = undefined;
    if (!this.file) return;
    if (!this.mine()) throw new Error('another copy of this bot has taken over');
    const began = performance.now();
    const tmp = `${this.file}.tmp`;
    const text = JSON.stringify({ ...this.data, savedAt: Date.now() });
    // For this program only, encrypted or not.
    const out = openSync(tmp, 'w', 0o600);
    try {
      writeFileSync(out, this.sealer?.seal(text) ?? text);
      fsyncSync(out);
    } finally {
      closeSync(out);
    }
    renameSync(tmp, this.file);
    if (this.outdated) {
      copyFileSync(this.file, copyOf(this.file));
      // Among them the copy that was being made when the bot was killed.
      for (const old of [`${copyOf(this.file)}.tmp`, ...damagedOnes(this.file)]) rmSync(old, { force: true });
      this.outdated = false;
    }
    this.gather = Math.max(GATHER_MS, REST * (performance.now() - began));
  }
}

/** The file as it was at the last start, or a day ago at most. */
const copyOf = (file: string) => `${file}.bak`;
/** Files that could not be read any more. They are put aside, one next to the other, because somebody may still get something out of them. */
const aside = (file: string) => `${file}.damaged-${new Date().toISOString().replace(/[:.]/g, '-')}`;
const damagedOnes = (file: string) => readdirSync(dirname(file)).filter((f) => f.startsWith(`${basename(file)}.damaged`)).map((f) => join(dirname(file), f));

/** What is in the file makes no sense: a part is missing, or the key does not fit. Not the same as not getting at the file at all. */
class Damaged extends Error {}
const messageOf = (e: unknown) => (e instanceof Error ? e.message : String(e));

/** Only the beginning is looked at: a pattern for all of it gave up at eight megabytes. */
const isSealed = (text: string) => /^[\w+/=]{40}/.test(text);

function parse(file: string, sealer?: Sealer): Data {
  const text = readFileSync(file, 'utf8');
  const sealed = isSealed(text);
  if (sealed && !sealer) throw new Error(`${file} is encrypted, and DATA_KEY is missing.`);
  let data: Data;
  try {
    data = JSON.parse(sealed ? sealer!.open(text) : text) as Data;
  } catch (e) {
    // The machine is short of memory. That says nothing against the file.
    if (e instanceof RangeError) throw e;
    throw new Damaged(sealed ? 'DATA_KEY does not open it, or a part of it is missing' : messageOf(e));
  }
  if (!data?.users || !data.orders) throw new Damaged('it is not a file of this bot');
  if (sealer && !sealed && Object.values(data.users).some((u) => u.account)) {
    throw new Error(`${file} holds accounts and is not encrypted, although DATA_KEY is set. This bot does not write such a file, so somebody else may have put it there. Look at it, and move it away before you start again.`);
  }
  return data;
}

/** What is kept: in the file, or if that is damaged or gone, in the copy next to it. Nothing if there never was any. */
function read(file: string, sealer?: Sealer): { data?: Data; notice?: string } {
  const copy = copyOf(file);
  const there = existsSync(file);
  if (!there && !existsSync(copy)) return {};
  let trouble = 'is gone';
  if (there) {
    try {
      return { data: parse(file, sealer) };
    } catch (e) {
      if (!(e instanceof Damaged)) throw e;
      trouble = `cannot be read: ${e.message}`;
    }
  }
  let data: Data;
  try {
    data = parse(copy, sealer);
  } catch (e) {
    // Starting with an empty memory would write it over what is there, and lose everybody for good.
    throw new Error(`${file} ${trouble}. The copy next to it does not help either: ${messageOf(e)}. Set the DATA_KEY they were saved with. If that is set already, repair the file, or give DATA_FILE another name to start with an empty memory.`);
  }
  let kept = '';
  if (there) {
    const put = aside(file);
    renameSync(file, put);
    kept = ` The unreadable file is kept as ${basename(put)} until the next time somebody asks to be forgotten.`;
  }
  // The copy has opened with the same key, so it is not the key.
  return { data, notice: `${basename(file)} ${there ? 'is damaged' : trouble}. I went on with the copy next to it, which is a day old at most, so what people told me since is lost.${kept}` };
}
