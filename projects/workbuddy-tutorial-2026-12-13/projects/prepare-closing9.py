"""Keep native component cue sounds and frames; calibrate against actual narration."""
from pathlib import Path
import json,subprocess as sp,hashlib
import numpy as np
R=Path(__file__).resolve().parents[1]
def pcm(p):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(p),'-ar','48000','-ac','2','-f','f32le','-']),dtype='<f4').reshape(-1,2)
def db(a):return float(20*np.log10(max(np.sqrt(np.mean(a*a)),1e-12)))
voice=pcm(R/'public/closing9/voice.wav'); n=614*1600
voice=np.pad(voice,((0,max(0,n-len(voice))),(0,0)))[:n]
effects=np.zeros_like(voice)
events=[(0,'card-touch'),(12,'card-touch'),(26,'card-touch')]+[(105+at,'swipe') for at in [0,85,156,206,254]]+[(432,'text-tap'),(506,'text-tap')]
report=[]
for frame,sound in events:
 sample=pcm(R/f'public/sfx/card-{sound}.wav'); start=frame*1600; length=min(len(sample),n-start);sample=sample[:length]
 local=voice[start:start+max(length,24000)]
 active=local[np.max(np.abs(local),axis=1)>.016]
 v=db(active if len(active) else local)
 gain=10**((v-18-db(sample))/20)
 gain=min(gain,10**((-14-20*np.log10(max(np.abs(sample).max(),1e-9)))/20))
 effects[start:start+length]+=sample*gain
 report.append(dict(frame=frame,sound=sound,gain=gain,voiceActiveRmsDbfs=v,sourceSha256=hashlib.sha256((R/f'public/sfx/card-{sound}.wav').read_bytes()).hexdigest()))
# Calibrate the summed bus too, including staggered images at the beginning.
margins=[]
for f,_ in events:
 a=f*1600;b=min(n,a+24000);v=voice[a:b];active=v[np.max(abs(v),axis=1)>.016]
 margins.append(db(active if len(active) else v)-db(effects[a:b]))
attenuate=10**((min(margins)-17)/20);effects*=attenuate
mix=voice+effects
peak=float(abs(mix).max());master=min(1,10**(-1.5/20)/max(peak,1e-12));mix*=master
for name,data in [('mix',mix),('effects',effects*master)]:
 sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','pcm_s24le',str(R/f'public/closing9/{name}.wav')],input=data.astype('<f4').tobytes(),check=True)
report=dict(events=report,effectsBusGain=float(attenuate),minimumVoiceMarginDb=min(margins)-20*np.log10(attenuate),masterGain=master,mixedPeakDbfs=20*np.log10(max(abs(mix).max(),1e-12)),ownership='Original native cue sound and frame preserved; component cues disabled during rendering to avoid duplicates',frames=764,voiceFrames=614,fixedOutroFrames=150,music=False)
(R/'projects/closing9-audio-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2,default=float),encoding='utf8')
print(json.dumps(report,ensure_ascii=False,indent=2,default=float))
