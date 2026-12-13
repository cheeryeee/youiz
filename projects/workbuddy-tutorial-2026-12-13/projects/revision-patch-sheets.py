import runpy
from PIL import Image,ImageDraw
a=runpy.run_path('projects/revision-finish.py');O=a['O'];ff=a['ff'];patches=a['PATCHES'];ready=[]
for p in patches:
 f=O/('R-'+p['id']+'.mp4')
 if not f.exists() or f.stat().st_size<10000:continue
 try:
  raw=ff('-ss',(p['toFrame']-p['fromFrame'])/60,'-i',f,'-frames:v',1,'-vf','scale=480:270','-f','rawvideo','-pix_fmt','rgb24','-')
  if len(raw)!=480*270*3:continue
  ready.append((p,Image.frombytes('RGB',(480,270),raw)))
 except Exception:continue
for at in range(0,len(ready),16):
 part=ready[at:at+16];sheet=Image.new('RGB',(1920,((len(part)+3)//4)*298),'#080b12');draw=ImageDraw.Draw(sheet)
 for i,(p,im) in enumerate(part):
  x=i%4*480;y=i//4*298;sheet.paste(im,(x,y));draw.text((x+8,y+274),p['id'],fill='white')
 sheet.save(O/f'patch-sheet-{at//16+1}.jpg',quality=95)
print('Inspected patch midpoints',len(ready),flush=True)
