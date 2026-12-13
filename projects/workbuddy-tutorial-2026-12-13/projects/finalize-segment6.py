from pathlib import Path
import json,subprocess,shutil,hashlib,runpy
from PIL import Image
from io import BytesIO
root=Path(__file__).resolve().parents[1]
out=root/'out'
new=out/'WorkBuddy-audio-documents-1080p.mp4'
prev=out/'WorkBuddy-tutorial-through-computer-1080p.mp4'
full=out/'WorkBuddy-tutorial-through-audio-1080p.mp4'
def ff(*args):
    return subprocess.check_output(['ffmpeg','-v','error','-y',*map(str,args)])
def frame(src,t,width):
    return Image.open(BytesIO(ff('-ss',t,'-i',src,'-frames:v',1,'-vf',f'scale={width}:-2','-f','image2pipe','-vcodec','png','-')))
def probe(f):
    return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(f)]))
def sha(f):
    return hashlib.sha256(f.read_bytes()).hexdigest()
a=probe(new); b=probe(prev)
assert int(a['streams'][0]['nb_frames'])==2260 and int(b['streams'][0]['nb_frames'])==5517
print('Reviewing scene frames',flush=True)
sheet=Image.new('RGB',(1440,1890))
for i,t in enumerate([1.9,5.383,7.95,10.283,14.983,20.933,25.017,29.65,33.55,35.35,37.533,39.65,44.033,49.467,53.333,56.617,59.683,63.417,66.917,69.817,73.333]):
    sheet.paste(frame(new,t,480),(480*(i%3),270*(i//3)))
sheet.save(out/'segment6-review.jpg',quality=94)
frame(new,2.3,1920).save(out/'poster-segment6.jpg',quality=95)
print('Joining video tracks',flush=True)
lst=out/'segment6-join.txt'
# Use a common track time base before concatenation; Remotion emits a 90 kHz clock.
aligned=out/'segment6-aligned.mp4'
ff('-i',new,'-map','0:v','-an','-c:v','copy','-video_track_timescale',15360,aligned)
lst.write_text("ffconcat version 1.0\nfile '"+prev.name+"'\nduration 183.900000\nfile '"+aligned.name+"'\n",encoding='utf8')
ff('-f','concat','-safe',0,'-i',lst,'-i',prev,'-i',new,'-filter_complex','[1:a]aresample=48000,apad,atrim=end_sample=8827200,asetpts=PTS-STARTPTS[a];[2:a]aresample=48000,apad,atrim=end_sample=3616000,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1[ab]','-map','0:v','-map','[ab]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',full)
report={}
for f,count,filename in [(new,2260,'WorkBuddy-第六段-录音转文档-1080p.mp4'),(full,7777,'WorkBuddy-开头至录音转文档-1080p.mp4')]:
    meta=probe(f)
    v,a=meta['streams'][:2]
    print(f.name,v['nb_frames'],v['avg_frame_rate'],v['duration'],a['duration'],flush=True)
    assert v['avg_frame_rate']=='30/1' and int(v['nb_frames'])==count and (v['width'],v['height'],v['codec_name'],a['codec_name'])==(1920,1080,'h264','aac')
    assert abs(float(v['duration'])-count/30)<.04 and abs(float(v['duration'])-float(a['duration']))<.06
    ff('-xerror','-i',f,'-f','null','NUL')
    dest=Path('C:/Users/Administrator/Downloads')/filename
    shutil.copy2(f,dest)
    assert sha(f)==sha(dest)
    report[f.name]=dict(frames=count,duration=v['duration'],audioDuration=a['duration'],sha256=sha(f),fullDecode=True)
frame(full,218.7,960).save(out/'segment6-join.jpg',quality=93)
(root/'projects/segment6-delivery-audit.json').write_text(json.dumps(report,indent=2))
html=(out/'index.html').read_text(encoding='utf8')
head,tail=html.split('const variants=',1)
data,rest=tail.split(';\nconst requested=',1)
variants=json.loads(data)
if 'segment6' not in variants:
 variants['throughComputer']=variants['tutorial']
 head=head.replace('<nav>','<nav><a href="?view=segment6&v=9">录音转文档</a>')
variants['segment6']=dict(src=new.name,download='WorkBuddy-第六段-录音转文档-1080p.mp4',title='录音转文档：回听原声，核对摘要和待办',duration='1 分 15.3 秒',poster='poster-segment6.jpg',note='00:33 回听名字和模型名，00:55 核对评论区承诺。原片字幕为「大鱼」，自动转写为「大勇」，片中保留两处原文供核对。')
variants['tutorial']=dict(src=full.name,download='WorkBuddy-开头至录音转文档-1080p.mp4',title='从开头到录音转文档',duration='4 分 19.2 秒',poster='poster-v2.jpg',note='新一节从 03:03.9 开始。包含浏览器操控、电脑操控与录音整理。')
html=(head+'const variants='+json.dumps(variants,ensure_ascii=False)+';\nconst requested='+rest).replace("||'segment5'","||'segment6'").replace('||variants.segment5','||variants.segment6').replace('v=8','v=9')
(out/'index.html').write_text(html,encoding='utf8')
print('Delivery verified',flush=True)
