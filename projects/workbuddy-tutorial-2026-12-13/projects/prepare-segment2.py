"""Make deterministic cuts from genuine footage; never alter the UI or source files."""
import json
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FFMPEG = r'C:\Users\Administrator\AppData\Local\Microsoft\WinGet\Links\ffmpeg.exe'
SOURCE = r'C:\Users\Administrator\Downloads\演示1.mp4'
OUT = ROOT / 'public' / 'segment2'
OUT.mkdir(parents=True, exist_ok=True)

# Each range maps to a fixed 30fps duration. Waiting is removed; narration is not sped up.
# Folder/menu shots use genuine operation-region crops, with the source's own zoom retained.
SHOTS = [
    dict(id='create', start=1.15, end=3.22, frames=48, crop=[1920,1080,1680,500]),
    dict(id='name', start=4.40, end=5.65, frames=42, crop=[1312,738,1040,490]),
    dict(id='media', start=9.45, end=10.65, frames=42, crop=[2944,1656,500,0]),
    dict(id='menu', start=15.60, end=17.45, frames=30, crop=[1856,1044,1720,400]),
    dict(id='picker', start=21.32, end=21.82, frames=54, crop=[2848,1602,940,0]),
]
for shot in SHOTS:
    duration = shot['frames'] / 30
    filters = []
    if shot['crop']:
        filters.append('crop=' + ':'.join(map(str, shot['crop'])))
    filters += [f"setpts=(PTS-STARTPTS)*{duration/(shot['end']-shot['start']):.12f}",
                'scale=1920:1080', 'setsar=1', 'fps=30', 'tpad=stop_mode=clone:stop_duration=1']
    output = OUT / (shot['id'] + '.mp4')
    cmd = [FFMPEG,'-hide_banner','-loglevel','error','-y','-ss',str(shot['start']),
           '-to',str(shot['end']),'-i',SOURCE,'-an','-vf',','.join(filters),
           '-frames:v',str(shot['frames']),'-c:v','libx264','-preset','fast','-crf','16',
           '-pix_fmt','yuv420p','-movflags','+faststart',str(output)]
    subprocess.run(cmd,check=True)
    print(f"Prepared {shot['id']}: {shot['frames']} frames",flush=True)

(ROOT/'projects'/'segment2-shot-map.json').write_text(json.dumps(SHOTS,ensure_ascii=False,indent=2),encoding='utf-8')

for name, time, crop in [('media-held',10.65,[2944,1656,500,0]),('picker-held',21.55,[2848,1602,940,0])]:
    filters='crop=' + ':'.join(map(str,crop)) + ',scale=1920:1080,setsar=1'
    subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y','-ss',str(time),'-i',SOURCE,
                    '-frames:v','1','-vf',filters,str(OUT/(name+'.png'))],check=True)
