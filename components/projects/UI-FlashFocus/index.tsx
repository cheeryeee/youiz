// User-approved FlashFocus; adapted from video-shotcraft. Full-screen FlowBg stage; content and sound are configurable.
import React from 'react';
import {useCurrentFrame,Audio,Sequence,staticFile} from 'remotion';
import {Stage,Logo,Brackets,C,p,out,lerp} from './common';
export const examples=[
{en:'TOOL SPOTLIGHT',title:'这次推荐的工具',focus:'Claude',sub:'从问题出发，选合适的工具',footer:'长文写作 / 思路梳理 / 信息整理',icon:'claude'},
{en:'PROMPT ESSENTIAL',title:'提示词里，先说清楚',focus:'任务背景',sub:'你是谁，准备完成什么任务',footer:'再补目标 / 格式 / 限制条件',icon:''},
{en:'FIRST VERSION',title:'别只停在想法里',focus:'第一版',sub:'先做出可以展示的东西',footer:'做出来 / 拿反馈 / 再修改',icon:''}];
export type FlashFocusProps={variant?:'tool'|'prompt'|'result';content?:Partial<(typeof examples)[number]>;withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;};
export const FlashFocus=({variant='tool',content,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:FlashFocusProps)=>{const n=useCurrentFrame(),v=["tool", "prompt", "result"].indexOf(variant),d={...examples[v],...content};const times=[30,52,70];let seg=-1;times.forEach((t,i)=>{if(n>=t)seg=i});const last=seg<0?0:times[seg],settle=1-out(p(n,last,6));
const base=seg<0?lerp(1,1.035,p(n,0,30)):[1,1.38,2.45][seg];
const zoom=base*(seg<0?1:1+.03*settle)*(seg===2?1+.012*p(n,80,95):1);
const cy=seg<0?540:[540,495,570][seg];
const flash=seg>=0?.95*(1-out(p(n,last,4))):0;
const next=times[seg+1],focus=next!==undefined&&n>=next-8&&n<next;
const af=focus?lerp(1.3,1,out(p(n,next-8,6))):1;
return <Stage backgroundOffsetFrames={backgroundOffsetFrames}>{withSfx&&<Audio src={sfxSrc??staticFile("flash-focus/"+variant+".wav")}/>}<div style={{position:'absolute',inset:0,transformOrigin:'960px 540px',transform:'translateY('+(-16*(seg<0?0:settle))+'px) scale('+zoom+')'}}>
<div style={{position:'absolute',left:0,top:540-cy,width:1920,height:1080}}>
<div style={{position:'absolute',left:500,top:200,width:920,height:680,borderRadius:30,background:'linear-gradient(145deg,#2c2823,#17191e 80%)',border:'1px solid #8a766150',boxShadow:'0 45px 130px #0008',boxSizing:'border-box'}}>
<div style={{position:'absolute',top:45,left:55,right:55,display:'flex',alignItems:'center',justifyContent:'space-between',fontSize:19,letterSpacing:4,color:C.accent}}><span>{d.en}</span><span>✦</span></div>
<div style={{position:'absolute',left:55,right:55,top:90,textAlign:'center',fontSize:38,color:'#d4cabd'}}>{d.title}</div>
<div style={{position:'absolute',left:55,right:55,top:202,height:1,background:'#d5b58a40'}}/>
<div style={{position:'absolute',left:55,top:235,width:810,height:160,display:'flex',alignItems:'center',justifyContent:'center',gap:26}}>
{d.icon&&<Logo name={d.icon} size={114}/>}<div style={{fontFamily:'Heavy',fontSize:d.icon?94:108,color:'#ffe0a5',whiteSpace:'nowrap'}}>{d.focus}</div>
</div>
<div style={{position:'absolute',left:55,right:55,top:435,textAlign:'center',fontSize:32,color:'#e0d7cc'}}>{d.sub}</div>
<div style={{position:'absolute',left:55,right:55,top:525,height:1,background:'#d5b58a40'}}/>
<div style={{position:'absolute',left:55,top:630,fontSize:25,color:'#ad9e8c'}}>{d.footer}</div>
</div>
{n<30&&[6,15,24].map((t,i)=><div key={t} style={{position:'absolute',left:i===1?1640:210,top:250+i*210,width:70,height:70,borderRadius:70,background:'radial-gradient(white,transparent 65%)',opacity:n>=t&&n<t+3?.45*(1-(n-t)/3):0}}/>)}
</div></div>
<Brackets x={90} y={75} w={1740} h={930} color="#fff9" opacity={.5}/>
{focus&&<Brackets x={960-650*af} y={540-300*af} w={1300*af} h={600*af} color={n>=next-3?C.accent:'#f4f0e8'}/>}
<div style={{position:'absolute',left:120,top:105,fontSize:20,color:'#e6d1b2',letterSpacing:4}}>FOCUS / {seg<0?'LIVE':('0'+(seg+1))}</div>
<div style={{position:'absolute',right:120,bottom:105,fontSize:23,color:C.accent,opacity:p(n,84,12)}}>✓ 重点定格</div>
{flash>0&&<div style={{position:'absolute',inset:0,background:'#fff',opacity:flash}}/>}
</Stage>}

export default FlashFocus;
export const FlashFocusDemo=()=> <>{(["tool", "prompt", "result"] as const).map((variant,i)=><Sequence key={variant} from={i*180} durationInFrames={180}><FlashFocus variant={variant} backgroundOffsetFrames={i*180}/></Sequence>)}</>;
