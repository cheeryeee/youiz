"""Join the verified tutorial and segment 7 on an exact frame/sample timeline.

Run only after finalize-recording7.py has delivered the recording integration.
The two input soundtracks are retained at their existing gain and concatenated;
only codec padding beyond each video's duration is removed.
"""

from __future__ import annotations

from fractions import Fraction
from pathlib import Path
import hashlib
import json
import os
import re
import shutil
import subprocess as sp

from PIL import Image, ImageDraw


ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'out'
PROJECTS = ROOT / 'projects'
DOWNLOADS = Path('C:/Users/Administrator/Downloads')
BIN = Path('C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links')
FFMPEG = shutil.which('ffmpeg') or str(BIN / 'ffmpeg.exe')
FFPROBE = shutil.which('ffprobe') or str(BIN / 'ffprobe.exe')
FPS = 30
SAMPLE_RATE = 48000
SAMPLES_PER_FRAME = SAMPLE_RATE // FPS
PARTS = [
    (OUT / 'WorkBuddy-tutorial-through-audio-1080p.mp4', 7777),
    (OUT / 'WorkBuddy-seven-recording-integrated-1080p.mp4', 3104),
]
TOTAL_FRAMES = sum(count for _, count in PARTS)
TOTAL_SAMPLES = TOTAL_FRAMES * SAMPLES_PER_FRAME
DURATION = Fraction(TOTAL_FRAMES, FPS)
FINAL = OUT / 'WorkBuddy-tutorial-through-six-functions-1080p.mp4'
PENDING = FINAL.with_name(FINAL.stem + '.pending.mp4')
DESTINATION = DOWNLOADS / 'WorkBuddy-开头至六项功能-1080p.mp4'
AUDIT = PROJECTS / 'segment7-merged-audit.json'


def check(condition: bool, message: str) -> None:
    if not condition:
        raise RuntimeError(message)


def capture(program: str, *args: object) -> bytes:
    try:
        return sp.check_output([program, *map(str, args)], stderr=sp.PIPE)
    except sp.CalledProcessError as error:
        details = error.stderr.decode('utf-8', errors='replace').strip()
        raise RuntimeError(f'{Path(program).name} failed: {details}') from error


def ff(*args: object) -> bytes:
    return capture(FFMPEG, '-hide_banner', '-loglevel', 'error', '-y', *args)


def probe(path: Path) -> dict:
    return json.loads(capture(FFPROBE, '-v', 'error', '-show_streams',
                              '-show_format', '-of', 'json', path))


def digest(path: Path) -> str:
    value = hashlib.sha256()
    with path.open('rb') as stream:
        for block in iter(lambda: stream.read(1024 * 1024), b''):
            value.update(block)
    return value.hexdigest()


def tracks(meta: dict) -> tuple[dict, dict]:
    video = next(x for x in meta['streams'] if x['codec_type'] == 'video')
    audio = next(x for x in meta['streams'] if x['codec_type'] == 'audio')
    return video, audio


def validate_tracks(path: Path, expected_frames: int) -> dict:
    meta = probe(path)
    video, audio = tracks(meta)
    check((video['width'], video['height']) == (1920, 1080),
          f'Unexpected dimensions: {path.name}')
    check(Fraction(video['avg_frame_rate']) == FPS,
          f'Unexpected average frame rate: {path.name}')
    check(Fraction(video['r_frame_rate']) == FPS,
          f'Unexpected nominal frame rate: {path.name}')
    check(int(video.get('nb_frames', 0)) == expected_frames,
          f'Unexpected frame count: {path.name}')
    check(video['codec_name'] == 'h264' and audio['codec_name'] == 'aac',
          f'Expected H.264/AAC: {path.name}')
    check(int(audio['sample_rate']) == SAMPLE_RATE and audio['channels'] == 2,
          f'Expected 48 kHz stereo: {path.name}')
    expected_duration = expected_frames / FPS
    video_duration = float(video['duration'])
    audio_duration = float(audio['duration'])
    check(abs(video_duration - expected_duration) < 0.001,
          f'Unexpected video duration: {path.name}: {video_duration}')
    check(abs(audio_duration - expected_duration) < 0.04,
          f'Audio/video duration mismatch: {path.name}: {audio_duration}')
    check(abs(float(video.get('start_time', 0))) < 0.001,
          f'Video starts away from zero: {path.name}')
    check(abs(float(audio.get('start_time', 0))) < 0.001,
          f'Audio starts away from zero: {path.name}')
    return {
        'file': str(path), 'frames': expected_frames,
        'videoDuration': video_duration, 'audioDuration': audio_duration,
        'sampleRate': SAMPLE_RATE, 'channels': 2,
        'fps': video['avg_frame_rate'],
    }


def encode() -> None:
    filters = []
    for index, (_, count) in enumerate(PARTS):
        samples = count * SAMPLES_PER_FRAME
        filters.extend([
            f'[{index}:v:0]trim=end_frame={count},'
            f'setpts=N/({FPS}*TB),setsar=1[v{index}]',
            f'[{index}:a:0]aresample={SAMPLE_RATE},'
            'aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,'
            f'apad=whole_len={samples},atrim=end_sample={samples},'
            'asetpts=N/SR/TB[a' + str(index) + ']',
        ])
    filters.extend([
        '[v0][a0][v1][a1]concat=n=2:v=1:a=1[joinedv][joineda]',
        f'[joinedv]fps={FPS},setpts=N/({FPS}*TB)[v]',
        f'[joineda]atrim=end_sample={TOTAL_SAMPLES},asetpts=N/SR/TB[a]',
    ])
    command = [FFMPEG, '-hide_banner', '-loglevel', 'error', '-y']
    for path, _ in PARTS:
        command.extend(['-i', str(path)])
    command.extend([
        '-filter_complex', ';'.join(filters), '-map', '[v]', '-map', '[a]',
        '-c:v', 'libx264', '-preset', 'fast', '-crf', '18',
        '-pix_fmt', 'yuv420p', '-fps_mode', 'cfr',
        '-video_track_timescale', '30000',
        '-c:a', 'aac', '-b:a', '192k', '-ar', str(SAMPLE_RATE), '-ac', '2',
        '-movflags', '+faststart', '-stats_period', '10',
        '-progress', 'pipe:1', '-nostats', str(PENDING),
    ])
    print('Encoding exact concat: 10881 frames / 362.7 seconds', flush=True)
    # Keep ffmpeg's errors visible while emitting one progress line per update.
    process = sp.Popen(command, stdout=sp.PIPE, text=True, encoding='utf-8')
    assert process.stdout is not None
    for line in process.stdout:
        if line.startswith('out_time='):
            print('Encoded ' + line.strip().split('=', 1)[1], flush=True)
    return_code = process.wait()
    check(return_code == 0, f'ffmpeg concat failed with exit code {return_code}')


def validate_timeline(path: Path) -> dict:
    # Check decoded presentation times rather than trusting only nb_frames.
    data = json.loads(capture(
        FFPROBE, '-v', 'error', '-select_streams', 'v:0', '-show_frames',
        '-show_entries', 'frame=best_effort_timestamp_time', '-of', 'json', path,
    ))
    timestamps = [float(frame['best_effort_timestamp_time']) for frame in data['frames']]
    check(len(timestamps) == TOTAL_FRAMES,
          f'Decoded video frame count is {len(timestamps)}, expected {TOTAL_FRAMES}')
    maximum_error = max(abs(actual - index / FPS)
                        for index, actual in enumerate(timestamps))
    check(maximum_error < 0.000002,
          f'Video presentation times drift from exact 30 fps: {maximum_error}')
    check(all(right > left for left, right in zip(timestamps, timestamps[1:])),
          'Non-increasing decoded video timestamps')
    audio_frames = json.loads(capture(
        FFPROBE, '-v', 'error', '-select_streams', 'a:0', '-show_frames',
        '-show_entries', 'frame=nb_samples', '-of', 'json', path,
    ))['frames']
    decoded_samples = sum(int(frame['nb_samples']) for frame in audio_frames)
    # MP4 duration is exact; AAC decoding can expose at most one padded tail frame.
    padding_samples = decoded_samples - TOTAL_SAMPLES
    check(0 <= padding_samples < 1024,
          f'Unexpected AAC decoded sample count: {decoded_samples}')
    ff('-xerror', '-err_detect', 'explode', '-i', path,
       '-map', '0:v:0', '-map', '0:a:0', '-f', 'null', os.devnull)
    return {
        'decodedVideoFrames': len(timestamps),
        'firstVideoTimestamp': timestamps[0],
        'lastVideoTimestamp': timestamps[-1],
        'maximumFrameTimestampErrorSeconds': maximum_error,
        'exactAudioSamplesBeforeEncoding': TOTAL_SAMPLES,
        'decodedAudioSamples': decoded_samples,
        'aacTailPaddingSamples': padding_samples,
        'fullAudioVideoDecode': True,
    }


def seam_contact_sheet(path: Path) -> dict:
    join = PARTS[0][1]
    positions = [join - 31, join - 2, join - 1, join, join + 1, join + 30]
    selector = '+'.join(f'eq(n\\,{frame})' for frame in positions)
    width, height = 960, 540
    raw = ff('-xerror', '-i', path, '-an', '-vf',
             f'select={selector},scale={width}:{height}',
             '-frames:v', len(positions), '-fps_mode', 'passthrough',
             '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-')
    size = width * height * 3
    check(len(raw) == size * len(positions), 'Missing seam audit frames')
    sheet = Image.new('RGB', (width * 2, (height + 28) * 3), '#080b12')
    drawing = ImageDraw.Draw(sheet)
    frame_files = []
    for index, frame_number in enumerate(positions):
        frame = Image.frombytes('RGB', (width, height),
                                raw[index * size:(index + 1) * size])
        frame_file = OUT / f'segment7-merge-seam-frame-{frame_number:05d}.png'
        frame.save(frame_file)
        frame_files.append(str(frame_file))
        x, y = (index % 2) * width, (index // 2) * (height + 28)
        sheet.paste(frame, (x, y))
        part = 'through segment 6' if frame_number < join else 'segment 7'
        drawing.text((x + 8, y + height + 7),
                     f'frame {frame_number} | {frame_number / FPS:.6f}s | {part}',
                     fill='#f5f5f3')
    sheet_file = OUT / 'segment7-merge-seam.jpg'
    sheet.save(sheet_file, quality=95)
    return {'joinFrame': join, 'joinSeconds': join / FPS,
            'sampledFrames': positions, 'contactSheet': str(sheet_file),
            'frameFiles': frame_files}


def update_preview() -> bool:
    path = OUT / 'index.html'
    if not path.exists():
        return False
    html = path.read_text(encoding='utf-8')
    head, tail = html.split('const variants=', 1)
    data, rest = tail.split(';\nconst requested=', 1)
    variants = json.loads(data)
    if variants.get('tutorial', {}).get('src') != FINAL.name:
        variants.setdefault('throughAudio', dict(variants.get('tutorial', {})))
    variants['tutorial'] = {
        'src': FINAL.name, 'download': DESTINATION.name,
        'title': '从开头到六项功能', 'duration': '6 分 02.7 秒',
        'poster': 'poster-v2.jpg',
        'note': '六项功能从 04:19.2 开始，包含 Buddy One、微信助理、记忆与模型实录，以及定时任务和命令行的用途讲解。',
    }
    html = head + 'const variants=' + json.dumps(variants, ensure_ascii=False)
    html += ';\nconst requested=' + rest
    path.write_text(re.sub(r'v=\d+', 'v=14', html), encoding='utf-8')
    return True


def main() -> None:
    check(TOTAL_FRAMES == 10881 and DURATION == Fraction('362.7'),
          'Internal concat duration mismatch')
    for path, _ in PARTS:
        check(path.is_file(), f'Missing finalized input: {path}')
    inputs = [validate_tracks(path, count) for path, count in PARTS]
    for item, (path, count) in zip(inputs, PARTS):
        item['sha256'] = digest(path)
        item['exactAudioSamplesUsed'] = count * SAMPLES_PER_FRAME
    encode()
    output = validate_tracks(PENDING, TOTAL_FRAMES)
    timeline = validate_timeline(PENDING)
    seam = seam_contact_sheet(PENDING)
    # Install the checked result only after all technical checks pass.
    PENDING.replace(FINAL)
    DOWNLOADS.mkdir(parents=True, exist_ok=True)
    shutil.copy2(FINAL, DESTINATION)
    output_sha = digest(FINAL)
    check(digest(DESTINATION) == output_sha, 'Downloads copy SHA256 mismatch')
    output['file'] = str(FINAL)
    output['sha256'] = output_sha
    preview_updated = update_preview()
    report = {
        'inputs': inputs, 'output': output, 'expectedFrames': TOTAL_FRAMES,
        'expectedDurationSeconds': float(DURATION),
        'videoEncoding': {'codec': 'h264', 'preset': 'fast', 'crf': 18,
                          'pixelFormat': 'yuv420p', 'fps': FPS},
        'audioEncoding': {'codec': 'aac', 'bitrate': 192000,
                          'sampleRate': SAMPLE_RATE, 'channels': 2,
                          'gainChanges': False,
                          'processing': 'Preserve each mixed soundtrack; pad/trim to its exact frame-derived sample count and concatenate'},
        'timeline': timeline, 'seam': seam,
        'downloadsCopy': str(DESTINATION), 'downloadsSha256Matches': True,
        'previewUpdated': preview_updated, 'previewCacheVersion': 14,
        'seamVisualReview': 'Contact sheet generated; inspect before final handoff',
    }
    AUDIT.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding='utf-8')
    print('DELIVERED ' + str(DESTINATION), flush=True)
    print('Verified 10881 frames / 362.7s; review ' + seam['contactSheet'], flush=True)


if __name__ == '__main__':
    main()
