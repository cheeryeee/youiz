#!/usr/bin/env node
// Run from a Remotion project. Preserve its composition, audio, props and assets;
// optionally stage only explicitly listed assets to reduce bundle copy work.
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs/promises';
import {createRequire} from 'node:module';
import {parseArgs} from 'node:util';
import {performance} from 'node:perf_hooks';

const {values} = parseArgs({options:{
  entry:{type:'string'}, composition:{type:'string'}, output:{type:'string'},
  'public-dir':{type:'string',default:'public'}, asset:{type:'string',multiple:true},
  'props-file':{type:'string'}, browser:{type:'string'}, concurrency:{type:'string'},
  'timing-file':{type:'string'}, help:{type:'boolean'},
}});
if (values.help || !values.entry || !values.composition || !values.output) {
  console.log('Run in your Remotion project: node /path/to/youiz/scripts/render-video.mjs --entry src/index.tsx --composition ID --output out/video.mp4 [--asset fonts/misans/MiSans-Heavy.otf] [--asset fonts/smiley-sans/SmileySans-Oblique.ttf.woff2] [--props-file props.json] [--browser /path/to/chrome] [--concurrency 2] [--timing-file out/timing.json]');
  process.exit(values.help ? 0 : 1);
}
const require = createRequire(path.resolve('package.json'));
const {bundle} = require('@remotion/bundler');
const {selectComposition,renderMedia} = require('@remotion/renderer');
const concurrency = Number(values.concurrency ?? Math.min(2,os.availableParallelism()));
if (!Number.isInteger(concurrency) || concurrency < 1) throw new Error('Concurrency must be a positive integer');
const inputProps = values['props-file'] ? JSON.parse(await fs.readFile(values['props-file'],'utf8')) : {};
const browserExecutable = values.browser ?? process.env.REMOTION_BROWSER_EXECUTABLE;
let publicDir = path.resolve(values['public-dir']);
let staged, serveUrl;
const start = performance.now();
try {
  if (values.asset?.length) {
    staged = await fs.mkdtemp(path.join(os.tmpdir(),'youiz-render-assets-'));
    for (const asset of values.asset) {
      const source = path.resolve(publicDir,asset);
      const relative = path.relative(publicDir,source);
      if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error(`Asset escapes public directory: ${asset}`);
      const target = path.join(staged,relative);
      await fs.mkdir(path.dirname(target),{recursive:true});
      await fs.cp(source,target,{recursive:true});
    }
    publicDir = staged;
  }
  serveUrl = await bundle({entryPoint:path.resolve(values.entry),publicDir});
  const bundled = performance.now();
  const composition = await selectComposition({serveUrl,id:values.composition,inputProps,browserExecutable,timeoutInMilliseconds:120000});
  const selected = performance.now();
  await fs.mkdir(path.dirname(path.resolve(values.output)),{recursive:true});
  await renderMedia({serveUrl,composition,inputProps,browserExecutable,concurrency,
    outputLocation:path.resolve(values.output),codec:'h264',crf:17,pixelFormat:'yuv420p',timeoutInMilliseconds:120000});
  const end = performance.now();
  const timing = {frames:composition.durationInFrames,width:composition.width,height:composition.height,fps:composition.fps,concurrency,crf:17,bundleSeconds:(bundled-start)/1000,compositionSeconds:(selected-bundled)/1000,renderSeconds:(end-selected)/1000,totalSeconds:(end-start)/1000};
  if (values['timing-file']) {
    await fs.mkdir(path.dirname(path.resolve(values['timing-file'])),{recursive:true});
    await fs.writeFile(values['timing-file'],JSON.stringify(timing,null,2)+'\n');
  }
  console.log(JSON.stringify(timing,null,2));
} finally {
  if (serveUrl) await fs.rm(serveUrl,{recursive:true,force:true});
  if (staged) await fs.rm(staged,{recursive:true,force:true});
}
