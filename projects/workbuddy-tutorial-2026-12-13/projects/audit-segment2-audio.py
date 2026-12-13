import hashlib
import json
import subprocess
from pathlib import Path
import numpy as np

ROOT=Path(__file__).resolve().parents[1]
FFMPEG=r'C:\Users\Administrator\AppData\Local\Microsoft\WinGet\Links\ffmpeg.exe'
RATE=48000
def decode(path):
    b=subprocess.check_output([FFMPEG,'-v','error','-i',str(path),'-f','f32le','-ac','2','-ar',str(RATE),'pipe:1'])
    return np.frombuffer(b,dtype='<f4').reshape(-1,2).astype(np.float64)
def db(x):
    return float(20*np.log10(max(np.sqrt(np.mean(x*x)),1e-12)))
voice=decode(ROOT/'public'/'segment2-narration.wav')
events=[(0,'card-touch',.045*.35),(48,'ui-tick',.04*.35),(90,'card-slide',.035*.35),(162,'ui-tick',.04*.35),(201,'data-tick',.04*.35)]
result=[]
for frame,sound,gain in events:
    source=ROOT/'public'/'sfx'/f'card-{sound}.wav'
    s=decode(source)*gain
    start=round(frame/30*RATE)
    count=min(len(s),len(voice)-start)
    v=voice[start:start+count];s=s[:count]
    blocks=count//960
    activity=np.repeat(np.sqrt(np.mean(v[:blocks*960].reshape(blocks,960,2)**2,axis=(1,2)))>10**(-45/20),960)
    activity=np.pad(activity,(0,count-len(activity)))
    voice_db=db(v[activity]) if np.any(activity) else None
    fx_db=db(s[activity]) if np.any(activity) else db(s)
    margin=None if voice_db is None else voice_db-fx_db
    result.append(dict(frame=frame,sound=sound,gain=gain,sha256=hashlib.sha256(source.read_bytes()).hexdigest(),active_voice_dbfs=voice_db,effect_dbfs=fx_db,margin_db=margin,pass_12db=margin is None or margin>=12))
report=dict(events=result,all_pass=all(x['pass_12db'] for x in result),minimum_margin_db=min(x['margin_db'] for x in result if x['margin_db'] is not None))
(ROOT/'projects'/'segment2-audio-audit.json').write_text(json.dumps(report,indent=2),encoding='utf-8')
print(json.dumps(report,indent=2))
