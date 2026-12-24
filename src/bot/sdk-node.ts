// Starts the AnomaPay toolkit under Node: for the bot's server, the scripts and the tests. The toolkit loads its WebAssembly
// file with fetch(), which Node cannot do for files on disk, so file: addresses are read directly
// while the toolkit starts. The browser needs none of this: the mini app calls initSdk() as is.
import { readFileSync } from 'node:fs';
import { initSdk } from '@anomaorg/anoma-app-sdk';

let started: Promise<void> | undefined;

export function initSdkNode(): Promise<void> {
  started ??= (async () => {
    const original = globalThis.fetch;
    globalThis.fetch = (async (input: Parameters<typeof fetch>[0], init?: RequestInit) => {
      const url = String(input instanceof Request ? input.url : input);
      if (url.startsWith('file:')) {
        return new Response(readFileSync(new URL(url)), { headers: { 'content-type': 'application/wasm' } });
      }
      return original(input, init);
    }) as typeof fetch;
    try {
      await initSdk();
    } finally {
      globalThis.fetch = original;
    }
  })();
  return started;
}
