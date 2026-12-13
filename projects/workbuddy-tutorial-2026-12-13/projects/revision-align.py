import runpy
import numpy as np
from scipy.signal import correlate,correlation_lags
a=runpy.run_path('projects/revision-finish.py');pcm=a['pcm'];R=a['R'];old=pcm(a['OLD'],a['N']);cursor=0
for file,n in [('narration.mp3',614),('segment2-narration.wav',246),('segment3-narration.wav',1139),('segment4-narration.wav',1786),('segment5/voice.wav',1732),('segment6/voice.wav',2260),('segment7/voice.wav',3104),('review8/voice.wav',2385),('closing9/voice.wav',614)]:
 v=pcm(R/'public'/file,n*1600);b=old[cursor:cursor+n*1600];x=v.mean(axis=1)[::4];y=b.mean(axis=1)[::4];c=correlate(y,x,method='fft');lags=correlation_lags(len(y),len(x));mask=abs(lags)<4800;lag=int(lags[mask][np.argmax(c[mask])])*4
 shifted=np.roll(v,lag,axis=0);corr=float(np.corrcoef(shifted.ravel()[::24],b.ravel()[::24])[0,1]);gain=float(np.sum(shifted.astype('float64')*b)/np.sum(shifted.astype('float64')**2));print(file,'lag',lag,'corr',corr,'gain',gain,flush=True);cursor+=n*1600
