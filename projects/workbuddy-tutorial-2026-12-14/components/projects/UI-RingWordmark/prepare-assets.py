from pathlib import Path
import sys,shutil
base=Path(__file__).resolve().parent
target=Path(sys.argv[1])/'ring-wordmark'
target.mkdir(parents=True,exist_ok=True)
for asset in (base/'assets').iterdir():shutil.copyfile(asset,target/asset.name)
fonts=base.parents[2]/'library/fonts'
for source in ['misans/MiSans-Heavy.otf','harmonyos-sans/HarmonyOS_Sans_Medium.ttf']:
 shutil.copy(fonts/source,target)
