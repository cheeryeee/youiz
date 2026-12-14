// Reuses approved UI-CollabTopicOpener and Subtitle; followed by actual user screen recordings.
import React from 'react';
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {CollabTopicOpener} from '../components/projects/UI-CollabTopicOpener';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxNarration} from '../components/ui-kit/CardSfx';
const cues=[
 {start:0,end:2.05,text:'从零到一玩转 WorkBuddy'},
 {start:2.1,end:3.5,text:'这期用 WorkBuddy'},
 {start:3.58,end:4.52,text:'从基础设置'},
 {start:4.6,end:5.48,text:'到实际操作'},
 {start:5.48,end:6.64,text:'一步步做出来'},
 {start:6.74,end:7.9,text:'打开以后点哪里'},
 {start:7.9,end:8.5,text:'怎么做'},
 {start:8.64,end:9.1,text:'怎么说'},
];
export const Mp3Opening:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill style={{background:'#080B12'}}>
  <Sequence durationInFrames={164}><CardSfxNarration active><CollabTopicOpener topic="从零到一玩转WorkBuddy" titleBreak={6} titleSize={80} brand={null} boardTitle="WorkBuddy 入门" episode="实操教程" headerLabel="本期主题" headerDetail="基础设置到实操" progressLabel="把第一个任务做完" typeAt={4} typeDuration={42} gatherAt={66} gatherDuration={28} notes={[
   {title:'查资料\n保留来源',meta:'网页任务'},{title:'整理录音\n核对原话',meta:'音频文档'},
   {title:'做成表格\n检查字段',meta:'交付文件'},{title:'打开软件\n看看结果',meta:'实际操作'},
   {title:'说清任务\n输入和输出',meta:'任务要求'},{title:'看用时\n核对消耗',meta:'实际成本'},
  ]} actors={[{name:'查资料',initial:'查'},{name:'录音',initial:'音'},{name:'表格',initial:'表'},{name:'核对',initial:'核'},{name:'实操',initial:'实'}]}/></CardSfxNarration></Sequence>
  <Sequence from={164} durationInFrames={73}><OffthreadVideo src={staticFile('retake/task.mp4')} muted style={{width:'100%',height:'100%'}}/></Sequence>
  <Sequence from={237} durationInFrames={36}><OffthreadVideo src={staticFile('retake/result.mp4')} muted startFrom={30} style={{width:'100%',height:'100%'}}/></Sequence>
  <Subtitle cues={cues} bottom={f<164?134:50}/>
  <Audio src={staticFile('retake/mp3-opening-voice.wav')}/>
 </AbsoluteFill>;
};
