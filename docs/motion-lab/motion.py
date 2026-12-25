from PIL import Image, ImageDraw, ImageFont
from functools import lru_cache
import numpy as np
@lru_cache(128)
def font(path,size):return ImageFont.truetype(str(path),size)
def ease(t,d=.38):
 return 1-(1-min(1,max(0,t/d)))**3
def title(canvas,xy,text,path,size,t,color='#171c22',accent='#ffce26',duration=.42):
 if t<0:return
 x,y=xy;y+=round(24*(1-ease(t,duration)))
 d=ImageDraw.Draw(canvas);f=font(path,size);w=d.textlength(text,f)
 if accent:
  a=x-w/2-5;b=a+(w+10)*ease(t-.08,duration)
  d.polygon([(a,y+.24*size),(b,y+.18*size),(b,y+.48*size),(a,y+.54*size)],fill=accent)
 d.text((x,y),text,fill=color,font=f,anchor='mm')
def cutout(canvas,asset,xy,height,t,angle=0,duration=.48):
 if t<0:return
 q=ease(t,duration);h=round(height*(.78+.22*q+.015*min(t,3)))
 im=asset.resize((round(h*asset.width/asset.height),h),Image.Resampling.BILINEAR)
 if angle:im=im.rotate(angle*q,expand=True,resample=Image.Resampling.BILINEAR)
 x,y=xy;canvas.paste(im,(round(x-im.width/2),round(y-im.height/2+105*(1-q))),im)
def badge(canvas,xy,text,path,size,t,color='#dd3426',angle=5):
 if t<0:return
 f=font(path,size);w=int(f.getlength(text)+size*.9);h=int(size*1.55)
 label=Image.new('RGBA',(w,h),color)
 ImageDraw.Draw(label).text((w/2,h/2),text,font=f,anchor='mm',fill='white')
 cutout(canvas,label,xy,h,t,angle,.28)
def backdrop(size=(1280,720),blue=False,seed=7):
 w,h=size;r=np.random.default_rng(seed)
 c=np.linspace([18,92,164] if blue else [248,245,237],[7,29,46] if blue else [236,230,219],h)[:,None,:]
 im=Image.fromarray(np.clip(c+r.normal(0,2,(h,w,1)),0,255).astype('uint8'))
 if blue:
  d=ImageDraw.Draw(im)
  for x in range(0,w,12):
   for y in range(0,h,12):
    if x+y<420 or x+y>w+h-420:d.ellipse((x,y,x+2,y+2),'#205782')
 return im
