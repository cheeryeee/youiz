"""Archive user music and exact derived evidence separately from source repository."""
from pathlib import Path
import json,hashlib,shutil,subprocess as sp
R=Path(__file__).resolve().parents[1];M=Path('D:/youiz-materials')
def sha(p):return hashlib.sha256(p.read_bytes()).hexdigest()
def write(p,data):p.write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
music=Path('C:/Users/Administrator/Downloads/Audiio_Damian-Heat_Damian-Heat_Ain-t-Gonna-Stop-Me_Instrumental_high.mp3')
mid='MAT-20261213-workbuddy-bgm-aint-gonna-stop-me';target=M/'audio'/(mid+'.mp3');shutil.copyfile(music,target)
tag='materials-2026-12-13';url=f'https://github.com/cheeryeee/youiz-materials/releases/download/{tag}/{target.name}'
meta=json.loads(sp.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(target)]));stream=meta['streams'][0]
item=dict(id=mid,title='WorkBuddy 教程配乐 Ain’t Gonna Stop Me Instrumental',aliases=[music.name,'WorkBuddy背景音乐','Damian Heat'],tags=['背景音乐','WorkBuddy','用户提供','低音量'],kind='audio',status='archived',createdOn='2026-12-13',archivedOn='2026-12-13',source=dict(kind='user-provided-local-audio',originalFilename=music.name,description='用户选定配乐 完整原文件归档'),media=dict(filename=target.name,downloadUrl=url,releaseTag=tag,bytes=target.stat().st_size,sha256=sha(target),durationSeconds=float(meta['format']['duration']),container='mp3',audioCodec=stream['codec_name'],sampleRateHz=int(stream['sample_rate']),channels=stream['channels'],path='audio/'+target.name),usedIn=[dict(projectId='workbuddy-tutorial-2026-12-13',revision='v2',purpose='全片低音量配乐 人声时进一步压低 首尾淡化',sourceSpeed=1)],notes='用户提供的制作素材 不改变原文件 按 SHA256 调取')
c=M/'audio-catalog.json';cat=json.loads(c.read_text(encoding='utf8'));cat['materials']=[x for x in cat['materials'] if x['id']!=mid]+[item];cat['updatedAt']='2026-12-13';write(c,cat)
# Exact rendered evidence working assets. This is distinct from the media source catalog.
pack=M/'derived/workbuddy-tutorial-2026-12-13-v2';pack.mkdir(parents=True,exist_ok=True)
shutil.copytree(R/'public/revision',pack/'revision',dirs_exist_ok=True)
for unused in ['terminal.svg','workbuddy-icon.png','functions.mp4','files.png','transcript.png','usage.png']:
 p=pack/'revision'/unused
 if p.exists():p.unlink()
files=[]
for p in sorted((pack/'revision').iterdir()):
 files.append(dict(path=p.relative_to(pack).as_posix(),bytes=p.stat().st_size,sha256=sha(p)))
sources=[dict(path='revision/workbuddy-official.svg',url='https://assets.workbuddy.cn/web/workbuddy/5be26cfd913638ae96eb8a40f563b6db02c68f77/assets/logo.svg',page='https://www.workbuddy.cn/'),dict(path='revision/codebuddy-official.svg',url='https://download.codebuddy.cn/web/website/c3e784ac2eb7d9ce0dfade72df9b02c0905f8a71/assets/logo.svg',page='https://www.codebuddy.cn/')]
write(pack/'manifest.json',dict(projectId='workbuddy-tutorial-2026-12-13',revision='v2',files=files,logos=sources,recordings=['MAT-20261212-workbuddy-browser-research-demo','MAT-20261213-workbuddy-settings-source'],sourceMovie='12月11日_AI模型选择_1080p_最终版.mp4',sourceMovieRangesSeconds=[[4.82,6.92],[39.42,43.52],[223.34,226.64]],documents='Original transcript and summary excerpts; generated CSV and conditional workflow text are explicitly illustrative',musicMaterialId=mid))
archive=R/'out/workbuddy-revision-v2-assets.zip'
if archive.exists():archive.unlink()
shutil.make_archive(str(archive.with_suffix('')),'zip',pack)
local=M/'.local';local.mkdir(exist_ok=True);shutil.copyfile(archive,local/archive.name)
manifest=M/'archive-manifest.json';data=json.loads(manifest.read_text(encoding='utf8'));data['files']=[x for x in data['files'] if x.get('materialId') not in [mid,'DERIVED-workbuddy-tutorial-v2']]
data['files']+=[dict(materialId=mid,kind='audio',path='audio/'+target.name,bytes=target.stat().st_size,sha256=sha(target),storage='github-release-and-local',downloadUrl=url),dict(materialId='DERIVED-workbuddy-tutorial-v2',kind='derived-working-assets',path='.local/'+archive.name,bytes=archive.stat().st_size,sha256=sha(archive),storage='github-release-and-local',downloadUrl=f'https://github.com/cheeryeee/youiz-materials/releases/download/{tag}/{archive.name}')]
for c in data['catalogs']:
 if c['path']=='audio-catalog.json':c['materialCount']=len(cat['materials'])
data['materialCount']=sum(c['materialCount'] for c in data['catalogs']);write(manifest,data)
write(R/'projects/revision-assets-manifest.json',dict(music=item,derivedAssetPack=dict(filename=archive.name,bytes=archive.stat().st_size,sha256=sha(archive),downloadUrl=f'https://github.com/cheeryeee/youiz-materials/releases/download/{tag}/{archive.name}'),logos=sources))
notes=R/'projects/revision-materials-release.md';notes.write_text('WorkBuddy 教程修订版素材：用户选定的完整背景音乐，以及本次新增加的真实录屏裁剪、文档摘录和官方标志。\n\n音乐 ID：'+mid+'\n\n原录屏来源、裁剪区间和文件校验值见素材包 manifest.json。成品在 youiz 仓库，原始素材单独归档于本仓库。\n',encoding='utf8')
print(target,archive,flush=True)
