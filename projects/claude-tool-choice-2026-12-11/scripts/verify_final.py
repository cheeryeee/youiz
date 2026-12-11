import argparse
import hashlib
import json
import subprocess
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw, ImageStat

parser = argparse.ArgumentParser()
parser.add_argument('video')
args = parser.parse_args()
project = Path(__file__).resolve().parents[1]
video = Path(args.video).resolve()
out = project / 'out'
qa = out / 'final-qa'
qa.mkdir(exist_ok=True)

def run(command):
    return subprocess.run(command, check=True, capture_output=True, text=True, encoding='utf-8')

probe = json.loads(run(['ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(video)]).stdout)
v = next(s for s in probe['streams'] if s['codec_type'] == 'video')
a = next(s for s in probe['streams'] if s['codec_type'] == 'audio')
assert (v['width'], v['height'], v['r_frame_rate'], v['codec_name']) == (1920, 1080, '30/1', 'h264')
assert int(v['nb_frames']) == 6869
assert a['codec_name'] == 'aac'
assert abs(float(v['duration']) - 6869/30) < 0.001
assert abs(float(a['duration']) - float(v['duration'])) < 0.025
assert float(a['start_time']) == float(v['start_time']) == 0

scenes = json.loads((project / 'src/scenes.json').read_text(encoding='utf-8'))
samples = []
for scene in scenes:
    start = round(scene['start']*30)
    end = round(scene['end']*30)
    for moment, frame in [('start', start+1), ('middle', (start+end)//2), ('end', end-1)]:
        samples.append({'scene': scene['id'], 'moment': moment, 'frame': frame, 'seconds': frame/30})
frames = sorted({s['frame'] for s in samples})
assert len(frames) == 48
vf = "select='" + '+'.join(f'eq(n,{f})' for f in frames) + "',scale=640:360"
# Decode the entire video stream, so errors after the last selected frame also fail.
run(['ffmpeg', '-hide_banner', '-v', 'error', '-xerror', '-y', '-i', str(video), '-map', '0:v:0', '-an',
     '-vf', vf, '-fps_mode', 'vfr', '-q:v', '2', str(qa / 'frame-%02d.jpg')])
assert len(list(qa.glob('frame-*.jpg'))) == 48
for index, sample in enumerate(samples):
    sample['image'] = f'frame-{index+1:02d}.jpg'

# Check the last overview frame against the rendered patch, including both title positions.
# This catches a one-frame overlay boundary error that would otherwise flash the old title.
overview_checks = []
manifest = out / 'overview-patches/manifest.json'
if manifest.exists():
    for patch in json.loads(manifest.read_text()):
        reference = qa / f"patch-reference-{patch['endFrame']}.jpg"
        run(['ffmpeg', '-v', 'error', '-y', '-i', str(project / patch['file']), '-vf',
             f"select=eq(n\\,{patch['frames']-1}),scale=640:360", '-frames:v', '1', '-q:v', '2', str(reference)])
        sample = next(s for s in samples if s['frame'] == patch['endFrame'])
        actual = Image.open(qa / sample['image']).convert('RGB')
        expected = Image.open(reference).convert('RGB')
        difference = ImageChops.difference(actual, expected).crop((0, 220, 640, 315))
        error = sum(ImageStat.Stat(difference).mean) / 3
        assert error < 3, f"Overview ending mismatch at {patch['endFrame']}: {error}"
        overview_checks.append({'frame': patch['endFrame'], 'titleBandMeanAbsoluteError': round(error, 4), 'passed': True})

sheets = []
for group in range(4):
    sheet = Image.new('RGB', (1920, 1536), '#13151a')
    draw = ImageDraw.Draw(sheet)
    for local in range(12):
        index = group*12+local
        sample = samples[index]
        x = (local%3)*640
        y = (local//3)*384
        sheet.paste(Image.open(qa / sample['image']), (x, y))
        draw.text((x+10,y+363), f"Scene {sample['scene']:02d} / {sample['moment']} / {sample['seconds']:.3f}s", fill='white')
    name = f'contact-{group+1}.jpg'
    sheet.save(qa / name, quality=93)
    sheets.append(name)

report = {
    'video': video.name,
    'sha256': hashlib.sha256(video.read_bytes()).hexdigest(),
    'bytes': video.stat().st_size,
    'width': v['width'], 'height': v['height'], 'fps': v['r_frame_rate'],
    'frames': int(v['nb_frames']), 'videoDurationSeconds': float(v['duration']),
    'containerDurationSeconds': float(probe['format']['duration']),
    'videoCodec': v['codec_name'], 'audioCodec': a['codec_name'],
    'audioDurationSeconds': float(a['duration']), 'audioStartSeconds': float(a['start_time']),
    'fullVideoDecode': 'passed', 'visualSamples': samples, 'contactSheets': sheets,
    'overviewEndingChecks': overview_checks,
}
(out / 'final-video-verification.json').write_text(json.dumps(report, indent=2)+'\n', encoding='utf-8')
print(json.dumps({k:v for k,v in report.items() if k not in ('visualSamples',)}, indent=2))
