from pathlib import Path
import json,re,unicodedata,shutil
R=Path(__file__).resolve().parents[1]
parts=[('captions.json',0,614),('segment2-captions.json',614,246),('segment3-captions.json',860,1139),('segment4-captions.json',1999,1786),('segment5-captions.json',3785,1732),('segment6-captions.json',5517,2260),('segment7-captions.json',7777,3104),('review8-captions.json',10881,2385)]
cues=[]
for name,offset,duration in parts:
 for c in json.loads((R/'src'/name).read_text(encoding='utf8')):
  a=max(0,float(c['start']));b=min(duration/30,float(c['end']))
  if b>a:cues.append(dict(start=a+offset/30,end=b+offset/30,text=c['text']))
text=(R/'src/Closing9.tsx').read_text(encoding='utf8')
for a,b,t in re.findall(r"\{start:([\d.]+),end:([\d.]+),text:'([^']+)'\}",text):
 cues.append(dict(start=float(a)+13266/30,end=float(b)+13266/30,text=t))
assert len(cues)>150
for c in cues:
 assert not any(unicodedata.category(ch).startswith('P') for ch in c['text']),(c['text'],'unexpected punctuation')
assert all(b['start']>=a['end']-.001 for a,b in zip(cues,cues[1:])), 'Overlapping subtitle cues'
def ts(t):
 n=round(t*1000);h,n=divmod(n,3600000);m,n=divmod(n,60000);s,ms=divmod(n,1000)
 return f'{h:02}:{m:02}:{s:02},{ms:03}'
srt='\n\n'.join(f'{i+1}\n{ts(c["start"])} --> {ts(c["end"])}\n{c["text"]}' for i,c in enumerate(cues))+'\n'
out=R/'out/workbuddy-tutorial.zh-CN.srt';out.write_text(srt,encoding='utf8')
(R/'out/workbuddy-tutorial-captions.json').write_text(json.dumps(cues,ensure_ascii=False,indent=2),encoding='utf8')
dest=Path('C:/Users/Administrator/Downloads/WorkBuddy-完整教程-字幕.srt');shutil.copyfile(out,dest)
print('Subtitle cues',len(cues),'last end',cues[-1]['end'])
