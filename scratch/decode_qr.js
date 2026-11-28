import fs from 'fs';
import { PNG } from 'pngjs';
import jsQR from 'jsqr';

const data = fs.readFileSync('e:/aura studio/public/nirjari-qr-clean.png');
const png = PNG.sync.read(data);
const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);

if (code) {
  console.log('DECODED_DATA:', code.data);
} else {
  console.log('FAILED TO DECODE nirjari-qr-clean.png');
}
