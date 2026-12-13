import subprocess
from pathlib import Path
from PIL import Image

ROOT=Path(__file__).resolve().parents[1]
PUBLIC=ROOT/'public/segment4'
PUBLIC.mkdir(parents=True,exist_ok=True)
FFMPEG='C:/Users/Administrator/AppData/Local/Microsoft/WinGet/Links/ffmpeg.exe'
SOURCE=Path('C:/Users/Administrator/Downloads/Generic PnP Monitor (Display) 2026-12-12 03.02 PM.mp4')

def still(name,time,box):
    raw=PUBLIC/(name+'-source.png')
    subprocess.run([FFMPEG,'-v','error','-y','-ss',str(time),'-i',str(SOURCE),'-frames:v','1',str(raw)],check=True)
    im=Image.open(raw)
    x,y,w,h=box
    assert x>=0 and y>=0 and x+w<=im.width and y+h<=im.height
    im.crop((x,y,x+w,y+h)).save(PUBLIC/(name+'.png'))
    raw.unlink()

still('instruction',23.8,(1290,130,1280,720))
still('result',26.0,(1350,80,2448,1377))
still('links',28.0,(2030,280,1070,540))
print('Three genuine source images are ready',flush=True)
