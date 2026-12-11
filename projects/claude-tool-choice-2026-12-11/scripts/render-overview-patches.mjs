import path from 'node:path';
import fs from 'node:fs/promises';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, selectComposition} from '@remotion/renderer';

// Run from the project root. Render only the overview intervals that changed.
const browserExecutable = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const ranges = [[1602, 1652], [4686, 4718], [6651, 6701]];
const serveUrl = await bundle({entryPoint: path.resolve('src/index.tsx')});
const browser = await openBrowser('chrome', {browserExecutable});
try {
  const composition = await selectComposition({serveUrl, id: 'ClaudeToolChoice', browserExecutable, puppeteerInstance: browser, timeoutInMilliseconds: 180000});
  await fs.mkdir('out/overview-patches', {recursive: true});
  const manifest = [];
  for (const [start, end] of ranges) {
    const file = `out/overview-patches/${start}-${end}.mp4`;
    let last = -1;
    await renderMedia({serveUrl, composition, browserExecutable, puppeteerInstance: browser, codec: 'h264', crf: 12, pixelFormat: 'yuv420p', muted: true, concurrency: 2, timeoutInMilliseconds: 1200000, frameRange: [start, end], outputLocation: file, onProgress: ({progress}) => {
      const p = Math.floor(progress * 100);
      if (p !== last) {last = p; console.log(`${start}-${end}: ${p}%`);}
    }});
    manifest.push({startFrame: start, endFrame: end, frames: end - start + 1, file});
  }
  await fs.writeFile('out/overview-patches/manifest.json', JSON.stringify(manifest, null, 2) + '\n');
} finally {
  await browser.close({silent: true});
}
