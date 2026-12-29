import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';

const remotionDir = process.cwd();
const finalDir = path.resolve(remotionDir, '../05_final');
const globalFinalsDir = path.resolve(remotionDir, '../../../03_Videos_Finales');
fs.mkdirSync(finalDir, { recursive: true });
fs.mkdirSync(globalFinalsDir, { recursive: true });

const browserExecutable = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const entryPoint = path.join(remotionDir, 'src', 'index.ts');
const bundleOutDir = path.join(os.tmpdir(), 'remotion-maraton-1904-bundle');

console.log('1. Bundling Remotion 2.5D composition into local temp...');
let lastBundlePct = -1;
const bundleLocation = await bundle({
  entryPoint,
  outDir: bundleOutDir,
  onProgress: (pct) => {
    if (pct >= lastBundlePct + 25) {
      lastBundlePct = pct;
      console.log(`   Bundle progress: ${pct}%`);
    }
  },
});

const composition = await selectComposition({
  serveUrl: bundleLocation,
  id: 'Maraton1904',
  browserExecutable,
});

const tempMp4 = path.join(os.tmpdir(), 'video_03_maraton-1904_temp.mp4');
const finalMp4 = path.join(finalDir, 'video_03_maraton-1904_remotion25d.mp4');

console.log(`2. Rendering ${composition.durationInFrames} frames @ ${composition.fps}fps (${composition.width}x${composition.height})...`);
let lastPct = -1;
await renderMedia({
  composition,
  serveUrl: bundleLocation,
  codec: 'h264',
  crf: 16,
  pixelFormat: 'yuv420p',
  audioCodec: 'aac',
  audioBitrate: '192k',
  imageFormat: 'jpeg',
  jpegQuality: 92,
  concurrency: 4,
  outputLocation: tempMp4,
  browserExecutable,
  onProgress: ({ progress }) => {
    const pct = Math.floor(progress * 100);
    if (pct >= lastPct + 10) {
      lastPct = pct;
      console.log(`   Render progress: ${pct}%`);
    }
  },
});

console.log('3. Remuxing with +faststart...');
execSync(
  `ffmpeg -y -i "${tempMp4}" -c copy -movflags +faststart "${finalMp4}"`,
  { stdio: 'inherit' }
);
fs.unlinkSync(tempMp4);

// Copy deliverables to 03_Videos_Finales
fs.copyFileSync(finalMp4, path.join(globalFinalsDir, 'video_03_maraton-1904_remotion25d.mp4'));
const thumbSrc = path.join(finalDir, 'thumbnail_maraton_1904.jpg');
if (fs.existsSync(thumbSrc)) {
  fs.copyFileSync(thumbSrc, path.join(globalFinalsDir, 'thumbnail_maraton_1904.jpg'));
}

console.log('4. DONE! Final deliverables:');
console.log('   MP4:', finalMp4);
console.log('   Global copy:', path.join(globalFinalsDir, 'video_03_maraton-1904_remotion25d.mp4'));
