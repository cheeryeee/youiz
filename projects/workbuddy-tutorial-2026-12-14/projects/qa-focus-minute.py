from pathlib import Path
import subprocess as sp,json,shutil
import numpy as np
R=Path(__file__).resolve().parents[1]; V=R/'out/WorkBuddy-minute-focus-v2.mp4'
p=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(V)]))
s=next(s for s in p['streams'] if s['codec_type']=='video')
assert (s['width'],s['height'],int(s['nb_frames']),s['r_frame_rate'])==(1920,1080,1865,'30/1')
sp.run(['ffmpeg','-v','error','-i',str(V),'-f','null','-'],check=True)
def audio(path):return sp.check_output(['ffmpeg','-v','error','-i',str(path),'-vn','-ac','1','-ar','16000','-f','f32le','-'])
a=np.frombuffer(audio(V),np.float32);b=np.frombuffer(audio(R/'out/WorkBuddy-new-audio-minute-preview.mp4'),np.float32)
n=min(len(a),len(b));corr=float(np.corrcoef(a[:n],b[:n])[0,1]);assert corr>.9999,('Audio changed',corr)
def frame(path,at):return np.frombuffer(sp.check_output(['ffmpeg','-v','error','-ss',str(at),'-i',str(path),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-']),np.uint8).reshape(1080,1920,3).astype(float)
base=frame(R/'public/minute/base.mp4',41.3); final=frame(V,41.3)
target=(slice(120,170),slice(1760,1810)); outer=(slice(350,600),slice(600,1000))
target_error=float(np.abs(base[target]-final[target]).mean()); dark_ratio=float(final[outer].mean()/base[outer].mean())
assert target_error<12,(target_error,'Focus region dimmed')
assert dark_ratio<.6,(dark_ratio,'Surrounding region not dimmed')
preview=R.parent/'projects/voice-retake-20261214/preview'
shutil.copy2(V,preview/'minute-focus.mp4')
shutil.copy2(V,Path('C:/Users/Administrator/Downloads/WorkBuddy-一分钟预览-重点聚焦版.mp4'))
for t,label in [(24.5,'card'),(41.3,'switch'),(60.4,'usage')]:sp.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(V),'-frames:v','1',str(R/f'out/focus-final-{label}.jpg')],check=True)
shutil.copy2(R/'out/focus-final-card.jpg',preview/'focus-poster.jpg')
page='''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WorkBuddy 重点聚焦版</title><style>body{margin:0;background:#14161b;color:#eee;font:16px system-ui;padding:24px}main{max-width:1200px;margin:auto}video{width:100%;max-height:80vh;background:#000}a{color:#f8c770}h1{font-size:24px}</style><main><h1>WorkBuddy · 一分钟重点聚焦版</h1><p>周围压暗 · 重点区域保持原亮度 · 库内卡片叠在实录上</p><video controls preload="metadata" poster="focus-poster.jpg" src="minute-focus.mp4"></video><p><a href="minute-focus.mp4" download="WorkBuddy-一分钟预览-重点聚焦版.mp4">下载重点聚焦版 MP4</a> · <a href="minute.html">查看上一版</a></p></main></html>'''
(preview/'minute-focus.html').write_text(page,'utf-8')
qa={'duration':p['format']['duration'],'frames':1865,'fullDecode':'passed','audioUnchanged':True,'focusTargetMeanPixelError':target_error,'surroundingBrightnessRatio':dark_ratio,'nativeLibraryCards':'UI-ChromeCard','note':'Focus rectangles and oval reveal actual source pixels; no synthetic UI states'}
(R/'projects/minute-focus-qa.json').write_text(json.dumps(qa,indent=2),'utf-8')
print(json.dumps(qa),flush=True)
