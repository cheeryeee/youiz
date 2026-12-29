"""Build the public resource browser from checked-in, approved source indexes.

Usage: python scripts/build-resource-library.py --materials D:/youiz-materials
Media stays in the original GitHub Releases; this exports only metadata.
"""
import argparse
import hashlib
import html
import json
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
GIT = 'https://github.com/cheeryeee/'
RAW = 'https://raw.githubusercontent.com/cheeryeee/youiz-materials/main/'


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def plain(s):
    return html.unescape(re.sub('<[^>]+>', '', s)).strip()


def build(materials):
    inputs = []

    def source(repo, rel):
        p = repo / rel
        inputs.append({'repository': 'youiz' if repo == ROOT else 'youiz-materials', 'path': rel,
                       'sha256': hashlib.sha256(p.read_bytes()).hexdigest()})
        return p

    audio = {x['id']: x for x in read(source(materials, 'audio-catalog.json'))['materials']}
    rows = read(source(materials, 'audio/music-bulk-2026-12-17/index.json'))
    keys = read(source(materials, 'audio/music-bulk-2026-12-17/keys.json'))
    music = []
    for row in rows:
        item = audio[row['id']]
        k = keys[row['id']]
        music.append({**row, 'kind': 'music', 'category': row['style'],
                      'consistent': k['consistentAcrossSampledWindows'],
                      'duration': item['media']['durationSeconds'],
                      'bytes': item['media']['bytes'], 'sha256': item['media']['sha256'],
                      'license': item.get('source', {}).get('license', 'CC-BY-4.0'),
                      'licenseUrl': item.get('source', {}).get('licenseUrl', 'https://creativecommons.org/licenses/by/4.0/'),
                      'status': '调性自动估计', 'source': row['source']})

    sfx = []
    for path in ['sfx/2026-12-14/approved.json', 'sfx/2026-12-14-batch2/approved.json']:
        batch = read(source(materials, path))
        for x in batch['materials']:
            assert x['review']['decision'] == 'keep', x['id']
            sfx.append({'id': x['id'], 'kind': 'sfx', 'title': x['title'],
                        'code': x['review']['candidateId'],
                        'category': x['usage'].get('suggestedUse', '动作音效'),
                        'cue': x['usage'].get('mixing', ''),
                        'artist': x['source'].get('author', ''),
                        'url': x['media']['downloadUrl'], 'duration': x['media']['durationSeconds'],
                        'sha256': x['media']['sha256'], 'bytes': x['media']['bytes'],
                        'license': x.get('license', {}).get('id', '见来源记录'),
                        'licenseUrl': x.get('license', {}).get('url', ''),
                        'source': x['source'].get('url', GIT + 'youiz-materials/blob/main/' + path),
                        'notes': x.get('notes', ''), 'status': '用户已保留'})

    manifest = read(source(materials, 'audio/music-transitions-2026-12-17/manifest.json'))
    transition_info = [
        ('顺拍换曲', 'E 小调', '案例切换 / 实操 / 内容推进',
         '说完原理，我们直接看效果。',
         '新曲第一拍对齐“看效果”或画面切换。两首调到 126 BPM，交叠一小节；示例在 10.10–12.00 秒交接。', 'beat'),
        ('丝滑渐变', 'C 大调', '回忆 / 情绪变化 / 故事收尾',
         '数据是这样，但我当时的感受完全不同。',
         '把“但”放在交叠中间，前曲在上一句尾开始退，新曲慢慢进入。示例在 8–14 秒等功率交叉淡化。', 'fade'),
        ('停半拍再进', 'G 大调', '反转 / 揭晓答案 / 强调数字',
         '忙了一个月，最后赚了……三块钱。',
         '只停音乐，保留人声和自然气口。10 秒收住，10.23 秒进新曲，重拍对准答案；不要硬拉长口播。', 'pause')]
    transitions = []
    for x, info in zip(manifest[:3], transition_info):
        title, key, category, example, cue, mode = info
        transitions.append({**x, 'kind': 'transitions', 'title': title, 'key': key,
                            'category': category, 'example': example, 'cue': cue,
                            'mode': mode, 'source': GIT + 'youiz-materials/tree/main/audio/music-transitions-2026-12-17',
                            'tracks': [audio[i]['title'] for i in x['sourceIds']],
                            'status': '用户已确认'})

    refs = read(source(materials, 'audio/music-reference-2026-12-17/index.json'))
    references = [{'id': x['id'], 'title': x['title'], 'artist': x['artist'],
                   'kind': 'references', 'category': ' / '.join(x['tags']),
                   'cue': x['cue'], 'source': x['source'], 'references': x['references'],
                   'duration': x['media']['durationSeconds'], 'sha256': x['media']['sha256'],
                   'status': '参考曲目 · 授权未核实', 'url': ''} for x in refs['materials']]

    catalog = read(source(ROOT, 'library/catalog.json'))
    ready = [(c, x) for c in catalog['categories'] for x in c['components']
             if x.get('status') == 'ready' and 'ChapterTitle' not in x['id']]
    components, seen = [], set()
    gallery = source(ROOT, 'docs/gallery/index.html').read_text('utf-8')
    for n, article in enumerate(re.findall(r'<article\b[^>]*>.*?</article>', gallery, re.S)):
        video = re.search(r'<video[^>]*src="([^"]+)"', article)
        if not video:
            continue
        path = 'docs/gallery/' + video[1]
        if not (ROOT / path).is_file():
            raise ValueError('Missing approved preview: ' + path)
        match = next(((c, x) for c, x in ready if x.get('video') == path), None)
        title = plain(re.search(r'<h3>(.*?)</h3>', article, re.S)[1])
        ident = re.search(r'<article[^>]*id="([^"]+)"', article)
        ident = ident[1] if ident else (match[1]['id'] if match else 'GALLERY-' + Path(path).stem)
        poster = re.search(r'poster="([^"]+)"', article)
        code = re.search(r'<code>(.*?)</code>', article, re.S)
        paragraphs = [plain(p) for p in re.findall(r'<p>(.*?)</p>', article, re.S)]
        src = match[1].get('source', '') if match else ''
        if not isinstance(src, str):
            src = ''
        source_url = GIT + 'youiz/blob/main/' + src if src else GIT + 'youiz/tree/main/components/projects/' + ident
        if not src and not (ROOT / 'components/projects' / ident).is_dir():
            source_url = GIT + 'youiz/blob/main/docs/gallery/index.html'
        components.append({'id': ident, 'kind': 'components', 'title': title,
                           'category': match[0]['name'] if match else '已确认卡片',
                           'cue': '\n'.join(paragraphs), 'status': '已有动态预览',
                           'url': '../gallery/' + video[1], 'source': source_url,
                           'poster': '../gallery/' + poster[1] if poster else '',
                           'code': plain(code[1]) if code else ident})
        seen.add(path)
    for cat, x in ready:
        path = x.get('video', '')
        if path in seen or not path.startswith('docs/') or not (ROOT / path).is_file():
            continue
        src = x.get('source', '')
        components.append({'id': x['id'], 'kind': 'components', 'title': x.get('name', x['id']),
                           'category': cat['name'], 'cue': x.get('useWhen', x.get('description', '')),
                           'url': '../' + path.removeprefix('docs/'),
                           'poster': '../' + x.get('poster', '').removeprefix('docs/'),
                           'code': x['id'], 'status': 'ready · 可复用',
                           'source': GIT + 'youiz/blob/main/' + src if isinstance(src, str) else GIT + 'youiz'})
        seen.add(path)

    rules = []
    for filename, title in [('narrative-audio.md', '配乐与三种音乐转场'),
                            ('narration-sfx.md', '动作音效与混音'),
                            ('tutorial-recording-focus.md', '录屏教程与重点聚焦'),
                            ('production-standards.md', '视频制作规范')]:
        rel = 'skills/youiz-remotion-output/references/' + filename
        text = source(ROOT, rel).read_text('utf8')
        rules.append({'id': filename, 'title': title, 'text': text, 'source': GIT + 'youiz/blob/main/' + rel})
    rel = 'skills/youiz-stopmotion-collage/SKILL.md'
    style_text = source(ROOT, rel).read_text('utf8')
    style_text = re.sub(r'^---\n.*?\n---\n', '', style_text, count=1, flags=re.S)
    detail_rel = 'skills/youiz-stopmotion-collage/references/style-and-production.md'
    detail_text = source(ROOT, detail_rel).read_text('utf8')
    rules.append({'id': 'youiz-stopmotion-collage', 'title': '定格拼贴风格 · AI 焦虑同款 Skill',
                  'text': style_text + '\n\n' + detail_text,
                  'source': GIT + 'youiz/blob/main/' + rel})
    commits = {}
    dates = []
    for name, repo in [('youiz', ROOT), ('youiz-materials', materials)]:
        paths = [x['path'] for x in inputs if x['repository'] == name]
        if name == 'youiz':
            paths.append('scripts/build-resource-library.py')
        commits[name] = subprocess.check_output(['git', '-C', str(repo), 'log', '-1', '--format=%H', '--', *paths], text=True).strip()
        dates.append(subprocess.check_output(['git', '-C', str(repo), 'show', '-s', '--format=%cs', commits[name]], text=True).strip())
    result = {'version': 1, 'updated': max(dates), 'sourceCommits': commits,
              'components': components, 'music': music, 'sfx': sfx, 'transitions': transitions,
              'references': references, 'rules': rules, 'transitionCompilation': manifest[-1]['url']}
    out = ROOT / 'docs/resources'
    out.mkdir(exist_ok=True)
    (out / 'data.json').write_text(json.dumps(result, ensure_ascii=False, indent=2) + '\n', 'utf8')
    audit = {'date': result['updated'], 'sourceCommits': commits, 'inputs': inputs,
             'counts': {k: len(result[k]) for k in ['components', 'music', 'sfx', 'transitions', 'references', 'rules']},
             'consistentKeyTracks': sum(x['consistent'] for x in music),
             'notes': ['Only keep decisions are included from SFX review.',
                       'Key estimates are not manual verification.',
                       'Reference music has no public audio URL; original source links are retained.',
                       'No original recordings, local paths, or private draft-release links are exported.']}
    (out / 'audit.json').write_text(json.dumps(audit, ensure_ascii=False, indent=2) + '\n', 'utf8')
    print(json.dumps(audit['counts'], ensure_ascii=False))


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('--materials', required=True, type=Path)
    build(parser.parse_args().materials.resolve())
