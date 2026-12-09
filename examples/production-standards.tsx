// 使用 UI-FlowBg、UI-TopTitle、UI-MediaFrame、UI-ChromeCard，非完整口播混音示例。
import React from 'react';
import {AbsoluteFill, Composition, registerRoot, staticFile, useCurrentFrame} from 'remotion';
import {FlowBg} from '../components/ui-kit/FlowBg';
import {TopTitle} from '../components/ui-kit/TopTitle';
import {MediaFrame} from '../components/ui-kit/MediaFrame';
import {ChromeCard} from '../components/ui-kit/ChromeCard';

export const ProductionStandards = () => {
  const frame = useCurrentFrame();
  return <AbsoluteFill>
    <FlowBg/>
    <TopTitle title="复刻千禧年代的电脑界面" highlight="千禧年代" english="BUILD A RETRO DESKTOP" animate={false}/>
    <div style={{position: 'absolute', left: 140, top: 220, width: 1180, height: 720, display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
      <MediaFrame src={staticFile('standards-reference.jpg')} sourceWidth={960} sourceHeight={540} maxWidth={1180} maxHeight={720} active={frame >= 45 && frame < 225} activeFrom={45} animateFrom={5}/>
    </div>
    <div style={{position: 'absolute', right: 120, top: 420}}>
      <ChromeCard title="参考图复刻" subtitle="REFERENCE IMAGE" layout="bar" width={430} height={145} align="center" active={frame >= 45 && frame < 225} animateFrom={10}/>
    </div>
  </AbsoluteFill>;
};

registerRoot(() => <Composition id="ProductionStandards" component={ProductionStandards} width={1920} height={1080} fps={30} durationInFrames={300}/>);
