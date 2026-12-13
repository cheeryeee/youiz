from pathlib import Path
import subprocess, json
from PIL import Image
d=Path('C:/Users/Administrator/Downloads')
s=d/'123.mp4'
dst=Path('public/segment5')
dst.mkdir(exist_ok=True,parents=True)
def ff(*args):
    subprocess.run(['ffmpeg','-loglevel','error','-y',*map(str,args)],check=True)
ff('-i',d/'4音频.MP3','-ar',48000,'-ac',2,dst/'voice.wav')
im=Image.open('C:/Users/Administrator/AppData/Roaming/Croli/uploads/conv-35-codex-40/image (8).png')
assert im.size==(1440,900)
for name,box in {'complete':(293,91,835,446),'summary':(878,100,1425,399),'bill':(290,353,831,554),'amount':(299,465,823,542),'explain':(303,263,819,357),'saved':(304,97,828,261)}.items():
    im.crop(box).save(dst/(name+'.png'))
def frame(t,name,box):
    x,y,w,h=box
    ff('-ss',t,'-i',s,'-frames:v',1,'-vf',f'crop={w}:{h}:{x}:{y}',dst/(name+'.png'))
frame(25,'about',(552,168,1504,684))
frame(25,'pair',(556,386,2800,476))
frame(25,'spec',(634,1260,1356,144))
frame(5,'task',(1050,662,1900,688))
def clip(name,src,at,duration,crop):
    ff('-ss',at,'-i',src,'-t',duration,'-an','-vf','crop='+crop+',fps=30,scale=1440:-2','-c:v','libx264','-preset','veryfast','-crf',15,'-g',15,'-pix_fmt','yuv420p',dst/(name+'.mp4'))
clip('browser',d/'Generic PnP Monitor (Display) 2026-12-12 03.02 PM.mp4',23.3,5.8,'2448:1376:1350:80')
clip('ask',s,1,5.6,'1900:688:1050:662')
clip('windows',s,23.4,3.6,'1504:684:552:168')
ff('-ss',3.36,'-i',dst/'ask.mp4','-an','-c:v','libx264','-crf',14,'-g',15,dst/'submit.mp4')
ff('-ss',0.86,'-i',dst/'windows.mp4','-t',2.4,'-an','-c:v','libx264','-crf',14,'-g',15,dst/'system.mp4')
