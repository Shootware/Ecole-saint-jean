import sharp from 'sharp';
import { readdirSync, statSync } from 'fs';
import { join } from 'path';

const inputDir = 'public/images';
const outputDir = 'public/images';
const quality = 80;

const files = readdirSync(inputDir).filter(f => /\.(png|jpg|jpeg)$/i.test(f));

console.log(`Found ${files.length} images to convert...`);

for (const file of files) {
  const inputPath = join(inputDir, file);
  const baseName = file.replace(/\.(png|jpg|jpeg)$/i, '');
  const outputPath = join(outputDir, `${baseName}.webp`);

  try {
    const stats = statSync(inputPath);
    const sizeKB = (stats.size / 1024).toFixed(1);

    await sharp(inputPath)
      .webp({ quality, effort: 6 })
      .toFile(outputPath);

    const outStats = statSync(outputPath);
    const outSizeKB = (outStats.size / 1024).toFixed(1);
    const savings = ((1 - outStats.size / stats.size) * 100).toFixed(1);

    console.log(`✅ ${file} (${sizeKB} KB) → ${baseName}.webp (${outSizeKB} KB) -${savings}%`);
  } catch (err) {
    console.error(`❌ Failed to convert ${file}:`, err.message);
  }
}

console.log('\nConversion complete!');