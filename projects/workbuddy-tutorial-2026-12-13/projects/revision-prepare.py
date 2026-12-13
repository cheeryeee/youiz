"""Revision assets: latest approved sources, real recorded clips, global captions."""
from pathlib import Path
import shutil,json,subprocess as sp
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
LIB=Path('D:/youiz-workbuddy-publish-20261213')
MAT=Path('D:/youiz-materials/videos')
P=ROOT/'public/revision';P.mkdir(exist_ok=True)
for name in ['UI-CollabTopicOpener','UI-ClonerDepthEcho','UI-IconFieldColorize','UI-OrbitRingTitleOpen','UI-RingWordmark','T05s']:
 shutil.copytree(LIB/'components/projects'/name,ROOT/'components/projects'/name,dirs_exist_ok=True)
shutil.copyfile(LIB/'components/ui-kit/CameraFlight.tsx',ROOT/'components/ui-kit/CameraFlight.tsx')
shutil.copyfile(ROOT/'out/workbuddy-tutorial-captions.json',ROOT/'src/revision-captions.json')
sp.run(['python',str(LIB/'components/projects/UI-RingWordmark/prepare-assets.py'),str(ROOT/'public')],check=True)
def clip(name,source,start,duration,crop=None):
 vf=(f'crop={crop},' if crop else '')+'scale=1660:-2:flags=lanczos,fps=30,setsar=1'
 out=P/(name+'.mp4')
 sp.run(['ffmpeg','-v','error','-y','-ss',str(start),'-i',str(source),'-t',str(duration),'-an','-vf',vf,'-c:v','libx264','-crf','17','-preset','fast','-g','30','-pix_fmt','yuv420p','-movflags','+faststart',str(out)],check=True)
 return out
b=MAT/'MAT-20261212-workbuddy-browser-research-demo.mp4'
clip('setup',b,7.7,5.3,'2080:1170:850:390')
clip('task',b,13.6,7.0,'2448:1376:1350:80')
clip('task-result',b,13.6,16.1,'2448:1376:1350:80')
clip('result',b,21.0,8.5,'2448:1376:1350:80')
clip('links',b,25.2,4.5,'2448:1376:1350:80')
f=MAT/'MAT-20261213-workbuddy-settings-source.mp4'
clip('connectors',f,24.3,6.8)
clip('access-entry',f,48.0,6.8)
clip('assistant-follow',f,64.72,6.3)
clip('memory-edit',f,18.0,3.4)
clip('functions',f,23.7,3.6)
shutil.copyfile(ROOT/'public/segment3/usage.png',P/'usage.png')
shutil.copyfile(ROOT/'public/segment6/files.png',P/'files.png')
shutil.copyfile(ROOT/'public/segment6/read.png',P/'transcript.png')
# Actual demo frames, rather than arbitrary stock images, illustrate the three topic inputs.
for source,name in [(ROOT/'public/segment4/result.png','basis'),(ROOT/'public/segment6/files.png','material'),(ROOT/'public/segment6/todo.png','verify')]:
 shutil.copyfile(source,P/(name+'.png'))
# Actual previews are inspected before selecting and adapting the components.
keys=['ui-collabtopicopener','ui-iconfieldcolorize','ui-orbitringtitleopen','ui-ringwordmark','t05s-contrast','ui-cameraflight']
sheet=Image.new('RGB',(1440,2*298),'#080b12');draw=ImageDraw.Draw(sheet)
for i,key in enumerate(keys):
 source=LIB/'docs/gallery/clips'/(key+'.mp4')
 probe=json.loads(sp.check_output(['ffprobe','-v','error','-show_format','-of','json',str(source)]))
 at=min(float(probe['format']['duration'])-.1,4.7)
 raw=sp.check_output(['ffmpeg','-v','error','-ss',str(at),'-i',str(source),'-frames:v','1','-vf','scale=480:270','-f','rawvideo','-pix_fmt','rgb24','-'])
 im=Image.frombytes('RGB',(480,270),raw);x=i%3*480;y=i//3*298;sheet.paste(im,(x,y));draw.text((x+8,y+274),key,fill='white')
sheet.save(ROOT/'out/revision-library-candidates.jpg',quality=95)
print('Prepared latest sources and real recorded clips',flush=True)
