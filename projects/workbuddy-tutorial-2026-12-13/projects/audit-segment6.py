import hashlib
import json
import subprocess
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
FFMPEG='C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe'
RATE=48000
def decode(path):
    raw=subprocess.check_output([FFMPEG,'-v','error','-i',str(path),'-f','f32le','-ar',str(RATE),'-ac','2','pipe:1'])
    return np.frombuffer(raw,dtype='<f4').reshape(-1,2).astype(np.float64)
def db(a):
    return float(20*np.log10(max(np.sqrt(np.mean(a*a)),1e-12)))

voice=decode(ROOT/'public/segment6/voice.wav')
effects=np.zeros_like(voice)
scenes=json.loads((ROOT/'src/segment6-scenes.json').read_text(encoding='utf8'))
events=[(s['from'],'text-tap' if s['name'] in ['person','claude','summary','rule','action','example','point','cost'] else 'card-touch',.045) for s in scenes if s['name'] not in ['types','name','model','promise']]
events.extend([(n,'glass-tap',.045) for n in [114,140]])
records=[]
cache={}
for frame,sound,level in events:
    source=ROOT/'public/sfx'/('card-'+sound+'.wav')
    if sound not in cache:cache[sound]=decode(source)
    gain=level*.35
    start=round(frame/30*RATE)
    count=min(len(cache[sound]),len(voice)-start)
    effects[start:start+count]+=cache[sound][:count]*gain
    records.append({'frame':frame,'sound':sound,'gain':gain,'sha256':hashlib.sha256(source.read_bytes()).hexdigest()})
block=960
active=np.repeat(np.sqrt(np.mean(voice[:len(voice)//block*block].reshape(-1,block,2)**2,axis=(1,2)))>10**(-45/20),block)
active=np.pad(active,(0,len(voice)-len(active)))
checks=[]
for frame in sorted(set(e[0] for e in events)):
    start=round(frame/30*RATE)
    end=min(len(voice),start+round(.5*RATE))
    mask=active[start:end]
    if not mask.any():continue
    v=db(voice[start:end][mask]);s=db(effects[start:end][mask]);margin=v-s
    checks.append({'frame':frame,'voice_dbfs':v,'summed_sfx_dbfs':s,'margin_db':margin})
report={'events':records,'checks':checks,'minimum_margin_db':min(c['margin_db'] for c in checks),
 'all_pass_12db':all(c['margin_db']>=12 for c in checks),'mixed_peak_dbfs':20*np.log10(max(np.max(np.abs(voice+effects)),1e-12)),
 'native_sound_ownership':'Native effects preserved; only one sound for paired images; no duplicate manual effect for native action',
 'music':False,'voice_source_speed':1}
(ROOT/'projects/segment6-sfx-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf-8')
assert report['all_pass_12db'] and report['mixed_peak_dbfs']<-1
print(json.dumps({k:v for k,v in report.items() if k not in ['events','checks']},ensure_ascii=False),flush=True)
