from pathlib import Path
import re,json
p=Path("out/index.html")
s=p.read_text(encoding="utf8")
m=re.search(r"const variants=(.*?);\nconst requested=",s)
v=json.loads(m.group(1))
v["segment7"]={"src":"WorkBuddy-segment7-1080p.mp4","download":"WorkBuddy-第七段-六项功能-1080p.mp4","title":"六项功能：按需打开并核对结果","duration":"3 分 3 秒","poster":"poster-v2.jpg","note":"使用 2026-12-13 录屏与 6音频.MP3 原声，六项入口按讲解顺序展示。"}
s=s[:m.start(1)]+json.dumps(v,ensure_ascii=False)+s[m.end(1):]
s=s.replace("||'segment6'","||'segment7'").replace("v=9","v=10")
p.write_text(s,encoding="utf8")
