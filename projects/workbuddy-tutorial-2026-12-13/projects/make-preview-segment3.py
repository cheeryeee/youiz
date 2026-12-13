import json
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]
variants={
 'segment3':{'src':'WorkBuddy-segment3-1080p.mp4','download':'WorkBuddy-第三段-任务设置与模型-1080p.mp4','title':'本次新段落：任务要求、浏览器设置与模型','duration':'38.0 秒','poster':'poster-segment3.jpg','note':'连接状态和电脑操控授权使用库里的操作说明卡片呈现，实际设置与模型列表使用你的录屏。'},
 'preparation':{'src':'WorkBuddy-preparation-complete-1080p.mp4','download':'WorkBuddy-准备工作完整版-1080p.mp4','title':'准备工作完整段','duration':'46.2 秒','poster':'poster-segment2.jpg','note':'已将两段原速口播连续接好。开头拖入文件的旧镜头仍需补成 MP3；连接状态与电脑授权使用操作说明卡片。'},
 'combined':{'src':'WorkBuddy-opening-and-preparation-1080p.mp4','download':'WorkBuddy-开头加准备工作-1080p.mp4','title':'开头与准备工作连着看','duration':'66.6 秒','poster':'poster-v2.jpg','note':'开头接完整准备工作。拖入音频的旧镜头待补录；连接状态与电脑授权使用操作说明卡片。'},
 'segment2':{'src':'WorkBuddy-segment2-1080p.mp4','download':'WorkBuddy-第二段-建文件夹-1080p.mp4','title':'上一段：新建文件夹与选择工作目录','duration':'9.2 秒','poster':'poster-segment2.jpg','note':'旧录屏放入的是视频文件，需补一段拖入 MP3 的画面。'},
 'opening':{'src':'WorkBuddy-opening-library-v2-1080p.mp4','download':'WorkBuddy-开头预览-库规范版-1080p.mp4','title':'开头预览','duration':'20.5 秒','poster':'poster-v2.jpg','note':'使用库规范背景、原声口播与轻音效。'},
}
html='''<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WorkBuddy 视频预览 · youiz</title>
<style>*{box-sizing:border-box}body{margin:0;background:#080b12;color:#f5f5f3;font-family:"Microsoft YaHei",sans-serif;min-height:100vh;padding:26px 4vw}header{display:flex;justify-content:space-between;align-items:center;gap:16px;max-width:1600px;margin:0 auto 20px}h1{font-size:20px;font-weight:600;margin:0}small{display:block;color:#aaa;font-size:13px;font-weight:400;margin-top:8px}b{color:#e9b94f;font-size:27px}main{max-width:1600px;margin:auto}nav{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:16px}a{color:#e9b94f;text-decoration:none;border:1px solid #665b37;padding:9px 14px;border-radius:6px;font-size:14px}video{display:block;width:100%;max-height:calc(100vh - 210px);background:#080b12;border:1px solid #333;border-radius:10px}footer{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:17px;font-size:14px;color:#aaa}p{color:#c4b79a;font-size:14px;line-height:1.8}</style></head>
<body><header><h1><span id="title">WorkBuddy 视频预览</span><small id="duration">1920 × 1080 · 30 fps</small></h1><b>youiz.</b></header><main>
<nav><a href="?view=segment3&v=5">本次新段落</a><a href="?view=preparation&v=5">准备工作完整段</a><a href="?view=combined&v=5">从开头连着看</a><a href="?view=opening&v=5">只看开头</a></nav>
<video controls preload="metadata" playsinline></video>
<footer><span>原速口播 · 无标点字幕 · 轻音效</span><a id="download" download>下载 MP4</a></footer><p id="note"></p>
</main><script>const variants=VARIANTS;
const requested=new URLSearchParams(location.search).get('view')||'segment3';const item=variants[requested]||variants.segment3;
document.querySelector('#title').textContent=item.title;document.querySelector('#duration').textContent=item.duration+' · 1920 × 1080 · 30 fps';
const video=document.querySelector('video');video.src=item.src+'?v=5';video.poster=item.poster+'?v=5';
const link=document.querySelector('#download');link.href=item.src;link.download=item.download;document.querySelector('#note').textContent=item.note;
</script></body></html>'''.replace('VARIANTS',json.dumps(variants,ensure_ascii=False))
(ROOT/'out/index.html').write_text(html,encoding='utf-8')
print('UTF-8 preview page updated')
