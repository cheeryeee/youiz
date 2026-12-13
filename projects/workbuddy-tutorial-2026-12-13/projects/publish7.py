from pathlib import Path
import subprocess as sp,shutil,json
from PIL import Image
from io import BytesIO
o=Path('out')
src=o/'seven-master.mp4'
f=o/'WorkBuddy-segment7-library-1080p.mp4'
def still(path,t):
 return Image.open(BytesIO(sp.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',path,'-frames:v','1','-f','image2pipe','-vcodec','png','-'])))
filters=[]
for i,(n,e) in enumerate([(840,894),(2010,2096)]):
 im=still(src,n/30)
 im.crop((380,172,1540,915)).save(o/f'hold{i}.png')
 filters.append(f'[{i}:v]' if i==0 else '[v1]')
filters="[0:v][1:v]overlay=380:172:enable='between(n,841,893)'[v1];[v1][2:v]overlay=380:172:enable='between(n,2011,2095)'[v]"
sp.run(['ffmpeg','-v','error','-y','-i',src,'-i','out/hold0.png','-i','out/hold1.png','-filter_complex',filters,'-map','[v]','-map','0:a','-c:v','libx264','-preset','veryfast','-crf','15','-c:a','copy','-movflags','+faststart',f],check=True)
for t in [29.6,69.6]:still(f,t).resize((640,360)).save(o/f'check{t}.jpg')
exec(Path('projects/finish-library7.py').read_text(encoding='utf8').replace('seven-master.mp4',f.name))
s=Path('projects/deliver7.py').read_text(encoding='utf8').replace('WorkBuddy-six-tools-v2.mp4',f.name).replace("h=h.replace('<nav>'","h=h.replace('<no-nav>'").replace("replace('v=10','v=11')","replace('v=11','v=12')")
exec(s)
shutil.copyfile(f,D/'WorkBuddy-第七段-六项功能-仓库版.mp4')
