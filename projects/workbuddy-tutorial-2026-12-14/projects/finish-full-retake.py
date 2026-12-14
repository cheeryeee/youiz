"""Approved prefix + source-time screen edit + focus holes + frame precise restart cuts."""
from pathlib import Path
import json, subprocess as sp, shutil
from PIL import Image,ImageDraw
R=Path(__file__).resolve().parents[1]; O=R/'public/full-retake'; OUT=R/'out'
FIRST=1865; END=12551; N=END-FIRST
CUTS=[(2148,2193),(3888,3962),(5553,5592)]
EVENTS=[
 (74,77.3,'csv-fields',[(70,195,1780,650)],None),
 (79,82.8,'source-time',[(75,195,1770,640)],None),
 (106,110.5,'crosscheck',[(70,195,1780,650)],None),
 (134,137.8,'hardware',[(75,265,1765,710)],None),
 (139,142.9,'system-summary',[(75,195,1770,550)],None),
 (165,169.8,'billing-card',[(55,620,1810,210)],0),
 (171,176.5,'billing-row',[(25,410,1870,260)],None),
 (197,204.5,'four-files',[(75,195,1770,650)],None),
 (206,210.5,'missing-fields',[(70,365,1780,315)],None),
 (219,221.3,'opinion',[(70,275,1780,430)],None),
 (224,227.8,'verbatim',[(70,195,1780,480)],None),
 (229,232.5,'action',[(70,195,1780,660)],None),
 (234,238.1,'example',[(70,195,1780,500)],None),
 (239,241.8,'audio-cost',[(50,800,1810,150)],None),
 (252,254.7,'buddy-account',[(545,0,1250,935)],None),
 (260,264.8,'connector',[],1),
 (266,267.9,'consent',[(655,0,1140,935)],None),
 (269,273.9,'wechat-entry',[(635,140,1060,340)],None),
 (275,278.9,'wechat-condition',[(635,140,1060,340)],2),
 (295.5,299.2,'memory',[(735,100,1090,500)],None),
 (301,305.6,'model-multipliers',[(220,100,865,910)],None),
 (311,314,'model-cost',[(220,100,865,910)],None),
 (335,339.6,'sample-only',[(55,120,1800,515)],None),
 (341,344.6,'formula',[(75,195,1770,580)],None),
 (348,352.7,'candidate',[(75,195,1770,650)],None),
 (356,361,'missing-time',[(70,195,1780,235)],None),
 (365,368.6,'missing-boundaries',[(70,410,1780,350)],None),
 (370,374.3,'verify-number',[(75,195,1770,620)],None),
 (377,382.5,'schedule-check',[(70,195,1780,650)],None),
 (386,389.1,'wechat-check',[(635,140,1060,340)],None),
 (402,406.7,'deliverables',[(75,195,1770,650)],None),
 (409,411,'last-cost',[(50,800,1810,150)],None),
]
def run(args):sp.run(['ffmpeg','-hide_banner','-loglevel','error','-y']+args,check=True,cwd=R)
def stamp(s,sep='.'):
 ms=round(s*1000);return f'{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02}{sep}{ms%1000:03}'
def mapped(t):
 f=round(t*30)
 return (f-sum(max(0,min(f,b)-a) for a,b in CUTS if f>a))/30
def caption_files():
 header=(R/'public/minute/captions.ass').read_text('utf-8-sig').split('Dialogue:')[0]
 cues=json.loads((R/'src/full-retake-captions.json').read_text('utf8'))
 ass=header
 for c in cues:
  ass+=f"Dialogue: 0,{stamp(c['start']-FIRST/30)[:-1]},{stamp(c['end']-FIRST/30)[:-1]},Default,,0,0,0,,{c['text']}\n"
 (O/'captions.ass').write_text(ass,'utf-8-sig')
 # Complete external subtitles include approved prefix and restart-cut adjusted body.
 import re
 allc=[]
 def sec(s):
  a,b,c=s.split(':');return int(a)*3600+int(b)*60+float(c)
 for line in (R/'public/minute/captions.ass').read_text('utf-8-sig').splitlines():
  if line.startswith('Dialogue:'):
   p=line.split(',',9);allc.append(dict(start=sec(p[1]),end=sec(p[2]),text=p[9]))
 for c in cues:
  a=mapped(c['start']);b=mapped(c['end'])
  if b-a>.05:allc.append(dict(start=a,end=b,text=c['text']))
 allc.sort(key=lambda c:c['start'])
 (OUT/'WorkBuddy-screenfocus.srt').write_text('\n\n'.join(f"{i+1}\n{stamp(c['start'],',')} --> {stamp(c['end'],',')}\n{c['text']}" for i,c in enumerate(allc))+'\n','utf-8-sig')
 (R/'projects/full-retake-edit.json').write_text(json.dumps(dict(fps=30,prefixFrames=FIRST,sourceEndFrame=END,cutsSourceFrames=CUTS,voiceFrames=END-sum(b-a for a,b in CUTS),outroFrames=150,focusEvents=EVENTS,captions=allc,chapters=[dict(title=t,start=mapped(s)) for s,t in [(0,'开场与准备'),(62.28,'浏览器操控'),(125,'电脑操控'),(182.14,'录音整理'),(248.88,'六项功能'),(333.28,'内容复盘'),(394.98,'收尾')]]),ensure_ascii=False,indent=2),'utf8')
def overlay():
 P=O/'focus';P.mkdir(exist_ok=True);blank=Image.new('RGBA',(1920,1080));blank.save(P/'blank.png');segments=[];cursor=0
 for start,end,name,holes,card in EVENTS:
  a=round(start*30)-FIRST;b=min(N,round(end*30)-FIRST)
  if a>cursor:segments.append(('blank.png',a-cursor))
  im=Image.new('RGBA',(1920,1080),(0,0,0,160 if holes else 0));d=ImageDraw.Draw(im)
  for x,y,w,h in holes:d.rounded_rectangle((x,y,x+w,y+h),radius=17,fill=(0,0,0,0),outline='#F8C770',width=4)
  if card is not None:im.alpha_composite(Image.open(O/f'glass-{card}.png').convert('RGBA'))
  for i in range(5):
   fade=im.copy();fade.putalpha(im.getchannel('A').point(lambda v,k=(i+1)/5:round(v*k)));f=f'{name}-in-{i}.png';fade.save(P/f);segments.append((f,1))
  f=name+'.png';im.save(P/f);segments.append((f,b-a-10))
  for i in range(5):
   fade=im.copy();fade.putalpha(im.getchannel('A').point(lambda v,k=(4-i)/5:round(v*k)));f=f'{name}-out-{i}.png';fade.save(P/f);segments.append((f,1))
  cursor=b
 if cursor<N:segments.append(('blank.png',N-cursor))
 assert sum(n for _,n in segments)==N
 (P/'overlay.ffconcat').write_text('ffconcat version 1.0\n'+''.join(f"file '{f}'\noption framerate 30\nduration {n/30:.12f}\n" for f,n in segments)+"file 'blank.png'\noption framerate 30\n",'utf8')
 run(['-f','concat','-safe','0','-i',str(P/'overlay.ffconcat'),'-vf','fps=30,format=argb','-frames:v',str(N),'-c:v','qtrle','-threads','2',str(P/'overlay.mov')])
 print('Focus overlay ready',flush=True)
def body():
 shots=json.loads((R/'projects/full-retake-shots.json').read_text('utf8'))
 # Replace the narrow scrolling document with the actual readable name-check excerpt.
 s=shots[27]
 run(['-loop','1','-i',str(R/'public/revision/doc-model.png'),'-an','-vf','scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x15171c,fps=30','-frames:v',str(s['frames']),'-c:v','libx264','-preset','ultrafast','-crf','18','-pix_fmt','yuv420p',str(O/'shot-27-readable.mp4')])
 (O/'shots.txt').write_text(''.join("file '"+str((O/'shot-27-readable.mp4') if s['id']==27 else R/'public'/s['file']).replace('\\','/')+"'\n" for s in shots),'utf8')
 run(['-f','concat','-safe','0','-i',str(O/'shots.txt'),'-c','copy',str(O/'base.mp4')])
 select='*'.join(f'not(between(n,{a-FIRST},{b-FIRST-1}))' for a,b in CUTS)
 filt=f"[0:v][1:v]overlay=0:0:format=auto,ass=public/full-retake/captions.ass:fontsdir=public/minute-fonts,select='{select}',setpts=N/30/TB[v]"
 run(['-reinit_filter','0','-i',str(O/'base.mp4'),'-i',str(O/'focus/overlay.mov'),'-filter_complex_threads','1','-filter_complex',filt,'-map','[v]','-an','-fps_mode','cfr','-r','30','-c:v','libx264','-preset','fast','-threads','4','-crf','18','-pix_fmt','yuv420p',str(O/'body.mp4')])
 check=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','json',str(O/'body.mp4')]))
 assert int(check['streams'][0]['nb_frames'])==N-sum(b-a for a,b in CUTS),check
 print('Body with focus and captions rendered',flush=True)
def finish():
 # Video packet copy preserves approved opening image exactly.
 run(['-i',str(OUT/'WorkBuddy-minute-focus-v2.mp4'),'-an','-c:v','copy',str(O/'prefix.mp4')])
 run(['-i',str(O/'outro.mov'),'-an','-frames:v','150','-c:v','libx264','-preset','fast','-crf','18','-pix_fmt','yuv420p','-r','30',str(O/'outro.mp4')])
 (O/'final-video.txt').write_text(''.join(f"file '{(O/f).as_posix()}'\n" for f in ['prefix.mp4','body.mp4','outro.mp4']),'utf8')
 run(['-f','concat','-safe','0','-i',str(O/'final-video.txt'),'-c:v','copy','-an',str(O/'joined.mp4')])
 # Match preview gain and its original 2048 sample source offset; only restarts removed.
 voice=next(p for p in [R/'public/full-retake/narration.mp3',Path('C:/Users/Administrator/Downloads/12月14日.MP3')] if p.exists())
 keep=[];cur=FIRST
 for a,b in CUTS:keep.append((cur,a));cur=b
 keep.append((cur,END))
 parts=[];labels=[]
 for i,(a,b) in enumerate(keep):
  parts.append(f'[1:a]atrim=start={a/30-2048/48000}:end={b/30-2048/48000},asetpts=PTS-STARTPTS,aresample=48000,alimiter=limit=0.89:level=false:latency=true,volume=0.65[b{i}]');labels.append(f'[b{i}]')
 parts.insert(0,f'[0:a]atrim=duration={FIRST/30},asetpts=PTS-STARTPTS,aresample=48000[p]')
 parts.append('[2:a]atrim=duration=5,asetpts=PTS-STARTPTS,aresample=48000,volume=0.65[o]')
 parts.append('[p]'+''.join(labels)+'[o]'+f'concat=n={len(keep)+2}:v=0:a=1[a]')
 run(['-i',str(OUT/'WorkBuddy-minute-focus-v2.mp4'),'-i',str(voice),'-i',str(O/'outro.mov'),'-filter_complex',';'.join(parts),'-map','[a]','-ar','48000','-ac','2','-c:a','pcm_s24le',str(O/'final-voice.wav')])
 duration=(END-sum(b-a for a,b in CUTS)+150)/30
 run(['-i',str(O/'joined.mp4'),'-i',str(O/'final-voice.wav'),'-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-t',str(duration),'-movflags','+faststart',str(OUT/'WorkBuddy-tutorial-screenfocus-1080p.mp4')])
 print('FINAL',duration,flush=True)
if __name__=='__main__':
 import sys
 modes=sys.argv[1:] or ['captions','overlay','body','finish']
 for m in modes:{'captions':caption_files,'overlay':overlay,'body':body,'finish':finish}[m]()
