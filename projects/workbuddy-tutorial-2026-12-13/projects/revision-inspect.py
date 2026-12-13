from pathlib import Path
import subprocess as sp,json
from PIL import Image,ImageDraw
ROOT=Path(__file__).resolve().parents[1]
D=Path('D:/youiz-materials/videos')
sources={
 'browser':D/'MAT-20261212-workbuddy-browser-research-demo.mp4',
 'desktop':ROOT/'public/segment5/ask.mp4', 'documents':ROOT/'public/segment6/scroll.mp4',
 'functions':D/'MAT-20261213-workbuddy-settings-source.mp4',
}
for key,p in sources.items():
 info=json.loads(sp.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(p)]))
 duration=float(info['format']['duration']);v=next(s for s in info['streams'] if s['codec_type']=='video')
 times=[round((duration-.2)*i/14,2) for i in range(15)]
 sheet=Image.new('RGB',(1440,5*300),'#080b12');draw=ImageDraw.Draw(sheet)
 for i,t in enumerate(times):
  raw=sp.check_output(['ffmpeg','-v','error','-ss',str(t),'-i',str(p),'-frames:v','1','-vf','scale=480:270:force_original_aspect_ratio=decrease,pad=480:270:(ow-iw)/2:(oh-ih)/2','-f','rawvideo','-pix_fmt','rgb24','-'])
  im=Image.frombytes('RGB',(480,270),raw);x=i%3*480;y=i//3*300;sheet.paste(im,(x,y));draw.text((x+8,y+274),f'{key} {t:.2f}s',fill='white')
 sheet.save(ROOT/f'out/revision-source-{key}.jpg',quality=90)
 print(key,p.name,duration,v['width'],v['height'],flush=True)
