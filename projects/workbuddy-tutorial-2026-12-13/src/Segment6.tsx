// Reuses UI-FlowBg, UI-TopTitle, UI-MediaFrame, UI-GlassCard, UI-StitchPlate, UI-AccentTitle, UI-Subtitle and native CardSfx.
import React from 'react';
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {GlassCard} from '../components/ui-kit/GlassCard';
import q from './segment6-quotes.json';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxNarration} from '../components/ui-kit/CardSfx';
import captions from './segment6-captions.json';
import scenes from './segment6-scenes.json';

export const SEGMENT6_FRAMES=2260;
const media:Record<string,[number,number,number?]>={
 files:[1260,500],input:[1126,430],send:[1440,716,.8],usage:[1256,642],empty:[1400,382],todo:[1400,382],
 scroll:[900,1160,.88],name:[1344,756,1],model:[1344,756,1],promise:[1344,756,.96]
};
function Frame({name,center=550,w=1440,h=740,x=960}:{name:string;center?:number;w?:number;h?:number;x?:number}){
 const [sw,sh,rate]=media[name];const size=fitMedia(sw,sh,w,h);
 const replay=['name','model','promise'].includes(name);
 return <div style={{position:'absolute',top:center-size.height/2,left:x-size.width/2}}>
  <MediaFrame sourceWidth={sw} sourceHeight={sh} maxWidth={w} maxHeight={h} active sound={!replay} animateFrom={replay?-25:0}
   src={rate?undefined:staticFile('segment6/'+name+'.png')}
   media={rate?<OffthreadVideo muted playbackRate={rate} src={staticFile('segment6/'+name+'.mp4')} style={{width:'100%',height:'100%'}}/>:undefined}/>
 </div>;
}
function Plate({label,body,hi,y=550,size=52,focus=true}:{label:string;body:string;hi:string;y?:number;size?:number;focus?:boolean}){
 return <div style={{position:'absolute',left:215,top:y-142,opacity:focus?1:.72}}>
 <StitchPlate width={1490} height={284} animate={y!==724}>
 <AccentTitle title={label} size={32} color="#D9D8D6" animate={false}/>
 <AccentTitle title={body} size={size} highlight={hi} animate={false}/>
 </StitchPlate></div>;
}
function Body({name}:{name:string}){
 const f=useCurrentFrame();
 if(name==='types')return <>{(['会议录音','个人口播'] as const).map((t,i)=><Sequence key={t} from={i*26}><div style={{position:'absolute',left:225+i*760,top:404}}><GlassCard n={i?2:5} width={700} text={t} size={66}/></div></Sequence>)}</>;
 if(name==='list')return <><Frame name="files" center={492} w={1330}/><div style={{position:'absolute',top:807,width:1920}}><AccentTitle title={f<64?'保存到当前工作文件夹':f<81?'01  逐字稿':f<104?'02  内容摘要':f<148?'03  待办':'04  待确认'} highlight={['逐字稿','内容摘要','待办','待确认']} size={49} animate={false}/></div></>;
 if(name==='scroll')return <><Frame name="scroll" x={595} h={726}/><div style={{position:'absolute',top:356,left:965,width:724}}><AccentTitle title={'模型名字\n人名\n产品名'} highlight={f<94?'模型名字':f<114?'人名':'产品名'} size={84} animate={false}/></div></>;
 if(name==='person')return <><Plate y={385} label="原片字幕   00:05" body="我是大鱼" hi="大鱼"/><Plate y={724} label="01_逐字稿.md" body={q.person} hi="大勇"/></>;
 if(name==='claude')return <Plate label="01_逐字稿.md   01:02" body={q.model} hi="Claude" size={68}/>;
 if(name==='point')return <><Plate y={385} label="02_内容摘要.md   个人观点" body={q.idea} hi="不一定" focus={f<74||f>142} size={47}/><Plate y={724} label="01_逐字稿.md   原话" body={q.point} hi="不一定" focus={f>=74&&f<=142} size={46}/></>;
 if(name==='action'||name==='example')return <><Plate y={385} label={name==='example'?'01_逐字稿.md   比如说':'明确行动   01_逐字稿.md'} body={name==='example'?q.example:q.action} hi={name==='example'?'比如说':'我会一一回答'}/><Plate y={724} label={name==='example'?'02_内容摘要.md   举例 / 案例':'举例   01_逐字稿.md'} body={name==='example'?'AI 设计师做 IP vs 不懂设计的人做 IP':q.example} hi={name==='example'?'AI 设计师':'比如说'}/></>;
 if(name==='summary')return <Plate label="02_内容摘要.md   判断是否需要升级模型" body={q.focus.replace('，','，\n')} hi="真实案例" size={46}/>;
 if(name==='cost'||name==='rule')return <Plate label={name==='rule'?'待办表填写规则':'消耗明细'} body={name==='rule'?'没有提到的字段写「未提及」':'音频处理是否收费要单独核对'} hi={name==='rule'?'未提及':'音频处理'} size={64}/>;
 return <Frame name={name}/>;
}
export function Segment6(){
 return <AbsoluteFill><FlowBg opacity={.65}/><CardSfxNarration active>
 {scenes.map(({from,name,highlight,english,title},i)=><Sequence key={from} from={from} durationInFrames={(scenes[i+1]?.from??SEGMENT6_FRAMES)-from}>
   <TopTitle english={english} title={title} highlight={highlight} animate={false}/><Body name={name}/>
 </Sequence>)}</CardSfxNarration><Subtitle cues={captions}/><Audio src={staticFile('segment6/voice.wav')}/></AbsoluteFill>;
}
