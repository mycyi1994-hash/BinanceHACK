// A phone in a lift gets neither an answer nor an error: a question to a server just hangs. So
// every question has a limit, and after it the caller is told that nobody answered.

/** Nobody answered in time. Whether the question itself arrived is not known. */
export class NoAnswer extends Error {
  constructor(ms: number) {
    super(`No answer within ${Math.round(ms / 1000)} seconds`);
    this.name = 'NoAnswer';
  }
}

export const pause = (ms: number): Promise<void> => new Promise((ok) => void setTimeout(ok, ms));

/** Does something that can be called off, and calls it off once it takes longer than `ms`, or when `also` says so. */
export async function inTime<T>(ms: number, work: (signal: AbortSignal) => Promise<T>, also?: AbortSignal): Promise<T> {
  const stop = new AbortController();
  const abort = () => stop.abort();
  if (also?.aborted) abort();
  also?.addEventListener('abort', abort);
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new NoAnswer(ms));
      abort();
    }, ms);
  });
  try {
    return await Promise.race([work(stop.signal), late]);
  } finally {
    clearTimeout(timer);
    also?.removeEventListener('abort', abort);
  }
}
