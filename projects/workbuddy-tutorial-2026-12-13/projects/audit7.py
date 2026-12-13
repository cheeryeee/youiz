from pathlib import Path
import re
s=Path('projects/audit-segment6.py').read_text(encoding='utf8').replace('segment6','segment7')
shots=re.findall(r"^\[([\d.]+),'(\w+)'",Path('src/Segment7.tsx').read_text(encoding='utf8'),re.M)
F={name:round(float(t)*30) for t,name in shots}
events=[]
def cues(name,kind,*times):
 for t in times:events.append((F[name]+t,kind,.035 if kind in ['text-air','card-slide'] else .045))
cues('menu','card-touch',0,8,16,54,62,70)
cues('access','card-slide',0,49)
for name in ['intro','sources','consent','wechat','memory','models','modelList']:cues(name,'card-touch',0)
for name in ['edit','cost','cli','end']:cues(name,'text-tap',0)
cues('online','glass-tap',0,31,49)
cues('online','text-tap',99)
cues('schedule','soft-card',8,13,17)
cues('schedule','ui-tick',72)
cues('schedule','text-air',121)
cues('check','card-touch',0,46)
cues('trial','glass-tap',0,61,125)
cues('tools','card-slide',0,139)
cues('compare','card-touch',0,26)
exec(s[:s.index('scenes=')]+s[s.index('records=[]'):])
