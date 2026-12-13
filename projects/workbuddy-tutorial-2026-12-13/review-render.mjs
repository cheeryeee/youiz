import path from 'node:path';
import fs from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {bundle} from '@remotion/bundler';
import {selectComposition, renderMedia, renderStill, openBrowser} from '@remotion/renderer';
const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe';
const getArg=key=>process.argv.find(a=>a.startsWith(`--${key}=`))?.slice(key.length+3);
execFileSync('python',['D:/youiz/scripts/check_video_text.py','src/Segment8.tsx','src/review-entry.tsx','components'],{stdio:'inherit'});
const serveUrl=await bundle({entryPoint:path.resolve('src/review-entry.tsx')});
const browser=await openBrowser('chrome',{browserExecutable});
try {
 const composition=await selectComposition({serveUrl,id:'WorkBuddyContentReview',browserExecutable,puppeteerInstance:browser,timeoutInMilliseconds:180000});
 await fs.mkdir('out',{recursive:true});
 if(process.argv.includes('--stills')) {
  for(const frame of (getArg('frames')||'10,200,500,800,1100,1400,1700,2000,2300').split(',').map(Number)) {
   await renderStill({serveUrl,composition,browserExecutable,puppeteerInstance:browser,frame,output:`out/review8-frame-${frame}.png`});
   console.log(`Review still ${frame}`);
  }
 } else {
  const first=process.argv.includes('--first5');
  let last=-10;
  await renderMedia({serveUrl,composition,browserExecutable,puppeteerInstance:browser,codec:'h264',crf:18,pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'192k',concurrency:3,timeoutInMilliseconds:600000,outputLocation:first?'out/WorkBuddy-content-review-first5.mp4':getArg('out')||'out/WorkBuddy-content-review-1080p.mp4',...(first?{frameRange:[0,149]}:{}),onProgress:({progress})=>{const p=Math.floor(progress*100);if(p>=last+10||p===100){last=p;console.log(`Review render ${p}%`);}}});
 }
} finally {await browser.close({silent:true});}
