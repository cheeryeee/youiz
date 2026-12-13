// Reuses ready UI-FlowBg, UI-TopTitle, UI-MediaFrame, UI-Subtitle and CardSfx; the media slot shows only genuine supplied footage.
import React from 'react';
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame} from '../components/ui-kit/MediaFrame';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfx, CardSfxNarration} from '../components/ui-kit/CardSfx';
import {FONTS} from '../components/ui-kit/fonts';
import captions from './segment2-captions.json';

export const SEGMENT2_FRAMES=276;
const shots=[
  {id:'create',from:0,frames:48},
  {id:'name',from:48,frames:42},
  {id:'media',from:90,frames:42},
  {id:'menu',from:162,frames:30},
  {id:'picker',from:192,frames:54},
];
function DemoFootage(){
  return <AbsoluteFill>
    {shots.map(shot=><Sequence key={shot.id} from={shot.from} durationInFrames={shot.frames}>
      <OffthreadVideo src={staticFile(`segment2/${shot.id}.mp4`)} muted style={{width:'100%',height:'100%'}}/>
    </Sequence>)}
    <Sequence from={132} durationInFrames={30}>
      <Img src={staticFile('segment2/media-held.png')} style={{width:'100%',height:'100%'}}/>
    </Sequence>
    <Sequence from={246} durationInFrames={30}>
      <Img src={staticFile('segment2/picker-held.png')} style={{width:'100%',height:'100%'}}/>
    </Sequence>
  </AbsoluteFill>;
}

export function Segment2(){
  const frame=useCurrentFrame();
  const stage=frame<90?0:frame<162?1:2;
  const titles=[
    {english:'STEP 01 / CREATE YOUR FOLDER',title:'新建文件夹 WorkBuddy 演示',highlight:'WorkBuddy 演示'},
    {english:'STEP 02 / ADD YOUR SOURCE FILE',title:'把这次要用的素材放进去',highlight:'素材'},
    {english:'STEP 03 / CHOOSE THE WORKING FOLDER',title:'新建任务 选择工作目录',highlight:'工作目录'},
  ];
  return <AbsoluteFill style={{fontFamily:FONTS.heading}}>
    <FlowBg opacity={.65}/>
    <TopTitle {...titles[stage]} animate={false}/>
    <CardSfxNarration active={frame<246}>
      <div style={{position:'absolute',left:288,top:185}}>
        <MediaFrame sourceWidth={1920} sourceHeight={1080} maxWidth={1344} maxHeight={756}
          active activeFrom={0} animateFrom={0} media={<DemoFootage/>}/>
      </div>
      <CardSfx cues={[
        {at:48,action:'pop',sound:'ui-tick',volume:.04},
        {at:90,action:'swipe',sound:'card-slide',volume:.035},
        {at:162,action:'pop',sound:'ui-tick',volume:.04},
        {at:201,action:'pop',sound:'data-tick',volume:.04},
      ]}/>
    </CardSfxNarration>
    <Subtitle cues={captions}/>
    <Audio src={staticFile('segment2-narration.wav')}/>
  </AbsoluteFill>;
}
