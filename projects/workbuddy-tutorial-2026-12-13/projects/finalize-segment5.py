from pathlib import Path
import json,subprocess,shutil,hashlib,runpy
from PIL import Image
from io import BytesIO
root=Path(__file__).resolve().parents[1]
out=root/'out'
new=out/'WorkBuddy-computer-control-1080p.mp4'
prev=out/'WorkBuddy-tutorial-through-browser-1080p.mp4'
full=out/'WorkBuddy-tutorial-through-computer-1080p.mp4'
def ff(*args):
    return subprocess.check_output(['ffmpeg','-v','error','-y',*map(str,args)])
def frame(src,t,width):
    return Image.open(BytesIO(ff('-ss',t,'-i',src,'-frames:v',1,'-vf',f'scale={width}:-2','-f','image2pipe','-vcodec','png','-')))
def probe(f):
    return json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(f)]))
def sha(f):
    return hashlib.sha256(f.read_bytes()).hexdigest()
a=probe(new); b=probe(prev)
assert int(a['streams'][0]['nb_frames'])==1732 and int(b['streams'][0]['nb_frames'])==3785
print('Reviewing scene frames',flush=True)
sheet=Image.new('RGB',(1440,1350))
for i,t in enumerate([3.8,7,11.6,16,21.7,25.8,30,34.5,37.6,41,44.6,48.6,52,54.1,56.5]):
    sheet.paste(frame(new,t,480),(480*(i%3),270*(i//3)))
sheet.save(out/'segment5-review.jpg',quality=94)
frame(new,3.9,1920).save(out/'poster-segment5.jpg',quality=95)
print('Joining video tracks',flush=True)
lst=out/'segment5-join.txt'
# Use a common track time base before concatenation; Remotion emits a 90 kHz clock.
aligned=out/'segment5-aligned.mp4'
ff('-i',new,'-map','0:v','-an','-c:v','copy','-video_track_timescale',15360,aligned)
lst.write_text("ffconcat version 1.0\nfile '"+prev.name+"'\nduration 126.166667\nfile '"+aligned.name+"'\n",encoding='utf8')
ff('-f','concat','-safe',0,'-i',lst,'-i',prev,'-i',new,'-filter_complex','[1:a]aresample=48000,apad,atrim=end_sample=6056000,asetpts=PTS-STARTPTS[a];[2:a]aresample=48000,apad,atrim=end_sample=2771200,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1[ab]','-map','0:v','-map','[ab]','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',full)
report={}
for f,count,filename in [(new,1732,'WorkBuddy-第五段-电脑操控-1080p.mp4'),(full,5517,'WorkBuddy-开头至电脑操控-1080p.mp4')]:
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
frame(full,129.8,960).save(out/'segment5-join.jpg',quality=93)
(root/'projects/segment5-delivery-audit.json').write_text(json.dumps(report,indent=2))
old=runpy.run_path(str(root/'projects/make-preview-segment4.py'))
variants=old['variants']
old_json=json.dumps(variants,ensure_ascii=False)
variants['throughBrowser']=variants['tutorial']
variants['segment5']=dict(src=new.name,download='WorkBuddy-第五段-电脑操控-1080p.mp4',title='电脑操控：读取并核对系统信息',duration='57.7 秒',poster='poster-segment5.jpg',note='本次 WorkBuddy 通过系统只读接口生成摘要，未启用鼠标操控。截图显示的是限免期内这次任务的消耗。')
variants['tutorial']=dict(src=full.name,download='WorkBuddy-开头至电脑操控-1080p.mp4',title='从开头到电脑操控',duration='3 分 03.9 秒',poster='poster-v2.jpg',note='开场、准备工作、浏览器操控、电脑操控。新一节从 02:06 开始。')
html=old['html'].replace(old_json,json.dumps(variants,ensure_ascii=False)).replace("||'segment4'","||'segment5'").replace('||variants.segment4','||variants.segment5')
html=html.replace('<nav>','<nav><a href="?view=segment5&v=8">电脑操控</a>').replace('本次：浏览器操控','浏览器操控').replace('v=7','v=8')
assert 'variants.segment5' in html and new.name in html and full.name in html
(out/'index.html').write_text(html,encoding='utf8')
print('Delivery verified',flush=True)
