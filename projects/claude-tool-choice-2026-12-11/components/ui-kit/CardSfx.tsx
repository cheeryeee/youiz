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

export interface CardSfxMix {
  /** RMS target after narration gain, in dBFS; source levels must be measured. */
  targetRmsDb: number;
  /** Linear source samples are calibrated independently to avoid uneven cue loudness. */
  samples: Record<CardSoundId, {rmsDb: number; peakDb: number; duration: number}>;
  maxCuePeakDb: number;
  /** Conservative sum-of-peaks limit for overlapping cues owned by one CardSfx. */
  maxBusPeakDb: number;
}

const DEFAULT_VOLUME = {pop: 0.045, swipe: 0.035, merge: 0.045} as const;
const SoundOwnership = createContext(true);
const NarrationActive = createContext(false);
const MixSettings = createContext<CardSfxMix | undefined>(undefined);
const dbToLinear = (db: number) => Math.pow(10, db / 20);

/** Pure gain calculation also used for audio-only verification. */
export const cardCueGains = (cues: readonly CardSoundCue[], fps: number, mix?: CardSfxMix): number[] => {
  if (!mix) return cues.map(cue => Math.max(0, Math.min(cue.volume ?? DEFAULT_VOLUME[cue.action], Math.min(SFX_MAX_VOLUME, 0.08))));
  const prepared = cues.map(cue => {
    const sample = mix.samples[cue.sound ?? cue.action];
    const requested = cue.volume ?? DEFAULT_VOLUME[cue.action];
    // Keep softer typing accents, while replacing the old near-inaudible absolute levels.
    const accent = Math.sqrt(Math.max(0, Math.min(1, requested / DEFAULT_VOLUME[cue.action])));
    const peak = dbToLinear(sample.peakDb);
    const gain = Math.min(SFX_MAX_VOLUME, dbToLinear(mix.targetRmsDb - sample.rmsDb) * accent, dbToLinear(mix.maxCuePeakDb) / peak);
    const start = Math.max(0, Math.round(cue.at)) / fps;
    return {start, end: start + sample.duration, gain, peak: peak * gain};
  });
  return prepared.map(cue => {
    const instants = [cue.start, ...prepared.filter(other => other.start > cue.start && other.start < cue.end).map(other => other.start)];
    const overlapPeak = Math.max(...instants.map(time => prepared.reduce((sum, other) => sum + (other.start <= time && other.end > time ? other.peak : 0), 0)));
    // Fixed per-cue attenuation avoids pumping and bounds stacked cue peaks without a limiter.
    return cue.gain * Math.min(1, dbToLinear(mix.maxBusPeakDb) / Math.max(overlapPeak, 1e-12));
  });
};
/** Drive from speech segments; final mix still needs a narration-relative loudness check. */
export const CardSfxNarration: React.FC<{active: boolean; children: React.ReactNode}> = ({active, children}) => <NarrationActive.Provider value={active}>{children}</NarrationActive.Provider>;
/** Disable built-in cues when rendering silent picture for an external single-owner mix. */
export const CardSfxProvider: React.FC<{enabled: boolean; mix?: CardSfxMix; children: React.ReactNode}> = ({enabled, mix, children}) => {
  const inherited = useContext(SoundOwnership);
  const inheritedMix = useContext(MixSettings);
  return <SoundOwnership.Provider value={inherited && enabled}><MixSettings.Provider value={mix ?? inheritedMix}>{children}</MixSettings.Provider></SoundOwnership.Provider>;
};

export const CardSfx: React.FC<CardSfxProps> = ({cues, enabled = true, nativeAudio = false}) => {
  const inherited = useContext(SoundOwnership);
  const speaking = useContext(NarrationActive);
  const mix = useContext(MixSettings);
  const {durationInFrames, fps} = useVideoConfig();
  if (!enabled || !inherited || nativeAudio) return null;
  const gains = cardCueGains(cues, fps, mix);
  return <>{cues.map((cue, i) => {
    if (!Number.isFinite(cue.at)) throw new Error('Card sound frame must be finite.');
    const at = Math.max(0, Math.round(cue.at));
    // A cue outside this composition has no sound; never mount an invalid Sequence.
    if (at >= durationInFrames) return null;
    // A measured narration-relative mix already includes its speech margin; do not duck it twice.
    const volume = gains[i] * (speaking && !mix ? 0.35 : 1);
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
