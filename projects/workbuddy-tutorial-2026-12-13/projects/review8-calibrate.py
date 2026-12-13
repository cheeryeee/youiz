from pathlib import Path
import json,subprocess,math
import numpy as np
ROOT=Path(__file__).resolve().parents[1]
RATE=48000
def decode(p):return np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ar',str(RATE),'-ac','2','-']),dtype='<f4').reshape(-1,2).astype(float)
def db(x):return 20*math.log10(max(float(np.sqrt(np.mean(x*x))),1e-12))
voice=decode(ROOT/'public/review8/voice.wav')
raw=decode(ROOT/'public/review8/sfx-uncalibrated.wav')
actions=json.loads((ROOT/'projects/review8-actions.json').read_text(encoding='utf8'))
sheet=json.loads((ROOT/'public/review8/sfx-uncalibrated.cues.json').read_text(encoding='utf8'))
groups=[]
for i,c in sorted(enumerate(sheet['cues']),key=lambda x:x[1]['start_sec']):
    a=c['start_sec'];b=a+c['duration_sec']
    if groups and a<=groups[-1]['end']+.35:
        groups[-1]['end']=max(groups[-1]['end'],b);groups[-1]['indices'].append(i)
    else:groups.append(dict(start=a,end=b,indices=[i]))
checks=[]
for g in groups:
    a=max(0,round(g['start']*RATE));b=min(len(voice),round((g['end']+.15)*RATE))
    v=voice[a:b];s=raw[a:b]
    # RMS uses an active speech mask so pauses cannot make voice look quieter.
    block=960
    vv=voice[max(0,a-24000):min(len(voice),b+24000)]
    n=len(vv)//block*block
    active=np.repeat(np.sqrt(np.mean(vv[:n].reshape(-1,block,2)**2,axis=(1,2)))>10**(-40/20),block)
    speech=db(vv[:n][active]) if active.any() else -20
    support=np.max(np.abs(s),axis=1)>max(np.max(np.abs(s))*.01,1e-8)
    sound=db(s[support])
    # Short clicks must also remain quiet at their transient peak.
    source_peak=20*math.log10(max(np.max(np.abs(s)),1e-12))
    adjustment=max(-30,min(30,speech-16.5-sound,-21-source_peak))
    for i in g['indices']:actions['actions'][i]['gain_db']+=adjustment
    checks.append(dict(**g,voice_dbfs=speech,sfx_before_dbfs=sound,adjustment_db=adjustment,target_margin_db=16.5))
(ROOT/'projects/review8-actions-calibrated.json').write_text(json.dumps(actions,ensure_ascii=False,indent=2),encoding='utf8')
subprocess.run(['python','D:/youiz/skills/shouzhuo-sfx/scripts/render_sfx.py',str(ROOT/'projects/review8-actions-calibrated.json'),'--out',str(ROOT/'public/review8/sfx.wav')],check=True)
effects=decode(ROOT/'public/review8/sfx.wav')
for g in checks:
    a=max(0,round(g['start']*RATE));b=min(len(voice),round((g['end']+.15)*RATE))
    s=effects[a:b]
    support=np.max(np.abs(s),axis=1)>max(np.max(np.abs(s))*.01,1e-8)
    g['sfx_dbfs']=db(s[support]);g['margin_db']=g['voice_dbfs']-g['sfx_dbfs']
report=dict(frames=2385,seconds=79.5,voice_speed=1,voice_gain_db=0,music=False,sound_ownership='One Shouzhuo track with native component effects disabled',minimum_margin_db=min(g['margin_db'] for g in checks),sfx_sample_peak_dbfs=20*math.log10(np.max(np.abs(effects))),mixed_sample_peak_dbfs=20*math.log10(np.max(np.abs(voice+effects))),groups=checks)
(ROOT/'projects/review8-sfx-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
assert report['minimum_margin_db']>=12 and report['mixed_sample_peak_dbfs']<-1
print(json.dumps({k:v for k,v in report.items() if k!='groups'},ensure_ascii=False))
