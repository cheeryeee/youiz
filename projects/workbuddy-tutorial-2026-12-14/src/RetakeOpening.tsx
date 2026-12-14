// Reuses library Subtitle, TopTitle, FONTS and real user-provided recordings; no standalone cards.
import React from 'react';
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {TopTitle} from '../components/ui-kit/TopTitle';
import './fonts';
const cues=[
 {start:0,end:2.42,text:'从零到一玩转 WorkBuddy'},
 {start:2.42,end:4.02,text:'这期用 WorkBuddy'},
 {start:4.02,end:6.18,text:'从基础设置到实际操作'},
 {start:6.18,end:7.84,text:'一步步做出来'},
 {start:7.84,end:9.26,text:'打开以后点哪里'},
 {start:9.26,end:9.96,text:'怎么做'},
 {start:9.96,end:11.48,text:'怎么说'},
 {start:11.48,end:13.24,text:'怎么做都可以'},
];
const shots=[{from:0,to:120,file:'intro.mp4'},{from:120,to:185,file:'settings.mp4'},{from:185,to:290,file:'task.mp4'},{from:290,to:397,file:'result.mp4'}];
export const RetakeOpening:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{backgroundColor:'#080B12'}}>
  {shots.map(s=><Sequence key={s.file} from={s.from} durationInFrames={s.to-s.from}>
   <OffthreadVideo muted src={staticFile('retake/'+s.file)} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
  </Sequence>)}
  {f<73&&<><AbsoluteFill style={{background:'linear-gradient(to bottom,rgba(0,0,0,.88),transparent 35%)'}}/><TopTitle english="WORKBUDDY STEP BY STEP" title="从零到一 玩转 WorkBuddy" highlight="WorkBuddy" animate={false}/></>}
  <div style={{position:'absolute',bottom:0,width:'100%',height:160,background:'linear-gradient(transparent,rgba(0,0,0,.88))'}}/>
  <Subtitle cues={cues}/>
  <Audio src={staticFile('retake/opening-voice.wav')}/>
 </AbsoluteFill>;
};
