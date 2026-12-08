// Audio-only card motion cues. No DOM, layout or animation changes.
// Prepare the licensed local assets with scripts/prepare_card_sfx.py before rendering.
import React, {createContext, useContext} from 'react';
import {Audio, Sequence, staticFile, useVideoConfig} from 'remotion';
import profiles from '../../library/sfx/card-cues.json';
import {SFX_MAX_VOLUME} from './Sfx';

export type CardSoundAction = 'pop' | 'swipe' | 'merge';
export type CardSoundId = 'pop' | 'swipe' | 'merge' | 'text-tap' | 'text-air' | 'paper' | 'soft-card' | 'ui-tick' | 'soft-land' | 'card-slide' | 'card-touch' | 'glass-tap' | 'data-tick' | 'data-land' | 'gather' | 'sweep';
export interface CardSoundCue {
  sound?: CardSoundId;
  /** Local frame in the owning scene. */
  at: number;
  action: CardSoundAction;
  volume?: number;
}
export interface CardSfxProps {
  cues: readonly CardSoundCue[];
  /** Disable only when the scene already owns the same mixed sound track. */
  enabled?: boolean;
  /** Set when the owner already provides these effects; never duplicate native audio. */
  nativeAudio?: boolean;
}

const DEFAULT_VOLUME = {pop: 0.045, swipe: 0.035, merge: 0.045} as const;
const SoundOwnership = createContext(true);
const NarrationActive = createContext(false);
/** Drive from speech segments; final mix still needs a narration-relative loudness check. */
export const CardSfxNarration: React.FC<{active: boolean; children: React.ReactNode}> = ({active, children}) => <NarrationActive.Provider value={active}>{children}</NarrationActive.Provider>;
/** Disable built-in cues when rendering silent picture for an external single-owner mix. */
export const CardSfxProvider: React.FC<{enabled: boolean; children: React.ReactNode}> = ({enabled, children}) => (
  <SoundOwnership.Provider value={enabled}>{children}</SoundOwnership.Provider>
);

export const CardSfx: React.FC<CardSfxProps> = ({cues, enabled = true, nativeAudio = false}) => {
  const inherited = useContext(SoundOwnership);
  const speaking = useContext(NarrationActive);
  const {durationInFrames} = useVideoConfig();
  if (!enabled || !inherited || nativeAudio) return null;
  return <>{cues.map((cue, i) => {
    if (!Number.isFinite(cue.at)) throw new Error('Card sound frame must be finite.');
    const at = Math.max(0, Math.round(cue.at));
    // A cue outside this composition has no sound; never mount an invalid Sequence.
    if (at >= durationInFrames) return null;
    const volume = Math.max(0, Math.min(cue.volume ?? DEFAULT_VOLUME[cue.action], Math.min(SFX_MAX_VOLUME, 0.08))) * (speaking ? 0.35 : 1);
    return <Sequence key={`${i}-${at}`} from={at} layout="none" name={`card ${cue.action} @${at}`}>
      <Audio src={staticFile(`sfx/card-${cue.sound ?? cue.action}.wav`)} volume={volume} />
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
    sound: cue.sound as CardSoundId,
  }));
  return <CardSfx cues={cues} enabled={enabled} />;
};

export default CardSfx;
