from motion import *
import sys
path=sys.argv[1]
frames=[]
for n in range(32):
 t=n/20
 im=backdrop((800,450),True)
 art=Image.new('RGBA',(200,240))
 d=ImageDraw.Draw(art)
 d.polygon([(4,49),(100,0),(196,49),(196,187),(100,239),(4,187)],fill='#fff4cf')
 d.polygon([(100,97),(196,49),(196,187),(100,239)],fill='#edb434')
 d.polygon([(4,49),(100,97),(100,239),(4,187)],fill='#ffce46')
 cutout(im,art,(172,221),240,t,6)
 title(im,(532,165),'IDEA / 01',path,63,t+.05,'white')
 badge(im,(533,285),'WHAT IF?',path,48,t-.35)
 frames.append(im.resize((480,270)))
frames[0].save('preview.gif',save_all=True,append_images=frames[1:],duration=50,loop=0)
