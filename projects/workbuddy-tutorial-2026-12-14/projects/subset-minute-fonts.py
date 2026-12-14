from pathlib import Path
from fontTools import subset
r=Path(__file__).resolve().parents[1]
files=['src/MinutePreview.tsx','src/Mp3Opening.tsx','components/projects/UI-CollabTopicOpener/CollabTopicOpener.tsx']
text=''.join((r/f).read_text('utf-8') for f in files)+''.join(chr(i) for i in range(32,127))
for f in ['misans/MiSans-Heavy.otf','smiley-sans/SmileySans-Oblique.ttf.woff2']:
 opts=subset.Options(); opts.layout_features=['*']
 font=subset.load_font(str(r/'public/fonts'/f),opts)
 sub=subset.Subsetter(options=opts);sub.populate(text=text);sub.subset(font)
 target=r/'retake-public/fonts'/f
 subset.save_font(font,str(target),opts)
 print(target.name,target.stat().st_size,flush=True)
