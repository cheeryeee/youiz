// Reuses UI-ChromeCard as transparent annotations over genuine screen recordings.
import React from 'react';
import {AbsoluteFill,Composition,registerRoot,useCurrentFrame} from 'remotion';
import {ChromeCard} from '../components/ui-kit/ChromeCard';
const Overlay:React.FC=()=>{
 const frame=useCurrentFrame();
 return <AbsoluteFill>{['资料在哪','要做什么','最后交什么','哪些需要确认'].map((title,i)=><div key={title} style={{position:'absolute',left:70,top:225+i*145}}>
 <ChromeCard title={title} number={`0${i+1}`} layout="bar" width={475} height={120} active={i===frame} animateFrom={null}/>
 </div>)}</AbsoluteFill>;
};
registerRoot(()=> <Composition id="FocusOverlay" component={Overlay} width={1920} height={1080} fps={30} durationInFrames={4}/>);
