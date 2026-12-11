import type {CardSfxMix} from '../components/ui-kit/CardSfx';

// Measured from public/narration.mp3: active 100 ms RMS -23.41 dBFS, peak +0.05 dBFS.
// Voice gets 3.1 dB headroom before short motion accents are mixed underneath it.
export const NARRATION_VOLUME = 0.7;
const NARRATION_ACTIVE_RMS_DB = -23.41 + 20 * Math.log10(NARRATION_VOLUME);

export const CARD_SFX_MIX: CardSfxMix = {
  targetRmsDb: NARRATION_ACTIVE_RMS_DB - 12,
  maxCuePeakDb: -25,
  maxBusPeakDb: -20,
  // Active 100 ms RMS, source peak, duration in seconds. These shipped WAVs are unmodified.
  samples: {
    'card-slide': {rmsDb: -20.54, peakDb: -5.94, duration: 0.3562},
    'card-touch': {rmsDb: -20.81, peakDb: -3, duration: 0.0495},
    'data-land': {rmsDb: -21.24, peakDb: -4.12, duration: 0.233},
    'data-tick': {rmsDb: -20, peakDb: -8.6, duration: 0.018},
    gather: {rmsDb: -21.74, peakDb: -4.93, duration: 0.509},
    'glass-tap': {rmsDb: -20.78, peakDb: -6.6, duration: 0.4695},
    merge: {rmsDb: -23.01, peakDb: -6.13, duration: 0.1995},
    paper: {rmsDb: -23.56, peakDb: -3, duration: 0.3095},
    pop: {rmsDb: -21.22, peakDb: -6.92, duration: 0.1748},
    'soft-card': {rmsDb: -20, peakDb: -5.14, duration: 0.0395},
    'soft-land': {rmsDb: -21.25, peakDb: -4.31, duration: 0.21},
    sweep: {rmsDb: -21.23, peakDb: -5.1, duration: 0.5084},
    swipe: {rmsDb: -20, peakDb: -3.83, duration: 0.2416},
    'text-air': {rmsDb: -21.25, peakDb: -6.68, duration: 0.2219},
    'text-tap': {rmsDb: -23.32, peakDb: -3, duration: 0.089},
    'ui-tick': {rmsDb: -21.92, peakDb: -3, duration: 0.045},
  },
};
