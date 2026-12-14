// Reuses approved FlowBg, TopTitle, StitchPlate, GlassCard, MediaFrame, ChromeCard, AccentTitle, Subtitle and native CardSfx.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {GlassCard} from '../components/ui-kit/GlassCard';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {MediaFrame} from '../components/ui-kit/MediaFrame';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfx, CardSfxNarration} from '../components/ui-kit/CardSfx';
import {FONTS} from '../components/ui-kit/fonts';
import captions from './captions.json';

// GlassCard has no native entrance; use the approved single spring and keep its native sound.
function GlassEntrance({children}:{children:React.ReactNode}) {
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const p=spring({frame,fps,config:{damping:18,stiffness:150}});
  return <div style={{opacity:p,transform:`translateY(${(1-p)*26}px) scale(${.96+.04*p})`}}>{children}</div>;
}

// StitchPlate: one question, with the real spoken change at 2.12 s and no added exit animation.
function Hook() {
  const frame=useCurrentFrame();
  const question=frame>=64;
  return <AbsoluteFill>
    <TopTitle english="YOUR FIRST AI TASK" title="想用 AI 却不知道从哪开始" highlight="AI" animate={false}/>
    <div style={{position:'absolute',left:250,top:263}}>
      <StitchPlate width={1420} height={570} watermark="?">
        <AccentTitle title={question?'却不知道\n从哪开始':'想用 AI\n帮自己干点活'} highlight={question?'从哪开始':'AI'} size={101} animate={false}/>
      </StitchPlate>
    </div>
    <CardSfx cues={[{at:64,action:'pop',sound:'text-tap'}]}/>
  </AbsoluteFill>;
}

// GlassCard: three parallel everyday tasks, with native materials and colors intact.
function Everyday() {
  const tasks=[{n:3 as const,text:'查资料',at:0},{n:5 as const,text:'整理录音',at:24},{n:4 as const,text:'做表格',at:49}];
  return <AbsoluteFill>
    <TopTitle english="START WITH EVERYDAY TASKS" title="就从日常任务开始" highlight="日常任务" animate={false}/>
    {tasks.map((task,i)=><div key={task.text} style={{position:'absolute',left:105+i*605,top:446}}>
      <Sequence from={task.at} layout="none">
        <GlassEntrance><GlassCard n={task.n} width={500} text={task.text} size={51}/></GlassEntrance>
      </Sequence>
    </div>)}
  </AbsoluteFill>;
}

// MediaFrame: the complete original 1440 x 929 screenshot, no crop, rotation or added camera drift.
function Software() {
  return <AbsoluteFill>
    <TopTitle english="WORKBUDDY WALKTHROUGH" title="WorkBuddy 从基础设置到实操" highlight="WorkBuddy" animate={false}/>
    <div style={{position:'absolute',left:(1920-1440*720/929)/2,top:195}}>
      <MediaFrame src={staticFile('workbuddy.png')} sourceWidth={1440} sourceHeight={929} maxWidth={1440} maxHeight={720} active activeFrom={0}/>
    </div>
  </AbsoluteFill>;
}

// ChromeCard: numbered instructions synced to speech; MediaFrame remains a real screenshot.
function Steps() {
  const frame=useCurrentFrame();
  const current=frame<52?0:frame<76?1:2;
  const steps=[{title:'先点哪里',at:0},{title:'任务怎么说',at:52},{title:'怎么看结果',at:76}];
  return <AbsoluteFill>
    <TopTitle english="CLICK  /  ASK  /  CHECK" title="每一步都带你过一遍" highlight="每一步" animate={false}/>
    {steps.map((step,i)=><div key={step.title} style={{position:'absolute',left:104,top:278+i*192}}>
      <Sequence from={step.at} layout="none">
        <ChromeCard layout="bar" align="center" title={step.title} number={String(i+1).padStart(2,'0')} width={530} height={150} active={i===current}/>
      </Sequence>
    </div>)}
    <div style={{position:'absolute',left:762,top:234}}>
      <MediaFrame src={staticFile('workbuddy.png')} sourceWidth={1440} sourceHeight={929} maxWidth={1040} maxHeight={680} active activeFrom={0} animateFrom={-30} sound={false}/>
    </div>
  </AbsoluteFill>;
}

// AccentTitle: a short invitation fits the remaining 2.6 s without inserting a longer fixed card.
function Start() {
  return <AbsoluteFill>
    <TopTitle english="START YOUR FIRST TASK" title="现在就开始" highlight="开始" animate={false}/>
    <div style={{position:'absolute',left:180,right:180,top:385}}>
      <AccentTitle title={'打开 WorkBuddy\n做完第一个任务'} highlight={['WorkBuddy','第一个任务']} size={108}/>
    </div>
  </AbsoluteFill>;
}

export function Opening() {
  return <AbsoluteFill style={{fontFamily:FONTS.heading}}>
    <FlowBg opacity={.65}/>
    <CardSfxNarration active>
      <Sequence from={0} durationInFrames={104}><Hook/></Sequence>
      <Sequence from={104} durationInFrames={143}><Everyday/></Sequence>
      <Sequence from={247} durationInFrames={146}><Software/></Sequence>
      <Sequence from={393} durationInFrames={143}><Steps/></Sequence>
      <Sequence from={536} durationInFrames={78}><Start/></Sequence>
    </CardSfxNarration>
    <Subtitle cues={captions}/>
    <Audio src={staticFile('narration.mp3')}/>
  </AbsoluteFill>;
}
