from pathlib import Path
from io import BytesIO
import json,subprocess as sp,runpy,hashlib,shutil
import numpy as np
from PIL import Image
o=Path('out')
draft=o/'WorkBuddy-seven-recording-render.mp4'
new=o/'WorkBuddy-seven-recording-integrated-1080p.mp4'
def ff(*args):
 return sp.check_output(['ffmpeg','-v','error','-y',*map(str,args)])
def probe(f):
 return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(f)]))
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
a=runpy.run_path('projects/audit7.py')
voice,effects=a['voice'],a['effects']
boost=10**((a['report']['minimum_margin_db']-17)/20)
mixed=(voice+effects*boost)*.85
calibrated=a['report'].copy()
calibrated['source_minimum_margin_db']=calibrated['minimum_margin_db']
calibrated['sfx_boost_db']=20*np.log10(boost)
calibrated['master_gain_db']=20*np.log10(.85)
calibrated['checks']=[{**c,'voice_dbfs':c['voice_dbfs']+20*np.log10(.85),'summed_sfx_dbfs':c['summed_sfx_dbfs']+20*np.log10(boost*.85),'margin_db':c['margin_db']-20*np.log10(boost)} for c in calibrated['checks']]
calibrated['minimum_margin_db']=min(c['margin_db'] for c in calibrated['checks'])
calibrated['all_pass_12db']=all(c['margin_db']>=12 for c in calibrated['checks'])
calibrated['events']=[{**e,'gain':e['gain']*boost*.85} for e in calibrated['events']]
calibrated['mixed_peak_dbfs']=20*np.log10(max(abs(mixed).max(),1e-12))
assert calibrated['all_pass_12db'] and calibrated['mixed_peak_dbfs']<=-1
Path('projects/segment7-sfx-calibrated-audit.json').write_text(json.dumps(calibrated,ensure_ascii=False,indent=2),encoding='utf8')
sp.run(['ffmpeg','-v','error','-y','-i',str(draft),'-f','f32le','-ac','2','-ar','48000','-i','-','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',str(new)],input=mixed.astype('<f4').tobytes(),check=True)
m=probe(new);v,audio=m['streams'][:2]
assert v['avg_frame_rate']=='30/1' and int(v['nb_frames'])==3104
assert (v['width'],v['height'])==(1920,1080)
assert (v['codec_name'],audio['codec_name'])==('h264','aac')
assert abs(float(v['duration'])-3104/30)<.04
assert abs(float(audio['duration'])-3104/30)<.04
pcm=np.frombuffer(ff('-i',new,'-vn','-ar',48000,'-ac',2,'-f','f32le','-'),dtype='<f4')
peak=20*np.log10(max(abs(pcm)))
assert peak<=-1,peak
print('Final peak dBFS',peak,flush=True)
# Scene start, midpoint and end checks; source time ranges remain reviewable.
source=Path('src/Segment7.tsx').read_text(encoding='utf8')
import re
times=[round(float(t)*30) for t in re.findall(r"^\[([\d.]+),",source,re.M)]+[3104]
frames=[n for x,y in zip(times,times[1:]) for n in [x+8,(x+y)//2,y-4]]
raw=ff('-xerror','-i',new,'-an','-vf','select='+ '+'.join('eq(n\\,'+str(t)+')' for t in frames)+',scale=320:180','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-')
assert len(raw)==len(frames)*320*180*3
sheet=Image.new('RGB',(1920,((len(frames)+5)//6)*180))
preview=Image.new('RGB',(1440,((len(times)-2)//3+1)*270))
for i in range(len(frames)):
 im=Image.frombytes('RGB',(320,180),raw[i*172800:(i+1)*172800])
 sheet.paste(im,(i%6*320,i//6*180))
 if i%3==1:
  j=i//3;preview.paste(im.resize((480,270)),(j%3*480,j//3*270))
sheet.save(o/'recording7-final-audit.jpg',quality=94)
preview.save(o/'recording7-overview.jpg',quality=95)
Image.open(BytesIO(ff('-ss',8.9,'-i',new,'-frames:v',1,'-f','image2pipe','-vcodec','png','-'))).save(o/'poster7-recording.jpg',quality=95)
ff('-xerror','-i',new,'-f','null','NUL')
D=Path('C:/Users/Administrator/Downloads')
deliver=[D/'WorkBuddy-第七段-六项功能-录屏整合版.mp4',D/'WorkBuddy-第七段-六项功能-仓库版.mp4',D/'WorkBuddy-第七段-六项功能-1080p.mp4']
for dest in deliver:
 shutil.copyfile(new,dest);assert sha(new)==sha(dest)
shutil.copyfile(o/'recording7-overview.jpg',D/'WorkBuddy-第七段-录屏整合版总览.jpg')
# Keep the established local preview current.
p=o/'index.html'
head,tail=p.read_text(encoding='utf8').split('const variants=',1)
data,rest=tail.split(';\nconst requested=',1)
variants=json.loads(data)
variants['segment7'].update(src=new.name,download=deliver[0].name,poster='poster7-recording.jpg',note='按口播剪入你提供的录屏：检索入口、Buddy One 账号关联、授权规则、微信助理、记忆和模型设置。模型倍率使用上一段的真实主对话模型下拉实录。短镜头末尾停留便于查看。')
p.write_text(re.sub(r'v=\d+','v=13',head+'const variants='+json.dumps(variants,ensure_ascii=False)+';\nconst requested='+rest),encoding='utf8')
mapping=json.loads(Path('projects/segment7-recording-map.json').read_text(encoding='utf8'))
report=dict(file=new.name,frames=3104,duration=3104/30,recordingSeconds=sum(r['frames'] for r in mapping)/30,newRecordingSeconds=sum(r['frames'] for r in mapping if '12-13' in r['sourceFilename'])/30,recordingRanges=mapping,voiceSpeed=1,sfxMinimumMarginDb=calibrated['minimum_margin_db'],encodedPeakDbfs=float(peak),fullDecode=True,sha256=sha(new),materialsRepo='cheeryeee/youiz-materials',sourceMaterialId='MAT-20261213-workbuddy-settings-source',sourceArchiveCommit='6badf0c2359b39447db6a1f409662d1b5c5e7a17',sceneCount=len(times)-1,reviewFrames=frames)
Path('projects/segment7-recording-delivery-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print('DELIVERED',deliver[0],report['recordingSeconds'],flush=True)
