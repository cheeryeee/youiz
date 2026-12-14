import path from 'node:path';
import {bundle} from '@remotion/bundler';
import {selectComposition,renderStill} from '@remotion/renderer';
const browserExecutable='C:/Program Files/Google/Chrome/Application/chrome.exe';
const serveUrl=await bundle({entryPoint:path.resolve('src/FullOverlayCards.tsx'),publicDir:path.resolve('retake-public')});
const composition=await selectComposition({serveUrl,id:'FullOverlayCards',browserExecutable,timeoutInMilliseconds:120000});
for(let frame=0;frame<3;frame++){
 await renderStill({serveUrl,composition,frame,browserExecutable,output:`public/full-retake/glass-${frame}.png`,imageFormat:'png',omitBackground:true,timeoutInMilliseconds:120000});console.log(frame+' done');
}
