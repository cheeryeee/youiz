"""Replace verified overview intervals and copy the normalized audio unchanged."""
import argparse
import hashlib
import json
import os
import subprocess
from pathlib import Path

parser = argparse.ArgumentParser()
parser.add_argument('--input', required=True)
parser.add_argument('--output', required=True)
parser.add_argument('--reuse-picture', action='store_true', help='Remux the already encoded, verified picture after a failed audio packet check.')
args = parser.parse_args()
project = Path(__file__).resolve().parents[1]
source = (project / args.input).resolve()
target = (project / args.output).resolve()
assert source != target, 'Preserve the normalized master.'
patches = json.loads((project / 'out/overview-patches/manifest.json').read_text())

def run(command):
    return subprocess.run(command, check=True, capture_output=True, text=True, encoding='utf-8')

def packet_hash(file, stream):
    return run(['ffmpeg', '-v', 'error', '-i', str(file), '-map', stream, '-c', 'copy', '-f', 'hash', '-hash', 'sha256', '-']).stdout.strip()

picture_stage = target.with_name(target.stem + '-picture-stage.mp4')
mux_stage = target.with_name(target.stem + '-mux-stage.mp4')
command = ['ffmpeg', '-hide_banner', '-y', '-i', str(source)]
filters = []
previous = '0:v'
for index, patch in enumerate(patches, 1):
    file = project / patch['file']
    probe = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_streams', '-of', 'json', str(file)]).stdout)['streams'][0]
    assert (probe['width'], probe['height'], probe['r_frame_rate'], int(probe['nb_frames'])) == (1920, 1080, '30/1', patch['frames'])
    command += ['-i', str(file)]
    filters.append(f"[{index}:v]setpts=PTS-STARTPTS+{patch['startFrame']}/(30*TB)[patch{index}]")
    filters.append(f"[{previous}][patch{index}]overlay=eof_action=repeat:repeatlast=1:enable='between(t,({patch['startFrame']}-0.25)/30,({patch['endFrame']}+0.25)/30)'[v{index}]")
    previous = f'v{index}'
command += ['-filter_complex_threads', '1', '-filter_complex', ';'.join(filters), '-map', f'[{previous}]', '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '16', '-pix_fmt', 'yuv420p', '-frames:v', '6869', str(picture_stage)]
if not args.reuse_picture:
    result = run(command)
    (project / 'out/overview-patches/assembly-log.txt').write_text(result.stderr, encoding='utf-8')
picture = target if args.reuse_picture else picture_stage
picture_probe = json.loads(run(['ffprobe', '-v', 'error', '-select_streams', 'v:0', '-show_streams', '-of', 'json', str(picture)]).stdout)['streams'][0]
assert (picture_probe['width'], picture_probe['height'], picture_probe['r_frame_rate'], int(picture_probe['nb_frames'])) == (1920, 1080, '30/1', 6869)
# Mux separately: a video frame limit can stop audio copying before its final AAC packets.
run(['ffmpeg', '-hide_banner', '-y', '-i', str(picture), '-i', str(source), '-map', '0:v:0', '-map', '1:a:0', '-c', 'copy', '-movflags', '+faststart', str(mux_stage)])
before = packet_hash(source, '0:a:0')
after = packet_hash(mux_stage, '0:a:0')
assert before == after, 'The normalized audio must remain byte-identical.'
os.replace(mux_stage, target)
report = {'video': target.name, 'sha256': hashlib.sha256(target.read_bytes()).hexdigest(), 'bytes': target.stat().st_size, 'changedOverviewRanges': patches, 'audioPacketsUnchanged': True, 'audioPacketSha256': after.split('=')[-1], 'videoEncoding': 'H.264 CRF 16, yuv420p, 1920x1080 at 30fps', 'sourceAudio': source.name}
(project / 'out/overview-patches/assembly-verification.json').write_text(json.dumps(report, indent=2) + '\n', encoding='utf-8')
print(json.dumps(report, indent=2))
