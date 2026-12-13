import json,subprocess as sp,shutil,re
from pathlib import Path
from PIL import Image
import numpy as np
o=Path('out')
f=o/'seven-master.mp4'
D=Path('C:/Users/Administrator/Downloads')
shots=re.findall(r"^\[([\d.]+),'(\w+)'",Path('src/Segment7.tsx').read_text(encoding='utf8'),re.M)
frames=[round(float(t)*30) for t,_ in shots]+[3104]
assert len(frames)==19
m=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',f]))
v,a=m['streams'][:2]
print(v['nb_frames'],v['avg_frame_rate'],v['duration'],a['duration'],flush=True)
assert int(v['nb_frames'])==3104 and v['avg_frame_rate']=='30/1' and (v['width'],v['height'])==(1920,1080)
def decode(p):
 return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',p,'-vn','-ac','1','-ar','48000','-f','f32le','-']),dtype='<f4')
vo=decode('public/segment7/voice.wav')
mix=decode(f)
print('peak',20*np.log10(max(abs(mix))),flush=True)
def ref(x):return 20*np.log10(max(1e-8,np.linalg.norm(x)/np.sqrt(len(x))))
print('voice',ref(vo),'mix',ref(mix),flush=True)
idx=[t for a,b in zip(frames,frames[1:]) for t in [a+8,(a+b)//2,b-4]]
raw=sp.check_output(['ffmpeg','-v','error','-xerror','-i',f,'-an','-vf','select='+ '+'.join('eq(n\\,'+str(t)+')' for t in idx)+',scale=320:180','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-'])
assert len(raw)==54*320*180*3
big=Image.new('RGB',(1920,1620))
mid=Image.new('RGB',(960,1080))
for i in range(54):
 im=Image.frombytes('RGB',(320,180),raw[i*172800:(i+1)*172800])
 big.paste(im,(i%6*320,i//6*180))
 if i%3==1:mid.paste(im,(i//3%3*320,i//9*180))
big.save(o/'library7-check.jpg',quality=93)
mid.save(D/'WorkBuddy-第七段-仓库版总览.jpg',quality=95)
print('decoded',flush=True)
