// What happened, line by line, for the day something goes wrong with real money: then the exact
// answer of a server can be copied and looked at. Never keys, and never what was sent.
const lines: string[] = [];

export function log(text: string): void {
  lines.push(`${new Date().toISOString().slice(11, 23)} ${text}`);
  if (lines.length > 400) lines.shift();
}
export const diagnostics = () => lines.join('\n');

/** A server that turns something down may repeat what it was sent. Long runs of letters and digits could be keys, so they are cut. */
const cut = (text: string) => text.replace(/[\w+/=-]{40,}/g, (x) => `${x.slice(0, 8)}…`).slice(0, 600);

/** fetch that records where it went and what came back. Request bodies and headers are never recorded. */
export const loggedFetch: typeof fetch = async (input, init) => {
  const url = new URL(String(input instanceof Request ? input.url : input));
  const where = `${init?.method ?? 'GET'} ${url.host}${url.pathname}`;
  const started = performance.now();
  try {
    const res = await fetch(input, init);
    const ms = Math.round(performance.now() - started);
    log(`${where} -> ${res.status} (${ms} ms)${res.ok ? '' : ` ${cut(await res.clone().text())}`}`);
    return res;
  } catch (e) {
    log(`${where} -> no answer: ${String(e)}`);
    throw e;
  }
};
