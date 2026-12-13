// UI-OptionSelectCard, UI-FlowBg, UI-TopTitle, UI-MediaFrame, UI-Subtitle, UI-GlassCard, UI-StitchPlate, UI-ChromeCard, UI-AccentTitle, UI-RecedeStack, CardSfxNarration
import {OptionSelectCard} from '../components/ui-kit/OptionSelectCard';
import React from 'react';
import {AbsoluteFill,Audio,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {GlassCard} from '../components/ui-kit/GlassCard';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxNarration} from '../components/ui-kit/CardSfx';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {RecedeStack} from '../components/ui-kit/RecedeStack';
import captions from './segment7-captions.json';
const shots:[number,string,string,string,string][]=[
[0,'intro','WORKBUDDY TOOLKIT','先看实际设置入口','设置入口'],
[2.4,'menu','WORKBUDDY TOOLKIT','六项功能怎么选','六项功能'],
[5.94,'sources','BUDDY ONE','跨产品检索资料','跨产品'],
[16.86,'access','SOURCE AND ACCESS','检索和写入分开看','写入'],
[23.64,'consent','BUDDY ONE ACCESS','关联前先看授权规则','授权规则'],
[26.26,'wechat','WECHAT ASSISTANT','用微信给电脑派活','微信'],
[32.98,'online','REMOTE TASKS','电脑端要保持运行','保持运行'],
[39.24,'schedule','SCHEDULED TASKS','定时任务先跑通一次','先跑通'],
[46.66,'check','RUN HISTORY','检查运行记录和输出','运行记录'],
[52.12,'memory','MEMORY SETTINGS','查看和管理记忆','管理记忆'],
[61.6,'edit','MEMORY REVIEW','及时纠正过时的偏好','过时的偏好'],
[64.96,'models','MODEL SETTINGS','打开模型设置入口','模型设置'],
[66.5,'modelList','MODEL LIST AND RATES','查看主对话模型列表和倍率','列表和倍率'],
[69.86,'trial','MODEL SELECTION','用真实任务试模型','真实任务'],
[76.4,'cost','USAGE DETAILS','实际花费看消耗明细','消耗明细'],
[79.16,'tools','COMMAND LINE','开发者常用的命令行工具','命令行'],
[87,'cli','CODEBUDDY CODE','用命令行派任务','命令行'],
[91.84,'compare','FEATURE SUPPORT','两端功能分别确认','分别确认'],
[98.52,'end','WORKBUDDY TOOLKIT','按手头的任务选功能','选功能']];
const center=(child:React.ReactNode)=><AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}>{child}</AbsoluteFill>;
const words=(title:string,highlight:string,size=72,animate=true)=><AccentTitle {...{title,highlight,size,animate}}/>;
function Recording({name}:{name:string}){
 const sourceWidth=name==='modelList'?1920:1734;
 const size=fitMedia(sourceWidth,1080,1660,756);
 return <div style={{position:'absolute',left:960-size.width/2,top:548-size.height/2}}>
 <MediaFrame active sourceWidth={sourceWidth} sourceHeight={1080} maxWidth={1660} maxHeight={756}
 media={<OffthreadVideo src={staticFile('segment7/recording-'+name+'.mp4')} muted style={{width:'100%',height:'100%'}}/>}/>
 </div>;
}
function Body({id}:{id:string}){
 const f=useCurrentFrame();
 if(['intro','consent','wechat','memory','models','modelList'].includes(id))return <Recording name={id}/>;
 if(id==='menu'||id==='compare'||id==='check'){
 const items=id==='menu'?['Buddy One','微信派活','定时任务','记忆','模型','命令行']:id==='compare'?['桌面端','命令行']:['执行状态','输出文件'];
 const sub=id==='menu'?['SEARCH','WECHAT','SCHEDULE','MEMORY','MODELS','TERMINAL']:id==='compare'?['WORKBUDDY','CODEBUDDY CODE']:['RUN STATUS','OUTPUT FILES'];
 return <>{items.map((title,i)=>{
 const start=items.length===6?Math.floor(i/3)*54+i%3*8:i*(id==='check'?46:26);
 return <Sequence key={title} from={start} durationInFrames={items.length===6?(i<3?54:106)-start:undefined}><div style={{position:'absolute',left:items.length===6?165+i%3*540:228+i*750,top:items.length===6?408:408}}><ChromeCard layout="bar" align="center" title={title} width={items.length===6?510:714} height={items.length===6?178:232} subtitle={sub[i]} active={items.length===6?true:f>45?i===1:i===0}/></div></Sequence>})}</>}
 if(id==='sources')return <Recording name="buddy"/>;
 if(id==='access'||id==='tools'){
 const parts=id==='access'?[[0,'检索结果','点回来源核对原文','来源'],[49,'写入文档','开启对应的连接器','连接器']]:[[0,'命令行工具','Codex   /   Claude Code','Codex'],[139,'同团队的开发工具','CodeBuddy Code','CodeBuddy']];
 return <RecedeStack keep={0} layers={parts.map(([at,label,body,hi])=>({at:Number(at),node:center(id==='tools'?words(String(body),String(hi),94,false):<StitchPlate width={1340} height={390} animate={false}>{words(String(label),'',41,false)}{words(String(body),String(hi),76,false)}</StitchPlate>)}))}/>}
 if(id==='online'||id==='pref'||id==='trial'){
 const items=id==='online'?['电脑开机','保持联网','助理运行中']:id==='pref'?['字幕不加标点','横屏教程']:['整理表格','低成本试跑','核对结果'];
 const times=id==='online'?[0,31,49]:id==='pref'?[0,75]:[0,61,125];
 return <>{items.map((text,i)=><Sequence key={text} from={times[i]}><div style={{position:'absolute',left:items.length===2?236+750*i:120+570*i,top:410}}><GlassCard n={([3,5,4] as const)[i]} width={items.length===2?695:530} size={items.length===2?58:47} text={text}/></div></Sequence>)}
 {id==='online'&&<Sequence from={99}><div style={{position:'absolute',top:747,width:1920}}>{words('发出后再核对结果','核对结果',55)}</div></Sequence>}</>}
 if(id==='schedule')return <OptionSelectCard title="定时任务" options={['手动试跑','检查结果','设定时间']} selectedIndex={0} selectAt={72} detail="先手动跑通 再设时间"/>;
 if(id==='edit'||id==='cost'||id==='end')return center(words(id==='edit'?'写错了就修改':id==='cost'?'模型倍率 ≠ 实际账单':'需要哪项就打开哪项',id==='edit'?'修改':id==='cost'?'实际账单':'哪项',100));
 const cli=id==='cli';
 return center(<StitchPlate width={1410} height={402}>{words(cli?'CodeBuddy Code   任务示例':'微信消息示例','',39,false)}{words(cli?'列出这个项目的启动步骤'.slice(0,Math.max(1,Math.floor(f/5))):'帮我整理今天的资料',cli?'启动步骤':'今天的资料',74,false)}</StitchPlate>);
}
export function Segment7(){
 return <AbsoluteFill><FlowBg opacity={.65}/><CardSfxNarration active>
 {shots.map(([t,id,english,title,highlight],i)=><Sequence key={id} from={Math.round(t*30)} durationInFrames={Math.round((shots[i+1]?.[0]??3104/30)*30)-Math.round(t*30)}>
 {id!=='schedule'&&<TopTitle {...{english,title,highlight}} animate={false}/>}<Body id={id}/></Sequence>)}</CardSfxNarration>
 <Subtitle cues={captions}/><Audio src={staticFile('segment7/voice.wav')}/></AbsoluteFill>
}
