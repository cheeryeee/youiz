"""Download and prepare locally licensed card samples; never add standalone samples to Git.

python scripts/prepare_card_sfx.py --output /path/to/remotion/public/sfx
Dependencies: av, numpy. Uses the existing build_sfx normalization recipe.
"""
import argparse
import hashlib
import json
from pathlib import Path
import tempfile
import urllib.request
import wave

import numpy as np
from build_sfx import SR, decode, process

ROOT = Path(__file__).resolve().parent.parent


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', type=Path, default=ROOT / 'library/sfx')
    args = parser.parse_args()
    args.output.mkdir(parents=True, exist_ok=True)
    spec = json.loads((ROOT / 'library/sfx/card-sources.json').read_text(encoding='utf-8'))
    report = []
    with tempfile.TemporaryDirectory(prefix='youiz-card-sfx-') as tmp:
        for action, item in spec['samples'].items():
            src = Path(tmp) / f'{action}.mp3'
            req = urllib.request.Request(item['url'], headers={'User-Agent': 'youiz-card-audio/1.0'})
            with urllib.request.urlopen(req, timeout=45) as response:
                src.write_bytes(response.read())
            pcm, lead, rms, peak, gain = process(decode(str(src)), item['maxSeconds'], item['fadeSeconds'])
            dst = args.output / f'card-{action}.wav'
            with wave.open(str(dst), 'wb') as wav:
                wav.setnchannels(1)
                wav.setsampwidth(2)
                wav.setframerate(SR)
                wav.writeframes((np.clip(pcm, -1, 1) * 32767).astype('<i2').tobytes())
            record = dict(action=action, name=item['name'], source=item['url'],
                          sourceSha256=hashlib.sha256(src.read_bytes()).hexdigest(),
                          sha256=hashlib.sha256(dst.read_bytes()).hexdigest(),
                          seconds=round(len(pcm) / SR, 6), trimmedLeadSeconds=round(lead, 6),
                          sourceRmsDb=round(rms, 2), gainDb=round(gain, 2),
                          outputPeakDb=round(peak + gain, 2))
            report.append(record)
            print(f'{dst.name}: {record["seconds"]}s, peak {record["outputPeakDb"]} dBFS')
    (args.output / 'card-build-report.json').write_text(
        json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
