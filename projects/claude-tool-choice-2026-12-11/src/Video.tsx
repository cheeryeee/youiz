import React from 'react';
// Ready components: FlowBg, TopTitle, MediaFrame, CardSfx and the scene components imported below.
import {AbsoluteFill, Audio, Sequence, staticFile} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {Subtitle} from '../components/ui-kit/Subtitle';
import {AccentTitle} from '../components/ui-kit/AccentTitle';
import {FONTS} from '../components/ui-kit/fonts';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
import {MediaFrame} from '../components/ui-kit/MediaFrame';
import {StitchPlate} from '../components/ui-kit/StitchPlate';
import {OptionSelectCard} from '../components/ui-kit/OptionSelectCard';
import {RecedeStack} from '../components/ui-kit/RecedeStack';
import {CameraFlight} from '../components/ui-kit/CameraFlight';
import {T05s} from '../components/projects/T05s';
import {CollabTopicOpener} from '../components/projects/UI-CollabTopicOpener/CollabTopicOpener';
import {CardSfxProvider} from '../components/ui-kit/CardSfx';
import {CARD_SFX_MIX, NARRATION_VOLUME} from './audio';
import scenes from './scenes.json';
import captions from './subtitles.json';

type Item={text:string;at:number};
type Scene={id:number;start:number;end:number;kind:string;title:string;english:string;main?:string;highlight?:string;sub?:string;slot?:string;topic?:string;typeAt?:number;notes?:string[];first?:string;second?:string;switchAt?:number;items?:Item[];options?:string[];selected?:number;detail?:string;selectAt?:number;group?:string};
const FPS=30;
const localFrame=(seconds:number)=>Math.round(seconds*FPS);
const stage:React.CSSProperties={position:'absolute',left:100,right:100,top:250,bottom:160,display:'flex',alignItems:'center',justifyContent:'center'};
const titleProps=(s:Scene)=><TopTitle title={s.title} english={s.english} highlight={s.title.includes('AI')?'AI':undefined}/>;

const DarkShell:React.FC<{s:Scene;children:React.ReactNode;title?:boolean}>=({s,children,title=true})=><AbsoluteFill>
  <FlowBg opacity={0.72}/>
  {title&&titleProps(s)}
  <div style={stage}>{children}</div>
</AbsoluteFill>;

const Hook:React.FC<{s:Scene}>=({s})=><AbsoluteFill>
  <FlowBg opacity={0.9}/>
  <div style={{position:'absolute',inset:0,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'0 190px 70px',textAlign:'center'}}>
    <div style={{fontFamily:FONTS.accent,fontSize:28,letterSpacing:7,color:'rgba(245,245,243,.62)',marginBottom:28}}>THE FIRST AI DECISION</div>
    <AccentTitle title={s.main!} highlight={s.highlight} size={112} animate={false}/>
    <div style={{marginTop:46,fontFamily:FONTS.heading,fontSize:36,color:'rgba(245,245,243,.68)'}}>{'\u666e\u901a\u4eba \u00b7 \u5148\u505a\u4efb\u52a1\uff0c\u518d\u51b3\u5b9a\u6a21\u578b'}</div>
  </div>
</AbsoluteFill>;

const Opener:React.FC<{s:Scene}>=({s})=><CollabTopicOpener
  topic={s.topic!} titleBreak={5} titleSize={82} brand="youiz" boardTitle={'AI \u6a21\u578b\u9009\u62e9'} episode="12/11"
  headerLabel={'\u672c\u671f\u4e3b\u9898'} headerDetail={'\u666e\u901a\u4eba\u4f7f\u7528 AI'} progressLabel={'\u4e3b\u9898\u8f93\u5165\u8fdb\u5ea6'}
  typeAt={s.typeAt ?? 24} typeDuration={86} gatherAt={132} gatherDuration={32}
  notes={(s.notes ?? []).map((title,i)=>({title,meta:['\u771f\u5b9e\u4efb\u52a1','\u6a21\u578b\u9009\u62e9','\u6848\u4f8b\u9a8c\u8bc1','\u4e2a\u4eba\u5b9a\u4f4d','\u5347\u7ea7\u6761\u4ef6','\u80fd\u529b\u5ba1\u7f8e'][i]}))}
  sound
/>;

const RecedeVisual:React.FC<{s:Scene}>=({s})=><DarkShell s={s}>
  <RecedeStack keep={2} layers={(s.items ?? []).map((item)=>({at:localFrame(item.at),node:<AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}><AccentTitle title={item.text} size={Math.min(112,1500/Math.max(item.text.length,1))} highlight={item.text.includes('\u5347\u7ea7')?'\u5347\u7ea7':undefined}/></AbsoluteFill>}))}/>
</DarkShell>;

const ContrastVisual:React.FC<{s:Scene}>=({s})=><DarkShell s={s}>
  <T05s firstParts={[s.first!]} secondParts={[s.second!]} fontFamily={FONTS.heading} fontSize={112}/>
</DarkShell>;

const FlightVisual:React.FC<{s:Scene}>=({s})=><DarkShell s={s}>
  <CameraFlight
    fly={22}
    overviewAt={Math.max(localFrame((s.end-s.start)-2.2),localFrame((s.items?.at(-1)?.at ?? 0)+2))}
    overviewTitle={s.title}
    nodes={(s.items ?? []).map((item,i)=>({
      at:localFrame(item.at),width:1260,height:230,
      children:<ChromeCard title={item.text} subtitle={String(i+1).padStart(2,'0')} number={String(i+1).padStart(2,'0')} width={1260} height={230} layout="bar" align="center" active={i===0} animateFrom={null}/>
    }))}
  />
</DarkShell>;

const CaseImage:React.FC<{name:string;label:string;maxWidth:number;maxHeight:number;at?:number}>=({name,label,maxWidth,maxHeight,at=0})=><div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:16}}>
  <MediaFrame src={staticFile(`materials/${name}.png`)} sourceWidth={1448} sourceHeight={1086} maxWidth={maxWidth} maxHeight={maxHeight} active animateFrom={at}/>
  <div style={{fontFamily:FONTS.heading,fontSize:28,color:'rgba(245,245,243,.7)',letterSpacing:1}}>{label}</div>
</div>;

const AssetVisual:React.FC<{s:Scene}>=({s})=>{
  if(s.id===6)return <DarkShell s={s}>
    <div style={{display:'flex',gap:28,alignItems:'center'}}>
      <CaseImage name="MAT-20261211-qq2005-first" label="第一版" maxWidth={752} maxHeight={550}/>
      <CaseImage name="MAT-20261207-qq2005-final" label="修改六轮后的效果" maxWidth={752} maxHeight={550} at={18}/>
    </div>
  </DarkShell>;
  return <DarkShell s={s}>
    <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:22}}>
      <CaseImage name="MAT-20261207-qq2005-final" label="GPT 对照效果" maxWidth={1160} maxHeight={570}/>
    </div>
  </DarkShell>;
};

const OptionsVisual:React.FC<{s:Scene}>=({s})=><OptionSelectCard title={s.title} options={s.options!} selectedIndex={s.selected} detail={s.detail} selectAt={s.selectAt ?? 85}/>;

const StitchVisual:React.FC<{s:Scene}>=({s})=><DarkShell s={s}>
  <StitchPlate width={1420} height={520} watermark="?" watermarkColor="rgba(255,255,255,.06)" animate>
    <AccentTitle title={s.main!} highlight={s.highlight} size={118} animate={false}/>
    {s.sub && <div style={{fontFamily:FONTS.heading,fontSize:36,color:'rgba(245,245,243,.65)'}}>{s.sub}</div>}
  </StitchPlate>
</DarkShell>;

const VideoExample:React.FC<{name:string;label:string;start:number}>=({name,label,start})=><AbsoluteFill style={{alignItems:'center',justifyContent:'center'}}>
  <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:14}}>
    <MediaFrame src={staticFile(`materials/${name}.mp4`)} sourceWidth={1920} sourceHeight={1080} maxWidth={1024} maxHeight={576} video trimBefore={localFrame(start)} active/>
    <div style={{fontFamily:FONTS.heading,fontSize:30,color:'#E9B94F'}}>{label}</div>
  </div>
</AbsoluteFill>;

const SubtopicsVisual:React.FC<{s:Scene}>=({s})=><DarkShell s={s}>
  <div style={{position:'relative',width:1600,height:650}}>
    <Sequence from={0} durationInFrames={282} layout="none">
      <VideoExample name="MAT-20261204-vibe-code-awards" label="vibe 知识大赏" start={45}/>
    </Sequence>
    <Sequence from={282} durationInFrames={localFrame(s.end)-localFrame(s.start)-282} layout="none">
      <VideoExample name="MAT-20261205-code-explainer" label="代码科普视频" start={123}/>
    </Sequence>
  </div>
</DarkShell>;

const Outro:React.FC<{s:Scene}>=({s})=><DarkShell s={s} title={false}>
  <div style={{textAlign:'center'}}><AccentTitle title={s.main!} highlight={s.highlight} size={104}/><div style={{fontFamily:FONTS.heading,fontSize:34,color:'rgba(245,245,243,.68)',marginTop:40}}>{'\u5148\u628a\u771f\u5b9e\u4efb\u52a1\u505a\u51fa\u6765'}</div></div>
</DarkShell>;

const SceneVisual:React.FC<{s:Scene}>=({s})=>{
  switch(s.kind){
    case 'hook': return <Hook s={s}/>;
    case 'opener': return <Opener s={s}/>;
    case 'recede': return <RecedeVisual s={s}/>;
    case 'contrast': return <ContrastVisual s={s}/>;
    case 'flight': return <FlightVisual s={s}/>;
    case 'asset': return <AssetVisual s={s}/>;
    case 'options': return <OptionsVisual s={s}/>;
    case 'stitch': return <StitchVisual s={s}/>;
    case 'subtopics': return <SubtopicsVisual s={s}/>;
    case 'outro': return <Outro s={s}/>;
    default: return <DarkShell s={s}><AccentTitle title={s.title} size={108}/></DarkShell>;
  }
};

export const Video:React.FC=()=> <AbsoluteFill>
  <CardSfxProvider enabled mix={CARD_SFX_MIX}>
    {(scenes as Scene[]).map((s)=><Sequence key={s.id} from={localFrame(s.start)} durationInFrames={Math.max(1,localFrame(s.end)-localFrame(s.start))}><SceneVisual s={s}/></Sequence>)}
    <Subtitle cues={captions}/>
  </CardSfxProvider>
  <Audio src={staticFile('narration.mp3')} volume={NARRATION_VOLUME}/>
</AbsoluteFill>;
