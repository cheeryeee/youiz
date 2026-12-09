// Uses ready AccentTitle + FlowBg, followed by the user-requested original CursorCastEnsemble adaptation.
import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, interpolate} from 'remotion';
import {AccentTitle} from '../../ui-kit/AccentTitle';
import {ApprovedOpeningBg as FlowBg} from './ApprovedOpeningBg';
import {CollabTopicOpener} from './CollabTopicOpener';

export const COLLAB_TOPIC_EXAMPLE_DURATION = 396;
export const CollabTopicOpenerExample: React.FC<{withBgm?: boolean}> = ({withBgm = false}) => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [0, 12, 378, 395], [0, 0.15, 0.15, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <AbsoluteFill>
    {withBgm && <Audio src={staticFile('music/episode-bgm.mp3')} volume={fade} />}
    <Sequence from={0} durationInFrames={180}>
      <FlowBg />
      <Sequence from={0} durationInFrames={72}>
        <AbsoluteFill style={{justifyContent: 'center', padding: '0 140px'}}>
          <AccentTitle title={'大家好\n今天第一期视频'} highlight="第一期视频" size={148} />
        </AbsoluteFill>
      </Sequence>
      <Sequence from={72} durationInFrames={108}>
        <AbsoluteFill style={{justifyContent: 'center', padding: '0 130px'}}>
          <AccentTitle title={'我来讲一个\n最容易被忽略的问题'} highlight="问题" size={148} />
        </AbsoluteFill>
      </Sequence>
    </Sequence>
    <Sequence from={180} durationInFrames={216}>
      <CollabTopicOpener />
    </Sequence>
  </AbsoluteFill>;
};
