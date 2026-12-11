import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CardSfx} from '../../ui-kit/CardSfx';
import {DatavizLandscapeOpen, type ProcessLandscapeProps} from './DatavizLandscapeOpen';
export * from './DatavizLandscapeOpen';
export const PROCESS_LANDSCAPE_DURATION = 360;
export const ProcessLandscape: React.FC<ProcessLandscapeProps & {sound?: boolean}> = ({sound = true, ...props}) => <AbsoluteFill>
  <DatavizLandscapeOpen {...props} />
  <CardSfx enabled={sound} cues={[
    {at:0,action:'swipe',sound:'sweep',volume:0.035},
    {at:180,action:'pop',sound:'text-air',volume:0.025},
    {at:233,action:'merge',sound:'soft-land',volume:0.035},
  ]} />
</AbsoluteFill>;
export default ProcessLandscape;
