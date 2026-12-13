from pathlib import Path
import sys,shutil
base=Path(__file__).resolve().parent
target=Path(sys.argv[1])/'neon-marquee'
target.mkdir(parents=True,exist_ok=True)
for f in (base/'assets').iterdir():shutil.copy(f,target)
