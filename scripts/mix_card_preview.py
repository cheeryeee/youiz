"""Add a cue profile to an approved preview without re-encoding its picture.

Preserves native audio by default. Add missing cues only with explicit ownership.
Use the React CardSfx layer for new renders; this adapter is for archived clips.
"""
import argparse
import hashlib
import json
import math
import os
from pathlib import Path
import subprocess
import tempfile
import wave

import numpy as np
import av

ROOT = Path(__file__).resolve().parents[1]
RATE = 48000
GAIN = {'pop': .045, 'swipe': .035, 'merge': .045}
FFMPEG = os.environ.get('YOUIZ_FFMPEG', 'ffmpeg')


def run(args):
    if args[0] == 'ffmpeg':
        args = [FFMPEG, '-nostdin', *args[1:]]
    return subprocess.run(args, check=True, capture_output=True, stdin=subprocess.DEVNULL, timeout=60).stdout


def decode(path):
    chunks = []
    resampler = av.AudioResampler(format='fltp', layout='stereo', rate=RATE)
    with av.open(str(path)) as container:
        for frame in container.decode(audio=0):
            chunks.extend(f.to_ndarray().T for f in resampler.resample(frame))
        chunks.extend(f.to_ndarray().T for f in resampler.resample(None))
    return np.concatenate(chunks) if chunks else np.zeros((0, 2), dtype=np.float32)


def video_hash(path):
    digest = hashlib.sha256()
    with av.open(str(path)) as container:
        stream = container.streams.video[0]
        digest.update(stream.codec_context.extradata or b'')
        for packet in container.demux(stream):
            digest.update(bytes(packet))
    return digest.hexdigest()


def mix(source, output, profile, assets, replace_audio=False, add_to_native=False, bgm=None, bgm_gain=0.25):
    info = json.loads(run(['ffprobe', '-v', 'error', '-show_streams', '-of', 'json', str(source)]))
    video = next(s for s in info['streams'] if s['codec_type'] == 'video')
    numerator, denominator = map(int, video['avg_frame_rate'].split('/'))
    fps = numerator / denominator
    duration = int(video['nb_frames']) / fps if video.get('nb_frames', '').isdigit() else float(video['duration'])
    original = decode(source) if any(s['codec_type'] == 'audio' for s in info['streams']) else np.zeros((0, 2))
    original_peak = float(np.max(np.abs(original), initial=0))
    if original_peak > 1e-5 and not replace_audio and not add_to_native and bgm is None:
        # Unknown audible source belongs to its creator: do not overwrite or double it.
        output.parent.mkdir(parents=True, exist_ok=True)
        if source.resolve() != output.resolve():
            output.write_bytes(source.read_bytes())
        return {'profile': profile.get('id'), 'nativeAudioPreserved': True, 'audioStreamCopied': True,
                'pictureUnchanged': True, 'videoSha256': video_hash(source), 'events': []}
    mixdown = np.zeros((math.ceil(duration * RATE), 2), dtype=np.float64)
    if not replace_audio:
        count = min(len(original), len(mixdown))
        mixdown[:count] = original[:count]
    if bgm is not None:
        music = decode(bgm)
        if len(music):
            repeats = int(np.ceil(len(mixdown) / len(music)))
            tiled = np.tile(music, (repeats, 1))[:len(mixdown)]
            mixdown += tiled * float(bgm_gain)
    events = []
    for cue in profile['cues']:
        at = max(0, round(cue['at'] * fps / 30))
        if at >= round(duration * fps):
            continue
        sample = decode(assets / f"card-{cue.get('sound', cue['action'])}.wav")
        volume = min(.08, max(0, cue.get('volume', GAIN[cue['action']])))
        start = round(at / fps * RATE)
        count = min(len(sample), len(mixdown) - start)
        mixdown[start:start+count] += sample[:count] * volume
        envelope = np.max(np.abs(sample), axis=1)
        audible = np.flatnonzero(envelope > max(1e-8, float(envelope.max())*.1))
        offset = int(audible[0]) if len(audible) else 0
        events.append({'frame': at, 'action': cue['action'], 'sound': cue.get('sound', cue['action']), 'volume': volume, 'audibleOffsetSeconds': round(offset/RATE, 6)})
    peak = float(np.max(np.abs(mixdown), initial=0))
    if peak >= .95:
        raise ValueError(f'Overlapping effects need lower gain: peak {peak}')
    output.parent.mkdir(parents=True, exist_ok=True)
    before_hash = video_hash(source)
    with tempfile.TemporaryDirectory(prefix='youiz-card-mix-') as tmp:
        wav = Path(tmp) / 'mix.wav'
        with wave.open(str(wav), 'wb') as w:
            w.setnchannels(2); w.setsampwidth(2); w.setframerate(RATE)
            w.writeframes((mixdown * 32767).astype('<i2').tobytes())
        encoded = Path(tmp) / 'result.mp4'
        run(['ffmpeg', '-v', 'error', '-y', '-i', str(source), '-i', str(wav),
            '-map', '0:v:0', '-map', '1:a:0', '-c:v', 'copy', '-c:a', 'aac',
            '-b:a', '192k', '-t', str(duration), '-movflags', '+faststart', str(encoded)])
        assert video_hash(encoded) == before_hash, 'Picture stream changed'
        audio = decode(encoded)
        actual_peak = float(np.max(np.abs(audio), initial=0))
        for event in events:
            begin = round((event['frame'] / fps + event['audibleOffsetSeconds']) * RATE)
            window = audio[begin:begin+round(.05*RATE)]
            event['decodedPeakDbfs'] = round(20*math.log10(max(1e-12, float(np.max(np.abs(window), initial=0)))), 2)
            assert event['decodedPeakDbfs'] > -65, f'Missing cue: {event}'
        assert actual_peak < .99, 'Clipped final audio'
        output.write_bytes(encoded.read_bytes())
    return {'profile': profile.get('id'), 'videoSha256': before_hash,
        'nativeAudioPreserved': bool(original_peak > 1e-5 and not replace_audio),
        'bgm': str(bgm) if bgm else None, 'bgmGain': bgm_gain if bgm else None,
        'nativePeakDbfs': round(20*math.log10(max(original_peak, 1e-12)), 2),
        'pictureUnchanged': True, 'fps': fps, 'frames': round(duration * fps),
        'width': video['width'], 'height': video['height'],
        'peakDbfs': round(20*math.log10(max(actual_peak, 1e-12)), 2), 'events': events}


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source', type=Path)
    parser.add_argument('output', type=Path)
    parser.add_argument('--profile', required=True)
    parser.add_argument('--assets', required=True, type=Path)
    parser.add_argument('--replace-audio', action='store_true', help='Only for a verified generated-effects-only track, never native audio or speech')
    parser.add_argument('--add-to-native', action='store_true', help='Explicit missing cues only; source audio retained at unity')
    parser.add_argument('--bgm', type=Path, help='Temporary background music; loop/truncate and mix below speech')
    parser.add_argument('--bgm-gain', type=float, default=0.25)
    parser.add_argument('--ffmpeg', help='Optional tested FFmpeg executable; can also set YOUIZ_FFMPEG')
    args = parser.parse_args()
    if args.ffmpeg:
        FFMPEG = args.ffmpeg
    profiles = json.loads((ROOT/'library/sfx/card-cues.json').read_text(encoding='utf8'))
    result = mix(args.source, args.output, {'id': args.profile, **profiles['cards'][args.profile]}, args.assets, args.replace_audio, args.add_to_native, args.bgm, args.bgm_gain)
    print(json.dumps(result, ensure_ascii=False, indent=2))
