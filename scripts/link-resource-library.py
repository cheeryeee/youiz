"""Add the common resource navigation without rewriting existing previews."""
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
for rel in ['docs/gallery/index.html', 'docs/gallery/approved-sound.html',
            'docs/visual-library/index.html', 'apps/library/index.html']:
    p = root / rel
    text = p.read_text('utf8')
    target = '../resources/' if rel.startswith('docs/') else 'https://cheeryeee.github.io/youiz/resources/'
    banner = ('<div id="resource-library-nav" style="padding:16px 24px;background:#e9ece1;'
              'border-bottom:1px solid #cfd6c3;font:14px system-ui">'
              f'<a style="color:#3f583a" href="{target}">'
              '创作素材库 → 组件 · 配乐 · 音效 · 音乐转场 · 使用规范</a></div>')
    text = re.sub(r'(<body>)<div[^>]*><a[^>]*href="(?:\.\./resources/|https://cheeryeee.github.io/youiz/resources/)"[^>]*>.*?</a></div>',
                  r'\1', text, count=1)
    if '<body>' in text:
        text = text.replace('<body>', '<body>' + banner, 1)
    elif '<main>' in text:
        text = text.replace('<main>', '<main>' + banner, 1)
    elif rel == 'apps/library/index.html':
        text = ('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">'
                '<meta name="viewport" content="width=device-width,initial-scale=1">'
                '<title>youiz 创作素材库</title></head><body>' + banner + '</body></html>\n')
    p.write_text(text, 'utf8')
