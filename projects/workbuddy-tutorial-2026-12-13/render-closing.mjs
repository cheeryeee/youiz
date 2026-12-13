import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {homedir} from 'node:os';
import fs from 'node:fs/promises';
import {bundle} from '@remotion/bundler';
import {selectComposition,renderMedia,renderStill,openBrowser} from '@remotion/renderer';

const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe';
const getArg=(key)=>process.argv.find(a=>a.startsWith(`--${key}=`))?.slice(key.length+3);
const id=getArg('id')||'WorkBuddyOpening';
const prefix=id==='WorkBuddySegment6'?'segment6-frame':id==='WorkBuddySegment5'?'segment5-frame':id==='WorkBuddyOpening'?'frame':id==='WorkBuddySegment2'?'segment2-frame':id==='WorkBuddySegment3'?'segment3-frame':id==='WorkBuddySegment4'?'segment4-frame':'tutorial-frame';
const library = process.env.YOUIZ_LIBRARY || path.join(homedir(), 'youiz');
execFileSync('python', [path.join(library, 'scripts', 'check_video_text.py'), 'src', 'components'], {stdio: 'inherit'});
const serveUrl=await bundle({entryPoint:path.resolve('src/closing-entry.tsx')});
const browser=await openBrowser('chrome',{browserExecutable});
try{
  const composition=await selectComposition({serveUrl,id,browserExecutable,puppeteerInstance:browser,timeoutInMilliseconds:180000});
  await fs.mkdir('out',{recursive:true});
  if(process.argv.includes('--stills')){
    const selected=process.argv.find(a=>a.startsWith('--frames='));
    const frames=selected?selected.slice(9).split(',').map(Number):[25,80,160,226,290,370,425,450,492,579];
    for(const frame of frames){
      await renderStill({serveUrl,composition,browserExecutable,puppeteerInstance:browser,frame,output:`out/${prefix}-${frame}.png`,imageFormat:'png'});
      console.log(`Still ${frame}`);
    }
  }else{
    let last=-1;
    const first5=process.argv.includes('--first5');
    const outputs={WorkBuddySegment2:'out/WorkBuddy-segment2-1080p.mp4',WorkBuddySegment3:'out/WorkBuddy-segment3-1080p.mp4',WorkBuddyPreparation:'out/WorkBuddy-preparation-complete-1080p.mp4',WorkBuddyTutorialV3:'out/WorkBuddy-opening-and-preparation-1080p.mp4',WorkBuddyTutorial:'out/WorkBuddy-opening-and-segment2-1080p.mp4',WorkBuddyOpening:'out/WorkBuddy-opening-library-v2-1080p.mp4'};
    const output=getArg('out')||({WorkBuddySegment6:'out/WorkBuddy-audio-documents-1080p.mp4',WorkBuddySegment5:'out/WorkBuddy-computer-control-1080p.mp4',WorkBuddySegment4:'out/WorkBuddy-browser-control-1080p.mp4',WorkBuddyTutorialV4:'out/WorkBuddy-tutorial-through-browser-1080p.mp4'}[id])||outputs[id];
    await renderMedia({serveUrl,composition,browserExecutable,puppeteerInstance:browser,codec:'h264',crf:18,pixelFormat:'yuv420p',audioCodec:'aac',audioBitrate:'192k',concurrency:3,timeoutInMilliseconds:600000,outputLocation:first5?output.replace('.mp4','-first5.mp4'):output,...(first5?{frameRange:[0,149]}:{}),onProgress:({progress})=>{const p=Math.floor(progress*100);if(p>=last+10||p===100){last=p;console.log(`Render ${p}%`);}}});
  }
}finally{await browser.close({silent:true});}

