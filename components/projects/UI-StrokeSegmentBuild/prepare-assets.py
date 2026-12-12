"""Verify approved glyph/SFX/font assets and copy static files to Remotion public."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil

root = Path(__file__).resolve().parent
repo = root.parents[2]
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--public-dir', type=Path, required=True)
args = parser.parse_args()
target = args.public_dir.resolve()
sha = lambda path: hashlib.sha256(path.read_bytes()).hexdigest()
manifest = json.loads((root / 'asset-manifest.json').read_text(encoding='utf-8'))
for row in manifest:
    source = repo / row['sharedPath'] if 'sharedPath' in row else root / row['path']
    actual = hashlib.sha256(source.read_bytes().replace(b'\r\n', b'\n')).hexdigest() if row.get('normalizeLF') else sha(source)
    if actual != row['sha256']:
        raise SystemExit(f'Asset hash mismatch: {source}')
for variant in ('tool', 'concept', 'number'):
    source = root / 'assets/sfx'
    metadata = json.loads((source / f'{variant}.source.json').read_text(encoding='utf-8'))
    for name, key in ((f'{variant}.wav', 'wavSha256'), (f'{variant}.plan.json', 'planSha256')):
        if sha(source / name) != metadata[key]:
            raise SystemExit(f'SFX hash mismatch: {name}')
    if sha(root / 'geometry.ts') != metadata['geometrySha256']:
        raise SystemExit('SFX was generated for different geometry')
    destination = target / 'sfx/stroke-segment'
    destination.mkdir(parents=True, exist_ok=True)
    for name in (f'{variant}.wav', f'{variant}.cues.json', f'{variant}.source.json', f'{variant}.plan.json'):
        shutil.copy2(source / name, destination / name)
for family in ('misans', 'smiley-sans'):
    shutil.copytree(repo / 'library/fonts' / family, target / 'fonts' / family, dirs_exist_ok=True)
print(f'Verified {len(manifest)} asset hashes; copied three SFX tracks and two shared font families to {target}')
