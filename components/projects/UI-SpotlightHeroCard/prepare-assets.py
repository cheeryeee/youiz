import argparse,pathlib,shutil,hashlib,json
p=pathlib.Path(__file__).resolve().parent
parser=argparse.ArgumentParser(description='Copy approved Spotlight assets and two font families to Remotion public.')
parser.add_argument('--public-dir',type=pathlib.Path,required=True)
args=parser.parse_args()
target=args.public_dir.resolve()
for row in json.loads((p/'image-sources.json').read_text(encoding='utf-8')):
 f=p/'assets/images/tools'/row['image']
 assert hashlib.sha256(f.read_bytes()).hexdigest()==row['sha256'],f
source=json.loads((p/'sfx-source.json').read_text(encoding='utf-8'))
assert hashlib.sha256((p/'assets/sfx/shouzhuo-spotlight.wav').read_bytes()).hexdigest()==source['wavSha256']
for folder in ['images/tools','sfx']:
 for f in (p/'assets'/folder).iterdir():
  dest=target/folder/f.name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copy2(f,dest)
fontroot=p.parents[2]/'library/fonts'
for family in ['misans','smiley-sans']:
 shutil.copytree(fontroot/family,target/'fonts'/family,dirs_exist_ok=True)
print('Verified nine images and SFX; copied media/fonts to',target)
