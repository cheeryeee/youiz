import json
import subprocess
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public' / 'segment3'
PUBLIC.mkdir(parents=True, exist_ok=True)
DOWNLOADS = Path('C:/Users/Administrator/Downloads')
BIN = Path('C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links')
FFMPEG = str(BIN / 'ffmpeg.exe')
VIDEO1 = DOWNLOADS / 'Generic PnP Monitor (Display) 2026-12-12 03.02 PM.mp4'
VIDEO2 = DOWNLOADS / 'Generic PnP Monitor (Area) 2026-12-12 03.14 PM.mp4'
AUDIO = DOWNLOADS / '2音频.MP3'

def run(args):
    subprocess.run([FFMPEG, '-hide_banner', '-loglevel', 'error', '-y'] + args, check=True)

def still(name, source, time, box):
    raw = PUBLIC / (name + '-source.png')
    run(['-ss', str(time), '-i', str(source), '-frames:v', '1', str(raw)])
    im = Image.open(raw)
    x, y, w, h = box
    assert x >= 0 and y >= 0 and x + w <= im.width and y + h <= im.height
    im.crop((x, y, x+w, y+h)).save(PUBLIC / (name + '.png'))
    raw.unlink()

def clip(name, source, start, end, frames, crop):
    x, y, w, h = crop
    seconds = frames / 30
    factor = seconds / (end-start)
    vf = 'crop={}:{}:{}:{},setpts={}*(PTS-STARTPTS),fps=30,scale=1920:1080:flags=lanczos,tpad=stop_mode=clone:stop_duration=1,trim=end_frame={},setsar=1'.format(w,h,x,y,factor,frames)
    run(['-ss', str(start), '-t', str(end-start), '-i', str(source), '-an', '-vf', vf,
         '-frames:v', str(frames), '-c:v', 'libx264', '-preset', 'fast', '-crf', '17',
         '-pix_fmt', 'yuv420p', '-movflags', '+faststart', str(PUBLIC / (name+'.mp4'))])

still('instruction', VIDEO1, 23.8, (1290,130,1280,720))
still('result', VIDEO1, 26.0, (1350,80,2448,1377))
still('browser-installed', VIDEO1, 9.5, (850,390,2080,1170))
still('elapsed', VIDEO1, 23.8, (1320,500,1280,360))
still('usage', VIDEO2, 8.2, (330,300,2040,720))
clip('browser-settings', VIDEO1, 7.7, 10.3, 84, (850,390,2080,1170))
clip('browser-enable', VIDEO1, 11.65, 12.75, 54, (850,390,2080,1170))
clip('models', VIDEO2, 2.4, 5.7, 99, (480,500,2688,1512))
run(['-i', str(AUDIO), '-af', 'atrim=start=8.2:end=45.7665,asetpts=PTS-STARTPTS',
     '-ar', '48000', '-ac', '2', '-c:a', 'pcm_s16le', str(ROOT/'public/segment3-narration.wav')])

captions = [
 (8.24,9.36,'给它任务的时候'),(9.62,10.82,'先说清楚四件事'),
 (10.94,11.84,'资料在哪'),(11.94,12.50,'要做什么'),
 (12.66,13.26,'最后交什么'),(13.46,14.76,'哪些地方需要你确认'),
 (14.86,16.40,'比如接下来查资料'),(16.50,18.18,'我会把网站 数量'),
 (18.50,20.86,'表格字段和文件格式都写清楚'),
 (21.12,21.90,'做完以后'),(21.92,24.08,'就能直接拿着要求检查结果'),
 (24.18,26.80,'然后到设置里找到浏览器操控'),
 (26.96,28.22,'安装对应的扩展'),(28.34,29.72,'再打开控制开关'),
 (30.14,31.86,'浏览器里显示已连接'),(31.94,32.74,'就准备好了'),
 (32.96,35.90,'电脑操控也按当前系统的提示'),(35.94,37.40,'完成安装和授权'),
 (37.50,39.60,'模型先选当前可用'),(39.68,40.72,'成本合适的'),
 (40.80,42.72,'每段跑完先记一下'),(42.72,44.42,'实际用时和消耗'),
 (44.48,45.60,'后面就能对比'),
]
data = [{'start':round(a-8.2,3),'end':round(b-8.2,3),'text':t} for a,b,t in captions]
(ROOT/'src/segment3-captions.json').write_text(json.dumps(data,ensure_ascii=False,indent=2),encoding='utf-8')
manifest = {
 'audio':{'source':'2音频.MP3','start':8.2,'end':45.7665,'speed':1,'frames':1127,'tailFrames':12},
 'frames':1139,
 'sources':{'video1':str(VIDEO1),'video2':str(VIDEO2)},
 'scenes':[
  {'id':'requirements','from':0,'frames':200,'component':'UI-ChromeCard','triggers':[82,112,134,158]},
  {'id':'instruction','from':200,'frames':188,'component':'UI-MediaFrame','sourceTime':23.8},
  {'id':'result','from':388,'frames':91,'component':'UI-MediaFrame','sourceTime':26.0},
  {'id':'browser','from':479,'frames':179,'component':'UI-MediaFrame','changes':[563,604]},
  {'id':'connection','from':658,'frames':85,'component':'UI-StitchPlate','type':'instruction, not simulated UI'},
  {'id':'computer','from':743,'frames':136,'component':'UI-ChromeCard','type':'instruction, not simulated UI'},
  {'id':'models','from':879,'frames':99,'component':'UI-MediaFrame','sourceRange':[2.4,5.7]},
  {'id':'elapsed','from':978,'frames':95,'component':'UI-MediaFrame','sourceTime':23.8,'visibleDuration':'5m14s'},
  {'id':'usage','from':1073,'frames':66,'component':'UI-MediaFrame','sourceTime':8.2,'notFullBill':True},
 ],
 'gaps':['No extension connected-status footage','No computer-control installation/authorization footage'],
 'facts':['Real output is XLSX, not CSV','Video2 shows model list, not a completed model switch',
          'Usage still is a genuine frame from video2; original chat attachment not available as a local file',
          '5m14s is elapsed task duration; the clock in the supplied screenshot is not duration'],
}
(ROOT/'projects/segment3-shot-map.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
print('Segment3 media, narration and captions ready',flush=True)
