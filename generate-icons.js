import sharp from 'sharp';
import fs from 'fs';

const faviconSvg = fs.readFileSync('favicon.svg');

// Generate favicon.png 32x32
await sharp(faviconSvg)
  .resize(32, 32)
  .png()
  .toFile('favicon.png');

// Generate apple-touch-icon.png 180x180
await sharp(faviconSvg)
  .resize(180, 180)
  .png()
  .toFile('apple-touch-icon.png');

// Generate OG image 1200x630
const ogSvg = fs.readFileSync('public/og-image.svg');
await sharp(ogSvg)
  .resize(1200, 630)
  .png()
  .toFile('og-image.png');

console.log('Icons generated successfully!');
