// A camera for a browser that has none: it sees the QR code that is held in front of it. And the other way round: what a
// camera would read off the screen of the app.
import { encodeQR } from 'qr';
import { codeIn } from '../../miniapp/src/camera.js';

/** What the page finds instead of a camera. It says how it was asked, and whether it is on. */
const CAMERA = `(() => {
  const paper = Object.assign(document.createElement('canvas'), { width: 1280, height: 720 });
  const pen = paper.getContext('2d');
  const all = [];
  const camera = (window.__camera = { rows: [], asked: [], refuses: false, held: Promise.resolve(), on: () => all.filter((track) => track.readyState === 'live').length, goesAway: () => all.forEach((track) => track.stop()) });
  // A desk in the evening, and on it, a little askew, the code.
  setInterval(() => {
    pen.setTransform(1, 0, 0, 1, 0, 0);
    pen.fillStyle = '#6b645c';
    pen.fillRect(0, 0, 1280, 720);
    const n = camera.rows.length;
    pen.setTransform(0.98, 0.1, -0.08, 0.96, 640, 360);
    const one = 460 / (n || 1);
    if (n) (pen.fillStyle = '#e9e5de'), pen.fillRect(-230, -230, 460, 460);
    pen.fillStyle = '#23201d';
    camera.rows.forEach((row, y) => [...row].forEach((x, i) => x === '1' && pen.fillRect(i * one - 230, y * one - 230, one + 0.6, one + 0.6)));
  }, 60);
  navigator.mediaDevices.enumerateDevices = async () => [{ kind: 'videoinput', deviceId: '', groupId: '', label: '' }];
  navigator.mediaDevices.getUserMedia = async (wish) => {
    camera.asked.push(JSON.stringify(wish));
    await camera.held;
    if (camera.refuses) throw new DOMException('Permission denied', 'NotAllowedError');
    const film = paper.captureStream(15);
    all.push(...film.getTracks());
    return film;
  };
})()`;
/** Gives this page a camera, from now on. */
export const withCamera = (p: any): Promise<void> => p.evaluate(CAMERA);
/** Holds a code in front of it, or takes it away. */
export const hold = (p: any, text: string): Promise<void> =>
  p.evaluate((rows: string[]) => void ((window as any).__camera.rows = rows), text ? encodeQR(text, 'raw', { border: 3 }).map((row) => row.map(Number).join('')) : []);

/** What a camera reads off this place on the screen, as it is drawn there. */
export async function readOff(p: any, where: string): Promise<string> {
  const png = (await p.locator(where).screenshot()).toString('base64');
  const { width, height, data } = await p.evaluate(async (src: string) => {
    const picture = new Image();
    picture.src = `data:image/png;base64,${src}`;
    await picture.decode();
    const paper = Object.assign(document.createElement('canvas'), { width: picture.width, height: picture.height });
    const pen = paper.getContext('2d')!;
    pen.drawImage(picture, 0, 0);
    return { width: paper.width, height: paper.height, data: [...pen.getImageData(0, 0, paper.width, paper.height).data] };
  }, png);
  return codeIn({ width, height, data: Uint8ClampedArray.from(data) });
}
