import json
import shutil
import subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'out'
BIN=Path('C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links')
FFMPEG=str(BIN/'ffmpeg.exe')
FFPROBE=str(BIN/'ffprobe.exe')
SEGMENT=OUT/'WorkBuddy-browser-control-1080p.mp4'
PREVIOUS=OUT/'WorkBuddy-opening-and-preparation-1080p.mp4'
COMBINED=OUT/'WorkBuddy-tutorial-through-browser-1080p.mp4'
FRAMES=1786
PREVIOUS_FRAMES=1999

subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y','-i',str(PREVIOUS),'-i',str(SEGMENT),
 '-filter_complex','[0:v]trim=end_frame=1999,setpts=PTS-STARTPTS[v0];[0:a]apad,atrim=duration=66.633333333,asetpts=PTS-STARTPTS[a0];[1:v]trim=end_frame=1786,setpts=PTS-STARTPTS[v1];[1:a]apad,atrim=duration=59.533333333,asetpts=PTS-STARTPTS[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]',
 '-map','[v]','-map','[a]','-c:v','libx264','-crf','18','-preset','fast','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',str(COMBINED)],check=True)
print('Combined tutorial rendered',flush=True)
report={}
for path,expected in [(SEGMENT,FRAMES),(COMBINED,FRAMES+PREVIOUS_FRAMES)]:
    probe=json.loads(subprocess.check_output([FFPROBE,'-v','error','-show_format','-show_streams','-of','json',str(path)]))
    video=next(s for s in probe['streams'] if s['codec_type']=='video')
    sound=next(s for s in probe['streams'] if s['codec_type']=='audio')
    assert (video['width'],video['height'],video['r_frame_rate'],int(video['nb_frames']))==(1920,1080,'30/1',expected)
    assert sound['codec_name']=='aac'
    subprocess.run([FFMPEG,'-v','error','-i',str(path),'-f','null','NUL'],check=True)
    volume=subprocess.run([FFMPEG,'-hide_banner','-i',str(path),'-vn','-af','volumedetect','-f','null','NUL'],capture_output=True,text=True,check=True)
    levels=[s.strip() for s in volume.stderr.splitlines() if 'mean_volume:' in s or 'max_volume:' in s]
    report[path.name]={'probe':probe,'decode':'complete without errors','volume':levels}
    print(path.name,video['duration'],levels,flush=True)
for time,name in [(2.5,'poster-segment4.jpg'),(8,'segment4-final-fields.jpg'),(24,'segment4-final-browser.jpg'),(35,'segment4-final-links.jpg'),(43,'segment4-final-checks.jpg'),(57,'segment4-final-closing.jpg')]:
    subprocess.run([FFMPEG,'-v','error','-y','-ss',str(time),'-i',str(SEGMENT),'-frames:v','1',str(OUT/name)],check=True)
downloads=Path('C:/Users/Administrator/Downloads')
for path,name in [(SEGMENT,'WorkBuddy-第四段-浏览器操控-1080p.mp4'),(COMBINED,'WorkBuddy-开头至浏览器操控-1080p.mp4')]:
    shutil.copy2(path,downloads/name)
    report[path.name]['downloads']=str(downloads/name)
(ROOT/'projects/segment4-delivery-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('Both videos decoded and copied to Downloads',flush=True)
