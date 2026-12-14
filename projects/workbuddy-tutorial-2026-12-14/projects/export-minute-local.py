from pathlib import Path
import json,re,subprocess as sp
from fontTools.ttLib import TTFont
r=Path(__file__).resolve().parents[1]; out=r/'out'; work=r/'public/minute'
font=TTFont(r/'public/fonts/smiley-sans/SmileySans-Oblique.ttf.woff2'); font.flavor=None; font.save(work/'SmileySans.ttf')
src=(r/'src/MinutePreview.tsx').read_text('utf-8')
pattern=r"\[([0-9.]+),([0-9./]+),'([^']+)'\]"
rows=re.findall(pattern,src)
def stamp(s):
 cs=round(s*100); return f'{cs//360000}:{cs//6000%60:02}:{cs//100%60:02}.{cs%100:02}'
ass='''[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 2
[V4+ Styles]
Format: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding
Style: Default,Smiley Sans Oblique,54,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,1.08,0,1,2,3,2,100,100,50,1
[Events]
Format: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text
'''
for start,end,text in rows:
 stop=1865/30 if '/' in end else float(end)
 ass+=f'Dialogue: 0,{stamp(float(start))},{stamp(stop)},Default,,0,0,0,,{text}\n'
(work/'captions.ass').write_text(ass,'utf-8-sig')
shots=json.loads((r/'src/minute-shots.json').read_text('utf-8'))
files=[out/'WorkBuddy-new-audio-01-opening.mp4']+[r/'public'/s['file'] for s in shots]
# Normalize the already approved opening to the same video-only stream as the prepared shots.
sp.run(['ffmpeg','-v','error','-y','-i',str(files[0]),'-an','-frames:v','273','-c:v','libx264','-preset','ultrafast','-crf','18','-pix_fmt','yuv420p',str(work/'prefix.mp4')],check=True)
files[0]=work/'prefix.mp4'
(work/'concat.txt').write_text(''.join("file '"+str(f).replace('\\','/')+"'\n" for f in files),'utf-8')
sp.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',str(work/'concat.txt'),'-c','copy',str(work/'base.mp4')],check=True)
print('Screen recordings joined',flush=True)
# Preserve approved native opening effects and the same 2048-sample AAC alignment.
sp.run(['ffmpeg','-v','error','-y','-i',str(out/'WorkBuddy-new-audio-01-opening.mp4'),'-ss',str(9.1-2048/48000),'-i',r'C:/Users/Administrator/Downloads/12月14日.MP3','-filter_complex','[0:a]atrim=duration=9.1,asetpts=PTS-STARTPTS[a];[1:a]atrim=duration=53.066667,asetpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=0:a=1[out]','-map','[out]','-ar','48000','-c:a','pcm_s24le',str(work/'full-voice.wav')],check=True)
fonts=r/'public/minute-fonts'; fonts.mkdir(exist_ok=True)
import shutil
shutil.copy2(work/'SmileySans.ttf',fonts/'SmileySans.ttf')
sp.run(['ffmpeg','-v','error','-y','-i',str(work/'base.mp4'),'-i',str(work/'full-voice.wav'),'-vf','ass=public/minute/captions.ass:fontsdir=public/minute-fonts','-af','alimiter=limit=0.89:level=false:latency=true','-frames:v','1865','-c:v','libx264','-preset','fast','-threads','2','-crf','18','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart',str(out/'WorkBuddy-new-audio-minute-preview.mp4')],check=True,cwd=r)
print('Minute export complete',flush=True)
