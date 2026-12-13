import json
import shutil
import subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'out'
BIN=Path(r'C:\Users\Administrator\AppData\Local\Microsoft\WinGet\Links')
FFMPEG=str(BIN/'ffmpeg.exe')
FFPROBE=str(BIN/'ffprobe.exe')
opening=OUT/'WorkBuddy-opening-library-v2-1080p.mp4'
segment=OUT/'WorkBuddy-segment2-1080p.mp4'
combined=OUT/'WorkBuddy-opening-and-segment2-1080p.mp4'
filters='[0:v:0]trim=end_frame=614,setpts=PTS-STARTPTS[v0];[0:a:0]apad,atrim=duration=20.466666667,asetpts=PTS-STARTPTS[a0];[1:v:0]trim=end_frame=276,setpts=PTS-STARTPTS[v1];[1:a:0]apad,atrim=duration=9.2,asetpts=PTS-STARTPTS[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]'
subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y','-i',str(opening),'-i',str(segment),
                '-filter_complex',filters,'-map','[v]','-map','[a]','-c:v','libx264','-preset','fast',
                '-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',str(combined)],check=True)
report={}
for media in [segment,combined]:
    probe=json.loads(subprocess.check_output([FFPROBE,'-v','error','-show_format','-show_streams','-of','json',str(media)]))
    subprocess.run([FFMPEG,'-v','error','-i',str(media),'-f','null','NUL'],check=True)
    volume=subprocess.run([FFMPEG,'-hide_banner','-i',str(media),'-vn','-af','volumedetect','-f','null','NUL'],capture_output=True,text=True,check=True)
    report[media.name]={'probe':probe,'decode':'complete without errors','volume':[x.strip() for x in volume.stderr.splitlines() if 'mean_volume:' in x or 'max_volume:' in x]}
    print(media.name,probe['format']['duration'],report[media.name]['volume'],flush=True)
for time,label in [(1,'poster-segment2.jpg'),(4.7,'segment2-final-media.jpg'),(8.9,'segment2-final-directory.jpg')]:
    subprocess.run([FFMPEG,'-v','error','-y','-ss',str(time),'-i',str(segment),'-frames:v','1',str(OUT/label)],check=True)
downloads=Path(r'C:\Users\Administrator\Downloads')
for src,name in [(segment,'WorkBuddy-第二段-建文件夹-1080p.mp4'),(combined,'WorkBuddy-开头加第二段-1080p.mp4')]:
    shutil.copy2(src,downloads/name)
(ROOT/'projects'/'segment2-delivery-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('Combined preview, decode checks and Downloads copies complete',flush=True)
