from pathlib import Path
import sys,shutil
base=Path(__file__).resolve().parent
repo=base.parents[2]
target=Path(sys.argv[1])/'comic-panel-split'
target.mkdir(parents=True,exist_ok=True)
for f in (base/'assets').iterdir():shutil.copy2(f,target/f.name)
if '--demo-fonts' not in sys.argv:
    for folder,name in [('misans','MiSans-Heavy.otf'),('harmonyos-sans','HarmonyOS_Sans_Medium.ttf')]:shutil.copy2(repo/'library/fonts'/folder/name,target/name)
