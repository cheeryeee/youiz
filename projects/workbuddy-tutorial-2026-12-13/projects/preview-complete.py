from pathlib import Path
import json,re,shutil
R=Path(__file__).resolve().parents[1];p=R/'out/index.html'
assert (R/'out/WorkBuddy-tutorial-complete-1080p.mp4').is_file()
head,tail=p.read_text(encoding='utf8').split('const variants=',1);data,rest=tail.split(';\nconst requested=',1);v=json.loads(data)
v.setdefault('throughSixFunctions',dict(v['tutorial']))
v['tutorial']=dict(src='WorkBuddy-tutorial-complete-1080p.mp4',download='WorkBuddy-完整教程-1080p.mp4',title='WorkBuddy 完整教程',duration='7 分 47.7 秒',poster='poster-v2.jpg',note='完整包含开场 准备 浏览器操控 电脑操控 录音转文档 六项功能 内容复盘 收尾和固定片尾  原声口播和轻音效  字幕无标点')
v['review']=dict(src='WorkBuddy-content-review-1080p.mp4',download='WorkBuddy-内容复盘-1080p.mp4',title='内容复盘与下周选题',duration='1 分 19.5 秒',poster='poster8.jpg',note='三条样例数据以演示图解呈现')
v['closing']=dict(src='WorkBuddy-closing-1080p.mp4',download='WorkBuddy-收尾和固定片尾-1080p.mp4',title='收尾和固定片尾',duration='25.5 秒',poster='closing9-first5-check.jpg',note='原声收尾后接一次库内5秒固定片尾')
p.write_text(re.sub(r'v=\d+','v=15',head+'const variants='+json.dumps(v,ensure_ascii=False)+';\nconst requested='+rest),encoding='utf8')
print('Preview updated v15')
