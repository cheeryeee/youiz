// Approved independently reusable card; narration-driven content and synchronized SFX.
import React from 'react';
import {useCurrentFrame,Audio,Sequence,staticFile,interpolate} from 'remotion';
import {Stage,Caption,C,cl,p,out,lerp} from './common';
export const examples=[
{en:'ONE ASSISTANT, MANY TASKS',title:'快速列举 · AI能做什么',lead:'AI可以帮你',words:['起点','任务','写作','查资料','写代码','做设计','跑流程','复核','应用'],sub:'按任务选工具，让能力落到具体工作里'},
{en:'FROM TOPIC TO PUBLISH',title:'流程预告 · 接下来怎么做',lead:'创作这样推进',words:['准备','目标','选题','检索','提纲','成稿','发布','复盘','改进'],sub:'先把全流程看清，再逐步展开演示'},
{en:'CHOOSE THE RIGHT TONE',title:'表达风格 · 同一内容多种讲法',lead:'内容也可以',words:['主题','受众','严谨','简洁','生动','直接','有温度','清楚','自然'],sub:'同一个意思，换成适合听众的表达'}
];
const pills=['#f3dfbc','#ff9e59','#b5a1f5','#9ed4ba','#f7cf75'];
const fields=['#493020','#5b2c24','#332e54','#24443f','#514523'];
const rgb=(a:string,b:string,t:number)=>'rgb('+[1,3,5].map(j=>Math.round(lerp(parseInt(a.slice(j,j+2),16),parseInt(b.slice(j,j+2),16),t))).join(',')+')';
const snap=(v:number)=>1-(1-cl(v))**3.2;
export type BeatStepListProps={variant?:'capabilities'|'process'|'tone';content?:Partial<(typeof examples)[number]>;withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;};
export const BeatStepList=({variant='capabilities',content,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:BeatStepListProps)=>{const n=useCurrentFrame(),v=["capabilities", "process", "tone"].indexOf(variant),d={...examples[v],...content};
const beat=Math.min(4,Math.max(0,Math.floor((n-30)/18)+1)),since=beat?n-(30+(beat-1)*18):100,t=beat?snap(since/6):1,step=beat?beat-1+t:0;
const prev=Math.max(0,beat-1),now=beat;
const pill=rgb(pills[prev],pills[now],t),field=rgb(fields[prev],fields[now],t);
const w=(idx:number)=>d.words[2+idx].length*104+110,width=lerp(w(prev),w(now),t);
const sy=beat?interpolate(t,[0,.6,1],[1.14,.96,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):1;
const sx=beat?interpolate(t,[0,.6,1],[.97,1.01,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'}):1;
const row=160,x=915,cy=530,open=out(p(n,2,16));
const listTop=cy-row/2-(2+step)*row;
return <Stage backgroundOffsetFrames={backgroundOffsetFrames}>{withSfx&&<Audio src={sfxSrc??staticFile("beat-step-list/"+variant+".wav")}/>}<div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse 80% 95% at 64% 50%,'+field+'bb,transparent 90%)'}}/><Caption en={d.en} title={d.title}/>
<div style={{position:'absolute',inset:0,transform:'scale('+(1+.025*out(p(n,0,180)))+')'}}>
<div style={{position:'absolute',left:150,top:cy-65,width:690,textAlign:'right',fontSize:80,fontFamily:'Heavy',opacity:open,transform:'translateY('+(1-open)*20+'px)'}}>{d.lead}</div>
<div style={{position:'absolute',left:x,top:215,right:80,height:610,overflow:'hidden',maskImage:'linear-gradient(transparent,black 18%,black 82%,transparent)'}}>
{d.words.map((word,i)=>{const dist=Math.abs(i-2-step);return <div key={word} style={{position:'absolute',left:55,top:listTop+i*row-215,height:row,display:'flex',alignItems:'center',fontFamily:'Heavy',fontSize:104,whiteSpace:'nowrap',color:C.paper,opacity:Math.max(0,.42-.15*Math.max(0,dist-1))*open,filter:'blur('+Math.max(0,dist-1.2)*2+'px)'}}>{word}</div>})}
</div>
<div style={{position:'absolute',left:x,top:cy-70,width,height:140,borderRadius:80,overflow:'hidden',background:pill,opacity:open,transform:'scale('+(sx*(.6+.4*open))+','+sy+')',transformOrigin:'0 50%',boxShadow:'inset 0 2px 0 #fff6,0 20px 90px '+pill+'24'}}>
{d.words.map((word,i)=><div key={word} style={{position:'absolute',left:55,top:-10+(i-2-step)*row,height:row,display:'flex',alignItems:'center',fontFamily:'Heavy',fontSize:104,whiteSpace:'nowrap',color:'#251d17'}}>{word}</div>)}
</div>
</div>
<div style={{position:'absolute',left:170,bottom:142,display:'flex',gap:13}}>{pills.map((c,i)=><div key={c} style={{width:i===beat?57:24,height:12,borderRadius:12,background:c,opacity:i===beat?1:.3}}/>)}</div>
<div style={{position:'absolute',left:170,right:150,bottom:70,fontSize:28,color:C.muted,opacity:out(p(n,94,18))}}>{d.sub}</div>
</Stage>}

export default BeatStepList;
export const BeatStepListDemo=()=> <>{(["capabilities", "process", "tone"] as const).map((variant,i)=><Sequence key={variant} from={i*180} durationInFrames={180}><BeatStepList variant={variant} backgroundOffsetFrames={i*180}/></Sequence>)}</>;
