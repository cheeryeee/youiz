import json
import shutil
import subprocess
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'out'
BIN=Path('C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links')
FFMPEG=str(BIN/'ffmpeg.exe')
FFPROBE=str(BIN/'ffprobe.exe')
opening=OUT/'WorkBuddy-opening-library-v2-1080p.mp4'
segment2=OUT/'WorkBuddy-segment2-1080p.mp4'
segment3=OUT/'WorkBuddy-segment3-1080p.mp4'
preparation=OUT/'WorkBuddy-preparation-complete-1080p.mp4'
combined=OUT/'WorkBuddy-opening-and-preparation-1080p.mp4'

def concat(items,destination):
    inputs=[];filters=[];join=''
    for i,(path,frames) in enumerate(items):
        inputs+=['-i',str(path)]
        duration=frames/30
        filters+=['[{}:v:0]trim=end_frame={},setpts=PTS-STARTPTS[v{}]'.format(i,frames,i),
                  '[{}:a:0]apad,atrim=duration={:.9f},asetpts=PTS-STARTPTS[a{}]'.format(i,duration,i)]
        join+='[v{}][a{}]'.format(i,i)
    filters+=[join+'concat=n={}:v=1:a=1[v][a]'.format(len(items))]
    subprocess.run([FFMPEG,'-hide_banner','-loglevel','error','-y']+inputs+
        ['-filter_complex',';'.join(filters),'-map','[v]','-map','[a]','-c:v','libx264','-preset','fast',
         '-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',str(destination)],check=True)
    print('Combined '+destination.name,flush=True)

concat([(segment2,246),(segment3,1139)],preparation)
concat([(opening,614),(segment2,246),(segment3,1139)],combined)
report={}
for media,expected in [(segment3,1139),(preparation,1385),(combined,1999)]:
    probe=json.loads(subprocess.check_output([FFPROBE,'-v','error','-show_format','-show_streams','-of','json',str(media)]))
    video=next(x for x in probe['streams'] if x['codec_type']=='video')
    sound=next(x for x in probe['streams'] if x['codec_type']=='audio')
    assert video['width']==1920 and video['height']==1080 and video['r_frame_rate']=='30/1'
    assert int(video['nb_frames'])==expected and sound['codec_name']=='aac'
    subprocess.run([FFMPEG,'-v','error','-i',str(media),'-f','null','NUL'],check=True)
    volume=subprocess.run([FFMPEG,'-hide_banner','-i',str(media),'-vn','-af','volumedetect','-f','null','NUL'],capture_output=True,text=True,check=True)
    levels=[x.strip() for x in volume.stderr.splitlines() if 'mean_volume:' in x or 'max_volume:' in x]
    report[media.name]={'probe':probe,'decode':'complete without errors','volume':levels}
    print(media.name,video['duration'],levels,flush=True)
for time,name in [(3.8,'poster-segment3.jpg'),(9.5,'segment3-final-instruction.jpg'),(18.8,'segment3-final-browser.jpg'),(30.8,'segment3-final-models.jpg'),(34.8,'segment3-final-elapsed.jpg'),(37,'segment3-final-usage.jpg')]:
    subprocess.run([FFMPEG,'-v','error','-y','-ss',str(time),'-i',str(segment3),'-frames:v','1',str(OUT/name)],check=True)
downloads=Path('C:/Users/Administrator/Downloads')
for src,name in [(segment3,'WorkBuddy-第三段-任务设置与模型-1080p.mp4'),(preparation,'WorkBuddy-准备工作完整版-1080p.mp4'),(combined,'WorkBuddy-开头加准备工作-1080p.mp4')]:
    shutil.copy2(src,downloads/name)
    report[src.name]['downloads']=str(downloads/name)
(ROOT/'projects/segment3-delivery-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
print('All media decoded and copied to Downloads',flush=True)
