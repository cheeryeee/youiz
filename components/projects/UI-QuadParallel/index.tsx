// Approved independently reusable card; narration-driven content and synchronized SFX.
import React from 'react';
import {useCurrentFrame,Audio,Sequence,staticFile,spring} from 'remotion';
import {Stage,Logo,Cursor,C,p,out,lerp} from './common';
export const examples=[
{title:'内容创作',icon:'claude',q:['找选题','整理素材','组织表达','检查成稿'],input:'这期讲AI如何帮你工作',result:'提纲已整理',words:['选题','成稿','发布'],button:['检查内容','导出草稿'],final:'草稿准备就绪',code:['收集选题资料','提取关键观点','搭建内容结构']},
{title:'软件开发',icon:'cursor',q:['看需求','修改代码','运行测试','检查版本'],input:'做一个任务管理小工具',result:'本地预览就绪',words:['需求','开发','验证'],button:['检查改动','打开预览'],final:'第一版可以演示',code:['读取项目结构','更新核心逻辑','运行检查完成']},
{title:'资料研究',icon:'perplexity',q:['提出问题','查找来源','交叉核实','整理结论'],input:'查清概念、证据与来源',result:'来源清单就绪',words:['检索','核实','整理'],button:['核对引用','导出笔记'],final:'研究笔记已整理',code:['检索相关资料','对照不同来源','提取支持证据']}
];
const Box:React.FC<{x:number,y:number,bg:string,children:React.ReactNode}>=({x,y,bg,children})=><div style={{position:'absolute',left:x,top:y,width:936,height:516,borderRadius:20,overflow:'hidden',background:bg}}>{children}</div>;
const Label:React.FC<{n:string,title:string,dark?:boolean}>=({n,title,dark=false})=><div style={{position:'absolute',left:35,top:27,fontSize:24,fontFamily:'Heavy',color:dark?'#ae9c88':'#806348'}}>{n}　{title}</div>;
export type QuadParallelProps={variant?:'creation'|'development'|'research';content?:Partial<(typeof examples)[number]>;withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;};
export const QuadParallel=({variant='creation',content,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:QuadParallelProps)=>{const n=useCurrentFrame(),v=["creation", "development", "research"].indexOf(variant),d={...examples[v],...content},hold=Math.min(n,72);
const type=(s:string,start:number,dur:number)=>s.slice(0,Math.floor(p(n,start,dur)*s.length));
const click1=n>=25,click2=n>=52,cur=p(n,14,11),cur2=p(n,38,12);
return <Stage backgroundOffsetFrames={backgroundOffsetFrames}>{withSfx&&<Audio src={sfxSrc??staticFile("quad-parallel/"+variant+".wav")}/>}
<Box x={16} y={16} bg="#f7eee4"><Label n="01" title={d.q[0]}/>
<div style={{position:'absolute',left:52,top:94,width:830,height:370,background:'#fffcf7',borderRadius:18,overflow:'hidden',boxShadow:'0 15px 40px #5d311525',transform:'scale('+(1+.025*(hold/72)**2)+')'}}>
<div style={{height:65,background:'#e9d8c4',display:'flex',alignItems:'center',paddingLeft:20,gap:12}}>
{['目标','资料','任务'].map((t,i)=><div key={t} style={{padding:'12px 25px',background:i===2?'#fffcf7':'#f0e3d4',color:'#71543b',borderRadius:10,fontSize:22,transform:'scale('+spring({frame:n-(6+i*5),fps:30,config:{damping:14,stiffness:160}})+')'}}>{t}</div>)}</div>
<div style={{margin:'25px 28px',padding:'15px 20px',background:'#f2e8dc',color:'#3a2c22',fontSize:28,borderRadius:14,whiteSpace:'nowrap'}}>{type(d.input,0,40)}<span style={{opacity:n<44&&n%16<8?1:0}}>│</span></div>
<div style={{marginLeft:38,display:'flex',alignItems:'center',gap:20,opacity:out(p(n,44,14)),transform:'translateY('+(1-out(p(n,44,14)))*24+'px)'}}><Logo name={d.icon} size={60}/><div style={{fontFamily:'Heavy',color:'#33291f',fontSize:44}}>{d.title}</div></div>
</div></Box>
<Box x={968} y={16} bg="#19191c"><Label n="02" title={d.q[1]} dark/>
<div style={{position:'absolute',left:60,top:112,right:45,color:'#e3ccb0',fontSize:29,fontFamily:'Body'}}>
<div style={{opacity:1-.92*p(n,37,10),marginBottom:25}}>› {type(d.code[0],0,24)}<span style={{opacity:n<27&&(n+5)%14<7?1:0}}>│</span></div>
<div style={{opacity:n>=27?1-.92*p(n,37,10):0,marginBottom:25,color:'#a1aa9c'}}>✓ {d.code[1]}</div>
<div style={{opacity:n>=33?1-.92*p(n,37,10):0,marginBottom:25,color:'#a1aa9c'}}>✓ {d.code[2]}</div>
<div style={{position:'absolute',left:0,top:177,opacity:n>=37?1:0,transformOrigin:'0% 50%',transform:'scale('+(1+.25*out(p(n,37,10)))+')',filter:'blur('+((n>=37&&n<=47)?Math.sin(p(n,37,10)*Math.PI)*4:0)+'px)',fontFamily:'Heavy',color:'#ffd89f',fontSize:43,whiteSpace:'nowrap'}}>{d.result}</div>
</div></Box>
<Box x={16} y={548} bg="#ed9b5e"><Label n="03" title={d.q[2]}/><div style={{position:'absolute',left:66,top:103,right:50}}>{d.words.map((s,i)=>{const start=[14,30,49][i],k=spring({frame:n-start,fps:30,config:{damping:14,stiffness:180}});return <div key={s} style={{fontFamily:'Heavy',fontSize:80,lineHeight:1.46,color:i===1?'#fff2dd':'#302016',opacity:p(n,start,4),transform:'translateY('+(-160*(1-k))+'px)'}}>{s}<span style={{fontSize:30,marginLeft:22,color:'#68432a'}}>{'0'+(i+1)}</span></div>})}</div></Box>
<Box x={968} y={548} bg="#e8d8c4"><Label n="04" title={d.q[3]}/>
<div style={{position:'absolute',left:65,top:112,right:65,opacity:out(p(n,4,10)),transform:'translateY('+(1-out(p(n,4,10)))*45+'px)',background:'#fffaf1',borderRadius:20,padding:'30px 32px',height:300,boxSizing:'border-box',boxShadow:'0 15px 50px #5c351522',color:'#30261d'}}>
<div style={{fontFamily:'Heavy',fontSize:35,marginBottom:25}}>{d.title} / 当前任务</div>
<div style={{display:'flex',gap:22}}>{d.button.map((s,i)=><div key={s} style={{width:280,padding:'22px 10px',textAlign:'center',borderRadius:12,fontSize:27,background:(i?click2:click1)?'#4a6e4b':'#f2d3ad',color:(i?click2:click1)?'#fff6e5':'#47311c',transform:(n===(i?52:25))?'scale(.94)':'none'}}>{(i?click2:click1)?'✓ 完成':s}</div>)}</div>
<div style={{marginTop:28,fontSize:30,fontFamily:'Heavy',color:'#56704f',opacity:out(p(n,56,12)),transform:'scale('+(.85+.15*spring({frame:n-56,fps:30,config:{damping:13,stiffness:140}}))+')'}}>✓ {d.final}</div>
</div><Cursor x={n<38?lerp(740,250,out(cur)):lerp(250,580,out(cur2))} y={n<38?lerp(410,233,out(cur)):233} opacity={1-p(n,62,9)} scale={n===25||n===52?.85:1}/></Box>
</Stage>}

export default QuadParallel;
export const QuadParallelDemo=()=> <>{(["creation", "development", "research"] as const).map((variant,i)=><Sequence key={variant} from={i*180} durationInFrames={180}><QuadParallel variant={variant} backgroundOffsetFrames={i*180}/></Sequence>)}</>;
