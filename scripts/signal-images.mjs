#!/usr/bin/env node
/**
 * Signal images: turn the LinkedIn graphic for a signal into web-ready files.
 *
 * Usage (from the repo root, on Windows):
 *   npm run signal-images                       # reads D:/techadyant/Surfaces/Signals/new images
 *   npm run signal-images -- "<folder>"         # or any folder
 *   npm run signal-images -- "<in>" "<out>"     # custom output folder
 *
 * Input:  one image per signal, named by its signal number: S-292.png (png/jpg/jpeg/webp).
 *         Files not named S-<number> are ignored.
 * Output: _signal_images_upload/signals/S-292.webp   (1200 px wide; used on the signal page,
 *         the signal card and as the LinkedIn/WhatsApp/X link preview)
 *
 * Then drag the "signals" folder from _signal_images_upload into the R2 bucket
 * labs-techadyant-library (select all files and drop them into the signals/ folder, so they
 * land at signals/S-292.webp), and add the
 * signal number to app/signals/images.ts. The site shows an image only for signals
 * listed there, so nothing breaks if a file is missing.
 */
import sharp from 'sharp';
import { readdirSync, mkdirSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const SRC = process.argv[2] || 'D:/techadyant/Surfaces/Signals/new images';
const OUT = process.argv[3] || join(process.cwd(), '_signal_images_upload', 'signals');
const NAME = /^(S-\d{3,4})\.(png|jpe?g|webp)$/i;

const files = readdirSync(SRC).filter((f) => NAME.test(f));
if (!files.length) {
  console.log(`No files named like S-292.png in ${SRC}. Rename each image to its signal number first.`);
  process.exit(0);
}
const done = [];
for (const f of files) {
  const no = f.match(NAME)[1].toUpperCase();
  const dir = OUT;
  mkdirSync(dir, { recursive: true });
  const src = join(SRC, f);
  const img = sharp(src).rotate().toColourspace('srgb');
  await img.clone().resize({ width: 1200, withoutEnlargement: true }).webp({ quality: 78 }).toFile(join(dir, `${no}.webp`));
  console.log(`${no}: ${Math.round(statSync(join(dir, `${no}.webp`)).size / 1024)} KB`);
  done.push(no);
}
console.log(`\n${done.length} signal(s) ready in _signal_images_upload/signals/`);
console.log('Next: upload these files into the signals/ folder of labs-techadyant-library, then add these to app/signals/images.ts:');
for (const no of done) console.log(`  '${no}': { alt: '' },`);
