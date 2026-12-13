// User-approved StripAwayOutro; adapted from video-shotcraft. Full-screen FlowBg stage; content and sound are configurable.
import React from 'react';
import {useCurrentFrame,spring,Audio,Sequence,staticFile} from 'remotion';
import {Stage,Caption,Cursor,C,p,out,io,lerp} from './common';
export const examples=[
{en:'PUBLISH A WEBSITE',top:'网站做好，一键发布',name:'个人作品集',button:'发布网站',end:'网站，正式上线',sub:'从编辑界面，走向真实作品',items:['首页设计','作品展示','关于我','联系入口'],labels:['布局','颜色','字体','交互'],hero:'把想法，做成网站',desc:'作品 · 简介 · 联系方式'},
{en:'DELIVER A PROPOSAL',top:'方案完成，交付结果',name:'内容策划方案',button:'发送方案',end:'方案，交付完成',sub:'复杂过程退场，留下最终成果',items:['需求梳理','目标受众','内容框架','执行清单'],labels:['结构','语气','配图','校对'],hero:'把思路，整理成方案',desc:'目标 · 结构 · 行动清单'},
{en:'EXPORT THE FINAL CUT',top:'剪辑结束，导出成片',name:'AI工具入门教程',button:'导出成片',end:'成片，准备就绪',sub:'操作讲完之后，回到口播或展示成果',items:['整理素材','剪辑口播','添加画面','混音检查'],labels:['分辨率','字幕','音量','格式'],hero:'把素材，变成作品',desc:'画面 · 字幕 · 声音'}
];
export type StripAwayOutroProps={variant?:'website'|'proposal'|'video';content?:Partial<(typeof examples)[number]>;withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;};
export const StripAwayOutro=({variant='website',content,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:StripAwayOutroProps)=>{const n=useCurrentFrame(),v=["website", "proposal", "video"].indexOf(variant),d={...examples[v],...content};
const strip=(s:number,dx:number,dy:number):React.CSSProperties=>{const t=p(n,s,14)**2;return {opacity:1-t,transform:'translate('+dx*t+'px,'+dy*t+'px)',filter:'blur('+7*t+'px)'}};
const shift=io(p(n,66,22)),fade=1-out(p(n,99,12)),reveal=spring({frame:n-112,fps:30,config:{damping:14,stiffness:100}});
const box={position:'absolute' as const,background:'#f8f5ef',color:C.ink,border:'1px solid #ffffff50',borderRadius:18,boxSizing:'border-box' as const,boxShadow:'0 18px 70px #0004'};
return <Stage backgroundOffsetFrames={backgroundOffsetFrames}>{withSfx&&<Audio src={sfxSrc??staticFile("strip-away/"+variant+".wav")}/>}<div style={{opacity:1-out(p(n,56,25))}}><Caption en={d.en} title={d.top}/></div>
<div style={{...box,left:110,top:220,width:270,height:690,padding:27,...strip(46,-140,0)}}><div style={{fontFamily:'Heavy',fontSize:26,marginBottom:40}}>项目内容</div>{d.items.map((s,i)=><div key={s} style={{padding:'22px 0',borderBottom:'1px solid #ded9d1',fontSize:23,color:i===0?'#b85a26':'#635c54'}}>{'0'+(i+1)}　{s}</div>)}<div style={{fontSize:17,marginTop:140,color:'#91877a'}}>WORKSPACE / {v+1}</div></div>
<div style={{...box,right:110,top:220,width:270,height:690,padding:27,...strip(50,140,20)}}><div style={{fontFamily:'Heavy',fontSize:26,marginBottom:40}}>项目设置</div>{d.labels.map((s,i)=><div key={s} style={{fontSize:23,marginBottom:30}}>{s}<div style={{height:13,background:'#e6dfd5',borderRadius:10,marginTop:16,width:150-i*10}}/></div>)}<div style={{marginTop:70,color:'#978c7c',fontSize:20}}>检查完成 ✓</div></div>
<div style={{...box,left:410,top:220,width:1100,height:76,borderRadius:14,padding:'22px 28px',...strip(62,0,-60)}}><span style={{fontSize:23,fontFamily:'Heavy'}}>{d.name}</span><span style={{marginLeft:32,color:'#968b7d',fontSize:18}}>最后检查</span></div>
<div style={{...box,left:410,top:320,width:1100,height:590,background:'#ebe5dc',...strip(66,0,50)}}/>
<div style={{position:'absolute',left:445,top:350,width:1030,height:275,...strip(54,-70,50)}}><div style={{background:'#20232a',borderRadius:14,padding:'36px 45px',height:275,boxSizing:'border-box'}}><div style={{color:'#d59868',fontSize:18,letterSpacing:4}}>THE FINAL RESULT</div><div style={{fontFamily:'Heavy',fontSize:54,marginTop:24}}>{d.hero}</div><div style={{fontSize:26,color:'#bdb5ab',marginTop:20}}>{d.desc}</div></div></div>
{d.items.slice(0,3).map((s,i)=><div key={s} style={{position:'absolute',left:445+i*350,top:650,width:330,height:220,background:'#fffdf8',borderRadius:14,padding:28,boxSizing:'border-box',color:'#302b25',...strip(57+i*3,i%2?70:-70,60)}}><div style={{fontSize:18,color:'#b77a4a'}}>0{i+1}</div><div style={{fontFamily:'Heavy',fontSize:30,marginTop:20}}>{s}</div><div style={{marginTop:24,width:190,height:4,background:'#e7ded2'}}/><div style={{marginTop:14,width:140,height:4,background:'#e7ded2'}}/></div>)}
<div style={{position:'absolute',left:lerp(1370,960,shift),top:lerp(258,540,shift),zIndex:30,opacity:fade,transform:'translate(-50%,-50%) scale('+((1+.5*shift)*(n>=42&&n<46?.9:1))+')'}}><div style={{padding:'15px 28px',minWidth:140,textAlign:'center',fontSize:25,fontFamily:'Heavy',borderRadius:13,background:'#ee8d43',color:'#21170f',boxShadow:'0 0 '+(20+50*shift)+'px #ef8f4350'}}>{d.button} ↗</div></div>
<Cursor x={lerp(1010,1415,io(p(n,6,34)))} y={lerp(760,264,io(p(n,6,34)))} scale={n>=42&&n<46?.85:1} opacity={1-p(n,48,10)}/>
{n>=112&&<div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',opacity:Math.min(1,reveal),transform:'scale('+(.9+.1*reveal)+')'}}><div style={{fontSize:29,color:C.accent,marginBottom:30}}>✓　完成</div><div style={{fontFamily:'Heavy',fontSize:100}}>{d.end}</div><div style={{fontSize:30,color:C.muted,marginTop:35}}>{d.sub}</div></div>}
</Stage>}

export default StripAwayOutro;
export const StripAwayOutroDemo=()=> <>{(["website", "proposal", "video"] as const).map((variant,i)=><Sequence key={variant} from={i*180} durationInFrames={180}><StripAwayOutro variant={variant} backgroundOffsetFrames={i*180}/></Sequence>)}</>;
