// 复用 UI-AccentTitle + chrome.Ornament；1080p 顶部双语标题。
import React from 'react';
import {useVideoConfig} from 'remotion';
import {AccentTitle, TITLE_COLORS} from './AccentTitle';
import {Ornament} from './chrome';
import {FONTS} from './fonts';

export const TopTitle: React.FC<{
  title: string;
  english: string;
  highlight?: string | readonly string[];
  animate?: boolean;
}> = ({title, english, highlight, animate = true}) => {
  const {width} = useVideoConfig();
  const s = width / 1920;
  if (!/^[\x20-\x7e]+$/.test(english) || english.includes('\\u')) {
    throw new Error('TopTitle english must contain readable English, not escaped or Chinese text.');
  }
  const length = Math.max(...title.split('\n').map((line) => [...line].length), 1);
  const size = Math.min(62, (1920 * 0.82) / Math.ceil(length > 25 ? length / 2 : length)) * s;
  return <div style={{position: 'absolute', top: 38*s, left: '9%', width: '82%', textAlign: 'center'}}>
    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 22*s, marginBottom: 12*s}}>
      <Ornament width={100*s} color={TITLE_COLORS.highlight}/>
      <span style={{fontFamily: FONTS.accent, fontSize: 20*s, letterSpacing: 2*s, color: 'rgba(245,245,243,0.65)', maxWidth: '65%', overflowWrap: 'anywhere'}}>{english.toUpperCase()}</span>
      <Ornament width={100*s} color={TITLE_COLORS.highlight}/>
    </div>
    <AccentTitle title={title} highlight={highlight} size={size} italic animate={animate}/>
  </div>;
};
