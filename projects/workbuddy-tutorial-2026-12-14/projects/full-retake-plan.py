"""Source-time plan. First 62.1667s are the user-approved focus preview."""
from pathlib import Path
import subprocess as sp,json
R=Path(__file__).resolve().parents[1];O=R/'public/full-retake';O.mkdir(exist_ok=True)
# Each interval advances the explanation using original screen footage or clearly labeled documents.
S=[
 (62.166667,64.66,'retake/task.mp4'),(64.66,70.28,'revision/task.mp4'),
 (70.28,77.56,'full-retake/csv.png'),(77.56,83.36,'full-retake/sources.png'),
 (83.36,90.9,'retake/result.mp4'),(90.9,96.64,'segment3/browser-settings.mp4'),
 (96.64,102.24,'revision/task.mp4'),(102.24,105.3,'retake/result.mp4'),
 (105.3,110.82,'full-retake/csv.png'),(110.82,118.78,'full-retake/sources.png'),
 (118.78,125,'revision/links.mp4'),(125,132.08,'segment5/ask.mp4'),
 (132.08,138.24,'segment5/windows.mp4'),(138.24,143.3,'full-retake/summary.png'),
 (143.3,147.36,'segment5/submit.mp4'),(147.36,153.68,'segment5/system.mp4'),
 (153.68,157.2,'retake/task.mp4'),(157.2,160.9,'segment5/windows.mp4'),
 (160.9,164,'segment5/complete.png'),(164,170.22,'segment5/bill.png'),
 (170.22,176.96,'segment5/amount.png'),(176.96,179.3,'segment5/complete.png'),
 (179.3,182.14,'full-retake/summary.png'),(182.14,190,'segment6/send.mp4'),
 (190,196.16,'segment6/input.png'),(196.16,204.94,'full-retake/files.png'),
 (204.94,211,'full-retake/unmentioned.png'),(211,215.64,'segment6/scroll.mp4'),
 (215.64,218.44,'revision/doc-model.png'),(218.44,221.52,'full-retake/summary-meaning.png'),
 (221.52,228.26,'full-retake/transcript-point.png'),(228.26,232.84,'full-retake/todo.png'),
 (232.84,238.52,'full-retake/example.png'),(238.52,242.2,'segment6/usage.png'),
 (242.2,246.34,'full-retake/files.png'),(246.34,248.88,'full-retake/summary-meaning.png'),
 (248.88,251.66,'segment7/recording-intro.mp4'),(251.66,255,'full-retake/buddy.mp4'),
 (255,259.16,'full-retake/search.mp4'),(259.16,265.2,'segment7/recording-buddy.mp4'),
 (265.2,268.18,'segment7/recording-consent.mp4'),(268.18,274.68,'full-retake/wechat.mp4'),
 (274.68,279.2,'segment7/recording-wechat.mp4'),(279.2,287.5,'full-retake/schedule.png'),
 (287.5,294.92,'segment7/recording-memory.mp4'),(294.92,299.64,'full-retake/memory.mp4'),
 (299.64,306.1,'segment3/models.mp4'),(306.1,310.88,'full-retake/csv.png'),
 (310.88,314.26,'segment3/models.mp4'),(314.26,326.7,'full-retake/cli.png'),
 (326.7,333.28,'segment7/recording-intro.mp4'),(333.28,340.02,'full-retake/demo.png'),
 (340.02,344.96,'full-retake/rates.png'),(344.96,346.92,'full-retake/review-inputs.png'),
 (346.92,353.16,'full-retake/topics.png'),(353.16,354.68,'full-retake/facts.png'),
 (354.68,369.1,'full-retake/missing.png'),(369.1,374.72,'full-retake/rates.png'),
 (374.72,385,'full-retake/schedule.png'),(385,389.48,'full-retake/wechat.mp4'),
 (389.48,394.98,'full-retake/review-inputs.png'),(394.98,401,'retake/result.mp4'),
 (401,408.56,'full-retake/files.png'),(408.56,411.28,'segment6/usage.png'),
 (411.28,414.7,'full-retake/schedule.png'),(414.7,418.366667,'full-retake/reference.png'),
]
shots=[]
for i,(a,b,file) in enumerate(S):
 begin=round(a*30);end=round(b*30);n=end-begin;src=R/'public'/file;dst=O/f'shot-{i:02}.mp4'
 shots.append(dict(id=i,source=file,fromSource=a,toSource=b,fromFrame=begin,toFrame=end,frames=n,file=dst.relative_to(R/'public').as_posix()))
 if dst.exists():
  info=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=nb_frames','-of','json',str(dst)]))
  if int(info['streams'][0]['nb_frames'])==n:continue
 cmd=['ffmpeg','-v','error','-y']
 if src.suffix=='.png':cmd+=['-loop','1']
 cmd+=['-i',str(src),'-an','-vf','scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2:color=0x15171c,setsar=1,fps=30,tpad=stop_mode=clone:stop_duration=20','-frames:v',str(n),'-c:v','libx264','-preset','ultrafast','-threads','2','-crf','18','-pix_fmt','yuv420p',str(dst)]
 sp.run(cmd,check=True);print(f'{i+1}/{len(S)} {file}',flush=True)
(R/'projects/full-retake-shots.json').write_text(json.dumps(shots,ensure_ascii=False,indent=2),'utf-8')
print('All source shots prepared',flush=True)
