"""Normalize a finished Remotion mixed track and verify copied video and audio timing.

Run from the project root: python scripts/normalize_audio.py --replace
Requires ffmpeg, ffprobe, numpy and scipy. Never renders or encodes picture.
"""
import argparse
import json
import os
from pathlib import Path
import re
import subprocess

import numpy as np
from scipy.signal import correlate

ROOT = Path(__file__).resolve().parents[1]
RATE = 48000


def run(args):
    return subprocess.run(args, capture_output=True, check=True)


def probe(path):
    return json.loads(run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(path)]).stdout)


def measurement(stderr):
    return json.loads(re.findall(r'\{\s*"input_i"[\s\S]*?\}', stderr.decode('utf8', errors='replace'))[-1])


def pcm(path, audio_filter=None):
    args = ['ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:a:0']
    if audio_filter:
        args += ['-af', audio_filter]
    data = run(args + ['-ac', '2', '-ar', str(RATE), '-f', 'f32le', '-']).stdout
    return np.frombuffer(data, np.float32).reshape(-1, 2)


def video_hash(path):
    return run(['ffmpeg', '-v', 'error', '-i', str(path), '-map', '0:v:0', '-c:v', 'copy', '-f', 'hash', '-hash', 'SHA256', '-']).stdout.decode().strip().split('=', 1)[1]


def db(value):
    return float(20 * np.log10(max(float(value), 1e-15)))


def mono(stereo):
    return np.sum(stereo, axis=1, dtype=np.float32) * np.sqrt(.5)


def rms(values):
    return float(np.sqrt(np.mean(np.square(values, dtype=np.float64))))


def timing(first, second):
    checks = []
    for at in [1, 30, 100, 175, 220]:
        a, b = first[at * RATE:(at + 3) * RATE], second[at * RATE:(at + 3) * RATE]
        corr = correlate(a, b, mode='full', method='fft')
        middle = len(b) - 1
        lag = int(np.argmax(corr[middle - 2400:middle + 2401]) - 2400)
        checks.append({'startSeconds': at, 'lagSamples': lag, 'lagMilliseconds': lag / RATE * 1000})
    return checks


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--input', default='out/claude-tool-choice-2026-12-11-1080p-v2.mp4')
    parser.add_argument('--output', default='out/claude-tool-choice-2026-12-11-1080p-final.mp4')
    parser.add_argument('--report', default='transcript/audio-delivery-report.json')
    parser.add_argument('--replace', action='store_true', help='Replace the existing output only after verification passes.')
    args = parser.parse_args()
    source, output, report_path = (ROOT / args.input).resolve(), (ROOT / args.output).resolve(), (ROOT / args.report).resolve()
    if source == output:
        raise ValueError('Input and output must be different files.')
    if output.exists() and not args.replace:
        raise FileExistsError('Output exists; use --replace for this generated delivery file.')
    before = probe(source)
    video_before = next(stream for stream in before['streams'] if stream['codec_type'] == 'video')
    duration = float(video_before['duration'])
    stage = output.with_name(output.stem + '-audio-stage.mp4')
    if stage.exists():
        raise FileExistsError('A previous stage file exists; inspect it before running again.')
    initial = measurement(run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(source), '-af', 'loudnorm=I=-16:TP=-2:LRA=11:print_format=json', '-f', 'null', os.devnull]).stderr)
    audio_filter = ('loudnorm=I=-16:TP=-2:LRA=11:'
                    f"measured_I={initial['input_i']}:measured_TP={initial['input_tp']}:"
                    f"measured_LRA={initial['input_lra']}:measured_thresh={initial['input_thresh']}:"
                    f"offset={initial['target_offset']}:linear=false,atrim=duration={duration:.9f}")
    command = ['ffmpeg', '-nostdin', '-n', '-hide_banner', '-nostats', '-i', str(source), '-map', '0:v:0', '-map', '0:a:0', '-map_metadata', '0', '-c:v', 'copy', '-af', audio_filter, '-c:a', 'aac', '-b:a', '192k', '-ar', str(RATE), '-ac', '2', '-movflags', '+faststart', str(stage)]
    run(command)
    # Compare final AAC against an independently decoded copy of the exact mixed-bus filter.
    # A single constant-gain fit is invalid around the peak limiter; this comparison includes its gain envelope.
    check = run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(stage), '-filter_complex', '[0:a:0]asplit=2[m][s];[m]loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json[l];[s]aformat=channel_layouts=stereo,aresample=48000[p]', '-map', '[p]', '-f', 'f32le', 'pipe:1', '-map', '[l]', '-f', 'null', os.devnull])
    actual_stereo = np.frombuffer(check.stdout, np.float32).reshape(-1, 2)
    measured = measurement(check.stderr)
    actual, raw, expected = mono(actual_stereo), mono(pcm(source)), mono(pcm(source, audio_filter))
    count = min(len(actual), len(expected))
    residual = actual[:count] - expected[:count]
    filtered_correlation = float(np.corrcoef(actual[:count], expected[:count])[0, 1])
    hashes = {'raw': video_hash(source), 'final': video_hash(stage)}
    after = probe(stage)
    video_after = next(stream for stream in after['streams'] if stream['codec_type'] == 'video')
    audio_after = next(stream for stream in after['streams'] if stream['codec_type'] == 'audio')
    time_checks = timing(actual, raw)
    report = {
        'file': os.path.relpath(output, ROOT).replace(os.sep, '/'),
        'rawFile': os.path.relpath(source, ROOT).replace(os.sep, '/'),
        'integratedLufs': float(measured['input_i']), 'truePeakDbtp': float(measured['input_tp']),
        'loudnessRangeLu': float(measured['input_lra']),
        'samplePeakDbfs': db(np.max(np.abs(actual_stereo))),
        'clippedSamples': int(np.count_nonzero(np.abs(actual_stereo) >= 1)),
        'rmsDbfs': db(rms(actual_stereo)),
        'audio': {key: audio_after[key] for key in ['codec_name', 'sample_rate', 'channels', 'duration', 'start_time']},
        'video': {key: video_after[key] for key in ['codec_name', 'width', 'height', 'avg_frame_rate', 'duration', 'nb_frames', 'start_time']},
        'audioMinusVideoDurationSeconds': float(audio_after['duration']) - float(video_after['duration']),
        'speechTimingChecksAgainstRaw': time_checks,
        'filteredMixedBusCorrelation': filtered_correlation,
        'filteredMixedBusErrorRmsDb': db(rms(residual)),
        'videoPacketSha256': hashes,
        'normalization': 'One mixed audio bus; target -16 LUFS and -2 dBTP with AAC margin; video copied without encoding.',
        'audioFilter': audio_filter,
        'reproduce': 'python scripts/normalize_audio.py --replace',
        'inputMeasurement': initial,
    }
    raw_report = ROOT / 'out/raw-v2-audio-verification.json'
    if raw_report.exists():
        raw_checks = json.loads(raw_report.read_text(encoding='utf8'))
        report['sourceMixEvidence'] = {'narrationGain': raw_checks['expectedNarrationVolume'], 'narrationLagMilliseconds': raw_checks['narrationLagMilliseconds'], 'events': raw_checks['events'], 'caseVideosMuted': raw_checks['passes']['caseVideosMuted']}
    report['passes'] = {
        'videoPacketsIdentical': hashes['raw'] == hashes['final'],
        'videoFrameCountIdentical': video_before['nb_frames'] == video_after['nb_frames'],
        'truePeakAtMostMinus1_5': report['truePeakDbtp'] <= -1.5,
        'targetLoudnessWithinHalfLu': abs(report['integratedLufs'] + 16) <= .5,
        'noClipping': report['clippedSamples'] == 0,
        'nonSilent': report['rmsDbfs'] > -35,
        'noAddedTimingOffset': all(abs(item['lagSamples']) <= 1 for item in time_checks),
        'oneMixedBusPreservesBalance': filtered_correlation > .999 and report['filteredMixedBusErrorRmsDb'] < -45,
        'audioEndsWithPicture': abs(report['audioMinusVideoDurationSeconds']) < .025,
    }
    report['passed'] = all(report['passes'].values())
    report_path.parent.mkdir(parents=True, exist_ok=True)
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf8')
    if not report['passed']:
        raise RuntimeError(f'Audio verification failed; inspect {report_path} and {stage}')
    os.replace(stage, output)
    print(json.dumps({key: report[key] for key in ['file', 'integratedLufs', 'truePeakDbtp', 'clippedSamples', 'audioMinusVideoDurationSeconds', 'filteredMixedBusCorrelation', 'filteredMixedBusErrorRmsDb', 'videoPacketSha256', 'passes', 'passed']}, indent=2))


if __name__ == '__main__':
    main()
