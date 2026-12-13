import json
import runpy
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
old=runpy.run_path(str(ROOT/'projects/make-preview-segment3.py'))
variants=old['variants']
old_json=json.dumps(variants,ensure_ascii=False)
variants['segment4']={'src':'WorkBuddy-browser-control-1080p.mp4','download':'WorkBuddy-第四段-浏览器操控-1080p.mp4','title':'浏览器操控：派活、整理与核对','duration':'59.5 秒','poster':'poster-segment4.jpg','note':'使用原速口播、真实任务与 Excel 原链接画面。标签组、独立鼠标和异常处理以讲解卡承接；本次实录没有作者与采集时间字段，也没有点回原页面的实拍。'}
variants['tutorial']={'src':'WorkBuddy-tutorial-through-browser-1080p.mp4','download':'WorkBuddy-开头至浏览器操控-1080p.mp4','title':'开头至浏览器操控连着看','duration':'126.2 秒','poster':'poster-v2.jpg','note':'包括开头、准备工作和浏览器操控。旧文件夹录屏放入的是视频，待补成 MP3；连接状态、电脑授权、标签组等缺少实拍的部分使用讲解卡。作者与采集时间仍需补充，当前录屏没有回源核对过程。'}
html=old['html'].replace(old_json,json.dumps(variants,ensure_ascii=False))
html=html.replace("||'segment3'","||'segment4'").replace('||variants.segment3','||variants.segment4')
start=html.index('<nav>');end=html.index('</nav>',start)+6
html=html[:start]+'<nav><a href="?view=segment4&v=7">本次：浏览器操控</a><a href="?view=tutorial&v=7">从开头连着看</a><a href="?view=preparation&v=7">准备工作完整段</a><a href="?view=segment3&v=7">任务设置与模型</a><a href="?view=opening&v=7">只看开头</a></nav>'+html[end:]
html=html.replace('?v=5','?v=7').replace('&v=5','&v=7')
(ROOT/'out/index.html').write_text(html,encoding='utf-8')
print('Preview page updated with browser-control and full tutorial views',flush=True)
