import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {FlowBg} from '../../ui-kit/FlowBg';
import defaultTitle from './title-geometry.json';

export const ZOOM_START = 55;
export const ZOOM_END = 79;
export const DEMO_DURATION = 228;
export type MaskTitle = Pick<typeof defaultTitle, 'paths' | 'origin'>;
export type TextMaskTransitionProps = {
  title?: MaskTitle;
  children?: React.ReactNode;
  src?: string;
  muted?: boolean;
  withSfx?: boolean;
  sfxSrc?: string;
};

const clamp = (v:number) => Math.max(0, Math.min(1,v));
const lerp = (a:number,b:number,p:number) => a+(b-a)*p;

function maskAt(frame:number, title:MaskTitle, progress:number) {
  const q = Math.pow(progress,1.8);
  const enter = 1-Math.pow(1-clamp(frame/12),3);
  const breath = clamp((frame-48)/7);
  const scale = frame < ZOOM_START
    ? lerp(1.025,1,enter)*lerp(1,0.965,breath)
    : 0.965*Math.pow(46/0.965,q);
  const {x,y} = title.origin;
  const dx = (960-x)*q;
  const dy = (540-y)*q+(1-enter)*18;
  const transform = `translate(${dx} ${dy}) translate(${x} ${y}) scale(${scale}) translate(${-x} ${-y})`;
  const paths = title.paths.map(d => `<path d="${d}" fill="black"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080" viewBox="0 0 1920 1080">
    <defs><mask id="hole" maskUnits="userSpaceOnUse" x="0" y="0" width="1920" height="1080" style="mask-type:luminance">
      <rect width="1920" height="1080" fill="white"/>
      <g opacity="${enter}" transform="${transform}">${paths}</g>
    </mask></defs>
    <rect width="1920" height="1080" fill="white" mask="url(#hole)"/>
  </svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

// Keep the destination mounted across the reveal, including its original audio.
export const TextMaskTransition:React.FC<TextMaskTransitionProps> = ({
  title=defaultTitle, children, src, muted=false, withSfx=true, sfxSrc,
}) => {
  const frame=useCurrentFrame();
  const progress=clamp((frame-ZOOM_START)/(ZOOM_END-ZOOM_START));
  const rest=Math.pow(1-progress,3);
  const x=interpolate(frame,[0,ZOOM_START],[70,-70],{extrapolateRight:'clamp'})*rest;
  const mask=frame<ZOOM_END ? maskAt(frame,title,progress) : undefined;
  return <AbsoluteFill style={{backgroundColor:'#080B12',overflow:'hidden'}}>
    <AbsoluteFill style={{transform:`translate(${x}px,${-18*rest}px) scale(${1+0.08*rest})`,transformOrigin:'960px 540px'}}>
      {children ?? <OffthreadVideo src={src ?? staticFile('text-mask/destination.mp4')} muted={muted}
        style={{width:'100%',height:'100%',objectFit:'cover'}}/>}
    </AbsoluteFill>
    {mask && <AbsoluteFill style={{maskImage:mask,WebkitMaskImage:mask,maskSize:'100% 100%',maskRepeat:'no-repeat'}}>
      <FlowBg opacity={0.65}/>
    </AbsoluteFill>}
    {withSfx && <Audio src={sfxSrc ?? staticFile('text-mask/transition.wav')}/>}
  </AbsoluteFill>;
};
export default TextMaskTransition;
