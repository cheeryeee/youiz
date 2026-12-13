from pathlib import Path
import subprocess as sp,numpy as np
exec(Path('projects/audit7.py').read_text(encoding='utf8'))
out=Path('out')
effects*=10**((report['minimum_margin_db']-16)/20)
mixed=voice+effects
print('new peak',np.max(abs(mixed)),flush=True)
mixed*=min(1,.84/np.max(abs(mixed)))
sp.run(['ffmpeg','-y','-v','error','-i','out/WorkBuddy-six-tools-library.mp4','-f','f32le','-ac','2','-ar','48000','-i','-','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart','out/seven-master.mp4'],input=mixed.astype('<f4').tobytes(),check=True)
exec(Path('projects/finish-library7.py').read_text(encoding='utf8').replace('WorkBuddy-six-tools-library.mp4','seven-master.mp4'))
