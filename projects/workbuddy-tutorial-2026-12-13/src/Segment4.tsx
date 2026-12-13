// Reuses ready UI-MediaFrame, UI-GlassCard, UI-SubtopicCards, UI-StitchPlate, UI-RecedeStack, UI-AccentTitle, UI-TopTitle, UI-FlowBg, UI-Subtitle and their native CardSfx.
import React from 'react';
import {AbsoluteFill,Audio,Sequence,spring,staticFile,useCurrentFrame,useVideoConfig} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {GlassCard} from '../components/ui-kit/GlassCard';
import {SubtopicCards} from '../components/ui-kit/SubtopicCards';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {RecedeStack} from '../components/ui-kit/RecedeStack';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfx,CardSfxNarration} from '../components/ui-kit/CardSfx';
import {FONTS} from '../components/ui-kit/fonts';
import captions from './segment4-captions.json';

export const SEGMENT4_FRAMES=1786;
const S={fields:210,scope:320,result:509,browser:605,links:860,checks:1057,closing:1433};

function MediaScene({name,english,title,highlight,width,height,note}:{name:string;english:string;title:string;highlight:string;width:number;height:number;note?:string}){
 const size=fitMedia(width,height,1344,756);
 return <AbsoluteFill>
  <TopTitle english={english} title={title} highlight={highlight} animate={false}/>
  <div style={{position:'absolute',left:(1920-size.width)/2,top:185+(756-size.height)/2}}>
   <MediaFrame src={staticFile('segment4/'+name+'.png')} sourceWidth={width} sourceHeight={height} maxWidth={1344} maxHeight={756} active activeFrom={0}/>
  </div>
  {note&&<div style={{position:'absolute',left:180,right:180,top:920}}><AccentTitle title={note} highlight="未展示" size={30} animate={false}/></div>}
 </AbsoluteFill>;
}

function Fields(){
 const frame=useCurrentFrame();const {fps}=useVideoConfig();
 const enter=spring({frame,fps,config:{damping:18,stiffness:150}});
 return <AbsoluteFill>
  <TopTitle english="FIELDS TO REQUEST" title="采集要求 标题作者链接与播放量" highlight="采集要求" animate={false}/>
  {([{n:3,text:'标题与作者'},{n:4,text:'视频链接'},{n:2,text:'页面播放量'}] as const).map((item,i)=><div key={item.n} style={{position:'absolute',left:150+i*560,top:400,opacity:Math.min(1,enter),transform:`translateY(${(1-enter)*35}px) scale(${.94+enter*.06})`}}>
   <GlassCard n={item.n} width={500} text={item.text} size={52}/>
  </div>)}
  <div style={{position:'absolute',left:180,right:180,top:760}}><AccentTitle title="作者与采集时间 本次实录未展示" highlight="未展示" size={36} animate={false}/></div>
 </AbsoluteFill>;
}
function Scope(){
 return <AbsoluteFill>
  <TopTitle english="SET THE COLLECTION SCOPE" title="限定取样范围 留下采集时间" highlight="取样范围" animate={false}/>
  <div style={{position:'absolute',left:190,top:300}}>
   <SubtopicCards title={'取样\n规则'} width={1540} items={[
    {name:'当前搜索',label:'排序范围',litAt:367-S.scope},
    {name:'只取三条',label:'相关视频',litAt:407-S.scope},
    {name:'采集时间',label:'建议补充',litAt:467-S.scope},
   ]}/>
  </div>
 </AbsoluteFill>;
}
function BrowserMethod(){
 const frame=useCurrentFrame();
 const title=frame<71?'扩展连好以后':frame<141?'在自己的标签页组里\n操作网页':'不占用系统鼠标\n可以继续用电脑';
 const highlight=frame<71?'连好':frame<141?'标签页组':'不占用系统鼠标';
 return <AbsoluteFill>
  <TopTitle english="HOW BROWSER CONTROL WORKS" title="浏览器操控的工作方式" highlight="浏览器操控" animate={false}/>
  <div style={{position:'absolute',left:270,top:300}}>
   <StitchPlate width={1380} height={480}><AccentTitle title={title} highlight={highlight} size={78} animate={false}/></StitchPlate>
  </div>
  <CardSfx cues={[{at:71,action:'pop',sound:'text-tap',volume:.035},{at:141,action:'pop',sound:'text-air',volume:.035}]}/>
 </AbsoluteFill>;
}
function Checks(){
 const frame=useCurrentFrame();
 return <AbsoluteFill>
  <TopTitle english="CHECK THE OUTPUT" title={frame<337?'检查异常与无关结果':'每条资料 都要能回源核对'} highlight={frame<337?'检查':'回源核对'} animate={false}/>
  <div style={{position:'absolute',left:190,top:300}}>
   <SubtopicCards title={'结果\n检查'} width={1540} items={[
    {name:'人工处理',label:'遇到验证码',litAt:1066-S.checks},
    {name:'标记缺失',label:'数字不猜',litAt:1151-S.checks},
    {name:'排除结果',label:'广告与无关',litAt:1262-S.checks},
   ]}/>
  </div>
 </AbsoluteFill>;
}
function Closing(){
 const frame=useCurrentFrame();
 return <AbsoluteFill>
  <TopTitle english="REUSE THE SAME METHOD" title={frame<192?'先收三条 换主题也能复用':'范围与表格字段 都写清楚'} highlight={frame<192?'复用':'写清楚'} animate={false}/>
  <RecedeStack keep={2} layers={[
   {at:0,node:<div style={{position:'absolute',left:180,top:310}}><GlassCard n={2} width={1180} text={<>先收三条<br/>看清整个过程</>} size={74}/></div>},
   {at:114,node:<div style={{position:'absolute',left:360,top:350}}><GlassCard n={5} width={1180} text={<>换个主题<br/>也能沿用</>} size={74}/></div>},
   {at:192,node:<div style={{position:'absolute',left:270,top:300}}><StitchPlate width={1380} height={480} animate={false}><AccentTitle title={frame<268?'范围与表格字段\n写清楚':'结果才好查\n方便继续使用'} highlight={frame<268?'写清楚':'结果才好查'} size={84} animate={false}/></StitchPlate></div>},
  ]}/>
  <CardSfx cues={[{at:268,action:'pop',sound:'text-tap',volume:.03}]}/>
 </AbsoluteFill>;
}
export function Segment4(){
 const frame=useCurrentFrame();
 return <AbsoluteFill style={{fontFamily:FONTS.heading}}>
  <FlowBg opacity={.65}/>
  <CardSfxNarration active={frame<1774}>
   <Sequence from={0} durationInFrames={S.fields}><MediaScene name="instruction" english="BROWSER CONTROL DEMO" title="去B站找三条WorkBuddy教程" highlight="三条" width={1280} height={720}/></Sequence>
   <Sequence from={S.fields} durationInFrames={S.scope-S.fields}><Fields/></Sequence>
   <Sequence from={S.scope} durationInFrames={S.result-S.scope}><Scope/></Sequence>
   <Sequence from={S.result} durationInFrames={S.browser-S.result}><MediaScene name="result" english="THE RECORDED OUTPUT" title="本次实录 标题点赞播放与原链接" highlight="实录" width={2448} height={1377}/></Sequence>
   <Sequence from={S.browser} durationInFrames={S.links-S.browser}><BrowserMethod/></Sequence>
   <Sequence from={S.links} durationInFrames={S.checks-S.links}><MediaScene name="links" english="RETURN TO THE ORIGINAL SOURCE" title="回原页 核对标题作者与链接" highlight="核对" width={1070} height={540} note="作者与采集时间 本次录屏未展示"/></Sequence>
   <Sequence from={S.checks} durationInFrames={S.closing-S.checks}><Checks/></Sequence>
   <Sequence from={S.closing} durationInFrames={SEGMENT4_FRAMES-S.closing}><Closing/></Sequence>
  </CardSfxNarration>
  <Subtitle cues={captions}/>
  <Audio src={staticFile('segment4-narration.wav')}/>
 </AbsoluteFill>;
}
