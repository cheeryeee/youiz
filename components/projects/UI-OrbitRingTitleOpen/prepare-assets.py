"""Copy the approved demo assets into a Remotion public directory."""
from pathlib import Path
import argparse, shutil
parser=argparse.ArgumentParser()
parser.add_argument('--public-dir',required=True)
args=parser.parse_args()
dest=Path(args.public_dir)/'images/orbit'
dest.mkdir(parents=True,exist_ok=True)
for source in (Path(__file__).parent/'assets/images').iterdir():
    shutil.copy2(source,dest/source.name)
print(dest)
