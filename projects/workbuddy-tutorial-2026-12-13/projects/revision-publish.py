"""Prepare the reviewable source and gallery update after final validation."""
from pathlib import Path
import json,shutil,hashlib,subprocess as sp
R=Path(__file__).resolve().parents[1];W=Path('D:/youiz-workbuddy-publish-20261213');D=W/'docs/final/2026-12-13';S=W/'projects/workbuddy-tutorial-2026-12-13'
audit=json.loads((R/'projects/revision-delivery-audit.json').read_text(encoding='utf8'));sound=json.loads((R/'projects/revision-audio-audit.json').read_text(encoding='utf8'))
tag='workbuddy-tutorial-2026-12-13-v2';url=f'https://github.com/cheeryeee/youiz/releases/download/{tag}/WorkBuddy-tutorial-revised-1080p.mp4'
for dirname in ['src','components','library']:
 shutil.copytree(R/dirname,S/dirname,dirs_exist_ok=True,ignore=shutil.ignore_patterns('__pycache__','*.mp4','*.mp3','*.wav','*.png','*.jpg','*.otf','*.ttf','*.woff','*.woff2'))
for p in R.glob('render*.mjs'):shutil.copyfile(p,S/p.name)
shutil.copyfile(R/'tsconfig.revision.json',S/'tsconfig.revision.json')
for p in (R/'projects').glob('revision-*'):
 if p.is_file():shutil.copyfile(p,S/'projects'/p.name)
def sanitized(value):
 if isinstance(value,dict):return {k:sanitized(v) for k,v in value.items()}
 if isinstance(value,list):return [sanitized(v) for v in value]
 if isinstance(value,str):
  for prefix in [str(R),str(R).replace('\\','/'),'C:/Users/Administrator/Downloads/','D:/CroliData/chat-sessions/2026-12-10/5d9f60da2a1c4f1389f80ec002555ac2/workbuddy-opening/']:
   value=value.replace(prefix,'[local-workspace]')
 return value
for name in ['revision-delivery-audit','revision-audio-audit','revision-voice-audit','revision-assets-manifest','revision-spans']:
 data=json.loads((R/'projects'/(name+'.json')).read_text(encoding='utf8'));(S/'audits'/(name+'.json')).write_text(json.dumps(sanitized(data),ensure_ascii=False,indent=2)+'\n',encoding='utf8')
meta=json.loads((D/'video.json').read_text(encoding='utf8'));old=meta['url'];meta.update(title='WorkBuddy 完整教程 · 修订版',url=url,sha256=audit['sha256'],bytes=audit['bytes'],revision='v2');meta['audio']['samplePeakDbfs']=audit['encodedPeakDbfs'];meta['audio']['decodedSamples']=audit['timeline']['decodedAudioSamples'];meta['audio']['tailPaddingSamples']=audit['timeline']['aacTailPaddingSamples'];meta['checks']['music']=True;meta['checks']['revisionPatches']=len(audit['patches']);meta['audio']['backgroundMusic']=dict(materialId='MAT-20261213-workbuddy-bgm-aint-gonna-stop-me',minimumVoiceMusicMarginDb=sound['minimumVoiceMusicMarginDb'],medianVoiceMusicMarginDb=sound['medianVoiceMusicMarginDb']);(D/'video.json').write_text(json.dumps(meta,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
h=(D/'index.html').read_text(encoding='utf8').replace(old,url).replace('原声口播 + 轻音效 · 无背景音乐','原声口播 + 轻音效 · 低音量配乐').replace('<h1>WorkBuddy 完整教程</h1>','<h1>WorkBuddy 完整教程 · 修订版</h1>');(D/'index.html').write_text(h,encoding='utf8')
sp.run(['ffmpeg','-v','error','-y','-ss','5.3','-i',str(R/'out/WorkBuddy-tutorial-revised-1080p.mp4'),'-frames:v','1','-q:v','2',str(D/'poster.jpg')],check=True)
gallery=W/'docs/gallery/index.html';g=gallery.read_text(encoding='utf8').replace('最新成片预览 · WorkBuddy 完整教程','最新成片预览 · WorkBuddy 完整教程修订版');gallery.write_text(g,encoding='utf8')
readme=S/'README.md';s=readme.read_text(encoding='utf8').split('\n\n## 本次修订 v2')[0].replace('无背景音乐','加入用户指定的低音量背景音乐').replace('https://github.com/cheeryeee/youiz/releases/tag/workbuddy-tutorial-2026-12-13)',f'https://github.com/cheeryeee/youiz/releases/tag/{tag})');s+='\n\n## 本次修订 v2\n\n开头改用图1指定的 CollabTopicOpener，正文增加真实操作演示并使用多种最新库组件。加入用户提供的低音量配乐，人声期间继续压低。详见 [镜头与声音方案](projects/revision-shot-plan.md)、[最终检查](audits/revision-delivery-audit.json) 和 [音乐混音检查](audits/revision-audio-audit.json)。\n\n`node render-revision.mjs --resume` 生成替换段；`python projects/revision-finish.py base mix video mux sheets` 沿用上一版 MP4 的未改区间完成精确拼接。需要恢复原工作素材、独立素材仓库 v2 ZIP，以及上一版 Release 的完整 MP4。脚本中本机路径在其他机器使用前需要调整。新增原始音乐和派生素材在 [materials-2026-12-13](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-13)；素材 ID、官方标志来源和校验值见 [素材索引](audits/revision-assets-manifest.json)。\n';readme.write_text(s,encoding='utf8')
notes=R/'projects/revision-release-notes.md';notes.write_text('开头采用指定的白底协作卡片组，增加浏览器和本地软件的真实演示，减少重复卡片，并加入用户选定的低音量背景音乐。\n\n1920×1080 / 30fps / 7分47.7秒。原声速度、221条无标点字幕和章节位置沿用原时间轴，保留一次固定片尾。\n\n背景音乐在人声段进一步压低。完整解码、14030帧、22448000个48kHz立体声样本和编码后峰值检查通过。\n\n[在线预览](https://cheeryeee.github.io/youiz/final/2026-12-13/) · [制作源码](https://github.com/cheeryeee/youiz/tree/main/projects/workbuddy-tutorial-2026-12-13) · [独立素材库](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-13)\n\nSHA256: `'+audit['sha256']+'`\n',encoding='utf8')
print('Prepared gallery and source update',url,flush=True)
