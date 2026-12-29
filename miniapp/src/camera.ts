// The camera of this phone, where the app is open in a browser: for an address that stands on another screen as a QR code.
// Nobody types an AnomaPay address, it has nearly 200 letters. Telegram has a window of its own for this, see telegram.ts.
import { decodeQR } from 'qr/decode.js';
import { pause } from '../../src/core/patience';

/** Whether there is a camera at all. That can be known without asking the person for anything. */
export async function hasCamera(): Promise<boolean> {
  try {
    return (await navigator.mediaDevices.enumerateDevices()).some((d) => d.kind === 'videoinput');
  } catch {
    return false;
  }
}

/** What stands in the QR code of a picture, or nothing. */
export function codeIn(picture: { width: number; height: number; data: Uint8ClampedArray }): string {
  try {
    return decodeQR(picture);
  } catch {
    return '';
  }
}

/** How long it rests between two looks, and how many points wide the piece is that it looks at. */
const PAUSE_MS = 100;
const SIDE = 720;

/**
 * Shows in `film` what the camera at the back sees, and hands over the first code that comes into it. The pictures are looked
 * at here and go nowhere. As soon as something was read, nobody is `waiting` any more, or anything goes wrong, the camera is
 * switched off: also where the window was closed while the browser was still asking whether it may. Throws where it may not,
 * where there is nothing to look at its pictures with, and where the camera is taken away in between.
 */
export async function readCode(film: HTMLVideoElement, waiting: () => boolean, read: (text: string) => void): Promise<void> {
  const seen = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } });
  let text = '';
  try {
    const paper = document.createElement('canvas');
    paper.width = paper.height = SIDE;
    const pen = paper.getContext('2d', { willReadFrequently: true });
    if (!pen) throw new Error('nothing to look at the pictures with');
    film.srcObject = seen;
    // A browser that wants a finger on every film shows a picture that stands still, and that can be read just as well.
    film.play().catch(() => {});
    while (waiting() && !text) {
      if (seen.getTracks().every((x) => x.readyState === 'ended')) throw new Error('the camera was taken away');
      // The window shows the middle of the picture, and only that is looked at. Before the first picture there is none.
      const side = Math.min(film.videoWidth, film.videoHeight);
      if (side) {
        pen.drawImage(film, (film.videoWidth - side) / 2, (film.videoHeight - side) / 2, side, side, 0, 0, SIDE, SIDE);
        text = codeIn(pen.getImageData(0, 0, SIDE, SIDE));
      }
      if (!text) await pause(PAUSE_MS);
    }
  } finally {
    for (const track of seen.getTracks()) track.stop();
  }
  if (text) read(text);
}
