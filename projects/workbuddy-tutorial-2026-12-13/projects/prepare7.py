from pathlib import Path
import json,subprocess as sp
s=Path('projects/seven.py').read_text(encoding='utf8')
exec(s[:s.index('ass=r')])
p=Path('public/segment7')
p.mkdir(exist_ok=True)
Path('src/segment7-captions.json').write_text(json.dumps([dict(start=a,end=b,text=t) for (a,t),(b,_) in zip(C,C[1:])],ensure_ascii=False,indent=2),encoding='utf8')
run('-i',D/'6音频.MP3','-t',end,'-af','afade=t=out:st=103.36:d=0.1','-ar',48000,'-ac',2,p/'voice.wav')
for name,t,d in [('wechat',62.55,3.8),('memory',14.9,4.65),('models',54,5.1)]:
 run('-ss',t,'-i',src,'-t',d,'-an','-vf','fps=30,scale=1388:864,setsar=1','-crf',14,'-preset','veryfast',p/(name+'.mp4'))
