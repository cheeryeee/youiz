"""Apply the approved asset list to this project's scene data, without rendering."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[1]
path = root / 'src/scenes.json'
scenes = json.loads(path.read_text(encoding='utf-8'))
for scene in scenes:
    if scene['id'] in (6, 9):
        scene.pop('slot', None)
        scene.pop('sub', None)
    if scene['id'] == 14:
        scene['items'] = [
            {'text': 'vibe 知识大赏', 'at': 0},
            {'text': '代码科普视频', 'at': 9.4},
        ]
path.write_text(json.dumps(scenes, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')

# Only retire this project's authored placeholders; never touch source materials.
for name in (
    'millennium-first', 'millennium-revisions', 'millennium-final', 'gpt-comparison',
    'minimax-web', 'minimax-game', 'minimax-animation', 'minimax-video',
):
    (root / 'public/placeholders' / f'{name}.svg').unlink(missing_ok=True)
