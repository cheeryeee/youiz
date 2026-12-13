"""Exact frame patches and narration-relative music; retain old mix outside patches."""
from pathlib import Path
import subprocess as sp, json, re, shutil, hashlib, sys, importlib.util
import numpy as np
from scipy.ndimage import minimum_filter1d, gaussian_filter1d
from PIL import Image,ImageDraw
R=Path(__file__).resolve().parents[1]; O=R/'out/revision'; O.mkdir(exist_ok=True)
OLD=R/'out/WorkBuddy-tutorial-complete-1080p.mp4'
FINAL=R/'out/WorkBuddy-tutorial-revised-1080p.mp4'
MUSIC=Path('C:/Users/Administrator/Downloads/Audiio_Damian-Heat_Damian-Heat_Ain-t-Gonna-Stop-Me_Instrumental_high.mp3')
N=14030*1600; RATE=48000
PATCHES=[dict(id=a,fromFrame=int(b),toFrame=int(c),kind=d) for a,b,c,d in re.findall(r"id:'([^']+)',from:(\d+),to:(\d+),kind:'([^']+)'",(R/'src/Revision.tsx').read_text(encoding='utf8'))]
def ff(*args):return sp.check_output(['ffmpeg','-v','error','-y',*map(str,args)],stderr=sp.PIPE)
def probe(p):return json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(p)]))
def pcm(p,n=None):
 a=np.frombuffer(ff('-i',p,'-vn','-ar',RATE,'-ac',2,'-f','f32le','-'),dtype='<f4').reshape(-1,2).copy()
 if n is not None:a=np.pad(a,((0,max(0,n-len(a))),(0,0)))[:n]
 return a
def db(a):return float(20*np.log10(max(float(np.sqrt(np.mean(a.astype('float64')**2))),1e-12)))
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def save(p,a):
 sp.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(RATE),'-ac','2','-i','-','-c:a','pcm_f32le',str(p)],input=a.astype('<f4').tobytes(),check=True)
def base():
 old=pcm(OLD,N);voice=np.zeros_like(old);cursor=0;gains=[]
 parts=[('narration.mp3',614),('segment2-narration.wav',246),('segment3-narration.wav',1139),('segment4-narration.wav',1786),('segment5/voice.wav',1732),('segment6/voice.wav',2260),('segment7/voice.wav',3104),('review8/voice.wav',2385),('closing9/voice.wav',614)]
 for file,frames in parts:
  count=frames*1600;a=pcm(R/'public'/file,count);b=old[cursor:cursor+count]
  # Verified original master has a 2048-sample encoder delay through segment 6.
  # Preserve that established timing instead of shifting the new scenes' speech.
  lag=2048 if cursor<7777*1600 else 0
  if lag:a=np.pad(a,((lag,0),(0,0)))[:count]
  # Estimate the actual previous master gain, with effects as the small residual.
  g=float(np.sum(a.astype('float64')*b)/max(np.sum(a.astype('float64')**2),1e-12))
  corr=float(np.corrcoef(a.ravel()[::24],b.ravel()[::24])[0,1]);assert corr>.96,(file,corr)
  voice[cursor:cursor+count]=a*g
  gains.append(dict(file=file,fromFrame=cursor//1600,frames=frames,gain=g,correlation=corr,preservedMasterDelaySamples=lag))
  cursor+=count
 assert cursor==13880*1600
 np.save(O/'voice.npy',voice);np.save(O/'old-audio.npy',old)
 (R/'projects/revision-voice-audit.json').write_text(json.dumps(gains,indent=2),encoding='utf8')
 print('Voice base prepared',gains,flush=True)
def mix():
 voice=np.load(O/'voice.npy');result=np.load(O/'old-audio.npy');effectsReport=[]
 for p in PATCHES:
  f=O/('R-'+p['id']+'.mp4');a=p['fromFrame']*1600;b=p['toFrame']*1600;n=b-a
  meta=probe(f);assert int(next(s for s in meta['streams'] if s['codec_type']=='video')['nb_frames'])==p['toFrame']-p['fromFrame']
  s=pcm(f,n) if any(t['codec_type']=='audio' for t in meta['streams']) else np.zeros((n,2),dtype='float32')
  if p['id']=='review-requirements':
   # Orbit has no native sound owner; these are its only three cues.
   for frame,sound in [(0,'soft-card'),(10,'text-tap'),(60,'text-air')]:
    cue=pcm(R/'public/sfx'/('card-'+sound+'.wav'));start=frame*1600;count=min(len(cue),n-start);s[start:start+count]+=cue[:count]*.045
  # Calibrate the loudest active 200ms cue window below local narration.
  block=9600; windows=[]; vv=voice[a:b]
  for i in range(0,n,block):
   v=db(vv[i:i+block]);e=db(s[i:i+block]);
   if e>-100:windows.append((v,e))
  if windows:
   reference=db(vv);ceiling=min((v if v>-40 else reference)-18-e for v,e in windows)
   gain=min(32.,10**(ceiling/20));s*=gain
   peak=float(abs(s).max());s*=min(1.,10**(-24/20)/max(peak,1e-12))
  else:gain=0
  # Replace old card sounds, preserving exact narration timing and level.
  result[a:b]=vv+s
  effectsReport.append(dict(id=p['id'],gain=gain,voiceRmsDbfs=db(vv),sfxRmsDbfs=db(s),peakDbfs=float(20*np.log10(max(float(abs(s).max()),1e-12)))))
 musicSource=pcm(MUSIC);music=np.zeros((N,2),dtype='float32');overlap=RATE*2;pos=0
 while pos<N:
  count=min(len(musicSource),N-pos);piece=musicSource[:count].copy()
  if pos>0:
   fade=min(overlap,count);t=np.linspace(0,1,fade,dtype='float32')[:,None]
   music[pos:pos+fade]*=1-t;piece[:fade]*=t
  music[pos:pos+count]+=piece
  pos+=len(musicSource)-overlap
 # 250ms windows. Constant quiet bed, duck further around soft speech.
 B=12000;pad=(-N)%B
 vr=np.sqrt(np.mean(np.pad(voice,((0,pad),(0,0))).reshape(-1,B,2).astype('float64')**2,axis=(1,2)))
 mr=np.sqrt(np.mean(np.pad(music,((0,pad),(0,0))).reshape(-1,B,2).astype('float64')**2,axis=(1,2)))
 active=vr>10**(-40/20);ref=float(np.median(vr[active]));basegain=ref*10**(-24/20)/np.percentile(mr,80)
 limits=np.where(active,vr*10**(-23/20)/np.maximum(mr,1e-9),basegain)
 gains=minimum_filter1d(np.minimum(basegain,limits),size=5,mode='nearest')
 gains=np.minimum(gains,gaussian_filter1d(gains,1))
 # Adjacent minimum protects speech starts while linear gain changes avoid clicks.
 gsample=np.interp(np.arange(N),np.arange(len(gains))*B+B/2,gains).astype('float32')
 music*=gsample[:,None];del gsample
 music[:RATE*2]*=np.linspace(0,1,RATE*2,dtype='float32')[:,None]
 music[-RATE*5:]*=np.linspace(1,0,RATE*5,dtype='float32')[:,None]
 margins=[]
 for i,v in enumerate(vr):
  if active[i]:margins.append(20*np.log10(max(v,1e-12))-db(music[i*B:min((i+1)*B,N)]))
 result+=music;peak=float(abs(result).max());master=min(1.,10**(-1.6/20)/peak);result*=master
 save(O/'mix.wav',result)
 report=dict(musicFile=MUSIC.name,musicSha256=sha(MUSIC),musicLoopCrossfadeSeconds=2,musicFadeInSeconds=2,musicFadeOutSeconds=5,musicBaseGain=basegain,minimumVoiceMusicMarginDb=float(min(margins)),medianVoiceMusicMarginDb=float(np.median(margins)),masterGain=master,preEncodePeakDbfs=float(20*np.log10(max(float(abs(result).max()),1e-12))),samples=N,voiceSpeed=1,patches=effectsReport)
 assert report['minimumVoiceMusicMarginDb']>=20,report['minimumVoiceMusicMarginDb']
 (R/'projects/revision-audio-audit.json').write_text(json.dumps(report,indent=2),encoding='utf8')
 print('Mix complete', {k:v for k,v in report.items() if k!='patches'},flush=True)
def video():
 spans=[];cursor=0
 for p in PATCHES:
  if cursor<p['fromFrame']:spans.append(dict(source=str(OLD),start=cursor,frames=p['fromFrame']-cursor,id=f'old-{cursor}'))
  spans.append(dict(source=str(O/('R-'+p['id']+'.mp4')),start=0,frames=p['toFrame']-p['fromFrame'],id=p['id']))
  cursor=p['toFrame']
 if cursor<14030:spans.append(dict(source=str(OLD),start=cursor,frames=14030-cursor,id=f'old-{cursor}'))
 for i,s in enumerate(spans):
  target=O/f'span-{i:03}.mp4';s['normalized']=str(target)
  if target.exists():continue
  if not Path(s['source']).exists():continue
  # Seek by time then reset every timestamp and use a shared H264 timebase.
  ff('-ss',s['start']/30,'-i',s['source'],'-an','-vf','setpts=N/(30*TB),setsar=1','-frames:v',s['frames'],'-r',30,'-c:v','libx264','-threads',2,'-preset','fast','-crf',18,'-pix_fmt','yuv420p','-video_track_timescale',30000,target)
  assert int(probe(target)['streams'][0]['nb_frames'])==s['frames'],s
  print('Normalized',i+1,'/',len(spans),s['id'],flush=True)
 if not all(Path(s['normalized']).exists() for s in spans):
  print('Available spans normalized; remaining renders pending',flush=True);return
 # MP4 movie duration defaults to milliseconds. Explicit cumulative rounded
 # microsecond durations prevent that rounding from accumulating at 69 joins.
 lines=[];frame=0
 for s in spans:
  durationUs=round((frame+s['frames'])*1000000/30)-round(frame*1000000/30)
  lines.append("file '"+s['normalized'].replace('\\','/')+f"'\nduration {durationUs/1000000:.6f}\n");frame+=s['frames']
 listing=O/'concat.txt';listing.write_text(''.join(lines),encoding='utf8')
 ff('-f','concat','-safe',0,'-i',listing,'-an','-c:v','copy','-video_track_timescale',30000,O/'picture.mp4')
 (R/'projects/revision-spans.json').write_text(json.dumps(spans,indent=2),encoding='utf8')
def mux():
 ff('-i',O/'picture.mp4','-i',O/'mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-ar',RATE,'-ac',2,'-movflags','+faststart',FINAL)
 spec=importlib.util.spec_from_file_location('merger',R/'projects/merge-through7.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);m.TOTAL_FRAMES=14030;m.TOTAL_SAMPLES=N
 track=m.validate_tracks(FINAL,14030);timeline=m.validate_timeline(FINAL);a=pcm(FINAL);peak=float(20*np.log10(max(float(abs(a).max()),1e-12)));assert peak<=-1,peak
 report=dict(output=track,timeline=timeline,sha256=sha(FINAL),bytes=FINAL.stat().st_size,encodedPeakDbfs=peak,patches=PATCHES,music=True)
 (R/'projects/revision-delivery-audit.json').write_text(json.dumps(report,indent=2),encoding='utf8')
 dest=Path('C:/Users/Administrator/Downloads/WorkBuddy-完整教程-1080p-修订版.mp4');shutil.copyfile(FINAL,dest)
 print('DELIVERED',dest,report['sha256'],flush=True)
def sheets():
 positions=sorted(set([max(0,p['fromFrame']+d) for p in PATCHES for d in [-1,0]]+[p['fromFrame']+(p['toFrame']-p['fromFrame'])//2 for p in PATCHES]+[p['toFrame']-1 for p in PATCHES]))
 def selection(ps):
  if len(ps)==1:return f'eq(n\\,{ps[0]})'
  mid=len(ps)//2;return '('+selection(ps[:mid])+'+'+selection(ps[mid:])+')'
 sel=selection(positions)
 raw=ff('-i',FINAL,'-an','-vf',f'select={sel},scale=480:270','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-');size=480*270*3;assert len(raw)==len(positions)*size
 for chunk in range(0,len(positions),24):
  ps=positions[chunk:chunk+24];sheet=Image.new('RGB',(1920,((len(ps)+3)//4)*298),'#080b12');d=ImageDraw.Draw(sheet)
  for j,f in enumerate(ps):
   k=chunk+j;im=Image.frombytes('RGB',(480,270),raw[k*size:(k+1)*size]);x=j%4*480;y=j//4*298;sheet.paste(im,(x,y));d.text((x+8,y+275),f'frame {f} | {f/30:.2f}s',fill='white')
  sheet.save(O/f'quality-{chunk//24+1}.jpg',quality=92)
 print('Quality sheets complete',len(positions),flush=True)
if __name__=='__main__':
 for action in sys.argv[1:]:globals()[action]()
