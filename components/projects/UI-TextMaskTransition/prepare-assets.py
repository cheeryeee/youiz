"""Stage the approved transition sound and optional demo destination."""
import argparse
from hashlib import sha256
from pathlib import Path
from shutil import copyfile

parser = argparse.ArgumentParser()
parser.add_argument('--public-dir', type=Path, required=True)
parser.add_argument('--no-demo', action='store_true')
args = parser.parse_args()
base = Path(__file__).resolve().parent
target = args.public_dir / 'text-mask'
target.mkdir(parents=True, exist_ok=True)
sources = [(base / 'assets/sfx/transition.wav', 'transition.wav',
            'c6ceba56a35200b4d164cb1befa0bd86e5160a66ad5c014ec690fddb79359ef2')]
if not args.no_demo:
    sources.append((base.parents[2] / 'docs/gallery/clips/ui-spotlightherocard.mp4',
                    'destination.mp4', '5cf56783c8472e84286dddba70d435938605142f58acc121094afad0bc9f28af'))
for source, name, digest in sources:
    if sha256(source.read_bytes()).hexdigest() != digest:
        raise ValueError(f'Unexpected asset version: {source}')
    copyfile(source, target / name)
    print(target / name)
