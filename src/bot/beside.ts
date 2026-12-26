// Small files beside the one with what the bot knows. The bot can do without each of them, so no trouble
// with one of them ever stops anything.
import { readFileSync, renameSync, rmSync, statSync, writeFileSync } from 'node:fs';

const trying = <T>(job: () => T): T | undefined => {
  try {
    return job();
  } catch {
    // A disk that is full or takes no changes is told of by the store, which needs it more.
    return undefined;
  }
};

/**
 * What was counted on the chain, see crowd.ts. After a new start the bot can say at once how well somebody
 * is hidden, and does not have to read five weeks from the public nodes again. Everybody can read the same
 * on the chain, so it is not sealed.
 */
export const countsIn = (file: string) => ({
  read: (): unknown => trying(() => JSON.parse(readFileSync(file, 'utf8'))),
  /** A new one takes the old one's place only once it is complete. */
  write: (what: unknown): void =>
    void trying(() => {
      writeFileSync(`${file}.new`, JSON.stringify(what));
      renameSync(`${file}.new`, file);
    }),
});

const HOUR = 3600_000;
/**
 * Why the bot could not start, as it was told to whoever runs it. A host starts it again and again, and each
 * start may end for the same reason: that is told once an hour. Where nothing can be written it is told each time.
 */
export const farewellIn = (file: string, now = Date.now) => ({
  isNew: (why: string): boolean => trying(() => now() - statSync(file).mtimeMs > HOUR || readFileSync(file, 'utf8') !== why) ?? true,
  told: (why: string): void => void trying(() => writeFileSync(file, why, { mode: 0o600 })),
  /** It has started well, so the next trouble is a new one. */
  forget: (): void => void trying(() => rmSync(file, { force: true })),
});
