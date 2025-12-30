import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const projectRoot = join(__dirname, '..');

// Read the SVG file
const svgBuffer = readFileSync(join(projectRoot, 'public/icons/icon.svg'));

// Generate icons at different sizes
const sizes = [16, 48, 128];

async function generateIcons() {
  for (const size of sizes) {
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(join(projectRoot, `public/icons/icon-${size}.png`));

    console.log(`Generated icon-${size}.png`);
  }
  console.log('All icons generated successfully!');
}

generateIcons().catch(console.error);
