// 真实图片外框：保持原比例、弹性入场、灰边与金色生长描边。
import React from 'react';
import {Img, OffthreadVideo, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {CHROME} from './chrome';
import {CardSfx} from './CardSfx';

export const fitMedia = (sourceWidth: number, sourceHeight: number, maxWidth: number, maxHeight: number) => {
  if (![sourceWidth, sourceHeight, maxWidth, maxHeight].every((n) => Number.isFinite(n) && n > 0)) {
    throw new Error('MediaFrame dimensions must be positive finite numbers.');
  }
  const scale = Math.min(maxWidth / sourceWidth, maxHeight / sourceHeight);
  return {width: sourceWidth * scale, height: sourceHeight * scale};
};

export const MediaFrame: React.FC<{
  src: string; sourceWidth: number; sourceHeight: number;
  maxWidth: number; maxHeight: number;
  active?: boolean; activeFrom?: number; animateFrom?: number;
  radius?: number; sound?: boolean;
  /** Source video is always muted beneath the narration. Trim uses composition frames. */
  video?: boolean; trimBefore?: number;
}> = ({src, sourceWidth, sourceHeight, maxWidth, maxHeight, active = false, activeFrom = 0, animateFrom = 0, radius = 20, sound = true, video = false, trimBefore = 0}) => {
  const frame = useCurrentFrame();
  const {fps, width: videoWidth} = useVideoConfig();
  const {width, height} = fitMedia(sourceWidth, sourceHeight, maxWidth, maxHeight);
  const p = spring({frame: frame-animateFrom, fps, config: {damping: 12, stiffness: 160}});
  const draw = interpolate(frame-activeFrom, [0, 18], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const stroke = 2.5 * videoWidth / 1920;
  const r = Math.min(radius, width/2, height/2);
  return <div style={{position: 'relative', width, height, opacity: frame < animateFrom ? 0 : Math.min(1, p), transform: `translateY(${(1-p)*18}px) scale(${0.85+p*0.15})`}}>
    <CardSfx enabled={sound} cues={[{at: animateFrom, action: 'pop', sound: 'card-touch'}]}/>
    {video
      ? <OffthreadVideo src={src} trimBefore={trimBefore} muted style={{width, height, borderRadius: r, display: 'block'}}/>
      : <Img src={src} style={{width, height, borderRadius: r, display: 'block'}}/>}
    <svg width={width} height={height} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
      <rect x={stroke/2} y={stroke/2} width={width-stroke} height={height-stroke} rx={Math.max(0,r-stroke/2)} fill="none" stroke={CHROME.greyLine} strokeWidth={stroke}/>
      {active && <rect x={stroke/2} y={stroke/2} width={width-stroke} height={height-stroke} rx={Math.max(0,r-stroke/2)} fill="none" stroke={CHROME.gold} strokeWidth={stroke} pathLength={1} strokeDasharray="1" strokeDashoffset={1-draw}/>}
    </svg>
  </div>;
};
