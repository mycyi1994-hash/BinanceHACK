// What happened, line by line, for the day something goes wrong with real money: then the exact
// answer of a server can be copied and looked at. Never keys, and never what was sent.
const lines: string[] = [];

/**
 * Keys, addresses and the numbers of transactions are long runs of letters and digits. Only their
 * beginning is written down: enough to tell two apart, too little to use one or to look it up. The
 * path of a question is all small letters, and stays readable; a key may have a slash in it.
 */
const beginning = (x: string) => `${x.slice(0, 8)}…`;
const shorten = (text: string) => text.replace(/[\w+/=-]{40,}/g, (x) => (/[A-Z+=]/.test(x) ? beginning(x) : x.replace(/[\w-]{40,}/g, beginning)));

export function log(text: string): void {
  lines.push(`${new Date().toISOString().slice(11, 23)} ${shorten(text)}`);
  if (lines.length > 400) lines.shift();
}
export const diagnostics = () => lines.join('\n');

/** fetch that records where it went and what came back. Request bodies and headers are never recorded. */
export const loggedFetch: typeof fetch = async (input, init) => {
  const url = new URL(String(input instanceof Request ? input.url : input));
  const where = `${init?.method ?? 'GET'} ${url.host}${url.pathname}`;
  const started = performance.now();
  try {
    const res = await fetch(input, init);
    const ms = Math.round(performance.now() - started);
    log(`${where} -> ${res.status} (${ms} ms)${res.ok ? '' : ` ${shorten(await res.clone().text()).slice(0, 600)}`}`);
    return res;
  } catch (e) {
    log(`${where} -> no answer: ${String(e)}`);
    throw e;
  }
};
