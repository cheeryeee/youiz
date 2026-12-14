from pathlib import Path
import subprocess as sp,json,hashlib,shutil
import numpy as np
from PIL import Image,ImageDraw
R=Path(__file__).resolve().parents[1];V=R/'out/WorkBuddy-tutorial-screenfocus-1080p.mp4';O=R/'public/full-retake'
def probe(p):return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
p=probe(V);v=next(x for x in p['streams'] if x['codec_type']=='video');a=next(x for x in p['streams'] if x['codec_type']=='audio')
assert (v['width'],v['height'],v['r_frame_rate'],int(v['nb_frames']),v['codec_name'],a['codec_name'])==(1920,1080,'30/1',12543,'h264','aac'),v
import sys
if '--decoded' not in sys.argv:sp.run(['ffmpeg','-v','error','-i',str(V),'-f','null','-'],check=True)
print('Full decode passed',flush=True)
def raw_audio(path,rate=48000):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(path),'-vn','-ac','2','-ar',str(rate),'-f','f32le','-']),np.float32)
aud=raw_audio(V);peak=float(np.max(np.abs(aud)));peakdb=float(20*np.log10(peak));assert peakdb<-.5,peakdb
ref=raw_audio(O/'final-voice.wav');n=min(len(aud),len(ref));corr=float(np.corrcoef(aud[:n:12],ref[:n:12])[0,1]);assert corr>.999,corr
def packet_hash(path,n):return sp.check_output(['ffmpeg','-v','error','-i',str(path),'-map','0:v','-frames:v',str(n),'-f','hash','-hash','sha256','-']).decode().strip()
unchanged=packet_hash(V,1865)==packet_hash(R/'out/WorkBuddy-minute-focus-v2.mp4',1865);assert unchanged
print('Audio and approved prefix checks passed',flush=True)
edit=json.loads((R/'projects/full-retake-edit.json').read_text('utf8'))
def mapped(s):return (round(s*30)-sum(max(0,min(round(s*30),b)-a) for a,b in edit['cutsSourceFrames'] if round(s*30)>a))/30
def frame(path,t):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',str(path),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-']),np.uint8).reshape(1080,1920,3)
# Compare actual pixels inside and outside one real model-menu focus region.
t=303;base=frame(O/'base.mp4',t-1865/30).astype(float);fin=frame(V,mapped(t)).astype(float)
inside=(slice(250,450),slice(900,1010));outside=(slice(430,700),slice(1500,1750))
err=float(np.abs(base[inside]-fin[inside]).mean());ratio=float(fin[outside].mean()/max(1,base[outside].mean()));assert err<15,(err,'dimmed target');assert ratio<.65,ratio
shots=json.loads((R/'projects/full-retake-shots.json').read_text('utf8'))
# One representative per shot plus each focus state; source times mapped through EDL.
for group,points in [('shots',[(s['fromSource']+(s['toSource']-s['fromSource'])/2,str(s['id'])) for s in shots]),('focus',[((e[0]+e[1])/2,e[2]) for e in edit['focusEvents']])]:
 for batch in range((len(points)+23)//24):
  pp=points[batch*24:(batch+1)*24];sheet=Image.new('RGB',(1440,295*((len(pp)+2)//3)),'#16181c');d=ImageDraw.Draw(sheet)
  for k,(t,label) in enumerate(pp):
   b=sp.check_output(['ffmpeg','-v','error','-ss',str(mapped(t)),'-i',str(V),'-frames:v','1','-vf','scale=480:270','-f','rawvideo','-pix_fmt','rgb24','-'])
   x=k%3*480;y=k//3*295;sheet.paste(Image.frombytes('RGB',(480,270),b),(x,y));d.text((x+5,y+273),f'{label} {mapped(t):.2f}s',fill='white')
  sheet.save(R/f'out/full-final-{group}-{batch}.jpg',quality=93)
  print(group,batch,'contact sheet ready',flush=True)
for t,name in [(24.5,'poster'),(mapped(303),'model-focus'),(mapped(269),'wechat-focus'),(mapped(165.8),'cost-card'),(417,'outro')]:
 Image.fromarray(frame(V,t)).save(R/f'out/full-final-{name}.jpg',quality=93)
qa=dict(durationSeconds=float(v['duration']),frames=int(v['nb_frames']),width=1920,height=1080,fps=30,videoCodec='h264',audioCodec='aac',fullDecode='passed',approvedPrefixDecodedFramesUnchanged=unchanged,encodedPeakDbfs=peakdb,audioCorrelationToEditedNarration=corr,focusTargetMeanPixelError=err,surroundingBrightnessRatio=ratio,bytes=V.stat().st_size,sha256=hashlib.sha256(V.read_bytes()).hexdigest(),cutsSourceFrames=edit['cutsSourceFrames'],outroCount=1,backgroundMusic=False,sourceNarration='MAT-20261214-workbuddy-tutorial-narration')
(R/'projects/full-retake-qa.json').write_text(json.dumps(qa,ensure_ascii=False,indent=2)+'\n','utf8')
preview=R.parent/'projects/voice-retake-20261214/preview';shutil.copy2(V,preview/V.name);shutil.copy2(R/'out/full-final-poster.jpg',preview/'full-poster.jpg');shutil.copy2(V,Path('C:/Users/Administrator/Downloads/WorkBuddy-完整教程-录屏聚焦版-1080p.mp4'))
(preview/'full.html').write_text('<!doctype html><meta charset="utf-8"><title>WorkBuddy 完整教程</title><style>body{background:#14161b;color:#eee;font:16px system-ui;margin:24px}main{max-width:1280px;margin:auto}video{width:100%;max-height:80vh}a{color:#f8c770}</style><main><h1>WorkBuddy 完整教程 · 录屏聚焦版</h1><p>新版口播 · 重点区域原亮度 · 无标点字幕</p><video controls preload="metadata" poster="full-poster.jpg" src="'+V.name+'"></video><p><a download href="'+V.name+'">下载 1080p 成片</a></p></main>','utf8')
print(json.dumps(qa),flush=True)
