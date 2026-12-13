"""Prepare this two-material batch for the established standalone archive."""
import copy
import hashlib
import json
import shutil
from pathlib import Path

ROOT = Path(r'D:\youiz-materials')
PRIVATE = ROOT / '.local' / 'workbuddy-20261212'
batch = json.loads((PRIVATE / 'pending-batch.local.json').read_text(encoding='utf-8'))
TAG = batch['plannedReleaseTag']
URL = 'https://github.com/cheeryeee/youiz-materials/releases/download/' + TAG + '/'

def read(name):
    return json.loads((ROOT / name).read_text(encoding='utf-8'))

def write(name, data):
    (ROOT / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

def sha(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1048576), b''):
            h.update(chunk)
    return h.hexdigest()

entries = copy.deepcopy(batch['materials'])
assert len(entries) == 2
poster_source = Path(batch['poster']['localPath'])
poster_rel = 'posters/MAT-20261212-workbuddy-folder-demo.jpg'
poster_target = ROOT / poster_rel
if poster_target.exists():
    assert sha(poster_target) == batch['poster']['sha256']
else:
    shutil.copy2(poster_source, poster_target)
assert sha(poster_target) == batch['poster']['sha256']

for item in entries:
    media = item['media']
    assert sha(ROOT / media['path']) == media['sha256']
    assert (ROOT / media['path']).stat().st_size == media['bytes']
    item['status'] = 'archived'
    media['releaseTag'] = TAG
    media['downloadUrl'] = URL + media['filename']
    item['source']['description'] = '用户提供的原始制作素材，完整保留原文件，未重编码。'

video, audio = entries
video['poster'] = {'path': poster_rel, 'timeSeconds': 21.5}
video['notes'] = ('原片无音轨。9至11秒放入文件夹的是已有MP4视频，口播称音频；保留真实录屏，未替换文件名或扩展名。'
                  '正确 WorkBuddy 演示目录在约21.5秒被选中；返回后的界面没有显示已绑定目录标签。')
audio['notes'] = ('保存45.7665秒完整原声。当前第二段使用0至8.20秒，8.24秒之后是任务说明、浏览器操控、'
                  '电脑操控等后续内容，保留供后续段落使用。未变速、未重新配音。')

old_entries = {}
for name, item in [('catalog.json', video), ('audio-catalog.json', audio)]:
    data = read(name)
    old_entries[name] = copy.deepcopy(data['materials'])
    matches = [x for x in data['materials'] if x['id'] == item['id']]
    if matches:
        assert matches == [item], 'Do not overwrite another version of this material'
    else:
        data['materials'].append(item)
    data['updatedAt'] = '2026-12-12'
    write(name, data)
    assert read(name)['materials'][:len(old_entries[name])] == old_entries[name]

manifest = read('archive-manifest.json')
previous_files = copy.deepcopy(manifest['files'])
new_files = []
for item in entries:
    m = item['media']
    new_files.append({'materialId': item['id'], 'kind': item['kind'], 'path': m['path'],
                      'bytes': m['bytes'], 'sha256': m['sha256'],
                      'storage': 'github-release-and-local', 'downloadUrl': m['downloadUrl']})
new_files.append({'materialId': video['id'], 'kind': 'poster', 'path': poster_rel,
                  'bytes': poster_target.stat().st_size, 'sha256': sha(poster_target), 'storage': 'git'})
for entry in new_files:
    match = [x for x in manifest['files'] if x['path'] == entry['path']]
    if match:
        assert match == [entry]
    else:
        manifest['files'].append(entry)
manifest['updatedOn'] = '2026-12-12'
manifest['materialCount'] = sum(len(read(n)['materials']) for n in ['catalog.json', 'audio-catalog.json', 'image-catalog.json'])
manifest['releaseAssetCount'] = sum(x['storage'] == 'github-release-and-local' for x in manifest['files'])
manifest['releaseAssetBytes'] = sum(x['bytes'] for x in manifest['files'] if x['storage'] == 'github-release-and-local')
for item in manifest['catalogs']:
    item['materialCount'] = len(read(item['path'])['materials'])
manifest['releases'] = [
    {'tag': 'materials-2026-12-11', 'url': 'https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-11', 'materialCount': 5, 'assetCount': 3},
    {'tag': TAG, 'url': 'https://github.com/cheeryeee/youiz-materials/releases/tag/' + TAG, 'materialCount': 2, 'assetCount': 2},
]
write('archive-manifest.json', manifest)
assert read('archive-manifest.json')['files'][:len(previous_files)] == previous_files

provenance = read('provenance.local.json')
for item in batch['provenance']:
    if not any(x['id'] == item['id'] for x in provenance['materials']):
        provenance['materials'].append(item)
provenance['updatedOn'] = '2026-12-12'
write('provenance.local.json', provenance)

readme = (ROOT / 'README.md').read_text(encoding='utf-8')
rows = ('| `MAT-20261212-workbuddy-folder-demo` | WorkBuddy 文件夹与工作目录原始录屏 · 26.98 秒 | 视频 | [catalog.json](catalog.json) |\n'
        '| `MAT-20261212-workbuddy-tutorial-narration-02` | WorkBuddy 第二批完整原始口播 · 45.77 秒 | 音频 | [audio-catalog.json](audio-catalog.json) |\n')
if 'MAT-20261212-workbuddy-folder-demo' not in readme:
    readme = readme.replace('\n\n每条素材保留', '\n' + rows + '\n每条素材保留')
readme = readme.replace('\n\n| `MAT-20261212-workbuddy-folder-demo`', '\n| `MAT-20261212-workbuddy-folder-demo`')
readme = readme.replace('- [素材 Release](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-11)：完整视频和音频，按固定 ID 命名。',
    '- [12 月 11 日素材 Release](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-11)：前批案例与口播。\n'
    '- [12 月 12 日素材 Release](https://github.com/cheeryeee/youiz-materials/releases/tag/materials-2026-12-12)：WorkBuddy 原始录屏与完整口播，按固定 ID 命名。')
readme = readme.replace("QQ2005|六轮|口播|AI模型选择'", "QQ2005|六轮|口播|AI模型选择|WorkBuddy|演示1|2音频'")
readme = readme.replace('下载本批全部视频和口播', '下载已归档的全部视频和口播')
anchor = "gh release download materials-2026-12-11 --repo cheeryeee/youiz-materials --pattern '*.mp3' --dir audio\n"
extra = ("gh release download materials-2026-12-12 --repo cheeryeee/youiz-materials --pattern '*.mp4' --dir videos\n"
         "gh release download materials-2026-12-12 --repo cheeryeee/youiz-materials --pattern '*.mp3' --dir audio\n")
if extra not in readme:
    readme = readme.replace(anchor, anchor + extra)
readme = readme.replace('本批使用项目是 ', '12 月 11 日批次使用项目是 ')
if 'WorkBuddy 原始录屏对应原文件' not in readme:
    readme += ('\n12 月 12 日批次用于 WorkBuddy 入门教程第二段。WorkBuddy 原始录屏对应原文件 `演示1.mp4`，完整口播对应 `2音频.MP3`。'
               '当前段落只用口播前 8.20 秒，其余原声保留供后续调取。本批仅归档原始素材，不含未完成的成片预览。\n')
(ROOT / 'README.md').write_text(readme, encoding='utf-8')

for folder, pattern, heading, catalog in [
    ('videos', '*.mp4', '完整原始视频', 'catalog.json'),
    ('audio', '*.mp3', '完整原始口播', 'audio-catalog.json')]:
    text = (f'# {heading}\n\n本地文件使用素材 ID 命名；索引在 [{catalog}](../{catalog})。'
            '完整原件存放于 [素材 Releases](https://github.com/cheeryeee/youiz-materials/releases)，Git 不追踪这些大文件。\n\n'
            '在仓库根目录执行以下命令下载两批原件，已有同名文件时先核对索引中的 SHA256：\n\n```powershell\n')
    for tag in ['materials-2026-12-11', TAG]:
        text += f"gh release download {tag} --repo cheeryeee/youiz-materials --pattern '{pattern}' --dir {folder}\n"
    text += '```\n'
    (ROOT / folder / 'README.md').write_text(text, encoding='utf-8')

notes = ('归档 WorkBuddy 教程第二段使用的两份用户原始素材；不含未完成的渲染预览。\n\n'
         '- MAT-20261212-workbuddy-folder-demo.mp4：26.983333 秒，3840×2160，60 fps，无音轨。\n'
         '- MAT-20261212-workbuddy-tutorial-narration-02.mp3：45.7665 秒，44.1 kHz 双声道，完整原声；当前第二段只用前 8.20 秒。\n\n'
         '素材索引保留来源、别名、标签、使用段落和配对关系。字节数与 SHA256 见 archive-manifest.json。\n')
(PRIVATE / 'release-notes.md').write_text(notes, encoding='utf-8')
for name in ['catalog.json', 'audio-catalog.json', 'archive-manifest.json']:
    value = (ROOT / name).read_text(encoding='utf-8')
    assert 'C:\\' not in value and 'D:\\' not in value and 'sourcePath' not in value
print(json.dumps({'preparedPublicEntries': [x['id'] for x in entries], 'materialCount': manifest['materialCount'],
                  'releaseAssetCount': manifest['releaseAssetCount'], 'releaseAssetBytes': manifest['releaseAssetBytes']}, ensure_ascii=False))
