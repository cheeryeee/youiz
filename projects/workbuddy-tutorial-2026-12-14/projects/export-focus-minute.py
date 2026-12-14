"""Real footage remains visible inside transparent focus holes; library cards sit above it."""
from pathlib import Path
from PIL import Image,ImageDraw
import subprocess as sp,json
R=Path(__file__).resolve().parents[1]; O=R/'public/minute-focus'; O.mkdir(exist_ok=True)
GOLD='#F8C770'; TOTAL=1865
events=[
 (17.8,19.22,'directory',[(635,123,185,225),(1490,995,175,54)],None,'rect'),
 (20.28,23.06,'requirements-1',[(985,390,925,330)],0,'rect'),
 (23.06,23.92,'requirements-2',[(985,390,925,330)],1,'rect'),
 (23.92,25.58,'requirements-3',[(985,390,925,330)],2,'rect'),
 (25.58,26.88,'requirements-4',[(985,390,925,330)],3,'rect'),
 (27.1,33.68,'instruction',[(228,132,1545,335)],None,'rect'),
 (39.1,40.54,'extension',[(545,478,1298,139)],None,'rect'),
 (40.54,42.0,'switch',[(1703,86,166,145)],None,'ellipse'),
 (46,50.7,'computer-access',[(328,460,1167,387)],None,'rect'),
 (51.2,56.6,'model-cost',[(212,90,878,835)],None,'rect'),
 (57.1,59.52,'elapsed',[(53,448,425,86)],None,'rect'),
 (59.6,62.16,'usage',[(884,673,815,99)],None,'rect'),
]
blank=Image.new('RGBA',(1920,1080)); blank.save(O/'blank.png')
segments=[]; cursor=0
for start,end,name,holes,card,shape in events:
 a=round(start*30); b=min(TOTAL,round(end*30))
 if a>cursor:segments.append(('blank.png',a-cursor))
 im=Image.new('RGBA',(1920,1080),(0,0,0,160)); d=ImageDraw.Draw(im)
 for x,y,w,h in holes:
  box=(x,y,x+w,y+h)
  if shape=='ellipse':
   d.ellipse(box,fill=(0,0,0,0),outline=GOLD,width=4)
  else:d.rounded_rectangle(box,radius=17,fill=(0,0,0,0),outline=GOLD,width=4)
 if card is not None:im.alpha_composite(Image.open(O/f'cards-{card}.png').convert('RGBA'))
 # First/last focus frame fades; consecutive requirement states retain the backdrop.
 fade_in=not name.startswith('requirements-') or card==0
 fade_out=not name.startswith('requirements-') or card==3
 fi=5 if fade_in else 0; fo=5 if fade_out else 0
 for i in range(fi):
  frame=im.copy();frame.putalpha(frame.getchannel('A').point(lambda v,k=(i+1)/5:round(v*k)))
  fname=f'{name}-in-{i}.png';frame.save(O/fname);segments.append((fname,1))
 fname=f'{name}.png';im.save(O/fname);segments.append((fname,b-a-fi-fo))
 for i in range(fo):
  frame=im.copy();frame.putalpha(frame.getchannel('A').point(lambda v,k=(4-i)/5:round(v*k)))
  fname=f'{name}-out-{i}.png';frame.save(O/fname);segments.append((fname,1))
 cursor=b
if cursor<TOTAL:segments.append(('blank.png',TOTAL-cursor))
assert sum(n for _,n in segments)==TOTAL
concat='ffconcat version 1.0\n'
for file,n in segments:concat+=f"file '{file}'\noption framerate 30\nduration {n/30:.12f}\n"
concat+="file 'blank.png'\noption framerate 30\n"
(O/'overlay.ffconcat').write_text(concat,'utf-8')
(R/'projects/minute-focus-map.json').write_text(json.dumps(events,ensure_ascii=False,indent=2),'utf-8')
print('Focus masks and library card states prepared',flush=True)
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(O/'overlay.ffconcat'),'-vf','fps=30,format=argb','-frames:v',str(TOTAL),'-c:v','qtrle','-threads','2',str(O/'overlay.mov')],check=True)
print('Transparent focus overlay ready',flush=True)
sp.run(['ffmpeg','-v','error','-y','-i',str(R/'public/minute/base.mp4'),'-i',str(O/'overlay.mov'),'-i',str(R/'out/WorkBuddy-new-audio-minute-preview.mp4'),'-filter_complex_threads','1','-filter_complex','[0:v][1:v]overlay=0:0:format=auto,ass=public/minute/captions.ass:fontsdir=public/minute-fonts[v]','-map','[v]','-map','2:a','-frames:v',str(TOTAL),'-c:v','libx264','-preset','fast','-threads','2','-crf','18','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart',str(R/'out/WorkBuddy-minute-focus-v2.mp4')],cwd=R,check=True)
print('Focus version exported',flush=True)
