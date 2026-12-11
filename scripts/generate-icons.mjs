import sharp from 'sharp';
import { mkdirSync } from 'fs';

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];
const iconsDir = 'public/icons';
mkdirSync(iconsDir, { recursive: true });

const input = 'public/images/logo-ecole-saint-jean.png';

async function generate() {
  for (const size of sizes) {
    await sharp(input)
      .resize(size, size, { fit: 'contain', background: { r: 250, g: 250, b: 252, alpha: 1 } })
      .png()
      .toFile(`${iconsDir}/icon-${size}x${size}.png`);
    console.log(`Generated icon-${size}x${size}.png`);
  }

  // Also generate a favicon.ico
  await sharp(input)
    .resize(32, 32, { fit: 'contain', background: { r: 250, g: 250, b: 252, alpha: 1 } })
    .png()
    .toFile('public/favicon.png');
  console.log('Generated favicon.png');

  // Generate OG image (1200x630)
  await sharp(input)
    .resize(1200, 630, { fit: 'contain', background: { r: 250, g: 250, b: 252, alpha: 1 } })
    .png()
    .toFile('public/og-image.png');
  console.log('Generated og-image.png');

  console.log('Done!');
}

generate().catch(console.error);