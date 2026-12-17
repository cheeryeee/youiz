import React from 'react';
import {AbsoluteFill, Img, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

// Compose this with the current library's Subtitle, licensed fonts and audio.
// Local paths are relative to the consuming Remotion project's public directory.
export type PaperLayer = {
  id:string; at:number; until:number; x:number; y:number; w:number; h:number;
  z?:number; angle?:number; src?:string; text?:string; size?:number;
  color?:string; fontFamily?:string; kinetic?:boolean;
};
export type Chapter={at:number;until:number;title:string};
export type CameraKey={frame:number;x:number;y:number;scale:number;roll?:number};
const clamp=(n:number)=>Math.min(1,Math.max(0,n));
const lerp=(a:number,b:number,t:number)=>a+(b-a)*t;
const source=(s:string)=>/^https?:/.test(s)?s:staticFile(s);

export const StopmotionScene:React.FC<{
  layers:PaperLayer[];chapters:Chapter[];camera:CameraKey[];
  background?:string;titleFont?:string;
}> = ({layers,chapters,camera,background,titleFont='MiSans Heavy'})=>{
  const frame=useCurrentFrame();
  const {fps,width,durationInFrames}=useVideoConfig();
  const scale=width/1920;
  const keys=[...camera].sort((a,b)=>a.frame-b.frame);
  const prior=[...keys].reverse().find(k=>k.frame<=frame)||keys[0];
  const next=keys.find(k=>k.frame>frame)||prior;
  const t=prior&&next?clamp((frame-prior.frame)/Math.max(1,next.frame-prior.frame)):0;
  const eased=t*t*(3-2*t);
  const cam=prior&&next?{
    x:lerp(prior.x,next.x,eased),y:lerp(prior.y,next.y,eased),
    scale:lerp(prior.scale,next.scale,eased),roll:lerp(prior.roll||0,next.roll||0,eased),
  }:{x:0,y:0,scale:1,roll:0};
  return <AbsoluteFill style={{background:'#eee5d6',overflow:'hidden'}}>
    {background&&<Img src={source(background)} style={{position:'absolute',width:'100%',height:'100%',objectFit:'cover'}}/>}
    <AbsoluteFill style={{perspective:2200*scale}}>
      <AbsoluteFill style={{transformStyle:'preserve-3d',transformOrigin:'50% 45%',
        transform:`rotateX(3deg) rotateZ(${cam.roll}deg) scale(${cam.scale}) translate(${-cam.x*scale}px,${-cam.y*scale}px)`}}>
        {layers.filter(l=>frame>=l.at&&frame<l.until).map(l=>{
          const local=frame-l.at;
          const enter=spring({frame:local,fps,config:{damping:15,stiffness:150,mass:0.8}});
          const alpha=clamp(local/5)*clamp((l.until-frame)/6);
          const pose=Math.floor(frame/3);
          const reveal=1-Math.pow(1-clamp(local/12),3);
          return <div key={l.id} style={{position:'absolute',left:l.x*scale,top:l.y*scale,
            width:l.w*scale,height:l.h*scale,opacity:alpha,transformStyle:'preserve-3d',
            transform:`translate3d(0,${60*(1-enter)*scale}px,${(l.z||0)*scale}px) rotate(${(l.angle||0)+4*(1-enter)}deg) scale(${.88+.12*enter})`,
            fontFamily:l.fontFamily||titleFont,fontSize:(l.size||80)*scale,color:l.color||'#211f1d',lineHeight:1.2,
          }}>
            {l.src&&<Img src={source(l.src)} style={{width:'100%',height:'100%',objectFit:'contain',filter:'drop-shadow(0 10px 9px #271e182c)'}}/>}
            {l.text&&<div style={{whiteSpace:'nowrap',clipPath:l.kinetic?`inset(-20px ${100-reveal*100}% -20px -20px)`:undefined}}>
              {[...l.text].map((char,i)=>{
                if(char==='\n')return <br key={i}/>;
                const cp=spring({frame:Math.max(0,local-i*1.5),fps,config:{damping:15,stiffness:150}});
                return <span key={i} style={{display:'inline-block',whiteSpace:'pre',transform:l.kinetic?
                  `translate(${1.4*Math.sin(13*i+pose*4)*scale}px,${(14*(1-cp)+2.4*Math.cos(7*i+pose*5))*scale}px) rotate(${1.4*Math.sin(9*i+pose*2)}deg)`:undefined}}>{char}</span>;
              })}
            </div>}
          </div>;
        })}
      </AbsoluteFill>
    </AbsoluteFill>
    <div style={{position:'absolute',bottom:0,left:0,width,height:52*scale,display:'flex',background:'#24211f',fontFamily:titleFont,zIndex:100}}>
      {chapters.map(c=>{
        const active=frame>=c.at&&frame<c.until;
        const progress=clamp((frame-c.at+1)/(c.until-c.at));
        return <div key={c.at} style={{position:'relative',width:`${(c.until-c.at)/durationInFrames*100}%`,
          color:active?'#f5cb48':'#c8c0b3',background:active?'#373029':'transparent',fontSize:23*scale,
          display:'flex',alignItems:'center',justifyContent:'center',paddingBottom:7*scale,borderRight:'1px solid #7b7065'}}>
          {c.title}<div style={{position:'absolute',bottom:0,left:0,height:6*scale,width:`${progress*100}%`,background:'#e6b74a'}}/>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
};
