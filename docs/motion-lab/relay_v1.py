import numpy as np,cv2
from functools import lru_cache
@lru_cache(8)
def grid(h,w):
 return np.indices((h,w),dtype=np.float32)[::-1].transpose(1,2,0).copy()
def relay(a,t,kind='push',x=.5,y=.44,strength=.16,black=16):
 if abs(t)>=1:return a
 h,w=a.shape[:2];k=(1-abs(t))**3
 direction=1 if kind=='push' else -1
 z=strength*k*direction*(1 if t<0 else -1)
 X,Y=np.meshgrid(np.linspace(0,1,80,dtype=np.float32),np.linspace(0,1,45,dtype=np.float32))
 def ease(v):
  v=v.clip(0,1);return v*v*(3-2*v)
 mask=ease(X/.24)*ease((1-X)/.24)*ease((Y-.064)/.25)*ease((.84-Y)/.23)
 mask*=1-ease((X-.70)/.13)*ease((.32-Y)/.12)
 delta=np.stack([(x-X)*w,(y-Y)*h],2)*(mask*z)[:,:,None]
 coords=cv2.resize(delta,(w,h))+grid(h,w)
 return cv2.remap(a,coords,None,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
