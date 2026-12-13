// Reuses ready UI-ChromeCard, UI-MediaFrame, UI-StitchPlate, UI-AccentTitle, UI-TopTitle, UI-FlowBg, UI-Subtitle and native CardSfx.
import React from 'react';
import {AbsoluteFill,Audio,Img,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfx,CardSfxNarration} from '../components/ui-kit/CardSfx';
import {FONTS} from '../components/ui-kit/fonts';
import captions from './segment3-captions.json';

export const SEGMENT3_FRAMES=1139;
export const PREPARATION_FRAMES=246+SEGMENT3_FRAMES;

function Still({name}:{name:string}){
 return <Img src={staticFile('segment3/'+name+'.png')} style={{width:'100%',height:'100%',display:'block'}}/>;
}
function Footage({name}:{name:string}){
 return <OffthreadVideo src={staticFile('segment3/'+name+'.mp4')} muted style={{width:'100%',height:'100%',display:'block'}}/>;
}
function MediaScene({english,title,highlight,children,sourceWidth=1920,sourceHeight=1080}:{english:string;title:string;highlight:string;children:React.ReactNode;sourceWidth?:number;sourceHeight?:number}){
 const size=fitMedia(sourceWidth,sourceHeight,1344,756);
 return <AbsoluteFill>
  <TopTitle english={english} title={title} highlight={highlight} animate={false}/>
  <div style={{position:'absolute',left:(1920-size.width)/2,top:185+(756-size.height)/2}}>
   <MediaFrame sourceWidth={sourceWidth} sourceHeight={sourceHeight} maxWidth={1344} maxHeight={756} active activeFrom={0} animateFrom={0} media={children}/>
  </div>
 </AbsoluteFill>;
}
function Requirements(){
 const frame=useCurrentFrame();
 const items=[
  {title:'资料位置',subtitle:'SOURCE',pill:'资料在哪',at:82},
  {title:'具体任务',subtitle:'TASK',pill:'要做什么',at:112},
  {title:'交付文件',subtitle:'DELIVERABLE',pill:'最后交什么',at:134},
  {title:'确认边界',subtitle:'CONFIRMATION',pill:'哪些地方需要你确认',at:158},
 ];
 return <AbsoluteFill>
  <TopTitle english="BEFORE YOU SEND A TASK" title="先说清楚这四件事" highlight="四件事" animate={false}/>
  {items.map((item,index)=><div key={item.title} style={{position:'absolute',left:180+index*400,top:264}}>
   <ChromeCard title={item.title} subtitle={item.subtitle} pill={item.pill} number={String(index+1).padStart(2,'0')} width={360} height={520} active={frame>=item.at} animateFrom={index*6}/>
  </div>)}
  <CardSfx cues={items.map(item=>({at:item.at,action:'merge' as const,sound:'data-tick' as const,volume:.035}))}/>
 </AbsoluteFill>;
}
function BrowserSetup(){
 const frame=useCurrentFrame();
 const title=frame<84?'到设置里找到浏览器操控':frame<125?'安装对应浏览器的扩展':'打开浏览器控制开关';
 return <MediaScene english="SET UP BROWSER CONTROL" title={title} highlight={frame<84?'浏览器操控':frame<125?'扩展':'控制开关'}>
  <Sequence from={0} durationInFrames={84}><Footage name="browser-settings"/></Sequence>
  <Sequence from={84} durationInFrames={41}><Still name="browser-installed"/></Sequence>
  <Sequence from={125} durationInFrames={54}><Footage name="browser-enable"/></Sequence>
  <CardSfx cues={[{at:84,action:'pop',sound:'ui-tick',volume:.035},{at:125,action:'pop',sound:'data-tick',volume:.035}]}/>
 </MediaScene>;
}
function CheckConnection(){
 return <AbsoluteFill>
  <TopTitle english="CHECK THE EXTENSION CONNECTION" title="确认连接再开始" highlight="连接" animate={false}/>
  <div style={{position:'absolute',left:270,top:300}}>
   <StitchPlate width={1380} height={480}>
    <AccentTitle title={'浏览器里\n确认已连接'} highlight="已连接" size={94} animate={false}/>
   </StitchPlate>
  </div>
 </AbsoluteFill>;
}
function ComputerSetup(){
 return <AbsoluteFill>
  <TopTitle english="SET UP COMPUTER CONTROL" title="电脑操控 按当前系统提示设置" highlight="电脑操控" animate={false}/>
  <div style={{position:'absolute',left:250,top:410}}>
   <ChromeCard layout="bar" align="center" title="按系统提示安装与授权" subtitle="FOLLOW YOUR SYSTEM PROMPTS" width={1420} height={230} active animateFrom={0}/>
  </div>
 </AbsoluteFill>;
}
export function Segment3(){
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{fontFamily:FONTS.heading}}>
  <FlowBg opacity={.65}/>
  <CardSfxNarration active={frame<1127}>
   <Sequence from={0} durationInFrames={200}><Requirements/></Sequence>
   <Sequence from={200} durationInFrames={188}>
    <MediaScene english="MAKE THE REQUEST SPECIFIC" title="网站 数量 字段 格式都写清楚" highlight="写清楚"><Still name="instruction"/></MediaScene>
   </Sequence>
   <Sequence from={388} durationInFrames={91}>
    <MediaScene english="CHECK THE ACTUAL OUTPUT" title="拿着要求 检查实际结果" highlight="检查实际结果" sourceWidth={2448} sourceHeight={1377}><Still name="result"/></MediaScene>
   </Sequence>
   <Sequence from={479} durationInFrames={179}><BrowserSetup/></Sequence>
   <Sequence from={658} durationInFrames={85}><CheckConnection/></Sequence>
   <Sequence from={743} durationInFrames={136}><ComputerSetup/></Sequence>
   <Sequence from={879} durationInFrames={99}>
    <MediaScene english="CHOOSE AN AVAILABLE MODEL" title="模型先选可用 成本合适的" highlight="成本合适"><Footage name="models"/></MediaScene>
   </Sequence>
   <Sequence from={978} durationInFrames={95}>
    <MediaScene english="RECORD THE TASK DURATION" title="跑完以后 记录实际用时" highlight="实际用时" sourceWidth={1280} sourceHeight={360}><Still name="elapsed"/></MediaScene>
   </Sequence>
   <Sequence from={1073} durationInFrames={66}>
    <MediaScene english="CHECK THE ACTUAL USAGE" title="查看实际消耗 留下记录再对比" highlight="实际消耗" sourceWidth={2040} sourceHeight={720}><Still name="usage"/></MediaScene>
   </Sequence>
  </CardSfxNarration>
  <Subtitle cues={captions}/>
  <Audio src={staticFile('segment3-narration.wav')}/>
 </AbsoluteFill>;
}
