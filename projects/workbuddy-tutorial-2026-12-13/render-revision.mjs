import path from 'node:path';
import fs from 'node:fs/promises';
import {bundle} from '@remotion/bundler';
import {getCompositions,renderMedia,renderStill,openBrowser} from '@remotion/renderer';
const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe';
const serveUrl=await bundle({entryPoint:path.resolve('src/revision-entry.tsx')});
const browser=await openBrowser('chrome',{browserExecutable});
await fs.mkdir('out/revision',{recursive:true});
try{
 const cs=await getCompositions(serveUrl,{browserExecutable,puppeteerInstance:browser,timeoutInMilliseconds:180000});
 await fs.writeFile('projects/revision-compositions.json',JSON.stringify(cs.map(c=>({id:c.id,frames:c.durationInFrames,props:c.props})),null,2));
 const only=process.argv.find(a=>a.startsWith('--only='))?.slice(7).split(',');
 for(const c of cs){
  if(only&&!only.includes(c.id.slice(2)))continue;
  if(process.argv.includes('--stills')){
   for(const f of [Math.min(15,c.durationInFrames-1),Math.floor(c.durationInFrames*.65),c.durationInFrames-5]){
    await renderStill({serveUrl,composition:c,browserExecutable,puppeteerInstance:browser,frame:f,output:`out/revision/${c.id}-${f}.png`,imageFormat:'png',timeoutInMilliseconds:180000});
   }
   console.log('Stills '+c.id);
  }else{
   const output=`out/revision/${c.id}.mp4`;
   if(process.argv.includes('--resume')){try{await fs.access(output);console.log('Exists '+c.id);continue;}catch{}}
   let last=-1;
   await renderMedia({serveUrl,composition:c,browserExecutable,puppeteerInstance:browser,codec:'h264',crf:18,pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'192k',concurrency:3,timeoutInMilliseconds:600000,outputLocation:output,onProgress:({progress})=>{const p=Math.floor(progress*100);if(p>=last+25){last=p;console.log(c.id+' '+p+'%');}}});
   console.log('Rendered '+c.id);
  }
 }
}finally{await browser.close({silent:true});}
