"""Stage immutable user originals for the independent materials repository.

Only ignored local paths are changed. Publishing and public catalogs are left to
the parent production task so local paths never enter the public repository.
"""
import hashlib
import json
import shutil
import subprocess
from pathlib import Path

REPO = Path(r'D:\youiz-materials')
FFPROBE = r'C:\Users\Administrator\AppData\Local\Microsoft\WinGet\Links\ffprobe.exe'
FFMPEG = r'C:\Users\Administrator\AppData\Local\Microsoft\WinGet\Links\ffmpeg.exe'
PRIVATE = REPO / '.local' / 'workbuddy-20261212'
PRIVATE.mkdir(parents=True, exist_ok=True)

def sha(path):
    h = hashlib.sha256()
    with path.open('rb') as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b''):
            h.update(chunk)
    return h.hexdigest()

def stage(material_id, source, target_dir, kind, title, tags, notes):
    source = Path(source)
    suffix = source.suffix.lower()
    target = REPO / target_dir / (material_id + suffix)
    digest = sha(source)
    if target.exists():
        if sha(target) != digest:
            raise RuntimeError(f'Existing archive mismatch: {target}')
    else:
        shutil.copy2(source, target)
    if sha(target) != digest:
        raise RuntimeError(f'Copy verification failed: {target}')
    probe = json.loads(subprocess.check_output([
        FFPROBE, '-v', 'error', '-show_format', '-show_streams', '-of', 'json', str(target)
    ], text=True, encoding='utf-8'))
    (PRIVATE / (material_id + '-ffprobe.json')).write_text(
        json.dumps(probe, ensure_ascii=False, indent=2), encoding='utf-8')
    stream = probe['streams'][0]
    media = {
        'path': target.relative_to(REPO).as_posix(),
        'filename': target.name,
        'bytes': target.stat().st_size,
        'sha256': digest,
        'durationSeconds': float(probe['format']['duration']),
        'container': probe['format']['format_name'],
    }
    if kind == 'video':
        media.update(width=stream['width'], height=stream['height'], fps=60,
                     videoCodec=stream['codec_name'], audioCodec=None)
    else:
        media.update(audioCodec=stream['codec_name'], sampleRateHz=int(stream['sample_rate']),
                     channels=stream['channels'], bitRateBitsPerSecond=int(stream['bit_rate']))
    return {
        'id': material_id, 'title': title, 'aliases': [source.name], 'tags': tags,
        'kind': kind, 'status': 'staged-local', 'archivedOn': '2026-12-12',
        'source': {'kind': 'user-provided-local-' + kind, 'originalFilename': source.name},
        'media': media,
        'usedIn': [{'projectId': 'workbuddy-opening-2026-12-12', 'sceneId': 'segment2',
                    'purpose': 'WorkBuddy 教程第二段 文件夹与工作目录演示'}],
        'relations': [], 'notes': notes,
    }, {'id': material_id, 'sourcePath': str(source), 'stagedPath': media['path'], 'sha256': digest}

video, video_private = stage(
    'MAT-20261212-workbuddy-folder-demo', r'C:\Users\Administrator\Downloads\演示1.mp4',
    'videos', 'video', 'WorkBuddy 新建文件夹与选择工作目录 原始录屏',
    ['WorkBuddy', '入门教程', '新建文件夹', '工作目录', '屏幕录制', '4K', '横屏'],
    '原片无音轨 26.983333 秒 3840x2160 60fps 保留原始文件未重编码 '
    '9至11秒放入的是已有MP4视频 原口播称音频 此差异不修改软件画面隐瞒 '
    '正确目录选择证据在约21.5秒 不把返回后的选择分组文本改成绑定成功')
audio, audio_private = stage(
    'MAT-20261212-workbuddy-tutorial-narration-02', r'C:\Users\Administrator\Downloads\2音频.MP3',
    'audio', 'audio', 'WorkBuddy 入门教程 第二批完整原始口播',
    ['WorkBuddy', '入门教程', '原始口播', '文件夹', '任务说明', '浏览器操控', '电脑操控'],
    '完整原声45.7665秒 本次第二段仅使用0至8.20秒对应用户所贴文案 '
    '8.24秒之后为任务说明和浏览器电脑操控等后续内容 保留给之后使用 无变速无重新配音')
audio['usedIn'][0]['sourceTimeRangeSeconds'] = [0, 8.2]
video['relations'] = [{'type': 'paired-with', 'materialId': audio['id']}]
audio['relations'] = [{'type': 'paired-with', 'materialId': video['id']}]

# Keep the staged poster private until the production task publishes its metadata.
poster = PRIVATE / (video['id'] + '.jpg')
if not poster.exists():
    subprocess.run([FFMPEG, '-hide_banner', '-loglevel', 'error', '-ss', '21.5', '-i',
                    str(REPO / video['media']['path']), '-frames:v', '1', '-vf', 'scale=960:-2',
                    str(poster)], check=True)
batch = {
    'schemaVersion': 1, 'repository': 'cheeryeee/youiz-materials',
    'privateLocalOnly': True, 'preparedOn': '2026-12-12',
    'plannedReleaseTag': 'materials-2026-12-12',
    'materials': [video, audio], 'provenance': [video_private, audio_private],
    'poster': {'localPath': str(poster), 'sourceTimeSeconds': 21.5, 'sha256': sha(poster)},
    'publicationState': 'not-uploaded-no-public-catalog-changes',
}
(PRIVATE / 'pending-batch.local.json').write_text(
    json.dumps(batch, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
print(json.dumps({'materials': [{'id': x['id'], 'path': x['media']['path'],
                               'sha256': x['media']['sha256'], 'bytes': x['media']['bytes']}
                              for x in [video, audio]],
                  'pendingManifest': str(PRIVATE / 'pending-batch.local.json'),
                  'uploaded': False}, ensure_ascii=False, indent=2))
