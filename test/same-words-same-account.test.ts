// Whoever comes back with their 24 words has to find the same account, whatever has been changed in this program
// or in Anoma's toolkit since. All other tests make the keys and look for them with the same code, so they would
// not notice if both had moved. These here were written down once and must never be adapted to a new version.
import { beforeAll, expect, it } from 'vitest';
import { initSdkNode } from '../src/bot/sdk-node.js';
import { depositAccountFromSeed, keyringFromSeed, payAddressOf, viewKeysOf } from '../src/core/account.js';
import { seedToWords, wordsToSeed } from '../src/core/backup.js';

const WORDS = 'abandon amount liar amount expire adjust cage candy arch gather drum bullet absurd math era live bid rhythm alien crouch range attend journey unaware';
const SEED = Uint8Array.from({ length: 32 }, (_, i) => i);

beforeAll(() => initSdkNode());

it('the same 24 words open the same account and the same deposit address, in every version', () => {
  const seed = wordsToSeed(WORDS)!;
  expect([...seed]).toEqual([...SEED]);
  expect(seedToWords(SEED)).toBe(WORDS);
  expect(depositAccountFromSeed(seed).address).toBe('0xf5C342286971840120183D54774a512711E71601');
  // The further ones, for whoever has asked for them.
  expect([0, 1, 2, 19].map((no) => depositAccountFromSeed(seed, no).address)).toEqual(['0xf5C342286971840120183D54774a512711E71601', '0x340974d435a384AFf2dAa68aaC887CFf96091D53', '0x103B904be79C2a2DfA86f0E8f1Ea2829ea8B111b', '0x075bE42f550eCaaA643b2f7685DbeA7791d56505']);
  const keyring = keyringFromSeed(seed);
  expect(payAddressOf(keyring)).toBe('4P7sj4JUstRwc9dgajtzavc1BtzsudcmVuTuH5xQAY2NoCVZPceXfdEyemgnhMtMAaGqzdiKPW3SBmLa4mD5Y5tamvSrQ9XQ2GZodKbJq3AVm4ThEgjQup7gUwXnK8UQu1xZqEc9QBFcVHiNzdXqWUUAkirRDmwJ5RpyuE6WiD8v4FdYuoga1LCf');
  // The bot has these in its file, and goes on with them after an update.
  expect(viewKeysOf(keyring)).toEqual({
    encryptionPrivateKey: '0x39efe2ee2f11f8239fbfeacfa9d28a44e9bb95350fd45ee6417c63b227525806',
    nullifierKey: '0x1df3673457237723ea7a0fab68cc3c36292c9dd5227a750a6931caac8f333007',
    discoveryPrivateKey: '0xcfc1c72e583c3e81cc1f49df14a661a891bcd6dacc1fc2c5a5e700a85d4124f0',
    discoveryPublicKey: '0x0256bbcac024cb009010b754a85d5350215702614697d13dbb221f37892087d705',
  });
});
