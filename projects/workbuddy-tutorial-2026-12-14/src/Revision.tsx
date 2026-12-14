// Reuses latest approved CollabTopicOpener, RingWordmark, IconFieldCard, OrbitRingTitleOpen, T05s, CameraFlight and library primitives; real recordings remain real recordings.
import React from 'react';
import {AbsoluteFill,OffthreadVideo,Sequence,staticFile,useCurrentFrame} from 'remotion';
import {CollabTopicOpener} from '../components/projects/UI-CollabTopicOpener';
import {RingWordmark} from '../components/projects/UI-RingWordmark';
import {IconFieldCard} from '../components/projects/UI-IconFieldColorize';
import {OrbitRingTitleOpen} from '../components/projects/UI-OrbitRingTitleOpen';
import {T05s} from '../components/projects/T05s';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame,fitMedia} from '../components/ui-kit/MediaFrame';
import {CameraFlight} from '../components/ui-kit/CameraFlight';
import {OptionSelectCard} from '../components/ui-kit/OptionSelectCard';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {GlassCard} from '../components/ui-kit/GlassCard';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {CardSfxNarration,CardSfx} from '../components/ui-kit/CardSfx';
import {FONTS} from '../components/ui-kit/fonts';
import captions from './revision-captions.json';

export const patches=[
 {id:'opening-card',from:0,to:247,kind:'collab'},
 {id:'opening-tool',from:247,to:393,kind:'ring'},
 {id:'opening-demo',from:393,to:614,kind:'opening-demo'},
 {id:'prepare-task',from:1060,to:1339,kind:'task-result'},
 {id:'prepare-computer',from:1603,to:1739,kind:'computer-install'},
 {id:'browser-task',from:1999,to:2319,kind:'browser-task'},
 {id:'browser-scope',from:2319,to:2508,kind:'scope'},
 {id:'browser-result',from:2508,to:2604,kind:'result'},
 {id:'browser-method',from:2604,to:2859,kind:'browser-method'},
 {id:'browser-links',from:2859,to:3056,kind:'links'},
 {id:'browser-reuse',from:3432,to:3785,kind:'browser-reuse'},
 {id:'desktop-about',from:3942,to:4057,kind:'desktop-about'},
 {id:'desktop-billing',from:4969,to:5056,kind:'billing'},
 {id:'audio-types',from:5631,to:5726,kind:'audio-types'},
 {id:'audio-missing',from:6223,to:6312,kind:'audio-missing'},
 {id:'audio-person',from:6546,to:6609,kind:'person'},
 {id:'audio-model',from:6677,to:6736,kind:'model'},
 {id:'audio-point',from:6736,to:6940,kind:'point'},
 {id:'audio-example',from:6940,to:7062,kind:'example'},
 {id:'audio-action',from:7259,to:7356,kind:'action'},
 {id:'audio-cost',from:7483,to:7566,kind:'audio-cost'},
 {id:'audio-summary',from:7657,to:7777,kind:'summary'},
 {id:'functions-menu',from:7849,to:7955,kind:'functions-menu'},
 {id:'functions-access',from:8283,to:8486,kind:'connectors'},
 {id:'functions-online',from:8766,to:8954,kind:'assistant'},
 {id:'functions-check',from:9177,to:9341,kind:'function-check'},
 {id:'functions-edit',from:9625,to:9726,kind:'memory'},
 {id:'functions-trial',from:9873,to:10069,kind:'model-trial'},
 {id:'functions-command',from:10152,to:10532,kind:'command'},
 {id:'functions-compare',from:10532,to:10733,kind:'compare'},
 {id:'review-intro',from:10881,to:11014,kind:'review-intro'},
 {id:'review-inputs',from:11419,to:11482,kind:'review-inputs'},
 {id:'review-requirements',from:11557,to:11744,kind:'review-requirements'},
 {id:'review-boundary',from:11744,to:11886,kind:'review-boundary'},
 {id:'review-missing',from:12032,to:12154,kind:'review-missing'},
 {id:'review-fields',from:12356,to:12438,kind:'review-fields'},
 {id:'review-actions',from:12610,to:12734,kind:'review-actions'},
 {id:'review-schedule',from:12734,to:12907,kind:'review-schedule'},
 {id:'review-verify',from:12907,to:13119,kind:'review-verify'},
 {id:'review-loop',from:13119,to:13266,kind:'review-loop'},
 {id:'closing-reading',from:13772,to:13880,kind:'closing-reading'},
] as const;
type Patch=typeof patches[number];
function Frame({file,w,h,video=false,rate=1,maxW=1660,maxH=750,x=960,y=551,sound=true}:{file:string;w:number;h:number;video?:boolean;rate?:number;maxW?:number;maxH?:number;x?:number;y?:number;sound?:boolean}){
 const s=fitMedia(w,h,maxW,maxH);
 return <div style={{position:'absolute',left:x-s.width/2,top:y-s.height/2}}><MediaFrame sourceWidth={w} sourceHeight={h} maxWidth={maxW} maxHeight={maxH} active sound={sound} src={video?undefined:staticFile(file)} media={video?<OffthreadVideo src={staticFile(file)} muted playbackRate={rate} style={{width:'100%',height:'100%'}}/>:undefined}/></div>;
}
const title=(en:string,zh:string,hi:string)=><TopTitle english={en} title={zh} highlight={hi} animate={false}/>;
const shot=(file:string,en:string,zh:string,hi:string,rate=1,w=1660,h=934)=><>{title(en,zh,hi)}<Frame {...{file,w,h,rate}} video/></>;
const text=(words:string,hi:string,size=90)=><AccentTitle title={words} highlight={hi} size={size} animate={false}/>;
const center=(node:React.ReactNode)=><AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}>{node}</AbsoluteFill>;
function Contrast({first,second,switchAt=64,startAt=0}:{first:string[];second:string[];switchAt?:number;startAt?:number}){
 const card=<T05s firstParts={first} secondParts={second} fontSize={106} fontFamily={FONTS.heading}/>;
 return <><Sequence durationInFrames={switchAt}><Sequence from={-startAt}>{card}</Sequence></Sequence><Sequence from={switchAt}><Sequence from={-109}>{card}</Sequence></Sequence></>;
}
function DocPair({a,b,labels}:{a:string;b:string;labels:[string,string]}){
 return <>{[a,b].map((p,i)=><React.Fragment key={p}><Frame file={'revision/doc-'+p+'.png'} w={1300} h={560} maxW={790} maxH={570} x={500+i*920} y={550}/><div style={{position:'absolute',left:105+i*920,width:790,top:814}}>{text(labels[i],labels[i],37)}</div></React.Fragment>)}</>;
}
function Body({patch:p}:{patch:Patch}){
 const f=useCurrentFrame();
 if(p.kind==='collab')return <CollabTopicOpener topic="想用AI帮自己干点活却不知道从哪开始" titleBreak={10} titleSize={76} brand={null} boardTitle="WorkBuddy 入门" episode="实操教程" headerLabel="从日常任务开始" headerDetail="基础设置到实操" progressLabel="把第一个任务做完" typeAt={4} typeDuration={55} gatherAt={98} notes={[
  {title:'查资料\n保留来源',meta:'网页任务'},{title:'整理录音\n核对原话',meta:'音频文档'},
  {title:'做成表格\n检查字段',meta:'交付文件'},{title:'打开软件\n看看结果',meta:'实际操作'},
  {title:'说清任务\n输入和输出',meta:'任务要求'},{title:'看用时\n核对消耗',meta:'实际成本'},
 ]} actors={[{name:'查资料',initial:'查'},{name:'录音',initial:'音'},{name:'表格',initial:'表'},{name:'核对',initial:'核'},{name:'实操',initial:'实'}]}/>;
 if(p.kind==='ring')return <RingWordmark title="WorkBuddy" subtitle="从基础设置到实际操作" iconSrc={staticFile('revision/workbuddy-official.svg')} color="#E9B94F"/>;
 if(p.kind==='opening-demo')return <>{title('CLICK ASK AND CHECK','打开软件 做完第一个任务','第一个任务')}<Sequence durationInFrames={98}><Frame file="segment7/recording-intro.mp4" w={1734} h={1080} video rate={.72}/></Sequence><Sequence from={98} durationInFrames={123}><Frame file="revision/task-result.mp4" w={1660} h={932} video rate={1.7}/></Sequence></>;
 if(p.kind==='task-result')return shot('revision/task-result.mp4','DEFINE AND CHECK THE TASK',f<188?'网站 数量 字段 格式写清楚':'按要求检查实际结果',f<188?'写清楚':'检查实际结果',1.73);
 if(p.kind==='computer-install')return shot('revision/connectors.mp4','COMPUTER CONTROL SETUP','在智能体设置里查看安装入口','安装入口',1,1660,1034);
 if(p.kind==='browser-task')return shot('revision/task-result.mp4','BROWSER CONTROL DEMO',f<210?'去 B 站找三条 WorkBuddy 教程':'核对标题 作者 链接和播放量',f<210?'三条':'核对',1.42);
 if(p.kind==='scope')return <OptionSelectCard title="先限定这次资料采集范围" options={['当前排序','三条相关视频','采集时间']} selectedIndex={1} selectAt={58} detail="按当前搜索结果 只取三条相关视频 留下采集时间"/>;
 if(p.kind==='result')return shot('revision/result.mp4','CHECK THE RECORDED OUTPUT','页面上的内容 和表格对应','对应',1.4);
 if(p.kind==='browser-method')return <>{title('BROWSER CONTROL IN ACTION','扩展准备好 再把网页任务交给它','网页任务')}<Sequence durationInFrames={150}><Frame file="revision/setup.mp4" w={1660} h={934} video rate={1}/></Sequence><Sequence from={150}><Frame file="revision/task.mp4" w={1660} h={932} video/></Sequence></>;
 if(p.kind==='links')return shot('revision/links.mp4','RETURN TO THE SOURCE','回到来源核对标题 作者和链接','回到来源',.68);
 if(p.kind==='browser-reuse')return <>{title('REUSE THE WORKFLOW','换个主题 也沿用这套检查方法','沿用')}<CameraFlight fly={18} hop={.1} nodes={[
  {at:0,width:1260,height:600,children:<MediaFrame src={staticFile('segment4/instruction.png')} sourceWidth={1280} sourceHeight={720} maxWidth={1260} maxHeight={600} active/>},
  {at:114,width:1260,height:600,children:<MediaFrame src={staticFile('segment4/result.png')} sourceWidth={2448} sourceHeight={1377} maxWidth={1260} maxHeight={600} active/>},
  {at:192,width:1260,height:600,children:<MediaFrame src={staticFile('segment4/links.png')} sourceWidth={1070} sourceHeight={540} maxWidth={1260} maxHeight={600} active/>},
 ]}/></>;
 if(p.kind==='desktop-about')return shot('segment5/windows.mp4','WINDOWS SETTINGS','打开系统关于页 核对系统信息','系统信息',.93,1440,654);
 if(p.kind==='billing')return <Contrast first={['对话模型','可能免费']} second={['整项任务','还要看账单']} switchAt={26} startAt={35}/>;
 if(p.kind==='audio-types')return shot('segment6/send.mp4','AUDIO TO DOCUMENTS','把自己的素材交给它整理','自己的素材',.70,1440,716);
 if(p.kind==='audio-missing')return <>{title('MISSING INFORMATION','没有明确提到 就写未提及','未提及')}<Frame file="segment6/empty.png" w={1400} h={382} maxW={1660} maxH={600}/></>;
 if(p.kind==='person')return <>{title('VERIFY THE NAME','原片和逐字稿 人名写法待核','人名')}<Frame file="revision/source-name.mp4" w={1344} h={756} video maxW={920} maxH={620} x={520}/><Frame file="revision/doc-person.png" w={1300} h={560} maxW={750} maxH={570} x={1450}/></>;
 if(p.kind==='model')return <>{title('VERIFY THE MODEL NAME','回到逐字稿 核对 Claude 的写法','Claude')}<Frame file="revision/doc-model.png" w={1300} h={560} maxW={1460} maxH={650}/></>;
 if(p.kind==='point')return <>{title('COMPARE THE ORIGINAL MEANING','摘要和原话 来回对照','原话')}<DocPair a="point" b="idea" labels={['01 逐字稿原话','02 摘要里的观点']}/></>;
 if(p.kind==='example')return <>{title('EXAMPLE OR FACT','原话是在举例 摘要也保留这个边界','举例')}<Frame file="revision/source-example.mp4" w={1344} h={756} video maxW={1060} maxH={650} x={605}/><Frame file="revision/doc-example.png" w={1300} h={560} maxW={690} maxH={600} x={1510}/></>;
 if(p.kind==='action')return <>{title('ACTION OR EXAMPLE','回听承诺 对照待办条目','承诺')}<Frame file="revision/source-action.mp4" w={1344} h={756} video maxW={1060} maxH={650} x={605}/><Frame file="revision/doc-action.png" w={1300} h={560} maxW={690} maxH={600} x={1510}/></>;
 if(p.kind==='audio-cost')return <>{title('CHECK AUDIO PROCESSING COST','音频处理 是否另外收费单独核对','音频处理')}<Frame file="segment6/usage.png" w={1256} h={642} maxW={1430}/></>;
 if(p.kind==='summary')return <>{title('INPUT FOR THE NEXT REVIEW','把内容摘要接到下一步复盘','内容摘要')}<Frame file="revision/doc-focus.png" w={1300} h={560} maxW={1450} maxH={650}/></>;
 if(p.kind==='functions-menu')return <Sequence from={-80}><IconFieldCard title="按手头工作选择" highlight="六项功能"/></Sequence>;
 if(p.kind==='connectors')return shot('revision/access-entry.mp4','SEARCH AND WRITE ACCESS','检索看来源 写入另开连接器','连接器',1,1660,1034);
 if(p.kind==='assistant')return shot('revision/assistant-follow.mp4','WECHAT ASSISTANT','电脑开机 联网 助理保持运行','保持运行',1,1660,1034);
 if(p.kind==='function-check')return <>{title('CHECK THE RUN','建好任务以后 还要检查运行结果','运行结果')}<Frame file="segment5/complete.png" w={542} h={355} maxW={760} maxH={540} x={510}/><Frame file="segment6/files.png" w={1260} h={500} maxW={850} maxH={600} x={1415}/></>;
 if(p.kind==='memory')return shot('revision/memory-edit.mp4','REVIEW THE MEMORY','写错或过时的偏好 及时纠正','及时纠正',1,1660,1034);
 if(p.kind==='model-trial')return <OptionSelectCard title="用一个真实任务试模型" options={['整理表格','低成本试跑','核对结果']} selectedIndex={1} selectAt={61} detail="先试成本低的模型 结果满足要求 再继续使用"/>;
 if(p.kind==='command')return <>{title('COMMAND LINE TOOLS','开发者的命令行工具','命令行')}<Sequence durationInFrames={235}><RingWordmark title="CodeBuddy Code" subtitle="通过命令给它开发任务" iconSrc={staticFile('revision/codebuddy-official.svg')} color="#E9B94F"/></Sequence><Sequence from={235}><Frame file="revision/doc-cli.png" w={1300} h={560} maxW={1480} maxH={660}/></Sequence></>;
 if(p.kind==='compare')return <Contrast first={['桌面端','WorkBuddy']} second={['命令行','CodeBuddy Code']}/>;
 if(p.kind==='review-intro')return <>{title('CONTENT REVIEW','把前面的资料 接到一次内容复盘','内容复盘')}<Frame file="segment6/files.png" w={1260} h={500} maxW={1360}/></>;
 if(p.kind==='review-inputs')return <>{title('REVIEW INPUTS','资料表 来源记录 口播摘要','资料')}<Frame file="revision/doc-inputs.png" w={1300} h={560} maxW={1450} maxH={650}/></>;
 if(p.kind==='review-requirements')return <OrbitRingTitleOpen title="下周候选选题" headline="依据 素材 验证" kicker="围绕 WorkBuddy 与 AI 工具教程" sourceNote="画面示意 不是已执行的运营结论" factors={[
  {title:'选题依据',detail:'回到资料和样例数据',image:'revision/basis.png',credit:'本期收集的资料',fit:'contain'},
  {title:'所需素材',detail:'录屏 口播和交付文件',image:'revision/material.png',credit:'本期实际文件',fit:'contain'},
  {title:'验证方法',detail:'检查来源和具体行动',image:'revision/verify.png',credit:'本期待办核对',fit:'contain'},
 ]} radiusX={690} radiusY={270} cardWidth={330} titleAt={0} headlineAt={10} kickerAt={60}/>;
 if(p.kind==='review-boundary')return <>{title('SAMPLE BOUNDARY','只有这三条 就只讨论这三条','三条')}<Frame file="revision/doc-demo.png" w={1300} h={560} maxW={1460} maxH={650}/></>;
 if(p.kind==='review-missing')return <>{title('MISSING FIELDS','表里没记录的信息 先标出来','没记录')}<Frame file="revision/doc-missing.png" w={1300} h={560} maxW={1440} maxH={650}/></>;
 if(p.kind==='review-fields')return center(text('缺少的字段\n下次复盘补齐','下次复盘',106));
 if(p.kind==='review-actions')return <Contrast first={['继续优化','保持更新']} second={['建议必须','落到具体动作']}/>;
 if(p.kind==='review-schedule')return <>{title('VALIDATE BEFORE SCHEDULING','确认这次输出有用 再设每周运行','确认有用')}<Frame file="revision/doc-schedule.png" w={1300} h={560} maxW={1440} maxH={650}/></>;
 if(p.kind==='review-verify')return <>{title('VERIFY EXECUTION','检查记录 文件和微信回传','检查')}<Sequence durationInFrames={106}><Frame file="segment5/complete.png" w={542} h={355} maxW={960} maxH={670}/></Sequence><Sequence from={106}><Frame file="segment7/recording-wechat.mp4" w={1734} h={1080} video rate={1}/></Sequence></>;
 if(p.kind==='review-loop')return <>{title('CONTINUOUS REVIEW','留下每周记录 再调整下一期','记录')}<Frame file="revision/doc-loop.png" w={1300} h={560} maxW={1440} maxH={650}/></>;
 return <>{title('FURTHER READING','本期相关的教程文章','教程文章')}<Frame file="revision/doc-reading.png" w={1300} h={560} maxW={1450} maxH={650}/></>;
}
export function RevisionPatch({id}:{id:string}){
 const p=patches.find(x=>x.id===id);if(!p)throw Error(id);
 const cues=captions.filter(c=>c.start<p.to/30&&c.end>p.from/30).map(c=>({...c,start:c.start-p.from/30,end:c.end-p.from/30}));
 return <AbsoluteFill style={{fontFamily:FONTS.heading}}><FlowBg opacity={.65}/><CardSfxNarration active={false}><Body patch={p}/></CardSfxNarration><Subtitle cues={cues} bottom={p.kind==='collab'?134:50}/></AbsoluteFill>;
}
