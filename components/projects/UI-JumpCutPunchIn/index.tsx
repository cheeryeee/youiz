import React from 'react';
import { Audio, staticFile } from 'remotion';
import { JumpCutPunchIn as Original } from './source/rhythm/rhythm-interrupt-moves/JumpCutPunchIn';
import { FocusTextContext, FocusText } from './source/_fixtures/Fixtures';
export { JUMP_CUT_PUNCH_IN_DURATION } from './source/rhythm/rhythm-interrupt-moves/JumpCutPunchIn';
export const JumpCutPunchIn: React.FC<FocusText & {withSfx?: boolean; sfxSrc?: string}> = ({withSfx=true, sfxSrc, ...content}) => <>
  <FocusTextContext.Provider value={content}><Original /></FocusTextContext.Provider>
  {withSfx && <Audio src={sfxSrc ?? staticFile('jump-cut-punch-in/sfx.wav')} />}
</>;
