import json
from pathlib import Path
import sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen

font = TTFont(sys.argv[1] if len(sys.argv)>1 else str(Path(__file__).resolve().parents[3]/'library/fonts/misans/MiSans-Heavy.otf'))
cmap = font.getBestCmap()
glyph_set = font.getGlyphSet()
upem = font['head'].unitsPerEm
lines = ['GE BI DE DA YOU', '隔壁的大柚']
result = {}
for line in lines:
    for char in line:
        if char.isspace() or char in result:
            continue
        name = cmap[ord(char)]
        pen = SVGPathPen(glyph_set)
        glyph_set[name].draw(pen)
        result[char] = {
            'path': pen.getCommands(),
            'advance': font['hmtx'][name][0] / upem,
        }
with open(Path(__file__).with_name('glyph-paths.json'), 'w', encoding='utf-8') as f:
    json.dump({'unitsPerEm': upem, 'glyphs': result}, f, ensure_ascii=False, separators=(',', ':'))
