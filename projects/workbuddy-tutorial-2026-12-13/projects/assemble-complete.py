"""Final frame/sample exact assembly; reuse verified merger's validation helpers."""
from pathlib import Path
import importlib.util,json,subprocess as sp,shutil,re
import numpy as np
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
spec=importlib.util.spec_from_file_location('merger',ROOT/'projects/merge-through7.py')
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)
m.PARTS=[(ROOT/'out/WorkBuddy-tutorial-through-six-functions-1080p.mp4',10881),(ROOT/'out/WorkBuddy-content-review-1080p.mp4',2385),(ROOT/'out/WorkBuddy-closing-1080p.mp4',764)]
m.TOTAL_FRAMES=sum(n for _,n in m.PARTS);m.TOTAL_SAMPLES=m.TOTAL_FRAMES*1600
m.FINAL=ROOT/'out/WorkBuddy-tutorial-complete-1080p.mp4';m.PENDING=m.FINAL.with_name(m.FINAL.stem+'.pending.mp4')
DEST=Path('C:/Users/Administrator/Downloads/WorkBuddy-完整教程-1080p.mp4')
def encode():
 filters=[];args=[m.FFMPEG,'-hide_banner','-loglevel','error','-y']
 for i,(p,n) in enumerate(m.PARTS):
  args+=['-i',str(p)]
  filters += [f'[{i}:v]trim=end_frame={n},setpts=N/(30*TB),setsar=1[v{i}]',f'[{i}:a]aresample=48000,aformat=sample_fmts=fltp:sample_rates=48000:channel_layouts=stereo,apad=whole_len={n*1600},atrim=end_sample={n*1600},asetpts=N/SR/TB[a{i}]']
 filters += [''.join(f'[v{i}][a{i}]' for i in range(len(m.PARTS)))+f'concat=n={len(m.PARTS)}:v=1:a=1[jv][ja]',f'[jv]fps=30,setpts=N/(30*TB)[v]',f'[ja]atrim=end_sample={m.TOTAL_SAMPLES},asetpts=N/SR/TB[a]']
 args+=['-filter_complex',';'.join(filters),'-map','[v]','-map','[a]','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-fps_mode','cfr','-video_track_timescale','30000','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart','-stats_period','10','-progress','pipe:1','-nostats',str(m.PENDING)]
 proc=sp.Popen(args,stdout=sp.PIPE,text=True,encoding='utf8')
 for line in proc.stdout:
  if line.startswith('out_time='):print(line.strip(),flush=True)
 assert proc.wait()==0
def seams():
 joins=[10881,13266,13880]
 positions=[f+d for f in joins for d in [-30,-2,-1,0,1,30]]
 selector='+'.join(f'eq(n\\,{f})' for f in positions)
 raw=m.ff('-i',m.PENDING,'-an','-vf',f'select={selector},scale=480:270','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','-')
 size=480*270*3;assert len(raw)==size*len(positions)
 sheet=Image.new('RGB',(1440,6*298),'#080b12');d=ImageDraw.Draw(sheet)
 for i,f in enumerate(positions):
  im=Image.frombytes('RGB',(480,270),raw[i*size:(i+1)*size]);x=i%3*480;y=i//3*298;sheet.paste(im,(x,y));d.text((x+8,y+274),f'frame {f} | {f/30:.3f}s',fill='white')
 sheet.save(ROOT/'out/complete-seams.jpg',quality=95)
 return dict(joins=joins,sampledFrames=positions,contactSheet='out/complete-seams.jpg')
def main():
 inputs=[m.validate_tracks(p,n) for p,n in m.PARTS]
 for item,(p,n) in zip(inputs,m.PARTS):item['sha256']=m.digest(p)
 print('Assembling',m.TOTAL_FRAMES,'frames',m.TOTAL_FRAMES/30,'seconds',flush=True)
 encode();out=m.validate_tracks(m.PENDING,m.TOTAL_FRAMES);timeline=m.validate_timeline(m.PENDING);seam=seams()
 audio=np.frombuffer(m.ff('-i',m.PENDING,'-vn','-ar','48000','-ac','2','-f','f32le','-'),dtype='<f4')
 peak=float(20*np.log10(max(float(abs(audio).max()),1e-12)));assert peak<=-1,peak
 m.PENDING.replace(m.FINAL);shutil.copyfile(m.FINAL,DEST);sha=m.digest(m.FINAL);assert m.digest(DEST)==sha
 out.update(file=str(m.FINAL),sha256=sha)
 report=dict(inputs=inputs,output=out,timeline=timeline,seams=seam,downloads=str(DEST),encodedAudioPeakDbfs=peak,originalVoiceSpeed=1,music=False,retiredBadge=False,outroCount=1,outroFrames=150)
 (ROOT/'projects/complete-delivery-audit.json').write_text(json.dumps(report,ensure_ascii=False,indent=2),encoding='utf8')
 print('COMPLETE',str(DEST),sha,flush=True)
if __name__=='__main__':main()
