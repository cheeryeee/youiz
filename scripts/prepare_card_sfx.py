"""Prepare downloaded, traceable sound assets for Remotion. No sound synthesis.

CC0 source files are vendored for reproducibility. Mixkit assets remain download-only.
python scripts/prepare_card_sfx.py --output /path/to/project/public/sfx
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
    spec = json.loads((ROOT / 'library/sfx/card-sources.json').read_text(encoding='utf8'))
    report = []
    with tempfile.TemporaryDirectory(prefix='youiz-card-sfx-') as tmp:
        for sound, item in spec['samples'].items():
            if item.get('localSource'):
                src = ROOT / item['localSource']
            else:
                src = Path(tmp) / f'{sound}.mp3'
                req = urllib.request.Request(item['url'], headers={'User-Agent': 'youiz-card-audio/1.0'})
                with urllib.request.urlopen(req, timeout=45) as response:
                    src.write_bytes(response.read())
            source_hash = hashlib.sha256(src.read_bytes()).hexdigest()
            if item.get('sourceSha256') and source_hash != item['sourceSha256']:
                raise ValueError(f'{sound}: source SHA256 changed; review the source before using it')
            pcm, lead, rms, peak, gain = process(decode(str(src)), item['maxSeconds'], item['fadeSeconds'])
            if item.get('preserveLeading'):
                pcm = np.pad(pcm, (round(lead*SR), 0))
                lead = 0
            dst = args.output / f'card-{sound}.wav'
            with wave.open(str(dst), 'wb') as wav:
                wav.setnchannels(1)
                wav.setsampwidth(2)
                wav.setframerate(SR)
                wav.writeframes((np.clip(pcm, -1, 1) * 32767).astype('<i2').tobytes())
            source_sync = item.get('sync', {}).get('at', 0)
            report.append(dict(action=sound, name=item['name'],
                source=item.get('url', item['page']), localSource=item.get('localSource'),
                license=item['license'], licenseUrl=item['licenseUrl'],
                sourceSha256=source_hash, sha256=hashlib.sha256(dst.read_bytes()).hexdigest(),
                seconds=round(len(pcm)/SR, 6), trimmedLeadSeconds=round(lead, 6),
                preparedSyncSeconds=round(max(0, source_sync-lead), 6),
                sourceRmsDb=round(rms, 2), gainDb=round(gain, 2), outputPeakDb=round(peak+gain, 2)))
            print(f'{dst.name}: {len(pcm)/SR:.3f}s; peak {peak+gain:.2f} dBFS')
    (args.output / 'card-build-report.json').write_text(
        json.dumps(report, ensure_ascii=False, indent=2)+'\n', encoding='utf8')


if __name__ == '__main__':
    main()
