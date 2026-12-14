// Reuses repository UI-FlowBg, UI-TopTitle, UI-RankBars, UI-ChromeCard, UI-GlassCard, UI-StitchPlate, UI-OptionSelectCard, UI-SubtopicCards, UI-RecedeStack, UI-AccentTitle and UI-Subtitle.
import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {RankBars} from '../components/ui-kit/RankBars';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {GlassCard} from '../components/ui-kit/GlassCard';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {OptionSelectCard} from '../components/ui-kit/OptionSelectCard';
import {SubtopicCards} from '../components/ui-kit/SubtopicCards';
import {RecedeStack} from '../components/ui-kit/RecedeStack';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxProvider} from '../components/ui-kit/CardSfx';
import captions from './review8-captions.json';

export const SEGMENT8_FRAMES=2385;
export const review8Shots=[
 [0,'intro','CONTENT REVIEW','内容复盘 接到下周选题','内容复盘'],
 [4.44,'sample','DEMO DATA','三条样例作品 演示数据','演示数据'],
 [11.38,'real','REAL RECORDS','正式复盘 换成真实记录','真实记录'],
 [14.54,'rates','DEMO DATA AND FORMULAS','把表现换成可比较的比率','比率'],
 [17.94,'inputs','REVIEW INPUTS','结合已经收集的资料','资料'],
 [20.04,'topics','CANDIDATE TOPICS','下周三个候选方向','候选方向'],
 [22.54,'requirements','TOPIC REQUIREMENTS','选题还要写清依据素材和验证','依据素材和验证'],
 [28.78,'boundary','SAMPLE BOUNDARY','三条数据 只讨论这三条','只讨论这三条'],
 [33.5,'facts','FACTS AND GUESSES','事实和推测分开','分开'],
 [38.36,'missing','MISSING INFORMATION','缺少的信息 先标出来','缺少的信息'],
 [42.42,'causality','LIMITS OF THE DATA','现有数据回答不了的部分','回答不了'],
 [49.18,'fields','NEXT REVIEW','缺少字段 下次补齐','下次补齐'],
 [51.9,'check','CHECK THE OUTPUT','核对数字 再核对建议','核对'],
 [57.62,'actions','SPECIFIC ACTIONS','把空泛建议改成具体动作','具体动作'],
 [61.78,'schedule','REPEAT ONLY AFTER VALIDATION','确认有用 再安排每周运行','确认有用'],
 [67.54,'verify','VERIFY EXECUTION','运行记录 输出文件 回传结果','运行记录'],
 [74.6,'loop','CONTINUOUS REVIEW','用复盘记录调整下一期','调整下一期'],
] as const;
const center=(node:React.ReactNode)=><AbsoluteFill style={{justifyContent:'center',alignItems:'center'}}>{node}</AbsoluteFill>;
const position=(node:React.ReactNode,y:number)=><AbsoluteFill style={{justifyContent:'center',alignItems:'center',transform:`translateY(${y-540}px)`}}>{node}</AbsoluteFill>;
const text=(title:string,highlight='',size=80)=><AccentTitle title={title} highlight={highlight} size={size} animate={false}/>;
const plate=(title:string,highlight:string)=>center(<StitchPlate width={1450} height={370}>{text(title,highlight,88)}</StitchPlate>);
function GlassRow({items,times=[0,15,30]}:{items:string[];times?:number[]}){
 return <>{items.map((s,i)=><Sequence key={s} from={times[i]??0}><div style={{position:'absolute',left:115+i*570,top:425}}><GlassCard n={([3,5,4] as const)[i]} width={535} text={s} size={45}/></div></Sequence>)}</>;
}
function Body({id}:{id:string}){
 const f=useCurrentFrame();
 if(id==='intro')return plate('内容复盘\n再生成下周选题','下周选题');
 if(id==='sample')return <div style={{position:'absolute',left:190,top:268}}><RankBars width={1540} height={530} title="样例作品表现" subtitle="DEMO DATA" source="演示数据" note="条形表示播放量  点赞与收藏保留原值" items={[
  {name:'AI工具案例展示',sub:'点赞 78   收藏 26',value:2600,unit:' 次',icon:'2'},
  {name:'网页资料收集教程',sub:'点赞 36   收藏 60',value:1200,unit:' 次',icon:'1'},
  {name:'口播整理流程',sub:'点赞 18   收藏 9',value:900,unit:' 次',icon:'3'},
 ]}/></div>;
 if(id==='real')return center(<AccentTitle title={'正式复盘\n换成自己的真实记录'} highlight="真实记录" size={102}/>);
 if(id==='rates')return <div style={{position:'absolute',left:190,top:256}}><RankBars width={1540} height={550} title="样例收藏率" subtitle="DEMO DATA" source="演示数据" note="收藏率 = 收藏数 ÷ 播放量 × 100%" items={[
  {name:'网页资料收集教程',sub:'点赞率 3%   收藏 60 / 播放 1200',value:5,unit:'%',icon:'1'},
  {name:'AI工具案例展示',sub:'点赞率 3%   收藏 26 / 播放 2600',value:1,unit:'%',icon:'2'},
  {name:'口播整理流程',sub:'点赞率 2%   收藏 9 / 播放 900',value:1,unit:'%',icon:'3'},
 ]}/></div>;
 if(id==='inputs')return <GlassRow items={['视频资料','资料来源','内容摘要']} times={[0,6,12]}/>;
 if(id==='topics')return <>{['浏览器找资料','低成本模型试跑','口播四份文件'].map((s,i)=><Sequence key={s} from={i*10}><div style={{position:'absolute',left:160+i*550,top:318}}><ChromeCard width={500} height={510} title={s} number={'0'+(i+1)} subtitle={['BROWSER','MODEL TRIAL','AUDIO TO DOCS'][i]} pill="候选选题" active={i===0}/></div></Sequence>)}</>;
 if(id==='requirements')return <GlassRow items={['选题依据','所需素材','验证方法']} times={[0,65,103]}/>;
 if(id==='boundary')return plate('结论只讨论\n这三条演示数据','三条演示数据');
 if(id==='facts')return <OptionSelectCard title="演示复盘 先分清这三类信息" options={['数据事实','个人推测','缺少信息']} selectedIndex={0} selectAt={26} detail="事实 来自表格 推测 单独标明"/>;
 if(id==='missing')return <>{['发布时间','投流记录'].map((s,i)=><Sequence key={s} from={i*18}><div style={{position:'absolute',left:250+i*740,top:389}}><ChromeCard width={680} height={244} layout="bar" align="center" title={s} subtitle="NOT RECORDED" active={false}/></div></Sequence>)}</>;
 if(id==='causality')return <RecedeStack keep={0} layers={[
  {at:0,node:position(text('不能判断几点发布最好','不能判断',94),440)},
  {at:70,node:position(text('播放差别不能全部归因于选题','不能全部归因',88),620)},
 ]}/>;
 if(id==='fields')return <GlassRow items={['标出缺失','下次补齐','继续比较']} times={[0,10,30]}/>;
 if(id==='check')return <RecedeStack keep={0} layers={[
  {at:0,node:position(text('数字有没有抄错','数字',106),440)},
  {at:91,node:position(text('建议有没有对应具体内容','具体内容',100),620)},
 ]}/>;
 if(id==='actions')return <>{['保持更新','具体动作'].map((s,i)=><Sequence key={s} from={i*65}><div style={{position:'absolute',left:240+i*750,top:384}}><ChromeCard width={690} height={264} layout="bar" align="center" title={s} subtitle={i?'MAKE IT ACTIONABLE':'GENERAL ADVICE'} active={i===1}/></div></Sequence>)}</>;
 if(id==='schedule')return <OptionSelectCard title="确认这次输出有用以后" options={['手动验证','每周运行','检查执行']} selectedIndex={1} selectAt={62} detail="先确认 输出有用 再设每周任务"/>;
 if(id==='verify')return <div style={{position:'absolute',left:160,top:285}}><SubtopicCards width={1600} title={'设好以后\n分别验证'} items={[
  {name:'运行记录',litAt:40},
  {name:'输出文件',litAt:67},
  {name:'微信回传',litAt:106},
 ]}/></div>;
 return plate('留存复盘记录\n对照调整下一期','调整下一期');
}
export function Segment8(){
 return <AbsoluteFill><FlowBg opacity={.65}/><CardSfxProvider enabled={false}>
 {review8Shots.map(([t,id,english,title,highlight],i)=><Sequence key={id} from={Math.round(t*30)} durationInFrames={Math.round((review8Shots[i+1]?.[0]??SEGMENT8_FRAMES/30)*30)-Math.round(t*30)}>
 {id!=='facts'&&id!=='schedule'&&<TopTitle english={english} title={title} highlight={highlight} animate={false}/>}
 <Body id={id}/>
 </Sequence>)}
 </CardSfxProvider><Subtitle cues={captions}/><Audio src={staticFile('review8/voice.wav')}/><Audio src={staticFile('review8/sfx.wav')}/></AbsoluteFill>;
}
