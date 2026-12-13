from pathlib import Path
import subprocess as sp, json, csv
from PIL import Image,ImageDraw,ImageFont
from io import BytesIO
dest=Path('public/segment6')
dest.mkdir(exist_ok=True,parents=True)
work=Path('C:/Users/Administrator/Desktop/WorkBuddy演示')
movie=next(work.glob('12月11日*.mp4'))
screen=Path('C:/Users/Administrator/Downloads/1234.mp4')
def ff(*args):
 return sp.check_output(['ffmpeg','-v','error','-y',*map(str,args)])
def still(t,name,box):
 x,y,w,h=box
 ff('-ss',t,'-i',screen,'-frames:v',1,'-vf',f'crop={w}:{h}:{x}:{y}',dest/(name+'.png'))
def clip(src,start,dur,name,vf):
 ff('-ss',start,'-i',src,'-t',dur,'-an','-vf',vf+',fps=30','-c:v','libx264','-preset','veryfast','-crf',15,'-g',15,dest/(name+'.mp4'))
still(8,'files',(730,648,1260,500))
still(8,'usage',(736,660,1256,642))
still(8,'read',(2140,450,1220,610))
still(8,'input',(2214,480,1126,430))
clip(screen,1.8,2.25,'send','crop=2920:1450:0:0,scale=1440:-2')
clip(screen,8.1,5.7,'scroll','crop=1320:1700:2110:200,scale=900:-2')
for name,t,d in [('name',4.82,1.5),('model',62.6,2.27),('promise',223.34,2.8)]:
 clip(movie,t,d,name,'scale=1344:756')
 ff('-ss',t,'-i',movie,'-t',d,'-vn','-ar',48000,'-ac',2,dest/(name+'.wav'))
 ff('-ss',t+d*.67,'-i',movie,'-frames:v',1,'-vf','scale=600:-2','projects/s6-'+name+'.jpg')
ff('-i','C:/Users/Administrator/Downloads/5音频.MP3','-ar',48000,'-ac',2,dest/'original.wav')
