import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';

const remotionDir = process.cwd();
const outDir = path.resolve(remotionDir, '../04_renders/beats');
const finalDir = path.resolve(remotionDir, '../05_final');
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(finalDir, { recursive: true });

const BEATS = [
  { name: 'beat_01_hook', frame: 20 },
  { name: 'beat_02_organizer', frame: 225 },
  { name: 'beat_03_dehydration', frame: 315 },
  { name: 'beat_04_single_well', frame: 445 },
  { name: 'beat_05_dust_wall', frame: 552 },
  { name: 'beat_06_collapse', frame: 660 },
  { name: 'beat_07_dog_chase', frame: 850 },
  { name: 'beat_08_lorz_triumph', frame: 950 },
  { name: 'beat_09_gold_confess', frame: 1055 },
  { name: 'beat_10_car_flashback', frame: 1185 },
  { name: 'beat_11_disqualified', frame: 1260 },
  { name: 'beat_12_hicks_delirium', frame: 1445 },
  { name: 'beat_13_macro_cocktail', frame: 1625 },
  { name: 'beat_14a_carried_finish', frame: 1705 },
  { name: 'beat_14b_counter_14_32', frame: 1830 },
  { name: 'beat_14c_legacy_plaque', frame: 1920 },
];

const browserExecutable = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const entryPoint = path.join(remotionDir, 'src', 'index.ts');
const bundleOutDir = path.join(os.tmpdir(), 'remotion-maraton-1904-bundle');

console.log('1. Bundling into local temp SSD:', bundleOutDir);
let lastPct = -1;
const bundleLocation = await bundle({
  entryPoint,
  outDir: bundleOutDir,
  onProgress: (pct) => {
    if (pct >= lastPct + 20) {
      lastPct = pct;
      console.log(`   Bundle progress: ${pct}%`);
    }
  },
});
console.log('2. Bundle ready:', bundleLocation);

const browser = await openBrowser('chrome', {
  browserExecutable,
  chromiumOptions: { gl: 'angle' },
});
console.log('3. Shared Chrome browser opened.');

try {
  const comp = await selectComposition({
    serveUrl: bundleLocation,
    id: 'Maraton1904',
    puppeteerInstance: browser,
  });

  for (const beat of BEATS) {
    const outPath = path.join(outDir, `${beat.name}.jpg`);
    await renderStill({
      composition: comp,
      serveUrl: bundleLocation,
      output: outPath,
      frame: beat.frame,
      imageFormat: 'jpeg',
      jpegQuality: 88,
      puppeteerInstance: browser,
    });
    console.log(`   Rendered ${beat.name}.jpg (frame ${beat.frame})`);
  }

  const thumbComp = await selectComposition({
    serveUrl: bundleLocation,
    id: 'ThumbnailMaraton1904',
    puppeteerInstance: browser,
  });
  const thumbPath = path.join(finalDir, 'thumbnail_maraton_1904.jpg');
  await renderStill({
    composition: thumbComp,
    serveUrl: bundleLocation,
    output: thumbPath,
    frame: 0,
    imageFormat: 'jpeg',
    jpegQuality: 92,
    puppeteerInstance: browser,
  });
  console.log(`4. Rendered thumbnail: ${thumbPath}`);
} finally {
  await browser.close({ silent: false });
}
