import React from 'react';
import {AbsoluteFill,Audio,Sequence,staticFile,Img,useCurrentFrame,delayRender,continueRender,cancelRender} from 'remotion';
import {FlowBg} from '../../ui-kit/FlowBg';
const ready=delayRender('fonts');
Promise.all([['RingMain','MiSans-Heavy.otf'],['RingSub','HarmonyOS_Sans_Medium.ttf']].map(async ([family,file])=>{
 const font=await new FontFace(family,'url('+staticFile('ring-wordmark/'+file)+')').load();
 document.fonts.add(font);
})).then(()=>continueRender(ready)).catch(cancelRender);
const clips=[
 ['claude','Claude','读长文，先让它帮你理清思路','#ff976b'],
 ['openai','OpenAI','从研究实验室到商业公司','#77e1ca'],
 ['blender','Blender','用开源软件做三维动画','#ffac53'],
 ['chart','一周财经','这周，钱都流向了哪里？','#ffd27a']
];
const p=(x:number)=>Math.min(1,Math.max(0,x));
const ease=(t:number)=>t<.5?4*t*t*t:1-4*(1-t)**3;
const out=(t:number)=>1-(1-t)**3;
export const RING_DURATION=147;
export type RingWordmarkProps={
 variant?:'claude'|'openai'|'blender'|'chart';
 title?:string; subtitle?:string; iconSrc?:string; color?:string;
 mono?:boolean; withSfx?:boolean; sfxSrc?:string;
};
export const RingWordmark=({variant='claude',title,subtitle,iconSrc,color:accent,mono,withSfx=true,sfxSrc}:RingWordmarkProps)=>{

 const n=useCurrentFrame(),i=clips.findIndex(c=>c[0]===variant);
 const [icon,label,tag,tint]=clips[i];
 const name=title??label,line=subtitle??tag,color=accent??tint;
 const collapse=ease(p((n-3)/36)),swap=ease(p((n-32)/10)),move=ease(p((n-51)/19)),pulse=p((n-35)/17);
 const scale=1+4.4*(1-collapse)+.09*Math.sin(Math.PI*p((n-38)/14));
 const chars=Array.from(name),cn=/[一-鿿]/.test(name);
 const fontSize=cn?120:132;
 const ctx=document.createElement('canvas').getContext('2d')!;
 ctx.font=fontSize+'px RingMain';
 const widths=chars.map(c=>ctx.measureText(c).width+(cn?9:2));
 const width=widths.reduce((a,b)=>a+b,0);
 const x=960-(width+39)*.5*move;
 const sub=out(p((n-92)/18));
 const gap=13*(1-collapse)+.01;
 return <AbsoluteFill style={{background:'#080B12',color:'#faf9f6'}}>
 <Sequence from={-147*i}><FlowBg opacity={.65}/></Sequence>
 {withSfx&&<Audio src={sfxSrc??staticFile('ring-wordmark/'+icon+'.wav')}/>}
 <div style={{position:'absolute',top:475,left:x-65,width:130,height:130}}>
 {n<43&&<svg width="130" height="130" viewBox="-65 -65 130 130" style={{overflow:'visible',position:'absolute',opacity:1-swap,transform:'scale('+scale+') rotate('+(n*3.6-40)+'deg)',filter:collapse<.99?'drop-shadow(0 0 4px '+color+'aa) drop-shadow(0 0 11px '+color+'77)':'none'}}>
 <circle r="50" fill="none" stroke={collapse>.8?'white':color} strokeWidth={16+5*collapse} strokeDasharray={(Math.PI*50-2*gap-16)+' '+(2*gap+16)} strokeLinecap="round"/>
 <circle r="50" fill="none" stroke="white" opacity={.75} strokeWidth={11+10*collapse} strokeDasharray={(Math.PI*50-2*gap-16)+' '+(2*gap+16)} strokeLinecap="round"/>
 </svg>}
 {n>=35&&n<52&&<div style={{position:'absolute',inset:-90*out(pulse),borderRadius:'50%',border:'2px solid '+color,opacity:.45*(1-pulse)**2}}/>}
 <Img src={iconSrc??staticFile('ring-wordmark/'+icon+'.svg')} style={{position:'absolute',width:130,height:130,opacity:swap,transform:'scale('+(.8+.2*swap+.08*Math.sin(pulse*Math.PI))+')',filter:(mono??(!iconSrc&&(i===1||i===3)))?'brightness(0) invert(1)':'none'}}/>
 </div>
 <div style={{display:'flex',position:'absolute',left:960-(width+169)*.5+169,top:540,transform:'translateY(-50%)',fontFamily:'RingMain',fontSize,lineHeight:1.2}}>
 {chars.map((c,j)=>{const a=out(p((n-65-j*16/Math.max(1,chars.length-1))/11));return <span key={j} style={{display:'block',width:widths[j],opacity:a,transform:'translate('+(1-a)*24+'px,'+(1-a)*12+'px)'}}>{c}</span>})}
 </div>
 <div style={{position:'absolute',width:'100%',textAlign:'center',top:680+(1-sub)*18,fontFamily:'RingSub',color,fontSize:45,letterSpacing:4,opacity:sub}}>{line}</div>
 </AbsoluteFill>
};

export default RingWordmark;
export const RingWordmarkDemo=()=> <>{(['claude','openai','blender','chart'] as const).map((variant,i)=>
 <Sequence key={variant} from={i*147} durationInFrames={147}>
  <RingWordmark variant={variant}/>
 </Sequence>)}</>;
