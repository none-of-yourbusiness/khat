import QRCode from 'qrcode';
import fs from 'fs';

// Exact payload decoded from Nirjari's official Google Pay QR code
const officialPayload = 'upi://pay?pa=nirjari24@okaxis&pn=Nirjari%20Purohit&aid=uGICAgODjxvvMSw';

async function generate() {
  // Generate high-resolution PNG with proper quiet zone (margin: 2)
  await QRCode.toFile('e:/aura studio/public/nirjari-qr-clean.png', officialPayload, {
    width: 600,
    margin: 2,
    color: {
      dark: '#1a0509', // Deep dark burgundy/black for great aesthetic + 100% contrast
      light: '#ffffff'
    },
    errorCorrectionLevel: 'H'
  });

  // Also duplicate to khat-upi-qr.png
  fs.copyFileSync('e:/aura studio/public/nirjari-qr-clean.png', 'e:/aura studio/public/khat-upi-qr.png');
  console.log('GENERATED_CLEAN_QR_SUCCESS');
}

generate();
