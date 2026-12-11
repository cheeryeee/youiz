import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CardSfx} from '../../ui-kit/CardSfx';
import {YouizCraneSector, ROW_SWEEP_TRIGGER_FRAMES, type SectorDataset} from './YouizCraneSector';
export * from './YouizCraneSector';
export const CRANE_RISE_REVEAL_EXAMPLE_DURATION = 195;
export const CraneRiseReveal: React.FC<{data: SectorDataset; sound?: boolean}> = ({data, sound = true}) => <AbsoluteFill>
  <YouizCraneSector data={data} />
  <CardSfx enabled={sound} cues={[
    {at:24, action:'swipe', sound:'sweep', volume:0.04},
    ...ROW_SWEEP_TRIGGER_FRAMES.flatMap((at,i) => at >= 0 && i !== 9 ? [{at, action:'pop' as const, sound:'data-tick' as const, volume:0.025}] : []),
    {at:126, action:'merge', sound:'soft-land', volume:0.045},
    {at:134, action:'pop', sound:'ui-tick', volume:0.025},
  ]} />
</AbsoluteFill>;
