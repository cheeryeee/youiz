"""Archive exact used inputs and an auditable dependency manifest to the material library."""
from pathlib import Path
import json,hashlib,shutil,subprocess as sp,zipfile
R=Path(__file__).resolve().parents[1];M=Path('D:/youiz-materials');P=M/'.local/workbuddy-retake-20261214';P.mkdir(parents=True,exist_ok=True)
def sha(p):
 h=hashlib.sha256()
 with p.open('rb') as f:
  for chunk in iter(lambda:f.read(1048576),b''):h.update(chunk)
 return h.hexdigest()
def write(p,x):p.parent.mkdir(parents=True,exist_ok=True);p.write_text(json.dumps(x,ensure_ascii=False,indent=2)+'\n','utf8')
shots=json.loads((R/'projects/full-retake-shots.json').read_text('utf8'))
paths={R/'public'/s['source'] for s in shots}
paths.add(R/'public/revision/doc-model.png')
paths.update(R/'public/full-retake'/f'glass-{i}.png' for i in range(3))
paths.update((R/'public/full-retake/focus').glob('*.png'))
paths.add(R/'public/full-retake/outro.mov')
paths.add(R/'out/WorkBuddy-minute-focus-v2.mp4')
paths.update((R/'public/minute-fonts').glob('*'))
files=[]
for p in sorted(paths):
 rel=p.relative_to(R);dest=P/rel;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(p,dest)
 files.append(dict(path=rel.as_posix(),bytes=p.stat().st_size,sha256=sha(p),role='approved-prefix' if p.name=='WorkBuddy-minute-focus-v2.mp4' else 'used-derived-asset'))
docs=Path('C:/Users/Administrator/Desktop/WorkBuddy演示')
for name in ['01_逐字稿.md','02_内容摘要.md','03_待办.csv','04_待确认.md','系统摘要.md','视频资料.csv','资料来源.md','B站WorkBuddy教程视频数据.xlsx','B站WorkBuddy教程视频数据_三条视频.xlsx']:
 p=docs/name;rel=Path('original-documents')/name;dest=P/rel;dest.parent.mkdir(exist_ok=True);shutil.copy2(p,dest);files.append(dict(path=rel.as_posix(),bytes=p.stat().st_size,sha256=sha(p),role='original-document'))
# Archive the prior example shown within the transcript recording, preserving its source.
example=docs/'12月11日_AI模型选择_1080p_最终版.mp4'
if example.exists():
 dest=P/'original-documents'/example.name;shutil.copy2(example,dest);files.append(dict(path=dest.relative_to(P).as_posix(),bytes=example.stat().st_size,sha256=sha(example),role='original-example-video'))
catalogs=[]
for name in ['catalog.json','image-catalog.json','audio-catalog.json']:
 cat=json.loads((M/name).read_text('utf8'));catalogs.extend(cat.get('materials',[]))
raw=[c for c in catalogs if 'workbuddy' in c['id'].lower()]
manifest=dict(projectId='workbuddy-tutorial-2026-12-14',date='2026-12-14',narrationId='MAT-20261214-workbuddy-tutorial-narration',narrationSha256='a2b556aa85c0363c0a617719c4ae8ffcd14cb539774992160b7aba54c75dc78a',files=files,reusableOriginals=[dict(id=c['id'],media=c.get('media')) for c in raw],notes=['The first 1865 video frames are the approved focus preview unchanged','Original recordings already cataloged are reused by ID; exact used crops and document excerpts are in this archive','Review sheets are explicitly labeled demonstration data and are not captured execution results','Body regenerated with projects/full-retake-plan.py and finish-full-retake.py; restore the approved prefix from this pack','No background music added to the newly approved audio style'])
write(P/'manifest.json',manifest);write(R/'projects/full-retake-assets.json',manifest)
archive=M/'.local/WorkBuddy-retake-20261214-used-assets.zip'
with zipfile.ZipFile(archive,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=3) as z:
 for p in P.rglob('*'):
  if p.is_file():z.write(p,p.relative_to(P).as_posix())
pack=dict(id='DERIVED-20261214-workbuddy-screenfocus',filename=archive.name,bytes=archive.stat().st_size,sha256=sha(archive),downloadUrl='https://github.com/cheeryeee/youiz-materials/releases/download/materials-2026-12-14/'+archive.name,releaseTag='materials-2026-12-14',files=len(files))
write(R/'projects/full-retake-pack.json',pack)
print(json.dumps(pack),flush=True)
