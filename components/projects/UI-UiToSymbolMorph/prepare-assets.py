from pathlib import Path
import sys,shutil
base=Path(__file__).resolve().parent
repo=base.parents[2]
target=Path(sys.argv[1])/'ui-symbol-morph'
target.mkdir(parents=True,exist_ok=True)
for f in (base/'assets').iterdir():shutil.copy2(f,target/f.name)
# By default prepare full fonts for arbitrary narration. --demo-fonts preserves approved subsets for regression rendering.
if '--demo-fonts' not in sys.argv:
    for folder,name in [('misans','MiSans-Heavy.otf'),('harmonyos-sans','HarmonyOS_Sans_Medium.ttf')]:shutil.copy2(repo/'library/fonts'/folder/name,target/name)
