// Run with @remotion/bundler, @remotion/renderer, react, react-dom and remotion 4.0.549 installed.
// publicDir requires fonts/, prepared sfx/, and standards-reference.jpg (copy gallery approved-website.jpg).
import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const root = process.cwd();
const browserExecutable = process.env.YOUIZ_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const publicDir = process.env.YOUIZ_PUBLIC || path.join(root, 'public');
const serveUrl = await bundle({entryPoint: path.join(root, 'examples/production-standards.tsx'), publicDir});
const composition = await selectComposition({serveUrl, id: 'ProductionStandards', browserExecutable});
const base = {serveUrl, composition, browserExecutable, chromiumOptions: {gl: 'angle'}};
for (const frame of [20, 50, 90, 260]) {
  await renderStill({...base, frame, imageFormat: 'jpeg', output: path.join(root, `docs/gallery/clips/production-standards-${frame}.jpg`)});
}
await renderStill({...base, frame: 90, imageFormat: 'jpeg', output: path.join(root, 'docs/gallery/clips/production-standards.jpg')});
await renderMedia({...base, codec: 'h264', crf: 20, concurrency: 3, outputLocation: path.join(root, 'docs/gallery/clips/production-standards.mp4'), onProgress: ({progress}) => {
  if (Math.round(progress * 100) % 20 === 0) process.stdout.write('.');
}});
console.log('\nRendered 10s 1920x1080 / 30fps.');
