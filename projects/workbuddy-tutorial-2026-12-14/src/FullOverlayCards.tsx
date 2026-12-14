// Reuses UI-GlassCard over real recordings; static states avoid duplicate native action audio.
import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from 'remotion';
import {GlassCard} from '../components/ui-kit/GlassCard';
const C:React.FC=()=>{
 const f=useCurrentFrame();
 return <AbsoluteFill>{f===0?<div style={{position:'absolute',left:470,top:55}}><GlassCard n={3} width={980} text="对话免费 ≠ 整个任务免费" size={48}/></div>:f===1?<div style={{position:'absolute',left:550,top:40}}><GlassCard n={3} width={820} text="检索和写入 分开确认" size={44}/></div>:<div style={{position:'absolute',left:560,top:760}}><GlassCard n={4} width={800} text="电脑开机联网  助理运行" size={42}/></div>}</AbsoluteFill>;
};
registerRoot(()=> <Composition id="FullOverlayCards" component={C} width={1920} height={1080} fps={30} durationInFrames={3}/>);
