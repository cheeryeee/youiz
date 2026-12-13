from pathlib import Path
import json,subprocess as sp,hashlib,re,wave
import numpy as np
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'out'; RATE=48000; FRAMES=2385; SAMPLES=3816000
def pcm(p):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(p),'-ar',str(RATE),'-ac','2','-f','f32le','-']),dtype='<f4').reshape(-1,2)
voice=pcm(ROOT/'public/review8/voice.wav');effects=pcm(ROOT/'public/review8/sfx.wav')
mixed=voice+effects
assert len(mixed)==SAMPLES and float(abs(mixed).max())<10**(-1/20)
with wave.open(str(ROOT/'public/review8/mix.wav'),'wb') as f:
 f.setnchannels(2);f.setsampwidth(2);f.setframerate(RATE);f.writeframes((np.clip(mixed,-1,1)*32767).astype('<i2').tobytes())
draft=OUT/'WorkBuddy-content-review-render.mp4';final=OUT/'WorkBuddy-content-review-1080p.mp4'
pending=OUT/'WorkBuddy-content-review-exact.pending.mp4'
sp.run(['ffmpeg','-v','error','-y','-i',str(draft),'-i',str(ROOT/'public/review8/mix.wav'),'-map','0:v','-map','1:a','-af',f'apad=whole_len={SAMPLES},atrim=end_sample={SAMPLES},asetpts=N/SR/TB','-c:v','copy','-c:a','aac','-b:a','192k','-ar',str(RATE),'-ac','2','-movflags','+faststart',str(pending)],check=True)
m=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(pending)]));v,a=m['streams'][:2]
assert (v['codec_name'],v['width'],v['height'],v['avg_frame_rate'],int(v['nb_frames']))==('h264',1920,1080,'30/1',FRAMES)
assert a['codec_name']=='aac' and int(a['sample_rate'])==RATE and int(a['channels'])==2
assert abs(float(a['duration'])-79.5)<.002 and abs(float(v['duration'])-79.5)<.002
peak=20*np.log10(max(float(abs(pcm(pending)).max()),1e-12));assert peak<=-1
sp.run(['ffmpeg','-v','error','-xerror','-i',str(pending),'-f','null','NUL'],check=True)
pending.replace(final)
times=[round(float(t)*30) for t in re.findall(r"^ \[([\d.]+),'",(ROOT/'src/Segment8.tsx').read_text(encoding='utf8'),re.M)]+[FRAMES]
frames=[n for x,y in zip(times,times[1:]) for n in [min(y-1,x+8),(x+y)//2,y-4]]
raw=sp.check_output(['ffmpeg','-v','error','-i',str(final),'-an','-vf','select='+'+'.join(f'eq(n\\,{n})' for n in frames)+',scale=320:180','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-'])
assert len(raw)==len(frames)*320*180*3
sheet=Image.new('RGB',(1920,((len(frames)+5)//6)*202),'#111');draw=ImageDraw.Draw(sheet)
overview=Image.new('RGB',(1920,((len(times)+2)//4)*300),'#111');od=ImageDraw.Draw(overview)
for i,n in enumerate(frames):
 im=Image.frombytes('RGB',(320,180),raw[i*172800:(i+1)*172800]);x=i%6*320;y=i//6*202
 sheet.paste(im,(x,y+22));draw.text((x+5,y+4),f'frame {n}',fill='white')
 if i%3==1:
  j=i//3;x=j%4*480;y=j//4*300;overview.paste(im.resize((480,270)),(x,y+25));od.text((x+5,y+5),f'scene {j+1} - frame {n}',fill='white')
sheet.save(OUT/'review8-final-audit.jpg',quality=94);overview.save(OUT/'review8-final-overview.jpg',quality=94)
report=dict(file=final.name,frames=FRAMES,duration=79.5,audioDuration=float(a['duration']),audioSamplesInMix=SAMPLES,voiceSource='6音频.MP3',sourceOffset=3104/30,sourceEnd=182.9355,voiceSpeed=1,voiceGainDb=0,subtitleCount=len(json.loads((ROOT/'src/review8-captions.json').read_text(encoding='utf8'))),subtitlePunctuation=False,scenes=len(times)-1,reviewFrames=frames,encodedPeakDbfs=float(peak),fullDecode=True,sha256=hashlib.sha256(final.read_bytes()).hexdigest(),illustrationOnly=True,demoData=True,retiredBadge=False)
(ROOT/'projects/review8-delivery-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
print(json.dumps(report,ensure_ascii=False),flush=True)
