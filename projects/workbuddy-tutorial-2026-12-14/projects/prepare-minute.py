import json, subprocess
from pathlib import Path
R=Path(__file__).resolve().parents[1]
O=R/'public'/'minute'; O.mkdir(exist_ok=True)
shots=[
 (9.1,10.92,'segment2/media.mp4'),
 (10.92,13.18,'segment2/create.mp4'),
 (13.18,14.52,'segment2/name.mp4'),
 (14.52,16.58,'segment2/media.mp4'),
 (16.58,17.62,'segment2/menu.mp4'),
 (17.62,19.22,'segment2/picker.mp4'),
 (19.22,26.88,'retake/task.mp4'),
 (26.88,33.68,'segment3/instruction.png'),
 (33.68,36.52,'retake/task.mp4'),
 (36.52,39.1,'segment3/browser-settings.mp4'),
 (39.1,40.54,'segment3/browser-installed.png'),
 (40.54,42.14,'segment3/browser-enable.mp4'),
 (42.14,45.56,'segment3/browser-installed.png'),
 (45.56,50.82,'revision/access-entry.mp4'),
 (50.82,56.98,'segment3/models.mp4'),
 (56.98,59.52,'segment3/elapsed.png'),
 (59.52,1865/30,'segment3/usage.png'),
]
rows=[]
for i,(start,end,file) in enumerate(shots):
 frames=round(end*30)-round(start*30)
 src=R/'public'/file; dst=O/f'{i:02}.mp4'
 filt='scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x15171c,setsar=1,fps=30,tpad=stop_mode=clone:stop_duration=12'
 cmd=['ffmpeg','-v','error','-y']
 if src.suffix=='.png': cmd+=['-loop','1']
 cmd+=['-i',str(src),'-an','-vf',filt,'-frames:v',str(frames),'-c:v','libx264','-preset','ultrafast','-crf','18','-pix_fmt','yuv420p',str(dst)]
 subprocess.run(cmd,check=True)
 rows.append({'from':round(start*30),'frames':frames,'file':f'minute/{i:02}.mp4','source':file})
 print(f'{i+1}/{len(shots)} {file}',flush=True)
(R/'src/minute-shots.json').write_text(json.dumps(rows,indent=2),encoding='utf-8')
subprocess.run(['ffmpeg','-v','error','-y','-ss','9.1','-i',r'C:/Users/Administrator/Downloads/12月14日.MP3','-t',str(1865/30-9.1),'-ar','48000','-c:a','pcm_s24le',str(O/'voice.wav')],check=True)
