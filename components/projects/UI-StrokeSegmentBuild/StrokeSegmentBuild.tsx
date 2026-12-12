// Approved FlowBg edition. 1920x1080, 30fps, 180 frames per reveal.
import React from 'react';
import {AbsoluteFill,Audio,Sequence,interpolate,staticFile,useCurrentFrame} from 'remotion';
import {FlowBg} from '../../ui-kit/FlowBg';
import {ARTWORKS,Artwork} from './geometry';
import {FONTS} from './fonts';
export type StrokeVariant='tool'|'concept'|'number';
export const STROKE_DURATION=180;
export const STROKE_DEFAULTS:{id:StrokeVariant;label:string;prompt:string;subtitle:string;color:string}[]=[
 {id:'tool',label:'工具名揭晓',prompt:'今天要用的工具是——',subtitle:'从这里开始，把想法做成第一版',color:'#FF9B61'},
 {id:'concept',label:'核心概念揭晓',prompt:'真正拉开差距的是——',subtitle:'先完成，再优化',color:'#FFB574'},
 {id:'number',label:'数量揭晓',prompt:'把这件事拆开，其实只要——',subtitle:'定目标  /  做第一版  /  再迭代',color:'#FFC483'},
];
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'} as const;
const smooth=(t:number)=>t*t*(3-2*t);
const rise=(f:number,start:number,dur:number)=>smooth(Math.max(0,Math.min(1,(f-start)/dur)));

const Segments:React.FC<{art:Artwork;frame:number;color:string}>=({art,frame,color})=>{
 const reveal=rise(frame,105,8);
 const scale=Math.min((art.id==='number'?800:1400)/art.width,350/art.height);
 const x=(1920-art.width*scale)/2-(art.id==='number'?58:0);
 const y=340+(350-art.height*scale)/2;
 const surge=interpolate(frame,[105,109,124],[0,1,0],clamp);
 const pulse=1+0.008*surge;
 const [vx,vy]=art.viewBox.split(/[ ,]+/).map(Number);
 return <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
  <g transform={`translate(960 515) scale(${pulse}) translate(-960 -515)`}>
   <g transform={`translate(${x} ${y}) scale(${scale}) translate(${-vx} ${-vy})`} fill="none" strokeLinecap={art.id==='concept'?'round':'square'} strokeLinejoin="round">
    {art.segments.map((s,i)=>{
     if(frame<s.start)return null;
     const t=frame-s.start;
     const ignite=interpolate(t,[0,2,4],[0.15,0.9,0.55],clamp);
     const opacity=t<4?ignite:0.55+0.45*reveal;
     return <path key={i} d={s.d} stroke={color} strokeWidth={art.strokeWidth} opacity={opacity}
      pathLength={1} strokeDasharray="0.92 1" strokeDashoffset={-0.04}/>;
    })}
   </g>
  </g>
 </svg>;
};


export interface StrokeSegmentBuildProps {
 variant?: StrokeVariant;
 prompt?: string;
 subtitle?: string;
 color?: string;
 /** Optional suffix, e.g. 步. Defaults to 步 only for number. */
 unit?: string;
 /** Real segmented SVG paths; changing a plain string cannot redraw this artwork. */
 artwork?: Artwork;
 withBackground?: boolean;
 backgroundOffsetFrames?: number;
 withSfx?: boolean;
 /** Ready-to-use URL, normally staticFile('...'); overrides only the WAV source. */
 sfxSrc?: string;
}
export const StrokeSegmentBuild:React.FC<StrokeSegmentBuildProps>=({
 variant='tool',prompt,subtitle,color,unit,artwork,withBackground=true,
 backgroundOffsetFrames,withSfx=true,sfxSrc,
})=>{
 const frame=useCurrentFrame();
 const spec=STROKE_DEFAULTS.find(x=>x.id===variant)!;
 const art=artwork??ARTWORKS[variant];
 const ink=color??spec.color;
 const suffix=unit??(variant==='number'?'步':'');
 const numberScale=Math.min(800/art.width,350/art.height);
 const numberRight=(1920+art.width*numberScale)/2-58;
 const topIn=rise(frame,0,10);
 const caption=rise(frame,114,16);
 const push=1+0.018*rise(frame,0,150);
 const offset=backgroundOffsetFrames??STROKE_DEFAULTS.findIndex(x=>x.id===variant)*STROKE_DURATION;
 return <AbsoluteFill style={{background:withBackground?'#080B12':'transparent',fontFamily:FONTS.heading,color:'#F4F0EA'}}>
  {withBackground&&<Sequence from={-offset} layout="none"><FlowBg opacity={0.65}/></Sequence>}
  <div style={{position:'absolute',inset:0,transform:`scale(${push})`,transformOrigin:'50% 48%'}}>
   <div style={{position:'absolute',top:208,left:140,right:140,textAlign:'center',fontSize:44,lineHeight:1.3,letterSpacing:1,opacity:topIn,color:'#E0D8CE'}}>{prompt??spec.prompt}</div>
   <Segments art={art} frame={frame} color={ink}/>
   {suffix&&<div style={{position:'absolute',left:numberRight+44,top:570,fontSize:69,color:ink,opacity:rise(frame,105,8)}}>{suffix}</div>}
   <div style={{position:'absolute',top:779,left:160,right:160,textAlign:'center',fontSize:38,color:'#DED5CA',opacity:caption,transform:`translateY(${(1-caption)*16}px)`,letterSpacing:1.5}}>{subtitle??spec.subtitle}</div>
  </div>
  {withSfx&&<Audio src={sfxSrc??staticFile(`sfx/stroke-segment/${variant}.wav`)}/>}
 </AbsoluteFill>;
};
export const StrokeSegmentBuildDemo:React.FC<{withSfx?:boolean}>=({withSfx=true})=><AbsoluteFill>{STROKE_DEFAULTS.map((spec,i)=><Sequence key={spec.id} from={i*STROKE_DURATION} durationInFrames={STROKE_DURATION}><StrokeSegmentBuild variant={spec.id} withSfx={withSfx}/></Sequence>)}</AbsoluteFill>;
export default StrokeSegmentBuild;
