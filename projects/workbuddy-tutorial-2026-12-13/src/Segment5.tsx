// Reuses UI-FlowBg, UI-TopTitle, UI-MediaFrame, UI-SubtopicCards, UI-StitchPlate, UI-AccentTitle, UI-Subtitle and native CardSfx.
import React from 'react';
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {SubtopicCards} from '../components/ui-kit/SubtopicCards';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxNarration} from '../components/ui-kit/CardSfx';
import captions from './segment5-captions.json';
import scenes from './segment5-scenes.json';

export const SEGMENT5_FRAMES=1732;
const media:Record<string,[number,number,number?]>={
 submit:[1440,522,.41],about:[1504,684],summary:[547,299],spec:[1356,144],browser:[1440,810,1.03],
 system:[1440,654,.66],explain:[516,94],bill:[541,201],amount:[524,77],complete:[542,355]
};
function Frame({name,center=556,w=1440,h=716,sound=true}:{name:string;center?:number;w?:number;h?:number;sound?:boolean}){
 const [sw,sh,rate]=media[name];
 const size=fitMedia(sw,sh,w,h);
 return <div style={{position:'absolute',top:center-size.height/2,left:960-size.width/2}}>
  <MediaFrame sourceWidth={sw} sourceHeight={sh} maxWidth={w} maxHeight={h} active sound={sound}
   src={rate?undefined:staticFile('segment5/'+name+'.png')}
   media={rate?<OffthreadVideo muted playbackRate={rate} src={staticFile('segment5/'+name+'.mp4')} style={{width:'100%',height:'100%'}}/>:undefined}/>
 </div>;
}
function Body({name}:{name:string}){
 const f=useCurrentFrame();
 if(name==='steps')return <div style={{position:'absolute',top:300,left:190}}>
  <SubtopicCards width={1540} title={'操作\n流程'} items={[{name:'截图',label:'获取画面',litAt:38},{name:'识别',label:'找到目标',litAt:50},{name:'点击',label:'执行操作',litAt:77}]}/>
 </div>;
 if(name==='hold'||name==='cost'){
  const hold=name==='hold';
  const title=hold?(f<68?'运行中先别动鼠标':'任务结束后再接手'):'对话模型免费\n不代表整项任务免费';
  return <div style={{position:'absolute',left:272,top:308}}><StitchPlate width={1376} height={476}><AccentTitle title={title} highlight={hold?(f<68?'先别动':'再接手'):'整项任务'} size={82} animate={false}/></StitchPlate></div>;
 }
 if(name==='compare')return <><Frame name="summary" center={444} h={492}/><Frame name="spec" center={811} w={1400} sound={false}/></>;
 const notes:Record<string,string>={explain:'本次未启用电脑操控',bill:'这条记录显示已消耗 0',amount:'这里显示的是单次任务消耗'};
 return <><Frame name={name} center={notes[name]?483:555} w={name==='amount'?1310:1440}/>
 {notes[name]&&<div style={{position:'absolute',top:802,left:120,right:120}}><AccentTitle title={notes[name]} size={44} highlight={name==='explain'?'未启用':name==='bill'?'已消耗 0':'单次任务'} animate={false}/></div>}</>;
}
export function Segment5(){
 return <AbsoluteFill><FlowBg opacity={.65}/><CardSfxNarration active>
 {scenes.map(({from,name,highlight,english,title},i)=><Sequence key={from} from={from} durationInFrames={(scenes[i+1]?.from??SEGMENT5_FRAMES)-from}>
   <TopTitle english={english} title={title} highlight={highlight} animate={false}/><Body name={name}/>
 </Sequence>)}</CardSfxNarration><Subtitle cues={captions}/><Audio src={staticFile('segment5/voice.wav')}/></AbsoluteFill>;
}
