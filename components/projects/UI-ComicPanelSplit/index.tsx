// Approved independently reusable card; narration-driven content and synchronized SFX.
import React from 'react';
import {useCurrentFrame,Audio,Sequence,staticFile} from 'remotion';
import {Stage,Logo,C,p,out,lerp} from './common';
export const examples=[
{en:'CLAUDE IN FOCUS',name:'Claude',icon:'claude',cap:['先看全貌','进入任务','抓住重点'],title:'把思路，理清楚',sub:'从一段想法，到可以继续修改的草稿',prompt:'把这段想法整理成清晰的提纲',lines:['先明确目标','再组织结构','最后补充细节'],badge:'清晰提纲'},
{en:'CURSOR IN FOCUS',name:'Cursor',icon:'cursor',cap:['打开项目','定位代码','运行验证'],title:'让想法，跑起来',sub:'从一个需求，到可以演示的第一版',prompt:'做一个可以运行的任务清单',lines:['理解项目结构','修改关键逻辑','运行并检查结果'],badge:'第一版'},
{en:'WORKFLOW IN FOCUS',name:'工作流',icon:'',cap:['输入素材','看清步骤','交付结果'],title:'把重复，变流程',sub:'围绕同一个任务，连接输入、处理与输出',prompt:'把重复工作拆成可复用的步骤',lines:['输入资料','按规则处理','检查并输出'],badge:'可复用'}
];
const Subject:React.FC<{n:number,d:typeof examples[number]}>=({n,d})=><div style={{width:1000,height:610,background:'#f8f2e8',borderRadius:26,boxShadow:'0 35px 110px #0008',color:'#2b241d',border:'2px solid #d7b889',boxSizing:'border-box',overflow:'hidden'}}>
<div style={{height:95,background:'#eadfcd',display:'flex',alignItems:'center',padding:'0 40px',gap:22}}>{d.icon?<Logo name={d.icon} size={50}/>:<div style={{width:48,height:48,background:'#e29651',borderRadius:12,display:'grid',placeItems:'center',fontSize:30}}>↔</div>}<span style={{fontFamily:'Heavy',fontSize:34}}>{d.name}</span><span style={{marginLeft:'auto',fontSize:20,color:'#9b8166'}}>任务工作台</span></div>
<div style={{padding:'35px 40px'}}>
<div style={{fontSize:28,padding:'20px 25px',border:'1px solid #c9b69e',borderRadius:16,whiteSpace:'nowrap',background:'#fffaf3'}}>{d.prompt.slice(0,Math.min(d.prompt.length,Math.floor(n/2)+1))}<span style={{opacity:n<60&&n%16<8?1:0,color:'#c77b3d'}}>│</span></div>
<div style={{display:'flex',gap:30,marginTop:30}}>
<div style={{width:450}}>{d.lines.map((s,i)=><div key={s} style={{display:'flex',alignItems:'center',gap:16,height:70,fontSize:30,opacity:out(p(n,14+i*10,12))}}><div style={{width:30,height:30,borderRadius:30,background:'#d7b283',fontSize:17,display:'grid',placeItems:'center'}}>{i+1}</div>{s}</div>)}</div>
<div style={{width:360,height:230,borderRadius:18,background:'#23272c',color:'#ffdfab',display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',position:'relative',overflow:'hidden'}}>
<div style={{fontSize:19,letterSpacing:4,color:'#c4ad90',marginBottom:20}}>THE KEY RESULT</div><div style={{fontFamily:'Heavy',fontSize:52}}>{d.badge}</div><div style={{height:3,width:170*p(n,30,50),background:'#e7ad68',marginTop:25}}/>
</div></div></div></div>;
export type ComicPanelSplitProps={variant?:'claude'|'cursor'|'workflow';content?:Partial<(typeof examples)[number]>;withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;};
export const ComicPanelSplit=({variant='claude',content,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:ComicPanelSplitProps)=>{const n=useCurrentFrame(),v=["claude", "cursor", "workflow"].indexOf(variant),d={...examples[v],...content},eat=n<64?0:-.03*out(p(n,64,2))*(1-out(p(n,66,14)))+out(p(n,66,14)),edge=lerp(1360,-270,eat);
const views=[{x:80,y:290,s:.58},{x:500,y:120,s:1.07},{x:lerp(410,850,eat),y:lerp(70,220,eat),s:lerp(1.72,1.05,eat)}];
const clip=[[[0,0],[660,0],[430,1080],[0,1080]],[[660,0],[1360,0],[1130,1080],[430,1080]],[[edge,0],[1920,0],[1920,1080],[edge-230,1080]]];
return <Stage backgroundOffsetFrames={backgroundOffsetFrames}>{withSfx&&<Audio src={sfxSrc??staticFile("comic-panel-split/"+variant+".wav")}/>}
{n<20&&<div style={{position:'absolute',left:400,top:245,transform:'perspective(1800px) rotateY(-10deg) scale('+(1+.03*p(n,0,20))+')'}}><Subject n={n} d={d}/></div>}
{n>=20&&views.map((v,i)=>{const start=20+i*4;if(n<start)return null;const k=out(p(n,start,5)),settle=1+.07*(1-k),points=clip[i].map(q=>q[0]+'px '+q[1]+'px').join(',');return <div key={i} style={{position:'absolute',inset:0,clipPath:'polygon('+points+')',background:i===0?'#1d1514':i===1?'#332319':'#171c20'}}>
<div style={{position:'absolute',inset:0,background:'radial-gradient(ellipse at 40% 40%,#ac703130,transparent 70%)'}}/>
<div style={{position:'absolute',left:v.x,top:v.y,transform:'scale('+(v.s*settle)+')',transformOrigin:'0 0'}}><Subject n={n} d={d}/></div>
{i<2||n<64?<div style={{position:'absolute',left:80+i*640,top:i===1?850:105,padding:'15px 22px',fontFamily:'Heavy',fontSize:29,color:'#26180e',background:'#f7e7cb',border:'4px solid #160e0b',boxShadow:'7px 7px 0 #120b08',transform:'rotate(-2deg) scale('+out(p(n,start+7,8))+')'}}>0{i+1} / {d.cap[i]}</div>:null}
<div style={{position:'absolute',inset:0,background:'#fff',opacity:.23*(1-k)}}/>
</div>})}
{n>=20&&n<80&&<svg width={1920} height={1080} style={{position:'absolute',inset:0,pointerEvents:'none'}}>{[660,edge].map((x,i)=>{const t=out(p(n,20+(i+1)*4,3));return <g key={i}><path d={'M'+x+' 0L'+(x-230*t)+' '+1080*t} stroke="#120b08" strokeWidth={20}/><path d={'M'+x+' 0L'+(x-230*t)+' '+1080*t} stroke="#f6e4c6" strokeWidth={9}/></g>})}</svg>}
{n>=80&&<div style={{position:'absolute',left:110,top:265,width:730,opacity:out(p(n,82,20)),transform:'translateY('+(1-out(p(n,82,20)))*30+'px)'}}>
<div style={{fontSize:20,letterSpacing:4,color:C.accent,marginBottom:35}}>{d.en}</div>
<div style={{fontFamily:'Heavy',fontSize:84,lineHeight:1.35,width:650}}>{d.title}</div><div style={{fontSize:28,lineHeight:1.65,color:C.muted,marginTop:35,width:580}}>{d.sub}</div></div>}
</Stage>}

export default ComicPanelSplit;
export const ComicPanelSplitDemo=()=> <>{(["claude", "cursor", "workflow"] as const).map((variant,i)=><Sequence key={variant} from={i*180} durationInFrames={180}><ComicPanelSplit variant={variant} backgroundOffsetFrames={i*180}/></Sequence>)}</>;
