from pathlib import Path
import subprocess as sp,sys,cv2,numpy as np,json
from relay_v1 import relay
label=sys.argv[1] if len(sys.argv)>1 else 'STUDIO'
w,h=768,432
orbit=json.loads(sp.check_output(['node','-e',"const f=require('./orbit-v1.js');console.log(JSON.stringify(Array.from({length:90},(_,i)=>f(i/60,1.46,-1))))"]))
frames=[]
for n in range(180):
 im=np.full((h,w,3),(32,26,22),np.uint8)
 def ink(t,x,y,s):cv2.putText(im,t,(x,y),cv2.FONT_HERSHEY_DUPLEX,s,(235,236,242),2,cv2.LINE_AA)
 if n<90:
  m=orbit[n];p=m['mix'];cx=int(w/2-42*m['dx']);cy=int(h/2+12*m['dy'])
  for j in [1,-1,0]:
   r=int(122-65*p);x=cx+int(j*3*r);y=cy+int(j*3*r*m['roll'])
   cv2.circle(im,(x,y),r,(110,175,238),3,cv2.LINE_AA)
   cv2.circle(im,(x,y),r-10,(53,68,90),-1,cv2.LINE_AA)
   ink(str(j+1),x-17,y+16,1.6)
 else:
  q=n-135
  for j in range(3):
   x=104+195*j
   cv2.rectangle(im,(x,112),(x+169,302),(62,67,74) if q<0 else (67,100,129),-1)
   ink(str(j+1 if q<0 else j+4),x+58,233,2.6)
  im=relay(im,q/29,'pull',.5,.47,.125)
 ink(label,28,43,.78);frames.append(im)
sp.run(['ffmpeg','-loglevel','error','-y','-f','rawvideo','-pix_fmt','bgr24','-s','768x432','-r','60','-i','-','-c:v','libx264','-pix_fmt','yuv420p','preview.mp4'],input=np.array(frames).tobytes(),check=True)
cv2.imwrite('preview.jpg',np.vstack([np.hstack([cv2.resize(frames[j],(320,180)) for j in ii]) for ii in [[0,38,89],[128,135,166]]]))
