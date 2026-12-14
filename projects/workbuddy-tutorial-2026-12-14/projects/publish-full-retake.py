"""Prepare publication after QA; binaries live only in the material repository Release."""
from pathlib import Path
import json,shutil,subprocess as sp
R=Path(__file__).resolve().parents[1];W=Path('D:/youiz-workbuddy-retake-20261214');M=Path('D:/youiz-materials')
S=W/'projects/workbuddy-tutorial-2026-12-14';D=W/'docs/final/2026-12-14';S.mkdir(parents=True,exist_ok=True);D.mkdir(parents=True,exist_ok=True)
def read(p):return json.loads(p.read_text('utf8'))
def write(p,x):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n','utf8')
qa=read(R/'projects/full-retake-qa.json');edit=read(R/'projects/full-retake-edit.json');pack=read(R/'projects/full-retake-pack.json');assets=read(R/'projects/full-retake-assets.json')
assert qa['fullDecode']=='passed' and qa['approvedPrefixDecodedFramesUnchanged']
vid='FINAL-20261214-workbuddy-tutorial-screenfocus';filename='WorkBuddy-tutorial-screenfocus-1080p.mp4';tag='materials-2026-12-14';url=f'https://github.com/cheeryeee/youiz-materials/releases/download/{tag}/{filename}'
preview='https://cheeryeee.github.io/youiz/final/2026-12-14/'
source='https://github.com/cheeryeee/youiz/tree/main/projects/workbuddy-tutorial-2026-12-14'
media=dict(filename=filename,downloadUrl=url,releaseTag=tag,bytes=qa['bytes'],sha256=qa['sha256'],durationSeconds=qa['durationSeconds'],width=1920,height=1080,fps=30,videoCodec='h264',audioCodec='aac')
entry=dict(id=vid,title='WorkBuddy 完整教程 · 录屏聚焦版',kind='finished-video',status='published',publishedOn='2026-12-14',version=3,tags=['WorkBuddy','AI入门','录屏教程','重点聚焦','1080p'],poster=dict(path=f'posters/{vid}.jpg'),previewUrl=preview,sourceUrl=source,media=media,description='使用12月14日新版口播重剪全片 保留确认的卡片开场 真实录屏为主 重点区域保留原亮度 配无标点字幕 复盘示例明确标注演示数据',supersedes='FINAL-20261213-workbuddy-tutorial-v2',assetPack=pack,narrationId='MAT-20261214-workbuddy-tutorial-narration')
cat=read(M/'finished-videos.json');cat['updatedAt']='2026-12-14';cat['videos']=[entry]+[c for c in cat['videos'] if c['id']!=vid];write(M/'finished-videos.json',cat)
(M/'posters').mkdir(exist_ok=True);shutil.copy2(R/'out/full-final-poster.jpg',M/entry['poster']['path'])
ac=read(M/'audio-catalog.json')
for c in ac['materials']:
 if c['id']=='MAT-20261214-workbuddy-tutorial-narration':c['usedIn']=[dict(projectId='workbuddy-tutorial-2026-12-14',revision='screenfocus-v3',finishedVideoId=vid,purpose='全片新版口播 自然语速 删除三处重复起句')]
write(M/'audio-catalog.json',ac)
am=read(M/'archive-manifest.json');am['updatedOn']='2026-12-14';ids=[vid,pack['id']];am['files']=[f for f in am['files'] if f.get('materialId') not in ids]
am['files'] += [dict(materialId=vid,kind='finished-video',path='github-release/'+filename,bytes=qa['bytes'],sha256=qa['sha256'],storage='github-release',downloadUrl=url),dict(materialId=pack['id'],kind='derived-working-assets-and-original-documents',path='.local/'+pack['filename'],bytes=pack['bytes'],sha256=pack['sha256'],storage='github-release-and-local',downloadUrl=pack['downloadUrl'])]
for c in am['catalogs']:c['materialCount']=len(read(M/c['path']).get('materials',[]))
am['materialCount']=sum(c['materialCount'] for c in am['catalogs']);am['latestFinishedVideoId']=vid;write(M/'archive-manifest.json',am)
write(M/'productions/workbuddy-tutorial-2026-12-14.json',dict(finishedVideo=entry,qa=qa,assetPack=pack,usedAssets=assets,edit=edit))
readme=M/'README.md';text=readme.read_text('utf8');marker='## 2026-12-14 WorkBuddy 录屏聚焦版'
if marker not in text:text+='\n\n'+marker+'\n\n[在线预览]('+preview+') · [1080p成片]('+url+') · [使用素材包]('+pack['downloadUrl']+') · [制作源工程]('+source+')\n\n成片 ID `'+vid+'`。原始口播 ID `MAT-20261214-workbuddy-tutorial-narration`。用到的文档、派生画面、已确认开头与片尾均在素材包中；原始录屏按 productions/workbuddy-tutorial-2026-12-14.json 中的稳定 ID 调取。\n'
readme.write_text(text,'utf8')
for dirname in ['src','components','library']:
 if (R/dirname).exists():shutil.copytree(R/dirname,S/dirname,dirs_exist_ok=True,ignore=shutil.ignore_patterns('*.mp4','*.mp3','*.wav','*.png','*.jpg','*.otf','*.ttf','*.woff','*.woff2','__pycache__'))
for name in ['package.json','package-lock.json','render-full-cards.mjs']:
 if (R/name).exists():shutil.copy2(R/name,S/name)
(S/'projects').mkdir(exist_ok=True)
for glob in ['*full-retake*','prepare-full-docs.py','build-full-captions.py','export-focus-minute.py','export-minute-local.py','prepare-minute.py','subset-minute-fonts.py','qa-focus-minute.py']:
 for p in (R/'projects').glob(glob):
  if p.is_file():shutil.copy2(p,S/'projects'/p.name)
shutil.copy2(R/'out/WorkBuddy-screenfocus.srt',S/'subtitles.srt');write(S/'chapters.json',edit['chapters'])
shutil.copy2(R/'out/WorkBuddy-screenfocus.srt',D/'subtitles.srt');shutil.copy2(R/'out/full-final-poster.jpg',D/'poster.jpg');write(D/'video.json',dict(title=entry['title'],date='2026-12-14',url=url,media=media,qa=qa,chapters=edit['chapters'],assets=pack,sourceUrl=source))
rules='https://github.com/cheeryeee/youiz/blob/main/skills/youiz-remotion-output/references/tutorial-recording-focus.md'
buttons=''.join(f'<button data-time="{c["start"]}">{int(c["start"])//60:02}:{int(c["start"])%60:02} {c["title"]}</button>' for c in edit['chapters'])
html='''<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>WorkBuddy 完整教程 · 录屏聚焦版</title><style>body{margin:0;padding:28px;background:#14161b;color:#eee;font:16px system-ui}main{max-width:1280px;margin:auto}h1{font-size:26px}video{width:100%;max-height:78vh;background:#000}a{color:#f8c770}nav{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}button{cursor:pointer;background:#272a32;color:#eee;border:1px solid #555;padding:9px 12px;border-radius:6px}p{line-height:1.8}</style><main><h1>WorkBuddy 完整教程 · 录屏聚焦版</h1><p>1920×1080 / 30fps / 6分58秒 · 12月14日新版口播</p><video controls playsinline preload="metadata" poster="poster.jpg" src="'''+url+'''"><track kind="subtitles" srclang="zh" label="简体中文" src="subtitles.vtt"></video><nav>'''+buttons+'''</nav><p><a href="'''+url+'''" download>下载 1080p 成片</a> · <a href="'''+pack['downloadUrl']+'''">使用素材包</a> · <a href="subtitles.srt">字幕</a> · <a href="'''+source+'''">源工程</a> · <a href="'''+rules+'''">教程制作规范</a></p><p>沿用确认的白色协作卡片开场，正文以真实录屏和实际文档核对为主。重点区域保持原亮度，周围压暗，必要时在实录上叠加库内组件。复盘样例已在画面标注为演示数据。</p><p><a href="../../gallery/">返回组件库</a></p></main><script>const v=document.querySelector('video');document.querySelectorAll('button').forEach(b=>b.onclick=()=>{v.currentTime=Number(b.dataset.time);v.play()});</script></html>'''
(D/'index.html').write_text(html,'utf8')
srt=(D/'subtitles.srt').read_text('utf-8-sig');import re
(D/'subtitles.vtt').write_text('WEBVTT\n\n'+re.sub(r'(\d\d:\d\d:\d\d),(\d{3})',r'\1.\2',srt),'utf8')
g=W/'docs/gallery/index.html';text=g.read_text('utf8');text=re.sub(r'<p style="padding:0 6vw"><a href="../final/2026-12-13/">.*?</a>', '<p style="padding:0 6vw"><a href="../final/2026-12-14/">2026-12-14 最新成片 · WorkBuddy 录屏聚焦版</a> · <a href="../final/2026-12-13/">上一版成片</a>',text,count=1);g.write_text(text,'utf8')
(S/'README.md').write_text('# WorkBuddy 教程 · 2026-12-14 录屏聚焦版\n\n[在线预览]('+preview+') · [成片]('+url+') · [素材包]('+pack['downloadUrl']+') · [制作规范]('+rules+')\n\n完整使用12月14日新口播，删除三处重复起句。前1865帧解码画面与用户确认预览一致。后续以实录、真实文档和标注清楚的演示数据呈现，重点孔洞保留同一时刻原画面。无新增背景音乐；沿用开头原生音效，固定片尾只出现一次。\n\n## 恢复与重新导出\n\n1. 下载素材包，解压到本目录。包内保留 public/ 相对路径、out/ 已确认开头、original-documents/ 原始文件及 manifest.json。\n2. 从素材库按 ID `MAT-20261214-workbuddy-tutorial-narration` 下载原始 MP3，保存为 `public/full-retake/narration.mp3`，SHA256 见清单。\n3. 安装 FFmpeg、Python、Pillow。运行 `python projects/full-retake-plan.py` 生成镜头，再运行 `python projects/finish-full-retake.py` 生成字幕、遮罩、正文与完整成片。\n4. 成片路径 `out/WorkBuddy-tutorial-screenfocus-1080p.mp4`。QA脚本包含本机预览复制步骤，换电脑时改为自己的导出目录。\n\n库组件的静态透明叠加状态随素材包保存；其源码在 src/FullOverlayCards.tsx 和 src/FocusOverlay.tsx。开场使用 UI-CollabTopicOpener。首次制作字幕由新音频转写并校对，时间表与剪辑记录见 projects/full-retake-edit.json；验收见 projects/full-retake-qa.json。\n\nGit只存工程、规范、小型清单和封面。成片、原始口播和使用素材包存于独立 youiz-materials 仓库 Release。\n','utf8')
write(R/'projects/full-retake-publication.json',dict(previewUrl=preview,sourceUrl=source,media=media,assets=pack,rulesUrl=rules))
print('Publication manifests, source, gallery and material indexes prepared',flush=True)
