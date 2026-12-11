import React from 'react';
import {AbsoluteFill} from 'remotion';
import {CardSfx} from '../../ui-kit/CardSfx';
import {IconFieldColorize, type IconFieldColorizeProps} from './IconFieldColorize';
export * from './IconFieldColorize';
export const IconFieldCard: React.FC<IconFieldColorizeProps & {sound?: boolean}> = ({sound=true,...props}) => <AbsoluteFill>
  <IconFieldColorize {...props}/>
  <CardSfx enabled={sound} cues={[
    {at:8,action:'swipe',sound:'sweep',volume:0.035},
    {at:46,action:'merge',sound:'soft-land',volume:0.025},
    {at:66,action:'swipe',sound:'sweep',volume:0.04},
    {at:124,action:'pop',sound:'text-air',volume:0.025},
    {at:132,action:'pop',sound:'text-air',volume:0.025},
  ]}/>
</AbsoluteFill>;
export default IconFieldCard;
