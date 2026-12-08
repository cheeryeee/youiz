// Audio-only card motion cues. No DOM, layout or animation changes.
// Prepare the licensed local assets with scripts/prepare_card_sfx.py before rendering.
import React, {createContext, useContext} from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import profiles from '../../library/sfx/card-cues.json';
import {SFX_MAX_VOLUME} from './Sfx';

export type CardSoundAction = 'pop' | 'swipe' | 'merge';
export interface CardSoundCue {
  /** Local frame in the owning scene. */
  at: number;
  action: CardSoundAction;
  volume?: number;
}
export interface CardSfxProps {
  cues: readonly CardSoundCue[];
  /** Disable only when the scene already owns the same mixed sound track. */
  enabled?: boolean;
}

const DEFAULT_VOLUME = {pop: 0.1, swipe: 0.08, merge: 0.14} as const;
const SoundOwnership = createContext(true);
/** Disable built-in cues when rendering silent picture for an external single-owner mix. */
export const CardSfxProvider: React.FC<{enabled: boolean; children: React.ReactNode}> = ({enabled, children}) => (
  <SoundOwnership.Provider value={enabled}>{children}</SoundOwnership.Provider>
);

export const CardSfx: React.FC<CardSfxProps> = ({cues, enabled = true}) => {
  const inherited = useContext(SoundOwnership);
  const {durationInFrames} = useVideoConfig();
  if (!enabled || !inherited) return null;
  return <>{cues.map((cue, i) => {
    if (!Number.isFinite(cue.at)) throw new Error('Card sound frame must be finite.');
    const at = Math.max(0, Math.round(cue.at));
    // A cue outside this composition has no sound; never mount an invalid Sequence.
    if (at >= durationInFrames) return null;
    const volume = Math.max(0, Math.min(cue.volume ?? DEFAULT_VOLUME[cue.action], SFX_MAX_VOLUME));
    return <Sequence key={`${i}-${at}`} from={at} layout="none" name={`card ${cue.action} @${at}`}>
      <Audio src={staticFile(`sfx/card-${cue.action}.wav`)} volume={volume} />
    </Sequence>;
  })}</>;
};

export type ApprovedCardSoundId = keyof typeof profiles.cards;
/** Original approved 30fps cue tables. Dynamic component trigger props should use CardSfx directly. */
export const ApprovedCardSfx: React.FC<{card: ApprovedCardSoundId; enabled?: boolean}> = ({card, enabled}) => {
  const {fps} = useVideoConfig();
  const cues = profiles.cards[card].cues.map(cue => ({
    ...cue,
    at: cue.at * fps / profiles.fps,
    action: cue.action as CardSoundAction,
  }));
  return <CardSfx cues={cues} enabled={enabled} />;
};

export default CardSfx;
