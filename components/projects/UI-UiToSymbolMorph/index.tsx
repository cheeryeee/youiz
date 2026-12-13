// User-approved UiToSymbolMorph; adapted from video-shotcraft. Full-screen FlowBg stage; content and sound are configurable.
import React from 'react';
import {useCurrentFrame,spring,Audio,Sequence,staticFile} from 'remotion';
import {Stage,Caption,Logo,Cursor,C,p,out,io,lerp} from './common';
export const examples=[{en:'REVEAL THE ASSISTANT',top:'讲完用途，再揭晓工具',name:'Claude',desc:'写作 · 思考 · 整理信息',prompt:'帮我把这段思路整理清楚',kind:'chat',icon:'claude'},
{en:'MOVE INTO THE DEMO',top:'从代码问题，转入工具实操',name:'Cursor',desc:'打开项目，开始演示',prompt:'从需求，到可以运行的第一版',kind:'code',icon:'cursor'},
{en:'BUILD A WORKFLOW',top:'从一条需求，展开完整流程',name:'工作流',desc:'输入 → 处理 → 输出',prompt:'把这项工作拆成可复用的步骤',kind:'flow',icon:''}];
export type UiToSymbolMorphProps={variant?:'claude'|'cursor'|'workflow';content?:Partial<(typeof examples)[number]>;withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;};
export const UiToSymbolMorph=({variant='claude',content,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:UiToSymbolMorphProps)=>{const n=useCurrentFrame(),v=["claude", "cursor", "workflow"].indexOf(variant),d={...examples[v],...content};const b=d.kind==='flow';
const wobble=n<34?Math.sin(p(n,12,22)*Math.PI*3)*16*p(n,12,16):0;
const flip=1-.96*p(n,34,12)**3;
const bloom=spring({frame:n-46,fps:30,config:{damping:11,stiffness:130,mass:.9}});
const shift=out(p(n,b?116:72,22)),wordStart=b?122:78;
const word=(text:string)=>[...text].map((ch,i)=>{const t=out(p(n,wordStart+i*2.6,12));return <span key={i} style={{display:'inline-block',opacity:t,transform:'scale('+(1.9-.9*t)+')',filter:'blur('+(1-t)*14+'px)',transformOrigin:'50% 78%'}}>{ch}</span>});
const morph=b?spring({frame:n-35,fps:30,config:{damping:15,stiffness:95}}):0;
return <Stage backgroundOffsetFrames={backgroundOffsetFrames}>{withSfx&&<Audio src={sfxSrc??staticFile("ui-symbol-morph/"+variant+".wav")}/>}<div style={{opacity:1-p(n,110,20)}}><Caption en={d.en} title={d.top}/></div>
{!b&&<><div style={{position:'absolute',left:960-280*shift,top:500,transform:'translate(-50%,-50%)'}}>
{n<46?<div style={{transform:'rotate('+wobble+'deg) scaleX('+flip+')',filter:'blur('+p(n,34,12)*4+'px)'}}><div style={{width:360,height:280,borderRadius:30,background:'#f9f6f0',boxShadow:'0 30px 90px #0005',color:'#29251f',padding:35,boxSizing:'border-box'}}>
<div style={{display:'flex',gap:10}}>{[0,1,2].map(i=><div key={i} style={{width:10,height:10,borderRadius:8,background:'#d8cfc1'}}/>)}</div>
{d.kind==='code'?<div style={{fontFamily:'monospace',fontSize:30,marginTop:42,lineHeight:1.5,color:'#c46c37'}}>&lt;idea /&gt;<br/><span style={{color:'#635b51'}}>→ build()</span></div>:<><div style={{fontSize:50,marginTop:28}}>“</div><div style={{fontSize:27,lineHeight:1.5}}>理清思路<br/>开始写作</div></>}</div></div>:
<div style={{transform:'scaleX('+(.04+.96*bloom)+')'}}><Logo name={d.icon} size={260}/></div>}</div>
<div style={{position:'absolute',left:890,top:430,fontSize:110,fontFamily:'Heavy',whiteSpace:'nowrap'}}>{word(d.name)}</div>
<div style={{position:'absolute',top:650,left:200,right:200,textAlign:'center',fontSize:33,color:C.muted,opacity:out(p(n,116,18))}}>{d.desc}</div>
<div style={{position:'absolute',left:0,right:0,top:790,textAlign:'center',fontSize:25,color:C.accent,opacity:1-p(n,34,12)}}>{d.prompt}</div></>}
{b&&<><div style={{position:'absolute',left:960-270*shift,top:540,transform:'translate(-50%,-50%) scale('+(1-.15*shift)+')',width:0,height:0}}>
<div style={{position:'absolute',left:-lerp(560,150,morph),top:-lerp(-120,100,morph),width:lerp(1120,300,morph),height:lerp(132,68,morph),borderRadius:lerp(30,16,morph),background:n<35?'#faf7f1':'#ef9959',color:'#2d241b',boxShadow:'0 18px 70px #0003',overflow:'hidden'}}>
<div style={{position:'absolute',left:35,top:41,fontSize:32,whiteSpace:'nowrap',opacity:1-p(n,27,10),transform:'translate('+760*p(n,27,11)**2+'px,'+(-420*p(n,27,11)**2)+'px)'}}>{d.prompt}</div>
{n<35&&<div style={{position:'absolute',right:24,top:26,width:80,height:80,borderRadius:40,background:'#ed984f',textAlign:'center',lineHeight:'80px',fontSize:40}}>↑</div>}
</div>
{[0,1].map((j)=>{const start=66+j*17,k=spring({frame:n-start,fps:30,config:{damping:13,stiffness:120,mass:.9}});return <React.Fragment key={j}>
<div style={{position:'absolute',left:-150,top:-4+j*96,width:300,height:68,border:'2px dashed #bca789',borderRadius:16,boxSizing:'border-box',opacity:p(n,start-10,8)*(1-p(n,start+18,12))}}/>
{n>=start&&<div style={{position:'absolute',left:-150,top:-4+j*96-760*(1-k),width:300,height:68,background:j?'#fae1b7':'#eeb47d',borderRadius:16,boxShadow:k<.99?'0 18px 40px #0004':'none'}}/>}
</React.Fragment>})}
</div>
<Cursor x={lerp(1550,1448,io(p(n,3,19)))} y={lerp(860,670,io(p(n,3,19)))} opacity={1-p(n,27,8)} scale={n>=24&&n<27?.85:1}/>
<div style={{position:'absolute',left:910,top:448,fontSize:105,fontFamily:'Heavy',whiteSpace:'nowrap'}}>{word(d.name)}</div>
<div style={{position:'absolute',left:300,right:300,top:758,textAlign:'center',fontSize:34,color:C.muted,opacity:out(p(n,143,15))}}>{d.desc}</div>
</>}
</Stage>}

export default UiToSymbolMorph;
export const UiToSymbolMorphDemo=()=> <>{(["claude", "cursor", "workflow"] as const).map((variant,i)=><Sequence key={variant} from={i*180} durationInFrames={180}><UiToSymbolMorph variant={variant} backgroundOffsetFrames={i*180}/></Sequence>)}</>;
