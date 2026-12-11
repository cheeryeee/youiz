import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CardSfx} from '../../ui-kit/CardSfx';
import {Fracture, type FractureProps} from './Fracture';
export * from './Fracture';
export const FractureSection: React.FC<FractureProps & {sound?: boolean}> = ({sound=true,...props}) => <AbsoluteFill>
  <Fracture {...props}/>
  <CardSfx enabled={sound} cues={[
    {at:8,action:'swipe',sound:'sweep',volume:0.035},
    {at:81,action:'merge',sound:'soft-land',volume:0.04},
    {at:90,action:'pop',sound:'text-air',volume:0.025},
    {at:164,action:'swipe',sound:'sweep',volume:0.035},
  ]}/>
</AbsoluteFill>;
export default FractureSection;
