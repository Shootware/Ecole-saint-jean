import { mkdirSync, writeFileSync, createWriteStream } from 'fs';
import https from 'https';

const fontsDir = 'public/fonts';
mkdirSync(fontsDir, { recursive: true });

const fontFamilies = [
  {
    name: 'Syne',
    weights: [500, 600, 700, 800],
    cssUrl: 'https://fonts.googleapis.com/css2?family=Syne:wght@500;600;700;800&display=swap'
  },
  {
    name: 'DM Sans',
    weights: [400, 500, 600],
    cssUrl: 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&display=swap'
  }
];

const ua = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    const file = createWriteStream(dest);
    https.get(url, { headers: { 'User-Agent': ua } }, (response) => {
      if (response.statusCode !== 200) {
        file.close();
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      response.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

async function fetchFontCss(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': ua } }, (res) => {
      if (res.statusCode !== 200) {
        reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        return;
      }
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => resolve(data));
    }).on('error', reject);
  });
}

function extractLatinWoff2Urls(css) {
  const urls = [];
  const blocks = css.split('@font-face');
  for (const block of blocks) {
    if (block.includes('latin")') || block.includes("latin'") || block.includes('latin ')) {
      const match = block.match(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/);
      if (match) {
        urls.push(match[1]);
      }
    }
  }
  return urls;
}

async function main() {
  for (const family of fontFamilies) {
    console.log(`Fetching ${family.name}...`);
    const css = await fetchFontCss(family.cssUrl);
    const urls = extractLatinWoff2Urls(css);

    if (urls.length === 0) {
      console.log(`  No latin WOFF2 URLs found, trying all...`);
      const allUrls = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+\.woff2)\)/g)].map(m => m[1]);
      // Just take first 4 unique ones
      const unique = [...new Set(allUrls)].slice(0, family.weights.length);
      for (const url of unique) {
        const weightMatch = url.match(/wght@(\d+)/);
        const weight = weightMatch ? weightMatch[1] : 'regular';
        const filename = `${family.name.replace(/\s+/g, '-')}-${weight}.woff2`;
        const dest = `${fontsDir}/${filename}`;
        console.log(`  Downloading ${filename}...`);
        await downloadFile(url, dest);
        console.log(`  Saved to ${dest}`);
      }
    } else {
      for (let i = 0; i < urls.length; i++) {
        const weight = family.weights[i] || 'regular';
        const filename = `${family.name.replace(/\s+/g, '-')}-${weight}.woff2`;
        const dest = `${fontsDir}/${filename}`;
        console.log(`  Downloading ${filename}...`);
        await downloadFile(urls[i], dest);
        console.log(`  Saved to ${dest}`);
      }
    }
  }
  console.log('Done!');
}

main().catch(console.error);