"""Copy the portable scene starter without overwriting an existing project."""
from pathlib import Path
import argparse,json,shutil

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('output',type=Path)
    args=parser.parse_args()
    target=args.output.resolve()
    if target.exists() and any(target.iterdir()):
        parser.error('Output must be empty; existing project files are not overwritten')
    target.mkdir(parents=True,exist_ok=True)
    shutil.copy2(Path(__file__).resolve().parents[1]/'assets/StopmotionScene.tsx',target/'StopmotionScene.tsx')
    for name,data in [('actions.json',{'fps':30,'width':1920,'height':1080,'beats':[]}),
                      ('assets-manifest.json',{'assets':[]})]:
        (target/name).write_text(json.dumps(data,ensure_ascii=False,indent=2)+'\n',encoding='utf8')
    print(target)

if __name__=='__main__':main()
