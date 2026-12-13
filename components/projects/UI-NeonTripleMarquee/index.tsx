import React from 'react';
import {AbsoluteFill,Audio,Sequence,useCurrentFrame,staticFile,delayRender,continueRender,cancelRender} from 'remotion';
import {FlowBg} from '../../ui-kit/FlowBg';
const ready=delayRender('neon font');
new FontFace('NeonHeavy','url('+staticFile('neon-marquee/MiSans-Heavy.otf')+')').load().then(f=>{document.fonts.add(f);continueRender(ready)}).catch(cancelRender);
export const examples=[
 {use:'切换话题',words:['工具','方法','变现']},
 {use:'进入实操',words:['打开','跟做','完成']},
 {use:'时间跳转',words:['过去','现在','未来']},
 {use:'进入总结',words:['重点','记住','行动']}
];
const colors=['#74BFFF','#FF82C9','#FFBB64'];
const clamp=(x:number)=>Math.min(1,Math.max(0,x));
const ease=(x:number)=>x*x*(3-2*x);
export type NeonTripleMarqueeProps={
 variant?:'topic'|'practice'|'time'|'summary';
 words?:[string,string,string]; colors?:[string,string,string];
 withSfx?:boolean;sfxSrc?:string;backgroundOffsetFrames?:number;
};
export const NeonTripleMarquee=({variant='topic',words,colors:palette,withSfx=true,sfxSrc,backgroundOffsetFrames=0}:NeonTripleMarqueeProps)=>{

 const n=useCurrentFrame(),index=['topic','practice','time','summary'].indexOf(variant);
 const f=n+backgroundOffsetFrames,example=examples[index];const shades=palette??colors;
 const entrance=ease(clamp(n/9)),exit=1-ease(clamp((n-140)/9));
 return <AbsoluteFill style={{background:'#080B12',overflow:'hidden'}}>
 <Sequence from={-backgroundOffsetFrames}><FlowBg opacity={.65}/></Sequence>
 {withSfx&&<Audio src={sfxSrc??staticFile("neon-marquee/"+variant+".wav")}/>}
 <svg viewBox="0 0 1920 1080" width="1920" height="1080" style={{position:'absolute',opacity:entrance*exit}}>
 <defs>{shades.map((c,i)=><filter id={'glow'+i} key={i} x="-30%" y="-40%" width="160%" height="180%"><feGaussianBlur stdDeviation="8"/></filter>)}</defs>
 <g transform="translate(960 540) skewY(-3) translate(-960 -540)" fontFamily="NeonHeavy" fontWeight="900" fontSize="260">
 {(words??example.words).map((word,i)=>{
  const direction=i%2===0?-1:1;
  const offset=(n*3.2+f*.05)*direction;
  const active=Math.floor(n/50)%3===i;
  const power=active?1:.27;
  const y=310+i*300;
  return <g key={i} fill="none" stroke={shades[i]} strokeLinejoin="round">
  {Array.from({length:5},(_,j)=>{
   const x=(j-2)*780+offset+150;
   return <g key={j}>
    <text x={x} y={y} opacity={power*.8} strokeWidth="10" filter={'url(#glow'+i+')'}>{word} ·</text>
    <text x={x} y={y} opacity={power} strokeWidth={active?2.5:1.4}>{word} ·</text>
    {active&&<text x={x} y={y} opacity=".65" stroke="#fff3e4" strokeWidth=".65">{word} ·</text>}
   </g>
  })}
  </g>
 })}
 </g>
 </svg>
 </AbsoluteFill>
};

export default NeonTripleMarquee;
export const NeonTripleMarqueeDemo=()=> <>{(['topic','practice','time','summary'] as const).map((variant,i)=>
 <Sequence key={variant} from={150*i} durationInFrames={150}>
 <NeonTripleMarquee variant={variant} backgroundOffsetFrames={i*150}/>
 </Sequence>)}</>;
