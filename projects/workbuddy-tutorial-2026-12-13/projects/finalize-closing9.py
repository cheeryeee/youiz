from pathlib import Path
import subprocess as sp,json,hashlib,shutil
import numpy as np
R=Path(__file__).resolve().parents[1];original=R/'out/WorkBuddy-closing-1080p.mp4';pending=R/'out/WorkBuddy-closing-exact.pending.mp4'
sp.run(['ffmpeg','-v','error','-y','-i',str(original),'-i',str(R/'public/closing9/mix.wav'),'-map','0:v','-map','1:a','-af','apad=whole_len=1222400,atrim=end_sample=1222400,asetpts=N/SR/TB','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart',str(pending)],check=True)
meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(pending)]));v,a=meta['streams'][:2]
assert (v['width'],v['height'],v['avg_frame_rate'],int(v['nb_frames']))==(1920,1080,'30/1',764)
assert a['codec_name']=='aac' and abs(float(a['duration'])-764/30)<.002
pcm=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',str(pending),'-vn','-ar','48000','-ac','2','-f','f32le','-']),dtype='<f4');peak=20*np.log10(max(abs(pcm).max(),1e-12));assert peak<=-1
sp.run(['ffmpeg','-v','error','-xerror','-i',str(pending),'-f','null','NUL'],check=True)
pending.replace(original);dest=Path('C:/Users/Administrator/Downloads/WorkBuddy-收尾和固定片尾-1080p.mp4');shutil.copyfile(original,dest)
report=dict(frames=764,duration=764/30,audioDuration=float(a['duration']),sampleRate=int(a['sample_rate']),encodedPeakDbfs=float(peak),fullDecode=True,sha256=hashlib.sha256(original.read_bytes()).hexdigest())
(R/'projects/closing9-delivery-audit.json').write_text(json.dumps(report,indent=2),encoding='utf8');print(report)
