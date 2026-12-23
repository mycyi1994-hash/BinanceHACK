// A phone in a lift gets neither an answer nor an error: a question to a server just hangs. So
// every question has a limit, and after it the caller is told that nobody answered.

/** Nobody answered in time. Whether the question itself arrived is not known. */
export class NoAnswer extends Error {
  constructor(ms: number) {
    super(`No answer within ${Math.round(ms / 1000)} seconds`);
    this.name = 'NoAnswer';
  }
}

/** Does something that can be called off, and calls it off once it takes longer than `ms`. */
export async function inTime<T>(ms: number, work: (signal: AbortSignal) => Promise<T>): Promise<T> {
  const stop = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const late = new Promise<never>((_, reject) => {
    timer = setTimeout(() => {
      reject(new NoAnswer(ms));
      stop.abort();
    }, ms);
  });
  try {
    return await Promise.race([work(stop.signal), late]);
  } finally {
    clearTimeout(timer);
  }
}
