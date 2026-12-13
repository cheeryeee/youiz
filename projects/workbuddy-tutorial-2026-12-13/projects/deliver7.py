from pathlib import Path
import json,shutil,subprocess
o=Path('out')
f=o/'WorkBuddy-six-tools-v2.mp4'
d=Path('C:/Users/Administrator/Downloads/WorkBuddy-第七段-六项功能-1080p.mp4')
for dest in [d,o/'WorkBuddy-segment7-1080p.mp4']:
 shutil.copyfile(f,dest)
 assert dest.read_bytes()==f.read_bytes()
subprocess.run(['ffmpeg','-v','error','-y','-ss','2','-i',str(f),'-frames:v','1','out/poster7.jpg'],check=True)
p=o/'index.html'
h,r=p.read_text(encoding='utf8').split('const variants=',1)
j,r=r.split(';\nconst requested=',1)
v=json.loads(j)
v['segment7'].update(src=f.name,duration='1 分 43.5 秒',poster='poster7.jpg',note='微信助理、记忆和模型使用实录，其余用途用动画示例讲解。')
h=h.replace('<nav>','<nav><a href="?view=segment7&v=11">六项功能</a>')
p.write_text((h+'const variants='+json.dumps(v,ensure_ascii=False)+';\nconst requested='+r).replace('v=10','v=11'),encoding='utf8')
print(d,d.stat().st_size)
