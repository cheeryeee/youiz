// UI-MediaFrame, UI-CameraFlight, UI-ChromeCard, UI-AccentTitle, UI-StitchPlate, UI-FlowBg, UI-TopTitle, UI-Subtitle, UI-LetterspaceWaterOutro
import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {CameraFlight} from '../components/ui-kit/CameraFlight';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxProvider} from '../components/ui-kit/CardSfx';
import {LetterspaceMaterialize} from '../components/projects/UI-LetterspaceWaterOutro';

export const CLOSING_VOICE_FRAMES=614;
export const CLOSING_FRAMES=764;
export const closingCaptions=[
 {start:0,end:1.54,text:'这期先用这几个任务'},
 {start:1.54,end:3.5,text:'把 WorkBuddy 的工作方式过一遍'},
 {start:3.5,end:5.68,text:'你可以从一个手头有材料的任务开始'},
 {start:5.68,end:8.08,text:'把输入和交付文件说清楚'},
 {start:8.08,end:9.82,text:'跑完检查结果'},
 {start:9.82,end:11.52,text:'查看实际费用'},
 {start:11.52,end:14.4,text:'再决定你要不要做成固定的流程'},
 {start:14.4,end:16.88,text:'本期视频到此结束'},
 {start:16.88,end:18.76,text:'需要整理的相关文章'},
 {start:18.76,end:20.22,text:'可以进去领取'},
];
const media=[
 {src:'segment4/links.png',w:1070,h:540,label:'网页资料',at:0},
 {src:'segment5/summary.png',w:547,h:299,label:'系统摘要',at:12},
 {src:'segment6/files.png',w:1260,h:500,label:'录音文档',at:26},
];
const nodes=[
 {at:0,title:'从手头材料开始',subtitle:'START WITH MATERIALS'},
 {at:85,title:'说清输入和交付',subtitle:'DEFINE INPUT AND OUTPUT'},
 {at:156,title:'检查实际结果',subtitle:'CHECK THE RESULT'},
 {at:206,title:'查看实际费用',subtitle:'REVIEW THE COST'},
 {at:254,title:'再决定固定流程',subtitle:'THEN BUILD A ROUTINE'},
];
export function Closing9(){return <AbsoluteFill>
 <Sequence durationInFrames={CLOSING_VOICE_FRAMES}>
  <FlowBg opacity={.65}/>
  {/* Preserve each component's native sound/timing in the calibrated single-owner WAV. */}
  <CardSfxProvider enabled={false}>
   <Sequence durationInFrames={105}>
    <TopTitle english="A FEW REAL TASKS" title="回到实际交付的文件" highlight="实际交付" animate={false}/>
    {media.map((m,i)=>{const size=fitMedia(m.w,m.h,530,380);return <Sequence key={m.src} from={m.at}>
     <div style={{position:'absolute',left:105+i*595,top:420-size.height/2}}><MediaFrame src={staticFile(m.src)} sourceWidth={m.w} sourceHeight={m.h} maxWidth={530} maxHeight={380} active activeFrom={0}/></div>
     <div style={{position:'absolute',left:105+i*595,top:665,width:530}}><AccentTitle title={m.label} highlight={m.label} size={44} animate={false}/></div>
    </Sequence>})}
   </Sequence>
   <Sequence from={105} durationInFrames={327}>
    <CameraFlight fly={18} hop={.15} nodes={nodes.map((n,i)=>({at:n.at,width:1100,height:330,children:<ChromeCard width={1100} height={330} layout="bar" align="center" title={n.title} subtitle={n.subtitle} number={`0${i+1}`} active animateFrom={null}/>}))}/>
    <TopTitle english="START SMALL AND VERIFY" title="先完成一个具体任务" highlight="具体任务" animate={false}/>
   </Sequence>
   <Sequence from={432} durationInFrames={74}>
    <TopTitle english="WORKBUDDY IN PRACTICE" title="本期演示到这里" highlight="演示" animate={false}/>
    <AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><AccentTitle title="从一个任务开始" highlight="一个任务" size={118}/></AbsoluteFill>
   </Sequence>
   <Sequence from={506} durationInFrames={108}>
    <TopTitle english="FURTHER READING" title="本期相关的教程文章" highlight="教程文章" animate={false}/>
    <AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><StitchPlate width={1290} height={380}><AccentTitle title="相关文章整理" highlight="相关文章" size={100} animate={false}/></StitchPlate></AbsoluteFill>
   </Sequence>
  </CardSfxProvider>
  <Subtitle cues={closingCaptions}/>
  <Audio src={staticFile('closing9/mix.wav')}/>
 </Sequence>
 <Sequence from={CLOSING_VOICE_FRAMES} durationInFrames={150}><LetterspaceMaterialize/></Sequence>
</AbsoluteFill>}
