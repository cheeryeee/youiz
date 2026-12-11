import path from 'node:path';
import fs from 'node:fs/promises';
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';

const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe';
const scenes=JSON.parse(await fs.readFile('src/scenes.json','utf8'));
for(const scene of scenes){
  if(!/^[\x20-\x7e]+$/.test(scene.english)||scene.english.includes('\\u')){
    throw new Error(`Scene ${scene.id} requires an ASCII English title.`);
  }
}
const serveUrl=await bundle({entryPoint:path.resolve('src/index.tsx')});
const browser=await openBrowser('chrome',{browserExecutable});
const composition=await selectComposition({serveUrl,id:'ClaudeToolChoice',browserExecutable,puppeteerInstance:browser,timeoutInMilliseconds:180000});
await fs.mkdir('out',{recursive:true});
if(process.argv.includes('--stills')){
  const frames=scenes.map((scene)=>Math.round((scene.start+scene.end)*composition.fps/2));
  for(let i=0;i<frames.length;i++){await renderStill({serveUrl,composition,browserExecutable,puppeteerInstance:browser,frame:Math.min(composition.durationInFrames-1,frames[i]),output:`out/still-${String(i+1).padStart(2,'0')}.jpg`,imageFormat:'jpeg'});}
}else{
  const preview=process.argv.includes('--preview');
  const outputFlag=process.argv.indexOf('--output');
  const outputLocation=outputFlag>=0?process.argv[outputFlag+1]:(preview?'out/preview-first10s.mp4':'out/claude-tool-choice-2026-12-11-1080p.mp4');
  if(!outputLocation||outputLocation.startsWith('--'))throw new Error('--output requires a file path.');
  let last=-1;
  await renderMedia({serveUrl,composition,browserExecutable,puppeteerInstance:browser,codec:'h264',crf:18,pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'192k',concurrency:2,timeoutInMilliseconds:1200000,outputLocation,...(preview?{frameRange:[0,299]}:{}),onProgress:({progress})=>{const p=Math.floor(progress*100);if(p!==last){last=p;console.log(`Render ${p}%`);}}});
}
await browser.close({silent:true});
